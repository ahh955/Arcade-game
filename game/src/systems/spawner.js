// Spawner: drips the wave queue into the arena on a timer that
// tightens as waves progress. Spawns pause while the world is frozen
// (time scale 0) — frozen thieves cannot arrive either.
import { spawnEnemy, spawnPoint } from '../entities/enemy.js';
import { spawnInterval } from './difficulty.js';

export function updateSpawner(state, wdt) {
  if (state.waveState !== 'spawning' && state.waveState !== 'fighting') return;
  if (state.spawnQueue.length === 0) {
    if (state.waveState === 'spawning') state.waveState = 'fighting';
    return;
  }
  state.spawnTimer -= wdt;
  if (state.spawnTimer <= 0) {
    state.spawnTimer = spawnInterval(state.wave);
    const type = state.spawnQueue.shift();
    const pt = spawnPoint(state);
    spawnEnemy(state, type, pt.x, pt.y);
  }
}
