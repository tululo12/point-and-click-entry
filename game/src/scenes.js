// scenes.js — where Tidehollow's places are and what can be touched there.
// One job: describe each scene's hotspots, walk targets and exits as data.

export const FLEET_BEARINGS = [40, 95, 150];

export const SCENE_NAMES = {
  dock: 'Tidehollow Dock',
  lamproom: 'The Lamp Room',
  ferry: 'Ferry and Tide Gate',
  endingWin: 'Dawn over Tidehollow',
  endingDark: 'A Grey Dawn',
};

function hotspot(id, name, verb, x, y, w, h, walkX, walkY) {
  return { id, name, verb, x, y, w, h, walkTo: { x: walkX, y: walkY } };
}

export const DOCK_HOTSPOTS = [
  hotspot('crate', 'supply crate', 'Open', 695, 408, 150, 100, 770, 505),
  hotspot('boards', 'cracked boards', 'Search', 330, 486, 190, 26, 420, 505),
  hotspot('bell', 'tide bell', 'Ring', 548, 152, 126, 248, 560, 505),
  hotspot('bellrope', 'long bell rope', 'Pull', 646, 300, 44, 150, 620, 505),
  hotspot('miro', 'Miro', 'Talk to', 120, 270, 150, 185, 300, 500),
  hotspot('gangway', 'ferry gangway', 'Cross', 250, 430, 180, 60, 330, 500),
  hotspot('wren', 'Wren', 'Talk to', 338, 298, 88, 170, 452, 500),
  hotspot('gatepump', 'tide gate sign', 'Read', 845, 325, 160, 180, 900, 505),
  hotspot('storepath', 'storehouse path', 'Take', 1040, 478, 190, 34, 1080, 505),
  hotspot('lighthousedoor', 'lighthouse door', 'Enter', 1008, 356, 96, 106, 1000, 505),
];

export const LAMPROOM_HOTSPOTS = [
  hotspot('drawer', 'lamp drawer', 'Open', 120, 380, 230, 130, 260, 505),
  hotspot('window', 'sea window', 'Look at', 90, 110, 250, 210, 230, 500),
  hotspot('wick', 'wick mechanism', 'Trim', 560, 330, 180, 150, 600, 505),
  hotspot('reservoir', 'oil reservoir', 'Fill', 780, 350, 170, 140, 820, 505),
  hotspot('lens', 'Fresnel lens', 'Use', 550, 85, 272, 260, 680, 500),
  hotspot('lampchart', 'tide chart', 'Read', 358, 238, 188, 224, 450, 505),
  hotspot('lamp', 'storm lamp', 'Light', 980, 300, 150, 170, 1010, 505),
  hotspot('stairs', 'dock stairs', 'Descend', 1080, 450, 150, 60, 1100, 505),
];

export const FERRY_HOTSPOTS = [
  hotspot('chart', 'tide chart', 'Read', 470, 120, 340, 230, 620, 500),
  hotspot('pump', 'storehouse pump', 'Pump', 150, 320, 180, 180, 270, 505),
  hotspot('gate', 'tide gate wheel', 'Turn', 920, 280, 220, 220, 980, 505),
  hotspot('barrels', 'festival barrels', 'Look at', 360, 420, 180, 88, 450, 505),
  hotspot('backdock', 'gangway to dock', 'Return', 40, 470, 220, 40, 180, 505),
];

export function hotspotsForScene(scene) {
  if (scene === 'dock') return DOCK_HOTSPOTS;
  if (scene === 'lamproom') return LAMPROOM_HOTSPOTS;
  if (scene === 'ferry') return FERRY_HOTSPOTS;
  return [];
}

export function hotspotById(scene, id) {
  return hotspotsForScene(scene).find((spot) => spot.id === id) || null;
}

export function objectiveForState(state) {
  const f = state.flags;
  if (state.ending === 'win') return 'The fleet is home. Thank you for playing.';
  if (state.ending === 'dark') return 'The light stayed dark. Click to try again.';
  if (!f.hookTaken) return 'Goal: find a way to reach what fell under the dock.';
  if (!f.compassFound) return 'Goal: fish Miro\'s compass from the tide-gap.';
  if (!f.compassReturned) return 'Goal: return the brass compass to Miro.';
  if (!f.oilFilled && !f.reservoirFull && !f.lampLit) return 'Goal: fill the oil can at the storehouse pump.';
  if (!f.lampLit) return 'Goal: trim, clean, fill — then light the lamp.';
  if (f.bearingsDone.length < 3) return 'Goal: aim the lens — next bearing ' + FLEET_BEARINGS[f.bearingsDone.length] + '°.';
  return 'Goal: watch the fleet answer.';
}
