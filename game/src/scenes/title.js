// Title scene: input handling. Enter or click starts the night;
// L opens the practice room; M toggles sound.
import { startWave } from '../systems/waves.js';
import { resetStalls } from '../world/stalls.js';
import { PLAYER_MAX_HP } from '../config.js';

export function resetRun(state) {
  state.score = 0; state.kills = 0; state.coins = 0;
  state.combo = 1; state.comboTimer = 0; state.comboKills = 0;
  state.maxCombo = 1; state.shotsFired = 0; state.shotsHit = 0;
  state.coinsCollected = 0;
  state.enemies = []; state.bullets = []; state.coins = [];
  state.crates = []; state.particles = []; state.floats = [];
  state.stars = state.stars.map(() => 0);
  state.wave = 0; state.waveState = 'idle'; state.spawnQueue = [];
  state.practice = false;
  state.player.x = 640; state.player.y = 420;
  state.player.hp = PLAYER_MAX_HP; state.player.weapon = 'ketapel';
  state.player.invuln = 0; state.player.flash = 0;
  state.timeScale = 0; state.timeScaleSmooth = 0;
  resetStalls(state);
}

export function handleTitleInput(state, input, audio) {
  if (input.consume('Enter') || input.consume('NumpadEnter') || input.consumeClick()) {
    audio.unlock(); audio.startMusic();
    resetRun(state);
    state.phase = 'playing';
    startWave(state, 1);
    return true;
  }
  if (input.consume('KeyL')) {
    audio.unlock(); audio.startMusic();
    resetRun(state);
    state.practice = true;
    state.phase = 'practice';
    state.wave = 0;
    state.banner = 'LATIHAN — pencuri datang tanpa henti. R untuk keluar.';
    state.bannerTimer = 3;
    // Practice spawns its own endless queue.
    state.waveState = 'spawning';
    state.spawnQueue = ['copet', 'copet', 'anjing', 'begal', 'tuyul', 'copet', 'anjing', 'gerobak'];
    state.spawnTimer = 0.8;
    return true;
  }
  if (input.consume('KeyM')) audio.toggleMute();
  return false;
}
