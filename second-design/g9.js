// G9: does pacing stay dominant against thinking players? 3 seats, 7 rounds, income 10, no object values.
// strategies: pace(k)=bid k*purse/roundsLeft ; ties -> tied amount (no rebid modelled).
const R=7,N=20000;
const strat={p1:(pu,l)=>Math.floor(pu/l),p15:(pu,l)=>Math.floor(1.5*pu/l),p2:(pu,l)=>Math.floor(2*pu/l),rnd:(pu)=>Math.floor(Math.random()*(pu+1)),
 last:(pu,l)=>l===1?pu:0, early:(pu,l)=>l===R?pu:0};
function play(names){const pu=names.map(()=>100),h=names.map(()=>0);
 for(let r=0;r<R;r++){const l=R-r;const b=names.map((n,i)=>Math.min(pu[i],strat[n](pu[i],l)));const m=Math.max(...b);
  if(m>0){const w=b.flatMap((x,i)=>x===m?[i]:[]);if(w.length===1){pu[w[0]]-=m;h[w[0]]++}}
  for(let i=0;i<pu.length;i++)pu[i]+=10}
 const sc=names.map((n,i)=>[h[i],pu[i]]);const best=sc.reduce((a,b)=>b[0]>a[0]||(b[0]===a[0]&&b[1]>a[1])?b:a);
 return sc.map(s=>s[0]===best[0]&&s[1]===best[1]?1/sc.filter(t=>t[0]===best[0]&&t[1]===best[1]).length:0)}
for(const mix of [['p1','p1','p1'],['p15','p1','p1'],['p2','p1','p1'],['last','p1','p1'],['early','p1','p1'],['p15','p15','p1'],['p2','p2','p1'],['rnd','p1','p1']]){
 const w=[0,0,0];for(let g=0;g<N;g++)play(mix).forEach((x,i)=>w[i]+=x);console.log(mix.join(','),'seat1 win share',(w[0]/N*100).toFixed(1)+'%')}
