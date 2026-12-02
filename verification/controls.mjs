import assert from 'node:assert/strict';
import {hit} from '../game/src/systems/collisions.js';
const events=new Map();let pending,time=0;
const context=new Proxy({createLinearGradient:()=>({addColorStop(){}})}, {get:(o,k)=>k in o?o[k]:()=>{},set:(o,k,v)=>(o[k]=v,true)});
const canvas={getContext:()=>context,focus(){},addEventListener:(key,fn)=>events.set('canvas:'+key,fn)};
globalThis.document={querySelector:()=>canvas};
globalThis.window={addEventListener:(key,fn)=>events.set(key,fn)};
globalThis.requestAnimationFrame=fn=>{pending=fn;};
await import('../game/src/main.js');
const state=()=>window.__OJOL.state;
const key=code=>{events.get('keydown')({code,repeat:false,preventDefault(){}});events.get('keyup')({code});};
const frames=count=>{for(let i=0;i<count;i++){time+=1000/60;pending(time);}};
frames(1);assert.equal(state().mode,'title');key('Enter');frames(50);assert.equal(state().mode,'playing');assert(state().coins>0);const floorY=state().player.y;key('Space');frames(32);assert.equal(state().gravity,-1);assert.equal(state().player.y,175);assert(state().player.y<floorY-300);key('Space');frames(32);assert.equal(state().player.y,545);
key('KeyP');const pausedX=state().player.x;frames(60);assert.equal(state().player.x,pausedX);key('KeyP');frames(1);assert(state().player.x>pausedX);
key('KeyR');frames(1);assert.equal(state().level,1);assert.equal(state().lives,3);assert.equal(state().coins,0);
let i=0;while(state().level===1&&state().mode==='playing'&&i++<1800){const s=state(),p=s.player;const ahead=s.world.obstacles.find(o=>o.x-p.x> -60&&o.x-p.x<200);const gap=s.world.gaps.find(g=>g.x+g.w>p.x&&g.x-p.x<180);let desired=s.gravity;if(ahead)desired=-ahead.side;if(gap)desired=-gap.side;if(desired!==s.gravity&&s.flipCooldown<=0)key('Space');frames(1);}
assert.equal(state().level,2,`Autopilot failed at x=${state().player.x}, mode=${state().mode}`);assert.equal(state().delivered,1);assert.equal(state().lives,3);assert(state().coins>=5);console.log('PASS actual main loop: Enter starts; running collects coins; Space physically reaches ceiling and back; P freezes and resumes; R resets; unmodified route 1 completed with three hearts.');
for(let i=0;i<3;i++){state().invincible=0;hit(state());}frames(1);assert.equal(state().mode,'gameover');key('KeyR');assert.equal(state().mode,'playing');assert.equal(state().lives,3);key('KeyL');frames(1);assert.equal(state().mode,'practice');assert(state().world.gates.length>0);key('Enter');assert.equal(state().mode,'playing');console.log('PASS forced three-heart loss reaches game over; R instantly restarts; L opens practice; Enter exits practice into a new run.');
console.log('These controls were verified in Node with a Canvas/DOM shim, not in Chromium.');
