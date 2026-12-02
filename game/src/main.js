import {createState} from './core/state.js';
import {startLoop} from './core/loop.js';
import {bindInput} from './input.js';
import {flip,moveVertical} from './systems/gravity.js';
import {collisions} from './systems/collisions.js';
import {beginLevel,checkDelivery} from './systems/delivery.js';
import {difficulty} from './systems/difficulty.js';
import {updateScore} from './systems/score.js';
import {updateParticles} from './systems/particles.js';
import {updatePractice} from './scenes/practice.js';
import {render} from './render/scene.js';
import {toggleMute} from './audio/synth.js';
const canvas=document.querySelector('canvas'),ctx=canvas.getContext('2d');let state=createState();
function start(mode='playing'){state=createState(mode);beginLevel(state);canvas.focus();}
function action(code){if(code==='KeyM'){toggleMute();return;}if(code==='KeyL'){start('practice');return;}if(code==='KeyR'){start();return;}if(code==='KeyP'&&['playing','practice'].includes(state.mode)){state.paused=!state.paused;return;}if(code==='Blur'&&['playing','practice'].includes(state.mode)){state.paused=true;return;}if(code==='Enter'&&(state.mode==='title'||state.mode==='gameover'||state.mode==='victory'||state.mode==='practice')){start();return;}if(code==='Click'&&['title','gameover','victory'].includes(state.mode)){start();return;}if(code==='Space'||code==='Click')flip(state);}
const input=bindInput(canvas,action);
function update(dt){const s=state;if(s.paused)return;s.time+=dt;if(!['playing','practice'].includes(s.mode))return;s.axis=input.axis();s.banner=Math.max(0,s.banner-dt);s.noticeTime=Math.max(0,s.noticeTime-dt);s.flipCooldown=Math.max(0,s.flipCooldown-dt);s.invincible=Math.max(0,s.invincible-dt);s.shake=Math.max(0,s.shake-dt);s.player.x+=(difficulty(s.level).speed+s.axis*85)*dt;moveVertical(s,dt);s.camera=Math.max(0,s.player.x-300);if(s.mode==='playing'||s.mode==='practice'){collisions(s);if(s.mode==='practice')updatePractice(s);checkDelivery(s);}updateScore(s);updateParticles(s,dt);}
// State inspection is intentionally available for deterministic browser verification.
window.__OJOL={get state(){return state;},start,flip:()=>flip(state)};
startLoop(update,()=>render(ctx,state));
