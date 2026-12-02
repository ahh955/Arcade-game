import {frameClock} from './clock.js';
export function startLoop(update,render){const tick=frameClock();function frame(now){update(tick(now));render();requestAnimationFrame(frame);}requestAnimationFrame(frame);}
