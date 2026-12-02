# countrivia: Tasks

Progress tracker for building what [concept.md](concept.md) describes. The concept says **what and why**, this file says **what is done and what can be done next**. If they disagree, the concept wins.


## Work on a task

1. Take the task the user named. Otherwise continue a `DOING` task if there is one, else take the first `READY` one. If the named task is blocked, tell the user by what before doing anything.
2. Set it to `[~]` and read the concept sections listed under it.
3. Build it until every point of **Done when** holds, and check each one by running something.
4. Set it to `[x]`. Add an `Outcome:` line only for what the next agent cannot see in the code: a decision, its reason, a trap.
5. Stopping early: leave it at `[~]` and add a `Handoff:` line with what works, what is missing and the next step.


**Changing the list:** work discovered on the way becomes a new task with the next free ID and its `needs`, in the order it should be done. IDs are never reused or renumbered. If a task is too big for one session, split it and update every `needs` that pointed to it.

**Line format:** `- [ ] T000 Title (needs: T000, T000)` or `(needs: none)`. States: `[ ]` open, `[~]` in progress, `[x]` done.

## v0.1: "I can learn with it"

### Foundation and data

- [x] T101 Project scaffold (needs: none)
  - Concept: Technology and operation
  - Done when: Vue 3, TypeScript, Vite, Pinia and vue-i18n are set up; dev, build, type check, lint and unit tests each run through one `package.json` script and pass.
  - Outcome: pnpm through corepack, ESLint + Prettier, tests next to the file as `*.test.ts`.
    - The learning logic goes to `src/learning/`, created with T112. No lint rule bans Vue there; the concept's rule is kept by how the code is written.
    - TypeScript stays on 6.0 because `typescript-eslint` does not support 7 yet.
    - There are no tests yet, so `pnpm test` passes without any. Tests run in Node; component tests would first need `jsdom` and `@vue/test-utils`.
    - The type check finds missing German messages, but not unknown message keys in `$t()`.
    - Templates use the global `$t`, so that they need no `useI18n` import.
- [x] T102 Country dataset (needs: T101)
  - Concept: Content and map; Technology and operation (Data)
  - Done when: a script generates the dataset of 193 UN members, Vatican City and Palestine from an open source such as CLDR, each with a stable ID and a German and English name; a test asserts exactly 195 entries with both names.
  - Decided: the generated file is never edited by hand; the script always overwrites it, and that must be obvious from the file or its location.
  - Outcome: CLDR 49 for the names and the list of UN members. The dataset holds only what is needed now; the task that needs more adds it. `pnpm generate:countries` rewrites `src/data/generated/`.
    - IDs are ISO 3166-1 alpha-2. Saved progress will refer to them, so they must not change.
    - Scripts run directly in Node, which does not know `@`: only `import type` may use it there.
    - Names are CLDR's main names without exceptions, as decided by the maintainer; see T128.
    - CLDR's short and variant names (`-alt-short`, `-alt-variant`) are a starting point for T103.
- [ ] T103 Alternative names (needs: T102)
  - Concept: Answer modes for naming (Typing); Technology and operation (Data)
  - Done when: a hand-maintained file, separate from generated data, has been gone through for all 195 countries in both languages; a test finds no name that belongs to two countries.
- [ ] T104 Map geometry pipeline (needs: T102)
  - Concept: Content and map; Technology and operation (Data)
  - Done when: a build-time script turns Natural Earth into reduced geometry that ships with the app; a test asserts that each of the 195 countries has geometry and that small states have a marker point; unasked territories are still drawn; the shipped size is noted in `Outcome:`.
  - Watch out: coarse Natural Earth scales omit some microstates, and Natural Earth has its own features for disputed areas that do not match the 195 list.
- [ ] T105 Compute the default order (needs: T102)
  - Concept: Order of new countries
  - Done when: a script produces an editable order file containing all 195 countries once, following the world path (anchors per continent, then neighborhoods in small groups); the continents it needs are added to the dataset; regenerating does not silently overwrite hand edits; the formula is in `Outcome:`.
  - Decided: six continents, with CLDR's Americas split (Central America and the Caribbean in North America). Border cases follow CLDR (Russia in Europe; Türkiye, Cyprus and the Caucasus in Asia).
- [ ] T106 USER Correct the default order by hand (needs: T105)
  - Concept: Order of new countries
  - Done when: the maintainer has gone through the order file. Only the success test waits for this.

### Map

- [ ] T107 Prototype SVG versus Canvas (needs: T104)
  - Concept: Content and map; Technology and operation
  - Done when: both variants pan and zoom the full Equal Earth map and open on a phone; how a regional view with familiar shapes (its own projection) fits together with free zooming has been tried; results and a recommendation are in `Outcome:`.
  - Watch out: development happens in WSL2, so a phone on the LAN does not reach the dev server without extra network setup.
