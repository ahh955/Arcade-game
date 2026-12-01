// Freeze: what the world looks like when time stops. A blue tint, a
// snowflake mark over frozen enemies, and the "WAKTU BERHENTI" callout
// — the twist must be visible, not just felt.
import { isFrozen } from '../timeScale.js';

export function freezeTint(state) {
  return isFrozen(state) ? 0.16 : 0;
}

export function freezeLabel(state) {
  return isFrozen(state) ? 'WAKTU BERHENTI — dunia membeku' : '';
}
