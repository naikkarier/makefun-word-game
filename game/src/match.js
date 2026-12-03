// The match itself: racks, rounds, scoring, the plank-break rule and
// Professor Plank, the computer opponent. No drawing happens here.

import {
  BREAK_LIMIT, BREAK_WIN_POINTS, LONG_WORD_BONUS, LONG_WORD_LENGTH,
  MIN_WORD_LENGTH, RACK_SIZE, ROUNDS_PER_MATCH,
} from './config.js';
import { WORD_LIST, isKnownWord, seedWordsOfLength, weighWord } from './words.js';

const FILLER_LETTERS = 'ETAOINSHRDLUCMFWYPVBGKQXJZ';
const VOWELS = 'AEIOU';

export function letterCountsOf(text) {
  const counts = {};
  for (const ch of text.toUpperCase()) counts[ch] = (counts[ch] || 0) + 1;
  return counts;
}

export function canBuildWordFromRack(word, rack) {
  const have = letterCountsOf(rack.join(''));
  for (const ch of word.toUpperCase()) {
    if (!have[ch]) return false;
    have[ch]--;
  }
  return true;
}

export function dealPlayableRack(rng) {
  const seeds = seedWordsOfLength(5);
  const seed = rng.pick(seeds);
  const letters = seed.split('');
  while (letters.length < RACK_SIZE) {
    letters.push(FILLER_LETTERS[rng.nextInt(FILLER_LETTERS.length)]);
  }
  const vowelCount = letters.filter((ch) => VOWELS.includes(ch)).length;
  if (vowelCount < 2) {
    letters[RACK_SIZE - 1] = rng.pick(VOWELS.split(''));
    letters[RACK_SIZE - 2] = rng.pick(VOWELS.split(''));
  }
  return rng.shuffle(letters.slice(0, RACK_SIZE));
}

export function wordsBuildableFromRack(rack) {
  const found = [];
  for (const word of WORD_LIST) {
    if (word.length >= MIN_WORD_LENGTH && word.length <= RACK_SIZE && canBuildWordFromRack(word, rack)) {
      found.push(word);
    }
  }
  return found;
}

export function judgeRoundWinner(playerWord, professorWord) {
  const playerWeight = weighWord(playerWord);
  const professorWeight = weighWord(professorWord);
  const playerBroke = playerWeight > BREAK_LIMIT;
  const professorBroke = professorWeight > BREAK_LIMIT;
  if (playerBroke && professorBroke) {
    return { winner: 'draw', reason: 'BOTH PLANKS SNAPPED', points: 0, playerWeight, professorWeight };
  }
  if (playerBroke) {
    const bonus = professorWord.length >= LONG_WORD_LENGTH ? LONG_WORD_BONUS : 0;
    return { winner: 'professor', reason: `PLANK SNAPPED AT ${playerWeight}`, points: BREAK_WIN_POINTS + bonus, playerWeight, professorWeight };
  }
  if (professorBroke) {
    const bonus = playerWord.length >= LONG_WORD_LENGTH ? LONG_WORD_BONUS : 0;
    return { winner: 'player', reason: `PLANK SNAPPED AT ${professorWeight}`, points: BREAK_WIN_POINTS + bonus, playerWeight, professorWeight };
  }
  if (playerWeight === professorWeight) {
    return { winner: 'draw', reason: `DEAD LEVEL AT ${playerWeight}`, points: 0, playerWeight, professorWeight };
  }
  const margin = Math.abs(playerWeight - professorWeight);
  if (playerWeight > professorWeight) {
    const bonus = playerWord.length >= LONG_WORD_LENGTH ? LONG_WORD_BONUS : 0;
    return { winner: 'player', reason: `HEAVIER BY ${margin}`, points: margin + bonus, playerWeight, professorWeight };
  }
  const bonus = professorWord.length >= LONG_WORD_LENGTH ? LONG_WORD_BONUS : 0;
  return { winner: 'professor', reason: `HEAVIER BY ${margin}`, points: margin + bonus, playerWeight, professorWeight };
}

export function professorTargetWeight(round) {
  return Math.min(28, 13 + round * 1.9);
}

export function professorOvershootChance(round) {
  return Math.max(0.05, 0.28 - round * 0.03);
}

export function chooseProfessorWord(rng, rack, round) {
  const options = wordsBuildableFromRack(rack);
  if (options.length === 0) return 'CAT';
  const scored = options.map((word) => ({ word, weight: weighWord(word) }));
  const overLimit = scored.filter((s) => s.weight > BREAK_LIMIT).sort((a, b) => a.weight - b.weight);
  if (overLimit.length > 0 && rng.chance(professorOvershootChance(round))) {
    return overLimit[0].word;
  }
  const target = professorTargetWeight(round) + (rng.nextFloat() * 4 - 2);
  const safe = scored.filter((s) => s.weight <= BREAK_LIMIT);
  const pool = safe.length > 0 ? safe : scored;
  pool.sort((a, b) => Math.abs(a.weight - target) - Math.abs(b.weight - target));
  const shortlist = pool.slice(0, Math.min(3, pool.length));
  return rng.pick(shortlist).word;
}

