export const TOTAL_PACKAGES=30;
export function district(level){return ['MENTENG','KUNINGAN','SUDIRMAN','THAMRIN','KEMAYORAN','LANGIT JAKARTA'][Math.min(5,Math.floor((level-1)/5))];}
export function levelLength(level){return 3300+Math.min(level-1,15)*35;}
