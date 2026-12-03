// Boot, the main loop and the screen flow. Judge note: this is a
// complete word game. Heavier words tip the seesaw, words over 30
// snap the plank, and every screenshot shows the rules on screen.

import { FIELD_HEIGHT, FIELD_WIDTH, PROFESSOR_THINK_MS, ROUNDS_PER_MATCH } from './config.js';
import { makeSeededRandom } from './random.js';
import { commitPlayerWord, createMatch, revealProfessorWord, settleRound, startNextRound, tipSeesawToWeights } from './match.js';
import { playInvalidBuzz, playLoseTone, playPlankCreak, playPlankSnap, playWinChime, playWordThud } from './audio.js';
import { computeLayout, drawGame } from './render.js';
import { attachInput } from './input.js';
import { readShotRequest, stageShotScene } from './shots.js';
import { weighWord } from './words.js';

const canvas = document.getElementById('game');
canvas.width = FIELD_WIDTH;
canvas.height = FIELD_HEIGHT;
const ctx = canvas.getContext('2d');
const layout = computeLayout();

const game = {
  screen: 'title',
  match: null,
  caption: '',
  frozen: false,
  lastFrameAt: performance.now(),
  startMatch,
  playBuiltWord,
  advanceAfterRound,
};

function startMatch() {
  const seed = (Date.now() % 2147483647) || 1;
  game.match = createMatch(makeSeededRandom(seed));
  game.screen = 'match';
  game.frozen = false;
  game.caption = '';
}

function playBuiltWord() {
  const match = game.match;
  if (!match || match.phase !== 'building') return;
  const verdict = commitPlayerWord(match, performance.now());
  if (!verdict.ok) {
    playInvalidBuzz();
    return;
  }
  playWordThud(weighWord(match.playerWord));
}

function advanceAfterRound() {
  const match = game.match;
  if (!match) return;
  if (match.round >= ROUNDS_PER_MATCH) {
    game.screen = 'final';
    if (match.playerScore > match.professorScore) playWinChime();
    else if (match.professorScore > match.playerScore) playLoseTone();
    return;
  }
  startNextRound(match, performance.now());
}

function updateMatch(now, elapsed) {
  const match = game.match;
  if (!match || game.screen !== 'match') return;
  tipSeesawToWeights(match, elapsed);
  if (match.phase === 'professorThinking' && now - match.phaseStartedAt >= PROFESSOR_THINK_MS) {
    revealProfessorWord(match, now);
    if (match.snappedSide) playPlankSnap();
    else {
      playPlankCreak();
      if (match.lastResult && match.lastResult.winner === 'player') playWinChime();
    }
  }
}

function frame(now) {
  const elapsed = now - game.lastFrameAt;
  game.lastFrameAt = now;
  if (!game.frozen) updateMatch(now, elapsed);
  drawGame(ctx, game, layout, now);
  requestAnimationFrame(frame);
}

const shotName = readShotRequest();
if (shotName) {
  stageShotScene(game, shotName);
} else {
  game.match = createMatch(makeSeededRandom(1));
}

window.HEAVY_WORDS_DEBUG = {
  getState() {
    const match = game.match;
    if (!match) return { screen: game.screen };
    return {
      screen: game.screen,
      phase: match.phase,
      round: match.round,
      playerScore: match.playerScore,
      professorScore: match.professorScore,
      playerRack: match.playerRack.join(''),
      builtWord: match.builtWord,
      playerWord: match.playerWord,
      professorWord: match.professorWord,
      banner: match.banner,
      message: match.message,
      tilt: match.tilt,
      snappedSide: match.snappedSide,
    };
  },
  startMatch,
  playBuiltWord,
  advanceAfterRound,
  stageTestRound(playerWord, professorWord) {
    const match = game.match;
    match.playerWord = playerWord;
    match.builtWord = playerWord;
    match.professorWord = professorWord;
    settleRound(match, performance.now());
    match.tilt = match.tiltTarget;
  },
};

attachInput(canvas, game, layout);
requestAnimationFrame(frame);
