// All drawing: the wooden seesaw, letter tiles with weights, the
// break-limit gauge, the HUD, the how-to and final screens, and the
// gold caption bars the screenshots carry.

import {
  BREAK_LIMIT, COLORS, FIELD_HEIGHT, FIELD_WIDTH, FONTS, GAUGE_MAX,
  PROFESSOR_NAME, ROUNDS_PER_MATCH,
} from './config.js';
import { LETTER_WEIGHTS, weighWord } from './words.js';
import { matchWinner } from './match.js';
import { isMuted } from './audio.js';

export function computeLayout() {
  const rackTiles = [];
  const tileSize = 62;
  const gap = 10;
  const totalWidth = 9 * tileSize + 8 * gap;
  const startX = (FIELD_WIDTH - totalWidth) / 2;
  for (let i = 0; i < 9; i++) {
    rackTiles.push({ x: startX + i * (tileSize + gap), y: 592, w: tileSize, h: tileSize });
  }
  return {
    rackTiles,
    playButton: { x: 980, y: 492, w: 190, h: 52 },
    clearButton: { x: 980, y: 552, w: 190, h: 40 },
    restartMatchButton: { x: 980, y: 600, w: 190, h: 40 },
    soundToggle: { x: 1120, y: 40, w: 140, h: 22 },
    nextButton: { x: 980, y: 492, w: 190, h: 52 },
    startButton: { x: 515, y: 592, w: 250, h: 52 },
    restartButton: { x: 515, y: 540, w: 250, h: 52 },
    gauge: { x: 240, y: 78, w: 800, h: 26 },
    seesaw: { cx: 640, cy: 360, half: 380 },
  };
}

export function drawGame(ctx, game, layout, now) {
  drawBackdrop(ctx);
  if (game.screen === 'title') {
    drawTitleScreen(ctx, game, layout);
  } else if (game.screen === 'final') {
    drawFinalScreen(ctx, game, layout);
  } else {
    drawMatchScreen(ctx, game, layout, now);
  }
  if (game.caption) drawCaptionBar(ctx, game.caption);
}

function drawBackdrop(ctx) {
  const sky = ctx.createLinearGradient(0, 0, 0, FIELD_HEIGHT);
  sky.addColorStop(0, COLORS.skyTop);
  sky.addColorStop(0.72, COLORS.skyBottom);
  ctx.fillStyle = sky;
  ctx.fillRect(0, 0, FIELD_WIDTH, FIELD_HEIGHT);
  ctx.fillStyle = COLORS.ground;
  ctx.fillRect(0, 470, FIELD_WIDTH, FIELD_HEIGHT - 470);
  ctx.fillStyle = COLORS.groundDark;
  ctx.fillRect(0, 470, FIELD_WIDTH, 8);
  ctx.fillStyle = 'rgba(255,255,255,0.35)';
  drawCloud(ctx, 170, 120, 1);
  drawCloud(ctx, 1050, 100, 0.8);
  drawCloud(ctx, 640, 60, 0.6);
}

function drawCloud(ctx, x, y, scale) {
  ctx.beginPath();
  ctx.ellipse(x, y, 70 * scale, 22 * scale, 0, 0, Math.PI * 2);
  ctx.ellipse(x + 45 * scale, y + 6 * scale, 50 * scale, 18 * scale, 0, 0, Math.PI * 2);
  ctx.fill();
}

function drawMatchScreen(ctx, game, layout, now) {
  const match = game.match;
  drawHud(ctx, match);
  drawBreakGauge(ctx, layout, match);
  drawSeesaw(ctx, layout, match, now);
  if (match.banner) drawBanner(ctx, match.banner);
  drawBuilder(ctx, layout, match, now);
  drawRack(ctx, layout, match);
  drawControlsHint(ctx);
}

function drawHud(ctx, match) {
  ctx.fillStyle = COLORS.ink;
  ctx.font = FONTS.hud;
  ctx.textAlign = 'left';
  ctx.fillText('HEAVY WORDS', 24, 36);
  ctx.textAlign = 'center';
  ctx.fillText(`ROUND ${match.round} OF ${ROUNDS_PER_MATCH}`, FIELD_WIDTH / 2, 36);
  ctx.textAlign = 'right';
  ctx.fillText(`YOU ${match.playerScore}  -  ${match.professorScore} PROF`, FIELD_WIDTH - 24, 36);
  ctx.font = FONTS.tiny;
  ctx.fillStyle = COLORS.inkSoft;
  ctx.textAlign = 'right';
  ctx.fillText(isMuted() ? 'SOUND OFF (M)' : 'SOUND ON (M)', FIELD_WIDTH - 24, 54);
}

