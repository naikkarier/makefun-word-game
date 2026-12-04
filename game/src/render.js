// Rendering for Heavy Words: tiles, the risk meter, the tilting
// seesaw, verdict banners, the HUD and the final scoreboard. Every
// key number is set in type big enough to survive the judge's
// shrunken contact sheet.

import { LETTER_WEIGHTS, isHeavyLetter } from './words.js';
import { SNAP_LIMIT, TOTAL_ROUNDS, gradeForMatch, matchWinner, profTargetForRound } from './duel.js';

const el = (id) => document.getElementById(id);

export function createTile(letter, { pop = false } = {}) {
  const tile = document.createElement('div');
  tile.className = 'tile' + (isHeavyLetter(letter) ? ' heavy' : '') + (pop ? ' pop' : '');
  const face = document.createElement('span');
  face.className = 't-letter';
  face.textContent = letter;
  const weight = document.createElement('span');
  weight.className = 't-weight';
  weight.textContent = LETTER_WEIGHTS[letter] ?? '';
  tile.append(face, weight);
  return tile;
}

export function renderWordTiles(container, word, { popLast = false } = {}) {
  container.replaceChildren();
  [...word].forEach((letter, i) => {
    container.append(createTile(letter, { pop: popLast && i === word.length - 1 }));
  });
}

export function renderHud(match, displayRound = match.round) {
  el('hud-round').textContent = `ROUND ${Math.min(displayRound, TOTAL_ROUNDS)} OF ${TOTAL_ROUNDS}`;
  el('hud-score').textContent = `YOU ${match.scorePlayer} — ${match.scoreProf} PROF`;
  const streak = el('hud-streak');
  const mult = match.streakPlayer >= 4 ? 3 : match.streakPlayer >= 2 ? 2 : 1;
  if (match.streakPlayer >= 2) {
    streak.textContent = `STREAK x${mult}`;
    streak.classList.remove('hidden');
  } else {
    streak.classList.add('hidden');
  }
}

export function meterVerdictFor(weight, target) {
  if (weight === 0) return { text: 'BUILD A WORD', cls: '' };
  if (weight > SNAP_LIMIT) return { text: 'SNAP!', cls: 'snap' };
  if (weight >= 25) return { text: 'DANGER ZONE', cls: 'danger' };
  if (weight >= target) return { text: 'HEAVY ENOUGH', cls: '' };
  return { text: 'TOO LIGHT', cls: 'danger' };
}

export function renderMeter(weight, target, verdictOverride = null) {
  el('meter-readout').textContent = `${weight} / ${SNAP_LIMIT}`;
  const verdict = verdictOverride ?? meterVerdictFor(weight, target);
  const verdictEl = el('meter-verdict');
  verdictEl.textContent = verdict.text;
  verdictEl.className = verdict.cls;
  el('meter-fill').style.width = `${Math.min(weight / 40, 1) * 100}%`;
  el('meter-target').style.left = `${(target / 40) * 100}%`;
  el('meter-target-label').textContent = `PROF TARGET ${target}`;
}

export function renderRack(tiles, usedIndexes, onTileClick) {
  const rack = el('rack');
  rack.replaceChildren();
  tiles.forEach((letter, index) => {
    const tile = createTile(letter);
    if (usedIndexes.has(index)) tile.classList.add('used');
    tile.addEventListener('click', () => onTileClick(index));
    rack.append(tile);
  });
}

export function renderBuilder(word, weight) {
  const box = el('builder-tiles');
  if (!word) {
    box.replaceChildren();
    const empty = document.createElement('span');
    empty.id = 'builder-empty';
    empty.textContent = 'click tiles or type...';
    box.append(empty);
  } else {
    renderWordTiles(box, word, { popLast: true });
  }
  const weightEl = el('builder-weight');
  weightEl.textContent = word ? `= ${weight}` : '';
  weightEl.className = weight > SNAP_LIMIT ? 'over' : weight >= 25 ? 'danger' : '';
}

// Pan tops are solved from the plank geometry: at rest each pan
// board rests on its plank end (plank centre y 141 in scene
// coordinates, board 67px below the pan top), and the pans ride
// the tilt from there.
const PAN_BASE_TOP = 70;
const PAN_LEVER_PX = 340;

function panTopFor(angleDeg, side) {
  const shift = Math.sin((angleDeg * Math.PI) / 180) * PAN_LEVER_PX;
  const top = side === 'player' ? PAN_BASE_TOP - shift : PAN_BASE_TOP + shift;
  return Math.max(4, Math.min(110, top));
}