- [ ] T108 USER Choose SVG or Canvas on a phone (needs: T107)
  - Done when: the maintainer has tried both on a phone and chosen one.
- [ ] T109 Map component (needs: T108)
  - Concept: Content and map
  - Done when: the world map in Equal Earth pans and zooms by touch, mouse and wheel, adapts to its container, and the prototype code is gone.
- [ ] T110 Question view on the map (needs: T109)
  - Concept: Content and map (Location → Name)
  - Done when: for any country the map shows it highlighted with surroundings, visible neighboring borders and no labels, fitted automatically and in a regional projection; small states have marker circles; checked visually for a huge country, a microstate, an island state, a country across the antimeridian and one at high latitude.

### Learning logic

- [ ] T111 USER Decide the learning rules (needs: none)
  - Concept: Answer modes for naming; Schedule and sessions; To be decided while building
  - Done when: these are decided: answer to FSRS rating per mode; how multiple choice slows interval growth; when automatic mode moves from shown to multiple choice to free recall; thresholds for "solid" and "mastered"; backlog size at which new countries pause; how many questions later a mistake comes back.
- [ ] T112 Learning state and scheduling (needs: T101, T111)
  - Concept: Skills; Answer modes for naming; Schedule and sessions
  - Docs: https://open-spaced-repetition.github.io/ts-fsrs/llms.txt
  - Done when: state is kept per country and skill using `ts-fsrs`; tests cover each rule from T111, including that multiple choice alone never reaches "mastered".
- [ ] T113 Session planner (needs: T112)
  - Concept: Schedule and sessions; Mistakes
  - Done when: tests cover round length 10 to 15, due reviews first, the daily limit on new countries, the pause with a large backlog, mixing across regions, the return of mistakes in the same session, continuing voluntarily, and quitting at any point without loss.
- [ ] T114 Answer checking for typing (needs: T103)
  - Concept: Answer modes for naming (Typing)
  - Done when: case, accents, small typos and alternative names are accepted in both languages; a test over all pairs shows that no country's correct name is accepted for another country (Niger/Nigeria, Iran/Iraq).
- [ ] T115 Local storage (needs: T112)
  - Concept: Technology and operation (Storage); Mistakes
  - Done when: learning state, answer history and settings survive a reload in IndexedDB; the schema is versioned and suits later sync; the history records which country was given instead, so confusion pairs can be found later.
  - Decided: progress for an ID that is no longer in the dataset is kept but ignored everywhere; it counts again if the ID returns.

### App

- [ ] T116 App shell and visual base (needs: T101)
  - Concept: Motivation and design; Content and map (Languages)
  - Done when: start, session and settings screens exist as empty frames in the "lively, modern atlas" look, on phone and desktop; every visible text comes from vue-i18n in German and English.
- [ ] T117 First full learning round with self-assessment (needs: T105, T110, T113, T115, T116)
  - Concept: Skills; Answer modes for naming (Self-assessment); Schedule and sessions
  - Done when: in the running app a new country is shown first and then asked Location → Name; the answer is committed before revealing; a round can be finished or quit, and after a reload the progress is still there.
- [ ] T118 Multiple choice mode (needs: T117)
  - Concept: Answer modes for naming
  - Done when: a round can be played with multiple choice; wrong options are plausible (nearby or similar) and unique; answers are rated by the cautious rules.
- [ ] T119 Typing mode (needs: T114, T117)
  - Concept: Answer modes for naming (Typing)
  - Done when: a round can be played by typing on phone and desktop, without suggestions from the app or the browser, with an "I don't know" button.
- [ ] T120 Settings (needs: T115, T116)
  - Concept: Schedule and sessions; Content and map (Languages)
  - Done when: new countries per day (default 5) and language can be changed and are remembered.
  - Decided: English is the fallback (`DEFAULT_LOCALE`) and the language on first start for now. Adopting the device language comes later, with no date yet.
- [ ] T121 Automatic mode and mode choice (needs: T118, T119, T120)
  - Concept: Answer modes for naming
  - Done when: automatic is the default and follows the steps from T111; every mode can be selected, with a short explanation of its effect on the learning state.
- [ ] T122 Feedback on mistakes (needs: T118, T119)
  - Concept: Mistakes
  - Done when: after a wrong answer the solution appears immediately; if a country was confused with another, both are highlighted on the map, even when they are far apart.
- [ ] T123 Export and import (needs: T115, T116)
  - Concept: Technology and operation (Storage)
  - Done when: exporting, clearing the storage and importing restores the same state; a damaged or foreign file is rejected without changing anything.
  - Decided: IDs that are not in the dataset do not make a file damaged or foreign; they are handled as in T115.
- [ ] T124 Offline PWA (needs: T117)
  - Concept: Fixed principles; Technology and operation
  - Done when: the production build is installable, completes a round with the network off after the first load, makes no third-party requests, and shows a hint to install.

