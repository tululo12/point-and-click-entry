// main.js — the boot, the loop and every click in Tidehollow.
// One job: wire canvas, mouse, keyboard and scenes together so a click
// walks Nara there and the story answers the moment she arrives.

import { PALETTE, STAGE, TYPE, VERB_BAR_TOP, roundRectPath } from './config.js';
import { seedFromLocation } from './random.js';
import { hotspotById, objectiveForState } from './scenes.js';
import {
  aimLensToBearing,
  chooseRudeDialogue,
  chooseWaitForTide,
  cleanLensWithCloth,
  createGameState,
  cycleVerb,
  fillOilCanAtPump,
  fillReservoirFromCan,
  giveItem,
  hasItem,
  lightLampWithMatches,
  npcRemembersReturnedCompass,
  removeItem,
  returnCompassToMiro,
  ringBellLong,
  ringBellShort,
  setVerb,
  trimWickWithShears,
} from './puzzles.js';
import { paintScene } from './paint.js';
import { drawMiro, drawNara, drawWalkDestination, drawWren, updateHeroWalk, walkHeroTo } from './actors.js';
import { drawHoverChip, drawHotspotHighlights, drawVerbBar, drawVerbCursor, hotspotAtPoint, sentenceLineFor, verbButtonRects } from './hotspots.js';
import { drawInventoryStrip, inventorySlotRects, selectInventoryItem } from './inventory.js';
import { closeDialogue, dialogueChoiceRects, drawDialogueBox, sayLine } from './dialogue.js';
import { closeJournal, drawJournalMiniPanel, drawJournalPanel, journalButtonRect, recordHintInJournal, toggleJournal } from './journal.js';
import { playBellLong, playBellShort, playClickSound, playFlareSound, playFleetAnswer, playLampLitChord, playSplashSound, wakeAudio } from './audio.js';
import { shotNameFromLocation, stageShotByName } from './shots.js';

const canvas = document.getElementById('game');
const ctx = canvas.getContext('2d');
const state = createGameState(seedFromLocation());
let lastFrame = 0;

function setMessage(text) {
  state.message = text;
  state.messageUntil = state.time + 6;
}

function narrate(text) {
  closeDialogue(state);
  setMessage(text);
}

function talkToMiro() {
  const f = state.flags;
  if (hasItem(state, 'compass') && !f.compassReturned) {
    const thanks = returnCompassToMiro(state);
    recordHintInJournal(state, 'Miro', 'Trim the wick first, or she\'ll flare.');
    recordHintInJournal(state, 'Miro', 'Two short, one long — the harbor\'s thirsty signal.');
    sayLine(state, 'Miro', thanks, [
      { label: 'Thank you, Miro.', action: 'thanks' },
      { label: 'How do I fill it?', action: 'fillhelp' },
      { label: 'No time to chat.', action: 'brusque' },
    ]);
    return;
  }
  if (npcRemembersReturnedCompass(state)) {
    sayLine(state, 'Miro', f.oilSpent
      ? 'The oil is spent, keeper. The tide gate still offers its grey mercy.'
      : 'You fished my compass out of the tide-gap. I won\'t forget it. The pump wants two short, one long.', [
      { label: 'Thank you, Miro.', action: 'thanks' },
      { label: 'How do I fill it?', action: 'fillhelp' },
      { label: 'No time to chat.', action: 'brusque' },
    ]);
    return;
  }
  if (f.rudeToMiro) {
    sayLine(state, 'Miro', 'The long way round, keeper. My gangway stays up until that compass is home.');
    return;
  }
  f.metMiro = true;
  sayLine(state, 'Miro', 'No light, no fleet, Nara — and the tide won\'t wait. My compass slipped through the boards.', [
    { label: 'I\'ll fish it out, Miro.', action: 'kind' },
    { label: 'Move your boat, old man.', action: 'rude' },
  ]);
}

function talkToWren() {
  const f = state.flags;
  if (f.lampLit) {
    sayLine(state, 'Wren', 'There she burns! I\'ll flag the fleet in myself, keeper.');
    return;
  }
  if (f.tokenTaken && !f.oilFilled) {
    sayLine(state, 'Wren', 'Miro\'s signal did its work — token in hand? The pump waits past my gate sign.', [
      { label: 'About the gate?', action: 'wrengate' },
      { label: 'About the pump?', action: 'wrenpump' },
      { label: 'Just passing.', action: 'wrenpass' },
    ]);
    return;
  }
  const opening = f.metWren
    ? 'Still dark up there, keeper. The gate wheel and the pump are yours to command.'
    : 'Wren, ferry keeper. Mind the tide-gate wheel — she bites the careless, and the pump wants a token.';
  f.metWren = true;
  sayLine(state, 'Wren', opening, [
    { label: 'About the gate?', action: 'wrengate' },
    { label: 'About the pump?', action: 'wrenpump' },
    { label: 'Just passing.', action: 'wrenpass' },
  ]);
}

