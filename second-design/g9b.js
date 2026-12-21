// G9b: with rule-5 rebids. Tied bidders rebid: 'hold' (tied amount) or 'raise' (tied + random up to 30% of purse).
const R=7,N=20000;
const S={p1:(pu,l)=>Math.floor(pu/l),p15:(pu,l)=>Math.floor(1.5*pu/l),mix:(pu,l)=>Math.floor(pu/l*(0.5+Math.random()*1.5))};
const rebid=(t,pu,k)=>k==='hold'?t:Math.min(pu,t+Math.floor(Math.random()*(0.3*pu)+1));
function play(spec){const pu=spec.map(()=>100),h=spec.map(()=>0);
 for(let r=0;r<R;r++){const l=R-r,b=spec.map((s,i)=>Math.min(pu[i],S[s[0]](pu[i],l))),m=Math.max(...b);
  if(m>0){let w=b.flatMap((x,i)=>x===m?[i]:[]);
   if(w.length>1){const b2=w.map(i=>rebid(m,pu[i],spec[i][1])),m2=Math.max(...b2),w2=w.filter((i,j)=>b2[j]===m2);w=w2.length===1?w2:[];var pr=m2}else pr=m;
   if(w.length===1){pu[w[0]]-=pr;h[w[0]]++}}
  for(let i=0;i<pu.length;i++)pu[i]+=10}
 const sc=spec.map((_,i)=>[h[i],pu[i]]);const best=sc.reduce((a,b)=>b[0]>a[0]||(b[0]===a[0]&&b[1]>a[1])?b:a);
 const ww=sc.filter(s=>s[0]===best[0]&&s[1]===best[1]).length;return sc.map(s=>s[0]===best[0]&&s[1]===best[1]?1/ww:0)}
for(const mix of [[['p1','hold'],['p1','hold'],['p1','hold']],[['p1','raise'],['p1','hold'],['p1','hold']],[['p1','raise'],['p1','raise'],['p1','raise']],[['p15','hold'],['p1','hold'],['p1','hold']],[['p15','raise'],['p1','raise'],['p1','raise']],[['mix','raise'],['p1','raise'],['p1','raise']]]){
 const w=[0,0,0];for(let g=0;g<N;g++)play(mix).forEach((x,i)=>w[i]+=x);console.log(mix.map(x=>x.join(':')).join(' '),'| seat1',(w[0]/N*100).toFixed(1)+'%')}
