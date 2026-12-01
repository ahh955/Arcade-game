// Star grading per wave — the learning loop's scorecard. 3 stars when
// no stall was stolen during the wave, 2 when the player killed at
// least 5, 1 for surviving it at all.
import { stallsLeft } from '../world/stalls.js';

export function gradeWave(state) {
  const lost = (state.stallsAtWaveStart ?? stallsLeft(state)) - stallsLeft(state);
  if (lost === 0) return 3;
  if (state.kills >= 5) return 2;
  return 1;
}

export function totalStars(state) {
  return state.stars.reduce((a, b) => a + b, 0);
}

export function maxStars() { return 24 * 3; }
