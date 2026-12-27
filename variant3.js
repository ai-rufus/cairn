// Cairn-P with P3: racers that weigh a prize's current value. Racer goes for nearest prize only if value>=thr else plays random. 
const C=require('./cairn');const PR=[[3,3],[0,6],[6,0]];
function run(thr,q,n=2000){let col=0,tie=0;for(let i=0;i<n;i++){const g=C.newGame(['a','b'],{prizes:PR});
 while(!g.over){const mv={};for(const p of g.players){const L=C.legalMoves(g,p);if(!L.length){mv[p]=null;continue;}
  const pr=PR.filter(t=>!g.owner[t.join(',')]&&C.value(g,t.join(','))>=thr);
  if(pr.length&&Math.random()<q){const d=m=>Math.min(...pr.map(t=>Math.abs(t[0]-m[0])+Math.abs(t[1]-m[1])));const b=Math.min(...L.map(d));const B=L.filter(m=>d(m)===b);mv[p]=B[Math.random()*B.length|0];}
  else mv[p]=L[Math.random()*L.length|0];}
 C.resolve(g,mv);}
 col+=Object.values(g.hits).reduce((a,b)=>a+b,0);if(C.score(g).winners.length>1)tie++;}
 return `thr ${thr} q ${q}: prize collisions ${(col/n).toFixed(2)}/game, ties ${(100*tie/n).toFixed(1)}%`}
for(const thr of [1,2,3])console.log(run(thr,0.9));
