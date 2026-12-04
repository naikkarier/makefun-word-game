// Match logic for Heavy Words: racks, Professor Plank, scoring, the
// plank-snap rule, win streaks and the final grade. Pure functions
// over plain state, no DOM, so the duel can be tested headless.

import { SEED_WORDS, isHeavyLetter, weighWord, wordsNearWeight } from './words.js';

export const SNAP_LIMIT = 30;
export const TOTAL_ROUNDS = 8;
export const RACK_SIZE = 9;
export const MIN_WORD_LENGTH = 3;
export const SNAP_GIFT_POINTS = 10;
export const LONG_WORD_LENGTH = 6;
export const LONG_WORD_BONUS = 5;
export const PERFECT_BALANCE_BONUS = 8;

// The Professor's target weight climbs every round: a gentle 15 in
// round 1, a plank-creaking 28 by the final round.
export const PROF_TARGETS = [15, 17, 19, 21, 23, 25, 27, 28];

export function profTargetForRound(round) {
  return PROF_TARGETS[Math.min(Math.max(round, 1), TOTAL_ROUNDS) - 1];
}

// Small deterministic random source: the same seed deals the same
// match, which keeps screenshot staging and tests repeatable.
export function createRng(seed) {
  let state = (seed >>> 0) || 1;
  return function nextRandom() {
    state = (state + 0x6d2b79f5) >>> 0;
    let t = state;
    t = Math.imul(t ^ (t >>> 15), t | 1);
    t ^= t + Math.imul(t ^ (t >>> 7), t | 61);
    return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
  };
}

function pickRandom(rng, list) {
  return list[Math.floor(rng() * list.length)];
}

function shuffle(rng, list) {
  const out = [...list];
  for (let i = out.length - 1; i > 0; i--) {
    const j = Math.floor(rng() * (i + 1));
    [out[i], out[j]] = [out[j], out[i]];
  }
  return out;
}

const FILLER_VOWELS = 'AEIOU';
const FILLER_CONSONANTS = 'RSTLNBCDFGHMPVWY';
const HEAVY_FILLERS = 'QZJX';

// Deal a 9-tile rack seeded from a real dictionary word heavy enough
// to threaten this round's target, then fill the spare slots with
// vowels, consonants and, as rounds climb, a gold heavy letter.
export function dealRack(rng, round) {
  const target = profTargetForRound(round);
  const seeds = SEED_WORDS.filter((w) => weighWord(w) >= target - 4);
  const seedWord = pickRandom(rng, seeds.length ? seeds : SEED_WORDS).toUpperCase();
  const tiles = [...seedWord];
  const heavyChance = 0.12 + round * 0.05;
  while (tiles.length < RACK_SIZE) {
    const roll = rng();
    if (roll < heavyChance && !tiles.some(isHeavyLetter)) {
      tiles.push(pickRandom(rng, [...HEAVY_FILLERS]));
    } else if (roll < 0.45) {
      tiles.push(pickRandom(rng, [...FILLER_VOWELS]));
    } else {
      tiles.push(pickRandom(rng, [...FILLER_CONSONANTS]));
    }
  }
  return { tiles: shuffle(rng, tiles), seedWord };
}

// Can this word be built from these rack tiles, each tile once?
export function canBuildFromRack(word, rackTiles) {
  const pool = new Map();
  for (const tile of rackTiles) pool.set(tile, (pool.get(tile) || 0) + 1);
  for (const ch of String(word).toUpperCase()) {
    const left = pool.get(ch) || 0;
    if (left === 0) return false;
    pool.set(ch, left - 1);
  }
  return true;
}

// Professor Plank answers near his target weight. Early rounds he
// occasionally gets greedy and overshoots past 30: even professors
// snap the plank sometimes.
export function chooseProfWord(rng, round) {
  const target = profTargetForRound(round);
  const greedyChance = round <= 3 ? 0.1 : 0.04;
  if (rng() < greedyChance) {
    const greedy = wordsNearWeight(SNAP_LIMIT + 3, 3).filter((w) => weighWord(w) > SNAP_LIMIT);
    if (greedy.length) return pickRandom(rng, greedy).toUpperCase();
  }
  const near = wordsNearWeight(target, 3).filter((w) => weighWord(w) <= SNAP_LIMIT);
  const strong = near.filter((w) => weighWord(w) >= target - 1);
  return pickRandom(rng, strong.length ? strong : near).toUpperCase();
}

