// config.js — the stage size, palette and type scale for Tidehollow.
// One job: hold every shared number so paint, actors and panels agree.

export const STAGE = { width: 1280, height: 720 };
export const PLAY_BOTTOM = 548;
export const DIALOGUE_TOP = 548;
export const INVENTORY_TOP = 656;

export const PALETTE = {
  skyTop: '#dcf9fb',
  skyMid: '#f7fff8',
  skyLow: '#fffde0',
  sun: '#fff9cf',
  sea: '#c4f3f8',
  seaDeep: '#a8e7f1',
  foam: '#f2feff',
  wood: '#d8ab6e',
  woodDark: '#5f3c20',
  woodLight: '#fbe3b0',
  stone: '#aec6cc',
  lighthouseWhite: '#fffaf0',
  lighthouseRed: '#e2604e',
  naraCoat: '#ffce2e',
  naraCoatShade: '#eaa90a',
  miroCoat: '#40689c',
  ink: '#17303c',
  paper: '#fff6df',
  brass: '#d9a441',
  teal: '#177e89',
  coral: '#ff7a59',
  leaf: '#4fae62',
  dawnGreyTop: '#effaf2',
  dawnGreyMid: '#fffdf2',
  dawnGreyLow: '#fffff8',
  dawnSea: '#ecf8f0',
  dawnSail: '#fdfef6',
  dawnSun: '#fffde2',
  bannerFace: '#fff8e2',
  bannerInk: '#17303c',
  bannerGold: '#d9a441',
  recoveryGreen: '#2e9e5b',
  recoveryFace: '#eafbef',
  festivalGold: '#ffe08a',
  beamCore: '#fff6cc',
  glintGold: '#ffdd7d',
  chartInk: '#24424f',
  fleetLamp: '#ffe08a',
  signPaper: '#fffbef',
  crowdSilhouette: '#5b8296',
  crowdCoats: ['#ff8a6b', '#ffd166', '#3ec6b8', '#ff9fc0', '#7ed492', '#ffe9a8'],
  celebrationGlow: '#fff3bc',
  reflectionGold: '#ffe9a8',
  sailBright: '#fffdf2',
  verbFace: '#fff6df',
  verbFaceActive: '#177e89',
  verbInk: '#17303c',
  verbInkActive: '#ffffff',
  wrenCoat: '#1f9aa8',
  wrenCap: '#ff7a59',
  fireworkGold: '#ffdd7d',
  fireworkPink: '#ff8fb2',
  beamSplash: '#fff8d8',
  ferryCream: '#fff3d6',
  ferryHull: '#c9835c',
  pumpSparkle: '#dffaff',
  rescueGlow: '#ffe9a8',
  stormBannerFace: '#eef4f2',
  stormBannerInk: '#24424f',
};

export const VERB_BAR_TOP = 512;
export const VERB_ROW_TOP = 516;
export const VERB_ROW_HEIGHT = 40;

export const TYPE = {
  dialogue: '600 30px Georgia, "Times New Roman", serif',
  speaker: '700 26px Georgia, "Times New Roman", serif',
  chip: '700 27px Verdana, Geneva, sans-serif',
  label: '700 20px Verdana, Geneva, sans-serif',
  small: '600 19px Verdana, Geneva, sans-serif',
  banner: '700 64px Georgia, "Times New Roman", serif',
  objective: '700 22px Verdana, Geneva, sans-serif',
  verb: '700 26px Verdana, Geneva, sans-serif',
  sentence: '700 24px Verdana, Geneva, sans-serif',
};

export const ITEM_NAMES = {
  hook: 'Boat hook',
  compass: 'Brass compass',
  oilcan: 'Oil can',
  matches: 'Matches',
  shears: 'Wick shears',
  cloth: 'Lens cloth',
  token: 'Tide token',
};

export function clamp(value, low, high) {
  return Math.max(low, Math.min(high, value));
}

export function roundRectPath(ctx, x, y, w, h, r) {
  const radius = Math.min(r, w / 2, h / 2);
  ctx.beginPath();
  ctx.moveTo(x + radius, y);
  ctx.lineTo(x + w - radius, y);
  ctx.quadraticCurveTo(x + w, y, x + w, y + radius);
  ctx.lineTo(x + w, y + h - radius);
  ctx.quadraticCurveTo(x + w, y + h, x + w - radius, y + h);
  ctx.lineTo(x + radius, y + h);
  ctx.quadraticCurveTo(x, y + h, x, y + h - radius);
  ctx.lineTo(x, y + radius);
  ctx.quadraticCurveTo(x, y, x + radius, y);
  ctx.closePath();
}
