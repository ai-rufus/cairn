// Cairn-P variant sim: prize cells worth 3. Bots: with prob q pick legal cell minimising distance to nearest unclaimed prize, else random.
const C=require('./cairn');
const PRIZES=[[3,3],[0,6],[6,0]].map(x=>x.join(','));
function play(q){const dead=new Set();let g=C.newGame(['a','b']);let coll=0,tie=0;
 while(!g.over){const mv={};for(const p of g.players){const L=C.legalMoves(g,p);if(!L.length){mv[p]=null;continue;}
  if(Math.random()<q){const pr=PRIZES.filter(k=>!g.owner[k]).map(k=>k.split(',').map(Number));
   if(pr.length){const d=m=>Math.min(...pr.map(t=>Math.abs(t[0]-m[0])+Math.abs(t[1]-m[1])));const best=Math.min(...L.map(d));const B=L.filter(m=>d(m)===best);mv[p]=B[Math.random()*B.length|0];continue;}}
  mv[p]=L[Math.random()*L.length|0];}
  C.resolve(g,mv);{const ev=g.log.at(-1).events.filter(e=>/collide/.test(e));coll+=ev.length;ev.forEach(e=>{const k=e.match(/on (\d,\d)/)[1];dead.add(k)});}}
 const s={a:0,b:0};for(const[k,o]of Object.entries(g.owner)){if(o==='#')continue;s[o]+=(PRIZES.includes(k)&&!dead.has(k))?3:1;}
 return {coll,tie:s.a===s.b};}
for(const q of [0,0.5,0.9]){let n=2000,c=0,t=0;for(let i=0;i<n;i++){const r=play(q);c+=r.coll;t+=r.tie;}console.log('q',q,'collisions/game',(c/n).toFixed(2),'tie%',(100*t/n).toFixed(1));}
