import {background} from './background.js';
import {surfaces} from './surfaces.js';
import {drawPlayer} from './courier.js';
import {drawObstacles} from './obstacles.js';
import {drawCoins} from './coins.js';
import {drawPackage} from './package.js';
import {drawParticles} from './particles.js';
import {drawGates} from './gates.js';
import {hud} from './hud.js';
import {title} from '../scenes/title.js';
import {gameover} from '../scenes/gameover.js';
import {pause} from './pause.js';
import {practiceOverlay} from './practice.js';
export function render(c,s){c.clearRect(0,0,1280,720);if(s.mode==='title'){title(c,s);return;}c.save();if(s.shake>0)c.translate(Math.sin(s.time*170)*s.shake*16,Math.cos(s.time*130)*s.shake*9);background(c,s);surfaces(c,s);drawPackage(c,s);drawCoins(c,s);drawObstacles(c,s);drawGates(c,s);drawPlayer(c,s);drawParticles(c,s);c.restore();hud(c,s);if(s.mode==='practice')practiceOverlay(c,s);if(s.mode==='gameover'||s.mode==='victory')gameover(c,s);if(s.paused)pause(c);}
