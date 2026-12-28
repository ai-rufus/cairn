const C=require('./cairn-3seat-engine');
// bots: each prefers moves toward board centre-of-mass of unclaimed cells (expansion: most free neighbours)
function free(g,r,c){let n=0;for(const[a,b]of[[r-1,c],[r+1,c],[r,c-1],[r,c+1]])if(a>=0&&b>=0&&a<7&&b<7&&!g.owner[a+','+b])n++;return n}
for(const q of [0,.5,.9]){const w={a:0,b:0,c:0};let t=0,tp=0;const N=2000;
for(let i=0;i<N;i++){const g=C.newGame(['a','b','c']);
 while(!g.over){const mv={};for(const p of g.players){const L=C.legalMoves(g,p);if(!L.length){mv[p]=null;continue}
  if(Math.random()<q){const m=Math.max(...L.map(x=>free(g,...x)));const B=L.filter(x=>free(g,...x)===m);mv[p]=B[Math.random()*B.length|0]}else mv[p]=L[Math.random()*L.length|0]}
 C.resolve(g,mv)}
 const s=C.score(g).scores;s.c-=.5;const top=Math.max(s.a,s.b,s.c);const W=['a','b','c'].filter(p=>s[p]===top);if(W.length>1)t++;else w[W[0]]++}
console.log('greedy q',q,'(c-0.5)',JSON.stringify(w),'tie',t)}
