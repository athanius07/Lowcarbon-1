import fetch from 'node-fetch';
const PRN='https://www.prnewswire.com/news-releases/solid-innovation-for-green-tomorrow-xcmg-to-launch-new-energy-series-and-lineup-over-40-flagship-products-at-bauma-2025-302402923.html';
const XE215EV='https://electrek.co/2025/04/10/xcmg-launches-xe215ev-battery-swap-electric-excavator-ahead-of-bauma/';
const XC9150='https://www.xcmgglobal.com/news/news-detail-758.htm';
export async function fetchXCMG(){
  return [
    { 'Power use':'Various (Battery / Hybrid / Hydrogen / Methanol)','OEM name':'XCMG','Country of origin':'China','Vehicle type':'Portfolio (multiple)','Model':'New Energy Series (bauma 2025)','Class (t)':'','Engine power':'','Blade size (grader)':'','Bucket size (exc/loader)':'','Year of release':'2025 (bauma)','Status':'Portfolio announcement','Link':PRN,'Link date (YYYY-MM-DD)':'2025-03-17' },
    { 'Power use':'Battery','OEM name':'XCMG','Country of origin':'China','Vehicle type':'Excavator','Model':'XE215EV','Class (t)':'≈25 t class','Engine power':'','Blade size (grader)':'','Bucket size (exc/loader)':'','Year of release':'2025 (bauma)','Status':'Released / Market intro','Link':XE215EV,'Link date (YYYY-MM-DD)':'2025-04-10' },
    { 'Power use':'Battery','OEM name':'XCMG','Country of origin':'China','Vehicle type':'Wheel loader','Model':'XC9150-EV (15-ton)','Class (t)':'15 t loader','Engine power':'','Blade size (grader)':'','Bucket size (exc/loader)':'','Year of release':'2025','Status':'Released / Market intro','Link':XC9150,'Link date (YYYY-MM-DD)':'2025-10-19' }
  ];
}
