"""Public data, local schedule and config entry tests."""

from datetime import datetime
from unittest.mock import patch

import pytest
from homeassistant.config_entries import SOURCE_USER
from homeassistant.data_entry_flow import FlowResultType

from custom_components.pharmacies_france.const import DOMAIN
from custom_components.pharmacies_france.data import PARIS, WFS, DirectoryError, describe, directory, nearby, query
from custom_components.pharmacies_france.diagnostics import async_get_config_entry_diagnostics


def test_distance_and_limits():
    def pharmacy(x):
        return {
            "id": "a",
            "geometry": {"coordinates": [x, 48]},
            "properties": {"name": "Test", "website": "javascript:bad"},
        }

    payload = {"features": [{}, pharmacy(2.03), pharmacy(2.01), pharmacy(3)]}
    result = nearby(payload, 2, 48, 5)
    assert len(result) == 1
    assert result[0]["km"] == pytest.approx(0.744, abs=0.01)
    assert result[0]["website"] == ""
    # Kept within the radius of the centre, sorted from home.
    result = nearby({"features": [pharmacy(2.01) | {"id": "b"}, pharmacy(2.03), pharmacy(3)]}, 2, 48, 5, (2.1, 48))
    assert [row["id"] for row in result] == ["a", "b"]
    assert result[0]["km"] == pytest.approx(5.21, abs=0.01)
    assert "2.12345" not in query(2.12345, 48, 5)["bbox"]
    with pytest.raises(DirectoryError):
        nearby({}, 2, 48, 5)


@pytest.mark.parametrize(
    ("day", "hour", "expected"), [(5, 10, "open"), (5, 13, "closed"), (5, 17, "open"), (1, 11, "closed")]
)
def test_hours(day, hour, expected):
    now = datetime(2026, 1, day, hour, tzinfo=PARIS)
    result = describe([{"hours": "Mo-Su 09:00-12:00,14:00-19:00; PH off", "km": 1}], now)
    assert result["status"] == expected
    assert result["locations"][0]["next_change"]
    assert describe([{"hours": "invalid", "km": 1}], now)["status"] is None
    assert describe([], now)["status"] is None


async def test_town(hass):
    with (
        patch(
            f"custom_components.{DOMAIN}.config_flow.request",
            return_value=[{"code": "29019", "nom": "Brest", "centre": {"coordinates": [-4.5, 48.4]}}],
        ),
        patch(f"custom_components.{DOMAIN}.async_setup_frontend"),
        patch(f"custom_components.{DOMAIN}.async_register_resource"),
        patch(
            f"custom_components.{DOMAIN}.coordinator.directory", return_value=[{"hours": "24/7", "km": 1}]
        ) as directory,
    ):
        flow = hass.config_entries.flow
        r = await flow.async_init(DOMAIN, context={"source": SOURCE_USER})
        assert r["type"] is FlowResultType.MENU
        r = await flow.async_configure(r["flow_id"], {"next_step_id": "town"})
        r = await flow.async_configure(r["flow_id"], {"area": "Brest", "radius": 5})
        assert r["step_id"] == "location"
        r = await flow.async_configure(r["flow_id"], {"place": "29019"})
        assert r["type"] is FlowResultType.CREATE_ENTRY
        await hass.async_block_till_done()
        entry = r["result"]
        assert hass.states.async_all("sensor")[0].state == "open"
        await entry.runtime_data.async_refresh()
        directory.assert_called_once()
        assert "origin" not in directory.call_args[0][1]  # Home is too far from Brest in the tests.
        hass.config.latitude, hass.config.longitude = 48.45, -4.4
        assert await hass.config_entries.async_reload(entry.entry_id)
        assert directory.call_args[0][1]["origin"] == (-4.4, 48.45)
        assert directory.call_args[0][1]["lat"] == 48.4
        assert "Brest" not in str(await async_get_config_entry_diagnostics(hass, entry))
        assert await hass.config_entries.async_unload(entry.entry_id)


async def test_directory_address(hass, aioclient_mock):
    """MagOSM redirects the address without its trailing slash, and redirects are refused."""
    place = {"lon": -1.68, "lat": 48.11, "radius": 2}
    assert WFS.endswith("/wfs/")
    aioclient_mock.get(WFS, json={"features": []})
    assert await directory(hass, place) == []
    aioclient_mock.clear_requests()
    aioclient_mock.get(WFS, status=302)
    with pytest.raises(DirectoryError, match="HTTP 302"):
        await directory(hass, place)


