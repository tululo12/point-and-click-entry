// paint.js — the painted places of Tidehollow, bright and lived-in.
// One job: draw every background so the eye lands on the story at once:
// lighthouse, bell, boat, lens, chart and the returning fleet.

import { PALETTE, roundRectPath } from './config.js';
import { gullFlight, sparkleField } from './random.js';

export function paintScene(ctx, state) {
  if (state.scene === 'dock') paintDockAtDusk(ctx, state);
  else if (state.scene === 'lamproom') paintLampRoom(ctx, state);
  else if (state.scene === 'ferry') paintFerryAndGate(ctx, state);
  else if (state.scene === 'endingWin') paintFleetHomecoming(ctx, state);
  else if (state.scene === 'endingDark') paintDarkDawn(ctx, state);
}

function paintDuskSky(ctx, top, mid, low) {
  const sky = ctx.createLinearGradient(0, 0, 0, 430);
  sky.addColorStop(0, top);
  sky.addColorStop(0.55, mid);
  sky.addColorStop(1, low);
  ctx.fillStyle = sky;
  ctx.fillRect(0, 0, 1280, 548);
  ctx.beginPath();
  ctx.arc(250, 330, 62, 0, Math.PI * 2);
  ctx.fillStyle = PALETTE.sun;
  ctx.fill();
  ctx.beginPath();
  ctx.arc(250, 330, 92, 0, Math.PI * 2);
  ctx.fillStyle = 'rgba(255,233,168,0.25)';
  ctx.fill();
}

function paintSeaSparkles(ctx, state, top) {
  const sea = ctx.createLinearGradient(0, top, 0, 470);
  sea.addColorStop(0, PALETTE.sea);
  sea.addColorStop(1, PALETTE.seaDeep);
  ctx.fillStyle = sea;
  ctx.fillRect(0, top, 1280, 470 - top);
  for (const dot of sparkleField(state.seed, 90, 1280, top + 8, 462)) {
    const twinkle = 0.35 + 0.65 * Math.abs(Math.sin(state.time * 1.7 + dot.phase));
    ctx.globalAlpha = twinkle;
    ctx.fillStyle = PALETTE.foam;
    ctx.fillRect(dot.x, dot.y, dot.size * 4, 2.5);
  }
  ctx.globalAlpha = 1;
}

function paintGulls(ctx, state) {
  ctx.strokeStyle = '#ffffff';
  ctx.lineWidth = 3;
  ctx.lineCap = 'round';
  for (let i = 0; i < 5; i += 1) {
    const gull = gullFlight(state.seed, i);
    const x = ((gull.offset + state.time * gull.speed) % 1500) - 110;
    const y = gull.laneY + Math.sin(state.time * 1.3 + i) * 8;
    const flap = Math.sin(state.time * gull.flap + i * 2) * 7 * gull.scale;
    ctx.beginPath();
    ctx.moveTo(x - 18 * gull.scale, y + flap);
    ctx.quadraticCurveTo(x, y - 6, x + 2, y);
    ctx.quadraticCurveTo(x + 10, y - 6, x + 22 * gull.scale, y + flap);
    ctx.stroke();
  }
}

function paintBunting(ctx, x1, y1, x2, y2, time) {
  const colors = [PALETTE.coral, PALETTE.sun, PALETTE.teal, '#ff8fb2', PALETTE.leaf];
  ctx.strokeStyle = 'rgba(23,48,60,0.7)';
  ctx.lineWidth = 3;
  ctx.beginPath();
  ctx.moveTo(x1, y1);
  ctx.quadraticCurveTo((x1 + x2) / 2, Math.max(y1, y2) + 42, x2, y2);
  ctx.stroke();
  for (let i = 1; i < 9; i += 1) {
    const t = i / 9;
    const x = x1 + (x2 - x1) * t;
    const y = y1 + (y2 - y1) * t + Math.sin(t * Math.PI) * 30 + Math.sin(time * 3 + i) * 2;
    ctx.fillStyle = colors[i % colors.length];
    ctx.beginPath();
    ctx.moveTo(x - 11, y);
    ctx.lineTo(x + 11, y);
    ctx.lineTo(x, y + 24);
    ctx.closePath();
    ctx.fill();
  }
}

