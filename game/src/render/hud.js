// HUD: score at the top, lives in a corner, wave number, time-flow
// gauge, combo, weapon, stalls, and the dawn countdown. Every system
// has a readout on this one screen.
import { W, PLAYER_MAX_HP } from '../config.js';
import { currentWeapon } from '../systems/weapons.js';
import { comboDisplay } from '../systems/combo.js';
import { totalStars, maxStars } from '../systems/stars.js';
import { dawnLabel } from '../core/clock.js';
import { waveLabel } from '../systems/difficulty.js';
import { isFrozen } from '../timeScale.js';

function bar(ctx, x, y, w, h, frac, fill, bg) {
  ctx.fillStyle = bg; ctx.fillRect(x, y, w, h);
  ctx.fillStyle = fill; ctx.fillRect(x, y, w * Math.min(1, Math.max(0, frac)), h);
}

export function drawHUD(ctx, state) {
  ctx.textBaseline = 'alphabetic';
  // Score, top centre, big.
  ctx.fillStyle = '#ffe066';
  ctx.font = 'bold 34px system-ui, sans-serif';
  ctx.textAlign = 'center';
  ctx.fillText(String(state.score).padStart(6, '0'), W / 2, 44);
  ctx.fillStyle = '#c9b8e8';
  ctx.font = 'bold 12px system-ui, sans-serif';
  ctx.fillText('SKOR', W / 2, 62);
  // Lives (hearts) top-left.
  ctx.textAlign = 'left';
  ctx.font = 'bold 15px system-ui, sans-serif';
  ctx.fillStyle = '#c9b8e8';
  ctx.fillText('NYAWA', 48, 30);
  for (let i = 0; i < PLAYER_MAX_HP; i++) {
    ctx.font = '22px system-ui, sans-serif';
    ctx.fillStyle = i < state.player.hp ? '#ff5d5d' : '#4a3a63';
    ctx.fillText('♥', 48 + i * 28, 52);
  }
  // Wave, top-right.
  ctx.textAlign = 'right';
  ctx.fillStyle = '#ffe066';
  ctx.font = 'bold 20px system-ui, sans-serif';
  ctx.fillText(state.wave === 0 ? 'SIAP?' : waveLabel(state.wave), W - 48, 34);
  ctx.fillStyle = '#c9b8e8';
  ctx.font = 'bold 12px system-ui, sans-serif';
  ctx.fillText(dawnLabel(state), W - 48, 54);
  // Time-flow gauge, under the score: the twist's readout. Kept clear
  // of the SKOR label above it and the arena top below it.
  const gx = W / 2 - 130, gy = 82, gw = 260, gh = 8;
  ctx.fillStyle = '#c9b8e8';
  ctx.font = 'bold 12px system-ui, sans-serif';
  ctx.textAlign = 'center';
  ctx.fillText(isFrozen(state) ? '❄ WAKTU 0.00x — BERHENTI' : `WAKTU ${state.timeScale.toFixed(2)}x`, W / 2, 78);
  bar(ctx, gx, gy, gw, gh, state.timeScale, isFrozen(state) ? '#4cc9f0' : '#ffd60a', '#3a2b55');
  ctx.strokeStyle = '#c9b8e8'; ctx.lineWidth = 1;
  ctx.strokeRect(gx, gy, gw, gh);
  // Combo + weapon, bottom-left.
  ctx.textAlign = 'left';
  ctx.fillStyle = state.combo > 1 ? '#ff9f1c' : '#c9b8e8';
  ctx.font = 'bold 22px system-ui, sans-serif';
  ctx.fillText(`COMBO ${comboDisplay(state)}`, 48, 700);
  const w = currentWeapon(state);
  ctx.fillStyle = w.color;
  ctx.font = 'bold 15px system-ui, sans-serif';
  ctx.fillText(`SENJATA: ${w.name} — ${w.desc}`, 48, 676);
  // Stars + stalls, bottom-right.
  ctx.textAlign = 'right';
  ctx.fillStyle = '#ffe066';
  ctx.font = 'bold 15px system-ui, sans-serif';
  ctx.fillText(`★ ${totalStars(state)}/${maxStars()}`, W - 48, 676);
  ctx.fillStyle = '#c9b8e8';
  ctx.fillText(`KIOS: ${state.stalls.filter((s) => s.alive).length}/5`, W - 48, 700);
  // Wave banner.
  if (state.bannerTimer > 0 && state.banner) {
    ctx.globalAlpha = Math.min(1, state.bannerTimer);
    ctx.fillStyle = '#ffe066';
    ctx.font = 'bold 30px system-ui, sans-serif';
    ctx.textAlign = 'center';
    ctx.fillText(state.banner, W / 2, 200);
    ctx.globalAlpha = 1;
  }
}
