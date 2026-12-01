// Background: the night market at midnight — dark sky, string lights,
// rooftops, stall awnings, and the arena floor. All drawn, no images.
import { ARENA, STALL_Y } from '../config.js';
import { skylinePoints } from '../world/arena.js';

const LIGHTS = ['#ffd60a', '#ff5d8f', '#4cc9f0', '#80ed99', '#ff9f1c'];

export function drawBackground(ctx, state) {
  const { width: W, height: H } = ctx.canvas;
  // Sky gradient.
  const sky = ctx.createLinearGradient(0, 0, 0, H);
  sky.addColorStop(0, '#160b2e');
  sky.addColorStop(0.55, '#2a1245');
  sky.addColorStop(1, '#0b0714');
  ctx.fillStyle = sky;
  ctx.fillRect(0, 0, W, H);
  // Stars.
  ctx.fillStyle = 'rgba(255,255,255,0.7)';
  for (let i = 0; i < 60; i++) {
    const x = (i * 211) % W, y = (i * 97) % 130;
    ctx.globalAlpha = 0.3 + ((i * 13) % 10) / 18;
    ctx.fillRect(x, y, 2, 2);
  }
  ctx.globalAlpha = 1;
  // Moon — clear of the HUD's top-right wave readout.
  ctx.fillStyle = '#fff3b0';
  ctx.beginPath(); ctx.arc(980, 58, 30, 0, Math.PI * 2); ctx.fill();
  ctx.fillStyle = '#e9d8a6';
  ctx.beginPath(); ctx.arc(970, 50, 8, 0, Math.PI * 2); ctx.fill();
  ctx.beginPath(); ctx.arc(990, 68, 5, 0, Math.PI * 2); ctx.fill();
  // Rooftops.
  ctx.fillStyle = '#1d0f33';
  for (const r of skylinePoints()) {
    ctx.fillRect(r.x, 96 - r.h, r.w, r.h);
  }
  // String lights across the top of the arena.
  for (let i = 0; i < 26; i++) {
    const x = 40 + i * 48;
    const y = 96 + Math.sin(i * 0.9) * 8;
    ctx.fillStyle = LIGHTS[i % LIGHTS.length];
    ctx.beginPath(); ctx.arc(x, y, 4, 0, Math.PI * 2); ctx.fill();
  }
  // Arena floor.
  ctx.fillStyle = '#241a38';
  ctx.fillRect(ARENA.x, ARENA.y, ARENA.w, ARENA.h);
  ctx.strokeStyle = 'rgba(255,214,10,0.35)';
  ctx.lineWidth = 2;
  ctx.strokeRect(ARENA.x, ARENA.y, ARENA.w, ARENA.h);
  // Cobble dots.
  ctx.fillStyle = 'rgba(255,255,255,0.05)';
  for (let i = 0; i < 90; i++) {
    const x = ARENA.x + ((i * 137) % ARENA.w);
    const y = ARENA.y + ((i * 89) % ARENA.h);
    ctx.fillRect(x, y, 3, 3);
  }
  // Stall row ground line.
  ctx.fillStyle = '#31244d';
  ctx.fillRect(0, STALL_Y + 34, W, H - STALL_Y - 34);
}
