"""Public pharmacy locations. Distances are evaluated locally from the selected centre."""

from __future__ import annotations

import asyncio
import json
import math
import re
from datetime import datetime, time, timedelta
from functools import lru_cache
from urllib.parse import urlparse
from zoneinfo import ZoneInfo

from aiohttp import ClientError
from homeassistant.helpers.aiohttp_client import async_get_clientsession
from opening_hours import OpeningHours, ParserError

PARIS = ZoneInfo("Europe/Paris")
SOURCE = "https://www.data.gouv.fr/datasets/localisation-des-pharmacies-dans-openstreetmap"
OPTIONS = ["open", "closed"]
LISTED = 12
# The trailing slash matters: without it the server redirects, and redirects are refused below.
WFS = "https://magosm.magellium.com/geoserver/wfs/"
COMMUNES = "https://geo.api.gouv.fr/communes"


class DirectoryError(Exception):
    """The public feed is unavailable or malformed."""


async def request(hass, url, params, limit=6000000):
    try:
        async with (
            asyncio.timeout(25),
            async_get_clientsession(hass).get(url, params=params, allow_redirects=False) as response,
        ):
            if response.status != 200:
                raise DirectoryError(f"Directory unavailable (HTTP {response.status})")
            raw = bytearray()
            async for chunk in response.content.iter_chunked(65536):
                raw.extend(chunk)
                if len(raw) > limit:
                    raise DirectoryError("Response too large")
            return await hass.async_add_executor_job(json.loads, raw)
    except (TimeoutError, ClientError, ValueError, RecursionError) as err:
        raise DirectoryError("Directory unavailable") from err


def distance(lon, lat, x, y):
    a = math.sin(math.radians(lat - y) / 2) ** 2
    a += math.cos(math.radians(lat)) * math.cos(math.radians(y)) * math.sin(math.radians(lon - x) / 2) ** 2
    return 12742 * math.asin(math.sqrt(min(1, a)))


def query(lon, lat, radius):
    # Round outwards to 0.1 degrees, never submit precise household coordinates.
    dy = radius / 110
    dx = dy / math.cos(math.radians(abs(lat) + dy))
    box = [
        math.floor((lon - dx) * 10) / 10,
        math.floor((lat - dy) * 10) / 10,
        math.ceil((lon + dx) * 10) / 10,
        math.ceil((lat + dy) * 10) / 10,
    ]
    return {
        "service": "WFS",
        "version": "2.0.0",
        "request": "GetFeature",
        "count": 2000,
        "typeName": "magosm:pharmacies_point",
        "outputFormat": "application/json",
        "srsName": "EPSG:4326",
        "bbox": ",".join(map(str, box)) + ",EPSG:4326",
    }


def nearby(payload, lon, lat, radius, origin=None):
    """The pharmacies within the radius of the centre, the nearest to the origin first (the centre by default)."""
    origin = origin or (lon, lat)
    if not isinstance(payload, dict) or not isinstance(payload.get("features"), list):
        raise DirectoryError("Invalid pharmacy feed")
    if len(payload["features"]) >= 2000:
        raise DirectoryError("Search area too dense")
    found = {}
    for feature in payload["features"]:
        try:
            x, y = feature["geometry"]["coordinates"][:2]
            props = feature["properties"]
            if not isinstance(props, dict) or not (-180 <= x <= 180 and -90 <= y <= 90):
                continue
            if distance(lon, lat, x, y) > radius:
                continue
            km = distance(*origin, x, y)
            key = str(props.get("ref-FR-FINESS") or feature["id"])
            if key in found and km >= found[key]["km"]:
                continue
            website = str(props.get("website") or props.get("contact-website") or "")
            if urlparse(website).scheme not in ("http", "https"):
                website = ""
            found[key] = {
                "id": key,
                "name": str(props.get("name") or props.get("official_name") or "Pharmacie")[:100],
                "km": km,
                "lat": y,
                "lon": x,
                "hours": str(props.get("opening_hours") or "")[:512],
                "phone": str(props.get("phone") or props.get("contact-phone") or "")[:48],
                "website": website[:300],
                "wheelchair": props.get("wheelchair"),
                "dispensing": props.get("dispensing"),
                "address": " ".join(
                    str(props.get("addr-" + k) or "") for k in ("housenumber", "street", "city")
                ).strip()[:200],
            }
        except (KeyError, ValueError, TypeError, IndexError):
            continue
    return sorted(found.values(), key=lambda r: r["km"])


@lru_cache(maxsize=4096)
def schedule(hours):
    """Published hours, parsed once: the whole area is read again every minute."""
    return OpeningHours(hours, timezone=PARIS, country="FR")


def unsure(hours, when):
    """Hours that say nothing of public holidays tell nothing on such a day (24/7 holds every day)."""
    if re.search(r"\bPH\b", hours) or hours.strip() == "24/7":
        return False
    return schedule("PH 00:00-24:00").is_open(when)


@lru_cache(maxsize=1024)
def week(hours, today):
    """The hours of seven days from today, on the clock of Paris. None when they cannot be read."""
    days = []
    try:
        for n in range(7):
            date = today + timedelta(days=n)
            start = datetime.combine(date, time(), PARIS)
            end = datetime.combine(date + timedelta(days=1), time(), PARIS)
            day = {"date": date.isoformat(), "hours": []}
            if schedule("PH 00:00-24:00").is_open(start):
                day["holiday"] = True
            if unsure(hours, start):
                day["unsure"] = True
            else:
                day["hours"] = [
                    [f"{opens:%H:%M}", "24:00" if closes >= end else f"{closes:%H:%M}"]
                    for opens, closes, state, *_ in schedule(hours).intervals(start, end)
                    if str(state) == "open"
                ]
            days.append(day)
    except (ParserError, ValueError, TypeError, OverflowError):
        return None
    return days


def opening(row, now):
    """A pharmacy with what its hours say now."""
    status = change = None
    holiday = False
    if row["hours"]:
        try:
            hours = schedule(row["hours"])
            holiday = unsure(row["hours"], now)
            if not holiday and not hours.is_unknown(now):
                status = "open" if hours.is_open(now) else "closed"
                when = hours.next_change(now)
                # Not "opens tomorrow at 9:00" when tomorrow is a holiday either.
                known = when and when.year < 9999 and (status == "open" or not unsure(row["hours"], when))
                change = when.isoformat() if known else None
        except (ParserError, ValueError, TypeError, OverflowError):
            status = change = None
    return dict(row, km=round(row["km"], 2), status=status, next_change=change, holiday=holiday)


def describe(rows, now):
    """The nearest pharmacies, and the nearest open ones however far they are in the area."""
    everywhere = [opening(row, now) for row in rows]
    nearest = everywhere[:LISTED]
    opened = [r for r in everywhere if r["status"] == "open"]
    shown = {id(r) for r in nearest + opened[:LISTED]}
    known = nearest and all(r["status"] for r in nearest)
    return {
        "status": "open" if opened else "closed" if known else None,
        "open_count": len(opened),
        "locations": [
            dict(r, week=week(r["hours"], now.date()) if r["hours"] else None) for r in everywhere if id(r) in shown
        ],
        "next_closing": opened[0]["next_change"] if opened else None,
    }


async def directory(hass, data):
    lon, lat, radius = data["lon"], data["lat"], data["radius"]
    payload = await request(hass, WFS, query(lon, lat, radius))
    return await hass.async_add_executor_job(nearby, payload, lon, lat, radius, data.get("origin"))
