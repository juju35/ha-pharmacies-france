"""Search around the home of Home Assistant, or around a town found by its name or French postcode."""

import voluptuous as vol
from homeassistant import config_entries

from .const import CONF_PLACE, DOMAIN, HOME
from .data import COMMUNES, DirectoryError, request

RADIUS = {vol.Required("radius", default=5): vol.All(vol.Coerce(int), vol.Range(min=1, max=20))}


def covered(lon, lat):
    """Mainland France and Corsica."""
    return -6 <= lon <= 10 and 41 <= lat <= 52


class PharmacyFlow(config_entries.ConfigFlow, domain=DOMAIN):
    VERSION = 1

    async def async_step_user(self, user_input=None):
        return self.async_show_menu(step_id="user", menu_options=["home", "town"])

    async def async_step_home(self, user_input=None):
        errors = {}
        if user_input:
            config = self.hass.config
            if covered(config.longitude, config.latitude):
                return await self._create(
                    HOME, config.location_name, config.longitude, config.latitude, user_input["radius"]
                )
            errors["base"] = "empty"
        return self.async_show_form(step_id="home", errors=errors, data_schema=vol.Schema(RADIUS))

    async def async_step_town(self, user_input=None):
        errors = {}
        if user_input:
            area = user_input["area"].strip()
            self.radius = user_input["radius"]
            self.places = {}
            params = {"codePostal" if area.isdigit() else "nom": area, "fields": "centre,codesPostaux", "limit": 25}
            try:
                for item in await request(self.hass, COMMUNES, params, 200000) if area else []:
                    lon, lat = item["centre"]["coordinates"]
                    if covered(lon, lat):
                        self.places[item["code"]] = (f"{item['nom']} ({item['code']})", lon, lat)
            except (DirectoryError, KeyError, ValueError, TypeError):
                errors["base"] = "cannot_connect"
            else:
                if self.places:
                    return await self.async_step_location()
                errors["base"] = "empty"
        return self.async_show_form(
            step_id="town",
            errors=errors,
            data_schema=vol.Schema({vol.Required("area"): vol.All(str, vol.Length(max=80)), **RADIUS}),
        )

    async def async_step_location(self, user_input=None):
        if user_input:
            key = user_input["place"]
            return await self._create(key, *self.places[key], self.radius)
        return self.async_show_form(
            step_id="location",
            data_schema=vol.Schema({vol.Required("place"): vol.In({k: v[0] for k, v in self.places.items()})}),
        )

    async def _create(self, key, name, lon, lat, radius):
        place = f"{key}_{radius}"
        await self.async_set_unique_id(place)
        self._abort_if_unique_id_configured()
        return self.async_create_entry(
            title=f"{name} · {radius} km", data={CONF_PLACE: place, "lon": lon, "lat": lat, "radius": radius}
        )
