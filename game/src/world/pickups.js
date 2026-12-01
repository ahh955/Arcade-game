// Coins: drop from defeated thieves, drift down, magnet toward the
// player when close. Worth 25 score each, plus they feed the combo.
import { COIN_VALUE } from '../config.js';
import { addFloat } from '../entities/player.js';

export function updateCoins(state, wdt, dt, audio) {
  const p = state.player;
  for (const c of state.coins) {
    c.t += dt;
    c.x += c.vx * wdt;
    c.y += c.vy * wdt;
    c.vy += 60 * wdt;
    const d = Math.hypot(p.x - c.x, p.y - c.y);
    if (d < 120) {
      const pull = 420 * (1 - d / 120);
      c.x += ((p.x - c.x) / (d || 1)) * pull * dt;
      c.y += ((p.y - c.y) / (d || 1)) * pull * dt;
    }
    if (d < 24) {
      c.dead = true;
      state.score += COIN_VALUE;
      state.coinsCollected = (state.coinsCollected || 0) + 1;
      addFloat(state, c.x, c.y - 12, `+${COIN_VALUE}`, '#ffd60a');
      audio.coin();
    }
    if (c.t > 9) c.dead = true;
  }
  state.coins = state.coins.filter((c) => !c.dead);
}