function paintLighthouse(ctx, state, lit) {
  const x = 990;
  ctx.save();
  ctx.fillStyle = '#7d8f96';
  ctx.beginPath();
  ctx.moveTo(x - 70, 470);
  ctx.lineTo(x - 30, 400);
  ctx.lineTo(x + 130, 400);
  ctx.lineTo(x + 170, 470);
  ctx.closePath();
  ctx.fill();
  for (let band = 0; band < 5; band += 1) {
    ctx.fillStyle = band % 2 === 0 ? PALETTE.lighthouseWhite : PALETTE.lighthouseRed;
    const y = 150 + band * 52;
    const inset = band * 3;
    ctx.fillRect(x - 42 + inset, y, 116 - inset * 2, 52);
  }
  ctx.strokeStyle = 'rgba(23,48,60,0.35)';
  ctx.lineWidth = 3;
  ctx.strokeRect(x - 42, 150, 116, 260);
  ctx.fillStyle = PALETTE.ink;
  ctx.fillRect(x - 56, 128, 144, 22);
  ctx.fillStyle = lit ? '#ffe9a8' : '#5d7d88';
  ctx.fillRect(x - 30, 78, 92, 52);
  ctx.strokeRect(x - 30, 78, 92, 52);
  ctx.beginPath();
  ctx.moveTo(x - 40, 78);
  ctx.lineTo(x + 16, 42);
  ctx.lineTo(x + 72, 78);
  ctx.closePath();
  ctx.fillStyle = PALETTE.lighthouseRed;
  ctx.fill();
  if (lit) {
    const beam = ctx.createLinearGradient(x, 104, 180, 250);
    beam.addColorStop(0, 'rgba(255,233,168,0.85)');
    beam.addColorStop(1, 'rgba(255,233,168,0.08)');
    ctx.fillStyle = beam;
    ctx.beginPath();
    ctx.moveTo(x - 24, 96);
    ctx.lineTo(160, 190);
    ctx.lineTo(160, 330);
    ctx.lineTo(x - 24, 116);
    ctx.closePath();
    ctx.fill();
    ctx.beginPath();
    ctx.arc(x + 16, 104, 34, 0, Math.PI * 2);
    ctx.fillStyle = 'rgba(255,233,168,0.5)';
    ctx.fill();
  }
  ctx.fillStyle = PALETTE.woodDark;
  roundRectPath(ctx, x + 18, 360, 62, 104, 26);
  ctx.fill();
  ctx.strokeStyle = PALETTE.sun;
  ctx.lineWidth = 4;
  ctx.beginPath();
  ctx.arc(x + 49, 412, 42 + Math.sin(state.time * 3) * 2, 0, Math.PI * 2);
  ctx.stroke();
  ctx.beginPath();
  ctx.arc(x + 68, 414, 5, 0, Math.PI * 2);
  ctx.fillStyle = PALETTE.brass;
  ctx.fill();
  ctx.restore();
}

function paintDockBoards(ctx, state) {
  ctx.fillStyle = '#a9743f';
  ctx.fillRect(0, 452, 1280, 96);
  for (let row = 0; row < 4; row += 1) {
    ctx.fillStyle = row % 2 === 0 ? PALETTE.woodLight : PALETTE.wood;
    ctx.fillRect(0, 452 + row * 24, 1280, 22);
  }
  ctx.strokeStyle = 'rgba(95,60,32,0.65)';
  ctx.lineWidth = 2;
  for (let x = 20; x < 1280; x += 86) {
    ctx.beginPath();
    ctx.moveTo(x, 452);
    ctx.lineTo(x - 18, 548);
    ctx.stroke();
  }
  ctx.fillStyle = '#4a2d16';
  ctx.fillRect(330, 492, 190, 16);
  ctx.strokeStyle = '#2d1b0c';
  ctx.lineWidth = 4;
  ctx.beginPath();
  ctx.moveTo(340, 500);
  ctx.lineTo(420, 508);
  ctx.lineTo(510, 499);
  ctx.stroke();
  if (!state.flags.compassFound) {
    const glint = 0.6 + 0.4 * Math.sin(state.time * 5);
    ctx.globalAlpha = glint;
    ctx.beginPath();
    ctx.arc(432, 503, 9, 0, Math.PI * 2);
    ctx.fillStyle = PALETTE.brass;
    ctx.fill();
    ctx.globalAlpha = 1;
  }
}

