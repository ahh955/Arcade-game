// PASAR MALAM — tuning constants. One place for every number the
// designer balances: arena, player, time-flow, waves, stalls, scoring.
export const W = 1280;
export const H = 720;
export const SEED = 20261201;
export const TOTAL_WAVES = 24;
export const STALL_COUNT = 5;
export const PLAYER_RADIUS = 16;
export const PLAYER_SPEED = 300; // px per second at full tilt
export const PLAYER_MAX_HP = 3;
export const ARENA = { x: 40, y: 96, w: 1200, h: 520 };
export const STALL_Y = 648;
// Time-flow twist: world time scale follows player speed.
export const TIME_MIN = 0.0; // standing still: the world freezes
export const TIME_MAX = 1.0; // full speed: the world runs at full pace
export const TIME_RAMP = 6.0; // how fast the scale chases the target
// Combo: kills while moving raise the multiplier; standing still drains it.
export const COMBO_MAX = 8;
export const COMBO_DECAY_PER_SEC = 1.6;
export const COMBO_HOLD_SEC = 1.2;
// Scoring: a kill pays its points times the combo; a saved wave pays a bonus.
export const WAVE_CLEAR_BONUS = 150;
export const STALL_SAVE_BONUS = 40;
export const COIN_VALUE = 25;
