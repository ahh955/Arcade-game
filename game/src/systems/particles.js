export function burst(s,x,y,color,count=12){for(let i=0;i<count;i++){const angle=i/count*Math.PI*2;s.particles.push({x,y,vx:Math.cos(angle)*120,vy:Math.sin(angle)*120,life:.65,color});}}
export function updateParticles(s,dt){for(const p of s.particles){p.x+=p.vx*dt;p.y+=p.vy*dt;p.life-=dt;}s.particles=s.particles.filter(p=>p.life>0);}
