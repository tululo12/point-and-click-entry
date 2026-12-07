// config.js — the stage size, palette and type scale for Tidehollow.
// One job: hold every shared number so paint, actors and panels agree.

export const STAGE = { width: 1280, height: 720 };
export const PLAY_BOTTOM = 548;
export const DIALOGUE_TOP = 548;
export const INVENTORY_TOP = 656;

export const PALETTE = {
  skyTop: '#2e7f9e',
  skyMid: '#7fc4c9',
  skyLow: '#f7c873',
  sun: '#ffe9a8',
  sea: '#2f8fa8',
  seaDeep: '#1d6d87',
  foam: '#e8fbff',
  wood: '#8a5a34',
  woodDark: '#5f3c20',
  woodLight: '#c98d54',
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
  dawnGreyTop: '#aac3ca',
  dawnGreyMid: '#d9e3d9',
  dawnGreyLow: '#f5efd7',
  dawnSea: '#92b8c1',
  dawnSail: '#dfe6dd',
  dawnSun: '#f6eed3',
};

export const TYPE = {
  dialogue: '600 30px Georgia, "Times New Roman", serif',
  speaker: '700 26px Georgia, "Times New Roman", serif',
  chip: '700 27px Verdana, Geneva, sans-serif',
  label: '700 20px Verdana, Geneva, sans-serif',
  small: '600 19px Verdana, Geneva, sans-serif',
  banner: '700 64px Georgia, "Times New Roman", serif',
  objective: '700 22px Verdana, Geneva, sans-serif',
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
