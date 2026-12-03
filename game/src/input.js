// Keyboard and mouse input: type letters or click rack tiles to build
// a word, BACKSPACE removes, ENTER plays, R restarts, M mutes.

import { playInvalidBuzz, playTileClick, toggleMute } from './audio.js';

export function attachInput(canvas, game, layout) {
  window.addEventListener('keydown', (event) => {
    handleKeyDown(event, game);
  });
  canvas.addEventListener('click', (event) => {
    const rect = canvas.getBoundingClientRect();
    const x = (event.clientX - rect.left) * (canvas.width / rect.width);
    const y = (event.clientY - rect.top) * (canvas.height / rect.height);
    handleCanvasClick(x, y, game, layout);
  });
}

export function handleKeyDown(event, game) {
  const key = event.key;
  const buildingNow = game.screen === 'match' && game.match && game.match.phase === 'building';
  if ((key === 'm' || key === 'M') && !buildingNow) {
    toggleMute();
    if (game.match) game.match.message = 'Sound toggled with M.';
    return;
  }
  if (game.screen === 'title') {
    if (key === 'Enter' || key === ' ') game.startMatch();
    return;
  }
  if (game.screen === 'final') {
    if (key === 'r' || key === 'R' || key === 'Enter') game.startMatch();
    return;
  }
  const match = game.match;
  if (!match) return;
  if (match.phase === 'roundEnd') {
    if (key === 'Enter' || key === ' ') game.advanceAfterRound();
    if (key === 'r' || key === 'R') game.startMatch();
    return;
  }
  if (match.phase !== 'building') return;
  if (key === 'Enter') {
    game.playBuiltWord();
    return;
  }
  if (key === 'Backspace') {
    event.preventDefault();
    removeLastLetter(game);
    return;
  }
  if (/^[a-zA-Z]$/.test(key)) {
    addTypedLetter(game, key.toUpperCase());
  }
}

export function addTypedLetter(game, letter) {
  const match = game.match;
  const used = new Set(match.usedTileIndexes);
  const index = match.playerRack.findIndex((ch, i) => ch === letter && !used.has(i));
  if (index === -1) {
    match.message = 'Letter not in your rack';
    match.shakeUntil = performance.now() + 450;
    playInvalidBuzz();
    return;
  }
  match.usedTileIndexes.push(index);
  match.builtWord += letter;
  match.message = 'ENTER plays the word. BACKSPACE removes a letter.';
  playTileClick();
}

export function removeLastLetter(game) {
  const match = game.match;
  if (match.builtWord.length === 0) return;
  match.builtWord = match.builtWord.slice(0, -1);
  match.usedTileIndexes.pop();
  playTileClick();
}

export function clearBuiltWord(game) {
  const match = game.match;
  match.builtWord = '';
  match.usedTileIndexes = [];
  match.message = 'Build a word from your rack. Heavier wins, over 30 snaps.';
}

export function handleCanvasClick(x, y, game, layout) {
  if (inside(x, y, layout.soundToggle)) {
    toggleMute();
    if (game.match) game.match.message = 'Sound toggled.';
    return;
  }
  if (game.screen === 'title') {
    if (inside(x, y, layout.startButton)) game.startMatch();
    return;
  }
  if (game.screen === 'final') {
    if (inside(x, y, layout.restartButton)) game.startMatch();
    return;
  }
  const match = game.match;
  if (!match) return;
  if (inside(x, y, layout.restartMatchButton)) {
    game.startMatch();
    return;
  }
  if (match.phase === 'roundEnd') {
    if (inside(x, y, layout.nextButton)) game.advanceAfterRound();
    return;
  }
  if (match.phase !== 'building') return;
  for (let i = 0; i < layout.rackTiles.length; i++) {
    if (inside(x, y, layout.rackTiles[i])) {
      toggleRackTile(game, i);
      return;
    }
  }
  if (inside(x, y, layout.playButton)) {
    game.playBuiltWord();
    return;
  }
  if (inside(x, y, layout.clearButton)) clearBuiltWord(game);
}

export function toggleRackTile(game, index) {
  const match = game.match;
  const at = match.usedTileIndexes.indexOf(index);
  if (at >= 0) {
    match.usedTileIndexes.splice(at, 1);
    match.builtWord = match.usedTileIndexes.map((i) => match.playerRack[i]).join('');
    playTileClick();
    return;
  }
  match.usedTileIndexes.push(index);
  match.builtWord += match.playerRack[index];
  match.message = 'ENTER plays the word. BACKSPACE removes a letter.';
  playTileClick();
}

function inside(x, y, box) {
  return box && x >= box.x && x <= box.x + box.w && y >= box.y && y <= box.y + box.h;
}
