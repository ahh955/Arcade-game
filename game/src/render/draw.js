export function box(c,x,y,w,h,r=12,fill='#102e3b',stroke=null){c.beginPath();c.roundRect(x,y,w,h,r);c.fillStyle=fill;c.fill();if(stroke){c.strokeStyle=stroke;c.lineWidth=1;c.stroke();}}
export function text(c,value,x,y,size=18,color='#fff3d6',weight=500,align='left'){c.fillStyle=color;c.font=`${weight} ${size}px "Trebuchet MS", Arial, sans-serif`;c.textAlign=align;c.fillText(value,x,y);c.textAlign='left';}
export function line(c,x,y,x2,y2,color,width=2){c.strokeStyle=color;c.lineWidth=width;c.beginPath();c.moveTo(x,y);c.lineTo(x2,y2);c.stroke();}
export function circle(c,x,y,r,color){c.fillStyle=color;c.beginPath();c.arc(x,y,r,0,Math.PI*2);c.fill();}