function runDialogueChoice(action) {
  playClickSound();
  if (action === 'kind') {
    recordHintInJournal(state, 'Miro', 'My compass slipped through the cracked boards.');
    sayLine(state, 'Miro', 'Good heart. The supply crate holds a boat hook — mind the tide-gap.');
  } else if (action === 'rude') {
    sayLine(state, 'Miro', chooseRudeDialogue(state));
  } else if (action === 'thanks') {
    sayLine(state, 'Miro', 'Light her bright, keeper. The fleet is listening for you.');
  } else if (action === 'brusque') {
    sayLine(state, 'Miro', 'Sharp tongue, keeper — but you brought my compass home. Go on, light her.');
  } else if (action === 'fillhelp') {
    recordHintInJournal(state, 'Miro', 'Two short, one long — the harbor\'s thirsty signal.');
    sayLine(state, 'Miro', 'Ring the tide bell: two short, one long. The token opens the pump.');
  } else if (action === 'wrengate') {
    state.flags.wrenGateHint = true;
    recordHintInJournal(state, 'Wren', 'The gate wheel waits for slack tide — or a keeper with oil.');
    sayLine(state, 'Wren', 'Open her and wait, and the fleet anchors far away. A lit lamp is the kinder road.');
  } else if (action === 'wrenpump') {
    state.flags.wrenPumpHint = true;
    recordHintInJournal(state, 'Wren', 'Token first, then the pump handle sings.');
    sayLine(state, 'Wren', 'Ring Miro\'s thirsty signal for the token. Two short, one long — then my pump gives oil.');
  } else if (action === 'wrenpass') {
    sayLine(state, 'Wren', 'Then light her bright, keeper. I\'ll keep the gangway clear.');
  } else if (action === 'waittide') {
    narrate(chooseWaitForTide(state));
  } else if (action === 'keepworking') {
    sayLine(state, 'Nara', 'Not yet. The lamp still has a chance.');
  } else if (action.startsWith('aim')) {
    const bearing = Number.parseInt(action.slice(3), 10);
    const result = aimLensToBearing(state, bearing);
    if (result.won) playFleetAnswer();
    narrate(result.text);
  }
}

function useDockHotspot(id) {
  const f = state.flags;
  if (id === 'crate') {
    if (!f.hookTaken) {
      f.hookTaken = true;
      f.matchesTaken = true;
      giveItem(state, 'hook');
      giveItem(state, 'matches');
      state.puzzlesSolved += 1;
      narrate('Inside: a boat hook and a dry tin of matches.');
    } else narrate('The crate is empty now, smelling of rope and tar.');
  } else if (id === 'boards') {
    if (f.compassFound) narrate('Only dark water moves under the boards now.');
    else if (!hasItem(state, 'hook')) narrate('Something brass glints below — too deep for fingers. You need a hook.');
    else {
      f.compassFound = true;
      giveItem(state, 'compass');
      state.puzzlesSolved += 1;
      playSplashSound();
      narrate('The hook catches! You fish out Miro\'s brass compass.');
    }
  } else if (id === 'bell') {
    playBellShort();
    const result = ringBellShort(state);
    narrate(f.bellKnown || npcRemembersReturnedCompass(state) ? result.text : 'A short ring rolls over the harbor. Someone must know the signal.');
  } else if (id === 'bellrope') {
    playBellLong();
    const result = ringBellLong(state);
    narrate(f.bellKnown || npcRemembersReturnedCompass(state) ? result.text : 'A long ring rolls over the harbor. Someone must know the signal.');
  } else if (id === 'miro') {
    talkToMiro();
  } else if (id === 'wren') {
    talkToWren();
  } else if (id === 'gatepump') {
    narrate(f.tokenTaken && !f.oilFilled
      ? 'Tide gate and oil pump, past the storehouse path. Your tide token opens the pump.'
      : 'The sign points past the storehouse: the tide gate wheel and the oil pump wait there.');
  } else if (id === 'gangway') {
    if (f.rudeToMiro && !f.compassReturned) narrate('Miro keeps the gangway raised. The storehouse path is open.');
    else {
      state.scene = 'ferry';
      walkHeroTo(state, 180, 530);
      narrate('You cross to the ferry and the tide gate.');
    }
  } else if (id === 'storepath') {
    state.scene = 'ferry';
    walkHeroTo(state, 180, 530);
    narrate('The long way round: past the storehouse to the tide gate.');
  } else if (id === 'lighthousedoor') {
    state.scene = 'lamproom';
    walkHeroTo(state, 1080, 530);
    narrate('The lighthouse door sighs open. The lamp room waits above.');
  }
}

