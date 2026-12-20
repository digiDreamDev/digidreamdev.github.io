{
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
