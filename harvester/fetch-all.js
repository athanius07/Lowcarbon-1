import { fetchSany } from './sources/sany.js';
import { fetchLiuGong } from './sources/liugong.js';
import { fetchXCMG } from './sources/xcmg.js';
import { fetchCaterpillar } from './sources/caterpillar.js';
import { fetchKomatsu } from './sources/komatsu.js';
import { fetchLiebherr } from './sources/liebherr.js';
import { fetchSandvik } from './sources/sandvik.js';
import { fetchEpiroc } from './sources/epiroc.js';
import { fetchNormet } from './sources/normet.js';
import fs from 'fs/promises';
import path from 'path';

function dedupe(rows){ const seen=new Set(); return rows.filter(r=>{ const k=`${(r['OEM name']||'').trim()}|${(r['Model']||'').trim()}|${(r['Vehicle type']||'').trim()}`; if(seen.has(k)) return false; seen.add(k); return true; }); }

const OUT_DIR = path.join(process.cwd(),'harvester','out');
const OUT = path.join(OUT_DIR,'rows.json');

(async ()=>{
  const providers=[fetchSany, fetchLiuGong, fetchXCMG, fetchCaterpillar, fetchKomatsu, fetchLiebherr, fetchSandvik, fetchEpiroc, fetchNormet];
  const results = await Promise.allSettled(providers.map(p=>p()));
  const rows = dedupe(results.filter(r=>r.status==='fulfilled').flatMap(r=>r.value));
  await fs.mkdir(OUT_DIR,{recursive:true});
  await fs.writeFile(OUT, JSON.stringify(rows,null,2), 'utf8');
  console.log(`OK • harvested rows=${rows.length}`);
})();
