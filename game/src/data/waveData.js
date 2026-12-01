// 24 waves. Each wave lists what spawns (type + count) and its intro
// line. Difficulty rises in count, speed and mix; a boss every 6th wave.
// The spawner reads this table; waves.js turns it into a live queue.
import { TOTAL_WAVES } from '../config.js';

function wave(n, spawns, intro) { return { n, spawns, intro }; }

export const WAVES = [
  wave(1, [['copet', 4]], 'Ronde 1 — Copet mulai beraksi'),
  wave(2, [['copet', 4], ['anjing', 1]], 'Ronde 2 — Anjing liar ikut mengendus'),
  wave(3, [['copet', 5], ['begal', 2]], 'Ronde 3 — Begal sepeda ngebut'),
  wave(4, [['copet', 4], ['gerobak', 2], ['anjing', 2]], 'Ronde 4 — Gerobak liar meluncur'),
  wave(5, [['copet', 5], ['tuyul', 2], ['begal', 2]], 'Ronde 5 — Tuyul menghilang-muncul'),
  wave(6, [['bos', 1], ['copet', 4]], 'Ronde 6 — BOS RENTENIR datang!'),
  wave(7, [['preman', 3], ['copet', 5], ['monyet', 1]], 'Ronde 7 — Preman pasar turun'),
  wave(8, [['monyet', 3], ['ular', 3], ['begal', 3]], 'Ronde 8 — Monyet dan ular menyerbu'),
  wave(9, [['hantu', 3], ['tuyul', 3], ['copet', 5]], 'Ronde 9 — Hantu kios menembus tembok'),
  wave(10, [['jambret', 3], ['preman', 3], ['anjing', 3]], 'Ronde 10 — Jambret motor ngebut'),
  wave(11, [['kancil', 4], ['ular', 4], ['gerobak', 2]], 'Ronde 11 — Kancil licik pura-pura mundur'),
  wave(12, [['bos', 1], ['jambret', 3], ['hantu', 2]], 'Ronde 12 — BOS RENTENIR kembali!'),
  wave(13, [['copet', 6], ['begal', 4], ['monyet', 3]], 'Ronde 13 — Serbuan makin ramai'),
  wave(14, [['anjing', 4], ['tuyul', 4], ['preman', 3]], 'Ronde 14 — Anjing dan tuyul berpasangan'),
  wave(15, [['hantu', 4], ['jambret', 4], ['ular', 4]], 'Ronde 15 — Hantu dan jambret bersama'),
  wave(16, [['gerobak', 4], ['preman', 4], ['kancil', 4]], 'Ronde 16 — Gerobak dan preman berbaris'),
  wave(17, [['copet', 7], ['monyet', 4], ['anjing', 4]], 'Ronde 17 — Pasar makin riuh'),
  wave(18, [['bos', 1], ['tuyul', 5], ['begal', 4]], 'Ronde 18 — BOS RENTENIR ketiga!'),
  wave(19, [['jambret', 5], ['hantu', 4], ['kancil', 4]], 'Ronde 19 — Hampir fajar, mereka nekat'),
  wave(20, [['preman', 5], ['gerobak', 4], ['ular', 5]], 'Ronde 20 — Gelombang besar'),
  wave(21, [['copet', 8], ['anjing', 5], ['monyet', 5]], 'Ronde 21 — Serbuan terakhir dimulai'),
  wave(22, [['tuyul', 6], ['hantu', 5], ['jambret', 5]], 'Ronde 22 — Kegelapan paling pekat'),
  wave(23, [['begal', 6], ['kancil', 5], ['preman', 5]], 'Ronde 23 — Satu ronde lagi menuju fajar'),
  wave(24, [['bos', 2], ['copet', 8], ['jambret', 4]], 'Ronde 24 — FAJAR: dua bos sekaligus!'),
];

export function waveCount() { return WAVES.length; }
export function waveDef(n) { return WAVES[Math.min(Math.max(n, 1), TOTAL_WAVES) - 1]; }
