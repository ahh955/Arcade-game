// Enemies: spawn, per-behaviour movement, and death (coins, crates,
// combo, score). Movement runs on world dt — frozen when the player
// stands still — except the boss's telegraph, which always ticks.
import { ARENA, STALL_Y } from '../config.js';
import { ENEMY_BY_ID } from '../data/enemyData.js';
import { COIN_VALUE } from '../config.js';
import { addFloat } from './player.js';

export function spawnEnemy(state, typeId, x, y) {
  const def = ENEMY_BY_ID[typeId];
  const e = {
    type: typeId, def,
    x, y, hp: def.hp, maxHp: def.hp,
    vx: 0, vy: 0, t: 0, seed: state.rng.next() * 100,
    slow: 0, flash: 0, teleportTimer: 2, dashTimer: 0, state: 'enter',
  };
  state.enemies.push(e);
  state.bestiarySeen.add(typeId);
  return e;
}

// Where a thief enters: top edge, left or right edge — never on a stall.
export function spawnPoint(state) {
  const side = state.rng.int(0, 2);
  if (side === 0) return { x: state.rng.range(ARENA.x + 40, ARENA.x + ARENA.w - 40), y: ARENA.y - 20 };
  if (side === 1) return { x: ARENA.x - 20, y: state.rng.range(ARENA.y + 60, ARENA.y + ARENA.h - 120) };
  return { x: ARENA.x + ARENA.w + 20, y: state.rng.range(ARENA.y + 60, ARENA.y + ARENA.h - 120) };
}

function nearestStall(state, e) {
  let best = null, bd = Infinity;
  for (const s of state.stalls) {
    if (!s.alive) continue;
    const d = Math.hypot(s.x - e.x, STALL_Y - e.y);
    if (d < bd) { bd = d; best = s; }
  }
  return best;
}

export function updateEnemy(state, e, wdt) {
  const def = e.def;
  e.t += wdt;
  if (e.flash > 0) e.flash -= wdt;
  if (e.slow > 0) e.slow -= wdt;
  const slowMul = e.slow > 0 ? 0.5 : 1;
  const speed = def.speed * slowMul;
  const p = state.player;
  const stall = nearestStall(state, e);
  let tx = stall ? stall.x : p.x;
  let ty = stall ? STALL_Y : p.y;
  let dx = tx - e.x, dy = ty - e.y;
  const dist = Math.hypot(dx, dy) || 1;
  dx /= dist; dy /= dist;

  switch (def.behavior) {
    case 'zigzag': {
      const wob = Math.sin(e.t * 5 + e.seed) * 0.7;
      const px = -dy * wob, py = dx * wob;
      e.x += (dx + px) * speed * wdt; e.y += (dy + py) * speed * wdt;
      break;
    }
    case 'chase': {
      const pdx = (p.x - e.x) / (Math.hypot(p.x - e.x, p.y - e.y) || 1);
      const pdy = (p.y - e.y) / (Math.hypot(p.x - e.x, p.y - e.y) || 1);
      e.x += pdx * speed * wdt; e.y += pdy * speed * wdt;
      break;
    }
    case 'teleport': {
      e.teleportTimer -= wdt;
      if (e.teleportTimer <= 0) {
        e.teleportTimer = 2;
        e.x += (state.rng.next() - 0.5) * 160;
        e.y += (state.rng.next() - 0.5) * 120;
        burst(state, e.x, e.y, '#7CFC9A', 8);
      }
      e.x += dx * speed * wdt; e.y += dy * speed * wdt;
      break;
    }
    case 'dash': {
      e.dashTimer -= wdt;
      const dashing = e.dashTimer > 0 && (Math.floor(e.t) % 3) < 1;
      const s = dashing ? speed * 1.9 : speed * 0.45;
      e.x += dx * s * wdt; e.y += dy * s * wdt;
      break;
    }
    case 'sine': {
      const wob = Math.sin(e.t * 4 + e.seed) * 1.1;
      e.x += (dx - dy * wob) * speed * wdt; e.y += (dy + dx * wob) * speed * wdt;
      break;
    }
    case 'feint': {
      const phase = Math.floor(e.t) % 4;
      const s = phase === 2 ? -speed * 0.6 : speed;
      e.x += dx * s * wdt; e.y += dy * s * wdt;
      break;
    }
    case 'drift': {
      e.x += dx * speed * wdt; e.y += (dy * 0.6 + Math.sin(e.t * 2 + e.seed) * 30) * wdt;
      break;
    }
    case 'boss': {
      // Boss walks at the stalls, pausing to telegraph a charge.
      const charging = (Math.floor(e.t) % 5) === 4;
      const s = charging ? speed * 2.2 : speed * 0.4;
      e.x += dx * s * wdt; e.y += dy * s * wdt;
      break;
    }
    default: {
      e.x += dx * speed * wdt; e.y += dy * speed * wdt;
    }
  }
  e.x = Math.min(ARENA.x + ARENA.w + 30, Math.max(ARENA.x - 30, e.x));
  e.y = Math.min(ARENA.y + ARENA.h + 30, Math.max(ARENA.y - 40, e.y));
}

export function damageEnemy(state, e, dmg, audio) {
  e.hp -= dmg;
  e.flash = 0.12;
  state.shotsHit++;
  audio.hit();
  if (e.hp <= 0) killEnemy(state, e, audio);
}

export function killEnemy(state, e, audio) {
  e.dead = true;
  state.kills++;
  state.comboKills++;
  state.comboTimer = 1.2;
  const gained = Math.round(e.def.points * state.combo);
  state.score += gained;
  addFloat(state, e.x, e.y - 18, `+${gained}`, '#ffe066');
  burst(state, e.x, e.y, e.def.color, 14);
  audio.kill();
  // Coins and crates: 70% a coin, 12% a weapon crate.
  if (state.rng.chance(0.7)) {
    state.coins.push({ x: e.x, y: e.y, vx: (state.rng.next() - 0.5) * 60, vy: -40, value: COIN_VALUE, t: 0 });
  }
  if (state.rng.chance(0.12)) {
    const weapons = ['kelereng', 'bambu', 'api', 'jaring'];
    state.crates.push({ x: e.x, y: e.y, weapon: state.rng.pick(weapons), t: 0, bob: state.rng.next() * 6 });
  }
}

export function burst(state, x, y, color, n) {
  for (let i = 0; i < n; i++) {
    const a = state.rng.next() * Math.PI * 2;
    const sp = 40 + state.rng.next() * 140;
    state.particles.push({ x, y, vx: Math.cos(a) * sp, vy: Math.sin(a) * sp, life: 0.5 + state.rng.next() * 0.4, color, size: 2 + state.rng.next() * 3 });
  }
}