function paintFerryBoat(ctx, state) {
  ctx.save();
  ctx.fillStyle = '#7a3b2e';
  ctx.beginPath();
  ctx.moveTo(56, 452);
  ctx.lineTo(340, 452);
  ctx.lineTo(306, 502);
  ctx.lineTo(96, 502);
  ctx.closePath();
  ctx.fill();
  ctx.fillStyle = '#a85a3f';
  ctx.fillRect(56, 436, 284, 18);
  ctx.strokeStyle = PALETTE.woodDark;
  ctx.lineWidth = 6;
  ctx.beginPath();
  ctx.moveTo(210, 436);
  ctx.lineTo(210, 252);
  ctx.stroke();
  ctx.fillStyle = '#fff3d6';
  ctx.beginPath();
  ctx.moveTo(216, 262);
  ctx.lineTo(216, 400);
  ctx.lineTo(300, 400);
  ctx.closePath();
  ctx.fill();
  ctx.strokeStyle = 'rgba(95,60,32,0.5)';
  ctx.lineWidth = 2;
  ctx.stroke();
  paintBunting(ctx, 210, 258, 330, 330, state.time);
  ctx.fillStyle = PALETTE.woodLight;
  ctx.fillRect(252, 448, 178, 15);
  ctx.strokeStyle = PALETTE.woodDark;
  ctx.lineWidth = 3;
  ctx.strokeRect(252, 448, 178, 15);
  ctx.fillStyle = PALETTE.wood;
  ctx.fillRect(258, 402, 70, 34);
  ctx.fillStyle = PALETTE.teal;
  ctx.beginPath();
  ctx.moveTo(250, 402);
  ctx.lineTo(293, 378);
  ctx.lineTo(336, 402);
  ctx.closePath();
  ctx.fill();
  ctx.restore();
}

function paintTideBell(ctx, state) {
  ctx.save();
  ctx.fillStyle = PALETTE.woodDark;
  ctx.fillRect(566, 246, 16, 214);
  ctx.fillRect(640, 246, 16, 214);
  ctx.fillRect(548, 238, 126, 18);
  const swing = Math.sin(state.time * 2.2) * 4;
  ctx.translate(611, 256);
  ctx.rotate(swing * Math.PI / 180);
  ctx.fillStyle = PALETTE.brass;
  ctx.beginPath();
  ctx.moveTo(-34, 66);
  ctx.quadraticCurveTo(-30, 10, 0, 2);
  ctx.quadraticCurveTo(30, 10, 34, 66);
  ctx.lineTo(42, 78);
  ctx.lineTo(-42, 78);
  ctx.closePath();
  ctx.fill();
  ctx.strokeStyle = '#9a6500';
  ctx.lineWidth = 3;
  ctx.stroke();
  ctx.beginPath();
  ctx.arc(0, 86, 8, 0, Math.PI * 2);
  ctx.fillStyle = PALETTE.ink;
  ctx.fill();
  ctx.restore();
  ctx.strokeStyle = '#e8dcc0';
  ctx.lineWidth = 5;
  ctx.beginPath();
  ctx.moveTo(668, 300);
  ctx.quadraticCurveTo(676, 380, 666, 448);
  ctx.stroke();
  ctx.fillStyle = PALETTE.coral;
  ctx.beginPath();
  ctx.arc(666, 452, 9, 0, Math.PI * 2);
  ctx.fill();
}

