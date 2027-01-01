"""Only technical information, never user activity or locations."""

from .const import VERSION


async def async_get_config_entry_diagnostics(hass, entry):
    return {"version": VERSION, "loaded": entry.state.value == "loaded"}
