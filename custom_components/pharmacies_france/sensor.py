"""Scheduled opening of nearby pharmacies."""

from __future__ import annotations

from typing import Any

from homeassistant.components.sensor import SensorDeviceClass, SensorEntity
from homeassistant.const import MATCH_ALL
from homeassistant.core import HomeAssistant
from homeassistant.helpers.device_registry import DeviceEntryType, DeviceInfo
from homeassistant.helpers.entity_platform import AddEntitiesCallback
from homeassistant.helpers.update_coordinator import CoordinatorEntity

from .const import ATTRIBUTION, CONF_PLACE, DOMAIN
from .coordinator import PlaceConfigEntry, PlaceCoordinator
from .data import OPTIONS, SOURCE

PARALLEL_UPDATES = 0


async def async_setup_entry(
    hass: HomeAssistant, entry: PlaceConfigEntry, async_add_entities: AddEntitiesCallback
) -> None:
    async_add_entities([PlaceSensor(entry.runtime_data)])


class PlaceSensor(CoordinatorEntity[PlaceCoordinator], SensorEntity):
    """Open or closed, from the listed schedule."""

    _attr_attribution = ATTRIBUTION
    _attr_device_class = SensorDeviceClass.ENUM
    _attr_has_entity_name = True
    _attr_name = None
    _attr_options = OPTIONS
    _attr_translation_key = "status"
    _unrecorded_attributes = frozenset({MATCH_ALL})

    def __init__(self, coordinator: PlaceCoordinator) -> None:
        super().__init__(coordinator)
        entry = coordinator.config_entry
        key = f"{DOMAIN}_{entry.data[CONF_PLACE]}"
        self._attr_unique_id = key
        self._attr_device_info = DeviceInfo(
            identifiers={(DOMAIN, key)},
            name=entry.title,
            entry_type=DeviceEntryType.SERVICE,
            configuration_url=SOURCE,
        )

    @property
    def native_value(self) -> str | None:
        return self.coordinator.data["status"]

    @property
    def extra_state_attributes(self) -> dict[str, Any]:
        return {"source": SOURCE} | {key: value for key, value in self.coordinator.data.items() if key != "status"}