function paintSupplyCrate(ctx, state) {
  ctx.save();
  ctx.fillStyle = '#b07a3e';
  ctx.fillRect(700, 420, 150, 92);
  ctx.strokeStyle = PALETTE.woodDark;
  ctx.lineWidth = 4;
  ctx.strokeRect(700, 420, 150, 92);
  ctx.beginPath();
  ctx.moveTo(700, 420);
  ctx.lineTo(850, 512);
  ctx.moveTo(850, 420);
  ctx.lineTo(700, 512);
  ctx.stroke();
  if (state.flags.hookTaken) {
    ctx.fillStyle = '#8a5a34';
    ctx.fillRect(692, 402, 166, 18);
  } else {
    ctx.strokeStyle = PALETTE.woodLight;
    ctx.lineWidth = 7;
    ctx.beginPath();
    ctx.moveTo(722, 424);
    ctx.lineTo(810, 382);
    ctx.stroke();
    ctx.strokeStyle = '#d7e6ea';
    ctx.lineWidth = 5;
    ctx.beginPath();
    ctx.arc(820, 380, 12, Math.PI * 0.2, Math.PI * 1.6);
    ctx.stroke();
  }
  ctx.fillStyle = '#fff6df';
  ctx.font = '700 18px Verdana, sans-serif';
  ctx.textAlign = 'center';
  ctx.fillText('SUPPLY CRATE', 775, 406);
  ctx.restore();
}

export function paintDockAtDusk(ctx, state) {
  paintDuskSky(ctx, PALETTE.skyTop, PALETTE.skyMid, PALETTE.skyLow);
  paintSeaSparkles(ctx, state, 356);
  paintGulls(ctx, state);
  paintLighthouse(ctx, state, state.flags.lampLit);
  paintDockBoards(ctx, state);
  paintFerryBoat(ctx, state);
  paintTideBell(ctx, state);
  paintSupplyCrate(ctx, state);
  paintBunting(ctx, 60, 120, 560, 90, state.time);
  ctx.fillStyle = '#6d4a26';
  ctx.fillRect(1040, 492, 190, 42);
  ctx.fillStyle = '#fff6df';
  ctx.font = '700 19px Verdana, sans-serif';
  ctx.textAlign = 'center';
  ctx.fillText('STOREHOUSE PATH', 1135, 520);
}

export function paintLampRoom(ctx, state) {
  const wall = ctx.createLinearGradient(0, 0, 0, 548);
  wall.addColorStop(0, '#ffe3ae');
  wall.addColorStop(0.6, '#f7c873');
  wall.addColorStop(1, '#c98d54');
  ctx.fillStyle = wall;
  ctx.fillRect(0, 0, 1280, 548);
  ctx.fillStyle = '#8a5a34';
  ctx.fillRect(0, 470, 1280, 78);
  for (let x = 0; x < 1280; x += 110) {
    ctx.fillStyle = x % 220 === 0 ? '#a9743f' : '#96652f';
    ctx.fillRect(x, 470, 108, 78);
  }
  ctx.fillStyle = PALETTE.sea;
  roundRectPath(ctx, 90, 110, 250, 210, 18);
  ctx.fill();
  ctx.fillStyle = PALETTE.skyLow;
  ctx.fillRect(90, 110, 250, 80);
  ctx.strokeStyle = PALETTE.woodDark;
  ctx.lineWidth = 8;
  roundRectPath(ctx, 90, 110, 250, 210, 18);
  ctx.stroke();
  ctx.beginPath();
  ctx.moveTo(215, 110);
  ctx.lineTo(215, 320);
  ctx.moveTo(90, 215);
  ctx.lineTo(340, 215);
  ctx.stroke();
  paintFresnelLens(ctx, state);
  paintLampDrawer(ctx, state);
  paintWickMechanism(ctx, state);
  paintOilReservoir(ctx, state);
  paintStormLamp(ctx, state);
  ctx.fillStyle = '#6d4a26';
  ctx.fillRect(1080, 500, 150, 14);
  ctx.fillRect(1100, 472, 130, 14);
  ctx.fillStyle = PALETTE.ink;
  ctx.font = '700 19px Verdana, sans-serif';
  ctx.textAlign = 'center';
  ctx.fillText('STAIRS', 1155, 462);
}

