{
const playIcon='<svg class="play" viewBox="0 0 24 24" aria-hidden="true"><path d="M5 3l15 9-15 9z" fill="currentColor"/></svg>';
const apps=[
 {name:'AstroLens',sub:'Space Explorer',c:'#7fd1ff',cat:'Education · ages 13+',id:'com.abdel.solarexporter3d',
  icon:'<svg viewBox="0 0 72 72"><rect x="3" y="3" width="66" height="66" rx="18" fill="#1b1340" stroke="#1b1340" stroke-width="3"/><ellipse cx="36" cy="38" rx="25" ry="8" fill="none" stroke="#ffd23f" stroke-width="3"/><circle cx="36" cy="38" r="15" fill="#ff8a4c"/><path d="M11 38a25 8 0 0 0 50 0" fill="none" stroke="#ffd23f" stroke-width="3"/><circle cx="56" cy="16" r="3" fill="#fff"/><circle cx="16" cy="18" r="2" fill="#fff"/></svg>',
  pts:['Explore the solar system in interactive 3D','Take a guided tour of the planets','See NASA\u2019s picture of the day and browse a NASA image gallery','3D Lab for close-up looks at each planet']},
 {name:'LunoGrid',sub:'Logic Puzzles',c:'#ff8f8f',cat:'Puzzle game',id:'com.abdel.tangogame',
  icon:'<svg viewBox="0 0 72 72"><rect x="3" y="3" width="66" height="66" rx="18" fill="#fff" stroke="#1b1340" stroke-width="3"/><g stroke="#1b1340" stroke-width="2.5"><path d="M14 29h44M14 43h44M29 14v44M43 14v44"/></g><circle cx="21.5" cy="21.5" r="5" fill="#ffd23f"/><path d="M36 16.5a5 5 0 1 0 0 10a4 4 0 0 1 0-10z" fill="#2f5bff"/><circle cx="50.5" cy="36" r="5" fill="#ffd23f"/><path d="M21.5 31a5 5 0 1 0 0 10a4 4 0 0 1 0-10z" fill="#2f5bff"/><circle cx="36" cy="50.5" r="5" fill="#ffd23f"/></svg>',
  pts:['Grid-based logic puzzles that train your brain','Fill the grid by following the clues','Play at your own pace, one puzzle at a time']},
 {name:'ScanSpend',sub:'Receipt budget scanner',c:'#5fe3a8',cat:'Tools · works offline',id:'com.abdel.receipt2budget',
  icon:'<svg viewBox="0 0 72 72"><rect x="3" y="3" width="66" height="66" rx="18" fill="#19c37d" stroke="#1b1340" stroke-width="3"/><path d="M22 14h28v40l-4.7-4-4.7 4-4.6-4-4.7 4-4.6-4-4.7 4z" fill="#fff" stroke="#1b1340" stroke-width="2.5" stroke-linejoin="round"/><g fill="#1b1340"><rect x="27" y="22" width="18" height="3" rx="1.5"/><rect x="27" y="29" width="14" height="3" rx="1.5" opacity=".4"/><rect x="27" y="36" width="16" height="3" rx="1.5" opacity=".4"/></g></svg>',
  pts:['Scan receipts with on-device text recognition (OCR)','Set budgets and track where your money goes','Reminders, exports and backups','Works offline, so your receipts stay on your phone']}
];
document.getElementById('appList').innerHTML=apps.map(a=>`
 <article class="app" style="--c:${a.c}">
  <div class="top">${a.icon}<div><h3>${a.name}</h3><div class="tag">${a.sub}</div></div></div>
  <div class="body">
   <div style="color:var(--soft);font-weight:800;font-size:14px">${a.cat}</div>
   <ul>${a.pts.map(p=>`<li>${p}</li>`).join('')}</ul>
   <a class="btn" href="https://play.google.com/store/apps/details?id=${a.id}">${playIcon}Get it on Google Play</a>
  </div>
 </article>`).join('');

// LunoGrid hero grid
const g=document.getElementById('grid');
const pat=['sm.sm','m.ms.','.s.ms','sm..m','.msm.'];
let h='';
pat.forEach((r,y)=>[...r].forEach((ch,x)=>{
 const X=x*22,Y=y*22;
 h+=`<rect x="${X}" y="${Y}" width="20" height="20" rx="5" fill="#fff" stroke="#1b1340" stroke-width="2"/>`;
 if(ch==='s')h+=`<circle cx="${X+10}" cy="${Y+10}" r="6" fill="#ffd23f" stroke="#1b1340" stroke-width="1.5"/>`;
 if(ch==='m')h+=`<path d="M${X+12} ${Y+4}a6 6 0 1 0 0 12a5 5 0 0 1 0-12z" fill="#2f5bff"/>`;
}));
g.innerHTML=h;
document.getElementById('yr').textContent=new Date().getFullYear();
}
