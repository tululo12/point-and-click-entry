// actors.js — Nara in her yellow coat and Miro by his ferry.
// One job: draw both people so their silhouettes read at a glance,
// and move Nara with a walk that answers the click at once.

import { PALETTE, clamp } from './config.js';

export function walkHeroTo(state, x, y) {
  state.hero.tx = clamp(x, 60, 1220);
  state.hero.ty = clamp(y, 430, 505);
  state.hero.walking = true;
  state.hero.face = state.hero.tx >= state.hero.x ? 1 : -1;
}

export function updateHeroWalk(state, dt) {
  const hero = state.hero;
  if (!hero.walking) return false;
  const dx = hero.tx - hero.x;
  const dy = hero.ty - hero.y;
  const dist = Math.hypot(dx, dy);
  const step = 300 * dt;
  if (dist <= step || dist < 2) {
    hero.x = hero.tx;
    hero.y = hero.ty;
    hero.walking = false;
    return true;
  }
  hero.x += (dx / dist) * step;
  hero.y += (dy / dist) * step;
  hero.step += dt * 11;
  hero.face = dx >= 0 ? 1 : -1;
  return false;
}

export function drawWalkDestination(ctx, state) {
  if (!state.hero.walking) return;
  const pulse = 1 + Math.sin(state.time * 8) * 0.15;
  ctx.save();
  ctx.strokeStyle = '#ffffff';
  ctx.lineWidth = 4;
  ctx.beginPath();
  ctx.ellipse(state.hero.tx, state.hero.ty + 4, 26 * pulse, 9 * pulse, 0, 0, Math.PI * 2);
  ctx.stroke();
  ctx.strokeStyle = PALETTE.sun;
  ctx.beginPath();
  ctx.moveTo(state.hero.tx, state.hero.ty - 18);
  ctx.lineTo(state.hero.tx, state.hero.ty + 2);
  ctx.stroke();
  ctx.restore();
}

export function drawNara(ctx, state) {
  const hero = state.hero;
  const bob = hero.walking ? Math.abs(Math.sin(hero.step)) * 5 : Math.sin(state.time * 2) * 1.5;
  const legSwing = hero.walking ? Math.sin(hero.step) * 16 : 0;
  const x = hero.x;
  const feet = hero.y;
  ctx.save();
  ctx.fillStyle = 'rgba(23,48,60,0.25)';
  ctx.beginPath();
  ctx.ellipse(x, feet + 6, 52, 12, 0, 0, Math.PI * 2);
  ctx.fill();
  ctx.translate(x, feet - bob);
  const heroScale = state.ending ? 1.34 : 1.14;
  ctx.scale(hero.face * heroScale, heroScale);
  ctx.strokeStyle = '#31424d';
  ctx.lineWidth = 13;
  ctx.lineCap = 'round';
  ctx.beginPath();
  ctx.moveTo(-6, -52);
  ctx.lineTo(-8 + legSwing, -4);
  ctx.moveTo(8, -52);
  ctx.lineTo(10 - legSwing, -4);
  ctx.stroke();
  ctx.fillStyle = '#31424d';
  ctx.fillRect(-20 + legSwing, -12, 26, 11);
  ctx.fillRect(0 - legSwing, -12, 26, 11);
  const coat = ctx.createLinearGradient(0, -150, 0, -45);
  coat.addColorStop(0, PALETTE.naraCoat);
  coat.addColorStop(1, PALETTE.naraCoatShade);
  ctx.fillStyle = coat;
  ctx.beginPath();
  ctx.moveTo(-30, -58);
  ctx.quadraticCurveTo(-34, -118, -16, -140);
  ctx.lineTo(20, -140);
  ctx.quadraticCurveTo(34, -112, 30, -58);
  ctx.closePath();
  ctx.fill();
  ctx.strokeStyle = '#9a6500';
  ctx.lineWidth = 3;
  ctx.stroke();
  ctx.strokeStyle = PALETTE.naraCoatShade;
  ctx.lineWidth = 11;
  ctx.beginPath();
  ctx.moveTo(20, -128);
  ctx.lineTo(42, -92);
  ctx.stroke();
  ctx.beginPath();
  ctx.arc(6, -158, 21, 0, Math.PI * 2);
  ctx.fillStyle = '#f2c79b';
  ctx.fill();
  ctx.fillStyle = '#5a3a22';
  ctx.beginPath();
  ctx.arc(2, -168, 21, Math.PI * 0.95, Math.PI * 2.05);
  ctx.fill();
  ctx.fillRect(-22, -172, 10, 42);
  drawHandLantern(ctx, 52, -86, state.time);
  ctx.restore();
}

