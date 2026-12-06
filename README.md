# Wordmine

Seven letters. One vein. Dig out every word you can.

An original word game for the make.fun bounty
**"Build a Word Game People Want to Play"** (`u-janzen-madsen-2-build-a-word-game-people-want-to-1f4a2f01`).

## The game

Each round opens a new **vein** of 7 letters and gives you **75 seconds**.
Type or tap tiles to spell a word of 3 letters or more, using each letter at
most once, then press Enter or MINE IT. A mined word scores its **length
squared** (3 letters pay 9, 7 letters pay 49). Chain words without a miss to
build a **combo** (+5 per step, up to +25). Three rounds; the best total wins.

## The twist

- One letter in every vein glows **gold** — the **spark letter**. Any word
  that uses it scores **double**.
- One 7-letter word uses **every** letter in the vein: the **motherlode**,
  worth a flat **+100**. Hunt it.

## Controls

Keyboard: type letters, Backspace undoes, Enter mines, P pauses.
Mouse: tap tiles to spell, click MINE IT.

## Run it

Serve `game/` with any static server and open `index.html` — no install, no
network, no build step. Locally: `node serve.ts`, then open
http://localhost:8080.

## Layout

- `game/index.html` — the page shell and the how-to-play panel.
- `game/src/config.js` — tuning numbers and colours.
- `game/src/words.js` — the mine's book (729 words) and the ten veins.
- `game/src/world.js` — rounds, timer, scoring, word validation.
- `game/src/input.js` — keyboard and tile input, one draft word.
- `game/src/render.js` — DOM rendering.
- `game/src/shots.js` — the `?shot=start|play|lode|end` screenshot scenes.
- `game/src/main.js` — boot and the one loop.
- `game/src/random.js` — seeded RNG (mulberry32).
- `main.ts` — hands `game/` + `screenshots/` in as the entry (dossier via
  `vendor/makefun-game.ts`).
- `screenshots/` — 4 real renders of the game in a browser.