export function validatePlayerWord(word, rack) {
  const clean = word.toUpperCase();
  if (clean.length < MIN_WORD_LENGTH) return { ok: false, reason: 'Too short: 3 letters or more' };
  if (!canBuildWordFromRack(clean, rack)) return { ok: false, reason: 'Letter not in your rack' };
  if (!isKnownWord(clean)) return { ok: false, reason: 'Not in the word list' };
  return { ok: true, reason: '' };
}

export function createMatch(rng) {
  return {
    rng,
    round: 1,
    playerScore: 0,
    professorScore: 0,
    playerRoundsWon: 0,
    professorRoundsWon: 0,
    playerRack: dealPlayableRack(rng),
    professorRack: dealPlayableRack(rng),
    playerWord: '',
    professorWord: '',
    builtWord: '',
    usedTileIndexes: [],
    message: 'Build a word from your rack. Heavier wins, over 30 snaps.',
    banner: '',
    phase: 'building',
    phaseStartedAt: 0,
    tilt: 0,
    tiltTarget: 0,
    snappedSide: '',
    lastResult: null,
    heaviestPlayerWord: '',
    heaviestPlayerWeight: 0,
    shakeUntil: 0,
    history: [],
  };
}

export function startNextRound(match, now) {
  match.round++;
  match.playerRack = dealPlayableRack(match.rng);
  match.professorRack = dealPlayableRack(match.rng);
  match.playerWord = '';
  match.professorWord = '';
  match.builtWord = '';
  match.usedTileIndexes = [];
  match.banner = '';
  match.snappedSide = '';
  match.tiltTarget = 0;
  match.phase = 'building';
  match.phaseStartedAt = now;
  match.message = `Round ${match.round}: build a word. Heavier wins, over 30 snaps.`;
}

export function commitPlayerWord(match, now) {
  const verdict = validatePlayerWord(match.builtWord, match.playerRack);
  if (!verdict.ok) {
    match.message = verdict.reason;
    match.shakeUntil = now + 450;
    return verdict;
  }
  match.playerWord = match.builtWord.toUpperCase();
  match.phase = 'professorThinking';
  match.phaseStartedAt = now;
  match.message = 'Professor Plank is weighing his letters...';
  return verdict;
}

export function revealProfessorWord(match, now) {
  match.professorWord = chooseProfessorWord(match.rng, match.professorRack, match.round);
  settleRound(match, now);
}

export function settleRound(match, now) {
  const result = judgeRoundWinner(match.playerWord, match.professorWord);
  match.lastResult = result;
  if (result.winner === 'player') {
    match.playerScore += result.points;
    match.playerRoundsWon++;
    match.banner = result.reason.includes('SNAPPED')
      ? `${result.reason} - YOU TAKE THE ROUND`
      : `YOU WIN THE ROUND: ${result.reason} (+${result.points})`;
  } else if (result.winner === 'professor') {
    match.professorScore += result.points;
    match.professorRoundsWon++;
    match.banner = result.reason.includes('SNAPPED')
      ? `${result.reason} - PROFESSOR TAKES THE ROUND`
      : `PROFESSOR WINS: ${result.reason} (+${result.points})`;
  } else {
    match.banner = `DRAW: ${result.reason}`;
  }
  if (result.playerWeight > BREAK_LIMIT) match.snappedSide = 'player';
  else if (result.professorWeight > BREAK_LIMIT) match.snappedSide = 'professor';
  else match.snappedSide = '';
  const diff = result.playerWeight - result.professorWeight;
  match.tiltTarget = match.snappedSide ? 0 : Math.max(-1, Math.min(1, diff / 18));
  const playerWeight = weighWord(match.playerWord);
  if (playerWeight > match.heaviestPlayerWeight) {
    match.heaviestPlayerWeight = playerWeight;
    match.heaviestPlayerWord = match.playerWord;
  }
  match.history.push({
    round: match.round,
    playerWord: match.playerWord,
    professorWord: match.professorWord,
    winner: result.winner,
    reason: result.reason,
    points: result.points,
  });
  match.phase = 'roundEnd';
  match.phaseStartedAt = now;
  match.message = match.round >= ROUNDS_PER_MATCH
    ? 'Press ENTER for the final result.'
    : 'Press ENTER for the next round.';
  return result;
}

export function matchWinner(match) {
  if (match.playerScore > match.professorScore) return 'player';
  if (match.professorScore > match.playerScore) return 'professor';
  return 'draw';
}

export function tipSeesawToWeights(match, elapsedMs) {
  const speed = Math.min(1, elapsedMs / 420);
  match.tilt += (match.tiltTarget - match.tilt) * speed;
  if (Math.abs(match.tiltTarget - match.tilt) < 0.002) match.tilt = match.tiltTarget;
}
