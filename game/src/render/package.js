import {box,line,text} from './draw.js';
export function drawPackage(c,s){const x=s.world.package.x-s.camera;if(x>1400)return;line(c,x,CEILING_Y(),x,568,'#fff3d688',2);box(c,x-32,320,64,60,7,'#d69b5e','#ffedc8');line(c,x,322,x,378,'#fff0c8',9);text(c,'ANTAR',x,305,17,'#173946',900,'center');text(c,'PAKET '+s.level,x,407,14,'#173946',800,'center');}
function CEILING_Y(){return 152;}
