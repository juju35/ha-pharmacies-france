# Changelog

## 1.4.1 - 2027-01-02

### Bug fixes
- A click under a card that folds no longer moves the page
- Opened from the last pharmacies of a long list, the details show whole

## 1.4.0 - 2027-01-02

### Features
- **The hours of the day on a bar** for each pharmacy, lunch break included, with the time it is. A dashed bar when its hours are not known.
- **Details in a popup** at a tap, instead of unfolding in the list: closed by its button, Escape or a click elsewhere.
- **Directions**: a button opens the route in Google Maps, instead of the map of OpenStreetMap.
- The header of both cards says how many pharmacies are open, the nearest open one and until when.
- The filters are buttons with their counts. The list shows five pharmacies and a button for the others, instead of scrolling inside the card.
- The cards follow the font and the tile colour of the Home Assistant theme.

### Bug fixes
- The cards are drawn again only when their pharmacies or the minute change, no longer at each change in the house, and in place: the header is not built again.
- With `illustration: false`, a page scrolled to its end no longer moves up every minute.
- On iPhone and iPad, a tap anywhere outside the card closes what is open.

## 1.3.0 - 2027-01-01

### Features
- **The header moves**: the green crosses beat while a pharmacy is open.
- **`animations: false`**: stops everything that moves in one card, and keeps its states and its buttons. In YAML and in the visual editor, for the full card and the mini card. The reduced motion setting of the system stops it everywhere.

## 1.2.2 - 2027-01-01

### Bug fixes
- Cards: show the hours of a pharmacy as a week, a line a day from today on, in the language and the clock (12 or 24 h) of Home Assistant, instead of the raw text of OpenStreetMap. The `locations` attribute gives them in `week`.

## 1.2.1 - 2027-01-01

### Bug fixes
- Cards: remove the on-call service added in 1.2.0, a private and paid one. A link to the free one of the French health insurance, [pharmacie-de-garde.ameli.fr](https://pharmacie-de-garde.ameli.fr), takes its place in the full card, above the list when none is open.

## 1.2.0 - 2027-01-01

### Features
- List the open pharmacies of the whole radius: the twelve nearest ones, and the twelve nearest open ones however far they are. `open_count` counts all those of the radius.
- When none is open, the cards show the national on-call service: 3237 (paid number) and its free website 3237.fr.

## 1.1.1 - 2027-01-01

### Bug fixes
- Cards: say when the entity does not exist, with its name, instead of an unknown opening.
- Cards: on a public holiday, say that the holiday hours are not published instead of an unknown opening. Each pharmacy of the `locations` attribute tells it with `holiday`.

## 1.1.0 - 2027-01-01

### Features
- Choose at setup between a search around home and a search around a town. A home search follows the location set in Home Assistant.
- Measure the distances from home and list the nearest to home first, around a town too when it is within 50 km.

### Bug fixes
- On a public holiday, show the opening as unknown when the published hours say nothing of holidays, instead of applying those of an ordinary day.

## 1.0.2 - 2027-01-01

### Bug fixes
- The mini card shows the same illustrated header as the full card when folded, with its status pill, its ground bar and a round detail button. A click elsewhere folds it back.
- Both cards: the sky goes on behind the title, the icon follows the status and stays on narrow cards, and the day is given only when the next change is not today.
- Use an icon that exists for the sensor and the cards.

## 1.0.1 - 2027-01-01

### Bug fixes
- Fix the setup failing with "Directory unavailable": the pharmacy directory is now called at its final address instead of one that redirects.
- Show the HTTP status in the error when the directory refuses a request.

## 1.0.0 - 2027-01-01

### Features
- Find nearby pharmacies, compare published hours and open contact details from Home Assistant.
