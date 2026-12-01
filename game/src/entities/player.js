// Player movement + firing. The player always moves in real time (the
// twist freezes the WORLD, never the player); firing uses the weapon
// table and aims at the mouse.
import { ARENA, PLAYER_RADIUS, PLAYER_SPEED } from '../config.js';
import { WEAPON_BY_ID } from '../data/weaponData.js';

export function updatePlayer(state, input, dt, audio) {
  const p = state.player;
  const mv = input.moveVector();
  p.vx = mv.x * PLAYER_SPEED;
  p.vy = mv.y * PLAYER_SPEED;
  p.x = Math.min(ARENA.x + ARENA.w - PLAYER_RADIUS, Math.max(ARENA.x + PLAYER_RADIUS, p.x + p.vx * dt));
  p.y = Math.min(ARENA.y + ARENA.h - PLAYER_RADIUS, Math.max(ARENA.y + PLAYER_RADIUS, p.y + p.vy * dt));
  const speed = Math.hypot(p.vx, p.vy);
  p.speedRatio = speed / PLAYER_SPEED;
  p.moving = speed > 20;
  p.aimX = input.mouse.x;
  p.aimY = input.mouse.y;
  if (p.invuln > 0) p.invuln -= dt;
  if (p.flash > 0) p.flash -= dt;
  p.fireTimer -= dt;
  if (input.shooting() && p.fireTimer <= 0) fireWeapon(state, audio);
}

function fireWeapon(state, audio) {
  const p = state.player;
  const w = WEAPON_BY_ID[p.weapon];
  p.fireTimer = 1 / w.rate;
  state.shotsFired++;
  const base = Math.atan2(p.aimY - p.y, p.aimX - p.x);
  const count = w.spread > 0.3 ? 5 : 1;
  for (let i = 0; i < count; i++) {
    const off = count === 1 ? (state.rng.next() - 0.5) * w.spread : (i - (count - 1) / 2) * (w.spread / 2);
    const a = base + off;
    state.bullets.push({
      x: p.x + Math.cos(a) * (PLAYER_RADIUS + 6),
      y: p.y + Math.sin(a) * (PLAYER_RADIUS + 6),
      vx: Math.cos(a) * w.speed, vy: Math.sin(a) * w.speed,
      damage: w.damage, range: w.range, traveled: 0,
      weapon: p.weapon, color: w.color, radius: p.weapon === 'bambu' ? 5 : 4,
    });
  }
  audio.shoot();
}

export function hurtPlayer(state, dmg, audio) {
  const p = state.player;
  if (p.invuln > 0) return;
  p.hp -= dmg;
  p.invuln = 1.2;
  p.flash = 0.4;
  audio.hurt();
  addFloat(state, p.x, p.y - 24, `-${dmg} HP`, '#ff5d5d');
  if (p.hp <= 0) {
    state.phase = 'gameover';
    audio.gameOver();
  }
}

export function addFloat(state, x, y, text, color) {
  state.floats.push({ x, y, text, color, life: 1.1 });
}
