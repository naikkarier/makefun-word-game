// Heavy Words: The Seesaw Duel. Build the heaviest word you can
// from a 9-tile rack: heavier wins the round, over 30 snaps the
// plank. Eight rounds against Professor Plank, whose target weight
// climbs every round. This file boots the game, runs the match
// state machine and stages the deterministic screenshot scenes.

import {
  SNAP_LIMIT,
  TOTAL_ROUNDS,
  chooseProfWord,
  createMatch,
  dealRack,
  profTargetForRound,
  resolveRound,
} from './duel.js';
import { isValidWord, weighWord } from './words.js';
import {
  fillExampleTiles,
  hideBanner,
  renderBuilder,
  renderFinal,
  renderHud,
  renderMeter,
  renderRack,
  renderSeesaw,
  setMessage,
  setPlayButtons,
  setProfBubble,
  showBanner,
  showCaption,
} from './render.js';
import { attachInput } from './input.js';
import {
  isSoundEnabled,
  playErrorBuzz,
  playLoseTone,
  playPlankCreak,
  playPlankSnap,
  playTileClick,
  playTileRemove,
  playWinChime,
  playWordThud,
  toggleSound,
} from './sound.js';

const PROF_TAUNTS = [
  'Beat my target, if you dare!',
  'Heavy letters, heavy risk...',
  'The plank remembers every snap.',
  'Mind the gold tiles, challenger.',
  'Twenty-three? Child\'s play.',
  'I have never snapped. Almost never.',
  'The seesaw favours the bold.',
  'Final round. No mercy.',
];

let match = null;
let phase = 'howto'; // howto | build | resolved | final
let rackTiles = [];
let builderIndexes = [];
let lastRecord = null;

const currentWord = () => builderIndexes.map((i) => rackTiles[i]).join('');
const currentWeight = () => weighWord(currentWord());
const usedIndexes = () => new Set(builderIndexes);

function refreshBuildView() {
  const word = currentWord();
  const weight = currentWeight();
  const target = profTargetForRound(match.round);
  renderHud(match);
  renderMeter(weight, target);
  renderRack(rackTiles, usedIndexes(), onTileClick);
  renderBuilder(word, weight);
  renderSeesaw({
    playerWord: word,
    playerWeight: weight,
    profWord: '',
    profWeight: 0,
    profTarget: target,
  });
  setPlayButtons({ canPlay: word.length >= 3 && isValidWord(word), showNext: false });
  if (weight > SNAP_LIMIT) {
    setMessage(`${word} = ${weight}. Over 30 snaps the plank! Remove a letter.`, true);
  } else if (word.length >= 3 && isValidWord(word)) {
    setMessage(
      weight >= target
        ? `${word} is a word: ${weight}. Heavier than the Professor's target!`
        : `${word} is a word: ${weight}. Still lighter than the target ${target}.`,
    );
  } else if (word.length >= 3) {
    setMessage(`${word} is not in the dictionary yet. Keep building.`);
  } else {
    setMessage('Build a word from your rack. Heavier wins, over 30 snaps.');
  }
}

function beginRound() {
  const dealt = dealRack(match.rng, match.round);
  rackTiles = dealt.tiles;
  builderIndexes = [];
  lastRecord = null;
  phase = 'build';
  hideBanner();
  setProfBubble(PROF_TAUNTS[match.round - 1]);
  refreshBuildView();
}

function startMatch(seed) {
  match = createMatch(seed);
  document.getElementById('howto').classList.add('hidden');
  document.getElementById('final').classList.add('hidden');
  beginRound();
}

function verdictText(record) {
  const { playerWord, playerWeight, profWord, profWeight } = record;
  if (record.playerSnapped && record.profSnapped) return 'DOUBLE SNAP! BOTH OVER 30 — NO POINTS';
  if (record.playerSnapped) return `SNAP! ${playerWord} = ${playerWeight} — PROF +${record.pointsProf}`;
  if (record.profSnapped) return `PROF SNAPPED! ${profWord} = ${profWeight} — YOU +${record.pointsPlayer}`;
  if (record.winner === 'tie') return `DEAD LEVEL AT ${playerWeight} — NO POINTS`;
  if (record.winner === 'player') return `${playerWord} ${playerWeight} BEATS ${profWord} ${profWeight} — YOU +${record.pointsPlayer}`;
  return `${profWord} ${profWeight} BEATS ${playerWord} ${playerWeight} — PROF +${record.pointsProf}`;
}

// The meter verdict once a round is decided: the result, not the
// building advice the live meter gives mid-word.
function resolvedVerdict(record) {
  if (record.playerSnapped && record.profSnapped) return { text: 'DOUBLE SNAP', cls: 'snap' };
  if (record.playerSnapped) return { text: 'SNAP!', cls: 'snap' };
  if (record.profSnapped) return { text: 'PROF SNAPPED', cls: 'snap' };
  if (record.winner === 'player') return { text: 'YOU WIN', cls: '' };
  if (record.winner === 'prof') return { text: 'PROF WINS', cls: 'danger' };
  return { text: 'DEAD LEVEL', cls: 'danger' };
}

