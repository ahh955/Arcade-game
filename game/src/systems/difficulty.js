// Difficulty: the escalation curve. Spawn interval tightens with the
// wave; enemy speed rises slightly; the curve is readable in the HUD's
// wave number, never hidden.
export function spawnInterval(wave) {
  return Math.max(0.5, 1.7 - wave * 0.05);
}

export function speedBonus(wave) {
  return 1 + (wave - 1) * 0.02;
}

export function waveLabel(wave) {
  return `RONDE ${wave}/24`;
}
