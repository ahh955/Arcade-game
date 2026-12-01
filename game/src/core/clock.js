// Clock: the dawn timer. The night ends at wave 24; the HUD shows how
// far the night has run as "FAJAR DALAM n RONDE".
export function roundsToDawn(state) {
  return Math.max(0, 24 - state.wave);
}

export function dawnLabel(state) {
  if (state.wave === 0) return 'MALAM BARU MULAI';
  return `FAJAR DALAM ${roundsToDawn(state)} RONDE`;
}
