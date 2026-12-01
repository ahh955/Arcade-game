// Tips: rotate one tip per wave-clear screen so the player learns a
// new rule after every round.
import { TIPS } from '../data/tipsData.js';

export function nextTip(state) {
  const tip = TIPS[state.tipIndex % TIPS.length];
  state.tipIndex++;
  return tip;
}

export function currentTip(state) {
  return TIPS[state.tipIndex % TIPS.length];
}
