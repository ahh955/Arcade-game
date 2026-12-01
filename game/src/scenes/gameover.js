// Game-over / win scene: R restarts the night at once (instant
// restart — a judge criterion), Enter goes back to the title.
import { resetRun } from './title.js';
import { startWave } from '../systems/waves.js';

export function handleEndInput(state, input, audio) {
  if (input.consume('KeyR')) {
    resetRun(state);
    state.phase = 'playing';
    startWave(state, 1);
    return true;
  }
  if (input.consume('Enter') || input.consume('NumpadEnter')) {
    state.phase = 'title';
    return true;
  }
  return false;
}
