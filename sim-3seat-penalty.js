const C=require('./cairn-3seat-engine');
const R=[];for(let i=0;i<3000;i++){const g=C.newGame(['a','b','c']);
 while(!g.over){const mv={};for(const p of g.players){const L=C.legalMoves(g,p);mv[p]=L.length?L[Math.random()*L.length|0]:null}C.resolve(g,mv)}
 R.push(C.score(g).scores)}
for(const x of [0.5]){const w={a:0,b:0,c:0};let t=0;
 for(const s of R){const q={...s,c:s.c-x};const top=Math.max(q.a,q.b,q.c);const W=['a','b','c'].filter(p=>q[p]===top);if(W.length>1)t++;else w[W[0]]++}
 console.log('penalty',x,JSON.stringify(w),'tie',t)}
