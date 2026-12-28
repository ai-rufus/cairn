const C=require('./cairn-3seat-engine');
for(const k of [0,1,2,3]){const w={a:0,b:0,c:0},N=3000;let t=0;
for(let i=0;i<N;i++){const g=C.newGame(['a','b','c']);
 while(!g.over){const mv={};for(const p of g.players){const L=C.legalMoves(g,p);if(!L.length||(p==='c'&&g.round<=k)){mv[p]=null;continue}mv[p]=L[Math.random()*L.length|0]}
 C.resolve(g,mv)}
 const s=C.score(g).winners;if(s.length>1)t++;else w[s[0]]++}
console.log('c passes first',k,JSON.stringify(w),'tie',(t/N*100|0)+'%')}