function drawHandLantern(ctx, x, y, time) {
  ctx.save();
  const halo = ctx.createRadialGradient(x, y - 3, 4, x, y - 3, 56);
  halo.addColorStop(0, 'rgba(255,224,138,0.55)');
  halo.addColorStop(1, 'rgba(255,224,138,0)');
  ctx.fillStyle = halo;
  ctx.beginPath();
  ctx.arc(x, y - 3, 56, 0, Math.PI * 2);
  ctx.fill();
  ctx.strokeStyle = PALETTE.ink;
  ctx.lineWidth = 3;
  ctx.beginPath();
  ctx.moveTo(x - 10, y - 16);
  ctx.quadraticCurveTo(x, y - 28, x + 10, y - 16);
  ctx.stroke();
  ctx.fillStyle = '#ffe9a8';
  ctx.fillRect(x - 11, y - 16, 22, 26);
  ctx.strokeRect(x - 11, y - 16, 22, 26);
  ctx.beginPath();
  ctx.arc(x, y - 3, 5 + Math.sin(time * 6) * 1, 0, Math.PI * 2);
  ctx.fillStyle = '#ff9d2e';
  ctx.fill();
  ctx.strokeStyle = 'rgba(255,255,255,0.65)';
  ctx.lineWidth = 3;
  ctx.beginPath();
  ctx.moveTo(x + 4, y - 20);
  ctx.quadraticCurveTo(x + 14, y - 36, x + 6, y - 52);
  ctx.stroke();
  ctx.restore();
}

function drawCompassGlint(ctx, x, y, time) {
  const pulse = 0.75 + 0.25 * Math.sin(time * 4.2);
  const r = 16 * pulse;
  ctx.save();
  ctx.fillStyle = PALETTE.glintGold;
  ctx.beginPath();
  ctx.moveTo(x, y - r);
  ctx.lineTo(x + r * 0.28, y - r * 0.28);
  ctx.lineTo(x + r, y);
  ctx.lineTo(x + r * 0.28, y + r * 0.28);
  ctx.lineTo(x, y + r);
  ctx.lineTo(x - r * 0.28, y + r * 0.28);
  ctx.lineTo(x - r, y);
  ctx.lineTo(x - r * 0.28, y - r * 0.28);
  ctx.closePath();
  ctx.fill();
  ctx.beginPath();
  ctx.arc(x, y, 3.2, 0, Math.PI * 2);
  ctx.fillStyle = '#ffffff';
  ctx.fill();
  ctx.restore();
}

export function drawWren(ctx, x, feet, state, scale = 0.92) {
  const sway = Math.sin(state.time * 1.9 + 1.2) * 1.6;
  const wave = Math.sin(state.time * 2.6) * 6;
  ctx.save();
  ctx.fillStyle = 'rgba(23,48,60,0.25)';
  ctx.beginPath();
  ctx.ellipse(x, feet + 5, 38 * scale, 9 * scale, 0, 0, Math.PI * 2);
  ctx.fill();
  ctx.translate(x, feet + sway * 0.2);
  ctx.scale(scale, scale);
  ctx.strokeStyle = '#27404d';
  ctx.lineWidth = 12;
  ctx.lineCap = 'round';
  ctx.beginPath();
  ctx.moveTo(-6, -50);
  ctx.lineTo(-8, -4);
  ctx.moveTo(8, -50);
  ctx.lineTo(11, -4);
  ctx.stroke();
  const coat = ctx.createLinearGradient(0, -138, 0, -44);
  coat.addColorStop(0, PALETTE.wrenCoat);
  coat.addColorStop(1, '#177e89');
  ctx.fillStyle = coat;
  ctx.beginPath();
  ctx.moveTo(-28, -48);
  ctx.quadraticCurveTo(-32, -112, -15, -134);
  ctx.lineTo(19, -134);
  ctx.quadraticCurveTo(32, -108, 28, -48);
  ctx.closePath();
  ctx.fill();
  ctx.strokeStyle = '#0f5b63';
  ctx.lineWidth = 3;
  ctx.stroke();
  ctx.fillStyle = PALETTE.sun;
  ctx.fillRect(-28, -66, 56, 8);
  ctx.strokeStyle = PALETTE.wrenCoat;
  ctx.lineWidth = 10;
  ctx.beginPath();
  ctx.moveTo(18, -122);
  ctx.lineTo(40, -140 + wave * 0.4);
  ctx.stroke();
  ctx.strokeStyle = PALETTE.woodDark;
  ctx.lineWidth = 4;
  ctx.beginPath();
  ctx.moveTo(42, -104);
  ctx.lineTo(42, -176);
  ctx.stroke();
  ctx.fillStyle = PALETTE.coral;
  ctx.beginPath();
  ctx.moveTo(42, -176);
  ctx.lineTo(82, -166 + wave * 0.3);
  ctx.lineTo(42, -154);
  ctx.closePath();
  ctx.fill();
  ctx.beginPath();
  ctx.arc(3, -152, 19, 0, Math.PI * 2);
  ctx.fillStyle = '#e8b98a';
  ctx.fill();
  ctx.fillStyle = PALETTE.wrenCap;
  ctx.beginPath();
  ctx.arc(3, -160, 19, Math.PI, Math.PI * 2);
  ctx.fill();
  ctx.fillRect(-18, -164, 42, 7);
  ctx.fillStyle = '#5a3a22';
  ctx.fillRect(-16, -150, 7, 26);
  ctx.restore();
}

