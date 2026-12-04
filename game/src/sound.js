// Synth sounds for Heavy Words: small WebAudio voices, no audio
// files. Tile clicks, a word thud, plank creaks, the snap crack
// and a win chime, each named for the moment it scores.

let audioContext = null;
let soundEnabled = true;

function ensureContext() {
  if (!audioContext) {
    const Factory = window.AudioContext || window.webkitAudioContext;
    if (!Factory) return null;
    audioContext = new Factory();
  }
  if (audioContext.state === 'suspended') audioContext.resume();
  return audioContext;
}

export function isSoundEnabled() {
  return soundEnabled;
}

export function toggleSound() {
  soundEnabled = !soundEnabled;
  return soundEnabled;
}

function playTone({ type = 'sine', from = 440, to = null, seconds = 0.15, gain = 0.18, delay = 0 }) {
  if (!soundEnabled) return;
  const ctx = ensureContext();
  if (!ctx) return;
  const start = ctx.currentTime + delay;
  const osc = ctx.createOscillator();
  const amp = ctx.createGain();
  osc.type = type;
  osc.frequency.setValueAtTime(from, start);
  if (to) osc.frequency.exponentialRampToValueAtTime(Math.max(to, 1), start + seconds);
  amp.gain.setValueAtTime(gain, start);
  amp.gain.exponentialRampToValueAtTime(0.001, start + seconds);
  osc.connect(amp).connect(ctx.destination);
  osc.start(start);
  osc.stop(start + seconds + 0.02);
}

function playNoise({ seconds = 0.2, gain = 0.25, delay = 0, lowpass = 1200 }) {
  if (!soundEnabled) return;
  const ctx = ensureContext();
  if (!ctx) return;
  const start = ctx.currentTime + delay;
  const length = Math.max(1, Math.floor(ctx.sampleRate * seconds));
  const buffer = ctx.createBuffer(1, length, ctx.sampleRate);
  const data = buffer.getChannelData(0);
  for (let i = 0; i < length; i++) data[i] = (Math.random() * 2 - 1) * (1 - i / length);
  const source = ctx.createBufferSource();
  source.buffer = buffer;
  const filter = ctx.createBiquadFilter();
  filter.type = 'lowpass';
  filter.frequency.value = lowpass;
  const amp = ctx.createGain();
  amp.gain.setValueAtTime(gain, start);
  amp.gain.exponentialRampToValueAtTime(0.001, start + seconds);
  source.connect(filter).connect(amp).connect(ctx.destination);
  source.start(start);
}

export function playTileClick() {
  playTone({ type: 'square', from: 880, to: 660, seconds: 0.06, gain: 0.08 });
}

export function playTileRemove() {
  playTone({ type: 'square', from: 520, to: 380, seconds: 0.06, gain: 0.07 });
}

export function playWordThud() {
  playTone({ type: 'sine', from: 140, to: 55, seconds: 0.28, gain: 0.35 });
  playNoise({ seconds: 0.12, gain: 0.12, lowpass: 500 });
}

export function playPlankCreak() {
  playTone({ type: 'sawtooth', from: 90, to: 160, seconds: 0.35, gain: 0.05 });
  playTone({ type: 'sawtooth', from: 70, to: 120, seconds: 0.3, gain: 0.04, delay: 0.08 });
}

export function playPlankSnap() {
  playNoise({ seconds: 0.18, gain: 0.4, lowpass: 3000 });
  playTone({ type: 'sawtooth', from: 300, to: 40, seconds: 0.4, gain: 0.22, delay: 0.03 });
  playNoise({ seconds: 0.5, gain: 0.15, delay: 0.12, lowpass: 700 });
}

export function playWinChime() {
  [523, 659, 784, 1047].forEach((freq, i) =>
    playTone({ type: 'triangle', from: freq, seconds: 0.22, gain: 0.16, delay: i * 0.09 }),
  );
}

export function playLoseTone() {
  playTone({ type: 'triangle', from: 330, to: 196, seconds: 0.4, gain: 0.16 });
}

export function playErrorBuzz() {
  playTone({ type: 'square', from: 160, seconds: 0.16, gain: 0.1 });
}
