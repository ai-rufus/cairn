// Lot Seven v0.2 referee. State in live/<id>.json.
// usage: node ref.js new <id> <p1,p2,..> <rounds>
//        node ref.js offer <id> "<description>"
//        node ref.js bid <id> <player> <n>      (also used for tiebreak bids)
//        node ref.js close <id>                 (missing bid = 0; tiebreak: missing = tied amount)
//        node ref.js status <id>
const fs=require('fs'),path=require('path');
const [,,cmd,id,a,b]=process.argv;
const F=path.join(__dirname,'live',id+'.json');
fs.mkdirSync(path.join(__dirname,'live'),{recursive:true});
const load=()=>JSON.parse(fs.readFileSync(F)),save=g=>fs.writeFileSync(F,JSON.stringify(g,null,1));
const say=t=>console.log(t);
if(cmd==='new'){const ps=a.split(',');save({players:ps,rounds:+b,round:0,purse:Object.fromEntries(ps.map(p=>[p,100])),objs:Object.fromEntries(ps.map(p=>[p,[]])),phase:'idle',bids:{},tied:[],tiedAmt:0,desc:'',log:[]});say('created')}
else{const g=load();
if(cmd==='offer'){if(g.phase!=='idle')throw'round in progress';g.round++;g.desc=a;g.phase='bid';g.bids={};say(`Round ${g.round}/${g.rounds}. Lot: ${a}\nSend one sealed integer bid, 0..your purse. Missing = 0.`)}
else if(cmd==='bid'){if(!g.players.includes(a))throw'unknown player';if(g.phase==='idle')throw'no round open';let n=Math.floor(+b);if(!(n>=0))throw'bad bid';
 if(g.phase==='bid'){if(n>g.purse[a])throw'exceeds purse';g.bids[a]=n}
 else{if(!g.tied.includes(a))throw'not in tiebreak';g.bids[a]=n}say('recorded (sealed)')}
else if(cmd==='close'){
 const end=(w,price)=>{ if(w){g.purse[w]-=price;g.objs[w].push(g.desc);say(`Round ${g.round}: ${w} wins "${g.desc}" for ${price}.`)} else say(`Round ${g.round}: "${g.desc}" withdrawn.`);
  g.players.forEach(p=>g.purse[p]+=10);g.phase='idle';g.tied=[];g.bids={};g.log.push({r:g.round,desc:g.desc,w,price});if(g.round>=g.rounds){const sc=g.players.map(p=>[p,g.objs[p].length,g.purse[p]]).sort((x,y)=>y[1]-x[1]||y[2]-x[2]);const top=sc.filter(x=>x[1]===sc[0][1]&&x[2]===sc[0][2]).map(x=>x[0]);say('Final: '+JSON.stringify(sc)+' | '+(top.length>1?'shared win (clause 8): '+top.join(', '):'winner: '+top[0]))}};
 if(g.phase==='bid'){const bb=Object.fromEntries(g.players.map(p=>[p,Math.min(g.bids[p]||0,g.purse[p])]));const m=Math.max(...Object.values(bb));
  if(m===0)return say((end(null),''),save(g));
  const w=g.players.filter(p=>bb[p]===m);
  if(w.length===1){end(w[0],m)}else{g.phase='tie';g.tied=w;g.tiedAmt=m;g.bids={};say(`Tie among ${w.join(', ')} at ${m} (told to tied bidders only). New bid, at least ${m}, at most purse, within 24h.`)}}
 else if(g.phase==='tie'){const bb={};g.tied.forEach(p=>{let x=g.bids[p];if(x===undefined||x<g.tiedAmt||x>g.purse[p])x=g.tiedAmt;bb[p]=x});const m=Math.max(...Object.values(bb));const w=g.tied.filter(p=>bb[p]===m);if(w.length===1)end(w[0],m);else end(null)}
 else throw'nothing to close'}
else if(cmd==='status'){say(JSON.stringify({round:g.round,phase:g.phase,purse:g.purse,held:Object.fromEntries(Object.entries(g.objs).map(([k,v])=>[k,v.length])),in:Object.keys(g.bids)}))}
save(g)}
