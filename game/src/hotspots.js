// hotspots.js — what answers back when the cursor passes over the world.
// One job: find the touched place, name its verb, and draw the promise.

import { ITEM_NAMES, PALETTE, TYPE, roundRectPath } from './config.js';
import { FLEET_BEARINGS, hotspotsForScene } from './scenes.js';

export function hotspotAtPoint(state, x, y) {
  const spots = hotspotsForScene(state.scene);
  for (let i = spots.length - 1; i >= 0; i -= 1) {
    const spot = spots[i];
    if (x >= spot.x && x <= spot.x + spot.w && y >= spot.y && y <= spot.y + spot.h) return spot;
  }
  return null;
}

export function hoverVerbFor(state, spot) {
  if (!spot) return '';
  if (spot.id === 'lens' && state.flags.lampLit) {
    const next = FLEET_BEARINGS[state.flags.bearingsDone.length];
    return next === undefined ? 'Aim lens — fleet lit' : 'Aim lens — next ' + next + '°';
  }
  if (state.selected) {
    return 'Use ' + ITEM_NAMES[state.selected].toLowerCase() + ' on ' + spot.name;
  }
  if (spot.id === 'gatepump') return 'Tide gate + oil pump →';
  if (spot.id === 'bell') return state.flags.tokenTaken ? 'Ring the tide bell — signal lit' : 'Ring the tide bell';
  if (spot.id === 'lampchart' || spot.id === 'chart') return 'Read bearings 40° 95° 150°';
  if (spot.id === 'miro') return state.flags.compassReturned ? 'Talk to Miro — he remembers' : 'Talk to Miro';
  if (spot.id === 'reservoir') return 'Use oil can on reservoir';
  return spot.verb + ' ' + spot.name;
}

export function cursorKindFor(state, spot) {
  if (!spot) return 'walk';
  if (spot.id === 'miro') return 'talk';
  if (spot.verb === 'Look at' || spot.verb === 'Read') return 'look';
  return 'use';
}

export function drawHotspotHighlights(ctx, state) {
  const spots = hotspotsForScene(state.scene);
  ctx.save();
  for (const spot of spots) {
    const active = state.hover && state.hover.id === spot.id;
    ctx.strokeStyle = active ? '#ffffff' : 'rgba(255,255,255,0.55)';
    ctx.lineWidth = active ? 5 : 3;
    ctx.setLineDash(active ? [] : [10, 8]);
    roundRectPath(ctx, spot.x, spot.y, spot.w, spot.h, 14);
    ctx.stroke();
    if (active) {
      ctx.fillStyle = 'rgba(255,233,168,0.18)';
      ctx.fill();
    }
  }
  ctx.restore();
}

export function drawHoverChip(ctx, state) {
  if (!state.hover) return;
  const text = hoverVerbFor(state, state.hover);
  ctx.font = TYPE.chip;
  const w = ctx.measureText(text).width + 44;
  const x = Math.min(Math.max(state.mouse.x + 18, 8), 1280 - w - 8);
  const y = Math.max(state.mouse.y - 62, 56);
  ctx.save();
  ctx.shadowColor = 'rgba(23,48,60,0.35)';
  ctx.shadowBlur = 10;
  ctx.shadowOffsetY = 4;
  roundRectPath(ctx, x, y, w, 50, 12);
  ctx.fillStyle = '#ffffff';
  ctx.fill();
  ctx.restore();
  ctx.strokeStyle = PALETTE.teal;
  ctx.lineWidth = 4;
  roundRectPath(ctx, x, y, w, 50, 12);
  ctx.stroke();
  ctx.fillStyle = PALETTE.ink;
  ctx.font = TYPE.chip;
  ctx.textAlign = 'center';
  ctx.textBaseline = 'middle';
  ctx.fillText(text, x + w / 2, y + 26);
}

export function drawVerbCursor(ctx, state) {
  if (!state.mouse.inside) return;
  const kind = cursorKindFor(state, state.hover);
  const x = state.mouse.x;
  const y = state.mouse.y;
  ctx.save();
  ctx.translate(x, y);
  ctx.fillStyle = '#ffffff';
  ctx.strokeStyle = PALETTE.ink;
  ctx.lineWidth = 3;
  if (kind === 'look') {
    ctx.beginPath();
    ctx.ellipse(10, 10, 16, 10, 0, 0, Math.PI * 2);
    ctx.fill();
    ctx.stroke();
    ctx.beginPath();
    ctx.arc(10, 10, 5, 0, Math.PI * 2);
    ctx.fillStyle = PALETTE.teal;
    ctx.fill();
  } else if (kind === 'talk') {
    roundRectPath(ctx, -2, -2, 30, 22, 8);
    ctx.fill();
    ctx.stroke();
    ctx.beginPath();
    ctx.moveTo(6, 20);
    ctx.lineTo(2, 30);
    ctx.lineTo(16, 20);
    ctx.fill();
    ctx.stroke();
  } else if (kind === 'use') {
    ctx.beginPath();
    ctx.moveTo(2, 24);
    ctx.lineTo(2, 4);
    ctx.quadraticCurveTo(2, -4, 9, -3);
    ctx.lineTo(11, 8);
    ctx.lineTo(20, 4);
    ctx.quadraticCurveTo(27, 4, 25, 14);
    ctx.lineTo(21, 24);
    ctx.closePath();
    ctx.fill();
    ctx.stroke();
  } else {
    ctx.beginPath();
    ctx.moveTo(0, 0);
    ctx.lineTo(0, 24);
    ctx.lineTo(7, 18);
    ctx.lineTo(11, 28);
    ctx.lineTo(16, 25);
    ctx.lineTo(12, 15);
    ctx.lineTo(20, 15);
    ctx.closePath();
    ctx.fill();
    ctx.stroke();
  }
  ctx.restore();
}
