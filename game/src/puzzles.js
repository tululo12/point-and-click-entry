// puzzles.js — the story chain that turns a dark lamp into a homecoming.
// One job: hold game state and every rule that changes it, so the tale
// is solved from its own reasons rather than by trying everything —
// down to how brightly each homecoming ship answers the lit bearings.

import { FLEET_BEARINGS } from './scenes.js';

export function createGameState(seed) {
  return {
    seed,
    scene: 'dock',
    time: 0,
    paused: false,
    clicks: 0,
    puzzlesSolved: 0,
    hero: { x: 470, y: 505, tx: 470, ty: 505, walking: false, face: 1, step: 0 },
    pending: null,
    pendingVerb: 'Use',
    verb: 'Use',
    inventory: [],
    selected: null,
    hover: null,
    mouse: { x: 640, y: 360, inside: false },
    dialogue: null,
    journal: [],
    journalOpen: false,
    journalMini: false,
    message: '',
    messageUntil: 0,
    ending: null,
    flags: {
      hookTaken: false,
      matchesTaken: false,
      compassFound: false,
      compassReturned: false,
      miroGrateful: false,
      rudeToMiro: false,
      metMiro: false,
      metWren: false,
      wrenGateHint: false,
      wrenPumpHint: false,
      pumpPrimed: false,
      bellPattern: [],
      bellKnown: false,
      tokenTaken: false,
      oilFilled: false,
      oilSpent: false,
      shearsTaken: false,
      clothTaken: false,
      wickTrimmed: false,
      lensClean: false,
      lensSooty: false,
      reservoirFull: false,
      lampLit: false,
      flareCount: 0,
      flareRecovered: false,
      chartRead: false,
      bearingsDone: [],
      lensBearing: 0,
    },
  };
}

export const VERB_ORDER = ['Look at', 'Pick up', 'Use', 'Talk to', 'Open'];

export function setVerb(state, verb) {
  if (VERB_ORDER.includes(verb)) state.verb = verb;
  return state.verb;
}

export function cycleVerb(state) {
  const index = VERB_ORDER.indexOf(state.verb);
  state.verb = VERB_ORDER[(index + 1) % VERB_ORDER.length];
  return state.verb;
}

export function fleetLampSequence(state) {
  const lit = state.flags.bearingsDone.length;
  return [0.45, 0.6, 0.75, 0.9, 1.05, 1.2].map((base, index) => {
    const answered = index < lit * 2;
    return answered ? base + 0.75 : base;
  });
}

export function pumpPrimedReady(state) {
  return state.flags.pumpPrimed && !state.flags.oilFilled && !state.flags.lampLit;
}

export function lampRecoveryStatus(state) {
  if (state.flags.lensSooty) return 'sooty';
  if (state.flags.flareRecovered && state.flags.lampLit) return 'relit';
  if (state.flags.flareCount > 0 && !state.flags.lampLit) return 'recovering';
  return 'steady';
}

export function giveItem(state, item) {
  if (!state.inventory.includes(item)) state.inventory.push(item);
}

export function hasItem(state, item) {
  return state.inventory.includes(item);
}

export function removeItem(state, item) {
  state.inventory = state.inventory.filter((held) => held !== item);
  if (state.selected === item) state.selected = null;
}

export function npcRemembersReturnedCompass(state) {
  return state.flags.compassReturned && state.flags.miroGrateful;
}

export function returnCompassToMiro(state) {
  state.flags.compassReturned = true;
  state.flags.miroGrateful = true;
  state.flags.bellKnown = true;
  state.flags.pumpPrimed = true;
  removeItem(state, 'compass');
  giveItem(state, 'oilcan');
  state.puzzlesSolved += 1;
  return 'You fished my compass out of the tide-gap. Take the oil can — and trim the wick first, or she\'ll flare.';
}

export function chooseRudeDialogue(state) {
  state.flags.rudeToMiro = true;
  state.flags.metMiro = true;
  return 'Then walk the long way round, keeper. My gangway stays up.';
}

export function ringBellShort(state) {
  state.flags.bellPattern.push('short');
  return checkBellPattern(state);
}

export function ringBellLong(state) {
  state.flags.bellPattern.push('long');
  return checkBellPattern(state);
}

