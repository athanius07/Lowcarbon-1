import fetch from 'node-fetch';
import * as cheerio from 'cheerio';
const PRN = 'https://www.prnewswire.com/news-releases/sany-impresses-at-bauma-2025-with-sustainable-lineup-and-digital-intelligence-302435821.html';
const OEM = 'https://www.sanyglobal.com/press_releases/4583';
export async function fetchSany(){
  const rows=[];
  const res = await fetch(PRN); const html = await res.text(); const $ = cheerio.load(html); const body=$('body').text();
  const models=[
    { model:'SY215E', type:'Excavator' },
    { model:'SY35E', type:'Excavator' },
    { model:'SY19E', type:'Excavator' },
    { model:'SW956E', type:'Wheel loader' },
    { model:'STR50E', type:'Roller' },
    { model:'STH625E', type:'Telehandler' },
    { model:'SCC2000A-EV', type:'Crawler crane' }
  ];
  for(const m of models){
    if(body.includes(m.model)){
      rows.push({ 'Power use':'Battery','OEM name':'SANY','Country of origin':'China','Vehicle type':m.type,'Model':m.model,'Class (t)':'','Engine power':'','Blade size (grader)':'','Bucket size (exc/loader)':'','Year of release':'2025 (bauma)','Status':'Released / Market intro','Link':PRN,'Link date (YYYY-MM-DD)':'2025-04-23' });
    }
  }
  try{ await fetch(OEM).then(r=>r.text()); }catch{}
  return rows;
}
