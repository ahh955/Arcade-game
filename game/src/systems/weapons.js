// Weapons system: firing is in player.js; this file owns the swap
// rules and the weapon readout the HUD shows.
import { WEAPON_BY_ID, WEAPONS } from '../data/weaponData.js';

export function currentWeapon(state) {
  return WEAPON_BY_ID[state.player.weapon];
}

export function weaponList() { return WEAPONS; }

export function weaponName(state) {
  return currentWeapon(state).name;
}
