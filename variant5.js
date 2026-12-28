// Cairn-P: adaptive racers. After a collision a seat's go-probability g drops by factor k; after a quiet round it recovers by r (cap 1).
const C=require('./cairn');const PR=[[3,3],[0,6],[6,0]];
function run(k,r,n=2000){let t=0,col=0,rounds=0,w={a:0,b:0};for(let i=0;i<n;i++){const g=C.newGame(['a','b'],{prizes:PR});const G={a:1,b:1};
 while(!g.over){const mv={};const before=Object.values(g.hits).reduce((x,y)=>x+y,0);for(const p of g.players){const L=C.legalMoves(g,p);if(!L.length){mv[p]=null;continue;}
  const pr=PR.filter(t=>!g.owner[t.join(',')]&&C.value(g,t.join(','))>=2);
  if(pr.length&&Math.random()<0.95){const d=m=>Math.min(...pr.map(t=>Math.abs(t[0]-m[0])+Math.abs(t[1]-m[1])));
   const b=Math.min(...L.map(d));const B=L.filter(m=>d(m)===b);const near=b<=1;
   mv[p]=(near&&Math.random()>G[p])?L[Math.random()*L.length|0]:B[Math.random()*B.length|0];}
  else mv[p]=L[Math.random()*L.length|0];}
 C.resolve(g,mv);const after=Object.values(g.hits).reduce((x,y)=>x+y,0);
 for(const p of ['a','b'])G[p]=after>before?G[p]*k:Math.min(1,G[p]+r);rounds++}
 col+=Object.values(g.hits).reduce((x,y)=>x+y,0);const s=C.score(g);if(s.winners.length>1)t++;else w[s.winners[0]]++}
 return `k=${k} r=${r}: coll ${(col/n).toFixed(2)} tie ${(100*t/n).toFixed(0)}% a ${(100*w.a/n).toFixed(0)}% b ${(100*w.b/n).toFixed(0)}%`}
for(const [k,r] of [[1,0],[.8,.1],[.5,.1],[.5,.3],[.3,.05]])console.log(run(k,r));
