// paint.js — the painted places of Tidehollow, bright and lived-in.
// One job: draw every background so the eye lands on the story at once:
// lighthouse, bell, boat, lens, chart and the returning fleet.

import { PALETTE, roundRectPath } from './config.js';
import { gullFlight, sparkleField } from './random.js';
import { fleetLampSequence } from './puzzles.js';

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
  ctx.arc(250, 330, 318, 0, Math.PI * 2);
  ctx.fillStyle = 'rgba(255,248,210,0.40)';
  ctx.fill();
  ctx.beginPath();
  ctx.arc(250, 330, 232, 0, Math.PI * 2);
  ctx.fillStyle = 'rgba(255,244,196,0.55)';
  ctx.fill();
  ctx.beginPath();
  ctx.arc(250, 330, 150, 0, Math.PI * 2);
  ctx.fillStyle = PALETTE.sun;
  ctx.fill();
  ctx.beginPath();
  ctx.arc(250, 330, 92, 0, Math.PI * 2);
  ctx.fillStyle = '#fffef4';
  ctx.fill();
}

function paintSeaSparkles(ctx, state, top) {
  const sea = ctx.createLinearGradient(0, top, 0, 470);
  sea.addColorStop(0, PALETTE.sea);
  sea.addColorStop(1, PALETTE.seaDeep);
  ctx.fillStyle = sea;
  ctx.fillRect(0, top, 1280, 470 - top);
  for (const dot of sparkleField(state.seed, 430, 1280, top + 8, 462)) {
    const twinkle = 0.62 + 0.38 * Math.abs(Math.sin(state.time * 1.7 + dot.phase));
    ctx.globalAlpha = twinkle;
    ctx.fillStyle = PALETTE.foam;
    ctx.fillRect(dot.x, dot.y, dot.size * 10, 5);
  }
  ctx.globalAlpha = 1;
  paintFoamWaves(ctx, state, top);
  paintSunGlintPath(ctx, state, top);
}

function paintFoamWaves(ctx, state, top) {
  ctx.save();
  ctx.strokeStyle = 'rgba(255,255,255,0.55)';
  ctx.lineWidth = 3;
  ctx.lineCap = 'round';
  for (let i = 0; i < 7; i += 1) {
    const y = top + 16 + i * 15;
    if (y > 464) break;
    const drift = Math.sin(state.time * 1.1 + i * 1.7) * 14;
    ctx.beginPath();
    for (let x = -20; x <= 1300; x += 90) {
      const waveY = y + Math.sin((x + drift) * 0.02 + i) * 3;
      if (x === -20) ctx.moveTo(x + drift, waveY);
      else ctx.quadraticCurveTo(x - 45 + drift, waveY - 5, x + drift, waveY);
    }
    ctx.stroke();
  }
  ctx.restore();
}

function paintSunGlintPath(ctx, state, top) {
  paintGlintColumn(ctx, state, top, 250);
}

function paintGlintColumn(ctx, state, top, centerX) {
  ctx.save();
  for (let i = 0; i < 36; i += 1) {
    const y = top + 6 + i * 3.6;
    if (y > 466) break;
    const spread = 26 + i * 6;
    const x = centerX + Math.sin(i * 2.7 + state.time * 2.1) * spread * 0.55;
    const w = 62 + i * 5.4;
    ctx.globalAlpha = 0.66 + 0.32 * Math.abs(Math.sin(state.time * 2.4 + i * 1.3));
    ctx.fillStyle = PALETTE.glintGold;
    ctx.fillRect(x - w / 2, y, w, 4);
    ctx.globalAlpha *= 0.5;
    ctx.fillStyle = '#fffdf0';
    ctx.fillRect(x - w / 4, y + 1, w / 2, 2);
  }
  ctx.restore();
  ctx.globalAlpha = 1;
}

