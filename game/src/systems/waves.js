// Waves: the 24-round structure. startWave builds the spawn queue
// from waveData; the wave ends when the queue is empty and no enemy
// remains; clearWave pays the bonus and grades stars.
import { waveDef } from '../data/waveData.js';
import { TOTAL_WAVES, WAVE_CLEAR_BONUS, STALL_SAVE_BONUS } from '../config.js';
import { stallsLeft } from '../world/stalls.js';
import { gradeWave } from './stars.js';
import { addFloat } from '../entities/player.js';

export function startWave(state, n) {
  const def = waveDef(n);
  state.wave = n;
  state.waveState = 'spawning';
  state.spawnQueue = [];
  for (const [type, count] of def.spawns) {
    for (let i = 0; i < count; i++) state.spawnQueue.push(type);
  }
  // Shuffle the queue with the seeded RNG so the order is fixed per run.
  for (let i = state.spawnQueue.length - 1; i > 0; i--) {
    const j = Math.floor(state.rng.next() * (i + 1));
    [state.spawnQueue[i], state.spawnQueue[j]] = [state.spawnQueue[j], state.spawnQueue[i]];
  }
  state.spawnTimer = 0.5;
  state.banner = def.intro;
  state.bannerTimer = 2.4;
  state.stallsAtWaveStart = stallsLeft(state);
}

export function clearWave(state, audio) {
  state.waveState = 'clear';
  const saved = stallsLeft(state);
  const bonus = WAVE_CLEAR_BONUS + saved * STALL_SAVE_BONUS;
  state.score += bonus;
  const stars = gradeWave(state);
  state.stars[state.wave - 1] = stars;
  addFloat(state, 640, 300, `RONDE ${state.wave} SELESAI  +${bonus}  ${'★'.repeat(stars)}${'☆'.repeat(3 - stars)}`, '#80ed99');
  audio.waveClear();
  state.phase = 'waveclear';
  state.waveTimer = 0;
}

export function isLastWave(state) { return state.wave >= TOTAL_WAVES; }
