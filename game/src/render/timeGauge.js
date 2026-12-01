// Time gauge: the big centre gauge on the title screen that teaches
// the twist before the first wave — "BERGERAK = WAKTU JALAN".
export function drawTimeGauge(ctx, state, x, y, w) {
  ctx.fillStyle = '#c9b8e8';
  ctx.font = 'bold 14px system-ui, sans-serif';
  ctx.textAlign = 'center';
  ctx.fillText('WAKTU  0.00x ———— 1.00x', x + w / 2, y - 8);
  ctx.fillStyle = '#3a2b55';
  ctx.fillRect(x, y, w, 14);
  const frac = state.timeScale;
  const grad = ctx.createLinearGradient(x, y, x + w, y);
  grad.addColorStop(0, '#4cc9f0');
  grad.addColorStop(1, '#ffd60a');
  ctx.fillStyle = grad;
  ctx.fillRect(x, y, w * frac, 14);
  ctx.strokeStyle = '#c9b8e8';
  ctx.strokeRect(x, y, w, 14);
  // Marker.
  ctx.fillStyle = '#fff';
  ctx.fillRect(x + w * frac - 1, y - 4, 3, 22);
}
