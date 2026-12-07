// dialogue.js — the slim conversation box above the inventory strip.
// One job: show who speaks, what they say, and the choices that matter.

import { DIALOGUE_TOP, PALETTE, TYPE, roundRectPath } from './config.js';

export function sayLine(state, speaker, text, choices = []) {
  state.dialogue = { speaker, text, choices };
}

export function closeDialogue(state) {
  state.dialogue = null;
}

export function dialogueChoiceRects(state) {
  if (!state.dialogue || state.dialogue.choices.length === 0) return [];
  const rects = [];
  let x = 24;
  const y = 632;
  for (const choice of state.dialogue.choices) {
    const w = Math.max(180, choice.label.length * 12 + 34);
    rects.push({ x, y, w, h: 22, choice });
    x += w + 12;
    if (x > 1120) break;
  }
  return rects;
}

export function drawDialogueBox(ctx, state, sentence = '') {
  const y = 512;
  ctx.fillStyle = 'rgba(23,48,60,0.94)';
  ctx.fillRect(0, y, 1280, 144);
  ctx.fillStyle = PALETTE.brass;
  ctx.fillRect(0, y, 1280, 4);
  if (sentence) {
    ctx.fillStyle = PALETTE.sun;
    ctx.font = '700 21px Verdana, Geneva, sans-serif';
    ctx.textAlign = 'right';
    ctx.textBaseline = 'top';
    ctx.fillText('› ' + sentence, 1256, y + 50);
  }
  if (!state.dialogue) {
    ctx.fillStyle = '#cfe8ec';
    ctx.font = '600 22px Verdana, Geneva, sans-serif';
    ctx.textAlign = 'left';
    ctx.textBaseline = 'top';
    wrapDialogueText(ctx, state.message || 'Click a place to walk. Click a glowing thing to use it.', 24, y + 78, 1210);
    return;
  }
  drawSpeakerPortrait(ctx, state.dialogue.speaker, 24, y + 52);
  ctx.fillStyle = PALETTE.sun;
  ctx.font = '700 21px Georgia, "Times New Roman", serif';
  ctx.textAlign = 'left';
  ctx.textBaseline = 'top';
  ctx.fillText(state.dialogue.speaker + ':', 92, y + 50);
  ctx.fillStyle = '#ffffff';
  ctx.font = '600 26px Georgia, "Times New Roman", serif';
  wrapDialogueText(ctx, state.dialogue.text, 92, y + 74, 1160);
  for (const rect of dialogueChoiceRects(state)) {
    roundRectPath(ctx, rect.x, rect.y, rect.w, rect.h, 8);
    ctx.fillStyle = PALETTE.paper;
    ctx.fill();
    ctx.strokeStyle = PALETTE.brass;
    ctx.lineWidth = 2;
    ctx.stroke();
    ctx.fillStyle = PALETTE.ink;
    ctx.font = '700 17px Verdana, Geneva, sans-serif';
    ctx.textAlign = 'center';
    ctx.textBaseline = 'middle';
    ctx.fillText(rect.choice.label, rect.x + rect.w / 2, rect.y + rect.h / 2 + 1);
  }
}

function wrapDialogueText(ctx, text, x, y, maxWidth) {
  const words = text.split(' ');
  let line = '';
  let row = 0;
  for (const word of words) {
    const trial = line === '' ? word : line + ' ' + word;
    if (ctx.measureText(trial).width > maxWidth && line !== '') {
      ctx.fillText(line, x, y + row * 23);
      line = word;
      row += 1;
      if (row > 1) return;
    } else {
      line = trial;
    }
  }
  if (line !== '') ctx.fillText(line, x, y + row * 23);
}

function drawSpeakerPortrait(ctx, speaker, x, y) {
  ctx.save();
  ctx.beginPath();
  ctx.arc(x + 32, y + 32, 30, 0, Math.PI * 2);
  ctx.fillStyle = speaker === 'Miro' ? PALETTE.miroCoat : speaker === 'Wren' ? PALETTE.wrenCoat : PALETTE.naraCoat;
  ctx.fill();
  ctx.lineWidth = 3;
  ctx.strokeStyle = PALETTE.paper;
  ctx.stroke();
  ctx.beginPath();
  ctx.arc(x + 32, y + 28, 13, 0, Math.PI * 2);
  ctx.fillStyle = '#f2c79b';
  ctx.fill();
  ctx.fillStyle = speaker === 'Miro' ? '#e8e8e8' : speaker === 'Wren' ? PALETTE.wrenCap : '#5a3a22';
  ctx.beginPath();
  ctx.arc(x + 32, y + 20, 13, Math.PI, Math.PI * 2);
  ctx.fill();
  ctx.restore();
}
