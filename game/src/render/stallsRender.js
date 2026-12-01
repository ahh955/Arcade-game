// Stall render: the 5 kios along the bottom — striped awnings, goods,
// a lantern. A stolen stall is dark with a broken awning and an X.
import { STALL_Y } from '../config.js';

const GOODS = ['🍜', '🍢', '🍉', '🧃', '🎈'];
const AWNINGS = ['#e63946', '#ff9f1c', '#2a9d8f', '#9b7ede', '#ef476f'];

export function drawStalls(ctx, state) {
  for (const s of state.stalls) {
    const x = s.x, y = STALL_Y;
    if (!s.alive) {
      // Stolen: dark shell, broken awning, X mark.
      ctx.fillStyle = '#1a1226';
      ctx.fillRect(x - 52, y - 8, 104, 42);
      ctx.strokeStyle = '#ff5d5d'; ctx.lineWidth = 4;
      ctx.beginPath();
      ctx.moveTo(x - 20, y - 30); ctx.lineTo(x + 20, y + 10);
      ctx.moveTo(x + 20, y - 30); ctx.lineTo(x - 20, y + 10);
      ctx.stroke();
      ctx.fillStyle = '#ff5d5d';
      ctx.font = 'bold 13px system-ui, sans-serif';
      ctx.textAlign = 'center';
      ctx.fillText('DICURI', x, y - 46);
      continue;
    }
    const flash = s.flash > 0 ? '#ffffff' : AWNINGS[s.id % AWNINGS.length];
    // Counter.
    ctx.fillStyle = '#5a3a1a';
    ctx.fillRect(x - 52, y, 104, 34);
    // Awning stripes.
    for (let i = 0; i < 5; i++) {
      ctx.fillStyle = i % 2 === 0 ? flash : '#fff8e7';
      ctx.fillRect(x - 52 + i * 21, y - 22, 21, 22);
    }
    // Goods + lantern.
    ctx.font = '20px system-ui, sans-serif';
    ctx.textAlign = 'center';
    ctx.fillText(GOODS[s.id % GOODS.length], x, y + 26);
    ctx.fillStyle = '#ffd60a';
    ctx.beginPath(); ctx.arc(x + 44, y - 26, 5, 0, Math.PI * 2); ctx.fill();
    // Stall number.
    ctx.fillStyle = '#c9b8e8';
    ctx.font = 'bold 11px system-ui, sans-serif';
    ctx.fillText(`KIOS ${s.id + 1}`, x, y - 32);
  }
}