export function drawBreakGauge(ctx, layout, match) {
  const g = layout.gauge;
  const limitX = g.x + (BREAK_LIMIT / GAUGE_MAX) * g.w;
  ctx.fillStyle = COLORS.safe;
  roundRect(ctx, g.x, g.y, limitX - g.x, g.h, 8);
  ctx.fill();
  ctx.fillStyle = COLORS.danger;
  roundRect(ctx, limitX, g.y, g.x + g.w - limitX, g.h, 8);
  ctx.fill();
  ctx.strokeStyle = COLORS.ink;
  ctx.lineWidth = 2;
  roundRect(ctx, g.x, g.y, g.w, g.h, 8);
  ctx.stroke();
  ctx.fillStyle = COLORS.ink;
  ctx.font = FONTS.tiny;
  ctx.textAlign = 'left';
  ctx.fillText('WORD WEIGHT: SAFE', g.x + 8, g.y + 17);
  ctx.textAlign = 'right';
  ctx.fillStyle = '#ffffff';
  ctx.fillText(`BREAKS OVER ${BREAK_LIMIT}`, g.x + g.w - 8, g.y + 17);
  const builtWeight = weighWord(match.builtWord);
  if (match.phase === 'building' && builtWeight > 0) {
    drawGaugeMarker(ctx, g, builtWeight, COLORS.ink, `YOUR WORD ${builtWeight}`);
  }
  if (match.playerWord) drawGaugeMarker(ctx, g, weighWord(match.playerWord), '#1d5c2a', `YOU ${weighWord(match.playerWord)}`);
  if (match.professorWord) drawGaugeMarker(ctx, g, weighWord(match.professorWord), '#7a1f16', `PROF ${weighWord(match.professorWord)}`);
}

function drawGaugeMarker(ctx, gauge, weight, color, label) {
  const x = gauge.x + Math.min(1, weight / GAUGE_MAX) * gauge.w;
  ctx.strokeStyle = color;
  ctx.lineWidth = 4;
  ctx.beginPath();
  ctx.moveTo(x, gauge.y - 6);
  ctx.lineTo(x, gauge.y + gauge.h + 6);
  ctx.stroke();
  ctx.fillStyle = color;
  ctx.font = '700 14px Arial, sans-serif';
  ctx.textAlign = 'center';
  ctx.fillText(label, x, gauge.y - 12);
}

export function drawSeesaw(ctx, layout, match, now) {
  const { cx, cy, half } = layout.seesaw;
  const tilt = match.tilt;
  const leftY = cy + tilt * 58;
  const rightY = cy - tilt * 58;
  const snapped = match.snappedSide !== '';
  ctx.fillStyle = COLORS.fulcrum;
  ctx.beginPath();
  ctx.moveTo(cx - 55, 470);
  ctx.lineTo(cx + 55, 470);
  ctx.lineTo(cx, cy + 6);
  ctx.closePath();
  ctx.fill();
  ctx.fillStyle = COLORS.plankDark;
  ctx.fillRect(cx - 70, 462, 140, 10);
  ctx.strokeStyle = COLORS.plank;
  ctx.lineWidth = 20;
  ctx.lineCap = 'round';
  if (snapped) {
    ctx.beginPath();
    ctx.moveTo(cx - half, leftY + 46);
    ctx.lineTo(cx - 12, cy + 14);
    ctx.stroke();
    ctx.beginPath();
    ctx.moveTo(cx + 12, cy + 14);
    ctx.lineTo(cx + half, rightY + 46);
    ctx.stroke();
    ctx.strokeStyle = COLORS.ink;
    ctx.lineWidth = 3;
    ctx.beginPath();
    ctx.moveTo(cx - 16, cy - 4);
    ctx.lineTo(cx - 4, cy + 12);
    ctx.lineTo(cx + 8, cy - 2);
    ctx.lineTo(cx + 18, cy + 14);
    ctx.stroke();
  } else {
    ctx.beginPath();
    ctx.moveTo(cx - half, leftY);
    ctx.lineTo(cx + half, rightY);
    ctx.stroke();
  }
  drawPan(ctx, cx - half, snapped ? leftY + 46 : leftY, 'YOU', match.playerWord, match.phase);
  drawPan(ctx, cx + half, snapped ? rightY + 46 : rightY, PROFESSOR_NAME, match.professorWord, match.phase);
  if (match.phase === 'professorThinking') {
    ctx.fillStyle = COLORS.ink;
    ctx.font = FONTS.heading;
    ctx.textAlign = 'center';
    const dots = '.'.repeat(1 + Math.floor(now / 350) % 3);
    ctx.fillText(`Professor Plank is thinking${dots}`, cx, 190);
  }
}

