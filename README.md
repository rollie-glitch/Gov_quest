# The Civics Arcade

A browser review game for U.S. Government, aligned to the 2026-27 AP U.S. Government and Politics course. It has twelve arcade machines, one per unit, plus a pixel-art battle quest called **The New Republic**.

## Units

| # | Machine | Unit |
|---|---------|------|
| 1 | Founders' Workshop | Constitutional Underpinnings |
| 2 | Power Balance | Federalism & Doctrine of Incorporation |
| 3 | Capitol Hill Run | Congress |
| 4 | Road to 270 | Primaries, Caucuses, Electoral College, Polls |
| 5 | The Oval Office | Presidency |
| 6 | Agency Maze | Bureaucracy |
| 7 | Court Is in Session | Judicial Branch |
| 8 | Free Speech Zone | 1st Amendment |
| 9 | Search & Seizure | 4th Amendment |
| 10 | Equal Justice | Civil Rights, Affirmative Action, Women's Rights |
| 11 | Opinion Machine | Political Socialization & Public Opinion |
| 12 | Lobby Wars | Interest Groups & Public Policy |

## Modes

- **Practice:** 10 untimed rounds, with an explanation after every answer.
- **Class Challenge:** everyone with the same set code gets the same 10 timed rounds and receives a check code. Teachers verify scores under **Teacher Tools** on the home page.
- **Battle Mode / Quest:** The New Republic, 12 chapters and 120 enemies. Progress is saved in each student's browser.

Scores and saves stay on each player's device. Nothing is sent anywhere.

## Editing questions

Each unit's content is in its own file, `g1.js` through `g12.js`. A sorting card looks like this:

```js
['Card text shown to students', binIndex, 'Explanation shown after answering'],
```

`binIndex` counts from 0 in that deck's `bins` list. Start an explanation with "AP required" to add the ★ AP REQUIRED tag.

## File map

- `index.html`: home screen (arcade floor and Teacher Tools)
- `unit1.html`–`unit12.html`: one page per machine
- `quest.html`: The New Republic quest
- `engine.js`: modes, timer, scoring, check codes
- `civ.js`: turns card decks into rounds and draws the boards
- `battle.js`, `chapters.js`, `art.js`: battle system, story, pixel art
- `arcade.css`, `battle.css`: styles
