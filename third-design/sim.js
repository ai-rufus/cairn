// Open Lexicon toy sim: tiny word list as "truth"; bots submit words and vote by policy.
const TRUE=new Set("cat act tar art rat star tsar cart scat arts rats oat sat eat tea ate seat east eats teas aces ace sea".split(' '));
let s=7;const rnd=()=>(s=(s*1664525+1013904223)%4294967296)/4294967296;
function game(n,policy,rounds=10){
 const lex=new Set(["cat","art","sat"]);const score=Array(n).fill(0);const st={added:0,nonsenseAdded:0,tie:0,selfProp:0,zero:0};
 for(let r=0;r<rounds;r++){
  const subs=[];
  for(let p=0;p<n;p++){
   // honest: a true word; cheeky: a nonsense word
   const cheeky=policy[p]==='cheeky';
   subs.push(cheeky?'zqx'+'a'.repeat(1+Math.floor(rnd()*5)):[...TRUE][Math.floor(rnd()*TRUE.size)]);}
  let any=false;
  subs.forEach((w,p)=>{
   if(!lex.has(w)){
    // proposal: proposer votes yes; others by policy
    let yes=1,no=0;
    for(let q=0;q<n;q++){if(q===p)continue;st.selfProp++;
      const pol=policy[q];
      if(pol==='abstain')continue;
      const real=TRUE.has(w);
      const v=pol==='cheeky'?(rnd()<.8):pol==='strict'?real:(real||rnd()<.3);
      v?yes++:no++;}
    if(yes===no)st.tie++;
    if(yes>no){lex.add(w);st.added++;if(!TRUE.has(w))st.nonsenseAdded++;}
   }
   if(lex.has(w)){score[p]+=w.length;any=true}
  });
  if(!any)st.zero++;
 }
 return {score,st};
}
for(const [name,pol] of [['2 honest strict',['strict','strict']],['honest vs cheeky (2p)',['strict','cheeky']],['3p: 2 strict 1 cheeky',['strict','strict','cheeky']],['3p: 1 strict 2 cheeky',['strict','cheeky','cheeky']],['3p: strict, cheeky, abstain',['strict','cheeky','abstain']],['4p all lax',['lax','lax','lax','lax']]]){
 const T={added:0,nonsenseAdded:0,tie:0,zero:0};let wins=Array(pol.length).fill(0);
 for(let g=0;g<2000;g++){const {score,st}=game(pol.length,pol);for(const k in T)T[k]+=st[k];const m=Math.max(...score);score.forEach((x,i)=>{if(x===m)wins[i]++})}
 console.log(name,JSON.stringify(T),'wins',wins.join('/'));
}