export function drawMiro(ctx, x, feet, state, holdingCompass, scale = 1) {
  const sway = Math.sin(state.time * 1.6) * 2;
  ctx.save();
  ctx.fillStyle = 'rgba(23,48,60,0.25)';
  ctx.beginPath();
  ctx.ellipse(x, feet + 6, 42 * scale, 10 * scale, 0, 0, Math.PI * 2);
  ctx.fill();
  ctx.translate(x, feet + sway * 0.2);
  ctx.scale(scale, scale);
  ctx.strokeStyle = '#22303c';
  ctx.lineWidth = 13;
  ctx.lineCap = 'round';
  ctx.beginPath();
  ctx.moveTo(-7, -54);
  ctx.lineTo(-9, -4);
  ctx.moveTo(9, -54);
  ctx.lineTo(12, -4);
  ctx.stroke();
  ctx.fillStyle = PALETTE.miroCoat;
  ctx.beginPath();
  ctx.moveTo(-31, -50);
  ctx.quadraticCurveTo(-35, -120, -17, -142);
  ctx.lineTo(21, -142);
  ctx.quadraticCurveTo(35, -114, 31, -50);
  ctx.closePath();
  ctx.fill();
  ctx.strokeStyle = '#1d3557';
  ctx.lineWidth = 3;
  ctx.stroke();
  ctx.strokeStyle = PALETTE.miroCoat;
  ctx.lineWidth = 11;
  ctx.beginPath();
  ctx.moveTo(20, -128);
  ctx.lineTo(44, -100);
  ctx.stroke();
  ctx.beginPath();
  ctx.arc(4, -160, 21, 0, Math.PI * 2);
  ctx.fillStyle = '#d99e6f';
  ctx.fill();
  ctx.fillStyle = '#e8e8e8';
  ctx.beginPath();
  ctx.arc(4, -146, 15, 0, Math.PI);
  ctx.fill();
  ctx.fillStyle = '#31517d';
  ctx.fillRect(-19, -184, 46, 10);
  ctx.beginPath();
  ctx.arc(4, -176, 17, Math.PI, Math.PI * 2);
  ctx.fill();
  if (holdingCompass) {
    ctx.beginPath();
    ctx.arc(50, -96, 23, 0, Math.PI * 2);
    ctx.fillStyle = PALETTE.brass;
    ctx.fill();
    ctx.beginPath();
    ctx.arc(50, -96, 14, 0, Math.PI * 2);
    ctx.fillStyle = PALETTE.paper;
    ctx.fill();
    ctx.strokeStyle = PALETTE.lighthouseRed;
    ctx.lineWidth = 3.5;
    ctx.beginPath();
    ctx.moveTo(50, -96);
    ctx.lineTo(59, -105);
    ctx.stroke();
    drawCompassGlint(ctx, 68, -114, state.time);
  }
  ctx.restore();
}
