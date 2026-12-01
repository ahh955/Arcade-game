// Enemy render: one shape per type so the player reads the threat at
// a glance; a snowflake marks a frozen enemy; HP pips over tough ones.
import { isFrozen } from '../timeScale.js';

function shape(ctx, e) {
  const { x, y } = e;
  const r = e.def.radius;
  ctx.fillStyle = e.flash > 0 ? '#ffffff' : e.def.color;
  switch (e.def.shape) {
    case 'runner': // copet: triangle, leaning forward
      ctx.beginPath(); ctx.moveTo(x, y - r); ctx.lineTo(x + r, y + r); ctx.lineTo(x - r, y + r); ctx.closePath(); ctx.fill();
      break;
    case 'bike': // begal / jambret: circle + wheel
      ctx.beginPath(); ctx.arc(x, y, r, 0, Math.PI * 2); ctx.fill();
      ctx.strokeStyle = '#111'; ctx.lineWidth = 3;
      ctx.beginPath(); ctx.arc(x - 6, y + 8, 6, 0, Math.PI * 2); ctx.stroke();
      ctx.beginPath(); ctx.arc(x + 8, y + 8, 6, 0, Math.PI * 2); ctx.stroke();
      break;
    case 'dog': // anjing: low ellipse + ears
      ctx.beginPath(); ctx.ellipse(x, y, r + 2, r - 3, 0, 0, Math.PI * 2); ctx.fill();
      ctx.beginPath(); ctx.moveTo(x - 8, y - r + 4); ctx.lineTo(x - 4, y - r - 6); ctx.lineTo(x, y - r + 2); ctx.closePath(); ctx.fill();
      break;
    case 'cart': // gerobak: square cart
      ctx.fillRect(x - r, y - r + 4, r * 2, r * 2 - 4);
      ctx.strokeStyle = '#111'; ctx.lineWidth = 2;
      ctx.beginPath(); ctx.arc(x - 10, y + r - 2, 6, 0, Math.PI * 2); ctx.stroke();
      ctx.beginPath(); ctx.arc(x + 10, y + r - 2, 6, 0, Math.PI * 2); ctx.stroke();
      break;
    case 'imp': // tuyul: small green circle, horns
      ctx.beginPath(); ctx.arc(x, y, r, 0, Math.PI * 2); ctx.fill();
      ctx.beginPath(); ctx.moveTo(x - 6, y - r + 2); ctx.lineTo(x - 8, y - r - 6); ctx.lineTo(x - 2, y - r); ctx.closePath(); ctx.fill();
      ctx.beginPath(); ctx.moveTo(x + 6, y - r + 2); ctx.lineTo(x + 8, y - r - 6); ctx.lineTo(x + 2, y - r); ctx.closePath(); ctx.fill();
      break;
    case 'brute': // preman: big square shoulders
      ctx.fillRect(x - r, y - r, r * 2, r * 2);
      break;
    case 'monkey': // monyet: circle + tail
      ctx.beginPath(); ctx.arc(x, y, r, 0, Math.PI * 2); ctx.fill();
      ctx.strokeStyle = e.def.color; ctx.lineWidth = 3;
      ctx.beginPath(); ctx.arc(x + r, y + 6, 9, 0, Math.PI * 1.4); ctx.stroke();
      break;
    case 'ghost': // hantu: wavy sheet
      ctx.beginPath();
      ctx.moveTo(x - r, y + r);
      ctx.lineTo(x - r, y - 2);
      ctx.quadraticCurveTo(x, y - r - 6, x + r, y - 2);
      ctx.lineTo(x + r, y + r);
      for (let i = 0; i < 3; i++) ctx.lineTo(x + r - (i + 0.5) * (2 * r / 3), y + r - 6);
      ctx.closePath(); ctx.fill();
      break;
    case 'snake': // ular: segmented dots
      for (let i = 0; i < 3; i++) {
        ctx.beginPath(); ctx.arc(x - i * 8, y + Math.sin(i * 2) * 3, r - i * 2, 0, Math.PI * 2); ctx.fill();
      }
      break;
    case 'deer': // kancil: circle + antlers
      ctx.beginPath(); ctx.arc(x, y, r, 0, Math.PI * 2); ctx.fill();
      ctx.strokeStyle = '#5a3a1a'; ctx.lineWidth = 2;
      ctx.beginPath(); ctx.moveTo(x - 6, y - r + 2); ctx.lineTo(x - 10, y - r - 8); ctx.stroke();
      ctx.beginPath(); ctx.moveTo(x + 6, y - r + 2); ctx.lineTo(x + 10, y - r - 8); ctx.stroke();
      break;
    case 'boss': // bos rentenir: big circle, gold chain, hat
      ctx.beginPath(); ctx.arc(x, y, r, 0, Math.PI * 2); ctx.fill();
      ctx.fillStyle = '#ffd60a';
      ctx.fillRect(x - r, y - 14, r * 2, 6);
      ctx.beginPath(); ctx.arc(x, y - r + 2, r - 6, Math.PI, 0); ctx.fill();
      break;
    default:
      ctx.beginPath(); ctx.arc(x, y, r, 0, Math.PI * 2); ctx.fill();
  }
}

