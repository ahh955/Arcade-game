// The 12 thieves of the night market. Each def names what the player
// learns to read: speed, health, behaviour, points, and the tell
// (colour/shape) that makes it legible at a glance.
export const ENEMY_TYPES = [
  { id: 'copet', name: 'Copet Lincah', hp: 1, speed: 95, radius: 13, points: 100, color: '#ff5d5d', shape: 'runner', behavior: 'zigzag', tip: 'Berlari zigzag ke kios — tembak di depannya.' },
  { id: 'begal', name: 'Begal Sepeda', hp: 2, speed: 150, radius: 15, points: 150, color: '#ff9f1c', shape: 'bike', behavior: 'straight', tip: 'Paling cepat. Berhenti = dia membeku di jalurnya.' },
  { id: 'anjing', name: 'Anjing Liar', hp: 1, speed: 170, radius: 12, points: 120, color: '#8b5e3c', shape: 'dog', behavior: 'chase', tip: 'Mengejar KAMU, bukan kios. Umpan dia menjauh.' },
  { id: 'gerobak', name: 'Gerobak Liar', hp: 4, speed: 55, radius: 22, points: 200, color: '#9b7ede', shape: 'cart', behavior: 'slow', tip: 'Lambat tapi tebal. 4 tembakan Ketapel.' },
  { id: 'tuyul', name: 'Tuyul Kecil', hp: 1, speed: 120, radius: 9, points: 180, color: '#7CFC9A', shape: 'imp', behavior: 'teleport', tip: 'Menghilang tiap 2 detik — tembak saat muncul.' },
  { id: 'preman', name: 'Preman Pasar', hp: 3, speed: 70, radius: 18, points: 220, color: '#e63946', shape: 'brute', behavior: 'straight', tip: 'Jalan lurus, tahan banting. Jaga jarak.' },
  { id: 'monyet', name: 'Monyet Nakal', hp: 2, speed: 130, radius: 12, points: 250, color: '#d9a066', shape: 'monkey', behavior: 'zigzag', tip: 'Mencuri koin di udara — bunuh sebelum dia kabur.' },
  { id: 'hantu', name: 'Hantu Kios', hp: 2, speed: 80, radius: 14, points: 300, color: '#a8dadc', shape: 'ghost', behavior: 'drift', tip: 'Tembus lewat tembok kios. Tembak terus, dia tidak belok.' },
  { id: 'jambret', name: 'Jambret Motor', hp: 2, speed: 210, radius: 15, points: 280, color: '#ffd60a', shape: 'bike', behavior: 'dash', tip: 'Ngebut lalu melambat. Tembak saat dia melambat.' },
  { id: 'ular', name: 'Ular Kios', hp: 1, speed: 110, radius: 11, points: 160, color: '#43aa8b', shape: 'snake', behavior: 'sine', tip: 'Bergerak sinus — bidik di tengah gelombangnya.' },
  { id: 'kancil', name: 'Kancil Licik', hp: 1, speed: 140, radius: 11, points: 200, color: '#f4a261', shape: 'deer', behavior: 'feint', tip: 'Pura-pura mundur lalu menyerbu. Jangan terkecoh.' },
  { id: 'bos', name: 'Bos Rentenir', hp: 12, speed: 60, radius: 26, points: 1000, color: '#c1121f', shape: 'boss', behavior: 'boss', tip: 'Bos tiap 6 ronde. Hancurkan sebelum dia sampai kios.' },
];
export const ENEMY_BY_ID = Object.fromEntries(ENEMY_TYPES.map((t) => [t.id, t]));
