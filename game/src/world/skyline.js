import {mulberry32} from '../core/random.js';
export function skyline(){const rng=mulberry32(8502);return Array.from({length:32},(_,i)=>({x:i*85,w:45+rng()*55,h:60+rng()*235,roof:rng(),lights:rng()>.4}));}
