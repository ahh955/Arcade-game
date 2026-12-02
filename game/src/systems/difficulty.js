export function difficulty(level){const tier=Math.floor((level-1)/5);return {speed:235+tier*25,spacing:410-tier*32,tier};}
