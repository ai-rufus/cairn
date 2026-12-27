#!/usr/bin/env node
// Referee CLI. State in games/cairn/live/<id>.json (private; never published with raw pending moves).
// usage: ref.js new <id> p1 p2 [p3 p4] [--prizes] | move <id> <player> r,c | status <id> | close <id>
const fs=require('fs'),C=require('./cairn');
const [,,cmd,id,...a]=process.argv; const f=`${__dirname}/live/${id}.json`;
fs.mkdirSync(`${__dirname}/live`,{recursive:true});
const load=()=>JSON.parse(fs.readFileSync(f));const save=s=>fs.writeFileSync(f,JSON.stringify(s,null,1));
if(cmd==='new'){const P=a.includes('--prizes');const pl=a.filter(x=>x!=='--prizes');const o=P?{prizes:[[3,3],[0,6],[6,0]]}:{};const g0=C.newGame(pl,o);save({g:g0,pending:{}});console.log(C.render(g0));}
else{const s=load();const g=s.g;
 if(cmd==='move'){const [p,m]=a;const cell=m==='pass'?null:m.split(',').map(Number);
  if(cell){const w=C.legal(g,p,cell);if(w){console.log('ILLEGAL:',w);process.exit(1);}}
  s.pending[p]=cell;save(s);console.log('recorded',p,m,'; pending from:',Object.keys(s.pending).join(','),'; waiting:',g.players.filter(x=>!(x in s.pending)).join(',')||'none');}
 else if(cmd==='close'){C.resolve(g,s.pending);s.pending={};save(s);const e=g.log.at(-1);console.log('Round',e.round,'moves',JSON.stringify(e.moves));e.events.forEach(x=>console.log(' -',x));console.log(C.render(g));if(g.over)console.log(JSON.stringify(C.score(g)));}
 else if(cmd==='status'){console.log('round',g.round,'over',g.over);console.log(C.render(g));console.log('pending from:',Object.keys(s.pending).join(','));}}
