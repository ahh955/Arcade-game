// Player render: the night guard — a satpam with a cap, a flashlight
// cone toward the mouse, and a hurt flash. The cone shows the aim.
import { PLAYER_RADIUS } from '../config.js';

export function drawPlayer(ctx, state) {
  const p = state.player;
  if (p.invuln > 0 && Math.floor(state.time * 12) % 2 === 0) return; // blink while invulnerable
  // Flashlight cone toward the aim.
  const ang = Math.atan2(p.aimY - p.y, p.aimX - p.x);
  ctx.save();
  ctx.globalAlpha = 0.10;
  ctx.fillStyle = '#ffe066';
  ctx.beginPath();
  ctx.moveTo(p.x, p.y);
  ctx.arc(p.x, p.y, 190, ang - 0.28, ang + 0.28);
  ctx.closePath(); ctx.fill();
  ctx.restore();
  // Body.
  ctx.fillStyle = p.flash > 0 ? '#ffffff' : '#2a9d8f';
  ctx.beginPath(); ctx.arc(p.x, p.y, PLAYER_RADIUS, 0, Math.PI * 2); ctx.fill();
  ctx.strokeStyle = '#e9f5ec'; ctx.lineWidth = 2;
  ctx.stroke();
  // Cap.
  ctx.fillStyle = '#1d3557';
  ctx.beginPath(); ctx.arc(p.x, p.y - 4, 11, Math.PI, 0); ctx.fill();
  ctx.fillRect(p.x - 11, p.y - 6, 22, 3);
  // Eyes toward the aim.
  const ex = Math.cos(ang) * 5, ey = Math.sin(ang) * 5;
  ctx.fillStyle = '#fff';
  ctx.beginPath(); ctx.arc(p.x - 5 + ex, p.y + ey, 3, 0, Math.PI * 2); ctx.fill();
  ctx.beginPath(); ctx.arc(p.x + 5 + ex, p.y + ey, 3, 0, Math.PI * 2); ctx.fill();
  ctx.fillStyle = '#111';
  ctx.beginPath(); ctx.arc(p.x - 5 + ex * 1.6, p.y + ey * 1.6, 1.5, 0, Math.PI * 2); ctx.fill();
  ctx.beginPath(); ctx.arc(p.x + 5 + ex * 1.6, p.y + ey * 1.6, 1.5, 0, Math.PI * 2); ctx.fill();
  // Gun (ketapel) toward the aim.
  ctx.strokeStyle = '#8d6b3f'; ctx.lineWidth = 4;
  ctx.beginPath();
  ctx.moveTo(p.x + Math.cos(ang) * 12, p.y + Math.sin(ang) * 12);
  ctx.lineTo(p.x + Math.cos(ang) * 24, p.y + Math.sin(ang) * 24);
  ctx.stroke();
}