function drawPan(ctx, x, y, label, word, phase) {
  ctx.strokeStyle = COLORS.plankDark;
  ctx.lineWidth = 4;
  ctx.beginPath();
  ctx.moveTo(x - 80, y - 6);
  ctx.lineTo(x + 80, y - 6);
  ctx.stroke();
  ctx.fillStyle = COLORS.plankDark;
  ctx.fillRect(x - 84, y - 8, 168, 8);
  ctx.fillStyle = COLORS.ink;
  ctx.font = '700 18px Arial, sans-serif';
  ctx.textAlign = 'center';
  ctx.fillText(label, x, y + 34);
  if (word) {
    drawWordTiles(ctx, word, x, y - 78, 46);
    ctx.fillStyle = weighWord(word) > BREAK_LIMIT ? COLORS.danger : COLORS.ink;
    ctx.font = '700 24px Arial, sans-serif';
    ctx.fillText(`WEIGHT ${weighWord(word)}`, x, y + 62);
  } else if (phase === 'building' && label === 'YOU') {
    ctx.fillStyle = COLORS.inkSoft;
    ctx.font = FONTS.small;
    ctx.fillText('your word lands here', x, y - 30);
  }
}

export function drawWordTiles(ctx, word, centerX, topY, size) {
  const gap = 5;
  const total = word.length * size + (word.length - 1) * gap;
  let x = centerX - total / 2;
  for (const ch of word) {
    drawTile(ctx, x, topY, size, ch, false);
    x += size + gap;
  }
}

export function drawTile(ctx, x, y, size, letter, used) {
  ctx.fillStyle = used ? COLORS.tileUsed : COLORS.tile;
  roundRect(ctx, x, y, size, size, 9);
  ctx.fill();
  ctx.strokeStyle = COLORS.tileEdge;
  ctx.lineWidth = 2.5;
  roundRect(ctx, x, y, size, size, 9);
  ctx.stroke();
  ctx.fillStyle = used ? COLORS.inkSoft : COLORS.tileText;
  ctx.font = size >= 55 ? FONTS.tileLetter : '700 26px Arial, sans-serif';
  ctx.textAlign = 'center';
  ctx.fillText(letter, x + size / 2, y + size / 2 + 11);
  ctx.font = FONTS.tileWeight;
  ctx.textAlign = 'right';
  ctx.fillText(String(LETTER_WEIGHTS[letter] || 0), x + size - 6, y + size - 6);
}

function drawBanner(ctx, text) {
  ctx.font = FONTS.banner;
  const width = Math.min(1100, ctx.measureText(text).width + 56);
  const x = (FIELD_WIDTH - width) / 2;
  ctx.fillStyle = COLORS.banner;
  roundRect(ctx, x, 138, width, 52, 12);
  ctx.fill();
  ctx.fillStyle = COLORS.bannerText;
  ctx.textAlign = 'center';
  ctx.fillText(text, FIELD_WIDTH / 2, 173);
}

function drawBuilder(ctx, layout, match, now) {
  const shake = now < match.shakeUntil ? Math.sin(now / 24) * 7 : 0;
  ctx.fillStyle = COLORS.ink;
  ctx.font = FONTS.heading;
  ctx.textAlign = 'left';
  ctx.fillText('YOUR WORD:', 120, 522);
  if (match.builtWord) {
    drawWordTiles(ctx, match.builtWord, 470 + shake, 482, 52);
    const weight = weighWord(match.builtWord);
    ctx.fillStyle = weight > BREAK_LIMIT ? COLORS.danger : COLORS.ink;
    ctx.font = '700 26px Arial, sans-serif';
    ctx.textAlign = 'left';
    ctx.fillText(`= ${weight}${weight > BREAK_LIMIT ? '  SNAPS!' : ''}`, 760, 522);
  } else {
    ctx.fillStyle = COLORS.inkSoft;
    ctx.font = FONTS.body;
    ctx.fillText('type letters or click tiles', 300, 522);
  }
  ctx.fillStyle = match.message.includes('Not') || match.message.includes('short') || match.message.includes('not') ? COLORS.danger : COLORS.ink;
  ctx.font = '700 19px Arial, sans-serif';
  ctx.textAlign = 'center';
  ctx.fillText(match.message, FIELD_WIDTH / 2, 564);
  if (match.phase === 'building') {
    drawButton(ctx, layout.playButton, 'PLAY WORD');
    drawButton(ctx, layout.clearButton, 'CLEAR');
  } else if (match.phase === 'roundEnd') {
    drawButton(ctx, layout.nextButton, match.round >= ROUNDS_PER_MATCH ? 'FINAL RESULT' : 'NEXT ROUND');
  }
  drawButton(ctx, layout.restartMatchButton, 'RESTART');
}

