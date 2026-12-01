// Collisions: bullets vs enemies, enemies vs stalls, enemies vs
// player. All distances are circle tests; the net weapon slows on hit.
import { damageEnemy } from '../entities/enemy.js';
import { hurtPlayer } from '../entities/player.js';
import { stealFromStall } from '../world/stalls.js';
import { STALL_Y } from '../config.js';

export function updateCollisions(state, audio) {
  // Bullets vs enemies.
  for (const b of state.bullets) {
    if (b.dead) continue;
    for (const e of state.enemies) {
      if (e.dead) continue;
      const d = Math.hypot(e.x - b.x, e.y - b.y);
      if (d < e.def.radius + b.radius) {
        b.dead = true;
        if (b.weapon === 'jaring') e.slow = 3;
        damageEnemy(state, e, b.damage, audio);
        break;
      }
    }
  }
  // Enemies vs stalls and vs the player. Practice never loses a stall.
  for (const e of state.enemies) {
    if (e.dead) continue;
    if (!state.practice) {
      for (const s of state.stalls) {
        if (!s.alive) continue;
        if (Math.hypot(s.x - e.x, STALL_Y - e.y) < 34) {
          e.dead = true;
          stealFromStall(state, s, audio);
        }
      }
    } else if (e.y > 640) {
      // Practice thieves walk off the bottom and leave.
      e.dead = true;
    }
    if (e.dead) continue;
    const p = state.player;
    if (Math.hypot(p.x - e.x, p.y - e.y) < e.def.radius + 16) {
      hurtPlayer(state, 1, audio);
      // Knock the thief back so one touch is not a chain of hits.
      const a = Math.atan2(e.y - p.y, e.x - p.x);
      e.x += Math.cos(a) * 40; e.y += Math.sin(a) * 40;
    }
  }
  state.enemies = state.enemies.filter((e) => !e.dead);
  state.bullets = state.bullets.filter((b) => !b.dead);
}
