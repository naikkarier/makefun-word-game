// Staged screenshot scenes. Each scene plays the real match logic
// from a fixed seed to the named moment, then freezes there, so the
// screenshots show the game exactly as a player meets it.

import { makeSeededRandom } from './random.js';
import { createMatch, settleRound, startNextRound } from './match.js';
import { weighWord } from './words.js';

export const SHOT_CAPTIONS = {
  cover: 'HEAVY WORDS: YOUR WORD TIPS THE SEESAW, HEAVIER WINS',
  howto: 'HOW TO PLAY: RULES, CONTROLS AND THE PLANK-BREAK TWIST ON SCREEN',
  snap: 'OVER 30 SNAPS THE PLANK: RISK PAYS THE BRAVE, NOT THE GREEDY',
  final: 'MATCH RESULT: FINAL SCORE, ROUNDS WON, PRESS R TO PLAY AGAIN',
};

export function readShotRequest() {
  const query = new URLSearchParams(window.location.search);
  if (query.get('shot')) return query.get('shot');
  const hash = window.location.hash.replace(/^#/, '');
  const hashParams = new URLSearchParams(hash);
  return hashParams.get('shot');
}

export function stageShotScene(game, shotName) {
  game.caption = SHOT_CAPTIONS[shotName] || '';
  game.frozen = true;
  if (shotName === 'howto') {
    game.screen = 'title';
    game.match = createMatch(makeSeededRandom(11));
    return;
  }
  if (shotName === 'cover') {
    stageCoverScene(game);
    return;
  }
  if (shotName === 'snap') {
    stageSnapScene(game);
    return;
  }
  if (shotName === 'final') {
    stageFinalScene(game);
  }
}

function playScriptedRound(game, playerWord, professorWord) {
  const match = game.match;
  match.playerWord = playerWord;
  match.builtWord = playerWord;
  match.usedTileIndexes = match.playerRack
    .map((ch, i) => (playerWord.includes(ch) ? i : -1))
    .filter((i) => i >= 0)
    .slice(0, playerWord.length);
  match.professorWord = professorWord;
  settleRound(match, 0);
  match.tilt = match.tiltTarget;
}

function stageCoverScene(game) {
  game.screen = 'match';
  game.match = createMatch(makeSeededRandom(20261203));
  playScriptedRound(game, 'STONE', 'BRIDGE');
  startNextRound(game.match, 0);
  playScriptedRound(game, 'GARDEN', 'CASTLE');
  startNextRound(game.match, 0);
  game.match.playerRack = ['Q', 'U', 'I', 'Z', 'A', 'R', 'T', 'E', 'S'];
  playScriptedRound(game, 'QUIZ', 'BRIDGE');
  game.match.message = `QUIZ weighs ${weighWord('QUIZ')}, safe under the limit. Press ENTER for the next round.`;
}

function stageSnapScene(game) {
  game.screen = 'match';
  game.match = createMatch(makeSeededRandom(777));
  playScriptedRound(game, 'APPLE', 'GARDEN');
  startNextRound(game.match, 0);
  game.match.playerRack = ['S', 'T', 'O', 'N', 'E', 'A', 'R', 'L', 'P'];
  playScriptedRound(game, 'STONE', 'JAZZY');
  game.match.message = 'Professor Plank played JAZZY at 33. Over 30 snaps the plank.';
}

function stageFinalScene(game) {
  game.screen = 'match';
  game.match = createMatch(makeSeededRandom(4242));
  const script = [
    ['STONE', 'BRIDGE'],
    ['QUIZ', 'CASTLE'],
    ['GARDEN', 'JAZZY'],
    ['APPLE', 'FOREST'],
    ['JAZZ', 'STONE'],
    ['BRIDGE', 'QUIZ'],
    ['CASTLE', 'GARDEN'],
    ['QUIZ', 'STONE'],
  ];
  script.forEach(([playerWord, professorWord], index) => {
    if (index > 0) startNextRound(game.match, 0);
    playScriptedRound(game, playerWord, professorWord);
  });
  game.screen = 'final';
}
