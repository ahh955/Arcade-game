// The twist, in one function: world time scale follows player speed.
// Standing still freezes the world (0.0x); full-speed movement runs it
// at 1.0x. The scale eases toward its target so stops feel weighty.
import { TIME_MAX, TIME_MIN, TIME_RAMP } from './config.js';

export function targetTimeScale(speedRatio) {
  return TIME_MIN + (TIME_MAX - TIME_MIN) * Math.min(1, Math.max(0, speedRatio));
}

export function updateTimeScale(state, dt) {
  const target = targetTimeScale(state.player.speedRatio);
  const rate = TIME_RAMP * dt;
  if (state.timeScaleSmooth < target) state.timeScaleSmooth = Math.min(target, state.timeScaleSmooth + rate);
  else state.timeScaleSmooth = Math.max(target, state.timeScaleSmooth - rate);
  state.timeScale = state.timeScaleSmooth;
  return state.timeScale;
}

// World delta: gameplay advances by real dt times the scale. When the
// player stands still the world gets dt = 0 and everything freezes.
export function worldDt(state, dt) {
  return dt * state.timeScale;
}

export function isFrozen(state) { return state.timeScale < 0.05; }