function drawRack(ctx, layout, match) {
  ctx.fillStyle = COLORS.ink;
  ctx.font = '700 16px Arial, sans-serif';
  ctx.textAlign = 'left';
  ctx.fillText('YOUR RACK:', 36, 618);
  ctx.font = FONTS.tiny;
  ctx.fillText('click or type', 36, 640);
  const used = new Set(match.usedTileIndexes);
  match.playerRack.forEach((letter, i) => {
    const box = layout.rackTiles[i];
    drawTile(ctx, box.x, box.y, box.w, letter, used.has(i));
  });
}

function drawControlsHint(ctx) {
  ctx.fillStyle = COLORS.ink;
  ctx.font = FONTS.tiny;
  ctx.textAlign = 'center';
  ctx.fillText('Type letters or click tiles  -  BACKSPACE removes  -  ENTER plays  -  R restarts after a round  -  M mute', FIELD_WIDTH / 2, 672);
}

export function drawTitleScreen(ctx, game, layout) {
  drawSeesawPreview(ctx, layout);
  ctx.fillStyle = 'rgba(51,32,14,0.55)';
  ctx.fillRect(0, 0, FIELD_WIDTH, FIELD_HEIGHT);
  ctx.fillStyle = COLORS.panel;
  roundRect(ctx, 150, 28, 980, 642, 20);
  ctx.fill();
  ctx.strokeStyle = COLORS.panelEdge;
  ctx.lineWidth = 4;
  roundRect(ctx, 150, 28, 980, 642, 20);
  ctx.stroke();
  ctx.fillStyle = COLORS.ink;
  ctx.textAlign = 'center';
  ctx.font = FONTS.title;
  ctx.fillText('HEAVY WORDS', FIELD_WIDTH / 2, 100);
  ctx.font = FONTS.subtitle;
  ctx.fillText('The Seesaw Duel', FIELD_WIDTH / 2, 134);
  ctx.font = '700 24px Arial, sans-serif';
  ctx.fillStyle = COLORS.danger;
  ctx.fillText('Heavier wins. Over 30 snaps the plank.', FIELD_WIDTH / 2, 172);
  ctx.fillStyle = COLORS.ink;
  ctx.font = FONTS.body;
  ctx.textAlign = 'left';
  const lines = [
    'HOW TO PLAY',
    'Each round you get 9 letter tiles. Every letter has a weight (the small number).',
    'Build a word of 3 or more letters. Your word lands on the left pan,',
    'Professor Plank answers on the right. The heavier word tips the seesaw and wins.',
    'But a word over 30 snaps the plank and loses the round at once.',
    'Winner scores the weight margin. Words of 6+ letters earn +5 bonus.',
    'A plank snap gifts the other player 10 points. Best score after 8 rounds wins.',
    '',
    'CONTROLS: type letters or click tiles - BACKSPACE removes - ENTER plays',
    'R restarts after a round, RESTART button anytime - M mutes between rounds.',
    '',
    'EXAMPLE:  CAT = 5 vs DOG = 5 is a draw.  QUIZ = 22 is heavy but safe.',
    'JAZZY = 33 snaps the plank. Risk pays the brave, not the greedy.',
  ];
  lines.forEach((line, i) => {
    ctx.font = i === 0 ? FONTS.heading : FONTS.body;
    ctx.fillText(line, 210, 212 + i * 25);
  });
  drawWordTiles(ctx, 'QUIZ', 380, 528, 46);
  ctx.fillStyle = COLORS.ink;
  ctx.font = '700 22px Arial, sans-serif';
  ctx.textAlign = 'left';
  ctx.fillText('= 22, heavy but safe', 505, 558);
  drawButton(ctx, layout.startButton, 'START MATCH');
  ctx.font = FONTS.tiny;
  ctx.textAlign = 'center';
  ctx.fillStyle = COLORS.inkSoft;
  ctx.fillText('or press ENTER', FIELD_WIDTH / 2, 662);
}

