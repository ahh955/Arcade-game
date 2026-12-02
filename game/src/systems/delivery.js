import {gradeLevel} from './stars.js';
import {spawnLevel} from './spawner.js';
import {createPlayer} from '../entities/player.js';
import {sound} from '../audio/synth.js';
export function beginLevel(s){s.world=spawnLevel(s.level,s.mode==='practice');s.player=createPlayer();s.camera=0;s.gravity=1;s.levelHits=0;s.levelCoins=0;s.levelTotal=s.world.coins.length;s.banner=3;s.invincible=0;s.flipCooldown=0;}
export function checkDelivery(s){if(s.mode!=='playing'||s.player.x<s.world.package.x)return;const stars=gradeLevel(s);s.stars+=stars;s.grades.push(stars);s.delivered++;sound('deliver');if(s.delivered===30){s.mode='victory';s.notice='Semua paket tiba sebelum hujan!';return;}s.level++;beginLevel(s);s.notice=`PAKET TERKIRIM  ${'★'.repeat(stars)}${'☆'.repeat(3-stars)}`;s.noticeTime=3;}