export function checkBellPattern(state) {
  const wanted = ['short', 'short', 'long'];
  const heard = state.flags.bellPattern;
  for (let i = 0; i < heard.length; i += 1) {
    if (heard[i] !== wanted[i]) {
      state.flags.bellPattern = [];
      return { ok: false, text: 'The harbor keeper shakes his head. That is not the thirsty signal.' };
    }
  }
  if (heard.length === wanted.length) {
    state.flags.bellPattern = [];
    state.flags.tokenTaken = true;
    giveItem(state, 'token');
    state.puzzlesSolved += 1;
    return { ok: true, text: 'Two short, one long. A tide token slides from the bell box.' };
  }
  return { ok: false, text: 'The bell answers: ' + heard.join(', ') + '…' };
}

export function fillOilCanAtPump(state) {
  if (!hasItem(state, 'oilcan')) return 'You need an oil can before the pump can help.';
  if (state.flags.oilSpent) return 'The pump coughs dust. The harbor oil is spent.';
  if (!hasItem(state, 'token')) return 'The pump is locked. It wants a tide token.';
  removeItem(state, 'token');
  state.flags.oilFilled = true;
  state.puzzlesSolved += 1;
  return 'The token turns, the handle sings, and the oil can fills.';
}

export function trimWickWithShears(state) {
  if (!hasItem(state, 'shears')) return 'The wick is ragged. You need wick shears.';
  if (state.flags.wickTrimmed) return 'The wick is already trimmed to a clean edge.';
  state.flags.wickTrimmed = true;
  state.puzzlesSolved += 1;
  return 'Snip. The wick stands even, the way Miro taught you.';
}

export function cleanLensWithCloth(state) {
  if (!hasItem(state, 'cloth')) return 'The lens is filmed with salt. You need a lens cloth.';
  if (state.flags.lensClean && !state.flags.lensSooty) return 'The lens already shines like still water.';
  state.flags.lensClean = true;
  state.flags.lensSooty = false;
  state.puzzlesSolved += 1;
  return 'You polish until the harbor doubles itself in the glass.';
}

export function fillReservoirFromCan(state) {
  if (!hasItem(state, 'oilcan')) return 'The reservoir is dry. You need the oil can.';
  if (!state.flags.oilFilled) return 'The oil can is empty. Fill it at the pump.';
  if (state.flags.reservoirFull) return 'The reservoir is already full.';
  state.flags.reservoirFull = true;
  state.flags.oilFilled = false;
  state.puzzlesSolved += 1;
  return 'Oil glugs into the reservoir, dark and sweet-smelling.';
}

export function lightLampWithMatches(state) {
  if (state.flags.lampLit) return { ok: true, text: 'The lamp already burns steady and bright.' };
  if (!hasItem(state, 'matches')) return { ok: false, text: 'You need matches from the dry tin.' };
  if (!state.flags.reservoirFull) return { ok: false, text: 'No oil, no flame. Fill the reservoir first.' };
  if (!state.flags.lensClean || state.flags.lensSooty || !state.flags.wickTrimmed) {
    state.flags.flareCount += 1;
    state.flags.lensSooty = true;
    state.flags.lensClean = false;
    if (state.flags.flareCount >= 2) {
      state.flags.oilSpent = true;
      state.flags.reservoirFull = false;
    }
    return {
      ok: false,
      flare: true,
      text: state.flags.flareCount >= 2
        ? 'The lamp flares out again — and the last oil is gone.'
        : 'FLARE-OUT! Soot blooms over the lens. Clean it and trim the wick.',
    };
  }
  const recovered = state.flags.flareCount > 0;
  state.flags.lampLit = true;
  state.flags.flareRecovered = recovered;
  state.puzzlesSolved += 1;
  return {
    ok: true,
    recovered,
    text: recovered
      ? 'Relit! The cleaned lens throws gold again — flare-out recovered.'
      : 'The wick catches. The lamp room fills with gold.',
  };
}

export function aimLensToBearing(state, bearing) {
  state.flags.lensBearing = bearing;
  const wanted = FLEET_BEARINGS[state.flags.bearingsDone.length];
  if (bearing !== wanted) {
    return { ok: false, text: 'The beam sweeps empty water. Check the tide chart order.' };
  }
  state.flags.bearingsDone.push(bearing);
  state.puzzlesSolved += 1;
  if (state.flags.bearingsDone.length === FLEET_BEARINGS.length) {
    state.ending = 'win';
    state.scene = 'endingWin';
    return { ok: true, won: true, text: 'Signal flags answer from the dark. The fleet turns for home.' };
  }
  return { ok: true, text: 'A ship answers with flags. ' + state.flags.bearingsDone.length + ' of 3 bearings lit.' };
}

export function chooseWaitForTide(state) {
  state.ending = 'dark';
  state.scene = 'endingDark';
  return 'You let the tide decide. Dawn comes grey, and the fleet anchors far away.';
}
