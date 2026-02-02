// app/netlify/functions/lcrefresh.js
let getStore; try { ({ getStore } = require('@netlify/blobs')); } catch (_) { getStore = null; }
function makeNoopStore(){ let memory={}; return { async get(k,{type}={}){const v=memory[k]; if(!v) return null; return type==='json'? JSON.parse(v):v;}, async setJSON(k,val){memory[k]=JSON.stringify(val);} }; }
function store(){ if(!getStore) return makeNoopStore(); try{ return getStore({ name:'lowcarbon-equipment' }); } catch{ return makeNoopStore(); } }

// Accepts POST with body { rows: [...] } and header x-harvest-key that must match HARVEST_SECRET
exports.handler = async (event) => {
  const s = store();
  if (event.httpMethod === 'POST'){
    const key = event.headers['x-harvest-key'] || event.headers['X-Harvest-Key'];
    if (!process.env.HARVEST_SECRET || key !== process.env.HARVEST_SECRET){
      return { statusCode: 401, body: 'Unauthorized' };
    }
    try {
      const payload = JSON.parse(event.body||'{}');
      const rows = Array.isArray(payload.rows) ? payload.rows : [];
      if (!rows.length) return { statusCode: 400, body: 'No rows in payload' };
      await s.setJSON('rows.json', rows);
      return { statusCode: 200, body: JSON.stringify({ ok:true, count: rows.length, ts: new Date().toISOString() }) };
    } catch (e){
      return { statusCode: 400, body: 'Invalid JSON payload' };
    }
  }
  // GET fallback: no-op cache warm (kept for manual checks)
  const rows = (await s.get('rows.json',{type:'json'})) || [];
  return { statusCode: 200, body: JSON.stringify({ ok:true, count: rows.length, ts: new Date().toISOString() }) };
};
