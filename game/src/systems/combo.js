// Combo: the risk-reward heart of the twist. Each kill while moving
// adds to the multiplier (up to x8); the multiplier decays when the
// player stands still, so freezing the world costs score.
import { COMBO_MAX, COMBO_DECAY_PER_SEC } from '../config.js';

export function updateCombo(state, dt) {
  if (state.comboTimer > 0) {
    state.comboTimer -= dt;
    if (state.comboTimer <= 0) {
      state.comboKills = 0;
    }
  }
  // Decay the multiplier while the player is not moving.
  if (!state.player.moving && state.combo > 1) {
    state.combo = Math.max(1, state.combo - COMBO_DECAY_PER_SEC * dt);
  }
}

export function onKillCombo(state) {
  // Every 3 kills in the window raises the multiplier by 1.
  if (state.comboKills > 0 && state.comboKills % 3 === 0) {
    state.combo = Math.min(COMBO_MAX, state.combo + 1);
  }
}

export function comboDisplay(state) {
  return `x${Math.floor(state.combo)}`;
}
