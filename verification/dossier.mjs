import assert from 'node:assert/strict';
import fs from 'node:fs';
import path from 'node:path';
import {createHash} from 'node:crypto';
import {buildDossier} from '../vendor/makefun-game.ts';
const dirs=process.argv.slice(2);assert.equal(dirs.length,2,'Usage: node verification/dossier.mjs out out-verify');
const caps={text_max_bytes:163840,screenshots:{max:4,max_bytes:262144},game_max_files:993,game_max_bytes:50331648,game_path_max_bytes:1000};
const contents=dirs.map(dir=>{const written=fs.readFileSync(path.join(dir,'dossier.json'));assert(written.length<=1.5*1024*1024,'Dossier exceeds 1.5 MiB');assert(written.equals(Buffer.from(buildDossier(dir,caps))),'Reconstructed dossier differs');console.log(`${createHash('sha256').update(written).digest('hex')}  ${dir}/dossier.json  (${written.length} bytes)`);return written;});
assert(contents[0].equals(contents[1]),'Independent staging outputs differ');console.log('PASS independent outputs and rebuilt dossiers are byte-identical.');
