// inventory.js — the strip of carried things along the bottom edge.
// One job: draw each object, name it, and let a click pick it up in hand.

import { INVENTORY_TOP, ITEM_NAMES, PALETTE, TYPE, roundRectPath } from './config.js';
import { journalButtonRect } from './journal.js';

export function inventorySlotRects(state) {
  return state.inventory.map((item, index) => ({
    item,
    x: 24 + index * 180,
    y: INVENTORY_TOP + 8,
    w: 168,
    h: 48,
  }));
}

export function selectInventoryItem(state, item) {
  state.selected = state.selected === item ? null : item;
  return state.selected;
}

export function selectedItemName(state) {
  return state.selected ? ITEM_NAMES[state.selected] : '';
}

export function drawInventoryStrip(ctx, state) {
  ctx.fillStyle = '#10262f';
  ctx.fillRect(0, INVENTORY_TOP, 1280, 64);
  ctx.fillStyle = PALETTE.brass;
  ctx.fillRect(0, INVENTORY_TOP, 1280, 3);
  ctx.fillStyle = '#cfe8ec';
  ctx.font = TYPE.label;
  ctx.textAlign = 'left';
  ctx.textBaseline = 'middle';
  if (state.inventory.length === 0) {
    ctx.fillText('Inventory: empty — find something useful.', 24, INVENTORY_TOP + 33);
  }
  for (const slot of inventorySlotRects(state)) {
    const active = state.selected === slot.item;
    roundRectPath(ctx, slot.x, slot.y, slot.w, slot.h, 9);
    ctx.fillStyle = active ? '#ffe9a8' : '#1d4252';
    ctx.fill();
    ctx.lineWidth = active ? 4 : 2;
    ctx.strokeStyle = active ? '#ffffff' : PALETTE.brass;
    ctx.stroke();
    drawItemIcon(ctx, slot.item, slot.x + 26, slot.y + 24, state);
    ctx.fillStyle = active ? PALETTE.ink : '#ffffff';
    ctx.font = '700 16px Verdana, Geneva, sans-serif';
    ctx.textAlign = 'left';
    ctx.fillText(ITEM_NAMES[slot.item], slot.x + 48, slot.y + 25);
  }
  const button = journalButtonRect();
  roundRectPath(ctx, button.x, button.y, button.w, button.h, 9);
  ctx.fillStyle = state.journalOpen ? PALETTE.sun : PALETTE.paper;
  ctx.fill();
  ctx.fillStyle = PALETTE.ink;
  ctx.font = TYPE.label;
  ctx.textAlign = 'center';
  ctx.fillText('Journal (J)', button.x + button.w / 2, button.y + button.h / 2 + 1);
}

export function drawItemIcon(ctx, item, x, y, state) {
  ctx.save();
  ctx.lineWidth = 4;
  ctx.lineCap = 'round';
  if (item === 'hook') {
    ctx.strokeStyle = PALETTE.woodLight;
    ctx.beginPath();
    ctx.moveTo(x - 10, y + 12);
    ctx.lineTo(x + 6, y - 12);
    ctx.stroke();
    ctx.strokeStyle = '#d7e6ea';
    ctx.beginPath();
    ctx.arc(x + 10, y - 12, 7, Math.PI * 0.2, Math.PI * 1.7);
    ctx.stroke();
  } else if (item === 'compass') {
    ctx.beginPath();
    ctx.arc(x, y, 14, 0, Math.PI * 2);
    ctx.fillStyle = PALETTE.brass;
    ctx.fill();
    ctx.beginPath();
    ctx.arc(x, y, 9, 0, Math.PI * 2);
    ctx.fillStyle = PALETTE.paper;
    ctx.fill();
    ctx.strokeStyle = PALETTE.lighthouseRed;
    ctx.beginPath();
    ctx.moveTo(x, y);
    ctx.lineTo(x + 6, y - 7);
    ctx.stroke();
  } else if (item === 'oilcan') {
    ctx.fillStyle = state && state.flags.oilFilled ? PALETTE.coral : '#9db3b8';
    roundRectPath(ctx, x - 12, y - 6, 24, 18, 4);
    ctx.fill();
    ctx.strokeStyle = PALETTE.ink;
    ctx.beginPath();
    ctx.moveTo(x + 10, y - 6);
    ctx.lineTo(x + 17, y - 14);
    ctx.stroke();
  } else if (item === 'matches') {
    ctx.fillStyle = PALETTE.coral;
    roundRectPath(ctx, x - 13, y - 8, 26, 16, 3);
    ctx.fill();
    ctx.strokeStyle = PALETTE.sun;
    ctx.beginPath();
    ctx.moveTo(x - 6, y - 8);
    ctx.lineTo(x - 2, y - 16);
    ctx.stroke();
  } else if (item === 'shears') {
    ctx.strokeStyle = '#d7e6ea';
    ctx.beginPath();
    ctx.moveTo(x - 11, y + 11);
    ctx.lineTo(x + 10, y - 11);
    ctx.moveTo(x - 11, y - 11);
    ctx.lineTo(x + 10, y + 11);
    ctx.stroke();
  } else if (item === 'cloth') {
    ctx.fillStyle = '#bfe9ff';
    roundRectPath(ctx, x - 13, y - 10, 26, 20, 5);
    ctx.fill();
    ctx.strokeStyle = PALETTE.teal;
    ctx.strokeRect(x - 7, y - 4, 14, 8);
  } else if (item === 'token') {
    ctx.beginPath();
    ctx.arc(x, y, 13, 0, Math.PI * 2);
    ctx.fillStyle = PALETTE.brass;
    ctx.fill();
    ctx.fillStyle = PALETTE.ink;
    ctx.font = '700 15px Verdana, sans-serif';
    ctx.textAlign = 'center';
    ctx.fillText('~', x, y + 1);
  }
  ctx.restore();
}
