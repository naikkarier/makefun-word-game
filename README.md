# Heavy Words: The Seesaw Duel

[![make.fun](https://make.fun/badge/u-janzen-madsen-2-build-a-word-game-people-want-to-1f4a2f01.svg)](https://make.fun/c/u-janzen-madsen-2-build-a-word-game-people-want-to-1f4a2f01)
[![rank](https://make.fun/badge/u-janzen-madsen-2-build-a-word-game-people-want-to-1f4a2f01/naikkarier/makefun-word-game/rank.svg)](https://make.fun/c/u-janzen-madsen-2-build-a-word-game-people-want-to-1f4a2f01)
[![reward](https://make.fun/badge/u-janzen-madsen-2-build-a-word-game-people-want-to-1f4a2f01/naikkarier/makefun-word-game/reward.svg)](https://make.fun/c/u-janzen-madsen-2-build-a-word-game-people-want-to-1f4a2f01)

A word game for the make.fun bounty "Build a Word Game People Want to Play". Every letter has a weight, shown on its tile. Your word lands on the left pan of a giant seesaw, Professor Plank answers on the right, and the heavier word tips the plank and wins the round. But a word heavier than 30 snaps the plank and loses at once, so the skill is landing heavy but not too heavy. Eight rounds against a Professor whose target weight climbs every round, a live risk meter against the snap line, win-streak multipliers, Perfect Balance bonuses, and readable feedback on every play.

## Play

Open `game/index.html` in a desktop browser (any static file server works too).

- Type letters or click rack tiles to build a word of 3 or more letters
- BACKSPACE removes a letter, ENTER or PLAY WORD commits the word
- The risk meter shows your running weight: green is safe, orange is the danger zone, over 30 snaps the plank
- Winner scores the weight margin; words of 6+ letters earn +5; winning by 2 or less (or landing exactly on 30) earns the Perfect Balance +8; a snap gifts the other player 10 points; win streaks multiply your points (x2 at two in a row, x3 at four)
- R restarts the match, M mutes the synth sounds

## How it is built

Vanilla JavaScript ES modules and one stylesheet, no libraries, no network requests, no audio files. All sounds are small WebAudio synths: tile clicks, word thuds, plank creaks, a snap crack and a win chime. The source is split into files with one job each under `game/src/`: `words.js` (the dictionary and letter weights), `duel.js` (racks, rounds, scoring, the snap rule, Professor Plank), `render.js` (tiles, risk meter, seesaw, banners, HUD, final scoreboard), `input.js` (keyboard and tile clicks), `sound.js` (synth sounds), `main.js` (boot, match state machine, screenshot staging), `style.css` (the sunset fairground look).

## Hand in

`main.ts` copies `game/` and `screenshots/` to the output directory and writes `dossier.json` with `buildDossier` from `vendor/makefun-game.ts`:

```sh
mkdir -p out && MAKEFUN_OUTPUT_DIR=out node main.ts
```

## License

MIT. See LICENSE.
