import fetch from 'node-fetch';
import * as cheerio from 'cheerio';
const IVT='https://www.ivtinternational.com/news/construction/liugong-new-battery-electric-vehicles-at-bauma.html';
const ELEC='https://electrek.co/2025/04/12/liugong-brings-battery-electric-construction-equipment-portfolio-to-bauma/';
export async function fetchLiuGong(){
  const rows=[]; const pages=[IVT,ELEC];
  const models=[
    { model:'870HE', type:'Wheel loader' },
    { model:'924FE', type:'Excavator' },
    { model:'9018FE', type:'Excavator' },
    { model:'DR50CE', type:'Dump truck' },
    { model:'4280DE', type:'Grader' }
  ];
  for(const u of pages){
    const res=await fetch(u); const html=await res.text(); const $=cheerio.load(html); const text=$('body').text();
    for(const m of models){ if(text.includes(m.model)) rows.push({ 'Power use':'Battery','OEM name':'LiuGong','Country of origin':'China','Vehicle type':m.type,'Model':m.model,'Class (t)':'','Engine power':'','Blade size (grader)':(m.type==='Grader'?'':''),'Bucket size (exc/loader)':'','Year of release':'2025 (bauma)','Status':'Released / Market intro','Link':u,'Link date (YYYY-MM-DD)':'2025-04-17' }); }
  }
  return dedupe(rows);
}
function dedupe(a){ const seen=new Set(); return a.filter(r=>{ const k=`${r['OEM name']}|${r.Model}|${r['Vehicle type']}`; if(seen.has(k)) return false; seen.add(k); return true; }); }
