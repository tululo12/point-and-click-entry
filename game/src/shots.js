// shots.js — staged moments that show the real game at its clearest.
// One job: drive the true state into each screenshot scene by actions,
// then hold still so the capture is the game itself, never a mockup —
// Miro's shot even peeks at the journal the way a player would.

import { hotspotById } from './scenes.js';
import { chooseWaitForTide, giveItem, returnCompassToMiro } from './puzzles.js';
import { sayLine } from './dialogue.js';
import { recordHintInJournal, toggleJournal } from './journal.js';

export function shotNameFromLocation() {
  const params = new URLSearchParams(window.location.search);
  return params.get('shot') || '';
}

function freezeForShot(state, time) {
  state.time = time;
  state.paused = true;
  state.mouse.inside = true;
}

function hoverSpot(state, id, mouseX, mouseY) {
  state.hover = hotspotById(state.scene, id);
  state.mouse.x = mouseX;
  state.mouse.y = mouseY;
}

export function stageCoverShot(state) {
  state.scene = 'dock';
  state.verb = 'Use';
  state.flags.metWren = true;
  state.flags.wrenPumpHint = true;
  state.flags.hookTaken = true;
  state.flags.matchesTaken = true;
  state.flags.compassFound = true;
  state.flags.metMiro = true;
  state.flags.compassReturned = true;
  state.flags.miroGrateful = true;
  state.flags.bellKnown = true;
  state.flags.tokenTaken = true;
  state.flags.pumpPrimed = true;
  state.flags.oilFilled = true;
  state.flags.shearsTaken = true;
  state.flags.clothTaken = true;
  state.flags.wickTrimmed = true;
  state.flags.lensClean = true;
  state.flags.reservoirFull = true;
  state.flags.lampLit = true;
  state.flags.chartRead = true;
  state.flags.bearingsDone = [40, 95];
  state.flags.lensBearing = 95;
  state.puzzlesSolved = 8;
  giveItem(state, 'hook');
  giveItem(state, 'oilcan');
  giveItem(state, 'matches');
  state.hero.x = 470;
  state.hero.y = 505;
  state.hero.tx = 560;
  state.hero.ty = 505;
  state.hero.walking = true;
  state.hero.face = 1;
  state.hero.step = 2.2;
  hoverSpot(state, 'bell', 600, 330);
  sayLine(state, 'Miro', 'She\'s lit, Nara — two bearings home. One more sweep!');
  freezeForShot(state, 12.5);
}

export function stageLampRoomShot(state) {
  state.scene = 'lamproom';
  state.verb = 'Use';
  state.flags.metWren = true;
  state.flags.hookTaken = true;
  state.flags.matchesTaken = true;
  state.flags.compassFound = true;
  state.flags.metMiro = true;
  state.flags.compassReturned = true;
  state.flags.miroGrateful = true;
  state.flags.bellKnown = true;
  state.flags.tokenTaken = true;
  state.flags.oilFilled = false;
  state.flags.shearsTaken = true;
  state.flags.clothTaken = true;
  state.flags.wickTrimmed = true;
  state.flags.lensClean = true;
  state.flags.reservoirFull = true;
  state.flags.lampLit = true;
  state.flags.flareCount = 1;
  state.flags.flareRecovered = true;
  state.flags.chartRead = true;
  state.flags.bearingsDone = [40];
  state.flags.lensBearing = 40;
  state.puzzlesSolved = 8;
  giveItem(state, 'oilcan');
  giveItem(state, 'shears');
  giveItem(state, 'cloth');
  giveItem(state, 'matches');
  state.selected = 'oilcan';
  state.hero.x = 745;
  state.hero.y = 505;
  state.hero.walking = false;
  state.hero.face = 1;
  hoverSpot(state, 'lens', 340, 260);
  recordHintInJournal(state, 'Miro', 'Trim the wick first, or she\'ll flare.');
  recordHintInJournal(state, 'Miro', 'Two short, one long — the harbor\'s thirsty signal.');
  recordHintInJournal(state, 'Tide chart', 'Fleet bearings in order: 40, 95, 150.');
  state.journalOpen = true;
  sayLine(state, 'Nara', 'Flare-out recovered — bearing 40 is lit. The chart order: 95 next, then 150.', [
    { label: 'Aim 40°', action: 'aim40' },
    { label: 'Aim 95°', action: 'aim95' },
    { label: 'Aim 150°', action: 'aim150' },
    { label: 'Aim 180°', action: 'aim180' },
  ]);
  state.message = '';
  freezeForShot(state, 9.25);
}

