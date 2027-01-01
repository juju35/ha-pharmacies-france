"""Search by town name, French postcode or the Home Assistant location."""

import voluptuous as vol
from homeassistant import config_entries

from .const import DOMAIN
from .data import COMMUNES, DirectoryError, request


class PharmacyFlow(config_entries.ConfigFlow, domain=DOMAIN):
    VERSION = 1

    async def async_step_user(self, user_input=None):
        errors = {}
        if user_input:
            area = user_input.get("area", "").strip()
            self.radius = user_input["radius"]
            self.places = {}
            if not area:
                self.places["home"] = (
                    self.hass.config.location_name,
                    self.hass.config.longitude,
                    self.hass.config.latitude,
                )
            else:
                params = {"codePostal" if area.isdigit() else "nom": area, "fields": "centre,codesPostaux", "limit": 25}
                try:
                    rows = await request(self.hass, COMMUNES, params, 200000)
                    for item in rows:
                        x, y = item["centre"]["coordinates"]
                        self.places[item["code"]] = (f"{item['nom']} ({item['code']})", x, y)
                except (DirectoryError, KeyError, ValueError, TypeError):
                    errors["base"] = "cannot_connect"
            if not errors:
                self.places = {k: v for k, v in self.places.items() if -6 <= v[1] <= 10 and 41 <= v[2] <= 52}
                if self.places:
                    return await self.async_step_location()
                errors["base"] = "empty"
        return self.async_show_form(
            step_id="user",
            errors=errors,
            data_schema=vol.Schema(
                {
                    vol.Optional("area", default=""): vol.All(str, vol.Length(max=80)),
                    vol.Required("radius", default=5): vol.All(vol.Coerce(int), vol.Range(min=1, max=20)),
                }
            ),
        )

    async def async_step_location(self, user_input=None):
        if user_input:
            key = user_input["place"]
            await self.async_set_unique_id(f"{key}_{self.radius}")
            self._abort_if_unique_id_configured()
            name, lon, lat = self.places[key]
            return self.async_create_entry(
                title=f"{name} · {self.radius} km",
                data={"place": f"{key}_{self.radius}", "lon": lon, "lat": lat, "radius": self.radius},
            )
        return self.async_show_form(
            step_id="location",
            data_schema=vol.Schema({vol.Required("place"): vol.In({k: v[0] for k, v in self.places.items()})}),
        )