function useLampRoomHotspot(id) {
  const f = state.flags;
  if (id === 'drawer') {
    if (!f.shearsTaken) {
      f.shearsTaken = true;
      f.clothTaken = true;
      giveItem(state, 'shears');
      giveItem(state, 'cloth');
      state.puzzlesSolved += 1;
      narrate('The drawer holds wick shears and a soft lens cloth.');
    } else narrate('The drawer is empty. The tools are in your hands.');
  } else if (id === 'window') {
    narrate('Far out, the festival fleet waits in the dusk, flags furled.');
  } else if (id === 'lampchart') {
    f.chartRead = true;
    recordHintInJournal(state, 'Tide chart', 'Fleet bearings in order: 40, 95, 150.');
    narrate('The pinned chart reads: fleet bearings 40°, 95°, 150° — in that order.');
  } else if (id === 'wick') {
    narrate(trimWickWithShears(state));
  } else if (id === 'reservoir') {
    narrate(fillReservoirFromCan(state));
  } else if (id === 'lens') {
    if (!f.lampLit) narrate(cleanLensWithCloth(state));
    else {
      sayLine(state, 'Nara', f.chartRead ? 'The chart order: 40, then 95, then 150. Aim the lens.' : 'The lens can turn. The tide chart knows the bearings.', [
        { label: 'Aim 40°', action: 'aim40' },
        { label: 'Aim 95°', action: 'aim95' },
        { label: 'Aim 150°', action: 'aim150' },
        { label: 'Aim 180°', action: 'aim180' },
      ]);
    }
  } else if (id === 'lamp') {
    const result = lightLampWithMatches(state);
    if (result.flare) playFlareSound();
    if (result.ok && f.lampLit) playLampLitChord();
    narrate(result.text);
  } else if (id === 'stairs') {
    state.scene = 'dock';
    walkHeroTo(state, 1000, 520);
    narrate('Down the iron stairs to the dock.');
  }
}

function useFerryHotspot(id) {
  const f = state.flags;
  if (id === 'chart') {
    f.chartRead = true;
    recordHintInJournal(state, 'Tide chart', 'Fleet bearings in order: 40, 95, 150.');
    narrate('The tide chart reads: fleet bearings 40°, 95°, 150° — in that order.');
  } else if (id === 'pump') {
    narrate(fillOilCanAtPump(state));
  } else if (id === 'gate') {
    sayLine(state, 'Nara', 'Open the gate and wait for the tide? The fleet would anchor far away.', [
      { label: 'Wait for the tide', action: 'waittide' },
      { label: 'Keep working', action: 'keepworking' },
    ]);
  } else if (id === 'barrels') {
    narrate('Festival barrels, painted and waiting for a homecoming.');
  } else if (id === 'backdock') {
    state.scene = 'dock';
    walkHeroTo(state, 330, 505);
    narrate('Back across the gangway to the dock.');
  }
}

function useHotspot(spot) {
  if (state.scene === 'dock') useDockHotspot(spot.id);
  else if (state.scene === 'lamproom') useLampRoomHotspot(spot.id);
  else if (state.scene === 'ferry') useFerryHotspot(spot.id);
}