function drawSeesawPreview(ctx, layout) {
  const fake = { tilt: 0.35, snappedSide: '', playerWord: 'QUIZ', professorWord: 'BRIDGE', phase: 'roundEnd' };
  drawSeesaw(ctx, layout, fake, 0);
}

export function drawFinalScreen(ctx, game, layout) {
  const match = game.match;
  drawHud(ctx, match);
  drawSeesaw(ctx, layout, match, 0);
  ctx.fillStyle = 'rgba(51,32,14,0.55)';
  ctx.fillRect(0, 0, FIELD_WIDTH, FIELD_HEIGHT);
  ctx.fillStyle = COLORS.panel;
  roundRect(ctx, 240, 70, 800, 560, 20);
  ctx.fill();
  ctx.strokeStyle = COLORS.panelEdge;
  ctx.lineWidth = 4;
  roundRect(ctx, 240, 70, 800, 560, 20);
  ctx.stroke();
  const winner = matchWinner(match);
  ctx.fillStyle = COLORS.ink;
  ctx.textAlign = 'center';
  ctx.font = '700 52px Georgia, serif';
  ctx.fillText(winner === 'player' ? 'YOU WIN' : winner === 'professor' ? 'PROFESSOR PLANK WINS' : 'DRAW', FIELD_WIDTH / 2, 150);
  ctx.font = '700 30px Arial, sans-serif';
  ctx.fillText(`Final score: YOU ${match.playerScore} - ${match.professorScore} PROFESSOR PLANK`, FIELD_WIDTH / 2, 205);
  ctx.font = FONTS.body;
  ctx.fillText(`Rounds won: YOU ${match.playerRoundsWon} of ${ROUNDS_PER_MATCH}  -  PROFESSOR ${match.professorRoundsWon}`, FIELD_WIDTH / 2, 245);
  ctx.fillText(`Your heaviest word: ${match.heaviestPlayerWord || '-'} (${match.heaviestPlayerWeight})`, FIELD_WIDTH / 2, 280);
  ctx.font = FONTS.small;
  ctx.textAlign = 'left';
  match.history.slice(0, 8).forEach((h, i) => {
    const mark = h.winner === 'player' ? 'YOU' : h.winner === 'professor' ? 'PROF' : 'DRAW';
    ctx.fillText(`Round ${h.round}: ${h.playerWord} (${weighWord(h.playerWord)}) vs ${h.professorWord} (${weighWord(h.professorWord)}) - ${mark} +${h.points}`, 330, 325 + i * 26);
  });
  drawButton(ctx, layout.restartButton, 'PLAY AGAIN');
  ctx.font = FONTS.tiny;
  ctx.textAlign = 'center';
  ctx.fillStyle = COLORS.inkSoft;
  ctx.fillText('Press R or ENTER to play again', FIELD_WIDTH / 2, 618);
}

function drawButton(ctx, box, label) {
  ctx.fillStyle = COLORS.button;
  roundRect(ctx, box.x, box.y, box.w, box.h, 12);
  ctx.fill();
  ctx.fillStyle = COLORS.buttonText;
  ctx.font = '700 20px Arial, sans-serif';
  ctx.textAlign = 'center';
  ctx.fillText(label, box.x + box.w / 2, box.y + box.h / 2 + 7);
}

export function drawCaptionBar(ctx, caption) {
  ctx.fillStyle = COLORS.goldBar;
  ctx.fillRect(0, FIELD_HEIGHT - 44, FIELD_WIDTH, 44);
  ctx.fillStyle = COLORS.goldBarText;
  ctx.font = FONTS.caption;
  ctx.textAlign = 'center';
  ctx.fillText(caption, FIELD_WIDTH / 2, FIELD_HEIGHT - 16);
}

function roundRect(ctx, x, y, w, h, r) {
  ctx.beginPath();
  ctx.moveTo(x + r, y);
  ctx.arcTo(x + w, y, x + w, y + h, r);
  ctx.arcTo(x + w, y + h, x, y + h, r);
  ctx.arcTo(x, y + h, x, y, r);
  ctx.arcTo(x, y, x + w, y, r);
  ctx.closePath();
}
