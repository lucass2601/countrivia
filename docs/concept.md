# countrivia: Concept


## Goal

An app for learning the world map, built on active recall and spaced repetition. The first user is the developer; later it should serve others too. The target audience is curious teenagers and adults with little to moderate prior knowledge. It is meant for short sessions on a phone or desktop.

## Fixed principles

1. **Permanently non-commercial:** no ads, no purchases, no tracking, no mandatory account, open source.
2. **Only learning progress is rewarded.** No pressure tactics (no lives that block learning, no guilt-trip copy, no artificial scarcity).
3. **Usable offline,** without social features.

## Learning concept

### Skills

Each skill has its own learning state per country.

- **Location → Name** is the core. A new country starts with it.
- **Name → Location** is added per country once Location → Name is reasonably solid. You answer by tapping and start in the world or continent view.
- **Shape → Name** (isolated outline) is a later additional discipline, off by default.

### Answer modes for naming

- **Automatic** (default): a new country is first shown, then asked as multiple choice, later through free recall.
- Manually selectable: **multiple choice**, **typing**, **self-assessment**. When choosing, the app briefly explains the effect on the learning state.
- Multiple choice is rated more cautiously (intervals grow less) and does not lead to "mastered" on its own.
- "Mastered" can only be reached through free recall. Typing and self-assessment count equally.
- **Typing:** no suggestion list, typo tolerance, alternative names, "I don't know" button.
- **Self-assessment:** a prompt to commit to an answer before revealing it, then "knew it" or "didn't know it".

### Schedule and sessions

- **FSRS** (`ts-fsrs`) determines the reviews. The rating is derived from the answer.
- 10 to 15 questions per round, can be quit at any time without losing anything.
- 5 new countries per day by default (configurable).
- Due reviews take priority. With a large backlog, new countries pause. Continuing voluntarily is possible.
- Reviews are mixed across all started regions.

### Mistakes

- The solution appears immediately. Confused countries are both highlighted on the map.
- The country comes up again in the same session after a few other questions.
- Frequent confusion pairs are stored and deliberately practiced against each other.

### Order of new countries

- A custom default order as an editable file. The starting point is a simple calculation (for example Wikipedia page views over several years, population, area), corrected by hand.
- **World path:** first well-known, large anchor countries on each continent, then their neighborhoods in small groups.
- You can choose a region or mark individual countries as "learn next". Freely reordering the whole list comes later at the earliest.
- A placement test per region gives already known countries long review intervals right away.
- Background: two web searches (November 2026) found no representative ranking of how well known countries are.

### Free mode

Does not change the learning state.

## Content and map

- The default is **195 states** (193 UN members, Vatican City, Palestine).
- Each country can be switched on and off individually, without quick filters. Disabled countries stay visible, are not asked and keep their learning state.
- **Additional list** with disputed or partially recognized states (for example Taiwan, Kosovo, Western Sahara), with a neutral status note.
- Dependent territories are not asked. Disputed borders are drawn dashed.
- **Flat map with smooth panning and zooming** in Equal Earth. Regional views are projected so that shapes look familiar where possible.
- **Location → Name:** highlighted country with its surroundings, neighboring borders visible, no labels, automatically fitted view.
- Small states have marker circles with a generous tap area. No country is left out because of its size.
- **Languages:** German and English, more in the long term.

## Motivation and design

- The **world map fills with color** (new, in progress, solid, mastered), fades where knowledge is overdue and shows progress per continent.
- **Forgiving streak:** counts when reviews are done or a short minimum round is completed, 1 to 2 rest days per week, can be hidden.
- No XP, levels or reminders for now.
- **Lively, modern atlas:** the map at the center, clear colors, small animations, sounds that can be switched off, no mascot. No dark mode.

## Technology and operation

- **Stack:** Vue 3, TypeScript, Vite, Pinia, `vite-plugin-pwa`, IndexedDB (for example Dexie), `ts-fsrs`, `vue-i18n`, `d3-geo` with `d3-zoom`.
- The learning logic is a separate module without any Vue dependency.
- SVG versus Canvas is tested early with a prototype on a phone.
- **Data:** borders from Natural Earth, reduced at build time and shipped with the app. Country names from an open source such as Unicode CLDR, alternative names maintained by hand.
- **Storage:** local, with file export and import. A hint to install the app. The data model is designed so that optional sync is possible later.
- **Operation:** static PWA without a backend, Docker image for self-hosters, own public instance without analytics tools. The hosting provider is chosen before v1.0.
- **Name:** countrivia (lowercase). The domain countrivia.app is reserved.
- **License:** AGPL-3.0.

## Roadmap

### v0.1: "I can learn with it"

- Freely movable map with markers for small countries
- Location → Name with all answer modes
- FSRS, daily dose, sessions
- Feedback on mistakes
- Local storage with export and import
- PWA usable offline
- German and English

In v0.1 the app follows the default order across all 195 countries, without a country list, region selection or placement test.

**Success test:** use it yourself for two weeks, enjoy opening it and still be able to name learned countries after a few days off. Only then is v1.0 built.

### v1.0: "I can publish it"

- Name → Location
- World map that fills with color, with progress per continent
- Country list with on/off switches and the additional list
- Region selection and moving countries forward
- Placement test
- Streak
- Simple free mode without rating
- Confusion training

### Later

Shape → Name, game modes (for example a time race with local best scores, time pressure only in free mode), a few skill-based achievements, flags and quiz questions, sync, a mobile app (possibly with Capacitor, with opt-in reminders there), a globe.

## To be decided while building

- Thresholds for "solid" and "mastered" and the point at which Name → Location is added
- Mapping of answers to FSRS ratings
- Exact streak rules
- Formula for the default order

## To check before publishing

- Data licenses and the depiction of disputed borders
- Privacy policy and legal notice
- Rules for outside contributions before the first one arrives (AGPL and Apple's App Store)
- Name conflicts
