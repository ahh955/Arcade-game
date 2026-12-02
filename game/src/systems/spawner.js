import {mulberry32} from '../core/random.js';
import {SEED,FLOOR,CEILING} from '../core/constants.js';
import {OBSTACLES} from '../data/obstacles.js';
import {levelLength} from '../data/levels.js';
import {difficulty} from './difficulty.js';
import {createObstacle} from '../entities/obstacle.js';
import {createCoin} from '../entities/coin.js';
import {createPackage} from '../entities/package.js';
import {createGates} from '../entities/gate.js';
import {makeGaps} from '../world/gaps.js';
import {segments} from '../world/bridges.js';
export function spawnLevel(level,practice=false){const rng=mulberry32(SEED+level*773),length=practice?1000000:levelLength(level),gaps=practice?[]:makeGaps(length,level),obstacles=[],coins=[];const count=practice?0:Math.floor((length-900)/difficulty(level).spacing);for(let i=0;i<count;i++){const x=950+i*difficulty(level).spacing;const type=OBSTACLES[(i+(level-1)*3)%12];if(!gaps.some(g=>Math.abs(g.x-x)<210)){const o=createObstacle(type,x,rng);obstacles.push(o);coins.push(createCoin(x-95,o.side===1?FLOOR-35:CEILING+35,true));coins.push(createCoin(x+90,o.side===1?CEILING+35:FLOOR-35,true));}}for(let x=420;x<820;x+=95)coins.push(createCoin(x,FLOOR-33));return {length,gaps,obstacles,coins,gates:practice?createGates():[],package:createPackage(length),floor:segments(length,gaps,1),ceiling:segments(length,gaps,-1)};}
