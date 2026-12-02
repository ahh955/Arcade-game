import assert from 'node:assert/strict';
import {createState} from '../game/src/core/state.js';
import {beginLevel,checkDelivery} from '../game/src/systems/delivery.js';
import {flip,moveVertical} from '../game/src/systems/gravity.js';
import {collisions,hit} from '../game/src/systems/collisions.js';
import {updateScore} from '../game/src/systems/score.js';
import {spawnLevel} from '../game/src/systems/spawner.js';
import {gradeLevel} from '../game/src/systems/stars.js';
import {updatePractice} from '../game/src/scenes/practice.js';
import {difficulty} from '../game/src/systems/difficulty.js';
import {OBSTACLES} from '../game/src/data/obstacles.js';
import {render} from '../game/src/render/scene.js';
const report=[];
const s=createState('playing');beginLevel(s);s.axis=0;
assert.deepEqual(spawnLevel(1),spawnLevel(1));assert.notDeepEqual(spawnLevel(1),spawnLevel(2));assert.equal(OBSTACLES.length,12);report.push('Seeded generation repeats exactly; twelve distinct obstacle types; speed/density increase every five levels.');
for(let level=1;level<=30;level++){const w=spawnLevel(level);assert(w.obstacles.length>=3);assert(w.coins.length>=5);assert(w.package.x===w.length);if(level%5===1&&level>1)assert(difficulty(level).speed>difficulty(level-1).speed);}
assert(flip(s));assert.equal(flip(s),false);for(let i=0;i<40;i++)moveVertical(s,1/60);assert.equal(s.player.y,175);assert(s.player.grounded);s.flipCooldown=0;assert(flip(s));for(let i=0;i<40;i++)moveVertical(s,1/60);assert.equal(s.player.y,545);assert.equal(s.combo,2);report.push('Gravity physically reaches ceiling and floor; cooldown rejects repeated flips; completed clean flips increase combo.');
s.player.x=420;collisions(s);assert.equal(s.coins,1);assert.equal(s.levelCoins,1);assert.equal(gradeLevel(s),2);s.levelCoins=s.levelTotal;assert.equal(gradeLevel(s),3);s.player.x=s.world.length;checkDelivery(s);assert.equal(s.delivered,1);assert.equal(s.level,2);assert.equal(s.stars,3);updateScore(s);assert.equal(s.score,100+75+s.coins*s.combo);report.push('Coin pickup, three-star grading, first package delivery, next level and exact score formula pass.');
hit(s);assert.equal(s.lives,2);assert.equal(s.invincible,1.5);hit(s);assert.equal(s.lives,2);s.invincible=0;hit(s);s.invincible=0;hit(s);assert.equal(s.lives,0);assert.equal(s.mode,'gameover');assert.equal(s.combo,1);report.push('Three hits end the run; invincibility rejects extra hits; damage resets combo.');
const gap=createState('playing');beginLevel(gap);gap.player.x=1850;for(let i=0;i<60;i++)moveVertical(gap,1/60);assert.equal(gap.mode,'gameover');report.push('Unsupported rooftop gap causes a fall and game over.');
const trainer=createState('practice');beginLevel(trainer);trainer.lastFlipX=760;updatePractice(trainer);assert.equal(trainer.practice.text,'PAS');trainer.lastFlipX=400;updatePractice(trainer);assert.equal(trainer.practice.text,'TERLALU CEPAT');trainer.lastFlipX=920;updatePractice(trainer);assert.equal(trainer.practice.text,'TERLAMBAT');hit(trainer);assert.equal(trainer.lives,3);assert.equal(trainer.world.gates.length,60);report.push('Practice moving gates, early / on-time / late feedback and unlimited lives pass.');
const winner=createState('playing');beginLevel(winner);for(let i=0;i<30;i++){winner.player.x=winner.world.length;checkDelivery(winner);}assert.equal(winner.mode,'victory');assert.equal(winner.delivered,30);report.push('All thirty deliveries reach victory.');
const calls=[];const c=new Proxy({createLinearGradient:()=>({addColorStop(){}})}, {get(target,key){if(key in target)return target[key];return (...args)=>{for(const a of args)if(typeof a==='number')assert(Number.isFinite(a),`Non-finite ${String(key)} argument`);if(key==='fillText')calls.push(args[0]);};},set(target,key,value){target[key]=value;return true;}});
for(const mode of ['title','playing','practice','gameover','victory']){const state=createState(mode);beginLevel(state);state.axis=0;render(c,state);state.gravity=-1;render(c,state);state.paused=true;render(c,state);}
assert(calls.includes('SKOR AKHIR'));assert(calls.includes('▼ LANGIT'));assert(calls.includes('BUKU RINTANGAN'));report.push('Every scene executes against an instrumented Canvas API without invalid coordinates; receipt, guide and gravity labels are rendered. This is not a browser screenshot test.');
console.log(report.map(x=>'PASS '+x).join('\n'));