function profReaction(record) {
  if (record.profSnapped) return 'My word! My beautiful word!';
  if (record.playerSnapped) return 'Splinters! Just as I planned.';
  if (record.winner === 'player') return record.badges.some((b) => b.includes('PERFECT'))
    ? 'Perfect balance... impossible!'
    : 'Hmph. A lucky heaviness.';
  if (record.winner === 'prof') return 'The plank bows to me, as always.';
  return 'Dead level. How undignified.';
}

function playWord() {
  const word = currentWord();
  if (word.length < 3) {
    setMessage('Words need at least 3 letters.', true);
    playErrorBuzz();
    return;
  }
  if (!isValidWord(word)) {
    setMessage(`${word} is not in the dictionary. Rearrange your tiles.`, true);
    playErrorBuzz();
    return;
  }
  const profWord = chooseProfWord(match.rng, match.round);
  const record = resolveRound(match, word, profWord);
  lastRecord = record;
  phase = 'resolved';
  playWordThud();
  playPlankCreak();
  const snappedSide = record.playerSnapped && record.profSnapped
    ? 'both'
    : record.playerSnapped ? 'player' : record.profSnapped ? 'prof' : null;
  if (snappedSide) playPlankSnap();
  else if (record.winner === 'player') playWinChime();
  else if (record.winner === 'prof') playLoseTone();

  renderHud(match, record.round);
  renderMeter(record.playerWeight, profTargetForRound(record.round), resolvedVerdict(record));
  renderRack(rackTiles, usedIndexes(), onTileClick);
  renderBuilder(word, record.playerWeight);
  renderSeesaw({
    playerWord: record.playerWord,
    playerWeight: record.playerWeight,
    profWord: record.profWord,
    profWeight: record.profWeight,
    profTarget: profTargetForRound(record.round),
    snappedSide,
  });
  showBanner(verdictText(record), record.badges);
  setProfBubble(profReaction(record));
  setMessage(
    match.finished
      ? 'The duel is decided. See the final result!'
      : snappedSide
        ? 'Over 30 snaps the plank. Round over: press NEXT ROUND or ENTER.'
        : 'Round over. Press NEXT ROUND or ENTER.',
  );
  setPlayButtons({ canPlay: false, showNext: true });
  document.getElementById('btn-next').textContent = match.finished ? 'SEE FINAL RESULT' : 'NEXT ROUND';
}

function showFinal() {
  phase = 'final';
  renderFinal(match);
  document.getElementById('final').classList.remove('hidden');
}

function onTileClick(index) {
  if (phase !== 'build') return;
  const at = builderIndexes.indexOf(index);
  if (at >= 0) {
    builderIndexes.splice(at, 1);
    playTileRemove();
  } else {
    builderIndexes.push(index);
    playTileClick();
  }
  refreshBuildView();
}

function onLetter(letter) {
  if (phase !== 'build') return;
  const index = rackTiles.findIndex((tile, i) => tile === letter && !usedIndexes().has(i));
  if (index < 0) {
    setMessage(`No ${letter} tile left in your rack.`, true);
    playErrorBuzz();
    return;
  }
  builderIndexes.push(index);
  playTileClick();
  refreshBuildView();
}

function onBackspace() {
  if (phase !== 'build' || !builderIndexes.length) return;
  builderIndexes.pop();
  playTileRemove();
  refreshBuildView();
}

function onClear() {
  if (phase !== 'build') return;
  builderIndexes = [];
  playTileRemove();
  refreshBuildView();
}

function onEnter() {
  if (phase === 'howto') startMatch(Date.now() % 1000000000);
  else if (phase === 'build') playWord();
  else if (phase === 'resolved') onNext();
  else if (phase === 'final') startMatch(Date.now() % 1000000000);
}

function onNext() {
  if (phase !== 'resolved') return;
  if (match.finished) showFinal();
  else beginRound();
}

function onRestart() {
  startMatch(Date.now() % 1000000000);
}

function onToggleSound() {
  const on = toggleSound();
  document.getElementById('btn-sound').textContent = on ? 'SOUND ON (M)' : 'SOUND OFF (M)';
}

// ---- deterministic screenshot staging (?shot=cover|howto|snap|final) ----

function stageBaseMatch(round, scorePlayer, scoreProf, streakPlayer) {
  match = createMatch(20261204);
  match.round = round;
  match.scorePlayer = scorePlayer;
  match.scoreProf = scoreProf;
  match.streakPlayer = streakPlayer;
  document.getElementById('howto').classList.add('hidden');
  document.getElementById('final').classList.add('hidden');
}

