// PASAR MALAM — bootstrap. One rAF loop, one render dispatch, one
// input dispatch per phase. Exposes window.PM for playtests: the live
// state, a phase reader, and debug hooks the screenshots use.
import { createState } from './state.js';
import { createInput } from './input.js';
import { createAudio } from './audio.js';
import { updateGame } from './core/loop.js';
import { drawBackground } from './render/background.js';
import { drawHUD } from './render/hud.js';
import { drawPlayer } from './render/playerRender.js';
import { drawEnemies } from './render/enemyRender.js';
import { drawStalls } from './render/stallsRender.js';
import { drawEffects } from './render/effects.js';
import { drawTitle, drawWaveClear, drawGameOver, drawWin, drawPause } from './render/screens.js';
import { handleTitleInput } from './scenes/title.js';
import { handlePracticeInput } from './scenes/practice.js';
import { handleEndInput } from './scenes/gameover.js';
import { startWave } from './systems/waves.js';
import { spawnEnemy } from './entities/enemy.js';

const canvas = document.getElementById('game');
const ctx = canvas.getContext('2d');
const state = createState();
const input = createInput(canvas);
const audio = createAudio();
const statusEl = document.getElementById('status');

function setStatus(text) { if (statusEl) statusEl.textContent = text; }

function render() {
  drawBackground(ctx, state);
  drawStalls(ctx, state);
  if (state.phase === 'playing' || state.phase === 'practice' || state.phase === 'waveclear' || state.phase === 'paused') {
    drawEnemies(ctx, state);
    drawPlayer(ctx, state);
    drawEffects(ctx, state);
    drawHUD(ctx, state);
  }
  if (state.phase === 'title') drawTitle(ctx, state);
  if (state.phase === 'waveclear') drawWaveClear(ctx, state);
  if (state.phase === 'gameover') drawGameOver(ctx, state);
  if (state.phase === 'win') drawWin(ctx, state);
  if (state.phase === 'paused') drawPause(ctx);
}

function handlePhaseInput() {
  if (state.phase === 'title') { handleTitleInput(state, input, audio); return; }
  if (state.phase === 'practice') {
    handlePracticeInput(state, input);
    if (input.consume('KeyM')) audio.toggleMute();
    if (input.consume('KeyP')) { state.phaseBeforePause = 'practice'; state.phase = 'paused'; }
    return;
  }
  if (state.phase === 'playing') {
    if (input.consume('KeyM')) audio.toggleMute();
    if (input.consume('KeyP')) { state.phaseBeforePause = 'playing'; state.phase = 'paused'; }
    return;
  }
  if (state.phase === 'paused') {
    if (input.consume('KeyP') || input.consume('Escape')) state.phase = state.phaseBeforePause;
    if (input.consume('KeyR')) {
      state.phase = 'playing';
      state.player.hp = 3;
      startWave(state, 1);
    }
    return;
  }
  if (state.phase === 'gameover' || state.phase === 'win') handleEndInput(state, input, audio);
}

let last = performance.now();
let frames = 0;
function frame(now) {
  const dt = Math.min(0.05, Math.max(0.001, (now - last) / 1000));
  last = now;
  frames++;
  handlePhaseInput();
  if (state.phase === 'playing' || state.phase === 'practice' || state.phase === 'waveclear') {
    updateGame(state, input, dt, audio);
  }
  render();
  if (frames % 30 === 0) {
    setStatus(`Skor ${state.score}, ronde ${state.wave}, waktu ${state.timeScale.toFixed(2)}x, fase ${state.phase}`);
  }
  input.endFrame();
  requestAnimationFrame(frame);
}
requestAnimationFrame(frame);

// Playtest hook: state, phase, and scripted actions for screenshots.
window.PM = {
  state,
  phase: () => state.phase,
  start: () => { state.phase = 'playing'; startWave(state, 1); },
  startPractice: () => { state.phase = 'practice'; state.practice = true; },
  forceGameOver: () => { state.player.hp = 0; state.phase = 'gameover'; },
  forceWin: () => { state.phase = 'win'; },
  setWave: (n) => startWave(state, n),
  // Spawn one thief of a type at a spot (screenshot staging only).
  spawn: (type, x, y) => spawnEnemy(state, type, x, y),
  ready: true,
};