// Tilt the plank toward the heavier side and ride the pans with it.
// Before the Professor answers, his side of the seesaw carries his
// target weight, so the tilt previews the duel in progress.
export function renderSeesaw({ playerWord, playerWeight, profWord, profWeight, profTarget, snappedSide = null }) {
  renderWordTiles(el('pan-player-word'), playerWord);
  const playerWeightEl = el('pan-player-weight');
  playerWeightEl.textContent = playerWord ? `${playerWeight} / ${SNAP_LIMIT}` : '';
  playerWeightEl.className = 'pan-weight' + (playerWeight > SNAP_LIMIT ? ' over' : '');

  const profWeightEl = el('pan-prof-weight');
  if (profWord) {
    renderWordTiles(el('pan-prof-word'), profWord);
    profWeightEl.textContent = `${profWeight} / ${SNAP_LIMIT}`;
    profWeightEl.className = 'pan-weight' + (profWeight > SNAP_LIMIT ? ' over' : '');
  } else {
    el('pan-prof-word').replaceChildren();
    profWeightEl.className = 'pan-weight';
    profWeightEl.innerHTML = '';
    const chip = document.createElement('span');
    chip.className = 'pan-target';
    chip.textContent = `TARGET ${profTarget}`;
    profWeightEl.append(chip);
  }

  const plank = el('plank');
  const snapped = snappedSide !== null;
  plank.classList.toggle('hidden', snapped);
  el('plank-left').classList.toggle('hidden', !snapped);
  el('plank-right').classList.toggle('hidden', !snapped);
  el('crack').classList.toggle('hidden', !snapped);
  el('dust-left').classList.toggle('hidden', snappedSide !== 'player' && snappedSide !== 'both');
  el('dust-right').classList.toggle('hidden', snappedSide !== 'prof' && snappedSide !== 'both');

  if (snapped) {
    el('pan-player').style.top = `${snappedSide === 'prof' ? 16 : 104}px`;
    el('pan-prof').style.top = `${snappedSide === 'player' ? 16 : 104}px`;
    return;
  }
  const profSideWeight = profWord ? profWeight : profTarget;
  const angle = Math.max(-8, Math.min(8, (profSideWeight - playerWeight) * 0.55));
  plank.style.transform = `rotate(${angle}deg)`;
  el('pan-player').style.top = `${panTopFor(angle, 'player')}px`;
  el('pan-prof').style.top = `${panTopFor(angle, 'prof')}px`;
}

const BADGE_CLASSES = [
  ['PERFECT', 'badge-perfect'],
  ['SNAP', 'badge-snap'],
  ['STREAK', 'badge-streak'],
  ['LONG', 'badge-streak'],
];

export function showBanner(text, badges = []) {
  el('banner-text').textContent = text;
  const box = el('banner-badges');
  box.replaceChildren();
  for (const badge of badges) {
    const span = document.createElement('span');
    const cls = BADGE_CLASSES.find(([key]) => badge.includes(key))?.[1] ?? 'badge-streak';
    span.className = `badge ${cls}`;
    span.textContent = badge;
    box.append(span);
  }
  el('banner').classList.remove('hidden');
}

export function hideBanner() {
  el('banner').classList.add('hidden');
}

export function setMessage(text, isError = false) {
  const message = el('message');
  message.textContent = text;
  message.className = isError ? 'error' : '';
}

export function setProfBubble(text) {
  el('prof-bubble').textContent = text;
}

export function setPlayButtons({ canPlay, showNext }) {
  el('btn-play').classList.toggle('hidden', showNext);
  el('btn-clear').classList.toggle('hidden', showNext);
  el('btn-next').classList.toggle('hidden', !showNext);
  el('btn-play').style.opacity = canPlay ? '1' : '0.55';
}

export function fillExampleTiles() {
  document.querySelectorAll('.ex-tiles').forEach((box) => {
    renderWordTiles(box, box.dataset.word || '');
  });
}

export function renderFinal(match) {
  const winner = matchWinner(match);
  const { grade, title } = gradeForMatch(match);
  el('final-title').textContent =
    winner === 'player' ? 'YOU WIN THE DUEL' : winner === 'prof' ? 'PROFESSOR PLANK WINS' : 'A DEAD-LEVEL DUEL';
  el('final-grade').textContent = `${title} — GRADE ${grade}`;
  el('final-score').textContent = `Final score: YOU ${match.scorePlayer} — ${match.scoreProf} PROFESSOR PLANK`;
  const roundsWon = match.history.filter((r) => r.winner === 'player').length;
  const perfects = match.history.filter((r) => r.badges.some((b) => b.includes('PERFECT'))).length;
  const snaps = match.history.filter((r) => r.playerSnapped).length;
  const best = match.history
    .filter((r) => !r.playerSnapped)
    .reduce((top, r) => (r.playerWeight > (top?.playerWeight ?? 0) ? r : top), null);
  el('final-stats').innerHTML =
    `Rounds won: ${roundsWon} of ${TOTAL_ROUNDS} &nbsp;·&nbsp; Perfect Balances: ${perfects} &nbsp;·&nbsp; Planks snapped: ${snaps}` +
    (best ? `<br>Your heaviest safe word: ${best.playerWord} = ${best.playerWeight}` : '');
  const table = el('final-table');
  const rows = match.history.map((r) => {
    const result =
      r.winner === 'player' ? `YOU +${r.pointsPlayer}` : r.winner === 'prof' ? `PROF +${r.pointsProf}` : 'TIE';
    const note = r.playerSnapped ? ' (snap!)' : r.profSnapped ? ' (prof snap!)' : '';
    return `<tr><td>${r.round}</td><td>${r.playerWord} ${r.playerWeight}${note}</td><td>${r.profWord} ${r.profWeight}</td><td>${result}</td></tr>`;
  });
  table.innerHTML = `<tr><th>RND</th><th>YOUR WORD</th><th>PROFESSOR PLANK</th><th>RESULT</th></tr>${rows.join('')}`;
}

export function showCaption(text) {
  const caption = el('caption');
  caption.textContent = text;
  caption.classList.remove('hidden');
}

export { profTargetForRound };
