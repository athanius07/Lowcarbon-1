import fs from 'fs/promises';
import fetch from 'node-fetch';
const OUT='./harvester/out/rows.json';
const url = process.env.NETLIFY_REFRESH_URL; // e.g., https://<site>/.netlify/functions/lcrefresh
const key = process.env.HARVEST_SECRET;      // same value configured in Netlify env
if(!url||!key){ console.error('Missing NETLIFY_REFRESH_URL or HARVEST_SECRET env'); process.exit(1); }
const body = await fs.readFile(OUT,'utf8');
const rows = JSON.parse(body);
const res = await fetch(url,{ method:'POST', headers:{ 'content-type':'application/json','x-harvest-key': key }, body: JSON.stringify({ rows }) });
if(!res.ok){ console.error('Netlify refresh failed', await res.text()); process.exit(1); }
console.log('Netlify refresh ok', await res.text());