### Finish v0.1

- [ ] T128 USER Review the display names (needs: T117)
  - Concept: Content and map; Technology and operation (Data)
  - Done when: the maintainer has seen the names in the running app and decided which ones differ from CLDR's main name; the changes are made in the script, not in the generated file.
  - Candidates so far: "Palestinian Territories", "Myanmar (Burma)", and both Congos, whose names contain the capital.
- [ ] T125 USER Choose how the phone reaches v0.1 (needs: none)
  - Concept: Technology and operation (Operation)
  - Done when: the maintainer has chosen an HTTPS address for the success test. A PWA needs HTTPS, so this is needed before the hosting decision for v1.0 (T217). Stored progress is tied to the address; moving later means export and import.
- [ ] T126 Deploy and check v0.1 (needs: T121, T122, T123, T124, T125)
  - Concept: Roadmap (v0.1)
  - Done when: every v0.1 roadmap point has been checked in the deployed production build, in both languages.
- [ ] T127 USER Success test (needs: T106, T126, T128)
  - Concept: Roadmap (Success test)
  - Done when: the maintainer has used it for two weeks and says whether the test passed. **All of v1.0 waits for this.** If it failed, keep this open and add v0.1 tasks for what was missing.

## v1.0: "I can publish it"

Rough until T127 is done. Then review this section with the maintainer before starting it.

### Learning

- [ ] T201 USER Decide when Name → Location is added (needs: T127)
  - Concept: Skills; To be decided while building
- [ ] T202 Tapping countries on the map (needs: T127)
  - Concept: Content and map
  - Done when: every one of the 195 countries can be hit on a phone; small states have a generous tap area without stealing taps from neighbors.
- [ ] T203 Name → Location (needs: T201, T202)
  - Concept: Skills
  - Done when: the skill has its own learning state, joins per country at the point from T201 and starts in the world or continent view.
- [ ] T204 World map that fills with color (needs: T127)
  - Concept: Motivation and design
  - Done when: the four states are distinguishable, overdue knowledge fades, and progress per continent is shown.
- [ ] T205 Confusion training (needs: T127)
  - Concept: Mistakes
  - Done when: frequent confusion pairs from the answer history are practiced against each other.
- [ ] T206 Free mode without rating (needs: T127)
  - Concept: Free mode
  - Done when: a test shows that a free round leaves the learning state unchanged.
- [ ] T207 USER Decide the streak rules (needs: T127)
  - Concept: Motivation and design; To be decided while building
- [ ] T208 Streak (needs: T207)
  - Concept: Motivation and design; Fixed principles
  - Done when: tests cover the rules from T207 including rest days and time zones; it can be hidden.
- [ ] T209 Animations and sounds (needs: T127)
  - Concept: Motivation and design
  - Done when: sounds can be switched off and reduced motion is respected.

### Countries and order

- [ ] T210 Additional list (needs: T127)
  - Concept: Content and map
  - Done when: each entry has geometry, names and a neutral status note in both languages. The maintainer has confirmed which states are on the list.
- [ ] T211 Disputed borders dashed (needs: T127)
  - Concept: Content and map
- [ ] T212 Country list with on/off switches (needs: T210)
  - Concept: Content and map
  - Done when: disabled countries stay visible, are not asked and keep their learning state; the additional list is included.
- [ ] T213 Region selection and "learn next" (needs: T212)
  - Concept: Order of new countries
- [ ] T214 Placement test per region (needs: T213)
  - Concept: Order of new countries
  - Done when: countries known in the test get long review intervals right away.

### Publishing

- [ ] T215 Check data licenses and disputed borders (needs: T210, T211)
  - Concept: To check before publishing
  - Done when: every bundled data source is listed with license and required attribution, and the maintainer has approved how disputed borders are drawn.
- [ ] T216 Check name conflicts (needs: T127)
  - Concept: To check before publishing
  - Done when: findings with sources are in `Outcome:` and the maintainer has confirmed the name.
- [ ] T217 USER Choose the hosting provider (needs: T127)
  - Concept: Technology and operation (Operation)
- [ ] T218 USER Privacy policy and legal notice (needs: T217)
  - Concept: To check before publishing
- [ ] T219 USER Rules for outside contributions (needs: T127)
  - Concept: To check before publishing
- [ ] T220 Docker image for self-hosters (needs: T127)
  - Concept: Technology and operation (Operation)
  - Done when: the image serves the production build as an installable PWA.
- [ ] T221 Publish v1.0 (needs: T203, T204, T205, T206, T208, T209, T213, T214, T215, T216, T217, T218, T219, T220)
  - Concept: Roadmap (v1.0)
  - Done when: every v1.0 roadmap point is checked on the public instance, and the maintainer has explicitly approved going public.

## Later

Deliberately not broken down; see "Later" in the concept's roadmap.
