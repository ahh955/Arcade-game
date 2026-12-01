// The 5 weapons. Crates drop from defeated thieves; walk over a crate
// to swap. Every weapon is one clear job: rate, spread, damage, range.
export const WEAPONS = [
  { id: 'ketapel', name: 'Ketapel', damage: 1, rate: 3.2, spread: 0, speed: 620, range: 520, color: '#ffe066', desc: 'Standar. Cepat, lurus, bisa diandalkan.' },
  { id: 'kelereng', name: 'Kelereng Cepat', damage: 1, rate: 8.0, spread: 0.12, speed: 700, range: 420, color: '#4cc9f0', desc: 'Hujan kelereng. 8 tembakan/detik.' },
  { id: 'bambu', name: 'Meriam Bambu', damage: 1, rate: 1.6, spread: 0.42, speed: 520, range: 380, color: '#ff6b35', desc: '5 peluru menyebar. Sapu kerumunan.' },
  { id: 'api', name: 'Ketapel Api', damage: 2, rate: 2.2, spread: 0, speed: 560, range: 480, color: '#ef476f', desc: 'Api membakar: 2 damage per kena.' },
  { id: 'jaring', name: 'Jaring Penangkap', damage: 1, rate: 2.6, spread: 0.06, speed: 480, range: 460, color: '#80ed99', desc: 'Memperlambat musuh 50% selama 3 detik.' },
];
export const WEAPON_BY_ID = Object.fromEntries(WEAPONS.map((w) => [w.id, w]));
