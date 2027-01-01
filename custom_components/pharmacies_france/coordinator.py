"""One place, its schedule read again every minute. The directory itself is downloaded once a day for all."""

from __future__ import annotations

import logging
from datetime import datetime, timedelta
from time import monotonic
from typing import Any

from homeassistant.config_entries import ConfigEntry
from homeassistant.core import HomeAssistant
from homeassistant.helpers.update_coordinator import DataUpdateCoordinator, UpdateFailed

from .const import DOMAIN
from .data import PARIS, DirectoryError, describe, directory

_LOGGER = logging.getLogger(__name__)

type PlaceConfigEntry = ConfigEntry[PlaceCoordinator]


class PlaceCoordinator(DataUpdateCoordinator[dict[str, Any]]):
    """What is known of a place now."""

    config_entry: PlaceConfigEntry

    def __init__(self, hass: HomeAssistant, entry: PlaceConfigEntry) -> None:
        super().__init__(
            hass,
            _LOGGER,
            config_entry=entry,
            name=DOMAIN,
            update_interval=timedelta(minutes=1),
            always_update=False,
        )

        self.expires = 0
        self.rows = None

    async def _async_update_data(self):
        if monotonic() >= self.expires:
            self.expires = monotonic() + 300
            try:
                self.rows = await directory(self.hass, self.config_entry.data)
            except DirectoryError as err:
                self.rows = None
                raise UpdateFailed(str(err)) from err
            self.expires = monotonic() + 86400
        if self.rows is None:
            raise UpdateFailed("Waiting to retry")
        return await self.hass.async_add_executor_job(describe, self.rows, datetime.now(PARIS))
