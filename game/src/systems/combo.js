export function addCombo(s){s.chain++;s.combo=Math.min(8,1+Math.floor(s.chain/2));s.bestCombo=Math.max(s.bestCombo,s.combo);}
export function resetCombo(s){s.chain=0;s.combo=1;}
