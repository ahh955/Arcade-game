import http from 'node:http';
import fs from 'node:fs';
import path from 'node:path';
import {fileURLToPath} from 'node:url';
const root=path.join(path.dirname(fileURLToPath(import.meta.url)),'game');
const mime:Record<string,string>={'.html':'text/html; charset=utf-8','.js':'text/javascript; charset=utf-8','.css':'text/css; charset=utf-8','.jpg':'image/jpeg','.png':'image/png'};
http.createServer((req,res)=>{try{const requested=decodeURIComponent(new URL(req.url||'/','http://localhost').pathname);if(requested==='/favicon.ico'){res.writeHead(204);res.end();return;}const target=path.resolve(root,'.'+(requested==='/'?'/index.html':requested));if(!target.startsWith(root+path.sep)){res.writeHead(403);res.end('Forbidden');return;}const stat=fs.statSync(target);if(!stat.isFile())throw new Error('Not a file');res.writeHead(200,{'Content-Type':mime[path.extname(target)]||'application/octet-stream','Cache-Control':'no-store'});fs.createReadStream(target).pipe(res);}catch{res.writeHead(404);res.end('Not found');}}).listen(8080,'0.0.0.0',()=>console.log('OJOL LANGIT → http://localhost:8080'));
