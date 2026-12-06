// audio.js — harbor sounds made from oscillators, never from files.
// One job: give clicks, bells and the lamp a voice without any network.

let audioContext = null;

export function wakeAudio() {
  if (audioContext) return audioContext;
  const Maker = window.AudioContext || window.webkitAudioContext;
  if (!Maker) return null;
  audioContext = new Maker();
  return audioContext;
}

function tone(freq, start, length, type = 'sine', gainValue = 0.08) {
  const ctx = wakeAudio();
  if (!ctx) return;
  const osc = ctx.createOscillator();
  const gain = ctx.createGain();
  osc.type = type;
  osc.frequency.setValueAtTime(freq, ctx.currentTime + start);
  gain.gain.setValueAtTime(gainValue, ctx.currentTime + start);
  gain.gain.exponentialRampToValueAtTime(0.0001, ctx.currentTime + start + length);
  osc.connect(gain).connect(ctx.destination);
  osc.start(ctx.currentTime + start);
  osc.stop(ctx.currentTime + start + length + 0.02);
}

export function playClickSound() {
  tone(620, 0, 0.07, 'triangle', 0.05);
}

export function playBellShort() {
  tone(880, 0, 0.35, 'sine', 0.1);
  tone(1318, 0, 0.22, 'sine', 0.05);
}

export function playBellLong() {
  tone(660, 0, 0.9, 'sine', 0.1);
  tone(990, 0, 0.6, 'sine', 0.05);
}

export function playSplashSound() {
  tone(220, 0, 0.18, 'triangle', 0.06);
  tone(160, 0.08, 0.22, 'triangle', 0.05);
}

export function playFlareSound() {
  tone(140, 0, 0.4, 'sawtooth', 0.07);
  tone(90, 0.05, 0.45, 'square', 0.04);
}

export function playLampLitChord() {
  tone(523, 0, 0.5, 'triangle', 0.07);
  tone(659, 0.08, 0.5, 'triangle', 0.07);
  tone(784, 0.16, 0.7, 'triangle', 0.08);
}

export function playFleetAnswer() {
  tone(784, 0, 0.3, 'sine', 0.08);
  tone(988, 0.18, 0.45, 'sine', 0.08);
  tone(1175, 0.36, 0.6, 'sine', 0.07);
}
