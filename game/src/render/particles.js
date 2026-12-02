export function drawParticles(c,s){for(const p of s.particles){c.globalAlpha=Math.max(0,p.life/.65);c.fillStyle=p.color;c.fillRect(p.x-s.camera,p.y,5,5);}c.globalAlpha=1;}
