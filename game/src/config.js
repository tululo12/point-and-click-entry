// config.js — the stage size, palette and type scale for Tidehollow.
// One job: hold every shared number so paint, actors and panels agree.

export const STAGE = { width: 1280, height: 720 };
export const PLAY_BOTTOM = 548;
export const DIALOGUE_TOP = 548;
export const INVENTORY_TOP = 656;

export const PALETTE = {
  skyTop: '#aee6ee',
  skyMid: '#ecfdf2',
  skyLow: '#fff7c8',
  sun: '#fff3ba',
  sea: '#8fd8e2',
  seaDeep: '#6fc3d4',
  foam: '#e8fbff',
  wood: '#bd884f',
  woodDark: '#5f3c20',
  woodLight: '#f0c78e',
  stone: '#9db3b8',
  lighthouseWhite: '#fff7e8',
  lighthouseRed: '#d84f3d',
  naraCoat: '#ffc61a',
  naraCoatShade: '#e09a00',
  miroCoat: '#31517d',
  ink: '#17303c',
  paper: '#fff6df',
  brass: '#d9a441',
  teal: '#177e89',
  coral: '#ff7a59',
  leaf: '#4fae62',
  dawnGreyTop: '#eaf6ef',
  dawnGreyMid: '#fefbef',
  dawnGreyLow: '#fffef4',
  dawnSea: '#e6f5ee',
  dawnSail: '#fbfcf2',
  dawnSun: '#fffbd8',
  beamCore: '#fff6cc',
  glintGold: '#ffdd7d',
  chartInk: '#24424f',
  fleetLamp: '#ffe08a',
  signPaper: '#fffbef',
  crowdSilhouette: '#40697c',
  celebrationGlow: '#fff0b4',
  verbFace: '#fff6df',
  verbFaceActive: '#177e89',
  verbInk: '#17303c',
  verbInkActive: '#ffffff',
  wrenCoat: '#1f9aa8',
  wrenCap: '#ff7a59',
  fireworkGold: '#ffdd7d',
  fireworkPink: '#ff8fb2',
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
