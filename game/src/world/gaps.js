export function makeGaps(length,level){const gaps=[{x:1780,w:175,side:1},{x:2580,w:170,side:-1}];if(level>10)gaps.push({x:length-440,w:135,side:1});return gaps;}
export function hasSupport(world,x,side){return !world.gaps.some(g=>g.side===side&&x>g.x&&x<g.x+g.w);}
