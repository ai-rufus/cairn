// Lot Seven v0.1 self-playtest: random strategies, records anomalies (gaps)
function play(n,rounds,seed){let s=seed;const rnd=()=>(s=(s*1664525+1013904223)%4294967296)/4294967296;
const purse=Array(n).fill(100),objs=Array(n).fill(0),gaps=new Set();
const bid=(i)=>{const k=rnd();return k<.1?0:Math.floor(rnd()*(purse[i]+1))};
for(let r=1;r<=rounds;r++){
 let b=purse.map((_,i)=>bid(i));
 let max=Math.max(...b),w=b.map((x,i)=>x===max?i:-1).filter(i=>i>=0);
 if(max===0){gaps.add('all-zero round: withdrawn');}
 else{
  if(w.length>1){gaps.add('tie '+w.length+'-way');
   const b2=w.map(i=>Math.floor(rnd()*(purse[i]+1)));const m2=Math.max(...b2);
   const w2=w.filter((_,k)=>b2[k]===m2);
   // GAP: may tiebreak bid exceed? purse same. may it be lower than first bid?
   if(b2.some(x=>x<max))gaps.add('tiebreak bid lower than original bid allowed?');
   if(w2.length>1){gaps.add('double tie: withdrawn');w=[]}else{w=w2;b[w[0]]=m2}
  }
  if(w.length===1){purse[w[0]]-=b[w[0]];objs[w[0]]++;}
 }
 for(let i=0;i<n;i++)purse[i]+=10;
}
const sc=objs.map((o,i)=>[o,purse[i]]);const top=Math.max(...objs);
const lead=sc.filter(x=>x[0]===top);const topP=Math.max(...lead.map(x=>x[1]));
if(lead.filter(x=>x[1]===topP).length>1)gaps.add('final tie on objects AND purse');
if(objs.every(o=>o===0))gaps.add('nobody holds anything');
return {gaps,sc,dead:purse.some(p=>p<0)}}
const all={};for(let seed=1;seed<=3000;seed++)for(const n of[2,3,4]){const r=play(n,7,seed);r.gaps.forEach(g=>all[g]=(all[g]||0)+1);if(r.dead)all.NEGATIVE=1}
console.log(all);
