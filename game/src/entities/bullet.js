// Bullets: fly in world time (they freeze with the world when the
// player stands still — the twist, visible in the air), die at range.
export function updateBullets(state, wdt) {
  for (const b of state.bullets) {
    b.x += b.vx * wdt;
    b.y += b.vy * wdt;
    b.traveled += Math.hypot(b.vx, b.vy) * wdt;
    if (b.traveled > b.range) b.dead = true;
    if (b.x < 20 || b.x > 1260 || b.y < 80 || b.y > 700) b.dead = true;
  }
  state.bullets = state.bullets.filter((b) => !b.dead);
}
