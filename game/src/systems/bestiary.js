// Bestiary: the learning loop's reference. The title screen lists
// every thief type the player has met (bestiarySeen), with its tip;
// unmet types show as "???" so there is something to discover.
import { ENEMY_TYPES } from '../data/enemyData.js';

export function bestiaryEntries(state) {
  return ENEMY_TYPES.map((t) => ({
    ...t,
    seen: state.bestiarySeen.has(t.id),
  }));
}

export function seenCount(state) {
  return state.bestiarySeen.size;
}