function paintFresnelLens(ctx, state) {
  const cx = 685;
  const cy = 215;
  ctx.save();
  ctx.fillStyle = '#5f3c20';
  ctx.fillRect(cx - 16, 330, 32, 150);
  ctx.fillRect(cx - 90, 470, 180, 18);
  for (let ring = 5; ring >= 1; ring -= 1) {
    ctx.beginPath();
    ctx.arc(cx, cy, ring * 26, 0, Math.PI * 2);
    ctx.fillStyle = state.flags.lensSooty ? 'rgba(70,70,70,0.55)' : 'rgba(190,235,255,0.5)';
    ctx.fill();
    ctx.strokeStyle = state.flags.lensClean ? '#ffffff' : '#7fa6b5';
    ctx.lineWidth = 4;
    ctx.stroke();
  }
  ctx.beginPath();
  ctx.arc(cx, cy, 24, 0, Math.PI * 2);
  ctx.fillStyle = state.flags.lampLit ? '#ffe9a8' : '#bfe9ff';
  ctx.fill();
  if (state.flags.lampLit) {
    const beam = ctx.createLinearGradient(cx, cy, 120, cy - 60);
    beam.addColorStop(0, 'rgba(255,233,168,0.65)');
    beam.addColorStop(1, 'rgba(255,233,168,0)');
    ctx.fillStyle = beam;
    ctx.beginPath();
    ctx.moveTo(cx - 20, cy);
    ctx.lineTo(110, cy - 90);
    ctx.lineTo(110, cy + 40);
    ctx.closePath();
    ctx.fill();
  }
  ctx.fillStyle = PALETTE.ink;
  ctx.font = '700 20px Verdana, sans-serif';
  ctx.textAlign = 'center';
  ctx.fillText('FRESNEL LENS', cx, 74);
  ctx.restore();
}

function paintLampDrawer(ctx, state) {
  ctx.save();
  ctx.fillStyle = '#7a4a24';
  roundRectPath(ctx, 120, 380, 230, 130, 10);
  ctx.fill();
  ctx.strokeStyle = PALETTE.woodDark;
  ctx.lineWidth = 4;
  ctx.stroke();
  ctx.fillStyle = '#96652f';
  ctx.fillRect(140, 400, 190, 42);
  ctx.fillRect(140, 452, 190, 42);
  ctx.fillStyle = PALETTE.brass;
  ctx.beginPath();
  ctx.arc(235, 421, 7, 0, Math.PI * 2);
  ctx.arc(235, 473, 7, 0, Math.PI * 2);
  ctx.fill();
  if (state.flags.shearsTaken) {
    ctx.fillStyle = '#5f3c20';
    ctx.fillRect(140, 392, 190, 12);
  }
  ctx.fillStyle = PALETTE.ink;
  ctx.font = '700 19px Verdana, sans-serif';
  ctx.textAlign = 'center';
  ctx.fillText('LAMP DRAWER', 235, 368);
  ctx.restore();
}

function paintWickMechanism(ctx, state) {
  ctx.save();
  ctx.fillStyle = '#31517d';
  roundRectPath(ctx, 560, 350, 180, 130, 12);
  ctx.fill();
  ctx.strokeStyle = PALETTE.ink;
  ctx.lineWidth = 3;
  ctx.stroke();
  ctx.fillStyle = '#e8dcc0';
  ctx.fillRect(632, 372, 36, 58);
  ctx.strokeStyle = '#2d1b0c';
  ctx.lineWidth = 5;
  ctx.beginPath();
  ctx.moveTo(650, 372);
  ctx.lineTo(650, state.flags.wickTrimmed ? 356 : 344);
  ctx.stroke();
  if (!state.flags.wickTrimmed) {
    ctx.beginPath();
    ctx.moveTo(650, 356);
    ctx.lineTo(640, 346);
    ctx.moveTo(650, 356);
    ctx.lineTo(662, 348);
    ctx.stroke();
  }
  ctx.fillStyle = '#ffffff';
  ctx.font = '700 19px Verdana, sans-serif';
  ctx.textAlign = 'center';
  ctx.fillText(state.flags.wickTrimmed ? 'WICK TRIMMED' : 'RAGGED WICK', 650, 506);
  ctx.restore();
}

