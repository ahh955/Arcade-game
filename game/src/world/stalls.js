// Stalls: the 5 kios the player protects. A thief that reaches a live
// stall steals its goods — the stall goes dark and is lost for the run.
// Losing all 5 ends the game.
import { STALL_Y } from '../config.js';
import { addFloat } from '../entities/player.js';

export function aliveStalls(state) { return state.stalls.filter((s) => s.alive); }
export function stallsLeft(state) { return aliveStalls(state).length; }

export function stealFromStall(state, stall, audio) {
  stall.alive = false;
  stall.flash = 1;
  audio.stallLost();
  addFloat(state, stall.x, STALL_Y - 40, 'KIOS DICURI!', '#ff5d5d');
  if (stallsLeft(state) === 0) {
    state.phase = 'gameover';
    audio.gameOver();
  }
}

export function resetStalls(state) {
  for (const s of state.stalls) { s.alive = true; s.flash = 0; }
}
