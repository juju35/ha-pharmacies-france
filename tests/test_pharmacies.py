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
        r = await flow.async_configure(r["flow_id"], {"area": "Brest", "radius": 5})
        assert r["step_id"] == "location"
        r = await flow.async_configure(r["flow_id"], {"place": "29019"})
        assert r["type"] is FlowResultType.CREATE_ENTRY
        await hass.async_block_till_done()
        entry = r["result"]
        assert hass.states.async_all("sensor")[0].state == "open"
        await entry.runtime_data.async_refresh()
        directory.assert_called_once()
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