const LOOK_TEXT = {
  crate: 'A supply crate, stencilled for the festival. Something useful rattles inside.',
  boards: 'Cracked boards over dark water. Brass glints below — too deep for fingers.',
  bell: 'The tide bell. Its board shows the thirsty signal: two short, one long.',
  bellrope: 'The long bell rope, worn smooth by harbor keepers.',
  miro: 'Miro, ferry master, watching the dark lighthouse and the waiting fleet.',
  wren: 'Wren, ferry keeper, signal flag in hand and eyes on the tide gate.',
  gangway: 'The ferry gangway. Miro raises it when he is cross.',
  gatepump: 'A painted sign: TIDE GATE and OIL PUMP, past the storehouse path.',
  storepath: 'The storehouse path — the long way round to the gate and pump.',
  lighthousedoor: 'The lighthouse door, ringed with a faint halo of lamplight.',
  drawer: 'The lamp drawer. Wick shears and a lens cloth live here.',
  window: 'Through the sea window, the festival fleet waits in the dusk.',
  wick: 'The wick mechanism. A ragged wick flares; a trimmed one burns clean.',
  reservoir: 'The oil reservoir. Dry reservoirs make dark lighthouses.',
  lens: 'The great Fresnel lens. It can turn to aim its beam at bearings.',
  lampchart: 'A pinned tide chart: fleet bearings 40, 95, 150 — in that order.',
  lamp: 'The storm lamp, ready for a match once oil and wick agree.',
  stairs: 'Iron stairs down to the dock.',
  chart: 'The tide chart nailed by the ferry: bearings 40, 95, 150.',
  pump: 'The storehouse pump. It wants a tide token before it gives oil.',
  gate: 'The tide gate wheel. Opening it means waiting — and a far anchorage.',
  barrels: 'Festival barrels, painted and waiting for a homecoming.',
  backdock: 'The gangway back to the dock.',
};

const TALKABLE = new Set(['miro', 'wren']);
const PICKUPABLE = new Set(['crate', 'boards', 'drawer']);
const OPENABLE = new Set(['crate', 'drawer', 'lighthousedoor', 'gate', 'reservoir', 'gangway', 'storepath', 'stairs', 'backdock']);

function lookAtHotspot(spot) {
  playClickSound();
  narrate(LOOK_TEXT[spot.id] || ('You look at the ' + spot.name + '.'));
}

function applyVerbToHotspot(spot, verb) {
  if (verb === 'Look at') {
    lookAtHotspot(spot);
    return;
  }
  if (verb === 'Talk to' && !TALKABLE.has(spot.id)) {
    narrate('The ' + spot.name + ' has nothing to say.');
    return;
  }
  if (verb === 'Pick up' && !PICKUPABLE.has(spot.id)) {
    narrate('You cannot pick up the ' + spot.name + '.');
    return;
  }
  if (verb === 'Open' && !OPENABLE.has(spot.id)) {
    narrate('The ' + spot.name + ' does not open.');
    return;
  }
  useHotspot(spot);
}

function pointInRect(x, y, rect) {
  return x >= rect.x && x <= rect.x + rect.w && y >= rect.y && y <= rect.y + rect.h;
}

function restartGame() {
  const fresh = createGameState(state.seed);
  Object.assign(state, fresh);
  setMessage('Dusk again. The lamp is dark, and the fleet is waiting.');
}

export function handleGameClick(x, y) {
  wakeAudio();
  state.clicks += 1;
  for (const rect of verbButtonRects()) {
    if (pointInRect(x, y, rect)) {
      setVerb(state, rect.verb);
      playClickSound();
      return;
    }
  }
  if (state.ending) {
    restartGame();
    return;
  }
  for (const rect of dialogueChoiceRects(state)) {
    if (pointInRect(x, y, rect)) {
      runDialogueChoice(rect.choice.action);
      return;
    }
  }
  if (state.dialogue && y >= VERB_BAR_TOP && y < 656) {
    closeDialogue(state);
    return;
  }
  const journalButton = journalButtonRect();
  if (pointInRect(x, y, journalButton)) {
    toggleJournal(state);
    playClickSound();
    return;
  }
  for (const slot of inventorySlotRects(state)) {
    if (pointInRect(x, y, slot)) {
      selectInventoryItem(state, slot.item);
      playClickSound();
      setMessage(state.selected ? 'In hand: ' + slot.item + '. Click where to use it.' : 'Hands empty.');
      return;
    }
  }
  if (y >= VERB_BAR_TOP) return;
  const spot = hotspotAtPoint(state, x, y);
  if (spot) {
    if (state.verb === 'Look at') {
      lookAtHotspot(spot);
      return;
    }
    state.pending = spot.id;
    state.pendingVerb = state.verb;
    walkHeroTo(state, spot.walkTo.x, spot.walkTo.y);
    playClickSound();
    return;
  }
  state.pending = null;
  walkHeroTo(state, x, y);
}

function canvasPoint(event) {
  const rect = canvas.getBoundingClientRect();
  return {
    x: (event.clientX - rect.left) * STAGE.width / rect.width,
    y: (event.clientY - rect.top) * STAGE.height / rect.height,
  };
}

