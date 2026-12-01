// The whole game state in one factory: phases, player, enemies,
// bullets, stalls, score, combo, waves, stars, particles, floating texts.
// Pure data — the systems mutate it, the renderers read it.
import { PLAYER_MAX_HP, STALL_COUNT, TOTAL_WAVES } from './config.js';
import { makeRng } from './random.js';
import { SEED } from './config.js';

export function createState() {
  return {
    phase: 'title', // title | practice | playing | waveclear | gameover | win | paused
    phaseBeforePause: 'playing',
    time: 0, // total real seconds since load
    timeScale: 0, // 0..1 world speed, driven by player movement
    timeScaleSmooth: 0,
    wave: 0,
    waveState: 'idle', // idle | spawning | fighting | clear
    waveTimer: 0,
    spawnQueue: [],
    spawnTimer: 0,
    score: 0,
    best: 0,
    kills: 0,
    coins: 0,
    combo: 1,
    comboTimer: 0,
    comboKills: 0,
    player: {
      x: 640, y: 420, vx: 0, vy: 0, hp: PLAYER_MAX_HP,
      aimX: 640, aimY: 200, weapon: 'ketapel', fireTimer: 0,
      moving: false, speedRatio: 0, invuln: 0, flash: 0,
    },
    enemies: [],
    bullets: [],
    coins: [],
    crates: [],
    particles: [],
    floats: [],
    stalls: Array.from({ length: STALL_COUNT }, (_, i) => ({
      id: i, x: 140 + i * 250, y: 648, alive: true, flash: 0,
    })),
    stars: Array.from({ length: TOTAL_WAVES }, () => 0),
    bestiarySeen: new Set(),
    tipIndex: 0,
    banner: '',
    bannerTimer: 0,
    practice: false,
    practiceKills: 0,
    rng: makeRng(SEED),
    shotsFired: 0,
    shotsHit: 0,
  };
}
