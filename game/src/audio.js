// WebAudio synth sounds only: tile clicks, a heavy thud when a word
// lands, a plank creak, a snap crack and a small win chime. M mutes.

let audioContext = null;
let muted = false;

export function isMuted() {
  return muted;
}

export function toggleMute() {
  muted = !muted;
  return muted;
}

function ensureContext() {
  if (muted) return null;
  if (!audioContext) {
    const Ctor = window.AudioContext || window.webkitAudioContext;
    if (!Ctor) return null;
    audioContext = new Ctor();
  }
  if (audioContext.state === 'suspended') audioContext.resume();
  return audioContext;
}

function playTone(frequency, seconds, type, gainValue, slideTo) {
  const ctx = ensureContext();
  if (!ctx) return;
  const now = ctx.currentTime;
  const osc = ctx.createOscillator();
  const gain = ctx.createGain();
  osc.type = type;
  osc.frequency.setValueAtTime(frequency, now);
  if (slideTo) osc.frequency.exponentialRampToValueAtTime(slideTo, now + seconds);
  gain.gain.setValueAtTime(gainValue, now);
  gain.gain.exponentialRampToValueAtTime(0.001, now + seconds);
  osc.connect(gain).connect(ctx.destination);
  osc.start(now);
  osc.stop(now + seconds + 0.02);
}

function playNoise(seconds, gainValue, filterFrequency) {
  const ctx = ensureContext();
  if (!ctx) return;
  const now = ctx.currentTime;
  const length = Math.floor(ctx.sampleRate * seconds);
  const buffer = ctx.createBuffer(1, length, ctx.sampleRate);
  const data = buffer.getChannelData(0);
  for (let i = 0; i < length; i++) data[i] = (Math.random() * 2 - 1) * (1 - i / length);
  const source = ctx.createBufferSource();
  source.buffer = buffer;
  const filter = ctx.createBiquadFilter();
  filter.type = 'lowpass';
  filter.frequency.value = filterFrequency;
  const gain = ctx.createGain();
  gain.gain.setValueAtTime(gainValue, now);
  gain.gain.exponentialRampToValueAtTime(0.001, now + seconds);
  source.connect(filter).connect(gain).connect(ctx.destination);
  source.start(now);
}

export function playTileClick() {
  playTone(720, 0.06, 'triangle', 0.12, 520);
}

export function playWordThud(weight) {
  playTone(120, 0.22, 'sine', 0.35, 55);
  playNoise(0.12, 0.15, 500 + weight * 10);
}

export function playPlankCreak() {
  playTone(180, 0.35, 'sawtooth', 0.05, 120);
}

export function playPlankSnap() {
  playNoise(0.3, 0.4, 2400);
  playTone(90, 0.4, 'square', 0.2, 40);
}

export function playInvalidBuzz() {
  playTone(160, 0.16, 'square', 0.08, 130);
}

export function playWinChime() {
  playTone(523, 0.14, 'triangle', 0.14);
  setTimeout(() => playTone(659, 0.14, 'triangle', 0.14), 110);
  setTimeout(() => playTone(784, 0.22, 'triangle', 0.16), 220);
}

export function playLoseTone() {
  playTone(330, 0.2, 'triangle', 0.12, 220);
}
