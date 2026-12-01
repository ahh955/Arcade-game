// Practice room: endless thieves, no stalls at risk, no game over.
// R leaves; the player learns the time-flow twist safely. The spawner
// refills its queue from the practice pool when it runs dry.
import { spawnEnemy, spawnPoint } from '../entities/enemy.js';

const POOL = ['copet', 'anjing', 'begal', 'tuyul', 'gerobak', 'monyet', 'ular'];

export function updatePractice(state, wdt) {
  if (state.spawnQueue.length === 0) {
    for (let i = 0; i < 6; i++) state.spawnQueue.push(state.rng.pick(POOL));
  }
  state.spawnTimer -= wdt;
  if (state.spawnTimer <= 0) {
    state.spawnTimer = 1.1;
    const pt = spawnPoint(state);
    spawnEnemy(state, state.spawnQueue.shift(), pt.x, pt.y);
  }
  // Thieves that reach the stall line walk off the bottom (collisions
  // removes them); practice never loses a stall.
}

export function handlePracticeInput(state, input) {
  if (input.consume('KeyR') || input.consume('Escape')) {
    state.phase = 'title';
    state.enemies = [];
    return true;
  }
  return false;
}
