// The arena: night-market floor, stall row, and the dawn line.
// Pure geometry helpers the systems and renderers share.
import { ARENA, STALL_Y, W } from '../config.js';

export function arenaRect() { return ARENA; }
export function stallY() { return STALL_Y; }
export function clampToArena(x, y, r) {
  return {
    x: Math.min(ARENA.x + ARENA.w - r, Math.max(ARENA.x + r, x)),
    y: Math.min(ARENA.y + ARENA.h - r, Math.max(ARENA.y + r, y)),
  };
}
export function dawnProgress(state) {
  return Math.min(1, state.wave / 24);
}
export function skylinePoints() {
  // Rooftops of the market street behind the arena (drawn once per frame).
  const pts = [];
  for (let i = 0; i < 14; i++) pts.push({ x: i * 96, w: 70 + ((i * 37) % 40), h: 30 + ((i * 53) % 46) });
  return pts;
}
export function centerX() { return W / 2; }