function stageCover() {
  stageBaseMatch(5, 64, 41, 4);
  rackTiles = ['Q', 'J', 'A', 'Z', 'E', 'Z', 'R', 'S', 'T'];
  builderIndexes = [1, 2, 3, 5]; // J A Z Z = 29
  phase = 'build';
  setProfBubble('Careful... that plank is creaking!');
  refreshBuildView();
  setMessage('JAZZ = 29. One point from a snap. Play it, or play safe?');
  showCaption('BUILD THE HEAVIEST WORD YOU CAN. OVER 30 SNAPS THE PLANK. HEAVIER WINS THE ROUND.');
}

function stageHowto() {
  stageBaseMatch(1, 0, 0, 0);
  rackTiles = dealRack(match.rng, 1).tiles;
  builderIndexes = [];
  phase = 'howto';
  refreshBuildView();
  document.getElementById('howto').classList.remove('hidden');
  showCaption('RULES, CONTROLS AND THE SNAP TWIST, ON ONE PANEL');
}

function stageSnap() {
  stageBaseMatch(6, 71, 58, 1);
  rackTiles = ['Q', 'U', 'I', 'Z', 'E', 'R', 'A', 'S', 'T'];
  builderIndexes = [0, 1, 2, 3]; // QUIZ = 22
  const record = resolveRound(match, 'QUIZ', 'JAZZY'); // Professor snaps at 33
  lastRecord = record;
  phase = 'resolved';
  renderHud(match, record.round);
  renderMeter(record.playerWeight, profTargetForRound(record.round), resolvedVerdict(record));
  renderRack(rackTiles, usedIndexes(), onTileClick);
  renderBuilder(record.playerWord, record.playerWeight);
  renderSeesaw({
    playerWord: record.playerWord,
    playerWeight: record.playerWeight,
    profWord: record.profWord,
    profWeight: record.profWeight,
    profTarget: profTargetForRound(record.round),
    snappedSide: 'prof',
  });
  showBanner(verdictText(record), record.badges);
  setProfBubble('My word! My beautiful word!');
  setMessage('The Professor got greedy. Round over: press NEXT ROUND.');
  setPlayButtons({ canPlay: false, showNext: true });
  showCaption('OVER 30 SNAPS THE PLANK — EVEN FOR THE PROFESSOR');
}

function stageFinal() {
  match = createMatch(20261204);
  const script = [
    ['JAZZ', 'JUMBO'],
    ['QUARTZ', 'JACKET'],
    ['ZIGZAG', 'PUZZLE'],
    ['JAZZY', 'QUIZ'],
    ['OXYGEN', 'ZEBRA'],
    ['JIGSAW', 'BOXER'],
    ['ZIPPER', 'QUILT'],
    ['JUKEBOX', 'PUZZLE'],
  ];
  for (const [playerWord, profWord] of script) resolveRound(match, playerWord, profWord);
  rackTiles = ['J', 'U', 'K', 'E', 'B', 'O', 'X', 'A', 'S'];
  builderIndexes = [0, 1, 2, 3, 4, 5, 6];
  renderHud(match);
  renderMeter(27, profTargetForRound(TOTAL_ROUNDS));
  renderRack(rackTiles, usedIndexes(), onTileClick);
  renderBuilder('JUKEBOX', 27);
  renderSeesaw({ playerWord: 'JUKEBOX', playerWeight: 27, profWord: 'PUZZLE', profWeight: 26, profTarget: 28 });
  setProfBubble('Beaten by a single point...!');
  showFinal();
  showCaption('EIGHT ROUNDS, ONE GRADE: THE FINAL SCOREBOARD');
}

function boot() {
  fillExampleTiles();
  attachInput({
    onLetter,
    onBackspace,
    onEnter,
    onClear,
    onNext,
    onRestart,
    onToggleSound,
    onStart: () => startMatch(Date.now() % 1000000000),
    isBuildPhase: () => phase === 'build',
    letterAvailable: (letter) => rackTiles.some((tile, i) => tile === letter && !usedIndexes().has(i)),
  });
  document.getElementById('btn-sound').textContent = isSoundEnabled() ? 'SOUND ON (M)' : 'SOUND OFF (M)';

  const shot = new URLSearchParams(location.search).get('shot');
  if (shot) {
    document.getElementById('stage').classList.add('frozen');
    if (shot === 'cover') stageCover();
    else if (shot === 'howto') stageHowto();
    else if (shot === 'snap') stageSnap();
    else if (shot === 'final') stageFinal();
    return;
  }
  match = createMatch(1);
  rackTiles = dealRack(match.rng, 1).tiles;
  phase = 'howto';
  refreshBuildView();
  document.getElementById('howto').classList.remove('hidden');
}

boot();