function drawObjectiveBar() {
  ctx.save();
  ctx.fillStyle = 'rgba(255,246,223,0.94)';
  roundRectPath(ctx, 16, 12, 820, 44, 10);
  ctx.fill();
  ctx.strokeStyle = PALETTE.woodDark;
  ctx.lineWidth = 2;
  ctx.stroke();
  ctx.fillStyle = PALETTE.ink;
  ctx.font = TYPE.objective;
  ctx.textAlign = 'left';
  ctx.textBaseline = 'middle';
  ctx.fillText(objectiveForState(state), 32, 35);
  ctx.fillStyle = PALETTE.ink;
  ctx.font = TYPE.label;
  ctx.textAlign = 'right';
  ctx.fillText('THE TIDELINE LANTERN', 1264, 35);
  ctx.restore();
}

function drawEndingBanner() {
  if (!state.ending) return;
  const won = state.ending === 'win';
  ctx.save();
  if (won) {
    ctx.shadowColor = 'rgba(217,164,65,0.55)';
    ctx.shadowBlur = 22;
    ctx.shadowOffsetY = 5;
    const bannerFace = ctx.createLinearGradient(110, 76, 110, 214);
    bannerFace.addColorStop(0, '#fffdf0');
    bannerFace.addColorStop(0.55, PALETTE.bannerFace);
    bannerFace.addColorStop(1, '#ffedb8');
    ctx.fillStyle = bannerFace;
    roundRectPath(ctx, 110, 76, 620, 138, 20);
    ctx.fill();
    ctx.shadowBlur = 0;
    ctx.shadowOffsetY = 0;
    ctx.strokeStyle = PALETTE.bannerGold;
    ctx.lineWidth = 6;
    ctx.stroke();
    ctx.strokeStyle = 'rgba(255,255,255,0.9)';
    ctx.lineWidth = 2;
    roundRectPath(ctx, 118, 84, 604, 122, 16);
    ctx.stroke();
    ctx.fillStyle = PALETTE.bannerInk;
  } else {
    const stormFace = ctx.createLinearGradient(90, 76, 90, 214);
    stormFace.addColorStop(0, '#f7fbfa');
    stormFace.addColorStop(0.55, PALETTE.stormBannerFace);
    stormFace.addColorStop(1, '#dfe9e6');
    ctx.fillStyle = stormFace;
    roundRectPath(ctx, 90, 76, 550, 138, 20);
    ctx.fill();
    ctx.strokeStyle = '#7d8f96';
    ctx.lineWidth = 5;
    ctx.stroke();
    ctx.strokeStyle = 'rgba(255,255,255,0.9)';
    ctx.lineWidth = 2;
    roundRectPath(ctx, 98, 84, 534, 122, 16);
    ctx.stroke();
    ctx.fillStyle = PALETTE.stormBannerInk;
  }
  ctx.textAlign = 'center';
  ctx.textBaseline = 'middle';
  const bannerTitle = won ? 'THE FLEET IS HOME' : 'THE LIGHT STAYS DARK';
  const bannerMaxWidth = won ? 572 : 492;
  const bannerCenterX = won ? 420 : 365;
  let bannerSize = 57;
  ctx.font = '700 ' + bannerSize + 'px Georgia, "Times New Roman", serif';
  while (ctx.measureText(bannerTitle).width > bannerMaxWidth && bannerSize > 40) {
    bannerSize -= 2;
    ctx.font = '700 ' + bannerSize + 'px Georgia, "Times New Roman", serif';
  }
  ctx.fillText(bannerTitle, bannerCenterX, won ? 122 : 120);
  ctx.fillStyle = won ? PALETTE.bannerInk : PALETTE.stormBannerInk;
  ctx.font = '700 28px Georgia, serif';
  ctx.fillText(won
    ? 'Bearings lit 3/3 · Puzzles solved ' + state.puzzlesSolved + ' · Clicks ' + state.clicks
    : 'The fleet anchors far away.', bannerCenterX, won ? 162 : 160);
  ctx.fillStyle = won ? '#5a6b74' : '#5a6b74';
  ctx.font = '600 22px Verdana, sans-serif';
  ctx.fillText(won ? 'Click anywhere to play again.' : 'Every keeper deserves a second dusk.', bannerCenterX, 192);
  ctx.restore();
}

