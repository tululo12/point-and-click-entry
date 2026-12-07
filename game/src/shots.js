// shots.js — staged moments that show the real game at its clearest.
// One job: drive the true state into each screenshot scene by actions,
// then hold still so the capture is the game itself, never a mockup.

import { hotspotById } from './scenes.js';
import { chooseWaitForTide, giveItem, returnCompassToMiro } from './puzzles.js';
import { sayLine } from './dialogue.js';
import { recordHintInJournal } from './journal.js';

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
  state.flags.hookTaken = true;
  state.flags.matchesTaken = true;
  state.flags.compassFound = true;
  state.flags.metMiro = true;
  giveItem(state, 'hook');
  giveItem(state, 'compass');
  state.hero.x = 470;
  state.hero.y = 522;
  state.hero.tx = 560;
  state.hero.ty = 520;
  state.hero.walking = true;
  state.hero.face = 1;
  state.hero.step = 2.2;
  hoverSpot(state, 'bell', 600, 330);
  sayLine(state, 'Miro', 'No light, no fleet, Nara — and the tide won\'t wait.');
  freezeForShot(state, 12.5);
}

export function stageLampRoomShot(state) {
  state.scene = 'lamproom';
  state.flags.hookTaken = true;
  state.flags.matchesTaken = true;
  state.flags.compassFound = true;
  state.flags.metMiro = true;
  state.flags.compassReturned = true;
  state.flags.miroGrateful = true;
  state.flags.bellKnown = true;
  state.flags.oilFilled = true;
  state.flags.shearsTaken = true;
  state.flags.clothTaken = true;
  state.flags.wickTrimmed = true;
  giveItem(state, 'oilcan');
  giveItem(state, 'shears');
  giveItem(state, 'cloth');
  giveItem(state, 'matches');
  state.selected = 'oilcan';
  state.hero.x = 745;
  state.hero.y = 522;
  state.hero.walking = false;
  state.hero.face = 1;
  hoverSpot(state, 'reservoir', 765, 348);
  recordHintInJournal(state, 'Miro', 'Trim the wick first, or she\'ll flare.');
  recordHintInJournal(state, 'Miro', 'Two short, one long — the harbor\'s thirsty signal.');
  state.journalOpen = true;
  state.dialogue = null;
  state.message = 'The wick is trimmed. Now fill the reservoir.';
  freezeForShot(state, 9.25);
}

export function stageMiroShot(state) {
  state.scene = 'dock';
  state.flags.hookTaken = true;
  state.flags.matchesTaken = true;
  state.flags.compassFound = true;
  state.flags.metMiro = true;
  giveItem(state, 'hook');
  giveItem(state, 'compass');
  const thanks = returnCompassToMiro(state);
  recordHintInJournal(state, 'Miro', 'Trim the wick first, or she\'ll flare.');
  recordHintInJournal(state, 'Miro', 'Two short, one long — the harbor\'s thirsty signal.');
  state.hero.x = 300;
  state.hero.y = 512;
  state.hero.walking = false;
  state.hero.face = -1;
  hoverSpot(state, 'miro', 250, 300);
  sayLine(state, 'Miro', thanks, [
    { label: 'Thank you, Miro.', action: 'thanks' },
    { label: 'How do I fill it?', action: 'fillhelp' },
  ]);
  freezeForShot(state, 7.75);
}

export function stageEndingShot(state) {
  state.scene = 'endingWin';
  state.ending = 'win';
  state.flags.lampLit = true;
  state.flags.bearingsDone = [40, 95, 150];
  state.puzzlesSolved = 9;
  state.clicks = 42;
  giveItem(state, 'hook');
  giveItem(state, 'oilcan');
  state.hero.x = 430;
  state.hero.y = 530;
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
  const narration = chooseWaitForTide(state);
  state.hero.x = 430;
  state.hero.y = 530;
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