function paintOilReservoir(ctx, state) {
  ctx.save();
  ctx.fillStyle = '#177e89';
  roundRectPath(ctx, 780, 350, 170, 140, 14);
  ctx.fill();
  ctx.strokeStyle = PALETTE.ink;
  ctx.lineWidth = 3;
  ctx.stroke();
  ctx.fillStyle = state.flags.reservoirFull ? '#ff9d2e' : '#7fa6b5';
  const level = state.flags.reservoirFull ? 96 : 18;
  ctx.fillRect(800, 470 - level, 130, level);
  ctx.fillStyle = '#ffffff';
  ctx.font = '700 19px Verdana, sans-serif';
  ctx.textAlign = 'center';
  ctx.fillText('OIL RESERVOIR', 865, 364);
  ctx.fillText(state.flags.reservoirFull ? 'FULL' : 'EMPTY', 865, 432);
  ctx.restore();
}

function paintStormLamp(ctx, state) {
  ctx.save();
  ctx.fillStyle = '#31424d';
  roundRectPath(ctx, 990, 320, 130, 150, 14);
  ctx.fill();
  ctx.fillStyle = state.flags.lampLit ? '#ffe9a8' : '#9db3b8';
  roundRectPath(ctx, 1006, 338, 98, 96, 10);
  ctx.fill();
  if (state.flags.lampLit) {
    ctx.beginPath();
    ctx.arc(1055, 386, 20 + Math.sin(state.time * 7) * 3, 0, Math.PI * 2);
    ctx.fillStyle = '#ff9d2e';
    ctx.fill();
  }
  ctx.fillStyle = PALETTE.ink;
  ctx.font = '700 19px Verdana, sans-serif';
  ctx.textAlign = 'center';
  ctx.fillText('STORM LAMP', 1055, 306);
  ctx.restore();
}

export function paintFerryAndGate(ctx, state) {
  paintDuskSky(ctx, '#3a8fb0', '#93d2cf', '#ffd9a0');
  paintSeaSparkles(ctx, state, 330);
  paintGulls(ctx, state);
  ctx.fillStyle = '#a9743f';
  ctx.fillRect(0, 440, 1280, 108);
  for (let x = 0; x < 1280; x += 96) {
    ctx.fillStyle = x % 192 === 0 ? PALETTE.woodLight : PALETTE.wood;
    ctx.fillRect(x, 440, 94, 108);
  }
  paintTideChartBoard(ctx, state);
  paintStorehousePump(ctx, state);
  paintTideGate(ctx, state);
  ctx.fillStyle = '#8a5a34';
  for (const bx of [370, 430, 490]) {
    ctx.beginPath();
    ctx.ellipse(bx, 470, 30, 42, 0, 0, Math.PI * 2);
    ctx.fill();
    ctx.strokeStyle = PALETTE.woodDark;
    ctx.stroke();
  }
  ctx.fillStyle = '#fff6df';
  ctx.font = '700 19px Verdana, sans-serif';
  ctx.textAlign = 'center';
  ctx.fillText('FESTIVAL BARRELS', 450, 416);
  paintBunting(ctx, 80, 90, 460, 70, state.time);
  ctx.fillStyle = '#6d4a26';
  ctx.fillRect(40, 500, 220, 14);
  ctx.fillStyle = '#ffffff';
  ctx.fillText('TO DOCK', 150, 492);
}

