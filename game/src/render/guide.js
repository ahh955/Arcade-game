import {OBSTACLES} from '../data/obstacles.js';
import {box,text} from './draw.js';
import {obstacleIcon} from './obstacles.js';
export function guide(c,time){text(c,'BUKU RINTANGAN',54,449,13,'#b4d1c8',900);text(c,'12 WAJAH JAKARTA. SATU CARA LOLOS: BALIK.',1225,449,11,'#82a7ac',700,'right');for(let i=0;i<12;i++){const o=OBSTACLES[i],x=54+(i%6)*198,y=464+Math.floor(i/6)*90;box(c,x,y,185,79,9,'#173b47','#335764');obstacleIcon(c,o.kind,x+30,y+35,time,.43);text(c,String(i+1).padStart(2,'0'),x+164,y+17,9,'#6e979e',800,'right');text(c,o.name,x+60,y+35,12,'#fff0ce',800);const words=o.hint.split(' ');text(c,words.slice(0,2).join(' '),x+60,y+52,10,'#98b7b6',500);text(c,words.slice(2).join(' '),x+60,y+65,10,'#98b7b6',500);}}
