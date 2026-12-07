// hotspots.js — what answers back when the cursor passes over the world.
// One job: find the touched place, name its verb, and draw the promise.

import { ITEM_NAMES, PALETTE, TYPE, VERB_ROW_HEIGHT, VERB_ROW_TOP, roundRectPath } from './config.js';
import { FLEET_BEARINGS, hotspotsForScene } from './scenes.js';
import { VERB_ORDER, lampRecoveryStatus } from './puzzles.js';

const VERB_WIDTHS = { 'Look at': 262, 'Pick up': 262, Use: 170, 'Talk to': 262, Open: 206 };

export function verbButtonRects() {
  const rects = [];
  let x = 24;
  for (const verb of VERB_ORDER) {
    const w = VERB_WIDTHS[verb];
    rects.push({ verb, x, y: VERB_ROW_TOP, w, h: VERB_ROW_HEIGHT });
    x += w + 14;
  }
  return rects;
}

export function sentenceLineFor(state) {
  if (state.ending === 'win') return 'The fleet is home — click to play again.';
  if (state.ending === 'dark') return 'The light stays dark — click to try again.';
  if (state.hover) return hoverVerbFor(state, state.hover);
  if (state.selected) return 'Use ' + ITEM_NAMES[state.selected].toLowerCase() + ' on …';
  return state.verb + ' …';
}

export function drawVerbBar(ctx, state) {
  ctx.save();
  for (const rect of verbButtonRects()) {
    const active = state.verb === rect.verb;
    roundRectPath(ctx, rect.x, rect.y, rect.w, rect.h, 10);
    ctx.fillStyle = active ? PALETTE.verbFaceActive : PALETTE.verbFace;
    ctx.fill();
    ctx.lineWidth = active ? 4 : 2;
    ctx.strokeStyle = active ? PALETTE.brass : PALETTE.woodDark;
    ctx.stroke();
    ctx.fillStyle = active ? PALETTE.verbInkActive : PALETTE.verbInk;
    ctx.font = TYPE.verb;
    ctx.textAlign = 'center';
    ctx.textBaseline = 'middle';
    ctx.fillText(rect.verb, rect.x + rect.w / 2, rect.y + rect.h / 2 + 1);
  }
  ctx.restore();
}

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
    if (next === undefined) return 'Aim lens — fleet lit';
    return lampRecoveryStatus(state) === 'relit'
      ? 'Relit ✓ aim next ' + next + '°'
      : 'Aim lens — next ' + next + '°';
  }
  if (spot.id === 'lamp' && lampRecoveryStatus(state) === 'relit') return 'Storm lamp — relit ✓';
  if (spot.id === 'lamp' && state.flags.lensSooty) return 'Storm lamp — sooty, clean lens';
  if (state.selected) {
    return 'Use ' + ITEM_NAMES[state.selected].toLowerCase() + ' on ' + spot.name;
  }
  if (spot.id === 'gatepump') {
    return state.flags.pumpPrimed && !state.flags.oilFilled && !state.flags.lampLit
      ? 'Oil pump — primed ✓'
      : 'Tide gate + oil pump →';
  }
  if (spot.id === 'bell') return state.flags.tokenTaken ? 'Ring the tide bell — signal lit' : 'Ring the tide bell';
  if (spot.id === 'lampchart' || spot.id === 'chart') return 'Read bearings 40° 95° 150°';
  if (spot.id === 'miro') return state.flags.compassReturned ? 'Talk to Miro — he remembers' : 'Talk to Miro';
  if (spot.id === 'wren') {
    if (state.flags.pumpPrimed && !state.flags.oilFilled && !state.flags.lampLit) return 'Talk to Wren — pump primed ✓';
    if (state.flags.compassReturned && !state.flags.oilFilled && !state.flags.lampLit) return 'Talk to Wren — pump hint';
    if (state.flags.tokenTaken && !state.flags.oilFilled) return 'Talk to Wren — pump wants token';
    return 'Talk to Wren, ferry keeper';
  }
  if (spot.id === 'reservoir') return 'Use oil can on reservoir';
  return spot.verb + ' ' + spot.name;
}

export function cursorKindFor(state, spot) {
  if (!spot) return 'walk';
  if (state.verb === 'Look at') return 'look';
  if (state.verb === 'Talk to') return 'talk';
  if (state.verb === 'Pick up') return 'pickup';
  if (spot.id === 'miro' || spot.id === 'wren') return 'talk';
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
  const recoveredChip = lampRecoveryStatus(state) === 'relit'
    && (state.hover.id === 'lens' || state.hover.id === 'lamp');
  const primedChip = state.flags.pumpPrimed && !state.flags.oilFilled && !state.flags.lampLit
    && (state.hover.id === 'gatepump' || state.hover.id === 'wren');
  const greenChip = recoveredChip || primedChip;
  ctx.strokeStyle = greenChip ? PALETTE.recoveryGreen : PALETTE.teal;
  ctx.lineWidth = greenChip ? 5 : 4;
  roundRectPath(ctx, x, y, w, 50, 12);
  ctx.stroke();
  if (greenChip) {
    ctx.beginPath();
    ctx.arc(x + w - 4, y + 4, 11, 0, Math.PI * 2);
    ctx.fillStyle = PALETTE.recoveryGreen;
    ctx.fill();
    ctx.fillStyle = '#ffffff';
    ctx.font = '700 15px Verdana, sans-serif';
    ctx.textAlign = 'center';
    ctx.textBaseline = 'middle';
    ctx.fillText('✓', x + w - 4, y + 5);
  }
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
  } else if (kind === 'pickup') {
    ctx.beginPath();
    ctx.moveTo(2, 26);
    ctx.lineTo(2, 8);
    ctx.quadraticCurveTo(2, 0, 9, 1);
    ctx.lineTo(11, 10);
    ctx.lineTo(20, 6);
    ctx.quadraticCurveTo(27, 6, 25, 15);
    ctx.lineTo(21, 26);
    ctx.closePath();
    ctx.fill();
    ctx.stroke();
    ctx.strokeStyle = PALETTE.teal;
    ctx.lineWidth = 3.5;
    ctx.beginPath();
    ctx.moveTo(14, -2);
    ctx.lineTo(14, -14);
    ctx.moveTo(7, -8);
    ctx.lineTo(14, -15);
    ctx.lineTo(21, -8);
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
