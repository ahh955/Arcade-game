// Weapon crates: walk over one to swap weapons. Crates bob, expire
// after 12 seconds, and announce themselves with a glow.
import { WEAPON_BY_ID } from '../data/weaponData.js';
import { addFloat } from '../entities/player.js';

export function updateCrates(state, dt, audio) {
  const p = state.player;
  for (const c of state.crates) {
    c.t += dt;
    c.bob += dt * 3;
    if (c.t > 12) c.dead = true;
    const d = Math.hypot(p.x - c.x, p.y - c.y);
    if (d < 30) {
      p.weapon = c.weapon;
      c.dead = true;
      const w = WEAPON_BY_ID[c.weapon];
      addFloat(state, p.x, p.y - 26, w.name.toUpperCase() + '!', w.color);
      audio.coin();
    }
  }
  state.crates = state.crates.filter((c) => !c.dead);
}
