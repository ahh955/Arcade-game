import {skyline} from '../world/skyline.js';
import {box,line} from './draw.js';
const buildings=skyline();
export function drawCity(c,camera=0,cool=false){for(let layer=0;layer<2;layer++){for(const b of buildings){let x=(b.x-camera*(layer?.23:.1))%2700;if(x< -120)x+=2700;const h=b.h*(layer?1:.75),y=584-h;box(c,x,y,b.w,h+150,2,layer?(cool?'#285267':'#6e7f7d'):(cool?'#416b7c':'#b8b1a0'));if(b.roof>.65)line(c,x+b.w/2,y,x+b.w/2,y-25,layer?'#617b7c':'#b8b1a0',3);if(layer)for(let row=0;row<5;row++)for(let col=0;col<3;col++){c.fillStyle=(row+col)%3?'#a4c6bb66':'#ffe2a4bb';c.fillRect(x+10+col*13,y+15+row*27,5,10);}}}c.fillStyle=cool?'#122f47':'#314f56';c.fillRect(0,625,1280,95);}