function paintTideChartBoard(ctx, state) {
  ctx.save();
  ctx.fillStyle = PALETTE.paper;
  roundRectPath(ctx, 470, 120, 340, 230, 12);
  ctx.fill();
  ctx.strokeStyle = PALETTE.woodDark;
  ctx.lineWidth = 5;
  ctx.stroke();
  ctx.fillStyle = PALETTE.ink;
  ctx.font = '700 26px Georgia, serif';
  ctx.textAlign = 'center';
  ctx.fillText('TIDE CHART', 640, 152);
  ctx.strokeStyle = PALETTE.teal;
  ctx.lineWidth = 3;
  ctx.beginPath();
  ctx.arc(640, 238, 62, 0, Math.PI * 2);
  ctx.stroke();
  const bearings = [40, 95, 150];
  bearings.forEach((bearing, index) => {
    const angle = (bearing - 90) * Math.PI / 180;
    const done = state.flags.bearingsDone.includes(bearing);
    ctx.strokeStyle = done ? PALETTE.leaf : PALETTE.coral;
    ctx.lineWidth = 5;
    ctx.beginPath();
    ctx.moveTo(640, 238);
    ctx.lineTo(640 + Math.cos(angle) * 58, 238 + Math.sin(angle) * 58);
    ctx.stroke();
    ctx.fillStyle = PALETTE.ink;
    ctx.font = '700 20px Verdana, sans-serif';
    ctx.fillText(String(index + 1) + ': ' + bearing + '°', 560 + index * 82, 332);
  });
  ctx.restore();
}

function paintStorehousePump(ctx, state) {
  ctx.save();
  ctx.fillStyle = '#31517d';
  ctx.fillRect(205, 360, 52, 130);
  ctx.fillStyle = '#177e89';
  ctx.beginPath();
  ctx.arc(231, 350, 34, 0, Math.PI * 2);
  ctx.fill();
  ctx.strokeStyle = PALETTE.ink;
  ctx.lineWidth = 7;
  ctx.beginPath();
  ctx.moveTo(231, 350);
  ctx.lineTo(300, 310);
  ctx.stroke();
  ctx.fillStyle = PALETTE.brass;
  ctx.fillRect(258, 420, 54, 40);
  ctx.fillStyle = '#ffffff';
  ctx.font = '700 19px Verdana, sans-serif';
  ctx.textAlign = 'center';
  ctx.fillText('OIL PUMP', 231, 512);
  if (state.flags.oilFilled) {
    ctx.fillStyle = PALETTE.coral;
    ctx.fillText('CAN FULL', 231, 532);
  }
  ctx.restore();
}

function paintTideGate(ctx, state) {
  ctx.save();
  ctx.fillStyle = '#5d7d88';
  ctx.fillRect(920, 330, 220, 170);
  ctx.strokeStyle = PALETTE.ink;
  ctx.lineWidth = 4;
  ctx.strokeRect(920, 330, 220, 170);
  for (let x = 940; x < 1140; x += 34) {
    ctx.beginPath();
    ctx.moveTo(x, 330);
    ctx.lineTo(x, 500);
    ctx.stroke();
  }
  ctx.beginPath();
  ctx.arc(1030, 300, 52, 0, Math.PI * 2);
  ctx.strokeStyle = PALETTE.coral;
  ctx.lineWidth = 9;
  ctx.stroke();
  ctx.beginPath();
  ctx.moveTo(978, 300);
  ctx.lineTo(1082, 300);
  ctx.moveTo(1030, 248);
  ctx.lineTo(1030, 352);
  ctx.stroke();
  ctx.fillStyle = '#ffffff';
  ctx.font = '700 20px Verdana, sans-serif';
  ctx.textAlign = 'center';
  ctx.fillText('TIDE GATE', 1030, 222);
  ctx.restore();
}