function paintGulls(ctx, state, count = 5) {
  ctx.strokeStyle = '#ffffff';
  ctx.lineWidth = 3.5;
  ctx.lineCap = 'round';
  for (let i = 0; i < count; i += 1) {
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

function paintBunting(ctx, x1, y1, x2, y2, time, scale = 1) {
  const colors = [PALETTE.coral, PALETTE.festivalGold, '#2fc2cf', '#ff9fc0', '#7ed492', '#fff6df'];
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
    ctx.moveTo(x - 14 * scale, y);
    ctx.lineTo(x + 14 * scale, y);
    ctx.lineTo(x, y + 30 * scale);
    ctx.closePath();
    ctx.fill();
    ctx.fillStyle = 'rgba(255,255,255,0.35)';
    ctx.beginPath();
    ctx.moveTo(x - 14 * scale, y);
    ctx.lineTo(x, y);
    ctx.lineTo(x, y + 30 * scale);
    ctx.closePath();
    ctx.fill();
  }
}

function paintBeamSplash(ctx, cx, cy, radius) {
  const splash = ctx.createRadialGradient(cx, cy, 6, cx, cy, radius);
  splash.addColorStop(0, 'rgba(255,250,224,0.78)');
  splash.addColorStop(0.55, 'rgba(255,246,204,0.36)');
  splash.addColorStop(1, 'rgba(255,246,204,0)');
  ctx.fillStyle = splash;
  ctx.beginPath();
  ctx.ellipse(cx, cy, radius, radius * 0.34, 0, 0, Math.PI * 2);
  ctx.fill();
  ctx.fillStyle = PALETTE.beamSplash;
  ctx.globalAlpha = 0.75;
  ctx.fillRect(cx - radius * 0.42, cy - 2, radius * 0.84, 4);
  ctx.globalAlpha = 1;
}

function paintLighthouse(ctx, state, lit) {
  const x = 990;
  ctx.save();
  ctx.fillStyle = '#a9bfc6';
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
    beam.addColorStop(0, 'rgba(255,246,204,0.96)');
    beam.addColorStop(0.55, 'rgba(255,246,204,0.55)');
    beam.addColorStop(1, 'rgba(255,246,204,0.16)');
    ctx.fillStyle = beam;
    ctx.beginPath();
    ctx.moveTo(x - 24, 88);
    ctx.lineTo(96, 128);
    ctx.lineTo(96, 430);
    ctx.lineTo(x - 24, 124);
    ctx.closePath();
    ctx.fill();
    const fan = ctx.createLinearGradient(x, 110, 480, 360);
    fan.addColorStop(0, 'rgba(255,246,204,0.52)');
    fan.addColorStop(1, 'rgba(255,246,204,0.08)');
    ctx.fillStyle = fan;
    ctx.beginPath();
    ctx.moveTo(x - 20, 102);
    ctx.lineTo(400, 318);
    ctx.lineTo(580, 404);
    ctx.lineTo(x - 20, 122);
    ctx.closePath();
    ctx.fill();
    const core = ctx.createLinearGradient(x, 104, 420, 350);
    core.addColorStop(0, 'rgba(255,253,240,0.75)');
    core.addColorStop(1, 'rgba(255,253,240,0.10)');
    ctx.fillStyle = core;
    ctx.beginPath();
    ctx.moveTo(x - 22, 98);
    ctx.lineTo(360, 322);
    ctx.lineTo(360, 386);
    ctx.lineTo(x - 22, 114);
    ctx.closePath();
    ctx.fill();
    paintBeamSplash(ctx, 418, 372, 120);
    paintBeamSplash(ctx, 745, 366, 132);
    paintBeamSplash(ctx, 515, 380, 96);
    paintBeamSplash(ctx, 848, 376, 100);
    ctx.strokeStyle = 'rgba(255,252,230,0.85)';
    ctx.lineWidth = 7;
    ctx.lineCap = 'round';
    ctx.beginPath();
    ctx.moveTo(x - 18, 104);
    ctx.lineTo(430, 352);
    ctx.moveTo(x - 18, 110);
    ctx.lineTo(752, 348);
    ctx.stroke();
    ctx.strokeStyle = 'rgba(255,246,204,0.5)';
    ctx.lineWidth = 14;
    ctx.beginPath();
    ctx.moveTo(x - 18, 107);
    ctx.lineTo(430, 352);
    ctx.moveTo(x - 18, 107);
    ctx.lineTo(752, 348);
    ctx.stroke();
    ctx.beginPath();
    ctx.arc(x + 16, 104, 64, 0, Math.PI * 2);
    ctx.fillStyle = 'rgba(255,246,204,0.62)';
    ctx.fill();
    ctx.beginPath();
    ctx.arc(x + 16, 104, 34, 0, Math.PI * 2);
    ctx.fillStyle = 'rgba(255,253,240,0.85)';
    ctx.fill();
  } else if (state.scene !== 'endingDark') {
    const sweep = Math.sin(state.time * 0.7) * 22;
    const faint = ctx.createLinearGradient(x, 104, 200, 380);
    faint.addColorStop(0, 'rgba(255,248,214,0.68)');
    faint.addColorStop(1, 'rgba(255,248,214,0.08)');
    ctx.fillStyle = faint;
    ctx.beginPath();
    ctx.moveTo(x - 24, 92);
    ctx.lineTo(170, 262 + sweep);
    ctx.lineTo(170, 408 + sweep);
    ctx.lineTo(x - 24, 120);
    ctx.closePath();
    ctx.fill();
    const core = ctx.createLinearGradient(x, 104, 380, 350);
    core.addColorStop(0, 'rgba(255,246,204,0.5)');
    core.addColorStop(1, 'rgba(255,246,204,0.02)');
    ctx.fillStyle = core;
    ctx.beginPath();
    ctx.moveTo(x - 22, 100);
    ctx.lineTo(380, 318 + sweep);
    ctx.lineTo(380, 368 + sweep);
    ctx.lineTo(x - 22, 112);
    ctx.closePath();
    ctx.fill();
    ctx.beginPath();
    ctx.arc(x + 16, 104, 30, 0, Math.PI * 2);
    ctx.fillStyle = 'rgba(255,246,204,0.55)';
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
  ctx.fillStyle = '#f6dcab';
  ctx.fillRect(0, 452, 1280, 96);
  for (let row = 0; row < 4; row += 1) {
    ctx.fillStyle = row % 2 === 0 ? '#fbe3b0' : '#eec98c';
    ctx.fillRect(0, 452 + row * 24, 1280, 22);
  }
  ctx.fillStyle = 'rgba(255,250,224,0.5)';
  ctx.fillRect(0, 452, 1280, 7);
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

function paintBoardingPassenger(ctx, x, feet, coat, time) {
  const stepBob = Math.abs(Math.sin(time * 3.4 + x)) * 3;
  ctx.save();
  ctx.fillStyle = 'rgba(23,48,60,0.22)';
  ctx.beginPath();
  ctx.ellipse(x, feet + 3, 16, 5, 0, 0, Math.PI * 2);
  ctx.fill();
  ctx.strokeStyle = '#31424d';
  ctx.lineWidth = 7;
  ctx.lineCap = 'round';
  ctx.beginPath();
  ctx.moveTo(x - 3, feet - 24);
  ctx.lineTo(x - 7, feet - stepBob);
  ctx.moveTo(x + 4, feet - 24);
  ctx.lineTo(x + 8, feet - 2);
  ctx.stroke();
  ctx.fillStyle = coat;
  ctx.beginPath();
  ctx.moveTo(x - 11, feet - 22);
  ctx.quadraticCurveTo(x - 13, feet - 46, x - 6, feet - 54);
  ctx.lineTo(x + 7, feet - 54);
  ctx.quadraticCurveTo(x + 13, feet - 44, x + 11, feet - 22);
  ctx.closePath();
  ctx.fill();
  ctx.fillStyle = 'rgba(255,255,255,0.4)';
  ctx.fillRect(x - 2, feet - 52, 4, 28);
  ctx.beginPath();
  ctx.arc(x + 1, feet - 62, 8, 0, Math.PI * 2);
  ctx.fillStyle = '#f2c79b';
  ctx.fill();
  ctx.beginPath();
  ctx.arc(x + 1, feet - 66, 8, Math.PI, Math.PI * 2);
  ctx.fillStyle = PALETTE.coral;
  ctx.fill();
  ctx.beginPath();
  ctx.arc(x + 15, feet - 34, 12, 0, Math.PI * 2);
  ctx.fillStyle = 'rgba(255,232,158,0.55)';
  ctx.fill();
  ctx.beginPath();
  ctx.arc(x + 15, feet - 34, 4, 0, Math.PI * 2);
  ctx.fillStyle = PALETTE.fleetLamp;
  ctx.fill();
  ctx.restore();
}

function paintFerryBoat(ctx, state) {
  ctx.save();
  ctx.fillStyle = PALETTE.ferryHull;
  ctx.beginPath();
  ctx.moveTo(56, 452);
  ctx.lineTo(340, 452);
  ctx.lineTo(306, 502);
  ctx.lineTo(96, 502);
  ctx.closePath();
  ctx.fill();
  ctx.fillStyle = PALETTE.ferryCream;
  ctx.fillRect(62, 462, 268, 12);
  ctx.fillStyle = '#e09a72';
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
  ctx.fillStyle = PALETTE.coral;
  ctx.beginPath();
  ctx.moveTo(216, 330);
  ctx.lineTo(216, 356);
  ctx.lineTo(262, 356);
  ctx.closePath();
  ctx.fill();
  paintBunting(ctx, 210, 258, 330, 330, state.time, 1.25);
  ctx.beginPath();
  ctx.arc(210, 248, 26, 0, Math.PI * 2);
  ctx.fillStyle = 'rgba(255,236,175,0.55)';
  ctx.fill();
  ctx.beginPath();
  ctx.arc(210, 248, 8, 0, Math.PI * 2);
  ctx.fillStyle = PALETTE.fleetLamp;
  ctx.fill();
  ctx.fillStyle = PALETTE.paper;
  roundRectPath(ctx, 118, 466, 92, 26, 6);
  ctx.fill();
  ctx.strokeStyle = PALETTE.woodDark;
  ctx.lineWidth = 2.5;
  ctx.stroke();
  ctx.fillStyle = PALETTE.chartInk;
  ctx.font = '700 17px Verdana, sans-serif';
  ctx.textAlign = 'center';
  ctx.fillText('FERRY', 164, 484);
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
  paintBoardingPassenger(ctx, 298, 448, '#ff8a6b', state.time);
  paintBoardingPassenger(ctx, 338, 448, '#3ec6b8', state.time + 1.4);
  ctx.restore();
}

function paintBellSignalSign(ctx, state) {
  const done = state.flags.tokenTaken ? 3 : state.flags.bellPattern.length;
  ctx.save();
  ctx.fillStyle = PALETTE.paper;
  roundRectPath(ctx, 548, 152, 126, 46, 8);
  ctx.fill();
  ctx.strokeStyle = PALETTE.woodDark;
  ctx.lineWidth = 3;
  ctx.stroke();
  ctx.fillStyle = PALETTE.chartInk;
  ctx.font = '700 15px Verdana, sans-serif';
  ctx.textAlign = 'center';
  ctx.fillText('TIDE SIGNAL', 611, 170);
  const pipY = 186;
  for (let i = 0; i < 2; i += 1) {
    ctx.beginPath();
    ctx.arc(578 + i * 26, pipY, 8, 0, Math.PI * 2);
    if (done > i) {
      ctx.fillStyle = PALETTE.glintGold;
      ctx.fill();
    }
    ctx.strokeStyle = PALETTE.chartInk;
    ctx.lineWidth = 2.5;
    ctx.stroke();
  }
  roundRectPath(ctx, 628, pipY - 8, 26, 16, 8);
  if (done > 2) {
    ctx.fillStyle = PALETTE.glintGold;
    ctx.fill();
  }
  ctx.strokeStyle = PALETTE.chartInk;
  ctx.lineWidth = 2.5;
  ctx.stroke();
  ctx.restore();
}

function paintTideBell(ctx, state) {
  paintBellSignalSign(ctx, state);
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
  ctx.fillStyle = '#cb9757';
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

function paintGatePumpSign(ctx, state) {
  ctx.save();
  ctx.fillStyle = PALETTE.woodDark;
  ctx.fillRect(922, 326, 12, 188);
  ctx.fillStyle = PALETTE.signPaper;
  roundRectPath(ctx, 856, 330, 146, 36, 8);
  ctx.fill();
  ctx.strokeStyle = PALETTE.woodDark;
  ctx.lineWidth = 3;
  ctx.stroke();
  ctx.fillStyle = PALETTE.chartInk;
  ctx.font = '700 19px Verdana, sans-serif';
  ctx.textAlign = 'center';
  ctx.fillText('TIDE GATE', 929, 354);
  ctx.fillStyle = PALETTE.signPaper;
  roundRectPath(ctx, 856, 372, 146, 36, 8);
  ctx.fill();
  ctx.stroke();
  ctx.fillStyle = PALETTE.chartInk;
  ctx.fillText('OIL PUMP', 921, 396);
  ctx.beginPath();
  ctx.moveTo(974, 390);
  ctx.lineTo(990, 390);
  ctx.lineTo(982, 383);
  ctx.moveTo(990, 390);
  ctx.lineTo(982, 397);
  ctx.strokeStyle = PALETTE.coral;
  ctx.lineWidth = 3.5;
  ctx.stroke();
  ctx.fillStyle = '#177e89';
  roundRectPath(ctx, 872, 428, 56, 76, 8);
  ctx.fill();
  ctx.strokeStyle = PALETTE.ink;
  ctx.lineWidth = 3;
  ctx.stroke();
  ctx.beginPath();
  ctx.arc(900, 424, 18, 0, Math.PI * 2);
  ctx.fillStyle = '#1f9aa8';
  ctx.fill();
  ctx.stroke();
  ctx.beginPath();
  ctx.moveTo(900, 424);
  ctx.lineTo(934, 404);
  ctx.strokeStyle = PALETTE.ink;
  ctx.lineWidth = 6;
  ctx.stroke();
  ctx.beginPath();
  ctx.arc(950, 462, 26, 0, Math.PI * 2);
  ctx.strokeStyle = PALETTE.coral;
  ctx.lineWidth = 8;
  ctx.stroke();
  ctx.beginPath();
  ctx.moveTo(924, 462);
  ctx.lineTo(976, 462);
  ctx.moveTo(950, 436);
  ctx.lineTo(950, 488);
  ctx.lineWidth = 5;
  ctx.stroke();
  if (state.flags.oilFilled) {
    ctx.fillStyle = PALETTE.coral;
    ctx.font = '700 15px Verdana, sans-serif';
    ctx.fillText('CAN FULL', 900, 522);
  }
  if (state.flags.pumpPrimed && !state.flags.oilFilled && !state.flags.lampLit) {
    paintPumpPrimedSparkle(ctx, state);
  }
  ctx.restore();
}

function paintPumpPrimedSparkle(ctx, state) {
  const glow = ctx.createRadialGradient(936, 416, 4, 936, 416, 58);
  glow.addColorStop(0, 'rgba(223,250,255,0.75)');
  glow.addColorStop(1, 'rgba(223,250,255,0)');
  ctx.fillStyle = glow;
  ctx.beginPath();
  ctx.arc(936, 416, 58, 0, Math.PI * 2);
  ctx.fill();
  for (let i = 0; i < 6; i += 1) {
    const dropX = 938 + i * 6 + Math.sin(state.time * 4 + i * 1.8) * 2;
    const dropY = 410 + i * 5 + Math.abs(Math.sin(state.time * 3 + i)) * 3;
    ctx.beginPath();
    ctx.arc(dropX, dropY, 3.6 - i * 0.25, 0, Math.PI * 2);
    ctx.fillStyle = PALETTE.pumpSparkle;
    ctx.fill();
    ctx.beginPath();
    ctx.arc(dropX - 1, dropY - 1, 1.3, 0, Math.PI * 2);
    ctx.fillStyle = '#ffffff';
    ctx.fill();
  }
  ctx.fillStyle = PALETTE.recoveryFace;
  roundRectPath(ctx, 852, 488, 154, 24, 7);
  ctx.fill();
  ctx.strokeStyle = PALETTE.recoveryGreen;
  ctx.lineWidth = 3;
  ctx.stroke();
  ctx.fillStyle = '#1d7a44';
  ctx.font = '700 15px Verdana, sans-serif';
  ctx.textAlign = 'center';
  ctx.fillText('PUMP PRIMED ✓', 929, 504);
}

function paintDistantFleet(ctx, state) {
  const bob = Math.sin(state.time * 1.4) * 2;
  const boost = state.flags.lampLit ? 1.9 : 1.25;
  paintFleetShip(ctx, 418, 348 + bob, 0.86, PALETTE.coral, boost);
  paintFleetShip(ctx, 515, 354 - bob, 0.72, PALETTE.teal, boost - 0.1);
  paintFleetShip(ctx, 745, 346 + bob, 0.92, PALETTE.sun, boost + 0.1);
  paintFleetShip(ctx, 848, 352 - bob, 0.76, '#ff8fb2', boost - 0.05);
}

function paintFestivalStringLights(ctx, state) {
  const x1 = 584;
  const y1 = 88;
  const x2 = 944;
  const y2 = 74;
  ctx.save();
  ctx.strokeStyle = 'rgba(95,60,32,0.75)';
  ctx.lineWidth = 3;
  ctx.beginPath();
  ctx.moveTo(x1, y1);
  ctx.quadraticCurveTo((x1 + x2) / 2, Math.max(y1, y2) + 34, x2, y2);
  ctx.stroke();
  const bulbColors = [PALETTE.festivalGold, '#ff9fc0', '#7ef0e2', '#fff6df', PALETTE.coral];
  for (let i = 0; i <= 10; i += 1) {
    const t = i / 10;
    const x = x1 + (x2 - x1) * t;
    const y = y1 + (y2 - y1) * t + Math.sin(t * Math.PI) * 24 + 4;
    const glow = ctx.createRadialGradient(x, y, 2, x, y, 36);
    glow.addColorStop(0, 'rgba(255,242,190,0.85)');
    glow.addColorStop(0.55, 'rgba(255,240,180,0.35)');
    glow.addColorStop(1, 'rgba(255,240,180,0)');
    ctx.fillStyle = glow;
    ctx.beginPath();
    ctx.arc(x, y, 36, 0, Math.PI * 2);
    ctx.fill();
    ctx.beginPath();
    ctx.arc(x, y, 8.5, 0, Math.PI * 2);
    ctx.fillStyle = bulbColors[i % bulbColors.length];
    ctx.fill();
    ctx.strokeStyle = 'rgba(95,60,32,0.8)';
    ctx.lineWidth = 1.5;
    ctx.stroke();
  }
  ctx.restore();
}

export function paintDockAtDusk(ctx, state) {
  paintDuskSky(ctx, PALETTE.skyTop, PALETTE.skyMid, PALETTE.skyLow);
  paintSeaSparkles(ctx, state, 356);
  paintDistantFleet(ctx, state);
  paintGulls(ctx, state, 9);
  paintLighthouse(ctx, state, state.flags.lampLit);
  paintDockBoards(ctx, state);
  paintDockLanterns(ctx, state, true);
  paintFerryBoat(ctx, state);
  paintTideBell(ctx, state);
  paintSupplyCrate(ctx, state);
  paintGatePumpSign(ctx, state);
  paintBunting(ctx, 60, 120, 560, 90, state.time, 1.9);
  paintFestivalStringLights(ctx, state);
  ctx.fillStyle = '#6d4a26';
  ctx.fillRect(1040, 478, 190, 32);
  ctx.fillStyle = '#fff6df';
  ctx.font = '700 19px Verdana, sans-serif';
  ctx.textAlign = 'center';
  ctx.fillText('STOREHOUSE PATH', 1135, 500);
}

export function paintLampRoom(ctx, state) {
  const wall = ctx.createLinearGradient(0, 0, 0, 548);
  wall.addColorStop(0, '#fffdf0');
  wall.addColorStop(0.6, '#fff8d4');
  wall.addColorStop(1, '#fbe2a6');
  ctx.fillStyle = wall;
  ctx.fillRect(0, 0, 1280, 548);
  const windowGlow = ctx.createLinearGradient(90, 110, 430, 330);
  windowGlow.addColorStop(0, 'rgba(255,248,218,0.75)');
  windowGlow.addColorStop(1, 'rgba(255,248,218,0)');
  ctx.fillStyle = windowGlow;
  ctx.fillRect(90, 110, 420, 240);
  const lensGlow = ctx.createRadialGradient(685, 215, 20, 685, 215, 350);
  lensGlow.addColorStop(0, state.flags.lampLit ? 'rgba(255,246,204,0.52)' : 'rgba(255,246,204,0.16)');
  lensGlow.addColorStop(1, 'rgba(255,243,196,0)');
  ctx.fillStyle = lensGlow;
  ctx.fillRect(385, 0, 600, 500);
  ctx.fillStyle = '#f6dcab';
  ctx.fillRect(0, 470, 1280, 78);
  for (let x = 0; x < 1280; x += 110) {
    ctx.fillStyle = x % 220 === 0 ? '#fbe3b0' : '#f6dcab';
    ctx.fillRect(x, 470, 108, 78);
  }
  ctx.fillStyle = PALETTE.sea;
  roundRectPath(ctx, 90, 110, 250, 210, 18);
  ctx.fill();
  ctx.fillStyle = PALETTE.skyLow;
  ctx.fillRect(90, 110, 250, 96);
  ctx.beginPath();
  ctx.arc(152, 152, 38, 0, Math.PI * 2);
  ctx.fillStyle = 'rgba(255,246,204,0.65)';
  ctx.fill();
  ctx.beginPath();
  ctx.arc(152, 152, 24, 0, Math.PI * 2);
  ctx.fillStyle = PALETTE.sun;
  ctx.fill();
  if (state.flags.lampLit) {
    paintBeamSplash(ctx, 262, 268, 72);
    paintBeamSplash(ctx, 168, 288, 54);
  }
  paintFleetShip(ctx, 272, 252, 0.66, PALETTE.coral, state.flags.lampLit ? 2.0 : 0.5);
  paintFleetShip(ctx, 168, 276, 0.46, PALETTE.teal, state.flags.lampLit ? 1.7 : 0.4);
  ctx.fillStyle = PALETTE.foam;
  ctx.globalAlpha = 0.8;
  ctx.fillRect(120, 268, 34, 3);
  ctx.fillRect(196, 288, 44, 3);
  ctx.fillRect(262, 300, 30, 3);
  ctx.globalAlpha = 1;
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
  paintLampChartBoard(ctx, state);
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
  ctx.fillText('STAIRS', 1175, 444);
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
    ctx.fillStyle = state.flags.lensSooty ? 'rgba(70,70,70,0.55)' : 'rgba(215,246,255,0.6)';
    ctx.fill();
    ctx.strokeStyle = state.flags.lensClean ? '#ffffff' : '#7fa6b5';
    ctx.lineWidth = 4;
    ctx.stroke();
  }
  if (state.flags.flareRecovered) {
    ctx.save();
    ctx.globalAlpha = 0.30;
    ctx.fillStyle = '#3a3a3a';
    ctx.beginPath();
    ctx.arc(cx - 92, cy - 84, 26, Math.PI * 0.8, Math.PI * 1.85);
    ctx.arc(cx - 66, cy - 104, 18, Math.PI * 1.0, Math.PI * 2.0);
    ctx.fill();
    ctx.globalAlpha = 0.9;
    ctx.strokeStyle = '#ffffff';
    ctx.lineWidth = 7;
    ctx.lineCap = 'round';
    ctx.beginPath();
    ctx.arc(cx, cy, 104, Math.PI * 1.15, Math.PI * 1.55);
    ctx.stroke();
    ctx.globalAlpha = 1;
    ctx.restore();
  }
  ctx.beginPath();
  ctx.arc(cx, cy, 28, 0, Math.PI * 2);
  ctx.fillStyle = state.flags.lampLit ? PALETTE.beamCore : '#bfe9ff';
  ctx.fill();
  ctx.beginPath();
  ctx.arc(cx, cy, 14, 0, Math.PI * 2);
  ctx.fillStyle = state.flags.lampLit ? '#fffdf0' : '#e8fbff';
  ctx.fill();
  if (state.flags.lampLit) {
    const beam = ctx.createLinearGradient(cx, cy, 120, cy - 60);
    beam.addColorStop(0, 'rgba(255,246,204,0.88)');
    beam.addColorStop(1, 'rgba(255,246,204,0.06)');
    ctx.fillStyle = beam;
    ctx.beginPath();
    ctx.moveTo(cx - 20, cy - 6);
    ctx.lineTo(104, cy - 104);
    ctx.lineTo(104, cy + 96);
    ctx.lineTo(cx - 20, cy + 10);
    ctx.closePath();
    ctx.fill();
    ctx.fillStyle = 'rgba(255,224,138,0.55)';
    ctx.beginPath();
    ctx.moveTo(cx - 16, cy - 8);
    ctx.lineTo(126, cy - 70);
    ctx.lineTo(126, cy + 44);
    ctx.closePath();
    ctx.fill();
    const windowBeam = ctx.createLinearGradient(cx, cy, 260, 246);
    windowBeam.addColorStop(0, 'rgba(255,250,224,0.92)');
    windowBeam.addColorStop(1, 'rgba(255,250,224,0.34)');
    ctx.fillStyle = windowBeam;
    ctx.beginPath();
    ctx.moveTo(cx - 14, cy - 6);
    ctx.lineTo(258, 214);
    ctx.lineTo(258, 282);
    ctx.closePath();
    ctx.fill();
    ctx.beginPath();
    ctx.arc(262, 246, 24, 0, Math.PI * 2);
    ctx.fillStyle = 'rgba(255,250,224,0.6)';
    ctx.fill();
    paintBeamSplash(ctx, 250, 286, 58);
    ctx.fillStyle = 'rgba(255,243,196,0.35)';
    ctx.beginPath();
    ctx.moveTo(cx + 18, cy + 6);
    ctx.lineTo(1010, cy - 40);
    ctx.lineTo(1010, cy + 60);
    ctx.closePath();
    ctx.fill();
  }
  ctx.fillStyle = PALETTE.ink;
  ctx.font = '700 20px Verdana, sans-serif';
  ctx.textAlign = 'center';
  ctx.fillText('FRESNEL LENS', cx, 74);
  ctx.restore();
}

function paintLampChartBoard(ctx, state) {
  const x = 358;
  const y = 238;
  const w = 188;
  const h = 224;
  ctx.save();
  ctx.fillStyle = PALETTE.paper;
  roundRectPath(ctx, x, y, w, h, 10);
  ctx.fill();
  ctx.strokeStyle = PALETTE.woodDark;
  ctx.lineWidth = 5;
  ctx.stroke();
  ctx.fillStyle = PALETTE.chartInk;
  ctx.font = '700 23px Georgia, serif';
  ctx.textAlign = 'center';
  ctx.fillText('TIDE CHART', x + w / 2, y + 30);
  const cx = x + w / 2;
  const cy = y + 82;
  ctx.strokeStyle = PALETTE.teal;
  ctx.lineWidth = 3;
  ctx.beginPath();
  ctx.arc(cx, cy, 30, 0, Math.PI * 2);
  ctx.stroke();
  const bearings = [40, 95, 150];
  bearings.forEach((bearing) => {
    const angle = (bearing - 90) * Math.PI / 180;
    const done = state.flags.bearingsDone.includes(bearing);
    ctx.strokeStyle = done ? PALETTE.leaf : PALETTE.coral;
    ctx.lineWidth = 5;
    ctx.beginPath();
    ctx.moveTo(cx, cy);
    ctx.lineTo(cx + Math.cos(angle) * 28, cy + Math.sin(angle) * 28);
    ctx.stroke();
  });
  ctx.beginPath();
  ctx.arc(cx, cy, 5, 0, Math.PI * 2);
  ctx.fillStyle = PALETTE.chartInk;
  ctx.fill();
  ctx.font = '700 30px Verdana, sans-serif';
  ctx.textAlign = 'left';
  bearings.forEach((bearing, index) => {
    const done = state.flags.bearingsDone.includes(bearing);
    const isNext = state.flags.bearingsDone.length === index;
    ctx.fillStyle = done ? PALETTE.leaf : (isNext ? PALETTE.coral : PALETTE.chartInk);
    const suffix = done ? '° ✓' : (isNext ? '° NEXT' : '°');
    ctx.fillText(bearing + suffix, x + 22, y + 148 + index * 32);
  });
  ctx.restore();
}

function paintLampDrawer(ctx, state) {
  ctx.save();
  ctx.fillStyle = '#96652f';
  roundRectPath(ctx, 120, 380, 230, 130, 10);
  ctx.fill();
  ctx.strokeStyle = PALETTE.woodDark;
  ctx.lineWidth = 4;
  ctx.stroke();
  ctx.fillStyle = '#b57f47';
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
  ctx.fillStyle = '#46689c';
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
  ctx.fillStyle = '#1f9aa8';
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
  ctx.fillStyle = '#47606e';
  roundRectPath(ctx, 990, 320, 130, 150, 14);
  ctx.fill();
  ctx.fillStyle = state.flags.lampLit ? PALETTE.beamCore : '#c3d6da';
  roundRectPath(ctx, 1006, 338, 98, 96, 10);
  ctx.fill();
  if (state.flags.lampLit) {
    const flameR = (state.flags.flareRecovered ? 25 : 20) + Math.sin(state.time * 7) * 3;
    ctx.beginPath();
    ctx.arc(1055, 386, flameR + 12, 0, Math.PI * 2);
    ctx.fillStyle = 'rgba(255,214,106,0.45)';
    ctx.fill();
    ctx.beginPath();
    ctx.arc(1055, 386, flameR, 0, Math.PI * 2);
    ctx.fillStyle = '#ff9d2e';
    ctx.fill();
    ctx.beginPath();
    ctx.arc(1055, 386, flameR * 0.45, 0, Math.PI * 2);
    ctx.fillStyle = '#fff3ba';
    ctx.fill();
  }
  ctx.fillStyle = '#ffffff';
  ctx.font = '700 17px Verdana, sans-serif';
  ctx.textAlign = 'center';
  ctx.fillText('STORM LAMP', 1055, 334);
  const recovered = state.flags.flareRecovered && state.flags.lampLit;
  ctx.fillStyle = recovered ? PALETTE.recoveryFace : PALETTE.signPaper;
  roundRectPath(ctx, 950, 280, 210, 38, 8);
  ctx.fill();
  ctx.strokeStyle = recovered ? PALETTE.recoveryGreen : PALETTE.woodDark;
  ctx.lineWidth = recovered ? 4 : 3;
  ctx.stroke();
  ctx.fillStyle = state.flags.lensSooty ? '#b03a2e' : (recovered ? '#1d7a44' : PALETTE.chartInk);
  ctx.font = '700 16px Verdana, sans-serif';
  ctx.fillText(
    state.flags.lensSooty ? 'SOOT! CLEAN LENS' : (recovered ? 'FLARE-OUT → RELIT ✓' : 'SOOT → FLARE-OUT'),
    1055,
    305,
  );
  if (recovered) {
    ctx.fillStyle = PALETTE.recoveryGreen;
    ctx.beginPath();
    ctx.arc(1148, 288, 10, 0, Math.PI * 2);
    ctx.fill();
    ctx.fillStyle = '#ffffff';
    ctx.font = '700 13px Verdana, sans-serif';
    ctx.fillText('✓', 1148, 293);
  }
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

function paintFleetShip(ctx, x, y, scale, flagColor, lampBoost = 1) {
  ctx.save();
  ctx.translate(x, y);
  ctx.scale(scale, scale);
  ctx.fillStyle = '#7c5636';
  ctx.beginPath();
  ctx.moveTo(-52, 0);
  ctx.lineTo(52, 0);
  ctx.lineTo(38, 22);
  ctx.lineTo(-38, 22);
  ctx.closePath();
  ctx.fill();
  ctx.fillStyle = PALETTE.ferryCream;
  ctx.fillRect(-50, 3, 100, 5);
  ctx.strokeStyle = '#3a2614';
  ctx.lineWidth = 5;
  ctx.beginPath();
  ctx.moveTo(0, 0);
  ctx.lineTo(0, -64);
  ctx.stroke();
  ctx.fillStyle = PALETTE.sailBright;
  ctx.beginPath();
  ctx.moveTo(4, -62);
  ctx.lineTo(4, -8);
  ctx.lineTo(42, -8);
  ctx.closePath();
  ctx.fill();
  ctx.fillStyle = 'rgba(255,233,168,0.55)';
  ctx.beginPath();
  ctx.moveTo(4, -62);
  ctx.lineTo(4, -8);
  ctx.lineTo(20, -8);
  ctx.closePath();
  ctx.fill();
  ctx.fillStyle = flagColor;
  ctx.beginPath();
  ctx.moveTo(0, -64);
  ctx.lineTo(40, -54);
  ctx.lineTo(0, -44);
  ctx.closePath();
  ctx.fill();
  ctx.beginPath();
  ctx.arc(-40, -6, 20 + 11 * lampBoost, 0, Math.PI * 2);
  ctx.fillStyle = 'rgba(255,236,175,0.62)';
  ctx.fill();
  ctx.beginPath();
  ctx.arc(-40, -6, 8 + 3 * lampBoost, 0, Math.PI * 2);
  ctx.fillStyle = PALETTE.fleetLamp;
  ctx.fill();
  ctx.beginPath();
  ctx.arc(34, -4, 6.5 + 2.6 * lampBoost, 0, Math.PI * 2);
  ctx.fill();
  ctx.beginPath();
  ctx.arc(2, -30, 5 + 2.2 * lampBoost, 0, Math.PI * 2);
  ctx.fill();
  ctx.globalAlpha = 0.65;
  ctx.fillStyle = PALETTE.reflectionGold;
  ctx.fillRect(-48, 24, 20, 4);
  ctx.fillRect(24, 26, 18, 4);
  ctx.globalAlpha = 1;
  ctx.strokeStyle = 'rgba(255,255,255,0.75)';
  ctx.lineWidth = 3;
  ctx.beginPath();
  ctx.moveTo(-58, 26);
  ctx.quadraticCurveTo(-30, 31, -4, 26);
  ctx.moveTo(8, 28);
  ctx.quadraticCurveTo(34, 32, 58, 27);
  ctx.stroke();
  ctx.restore();
}

export function paintFleetHomecoming(ctx, state) {
  const sky = ctx.createLinearGradient(0, 0, 0, 548);
  sky.addColorStop(0, '#fbfffc');
  sky.addColorStop(0.5, '#fffff6');
  sky.addColorStop(1, '#fffbe0');
  ctx.fillStyle = sky;
  ctx.fillRect(0, 0, 1280, 548);
  ctx.beginPath();
  ctx.arc(640, 296, 400, 0, Math.PI * 2);
  ctx.fillStyle = 'rgba(255,248,210,0.62)';
  ctx.fill();
  ctx.beginPath();
  ctx.arc(640, 296, 298, 0, Math.PI * 2);
  ctx.fillStyle = 'rgba(255,246,204,0.88)';
  ctx.fill();
  ctx.beginPath();
  ctx.arc(640, 296, 190, 0, Math.PI * 2);
  ctx.fillStyle = '#fffef6';
  ctx.fill();
  ctx.beginPath();
  ctx.arc(640, 296, 110, 0, Math.PI * 2);
  ctx.fillStyle = '#ffffff';
  ctx.fill();
  paintFireworks(ctx, state);
  paintSeaSparkles(ctx, state, 330);
  paintFireworkReflections(ctx, state);
  paintGlintColumn(ctx, state, 330, 640);
  paintGulls(ctx, state, 9);
  paintLighthouse(ctx, state, true);
  paintFleetBeamSweep(ctx, state);
  const lamps = fleetLampSequence(state);
  paintFleetShip(ctx, 170, 396, 2.2, PALETTE.coral, lamps[0]);
  paintFleetShip(ctx, 330, 418, 1.8, PALETTE.teal, lamps[1]);
  paintFleetShip(ctx, 490, 384, 2.4, PALETTE.sun, lamps[2]);
  paintFleetShip(ctx, 660, 420, 1.9, '#ff8fb2', lamps[3]);
  paintFleetShip(ctx, 800, 394, 2.1, PALETTE.leaf, lamps[4]);
  paintFleetShip(ctx, 915, 422, 1.55, PALETTE.coral, lamps[5]);
  paintBunting(ctx, 170, 262, 490, 238, state.time, 1.6);
  paintBunting(ctx, 490, 238, 800, 268, state.time, 1.6);
  ctx.fillStyle = '#fff3d0';
  ctx.fillRect(0, 470, 1280, 78);
  ctx.fillStyle = 'rgba(255,255,255,0.65)';
  ctx.fillRect(0, 470, 1280, 6);
  paintDockLanterns(ctx, state, true);
  paintCelebrationCrowd(ctx, state);
  paintBunting(ctx, 60, 120, 620, 80, state.time, 1.45);
  paintBunting(ctx, 640, 80, 1220, 130, state.time, 1.45);
}

const FIREWORK_BURSTS = [
  { x: 884, y: 148, r: 92, color: '#ff7a59', phase: 0.4 },
  { x: 1124, y: 232, r: 66, color: '#ffdd7d', phase: 2.1 },
  { x: 796, y: 298, r: 54, color: '#ff8fb2', phase: 4.0 },
  { x: 1206, y: 120, r: 50, color: '#2fc2cf', phase: 5.3 },
  { x: 762, y: 108, r: 52, color: '#ffdd7d', phase: 1.2 },
];

function paintFireworks(ctx, state) {
  const bursts = FIREWORK_BURSTS;
  ctx.save();
  for (const burst of bursts) {
    const glow = ctx.createRadialGradient(burst.x, burst.y, 4, burst.x, burst.y, burst.r * 2.3);
    glow.addColorStop(0, 'rgba(255,252,230,0.8)');
    glow.addColorStop(0.5, 'rgba(255,250,220,0.4)');
    glow.addColorStop(1, 'rgba(255,250,220,0)');
    ctx.fillStyle = glow;
    ctx.beginPath();
    ctx.arc(burst.x, burst.y, burst.r * 2.3, 0, Math.PI * 2);
    ctx.fill();
    const twinkle = 0.82 + 0.18 * Math.sin(state.time * 3.1 + burst.phase);
    ctx.globalAlpha = twinkle;
    ctx.strokeStyle = burst.color;
    ctx.lineWidth = 5;
    ctx.lineCap = 'round';
    for (let i = 0; i < 16; i += 1) {
      const angle = (i / 16) * Math.PI * 2 + burst.phase * 0.1;
      const inner = burst.r * 0.32;
      const outer = burst.r * (i % 2 === 0 ? 1 : 0.78);
      ctx.beginPath();
      ctx.moveTo(burst.x + Math.cos(angle) * inner, burst.y + Math.sin(angle) * inner);
      ctx.lineTo(burst.x + Math.cos(angle) * outer, burst.y + Math.sin(angle) * outer);
      ctx.stroke();
      ctx.beginPath();
      ctx.arc(burst.x + Math.cos(angle) * outer, burst.y + Math.sin(angle) * outer, 4.5, 0, Math.PI * 2);
      ctx.fillStyle = '#fffbef';
      ctx.fill();
    }
    ctx.strokeStyle = PALETTE.fireworkGold;
    ctx.lineWidth = 3;
    ctx.beginPath();
    ctx.arc(burst.x, burst.y, burst.r * 0.55, 0, Math.PI * 2);
    ctx.stroke();
    ctx.fillStyle = burst.color;
    for (let i = 0; i < 7; i += 1) {
      const sx = burst.x - burst.r * 0.6 + i * burst.r * 0.2;
      const sy = burst.y + burst.r * 0.9 + ((i * 13) % 17);
      ctx.beginPath();
      ctx.arc(sx, sy, 3, 0, Math.PI * 2);
      ctx.fill();
    }
    ctx.globalAlpha = 1;
  }
  ctx.restore();
}

function paintFireworkReflections(ctx, state) {
  ctx.save();
  for (const burst of FIREWORK_BURSTS) {
    for (let i = 0; i < 11; i += 1) {
      const y = 340 + i * 12;
      if (y > 466) break;
      const wobble = Math.sin(state.time * 2.2 + i * 1.9 + burst.phase) * 20;
      const w = burst.r * (0.72 + i * 0.09);
      ctx.globalAlpha = 0.52 - i * 0.03;
      ctx.fillStyle = burst.color;
      ctx.fillRect(burst.x + wobble - w / 2, y, w, 5.5);
      ctx.globalAlpha *= 0.7;
      ctx.fillStyle = '#fffef4';
      ctx.fillRect(burst.x + wobble - w / 4, y + 1, w / 2, 2.5);
    }
  }
  const lanternXs = [170, 330, 490, 660, 800, 915];
  for (const lx of lanternXs) {
    for (let i = 0; i < 7; i += 1) {
      const y = 424 + i * 7;
      if (y > 468) break;
      ctx.globalAlpha = 0.55 - i * 0.06;
      ctx.fillStyle = PALETTE.reflectionGold;
      ctx.fillRect(lx - 26 + Math.sin(state.time * 2 + i) * 6, y, 52 - i * 4, 4);
    }
  }
  ctx.restore();
  ctx.globalAlpha = 1;
}

function paintFleetBeamSweep(ctx, state) {
  const sweep = Math.sin(state.time * 0.9) * 26;
  const beam = ctx.createLinearGradient(966, 104, 240, 400);
  beam.addColorStop(0, 'rgba(255,248,214,0.72)');
  beam.addColorStop(1, 'rgba(255,248,214,0.10)');
  ctx.save();
  ctx.fillStyle = beam;
  ctx.beginPath();
  ctx.moveTo(966, 90);
  ctx.lineTo(180, 316 + sweep);
  ctx.lineTo(180, 466 + sweep);
  ctx.lineTo(966, 124);
  ctx.closePath();
  ctx.fill();
  paintBeamSplash(ctx, 490, 408, 150);
  paintBeamSplash(ctx, 800, 414, 140);
  ctx.restore();
}

function paintDockLanterns(ctx, state, festival = false) {
  const posts = festival ? [110, 250, 340, 660, 760, 900, 1020] : [110, 250, 340, 660, 760, 900];
  const flicker = 0.92 + 0.08 * Math.sin(state.time * 5.3);
  for (const x of posts) {
    ctx.fillStyle = '#8a5a34';
    ctx.fillRect(x - 3, 468, 7, 64);
    ctx.beginPath();
    ctx.arc(x, 456, 72 * flicker, 0, Math.PI * 2);
    ctx.fillStyle = 'rgba(255,238,182,0.68)';
    ctx.fill();
    ctx.beginPath();
    ctx.arc(x, 456, 42 * flicker, 0, Math.PI * 2);
    ctx.fillStyle = 'rgba(255,246,204,0.72)';
    ctx.fill();
    ctx.beginPath();
    ctx.arc(x, 456, 20, 0, Math.PI * 2);
    ctx.fillStyle = PALETTE.celebrationGlow;
    ctx.fill();
    ctx.beginPath();
    ctx.arc(x, 456, 9, 0, Math.PI * 2);
    ctx.fillStyle = '#fffef6';
    ctx.fill();
    ctx.fillStyle = 'rgba(255,233,168,0.5)';
    ctx.fillRect(x - 14, 500, 28, 4);
    ctx.fillRect(x - 9, 512, 18, 3);
  }
}

function paintCelebrationCrowd(ctx, state) {
  const figures = [100, 180, 265, 365, 815, 900, 980, 1060, 1140, 1215];
  ctx.save();
  for (let i = 0; i < figures.length; i += 1) {
    const x = figures[i];
    const coat = PALETTE.crowdCoats[i % PALETTE.crowdCoats.length];
    const bounce = Math.abs(Math.sin(state.time * 3 + i * 1.7)) * 4;
    const feet = 544 - bounce;
    ctx.fillStyle = 'rgba(23,48,60,0.18)';
    ctx.beginPath();
    ctx.ellipse(x, feet + 5, 24, 7, 0, 0, Math.PI * 2);
    ctx.fill();
    ctx.strokeStyle = coat;
    ctx.lineWidth = 9;
    ctx.lineCap = 'round';
    ctx.beginPath();
    ctx.moveTo(x, feet - 42);
    ctx.lineTo(x - 21, feet - 64);
    ctx.moveTo(x, feet - 42);
    ctx.lineTo(x + 22, feet - 68);
    ctx.stroke();
    ctx.fillStyle = coat;
    ctx.beginPath();
    ctx.moveTo(x - 15, feet);
    ctx.quadraticCurveTo(x - 18, feet - 48, x - 8, feet - 58);
    ctx.lineTo(x + 8, feet - 58);
    ctx.quadraticCurveTo(x + 18, feet - 48, x + 15, feet);
    ctx.closePath();
    ctx.fill();
    ctx.fillStyle = 'rgba(255,255,255,0.35)';
    ctx.fillRect(x - 3, feet - 56, 6, 52);
    ctx.beginPath();
    ctx.arc(x, feet - 68, 11, 0, Math.PI * 2);
    ctx.fillStyle = '#f2c79b';
    ctx.fill();
    ctx.beginPath();
    ctx.arc(x, feet - 73, 11, Math.PI, Math.PI * 2);
    ctx.fillStyle = i % 2 === 0 ? PALETTE.coral : PALETTE.teal;
    ctx.fill();
    ctx.beginPath();
    ctx.arc(x + 24, feet - 72, 16, 0, Math.PI * 2);
    ctx.fillStyle = 'rgba(255,232,158,0.60)';
    ctx.fill();
    ctx.beginPath();
    ctx.arc(x + 24, feet - 72, 6, 0, Math.PI * 2);
    ctx.fillStyle = PALETTE.fleetLamp;
    ctx.fill();
  }
  ctx.restore();
}

function paintRescueLanternRow(ctx, state) {
  const posts = [60, 420, 560, 830, 1120, 1220];
  for (const x of posts) {
    const glow = ctx.createRadialGradient(x, 452, 4, x, 452, 64);
    glow.addColorStop(0, 'rgba(255,233,168,0.8)');
    glow.addColorStop(1, 'rgba(255,233,168,0)');
    ctx.fillStyle = glow;
    ctx.beginPath();
    ctx.arc(x, 452, 64, 0, Math.PI * 2);
    ctx.fill();
    ctx.fillStyle = '#8a5a34';
    ctx.fillRect(x - 3, 462, 6, 58);
    ctx.beginPath();
    ctx.arc(x, 452, 11, 0, Math.PI * 2);
    ctx.fillStyle = PALETTE.rescueGlow;
    ctx.fill();
    ctx.beginPath();
    ctx.arc(x, 452, 5, 0, Math.PI * 2);
    ctx.fillStyle = '#fffef6';
    ctx.fill();
  }
}

export function paintDarkDawn(ctx, state) {
  const sky = ctx.createLinearGradient(0, 0, 0, 548);
  sky.addColorStop(0, PALETTE.dawnGreyTop);
  sky.addColorStop(0.55, PALETTE.dawnGreyMid);
  sky.addColorStop(1, PALETTE.dawnGreyLow);
  ctx.fillStyle = sky;
  ctx.fillRect(0, 0, 1280, 548);
  ctx.beginPath();
  ctx.arc(640, 296, 292, 0, Math.PI * 2);
  ctx.fillStyle = 'rgba(255,248,218,0.72)';
  ctx.fill();
  ctx.beginPath();
  ctx.arc(640, 296, 196, 0, Math.PI * 2);
  ctx.fillStyle = 'rgba(255,250,224,0.85)';
  ctx.fill();
  ctx.beginPath();
  ctx.arc(640, 296, 120, 0, Math.PI * 2);
  ctx.fillStyle = PALETTE.dawnSun;
  ctx.fill();
  ctx.fillStyle = PALETTE.dawnSea;
  ctx.fillRect(0, 340, 1280, 130);
  ctx.fillStyle = 'rgba(255,255,255,0.7)';
  ctx.fillRect(0, 340, 1280, 6);
  paintSeaSparkles(ctx, state, 352);
  paintGlintColumn(ctx, state, 352, 640);
  paintFleetShip(ctx, 220, 398, 1.3, PALETTE.dawnSail, 1.8);
  paintFleetShip(ctx, 420, 412, 1.08, '#eef2e4', 1.6);
  paintFleetShip(ctx, 640, 394, 1.42, PALETTE.dawnSail, 2.0);
  paintFleetShip(ctx, 830, 410, 1.14, '#eef2e4', 1.7);
  paintBeamSplash(ctx, 640, 420, 130);
  paintBeamSplash(ctx, 220, 420, 96);
  paintGulls(ctx, state);
  paintLighthouse(ctx, state, false);
  const lanternGlow = ctx.createRadialGradient(486, 437, 8, 486, 437, 210);
  lanternGlow.addColorStop(0, 'rgba(255,224,138,0.62)');
  lanternGlow.addColorStop(1, 'rgba(255,224,138,0)');
  ctx.fillStyle = lanternGlow;
  ctx.beginPath();
  ctx.arc(486, 437, 210, 0, Math.PI * 2);
  ctx.fill();
  ctx.fillStyle = '#f6e3b4';
  ctx.fillRect(0, 470, 1280, 78);
  paintDockLanterns(ctx, state, true);
  paintRescueLanternRow(ctx, state);
  ctx.fillStyle = 'rgba(255,255,255,0.55)';
  ctx.fillRect(0, 470, 1280, 6);
}
