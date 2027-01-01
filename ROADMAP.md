# Roadmap

## 1. Validate coverage

- Test the [MagOSM pharmacy feed](https://www.data.gouv.fr/datasets/localisation-des-pharmacies-dans-openstreetmap) across urban, rural and overseas locations. A preliminary 100-row Paris sample had 80 opening schedules, 36 phone numbers and 59 wheelchair tags. A tag can explicitly indicate no access. This sample does not estimate nationwide coverage.
- Match records with FINESS identifiers where present. Retain source timestamps and show which fields are missing. Check data licences and required attribution. Verify additional service data independently before exposing filters.
- Request a coarse area only after setup. Rank by straight-line distance locally. Never include a household address in logs or diagnostics.

## 2. First usable version

- Config flow for commune, radius and favourites. Cap the search area, cache results and handle partial or stale responses.
- Show a schedule-derived status, next change, address, phone, website and verified services when published. Respect time zones, holiday rules and midday breaks. Show unknown for missing or invalid schedules. Never infer on-call duty from regular hours.
- Full and mini cards, visual editor, map link on explicit action and optional closing reminder. Keep medical searches out of stored history.

## 3. Release checks

Follow [NEW-PROJECT.md](https://github.com/juju35/homeassistant-projects/blob/main/docs/NEW-PROJECT.md). Test missing and conflicting data, holidays and overnight schedules. Verify 22 translations, permissions, screenshots, HACS, supported Home Assistant versions and CI before publication.
