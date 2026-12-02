export function frameClock(){let previous=0;return now=>{const dt=Math.min((now-previous)/1000,1/30);previous=now;return dt;};}
