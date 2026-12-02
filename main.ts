import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';
import { buildDossier, DossierError, type DossierCaps } from './vendor/makefun-game.ts';
const ROOT=path.dirname(fileURLToPath(import.meta.url));
const OUT=path.resolve(process.env.MAKEFUN_OUTPUT_DIR||path.join(ROOT,'out'));
const DOSSIER_CAPS:DossierCaps={text_max_bytes:163840,screenshots:{max:4,max_bytes:262144},game_max_files:993,game_max_bytes:50331648,game_path_max_bytes:1000};
function countEntries(dir:string):number{return fs.readdirSync(dir,{withFileTypes:true}).reduce((sum,entry)=>sum+1+(entry.isDirectory()?countEntries(path.join(dir,entry.name)):0),0);}
try{
 if(!fs.existsSync(path.join(ROOT,'game/index.html')))throw new Error('Missing game/index.html');
 const shots=fs.readdirSync(path.join(ROOT,'screenshots')).filter(name=>/\.(jpe?g|png)$/i.test(name)).sort();
 if(shots.length!==4)throw new Error(`Expected 4 screenshots, found ${shots.length}`);
 for(const name of shots)if(fs.statSync(path.join(ROOT,'screenshots',name)).size>262144)throw new Error(`Screenshot exceeds 256 KiB: ${name}`);
 if(OUT===ROOT||OUT.startsWith(path.join(ROOT,'game')+path.sep)||OUT===path.join(ROOT,'game')||OUT===path.join(ROOT,'screenshots')||OUT.startsWith(path.join(ROOT,'screenshots')+path.sep))throw new Error('Output must be separate from source directories');
 fs.mkdirSync(OUT,{recursive:true});
 for(const name of ['game','screenshots']){fs.rmSync(path.join(OUT,name),{recursive:true,force:true});fs.cpSync(path.join(ROOT,name),path.join(OUT,name),{recursive:true});}
 fs.writeFileSync(path.join(OUT,'dossier.json'),buildDossier(OUT,DOSSIER_CAPS));
 console.log(`staged: ${countEntries(path.join(OUT,'game'))} game entries + ${shots.length} screenshots + dossier.json -> ${OUT}`);
}catch(error){console.error(error instanceof DossierError?error.message:error instanceof Error?error.message:String(error));process.exit(1);}