// Two wins in a row doubles the points, four in a row triples them.
export function streakMultiplier(streak) {
  if (streak >= 4) return 3;
  if (streak >= 2) return 2;
  return 1;
}

export function createMatch(seed) {
  return {
    rng: createRng(seed),
    round: 1,
    scorePlayer: 0,
    scoreProf: 0,
    streakPlayer: 0,
    streakProf: 0,
    history: [],
    finished: false,
  };
}

// Resolve one played word against the Professor's answer. Heavier
// wins the weight margin; over 30 snaps the plank and gifts the
// other player 10 points; a win by 2 or less, or landing exactly
// on 30, earns the Perfect Balance bonus.
export function resolveRound(match, playerWord, profWord) {
  const playerWeight = weighWord(playerWord);
  const profWeight = weighWord(profWord);
  const playerSnapped = playerWeight > SNAP_LIMIT;
  const profSnapped = profWeight > SNAP_LIMIT;
  const record = {
    round: match.round,
    playerWord,
    playerWeight,
    profWord,
    profWeight,
    playerSnapped,
    profSnapped,
    winner: 'tie',
    pointsPlayer: 0,
    pointsProf: 0,
    badges: [],
  };

  if (playerSnapped && profSnapped) {
    record.badges.push('DOUBLE SNAP');
    match.streakPlayer = 0;
    match.streakProf = 0;
  } else if (playerSnapped) {
    record.winner = 'prof';
    record.pointsProf = SNAP_GIFT_POINTS;
    record.badges.push('PLANK SNAPPED');
    match.streakProf += 1;
    match.streakPlayer = 0;
  } else if (profSnapped) {
    record.winner = 'player';
    match.streakPlayer += 1;
    match.streakProf = 0;
    record.pointsPlayer = SNAP_GIFT_POINTS * streakMultiplier(match.streakPlayer);
    record.badges.push('PROF SNAPPED');
  } else if (playerWeight === profWeight) {
    match.streakPlayer = 0;
    match.streakProf = 0;
  } else {
    const playerWon = playerWeight > profWeight;
    const winnerWord = playerWon ? playerWord : profWord;
    const winnerWeight = playerWon ? playerWeight : profWeight;
    const margin = Math.abs(playerWeight - profWeight);
    let points = margin;
    if (winnerWord.length >= LONG_WORD_LENGTH) {
      points += LONG_WORD_BONUS;
      record.badges.push('LONG WORD +5');
    }
    if (margin <= 2 || winnerWeight === SNAP_LIMIT) {
      points += PERFECT_BALANCE_BONUS;
      record.badges.push('PERFECT BALANCE +8');
    }
    record.winner = playerWon ? 'player' : 'prof';
    if (playerWon) {
      match.streakPlayer += 1;
      match.streakProf = 0;
      const mult = streakMultiplier(match.streakPlayer);
      if (mult > 1) record.badges.push(`STREAK x${mult}`);
      record.pointsPlayer = points * mult;
    } else {
      match.streakProf += 1;
      match.streakPlayer = 0;
      const mult = streakMultiplier(match.streakProf);
      if (mult > 1) record.badges.push(`PROF STREAK x${mult}`);
      record.pointsProf = points * mult;
    }
  }

  match.scorePlayer += record.pointsPlayer;
  match.scoreProf += record.pointsProf;
  match.history.push(record);
  if (match.round >= TOTAL_ROUNDS) match.finished = true;
  else match.round += 1;
  return record;
}

export function gradeForMatch(match) {
  const diff = match.scorePlayer - match.scoreProf;
  if (diff >= 40) return { grade: 'S', title: 'GRAND BALANCER' };
  if (diff >= 15) return { grade: 'A', title: 'MASTER OF THE PLANK' };
  if (diff > 0) return { grade: 'B', title: 'STEADY HAND' };
  if (diff === 0) return { grade: 'C', title: 'DEAD LEVEL' };
  if (diff >= -15) return { grade: 'C', title: 'WOBBLY BUT BRAVE' };
  return { grade: 'D', title: 'PLANK FODDER' };
}

export function matchWinner(match) {
  if (match.scorePlayer > match.scoreProf) return 'player';
  if (match.scoreProf > match.scorePlayer) return 'prof';
  return 'tie';
}
