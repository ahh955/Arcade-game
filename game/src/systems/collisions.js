import {obstacleY} from '../entities/obstacle.js';
import {resetCombo,addCombo} from './combo.js';
import {burst} from './particles.js';
import {sound} from '../audio/synth.js';
export function hit(s){if(s.invincible>0||s.mode==='practice')return;s.lives--;s.levelHits++;s.invincible=1.5;s.shake=.3;resetCombo(s);burst(s,s.player.x,s.player.y,'#ff713e',20);sound('hit');if(s.lives<=0){s.mode='gameover';s.notice='Tiga benturan. Besok coba lagi.';}}
export function collisions(s){const p=s.player;for(const c of s.world.coins){if(!c.taken&&Math.hypot(p.x-c.x,p.y-c.y)<p.r+c.r){c.taken=true;s.coins+=c.value;s.levelCoins++;s.coinScore+=c.value*s.combo;burst(s,c.x,c.y,'#ffd26e',8);sound('coin');}}for(const o of s.world.obstacles){const y=obstacleY(o,s.time),dx=Math.abs(p.x-o.x),dy=Math.abs(p.y-y);const hitbox=o.motion==='open'&&Math.sin(s.time*2+o.phase)<-.4?.4:1;if(dx<o.w*.5*hitbox+p.r*.7&&dy<o.h*.5*hitbox+p.r*.7)hit(s);if(!o.passed&&p.x>o.x+o.w/2+p.r){o.passed=true;if(dy<o.h/2+90&&s.invincible<=0){addCombo(s);s.notice='NYARIS! +COMBO';s.noticeTime=1.2;}}}}