async def test_home(hass):
    """Distances from home, which follow the location of Home Assistant."""
    flow = hass.config_entries.flow

    async def add():
        r = await flow.async_init(DOMAIN, context={"source": SOURCE_USER})
        r = await flow.async_configure(r["flow_id"], {"next_step_id": "home"})
        return await flow.async_configure(r["flow_id"], {"radius": 2})

    with (
        patch(f"custom_components.{DOMAIN}.async_setup_frontend"),
        patch(f"custom_components.{DOMAIN}.async_register_resource"),
        patch(f"custom_components.{DOMAIN}.coordinator.directory", return_value=[]) as directory,
    ):
        hass.config.latitude, hass.config.longitude = 32.9, -117.2
        assert (await add())["errors"] == {"base": "empty"}
        hass.config.latitude, hass.config.longitude = 48.1, -1.7
        r = await add()
        assert r["type"] is FlowResultType.CREATE_ENTRY
        await hass.async_block_till_done()
        assert directory.call_args[0][1] | {"lon": -1.7, "lat": 48.1, "radius": 2} == directory.call_args[0][1]
        hass.config.latitude = 48.2
        assert await hass.config_entries.async_reload(r["result"].entry_id)
        assert directory.call_args[0][1]["lat"] == 48.2
        assert (await add())["type"] is FlowResultType.ABORT


@pytest.mark.parametrize(
    ("hours", "when", "status", "change"),
    [
        ("Mo-Sa 09:00-19:30", (2027, 1, 1, 15), None, None),
        ("Mo-Sa 09:00-19:30; PH off", (2027, 1, 1, 15), "closed", "2027-01-02T09:00"),
        ("Mo-Sa,PH 09:00-19:30", (2027, 1, 1, 15), "open", "2027-01-01T19:30"),
        ("24/7", (2027, 1, 1, 15), "open", None),
        ("Mo-Sa 09:00-19:30", (2026, 12, 31, 15), "open", "2026-12-31T19:30"),
        ("Mo-Sa 09:00-19:30", (2026, 12, 31, 21), "closed", None),
        ("Mo-Sa 09:00-19:30", (2027, 1, 2, 15), "open", "2027-01-02T19:30"),
    ],
)
def test_public_holidays(hours, when, status, change):
    """Hours silent on public holidays are unknown on such a day."""
    row = describe([{"hours": hours, "km": 1}], datetime(*when, tzinfo=PARIS))["locations"][0]
    assert row["status"] == status
    assert row["holiday"] is (status is None)
    assert (row["next_change"] or "")[:16] == (change or "")


def test_open_further_away():
    """An open pharmacy is listed even behind many closed ones, and the list stays short by day."""
    now = datetime(2027, 1, 3, 15, tzinfo=PARIS)  # A Sunday.
    shut, sunday = "Mo-Sa 09:00-19:00", "Mo-Su 09:00-19:00"
    rows = [{"id": str(i), "hours": shut, "km": i} for i in range(30)]
    result = describe(rows, now)
    assert result["status"] == "closed"
    assert len(result["locations"]) == 12
    rows[20]["hours"] = sunday
    result = describe(rows, now)
    assert result["status"] == "open"
    assert result["open_count"] == 1
    assert [row["id"] for row in result["locations"]] == [*map(str, range(12)), "20"]
    result = describe([dict(row, hours=sunday) for row in rows], now)
    assert result["open_count"] == 30
    assert len(result["locations"]) == 12


def test_week():
    """Seven days from today, with the public holidays told apart."""
    now = datetime(2026, 12, 31, 15, tzinfo=PARIS)  # A Thursday.

    def week(hours):
        return describe([{"hours": hours, "km": 1}], now)["locations"][0]["week"]

    days = week("Mo-Fr 09:00-12:30,14:00-19:30; Sa 09:00-13:00")
    assert len(days) == 7
    assert days[0] == {"date": "2026-12-31", "hours": [["09:00", "12:30"], ["14:00", "19:30"]]}
    assert days[1] == {"date": "2027-01-01", "hours": [], "holiday": True, "unsure": True}
    assert days[2] == {"date": "2027-01-02", "hours": [["09:00", "13:00"]]}
    assert days[3] == {"date": "2027-01-03", "hours": []}
    assert week("Mo-Su 09:00-19:00; PH off")[1] == {"date": "2027-01-01", "hours": [], "holiday": True}
    assert week("24/7")[1] == {"date": "2027-01-01", "hours": [["00:00", "24:00"]], "holiday": True}
    assert week("Th 20:00-26:00")[0]["hours"] == [["20:00", "24:00"]]
    assert week("ask at the door") is None
    assert week("") is None
