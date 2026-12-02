import {FLOOR,CEILING} from '../core/constants.js';
export function createGates(){return Array.from({length:60},(_,i)=>({x:950+i*520,side:i%2===0?-1:1,phase:i*.8,passed:false}));}
export function gateOpening(g,time){const center=(g.side===1?FLOOR-35:CEILING+35)+Math.sin(time*1.8+g.phase)*14;return {top:center-78,bottom:center+78};}