export function drawEnemies(ctx, state) {
  for (const e of state.enemies) {
    shape(ctx, e);
    // Frozen mark.
    if (isFrozen(state)) {
      ctx.fillStyle = '#bde0fe';
      ctx.font = 'bold 14px system-ui, sans-serif';
      ctx.textAlign = 'center';
      ctx.fillText('❄', e.x, e.y - e.def.radius - 6);
    }
    // HP pips for tough enemies.
    if (e.maxHp > 2) {
      ctx.fillStyle = 'rgba(0,0,0,0.5)';
      ctx.fillRect(e.x - 16, e.y - e.def.radius - 14, 32, 5);
      ctx.fillStyle = '#ff5d5d';
      ctx.fillRect(e.x - 16, e.y - e.def.radius - 14, 32 * (e.hp / e.maxHp), 5);
    }
    // Boss telegraph: red ring while charging.
    if (e.def.behavior === 'boss' && (Math.floor(e.t) % 5) === 4) {
      ctx.strokeStyle = '#ff0000'; ctx.lineWidth = 3;
      ctx.beginPath(); ctx.arc(e.x, e.y, e.def.radius + 8, 0, Math.PI * 2); ctx.stroke();
    }
  }
  // Bullets.
  for (const b of state.bullets) {
    ctx.fillStyle = b.color;
    ctx.beginPath(); ctx.arc(b.x, b.y, b.radius, 0, Math.PI * 2); ctx.fill();
  }
  // Coins.
  for (const c of state.coins) {
    ctx.fillStyle = '#ffd60a';
    ctx.beginPath(); ctx.arc(c.x, c.y, 7, 0, Math.PI * 2); ctx.fill();
    ctx.fillStyle = '#b8860b';
    ctx.font = 'bold 10px system-ui, sans-serif';
    ctx.textAlign = 'center';
    ctx.fillText('Rp', c.x, c.y + 3);
  }
  // Crates.
  for (const c of state.crates) {
    const bob = Math.sin(c.bob) * 3;
    ctx.fillStyle = '#8d6b3f';
    ctx.fillRect(c.x - 13, c.y - 13 + bob, 26, 26);
    ctx.strokeStyle = '#ffd60a'; ctx.lineWidth = 2;
    ctx.strokeRect(c.x - 13, c.y - 13 + bob, 26, 26);
    ctx.fillStyle = '#fff';
    ctx.font = 'bold 13px system-ui, sans-serif';
    ctx.textAlign = 'center';
    ctx.fillText('?', c.x, c.y + 4 + bob);
  }
}