function renderGame() {
  paintScene(ctx, state);
  if (state.scene === 'dock' || state.ending) {
    drawMiro(ctx, state.ending ? 580 : 195, state.ending ? 508 : 452, state, npcRemembersReturnedCompass(state), state.ending ? 1.32 : 1);
    drawWren(ctx, state.ending ? 720 : 382, state.ending ? 508 : 468, state, state.ending ? 1.24 : 0.98);
  }
  drawWalkDestination(ctx, state);
  drawNara(ctx, state);
  if (!state.ending) drawHotspotHighlights(ctx, state);
  drawObjectiveBar();
  drawEndingBanner();
  drawDialogueBox(ctx, state, sentenceLineFor(state));
  drawVerbBar(ctx, state);
  drawInventoryStrip(ctx, state);
  drawJournalMiniPanel(ctx, state);
  drawJournalPanel(ctx, state);
  drawHoverChip(ctx, state);
  drawVerbCursor(ctx, state);
}

function updateGame(dt) {
  if (state.paused) return;
  state.time += dt;
  const arrived = updateHeroWalk(state, dt);
  if (arrived && state.pending) {
    const id = state.pending;
    const verb = state.pendingVerb;
    state.pending = null;
    applyVerbToHotspot(hotspotById(state.scene, id) || { id, name: id }, verb);
  }
  if (state.message && state.time > state.messageUntil && !state.dialogue) {
    state.message = '';
  }
}

function gameLoop(timestamp) {
  const dt = Math.min(0.05, lastFrame ? (timestamp - lastFrame) / 1000 : 0.016);
  lastFrame = timestamp;
  updateGame(dt);
  renderGame();
  window.requestAnimationFrame(gameLoop);
}

canvas.addEventListener('mousemove', (event) => {
  const point = canvasPoint(event);
  state.mouse.x = point.x;
  state.mouse.y = point.y;
  state.mouse.inside = true;
  state.hover = point.y < VERB_BAR_TOP ? hotspotAtPoint(state, point.x, point.y) : null;
});

canvas.addEventListener('mouseleave', () => {
  state.mouse.inside = false;
  state.hover = null;
});

canvas.addEventListener('click', (event) => {
  const point = canvasPoint(event);
  handleGameClick(point.x, point.y);
});

window.addEventListener('keydown', (event) => {
  if (event.key === 'j' || event.key === 'J') toggleJournal(state);
  else if (event.key === 'v' || event.key === 'V') cycleVerb(state);
  else if (event.key === 'Escape') {
    closeDialogue(state);
    closeJournal(state);
    state.selected = null;
  } else if (event.key >= '1' && event.key <= '4') {
    const rects = dialogueChoiceRects(state);
    const index = Number.parseInt(event.key, 10) - 1;
    if (rects[index]) runDialogueChoice(rects[index].choice.action);
  }
});

window.__game = {
  state,
  clickAt: handleGameClick,
  hoverAt(x, y) {
    state.mouse.x = x;
    state.mouse.y = y;
    state.mouse.inside = true;
    state.hover = hotspotAtPoint(state, x, y);
  },
  snapshot() {
    return {
      scene: state.scene,
      ending: state.ending,
      verb: state.verb,
      inventory: [...state.inventory],
      selected: state.selected,
      dialogue: state.dialogue ? state.dialogue.speaker + ': ' + state.dialogue.text : '',
      choices: state.dialogue ? state.dialogue.choices.map((choice) => choice.label) : [],
      flags: { ...state.flags, bellPattern: [...state.flags.bellPattern], bearingsDone: [...state.flags.bearingsDone] },
      hero: { x: Math.round(state.hero.x), y: Math.round(state.hero.y), walking: state.hero.walking },
      message: state.message,
      journal: [...state.journal],
      journalOpen: state.journalOpen,
      journalMini: state.journalMini,
      clicks: state.clicks,
      puzzlesSolved: state.puzzlesSolved,
    };
  },
};

const shotName = shotNameFromLocation();
if (shotName) {
  document.getElementById('game-title').style.display = 'none';
  document.getElementById('game-help').style.display = 'none';
  canvas.style.border = 'none';
  canvas.style.borderRadius = '0';
  document.body.style.justifyContent = 'flex-start';
  document.body.style.gap = '0';
}
if (shotName && stageShotByName(state, shotName)) {
  renderGame();
  window.__shotReady = true;
} else {
  setMessage('Dusk at Tidehollow. The lighthouse is dark — and the fleet is coming home.');
  window.__shotReady = true;
}
window.requestAnimationFrame(gameLoop);
