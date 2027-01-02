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

<p align="center">💛 <b>Free and open source.</b> Support my work with a coffee or a <a href="https://github.com/juju35/ha-pharmacies-france">star on GitHub ⭐</a><br>
<a href="https://buymeacoffee.com/julienstep9"><img src="https://cdn.buymeacoffee.com/buttons/v2/default-yellow.png" alt="Buy Me a Coffee" height="36"></a></p>

Home Assistant integration that answers **"which pharmacy is open near home?"** in mainland France and Corsica: the pharmacies of [OpenStreetMap](https://www.openstreetmap.org), read through [MagOSM](https://magosm.magellium.com), with Lovelace cards included. The nearest first, with its distance, its hours of the day on a bar, its phone number and the way there.

[![Open your Home Assistant instance and open a repository inside the Marketplace.](https://my.home-assistant.io/badges/hacs_repository.svg)](https://my.home-assistant.io/redirect/marketplace_repository/?owner=juju35&repository=ha-pharmacies-france&category=integration)

| Card | Type | What it shows |
|---|---|---|
| [Pharmacies France](#card) | `custom:pharmacies-france-card` | The pharmacies around, the nearest first, with their hours of the day on a bar, filters, and the details of each at a tap |
| [Pharmacies France Mini](#mini-card) | `custom:pharmacies-france-mini-card` | How many are open, the nearest one and until when, with a detail button to the full card |

| Card | Mini card |
|---|---|
| <img src="https://raw.githubusercontent.com/juju35/ha-pharmacies-france/main/screenshots/card.png" alt="The pharmacies around" width="400"> | <img src="https://raw.githubusercontent.com/juju35/ha-pharmacies-france/main/screenshots/mini.png" alt="The nearest open pharmacy" width="400"> |

## Features

- **Around home or around a town**: the location set in Home Assistant, or a commune found by its name or its postcode, within 1 to 20 km
- **Sorted by distance from home**, around a town too; for a town more than 50 km from home, distances are measured from its centre
- **Open, closing soon, closed or unknown**, read again every minute from the published hours, with the next change: *closes in 25 min*, *opens Wed 08:30*
- **The hours of the day on a bar**, lunch break included, with the time it is; a dashed bar when nobody published them
- **Public holidays**: when the published hours say nothing of them, the cards say so, and never show the pharmacy as open
- **Details** of a pharmacy, in a popup at a tap: address, hours of the week in your language, wheelchair access, prescription dispensing, phone, website, and the **directions** in Google Maps
- **Open ones never hidden**: in the evening or on a Sunday, an open pharmacy is listed even when many closed ones are nearer
- **On-call pharmacies**: a link to the service of the French health insurance, [pharmacie-de-garde.ameli.fr](https://pharmacie-de-garde.ameli.fr)
- **Filters**: all, open, or with wheelchair access. The first five are listed, a button shows the others
- **Favourite**: a star on its details puts a pharmacy first, in this browser
- **Illustrated header** on both cards: a pharmacy in its street, its cross lit when one is open around; night with a dark theme, `illustration: false` for the classic header
- **Header icon and status pill** in the colour of the state: green open, amber closing soon, grey closed or unknown
- **Detail button** on the mini card (top right): it unfolds the full card; a click anywhere outside brings the compact view back
- **A sensor per search**, for your automations: open or closed, how many are open, the next closing
- `custom:pharmacies-france-card` and `custom:pharmacies-france-mini-card`, **shipped with the integration** and loaded automatically, with a visual editor
- **No account, no key**. Several places can be followed
- English, French, German, Spanish, Serbian (Cyrillic and Latin), Italian, Dutch, European Portuguese, Polish, Romanian, Danish, Swedish, Bulgarian, Russian, Ukrainian, Hungarian, Slovak, Czech, Slovenian, Latvian and Greek

> [!NOTE]
> **On-call pharmacies are not listed**: the hours are the regular ones, as OpenStreetMap contributors published them. They can be missing or out of date. Call the pharmacy before you leave. For the one on call, see [pharmacie-de-garde.ameli.fr](https://pharmacie-de-garde.ameli.fr).

## Prerequisites

- Home Assistant 2025.8 or later
- A place in mainland France or Corsica
- An Internet connection: the directory is read once a day

<!-- ha-marketplace:exclude-start -->
## Installation

### Via the Marketplace (recommended)

Click the button below to add the repository directly:

[![Add to the Marketplace](https://my.home-assistant.io/badges/hacs_repository.svg)](https://my.home-assistant.io/redirect/marketplace_repository/?owner=juju35&repository=ha-pharmacies-france&category=integration)

Then click **Install** and restart Home Assistant.

Or manually:

1. Open **Settings → Marketplace → Add from link** (top right; this needs a GitHub account connected)
2. Add `https://github.com/juju35/ha-pharmacies-france` — Type: **Integration**
3. Open **Pharmacies France** and click **Install**
4. Restart Home Assistant

The cards are **part of the integration**: at startup they are added to the dashboard resources (`/pharmacies_france/pharmacies-france-card.js`, module). After an install or an update, restart Home Assistant and refresh the browser (clear the companion app cache if needed).

If your dashboards are in YAML mode, the cards are loaded on every page without going through the resources.

### Manual

1. Download `pharmacies_france.zip` from the [latest release](https://github.com/juju35/ha-pharmacies-france/releases/latest) (the repository alone does not hold the built cards)
2. Unzip it into `/config/custom_components/pharmacies_france/`
3. Restart Home Assistant
<!-- ha-marketplace:exclude-end -->

## Configuration

### Integration

[![Add integration](https://my.home-assistant.io/badges/config_flow_start.svg)](https://my.home-assistant.io/redirect/config_flow_start/?domain=pharmacies_france)

1. **Settings → Devices & services → Add integration → Pharmacies France**
2. Choose **Around home**, or **Around a town** and type its name or its postcode
3. Choose the radius, from 1 to 20 km (5 by default), and for a town pick the right one in the list

Add the integration again to follow another place. A search lists the twelve nearest pharmacies, and the twelve nearest open ones of the whole radius.

### Card types

| Card | Type |
|---|---|
| Pharmacies France | `custom:pharmacies-france-card` |
| Pharmacies France Mini | `custom:pharmacies-france-mini-card` |

### Visual editor

Edit a dashboard, click **Add card** and search for **Pharmacies France** or **Pharmacies France Mini**. The first search is preselected. Every option is in the editor, and options left at their default are kept out of the generated YAML.

### Minimal

Replace the entity with the one of your search.

```yaml
type: custom:pharmacies-france-card
entity: sensor.home_5_km
```

```yaml
type: custom:pharmacies-france-mini-card
entity: sensor.home_5_km
```

### Full options

```yaml
type: custom:pharmacies-france-card
entity: sensor.home_5_km
title: Pharmacies
illustration: true
animations: true
illustration_theme: auto
```

```yaml
type: custom:pharmacies-france-mini-card
entity: sensor.home_5_km
title: Pharmacies
illustration: true
animations: true
illustration_theme: auto
zoom: true
```

### Options reference

| Option | Card | Default | Description |
|---|---|---|---|
| `entity` | both | — | Sensor of the search to show. Required |
| `title` | both | Pharmacies (translated) | Card title |
| `illustration` | both | `true` | Illustrated header; `false` keeps the classic header (icon, title, status pill) |
| `animations` | both | `true` | The green crosses beat while a pharmacy is open. `false` stops everything that moves in this card, as the reduced motion setting of the system does for all of them |
| `illustration_theme` | both | `auto` | Day or night look of the illustrated header: `auto` (night with a dark Home Assistant theme), `day` or `night` |
| `zoom` | mini | `true` | Detail button at the top right of the mini card: it unfolds the full card |

### Entities

One sensor per search, named after it: `sensor.home_5_km` for a search of 5 km around a home called *Home*.

| State | Meaning |
|---|---|
| `open` | At least one pharmacy of the radius is open |
| `closed` | None is open, and the hours of the twelve nearest are known |
| `unknown` | None is known to be open, and the hours of some of the twelve nearest are unknown |
| `unavailable` | The directory could not be read |

| Attribute | What it gives |
|---|---|
| `open_count` | How many are open in the whole radius |
| `next_closing` | When the nearest open one closes |
| `locations` | The pharmacies, the nearest first: `name`, `km`, `status`, `next_change`, `hours` (as published), `week` (the next seven days), `address`, `phone`, `website`, `lat`, `lon`, `wheelchair`, `dispensing`, and `holiday` (true on a public holiday the hours say nothing of) |

The attributes are kept out of the history. There is no action, event or repair.

### Automation

A notification 30 minutes before the nearest open pharmacy closes:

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

### Diagnostics

**Settings → Devices & services → Pharmacies France → ⋮ → Download diagnostics** gives the version and whether the entry is loaded. No location is in it: the file can be attached to an issue.

## Screenshots

With fictional data.

### Card

| Light | Dark |
|---|---|
| <img src="https://raw.githubusercontent.com/juju35/ha-pharmacies-france/main/screenshots/card.png" alt="the card" width="400"> | <img src="https://raw.githubusercontent.com/juju35/ha-pharmacies-france/main/screenshots/card-dark.png" alt="the card, dark theme" width="400"> |

A pharmacy opened, with the hours of its week:

| Light | Dark |
|---|---|
| <img src="https://raw.githubusercontent.com/juju35/ha-pharmacies-france/main/screenshots/card-hours.png" alt="the hours of a pharmacy" width="400"> | <img src="https://raw.githubusercontent.com/juju35/ha-pharmacies-france/main/screenshots/card-hours-dark.png" alt="the hours of a pharmacy, dark theme" width="400"> |

### Mini card

| Light | Dark |
|---|---|
| <img src="https://raw.githubusercontent.com/juju35/ha-pharmacies-france/main/screenshots/mini.png" alt="mini card" width="400"> | <img src="https://raw.githubusercontent.com/juju35/ha-pharmacies-france/main/screenshots/mini-dark.png" alt="mini card, dark theme" width="400"> |

Unfolded with its detail button (top right; click it again or anywhere outside the card to go back):

| Light | Dark |
|---|---|
| <img src="https://raw.githubusercontent.com/juju35/ha-pharmacies-france/main/screenshots/mini-zoom.png" alt="mini card unfolded" width="400"> | <img src="https://raw.githubusercontent.com/juju35/ha-pharmacies-france/main/screenshots/mini-zoom-dark.png" alt="mini card unfolded, dark theme" width="400"> |

Classic header (`illustration: false`):

| Light | Dark |
|---|---|
| <img src="https://raw.githubusercontent.com/juju35/ha-pharmacies-france/main/screenshots/mini-classic.png" alt="mini card, classic header" width="400"> | <img src="https://raw.githubusercontent.com/juju35/ha-pharmacies-france/main/screenshots/mini-classic-dark.png" alt="mini card, classic header, dark theme" width="400"> |

### Animations

| Light | Dark |
|---|---|
| <img src="https://raw.githubusercontent.com/juju35/ha-pharmacies-france/main/screenshots/crosses.gif" alt="the crosses beat while a pharmacy is open, light" width="380"> | <img src="https://raw.githubusercontent.com/juju35/ha-pharmacies-france/main/screenshots/crosses-dark.gif" alt="the crosses beat while a pharmacy is open, dark" width="380"> |

## How it works

- **Directory**: read once a day for each search. After a failure, it is asked again after 5 minutes at the earliest.
- **Hours**: computed on your Home Assistant every minute, in French time, from the `opening_hours` published in OpenStreetMap. Hours that are missing or cannot be read give an unknown opening, never a closed one.
- **Public holidays**: the national ones. Hours with a holiday rule (`PH`) and pharmacies open 24/7 are followed as published.
- **Distances** are as the crow flies.
- **Wheelchair access and prescriptions**: shown only when published. Nothing shown says nothing about them.
- **Around a big city**, an area with more than 2,000 pharmacies is refused: choose a smaller radius.

What is sent, and to whom:

| Service | What it receives |
|---|---|
| [MagOSM](https://www.data.gouv.fr/datasets/localisation-des-pharmacies-dans-openstreetmap) | The area to search, widened to the next tenth of a degree, never your exact location |
| [geo.api.gouv.fr](https://geo.api.gouv.fr/) | The name or postcode of the town, at setup |
| [Google Maps](https://www.google.com/maps) | Nothing, until you ask for the directions: then the position of that pharmacy |

To debug:

```yaml
logger:
  logs:
    custom_components.pharmacies_france: debug
```

## Development

```bash
python -m pip install -r requirements_test.txt  # Python 3.14
python scripts/build.py                         # assembles src/ into the frontend/ folder of the integration
python -m pytest                                # integration tests
node --test test/*.test.mjs                     # card tests
pre-commit run -a                               # linters
```

The cards are in `src/`: `card.js` (both cards), `common.js` (header, redraw, languages), `patch.js` (redraw in place), `editor.js`, `picker.js`, `style.css`, `scene.svg` and the English texts in `en.json`. The other languages are in `custom_components/pharmacies_france/frontend/`, loaded on demand.

The built card is not committed: CI builds it on every push, and the release workflow puts it, minified, in the zip the Marketplace installs.

The **Screenshots** workflow renders the cards with fictional data on each pull request that changes them, and commits the captures to its branch.

### Releasing

1. Bump `version` in `custom_components/pharmacies_france/manifest.json` and `VERSION` in `const.py` (the card takes the one of the manifest)
2. Add a `## <version>` section at the top of [CHANGELOG.md](https://github.com/juju35/ha-pharmacies-france/blob/main/CHANGELOG.md)
3. Merge to `main`, then run the **Release** workflow by hand (`gh workflow run release.yml`): it creates the tag and the GitHub release with the changelog section as notes, and attaches `pharmacies_france.zip`

## Translations

The setup and the cards follow the language of Home Assistant. Currently supported:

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
| Српски | `sr` |
| Srpski (latinica) | `sr-Latn` |
| Română | `ro` |
| Dansk | `da` |
| Svenska | `sv` |
| Български | `bg` |
| Русский | `ru` |
| Українська | `uk` |
| Magyar | `hu` |
| Slovenčina | `sk` |
| Čeština | `cs` |
| Slovenščina | `sl` |
| Latviešu | `lv` |
| Ελληνικά | `el` |

Contributions for additional languages are welcome!

## Credits

Data © [OpenStreetMap contributors](https://www.openstreetmap.org/copyright), under the [ODbL](https://opendatacommons.org/licenses/odbl/) licence, published by [MagOSM](https://magosm.magellium.com) (Magellium).

## License

[MIT](https://github.com/juju35/ha-pharmacies-france/blob/main/LICENSE)

## Support

If you find this project useful, you can support its development:

<a href="https://buymeacoffee.com/julienstep9"><img src="https://cdn.buymeacoffee.com/buttons/v2/default-yellow.png" alt="Buy Me a Coffee" height="50"></a>