export function stageMiroShot(state) {
  state.scene = 'dock';
  state.verb = 'Talk to';
  state.flags.metWren = true;
  state.flags.hookTaken = true;
  state.flags.matchesTaken = true;
  state.flags.compassFound = true;
  state.flags.metMiro = true;
  giveItem(state, 'hook');
  giveItem(state, 'matches');
  giveItem(state, 'compass');
  returnCompassToMiro(state);
  recordHintInJournal(state, 'Miro', 'Trim the wick first, or she\'ll flare.');
  recordHintInJournal(state, 'Miro', 'Two short, one long — the harbor\'s thirsty signal.');
  state.hero.x = 452;
  state.hero.y = 500;
  state.hero.walking = false;
  state.hero.face = -1;
  hoverSpot(state, 'wren', 335, 305);
  sayLine(state, 'Wren', 'Miro trusts you with his compass home. I\'ve primed the pump — token first, then she sings.', [
    { label: 'About the gate?', action: 'wrengate' },
    { label: 'About the pump?', action: 'wrenpump' },
    { label: 'Just passing.', action: 'wrenpass' },
  ]);
  toggleJournal(state);
  freezeForShot(state, 7.75);
}

export function stageEndingShot(state) {
  state.scene = 'endingWin';
  state.verb = 'Use';
  state.flags.metWren = true;
  state.flags.wrenPumpHint = true;
  state.flags.compassReturned = true;
  state.flags.miroGrateful = true;
  state.ending = 'win';
  state.flags.lampLit = true;
  state.flags.flareCount = 1;
  state.flags.flareRecovered = true;
  state.flags.bearingsDone = [40, 95, 150];
  state.puzzlesSolved = 9;
  state.clicks = 42;
  giveItem(state, 'hook');
  giveItem(state, 'oilcan');
  giveItem(state, 'matches');
  state.hero.x = 448;
  state.hero.y = 508;
  state.hero.walking = false;
  state.hero.face = 1;
  state.dialogue = null;
  state.message = 'Miro: "Home, keeper. Home."';
  state.messageUntil = 99;
  state.hover = null;
  state.mouse.x = 640;
  state.mouse.y = 300;
  freezeForShot(state, 15.5);
  state.mouse.inside = false;
}

export function stageDarkEndingShot(state) {
  state.verb = 'Use';
  state.flags.metWren = true;
  state.flags.hookTaken = true;
  state.flags.matchesTaken = true;
  state.flags.compassFound = true;
  state.flags.metMiro = true;
  state.flags.compassReturned = true;
  state.flags.miroGrateful = true;
  state.flags.chartRead = true;
  state.puzzlesSolved = 4;
  state.clicks = 31;
  giveItem(state, 'hook');
  giveItem(state, 'oilcan');
  recordHintInJournal(state, 'Miro', 'Trim the wick first, or she\'ll flare.');
  recordHintInJournal(state, 'Miro', 'Two short, one long — the harbor\'s thirsty signal.');
  state.journalMini = true;
  const narration = chooseWaitForTide(state);
  state.hero.x = 448;
  state.hero.y = 508;
  state.hero.walking = false;
  state.hero.face = 1;
  state.dialogue = null;
  state.message = narration;
  state.messageUntil = 99;
  state.hover = null;
  state.mouse.x = 640;
  state.mouse.y = 300;
  freezeForShot(state, 11.5);
  state.mouse.inside = false;
}

export function stageShotByName(state, name) {
  if (name === 'cover') stageCoverShot(state);
  else if (name === 'lamproom') stageLampRoomShot(state);
  else if (name === 'miro') stageMiroShot(state);
  else if (name === 'ending') stageEndingShot(state);
  else if (name === 'endingdark') stageDarkEndingShot(state);
  else return false;
  return true;
}
