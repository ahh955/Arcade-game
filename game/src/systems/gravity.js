import {FLOOR,CEILING} from '../core/constants.js';
import {hasSupport} from '../world/gaps.js';
import {addCombo} from './combo.js';
import {sound} from '../audio/synth.js';
export function flip(s){if(s.flipCooldown>0||s.paused||!['playing','practice'].includes(s.mode))return false;s.cleanFlip=s.player.grounded&&s.invincible<=0;s.gravity*=-1;s.player.grounded=false;s.player.vy=s.gravity*570;s.flipCooldown=.25;s.flips++;s.lastFlipX=s.player.x;s.flipInProgress=true;sound('flip');return true;}
export function moveVertical(s,dt){const p=s.player;p.vy+=s.gravity*1900*dt;p.y+=p.vy*dt;p.grounded=false;const surface=s.gravity===1?FLOOR-p.r:CEILING+p.r;const crossed=s.gravity===1?p.y>=surface:p.y<=surface;if(crossed&&hasSupport(s.world,p.x,s.gravity)){p.y=surface;p.vy=0;p.grounded=true;if(s.flipInProgress){if(s.cleanFlip&&s.invincible<=0)addCombo(s);s.flipInProgress=false;}}if(p.y>770||p.y< -50){if(s.mode==='practice'){p.y=FLOOR-p.r;s.gravity=1;p.vy=0;}else{s.mode='gameover';s.notice='Paket jatuh di celah kota';}}}
