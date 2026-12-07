// journal.js — Nara's notebook, where the story keeps its own clues.
// One job: record hints word for word and show them again on request —
// a small peek at the last two hints, or the full open notebook.

import { PALETTE, TYPE, roundRectPath } from './config.js';

export function recordHintInJournal(state, speaker, text) {
  const line = speaker + ': "' + text + '"';
  if (!state.journal.includes(line)) state.journal.push(line);
}

export function journalHasHint(state, fragment) {
  return state.journal.some((line) => line.includes(fragment));
}

export function toggleJournal(state) {
  if (!state.journalOpen && !state.journalMini) {
    state.journalMini = true;
  } else if (state.journalMini) {
    state.journalMini = false;
    state.journalOpen = true;
  } else {
    state.journalOpen = false;
  }
}

export function closeJournal(state) {
  state.journalOpen = false;
  state.journalMini = false;
}

export function drawJournalMiniPanel(ctx, state) {
  if (!state.journalMini) return;
  const lines = state.journal.slice(-2);
  if (lines.length === 0) return;
  const x = 672;
  const y = 64;
  const w = 322;
  const h = 52 + lines.length * 46;
  ctx.save();
  ctx.shadowColor = 'rgba(23,48,60,0.35)';
  ctx.shadowBlur = 14;
  ctx.shadowOffsetY = 5;
  roundRectPath(ctx, x, y, w, h, 12);
  ctx.fillStyle = PALETTE.paper;
  ctx.fill();
  ctx.restore();
  ctx.strokeStyle = PALETTE.woodDark;
  ctx.lineWidth = 3;
  roundRectPath(ctx, x, y, w, h, 12);
  ctx.stroke();
  ctx.fillStyle = PALETTE.ink;
  ctx.font = '700 21px Georgia, "Times New Roman", serif';
  ctx.textAlign = 'left';
  ctx.textBaseline = 'top';
  ctx.fillText("Nara's journal", x + 16, y + 10);
  ctx.strokeStyle = PALETTE.brass;
  ctx.lineWidth = 2;
  ctx.beginPath();
  ctx.moveTo(x + 16, y + 38);
  ctx.lineTo(x + w - 16, y + 38);
  ctx.stroke();
  ctx.font = TYPE.small;
  lines.forEach((line, index) => {
    wrapJournalLine(ctx, line, x + 16, y + 46 + index * 46, w - 32);
  });
}

export function drawJournalPanel(ctx, state) {
  if (!state.journalOpen) return;
  const x = 816;
  const y = 64;
  const w = 452;
  const lines = state.journal.length > 0 ? state.journal : ['No hints yet. Talk to people.'];
  const h = 66 + lines.length * 48;
  ctx.save();
  ctx.shadowColor = 'rgba(23,48,60,0.35)';
  ctx.shadowBlur = 18;
  ctx.shadowOffsetY = 6;
  roundRectPath(ctx, x, y, w, h, 14);
  ctx.fillStyle = PALETTE.paper;
  ctx.fill();
  ctx.restore();
  ctx.strokeStyle = PALETTE.woodDark;
  ctx.lineWidth = 3;
  roundRectPath(ctx, x, y, w, h, 14);
  ctx.stroke();
  ctx.fillStyle = PALETTE.ink;
  ctx.font = TYPE.speaker;
  ctx.textAlign = 'left';
  ctx.textBaseline = 'top';
  ctx.fillText("Nara's journal", x + 20, y + 14);
  ctx.strokeStyle = PALETTE.brass;
  ctx.lineWidth = 2;
  ctx.beginPath();
  ctx.moveTo(x + 20, y + 46);
  ctx.lineTo(x + w - 20, y + 46);
  ctx.stroke();
  ctx.font = TYPE.small;
  lines.forEach((line, index) => {
    wrapJournalLine(ctx, line, x + 20, y + 56 + index * 48, w - 40);
  });
}

function wrapJournalLine(ctx, text, x, y, maxWidth) {
  const words = text.split(' ');
  let line = '';
  let row = 0;
  for (const word of words) {
    const trial = line === '' ? word : line + ' ' + word;
    if (ctx.measureText(trial).width > maxWidth && line !== '') {
      ctx.fillText(line, x, y + row * 22);
      line = word;
      row += 1;
      if (row > 1) return;
    } else {
      line = trial;
    }
  }
  if (line !== '') ctx.fillText(line, x, y + row * 22);
}

export function journalButtonRect() {
  return { x: 1136, y: 656, w: 128, h: 52 };
}