function paintFleetShip(ctx, x, y, scale, flagColor) {
  ctx.save();
  ctx.translate(x, y);
  ctx.scale(scale, scale);
  ctx.fillStyle = '#5a3a22';
  ctx.beginPath();
  ctx.moveTo(-52, 0);
  ctx.lineTo(52, 0);
  ctx.lineTo(38, 22);
  ctx.lineTo(-38, 22);
  ctx.closePath();
  ctx.fill();
  ctx.strokeStyle = '#3a2614';
  ctx.lineWidth = 5;
  ctx.beginPath();
  ctx.moveTo(0, 0);
  ctx.lineTo(0, -64);
  ctx.stroke();
  ctx.fillStyle = '#fff6df';
  ctx.beginPath();
  ctx.moveTo(4, -60);
  ctx.lineTo(4, -8);
  ctx.lineTo(38, -8);
  ctx.closePath();
  ctx.fill();
  ctx.fillStyle = flagColor;
  ctx.beginPath();
  ctx.moveTo(0, -64);
  ctx.lineTo(26, -56);
  ctx.lineTo(0, -48);
  ctx.closePath();
  ctx.fill();
  ctx.restore();
}

export function paintFleetHomecoming(ctx, state) {
  const sky = ctx.createLinearGradient(0, 0, 0, 548);
  sky.addColorStop(0, '#7fc4c9');
  sky.addColorStop(0.5, '#ffd9a0');
  sky.addColorStop(1, '#ffb37a');
  ctx.fillStyle = sky;
  ctx.fillRect(0, 0, 1280, 548);
  ctx.beginPath();
  ctx.arc(640, 300, 70, 0, Math.PI * 2);
  ctx.fillStyle = '#fff3c4';
  ctx.fill();
  paintSeaSparkles(ctx, state, 330);
  paintGulls(ctx, state);
  paintLighthouse(ctx, state, true);
  paintFleetShip(ctx, 250, 380, 1.15, PALETTE.coral);
  paintFleetShip(ctx, 430, 405, 0.95, PALETTE.teal);
  paintFleetShip(ctx, 590, 372, 1.3, PALETTE.sun);
  paintFleetShip(ctx, 760, 408, 0.85, '#ff8fb2');
  ctx.fillStyle = '#a9743f';
  ctx.fillRect(0, 470, 1280, 78);
  paintBunting(ctx, 60, 120, 620, 80, state.time);
  paintBunting(ctx, 640, 80, 1220, 130, state.time);
}

export function paintDarkDawn(ctx, state) {
  const sky = ctx.createLinearGradient(0, 0, 0, 548);
  sky.addColorStop(0, PALETTE.dawnGreyTop);
  sky.addColorStop(0.55, PALETTE.dawnGreyMid);
  sky.addColorStop(1, PALETTE.dawnGreyLow);
  ctx.fillStyle = sky;
  ctx.fillRect(0, 0, 1280, 548);
  ctx.beginPath();
  ctx.arc(640, 296, 96, 0, Math.PI * 2);
  ctx.fillStyle = 'rgba(246,238,211,0.45)';
  ctx.fill();
  ctx.beginPath();
  ctx.arc(640, 296, 62, 0, Math.PI * 2);
  ctx.fillStyle = PALETTE.dawnSun;
  ctx.fill();
  ctx.fillStyle = PALETTE.dawnSea;
  ctx.fillRect(0, 340, 1280, 130);
  ctx.fillStyle = 'rgba(255,255,255,0.5)';
  ctx.fillRect(0, 340, 1280, 6);
  paintSeaSparkles(ctx, state, 352);
  paintFleetShip(ctx, 240, 392, 0.72, PALETTE.dawnSail);
  paintFleetShip(ctx, 430, 406, 0.6, '#c9d4cf');
  paintFleetShip(ctx, 640, 388, 0.8, PALETTE.dawnSail);
  paintFleetShip(ctx, 830, 404, 0.62, '#c9d4cf');
  paintGulls(ctx, state);
  paintLighthouse(ctx, state, false);
  ctx.fillStyle = '#a37f4e';
  ctx.fillRect(0, 470, 1280, 78);
  ctx.fillStyle = 'rgba(255,255,255,0.45)';
  ctx.fillRect(0, 470, 1280, 5);
}
