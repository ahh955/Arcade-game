// The game loop: one requestAnimationFrame, fixed real dt, world dt
// from the time scale. Update order is fixed: input -> player -> time
// scale -> spawner -> enemies -> bullets -> collisions -> pickups ->
// combo -> wave end -> particles.
import { updatePlayer } from '../entities/player.js';
import { updateEnemy } from '../entities/enemy.js';
import { updateBullets } from '../entities/bullet.js';
import { updateParticles } from '../entities/particles.js';
import { updateSpawner } from '../systems/spawner.js';
import { updatePractice } from '../scenes/practice.js';
import { updateCollisions } from '../systems/collisions.js';
import { updateCoins } from '../world/pickups.js';
import { updateCrates } from '../world/crates.js';
import { updateCombo, onKillCombo } from '../systems/combo.js';
import { updateTimeScale, worldDt } from '../timeScale.js';
import { clearWave, isLastWave, startWave } from '../systems/waves.js';
import { nextTip } from '../systems/tips.js';
import { totalStars } from '../systems/stars.js';

export function updateGame(state, input, dt, audio) {
  state.time += dt;
  if (state.bannerTimer > 0) state.bannerTimer -= dt;
  for (const s of state.stalls) if (s.flash > 0) s.flash -= dt;

  if (state.phase === 'playing' || state.phase === 'practice') {
    updatePlayer(state, input, dt, audio);
    updateTimeScale(state, dt);
    const wdt = worldDt(state, dt);
    if (state.practice) updatePractice(state, wdt);
    else updateSpawner(state, wdt);
    for (const e of state.enemies) updateEnemy(state, e, wdt);
    updateBullets(state, wdt);
    updateCollisions(state, audio);
    updateCoins(state, wdt, dt, audio);
    updateCrates(state, dt, audio);
    // Combo bookkeeping: count kills since the last check.
    const kills = state.kills;
    if (kills !== state._lastKills) {
      onKillCombo(state);
      state.maxCombo = Math.max(state.maxCombo || 1, Math.floor(state.combo));
      state._lastKills = kills;
    }
    updateCombo(state, dt);
    updateParticles(state, dt);
    // Wave end: queue empty and no enemies left.
    if (!state.practice && state.waveState === 'fighting' && state.spawnQueue.length === 0 && state.enemies.length === 0) {
      state.tip = nextTip(state);
      if (isLastWave(state)) {
        state.phase = 'win';
        state.stars[state.wave - 1] = 3;
        audio.win();
      } else {
        clearWave(state, audio);
      }
    }
    if (state.phase === 'playing' && state.player.hp <= 0) state.phase = 'gameover';
  } else if (state.phase === 'waveclear') {
    state.waveTimer += dt;
    updateParticles(state, dt);
    if (state.waveTimer > 2.6) {
      state.phase = 'playing';
      startWave(state, state.wave + 1);
    }
  }
}
