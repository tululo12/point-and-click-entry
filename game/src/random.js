// random.js — seeded randomness so every capture of the same moment matches.
// One job: turn a seed into a repeatable stream of numbers for sparkles,
// gull paths and other living details that must not drift between runs.

export function seedFromLocation() {
  const params = new URLSearchParams(window.location.search);
  const raw = params.get('seed');
  const parsed = raw === null ? 7 : Number.parseInt(raw, 10);
  return Number.isFinite(parsed) ? parsed >>> 0 : 7;
}

export function makeRng(seed) {
  let state = (seed >>> 0) || 1;
  return function nextRandom() {
    state = (state + 0x6d2b79f5) >>> 0;
    let t = state;
    t = Math.imul(t ^ (t >>> 15), t | 1);
    t ^= t + Math.imul(t ^ (t >>> 7), t | 61);
    return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
  };
}

export function rngBetween(rng, low, high) {
  return low + rng() * (high - low);
}

export function sparkleField(seed, count, width, top, bottom) {
  const rng = makeRng(seed * 7919 + 13);
  const points = [];
  for (let i = 0; i < count; i += 1) {
    points.push({
      x: rngBetween(rng, 0, width),
      y: rngBetween(rng, top, bottom),
      phase: rng() * Math.PI * 2,
      size: rngBetween(rng, 1.5, 4.5),
    });
  }
  return points;
}

export function gullFlight(seed, index) {
  const rng = makeRng(seed * 104729 + index * 31 + 7);
  return {
    laneY: rngBetween(rng, 46, 170),
    speed: rngBetween(rng, 26, 48),
    offset: rng() * 1600,
    flap: rngBetween(rng, 5, 8),
    scale: rngBetween(rng, 0.7, 1.25),
  };
}
