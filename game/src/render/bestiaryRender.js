// Bestiary panel on the title screen: 12 thieves in a row, each with
// its name and tip once met, "???" before that. The learning loop,
// visible before the first shot.
import { bestiaryEntries, seenCount } from '../systems/bestiary.js';

export function drawBestiary(ctx, state, x, y, w, h) {
  ctx.fillStyle = 'rgba(255,255,255,0.06)';
  ctx.fillRect(x, y, w, h);
  ctx.strokeStyle = 'rgba(255,214,10,0.4)';
  ctx.strokeRect(x, y, w, h);
  ctx.fillStyle = '#ffd60a';
  ctx.font = 'bold 15px system-ui, sans-serif';
  ctx.textAlign = 'left';
  ctx.fillText(`BUKU PENCURI — dikenal ${seenCount(state)}/12`, x + 14, y + 22);
  const entries = bestiaryEntries(state);
  const cols = 4, rows = 3;
  const cw = w / cols, ch = (h - 34) / rows;
  for (let i = 0; i < entries.length; i++) {
    const e = entries[i];
    const cx = x + (i % cols) * cw + 12;
    const cy = y + 34 + Math.floor(i / cols) * ch;
    ctx.fillStyle = e.seen ? e.color : '#4a3a63';
    ctx.beginPath(); ctx.arc(cx + 12, cy + 12, 11, 0, Math.PI * 2); ctx.fill();
    ctx.fillStyle = '#e9f5ec';
    ctx.font = 'bold 13px system-ui, sans-serif';
    ctx.fillText(e.seen ? e.name : '???', cx + 30, cy + 12);
    ctx.fillStyle = '#c9b8e8';
    ctx.font = '12px system-ui, sans-serif';
    const tip = e.seen ? e.tip : 'Belum pernah ditemui.';
    ctx.fillText(tip.length > 52 ? tip.slice(0, 52) + '…' : tip, cx + 30, cy + 30);
    ctx.fillStyle = '#8f7fb8';
    ctx.font = '11px system-ui, sans-serif';
    ctx.fillText(e.seen ? `HP ${e.hp} · ${e.points} poin` : '', cx + 30, cy + 46);
  }
}
