// Screens: title, wave-clear report, game over, win, pause. Each one
// states the score plainly and the next key to press.
import { W, H } from '../config.js';
import { scoreReceipt } from '../systems/score.js';
import { totalStars, maxStars } from '../systems/stars.js';
import { drawTimeGauge } from './timeGauge.js';
import { drawBestiary } from './bestiaryRender.js';

export function drawTitle(ctx, state) {
  ctx.fillStyle = 'rgba(11,7,20,0.88)';
  ctx.fillRect(0, 0, W, H);
  ctx.textAlign = 'center';
  ctx.fillStyle = '#ffd60a';
  ctx.font = 'bold 64px system-ui, sans-serif';
  ctx.fillText('PASAR MALAM', W / 2, 150);
  ctx.fillStyle = '#ff5d8f';
  ctx.font = 'bold 26px system-ui, sans-serif';
  ctx.fillText('24 ronde · 12 pencuri · 5 senjata · 1 jam berhenti', W / 2, 192);
  ctx.fillStyle = '#e9f5ec';
  ctx.font = 'bold 22px system-ui, sans-serif';
  ctx.fillText('WAKTU HANYA JALAN SAAT KAU BERGERAK', W / 2, 240);
  ctx.fillStyle = '#c9b8e8';
  ctx.font = '17px system-ui, sans-serif';
  ctx.fillText('Jaga 5 kios pasar malam Cianjur sampai fajar. Berhenti = dunia membeku.', W / 2, 270);
  ctx.fillText('Gerak (WASD / panah) untuk menjalankan waktu · Arahkan mouse · Klik / Spasi untuk menembak', W / 2, 296);
  drawTimeGauge(ctx, state, W / 2 - 200, 330, 400);
  ctx.fillStyle = '#ffe066';
  ctx.font = 'bold 24px system-ui, sans-serif';
  ctx.fillText('ENTER — MULAI JAGA MALAM    ·    L — LATIHAN', W / 2, 400);
  ctx.fillStyle = '#c9b8e8';
  ctx.font = '15px system-ui, sans-serif';
  ctx.fillText('P jeda · R ulang · M suara · Klik juga bisa mulai', W / 2, 428);
  drawBestiary(ctx, state, 90, 448, 1100, 190);
}

export function drawWaveClear(ctx, state) {
  ctx.fillStyle = 'rgba(11,7,20,0.6)';
  ctx.fillRect(0, 0, W, H);
  ctx.textAlign = 'center';
  ctx.fillStyle = '#80ed99';
  ctx.font = 'bold 44px system-ui, sans-serif';
  ctx.fillText(`RONDE ${state.wave} SELESAI`, W / 2, 260);
  const stars = state.stars[state.wave - 1] || 0;
  ctx.fillStyle = '#ffd60a';
  ctx.font = '40px system-ui, sans-serif';
  ctx.fillText('★'.repeat(stars) + '☆'.repeat(3 - stars), W / 2, 320);
  ctx.fillStyle = '#e9f5ec';
  ctx.font = '20px system-ui, sans-serif';
  ctx.fillText(`Bintang total: ${totalStars(state)}/${maxStars()}  ·  Kios tersisa: ${state.stalls.filter((s) => s.alive).length}/5`, W / 2, 366);
  ctx.fillStyle = '#c9b8e8';
  ctx.font = 'italic 18px system-ui, sans-serif';
  ctx.fillText(`TIP: ${state.tip || ''}`, W / 2, 410);
  ctx.fillStyle = '#ffe066';
  ctx.font = 'bold 20px system-ui, sans-serif';
  ctx.fillText('Ronde berikutnya segera dimulai…', W / 2, 460);
}

export function drawGameOver(ctx, state) {
  ctx.fillStyle = 'rgba(20,4,10,0.78)';
  ctx.fillRect(0, 0, W, H);
  const r = scoreReceipt(state);
  ctx.textAlign = 'center';
  ctx.fillStyle = '#ff5d5d';
  ctx.font = 'bold 56px system-ui, sans-serif';
  ctx.fillText('PASAR KECURIAN', W / 2, 180);
  ctx.fillStyle = '#e9f5ec';
  ctx.font = '20px system-ui, sans-serif';
  ctx.fillText(state.player.hp <= 0 ? 'Satpam tumbang — pasar malam tak terjaga.' : 'Semua kios dicuri sebelum fajar.', W / 2, 220);
  ctx.fillStyle = '#ffd60a';
  ctx.font = 'bold 44px system-ui, sans-serif';
  ctx.fillText(`SKOR AKHIR: ${r.score}`, W / 2, 300);
  ctx.fillStyle = '#c9b8e8';
  ctx.font = '19px system-ui, sans-serif';
  ctx.fillText(`Ronde ${r.waves}/24  ·  ${r.kills} pencuri ditangkap  ·  ${r.coins} koin  ·  ★ ${r.stars}/${maxStars()}`, W / 2, 346);
  ctx.fillText(`Akurasi ${r.accuracy}%  ·  Combo tertinggi x${r.maxCombo}`, W / 2, 378);
  ctx.fillStyle = '#ffe066';
  ctx.font = 'bold 22px system-ui, sans-serif';
  ctx.fillText('R — MAIN LAGI    ·    ENTER — KEMBALI KE JUDUL', W / 2, 450);
}

export function drawWin(ctx, state) {
  ctx.fillStyle = 'rgba(6,20,10,0.72)';
  ctx.fillRect(0, 0, W, H);
  const r = scoreReceipt(state);
  ctx.textAlign = 'center';
  ctx.fillStyle = '#80ed99';
  ctx.font = 'bold 56px system-ui, sans-serif';
  ctx.fillText('FAJAR TIBA — PASAR SELAMAT!', W / 2, 180);
  ctx.fillStyle = '#e9f5ec';
  ctx.font = '20px system-ui, sans-serif';
  ctx.fillText('24 ronde dilewati. Matahari terbit di atas kios-kios Cianjur.', W / 2, 220);
  ctx.fillStyle = '#ffd60a';
  ctx.font = 'bold 44px system-ui, sans-serif';
  ctx.fillText(`SKOR AKHIR: ${r.score}`, W / 2, 300);
  ctx.fillStyle = '#c9b8e8';
  ctx.font = '19px system-ui, sans-serif';
  ctx.fillText(`${r.kills} pencuri ditangkap  ·  ${r.coins} koin  ·  ★ ${r.stars}/${maxStars()}  ·  Akurasi ${r.accuracy}%`, W / 2, 346);
  ctx.fillStyle = '#ffe066';
  ctx.font = 'bold 22px system-ui, sans-serif';
  ctx.fillText('R — MAIN LAGI    ·    ENTER — KEMBALI KE JUDUL', W / 2, 430);
}

export function drawPause(ctx) {
  ctx.fillStyle = 'rgba(11,7,20,0.7)';
  ctx.fillRect(0, 0, W, H);
  ctx.textAlign = 'center';
  ctx.fillStyle = '#ffe066';
  ctx.font = 'bold 48px system-ui, sans-serif';
  ctx.fillText('JEDA', W / 2, 330);
  ctx.fillStyle = '#c9b8e8';
  ctx.font = '20px system-ui, sans-serif';
  ctx.fillText('P — lanjutkan  ·  R — ulang dari ronde 1', W / 2, 380);
}
