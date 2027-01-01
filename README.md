# ha-pharmacies-france

<!-- ha-marketplace:exclude-start -->
[![Marketplace](https://img.shields.io/badge/Marketplace-Custom-41BDF5.svg)](https://www.home-assistant.io/integrations/marketplace/)
[![HACS Validation](https://github.com/juju35/ha-pharmacies-france/actions/workflows/hacs.yml/badge.svg)](https://github.com/juju35/ha-pharmacies-france/actions/workflows/hacs.yml)
[![Validate](https://github.com/juju35/ha-pharmacies-france/actions/workflows/validate.yml/badge.svg)](https://github.com/juju35/ha-pharmacies-france/actions/workflows/validate.yml)
[![Lint](https://github.com/juju35/ha-pharmacies-france/actions/workflows/lint.yml/badge.svg)](https://github.com/juju35/ha-pharmacies-france/actions/workflows/lint.yml)
[![Release](https://img.shields.io/github/v/release/juju35/ha-pharmacies-france)](https://github.com/juju35/ha-pharmacies-france/releases/latest)
[![License: MIT](https://img.shields.io/badge/License-MIT-yellow.svg)](https://github.com/juju35/ha-pharmacies-france/blob/main/LICENSE)
[![Buy Me a Coffee](https://img.shields.io/badge/Buy%20Me%20a%20Coffee-FFDD00?logo=buymeacoffee&logoColor=black)](https://buymeacoffee.com/julienstep9)
<!-- ha-marketplace:exclude-end -->

<p align="center"><img src="https://raw.githubusercontent.com/juju35/ha-pharmacies-france/main/custom_components/pharmacies_france/brand/icon.png" alt="Pharmacies France" width="120"></p>

<p align="center"><a href="https://buymeacoffee.com/julienstep9">Buy me a coffee</a> · <a href="https://github.com/juju35/ha-pharmacies-france">Star on GitHub</a><br><a href="https://buymeacoffee.com/julienstep9"><img src="https://cdn.buymeacoffee.com/buttons/v2/default-yellow.png" alt="Buy Me a Coffee" height="36"></a></p>

Find nearby pharmacies, compare published hours and open contact details from Home Assistant.

[![Add to the Marketplace](https://my.home-assistant.io/badges/hacs_repository.svg)](https://my.home-assistant.io/redirect/marketplace_repository/?owner=juju35&repository=ha-pharmacies-france&category=integration)

| Card type | Purpose |
|---|---|
| `custom:pharmacies-france-card` | Compare distances, opening hours and contact details |
| `custom:pharmacies-france-mini-card` | Show the nearest open result and expand the list |

<p align="center"><img src="https://raw.githubusercontent.com/juju35/ha-pharmacies-france/main/screenshots/card.png" width="300" alt="card"><img src="https://raw.githubusercontent.com/juju35/ha-pharmacies-france/main/screenshots/mini.png" width="300" alt="mini"></p>

## Features

### Card

Compare distances, opening hours and contact details.

### Mini card

Show the nearest open result and expand the list.

## Prerequisites

Home Assistant 2025.8.0 or later. Internet access is required for MagOSM and town lookup. Use a location in mainland France or Corsica.

<!-- ha-marketplace:exclude-start -->
## Installation

### Via the Marketplace (recommended)

Click the button below to add the repository directly.

[![Add to the Marketplace](https://my.home-assistant.io/badges/hacs_repository.svg)](https://my.home-assistant.io/redirect/marketplace_repository/?owner=juju35&repository=ha-pharmacies-france&category=integration)

Then click **Install** and restart Home Assistant.

Or manually

1. Open **Settings → Marketplace → Add from link**.
2. Enter `https://github.com/juju35/ha-pharmacies-france`.
3. Select **Integration** and add the repository.
4. Install the integration and restart Home Assistant.

### Manual

Extract the **pharmacies_france.zip** release into `config/custom_components/pharmacies_france/` and restart. For a source checkout, run `python3 scripts/build.py` from the repository root before copying `custom_components/pharmacies_france/`.

<!-- ha-marketplace:exclude-end -->

## Configuration

Add **Pharmacies France** in Settings → Devices & services. Choose **Around home** to search near the location set in Home Assistant, or **Around a town** to search by commune or postcode. Choose a radius of 1–20 km. Distances are measured from home and the nearest pharmacy comes first. For a town more than 50 km from home, they are measured from its centre. Use one entry per search. This release targets metropolitan France, including Corsica.

The nearest twelve matching records are sorted by straight-line distance. The sensor is open when at least one of those records is scheduled to be open. It is closed only when every result is known and closed. Missing hours produce unknown when no opening is confirmed. A failed download makes the sensor unavailable.

### Dashboard

Select the sensor in the visual editor. Use the actual entity ID assigned to the entry.

```yaml
type: custom:pharmacies-france-card
entity: sensor.brest_5_km
title: Pharmacies
illustration: true
illustration_theme: auto
```

Use `custom:pharmacies-france-mini-card` for the nearest open result and an expand button. Set `zoom: false` to hide it. Both editors support title, entity, illustration and auto/day/night. Filter by scheduled opening or wheelchair access. Expand a row for hours, published services, phone and directions. A star pins a favourite in this browser only.

### Optional reminder

The sensor exposes `open_count`, `locations` and `next_closing` for the nearest scheduled open result. Replace the entity ID in this example. Home Assistant creates a persistent notification only when the scheduled closing time is 30 minutes away.

```yaml
alias: Pharmacy reminder
triggers:
  - trigger: time_pattern
    minutes: "/1"
conditions:
  - condition: template
    value_template: >
      {% set end = as_timestamp(state_attr('sensor.brest_5_km', 'next_closing'), 0) %}
      {{ is_state('sensor.brest_5_km','open') and 1740 < end - as_timestamp(now()) <= 1800 }}
actions:
  - action: persistent_notification.create
    data:
      notification_id: pharmacy_closing
      message: Check the published closing time of your nearest pharmacy.
```

### Configuration options

| Option | Available in |
|---|---|
| `title`, `illustration`, `illustration_theme` | Both visual editor and YAML |
| `zoom` on the mini card | Both visual editor and YAML |
| `entity` | Both visual editor and YAML |

### Entities and diagnostics

Each location creates one sensor. Dashboard users with access to it can read the public pharmacy information in its attributes. There are no custom actions, events or repairs. Download diagnostics from the integration entry to check the version and whether the entry loaded.

## Screenshots

Examples with fictional data.

| Light | Dark |
|---|---|
| <img src="https://raw.githubusercontent.com/juju35/ha-pharmacies-france/main/screenshots/card.png" alt="card" width="360"> | <img src="https://raw.githubusercontent.com/juju35/ha-pharmacies-france/main/screenshots/card-dark.png" alt="card dark" width="360"> |
| <img src="https://raw.githubusercontent.com/juju35/ha-pharmacies-france/main/screenshots/mini.png" alt="mini" width="360"> | <img src="https://raw.githubusercontent.com/juju35/ha-pharmacies-france/main/screenshots/mini-dark.png" alt="mini dark" width="360"> |

## How it works

Regular opening hours are indicative. They do not identify on-call pharmacies. Confirm with the pharmacy before travelling. Holiday rules apply when specified in the published schedule. Otherwise the opening is unknown on a public holiday. A missing accessibility or prescription tag gives no information. Data can be incomplete or outdated.

[French commune search](https://geo.api.gouv.fr/) receives the town or postcode when supplied. [MagOSM](https://www.data.gouv.fr/datasets/localisation-des-pharmacies-dans-openstreetmap) receives an outward-rounded bounding box. The centre is kept locally. Directory data refreshes daily per search, with a five-minute retry delay after failure. The schedule is recalculated every minute in Europe/Paris. Requests are capped at 2,000 features and 6 MB. Reduce the radius if the area is too dense. OpenStreetMap opens only when the map link is selected.

© [OpenStreetMap contributors](https://www.openstreetmap.org/copyright), ODbL 1.0.

To debug, add this to `configuration.yaml` and remove it after testing.

```yaml
logger:
  logs:
    custom_components.pharmacies_france: debug
```

## Development

Use Python 3.14 and install `requirements_test.txt`. Run `python scripts/build.py` after modifying the card in `src/`. The generated JavaScript is ignored by Git and assembled again for releases. Run `pytest`, `node --test test/*.test.mjs`, `pre-commit run -a` and `python scripts/check_screenshots.py`. The screenshot workflow uses mock data.

```bash
python -m pip install -r requirements_test.txt
python scripts/build.py
python -m pytest
node --test test/*.test.mjs
python scripts/check_screenshots.py
```

The Screenshots workflow renders the compiled cards with fictional data and commits the results to the pull request through the GitHub App.

[Report an issue](https://github.com/juju35/ha-pharmacies-france/issues) · [Discussions](https://github.com/juju35/homeassistant-projects/discussions)

### Releasing

1. Update `custom_components/pharmacies_france/manifest.json` and `VERSION` in `const.py` together.
2. Add a dated section to [CHANGELOG.md](https://github.com/juju35/ha-pharmacies-france/blob/main/CHANGELOG.md). Run `python scripts/build.py` to derive the card version from the manifest.
3. Merge the reviewed change after validation. Run **Actions → Release → Run workflow** on `main` and verify the attached `pharmacies_france.zip`.

## Translations

Setup and dashboard controls follow the language of Home Assistant in 22 languages. Published names and source data retain their original wording.

| Language | Code |
|---|---|
| Français | `fr` |
| English | `en` |
| Deutsch | `de` |
| Español | `es` |
| Italiano | `it` |
| Nederlands | `nl` |
| Português (Portugal) | `pt` |
| Polski | `pl` |
| Serbian (Cyrillic) | `sr` |
| Serbian (Latin) | `sr-Latn` |
| Romanian | `ro` |
| Danish | `da` |
| Swedish | `sv` |
| Bulgarian | `bg` |
| Russian | `ru` |
| Ukrainian | `uk` |
| Hungarian | `hu` |
| Slovak | `sk` |
| Czech | `cs` |
| Slovenian | `sl` |
| Latvian | `lv` |
| Greek | `el` |

Contributions for additional languages are welcome!

## License

[MIT](https://github.com/juju35/ha-pharmacies-france/blob/main/LICENSE)

## Support

If you find this project useful, you can support its development:

<a href="https://buymeacoffee.com/julienstep9"><img src="https://cdn.buymeacoffee.com/buttons/v2/default-yellow.png" alt="Buy Me a Coffee" height="50"></a>
