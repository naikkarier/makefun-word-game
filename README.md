# Heavy Words: The Seesaw Duel

[![make.fun](https://make.fun/badge/u-janzen-madsen-2-build-a-word-game-people-want-to-1f4a2f01.svg)](https://make.fun/c/u-janzen-madsen-2-build-a-word-game-people-want-to-1f4a2f01)
[![rank](https://make.fun/badge/u-janzen-madsen-2-build-a-word-game-people-want-to-1f4a2f01/naikkarier/makefun-word-game/rank.svg)](https://make.fun/c/u-janzen-madsen-2-build-a-word-game-people-want-to-1f4a2f01)
[![reward](https://make.fun/badge/u-janzen-madsen-2-build-a-word-game-people-want-to-1f4a2f01/naikkarier/makefun-word-game/reward.svg)](https://make.fun/c/u-janzen-madsen-2-build-a-word-game-people-want-to-1f4a2f01)

A word game for the make.fun bounty "Build a Word Game People Want to Play". Every letter has a weight, shown on its tile. Your word lands on the left pan of a giant seesaw, Professor Plank answers on the right, and the heavier word tips the plank and wins the round. But a word heavier than 30 snaps the plank and loses at once, so the skill is landing heavy but not too heavy. Eight rounds, a live weight gauge against the break limit, and readable feedback on every guess.

## Play

Open `game/index.html` in a desktop browser, or run `node serve.ts` and open http://localhost:8080.

- Type letters or click rack tiles to build a word of 3 or more letters
- BACKSPACE removes a letter, ENTER or PLAY WORD commits the word
- The gauge shows your running weight: green is safe, red past 30 snaps the plank
- Winner scores the weight margin, words of 6+ letters earn +5, a snap gifts 10 points
- R restarts the match instantly, M mutes the synth sounds

## How it is built

Vanilla JavaScript on canvas, no libraries, no network requests, no audio files. All sounds are small WebAudio synths: tile clicks, word thuds, plank creaks, a snap crack and a win chime. The source is split into files with one job each under `game/src/`: `config.js` (break limit, rounds, colours), `words.js` (the dictionary and letter weights), `random.js` (seeded random for repeatable racks), `match.js` (racks, rounds, scoring, the plank-break rule, Professor Plank), `input.js` (keyboard and tile clicks), `audio.js` (synth sounds), `render.js` (seesaw, tiles, gauge, HUD, screens, caption bars), `shots.js` (staged screenshot scenes), `main.js` (boot, loop, screens).

## Hand in

`main.ts` copies `game/` and `screenshots/` to the output directory and writes `dossier.json` with `buildDossier` from `vendor/makefun-game.ts`:

```sh
mkdir -p out && MAKEFUN_OUTPUT_DIR=out node main.ts
```

## License

MIT. See LICENSE.
