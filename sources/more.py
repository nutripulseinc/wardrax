import re as _r
def ra(x,y,n=None):
    global js
    c=js.count(x); assert c and (n is None or c==n),('COUNT',c,x[:80]); js=js.replace(x,y)
def fn(name,new):
    """remplace une fonction entière (accolades équilibrées)"""
    global js
    i=js.index('function '+name+'('); j=js.index('{',js.index(')',i)); d=0;k=j
    while True:
        if js[k]=='{': d+=1
        elif js[k]=='}':
            d-=1
            if d==0: break
        k+=1
    js=js[:i]+new+js[k+1:]
i=js.index("const SRC={");j=js.index(";",i);js=js[:i]+js[j+1:]
i=js.index("const LISTS={build");j=js.index("};",i);js=js[:i]+open('more.js').read()+js[j+2:]
rep("air:{q:[],p:0}}}","air:{q:[],p:0},hel:{q:[],p:0}}}")
rep("function newGame(diff){\n seed=(Math.random()*2e9|0)+1;","function newGame(diff,sd){\n seed=sd||(Math.random()*2e9|0)+1;")
rep("strikes:[],shields:[],","strikes:[],shields:[],seed,tec:[{},{}],res:[null,null],sat:[0,0],aeg:[],vis1:new Uint8Array(NN),")
rep("order:['power','ref','barracks','power','factory','bunker','radar','ref','power','turret','airfield','tech','sam','adv','depot','shield','ion','adv','orbital','sam','turret','bunker']","order:['power','ref','barracks','mg','power','factory','bunker','radar','ref','turret','heliport','arsenal','flamer','tech','sam','airfield','tesla','adv','depot','drill','rockt','shield','hub','ion','fusion','flakt','mortar','prism','orbital','empt','cloak','nuke','sam','turret','bunker']")
rep("d.w;x++)G.occ[y*MW+x]=e.id;","d.w;x++)if(k!=='mines')G.occ[y*MW+x]=e.id;")
rep(" G.ents.push(e);\n for(const u of G.ents)if(!u.b"," refit(e);G.ents.push(e);\n if(k!=='mines')for(const u of G.ents)if(!u.b")
rep("G.ents.push(e);return e}\nfunction exitOf","refit(e);G.ents.push(e);return e}\nfunction exitOf")
rep("if(k==='ref'){const ex=exitOf(e)","if(k==='ref'&&!NET.cl){const ex=exitOf(e)")
# ordres
rep("if(!units.length)return;const [cx,cy]=centroid(units);let ang","if(!units.length)return;if(NET.cl)return netCmd('mv',ids(units),wx|0,wy|0,am?1:0,kind||G.form);const [cx,cy]=centroid(units);let ang")
rep("kind=kind||(units[0].team?'coin':G.form)","kind=kind||(bot(units[0].team)?'coin':G.form)")
rep("function issuePatrol(units,wx,wy){\n","function issuePatrol(units,wx,wy,kind){\n if(NET.cl)return netCmd('pat',ids(units),wx|0,wy|0,G.form);\n")
rep("Math.atan2(wy-cy,wx-cx),G.form)","Math.atan2(wy-cy,wx-cx),kind||G.form)")
rep("function issueAtk(units,t,tac){\n","function issueAtk(units,t,tac){\n if(NET.cl)return netCmd('atk',ids(units),t.id,tac);\n")
ra("t.k!=='wall'","!WL[t.k]")
rep("u.k==='arty'||u.k==='mlrs'||u.k==='sniper'?2","['arty','mlrs','sniper','mort','howit','aegis'].includes(u.k)?2")
# super-armes
fn("callStrike","""function callStrike(team,x,y,nk,o){G.strikes.push({team,x,y,t:nk?6:3,nk,ox:o&&o.x,oy:o&&o.y});const w=nk?'missile balistique':'frappe orbitale';if(NET.host)netEv(['k',team,x|0,y|0,nk?1:0,o?o.x|0:0,o?o.y|0:0]);say(team?'Alerte : '+w+' ennemi'+(nk?'':'e'):nk?'Missile balistique lancé':'Frappe orbitale en approche');if(team)G.ping={x,y,t:3}}""")
rep("s.t-=dt;if(rnd()<dt*8)G.fx.push({k:'ring',x:s.x,y:s.y,r0:3.4*T","s.t-=dt;if(s.nk){nukeFx(s,dt);if(s.t<=0){s.dead=1;nukeHit(s)}continue}if(rnd()<dt*8)G.fx.push({k:'ring',x:s.x,y:s.y,r0:3.4*T")
rep("function updStrikes(dt)","""function nukeFx(s,dt){if(rnd()<dt*7)G.fx.push({k:'ring',x:s.x,y:s.y,r0:5.4*T,r1:14,c:'#ff5a3a',l:.6,ml:.6});
 const up=s.t>3.5,f=up?(6-s.t)/2.5:1-Math.min(1,s.t/1.6);if(!up&&s.t>1.6)return;const x=up?s.ox:s.x,y=up?s.oy:s.y,a=up?20+f*f*1500:1400*(1-f*f);if(x===undefined)return;
 for(let i=0;i<4;i++){G.fx.push({k:'p',x:x+(rnd()-.5)*8,y:y+(rnd()-.5)*8,a:a+rnd()*40,vx:0,vy:0,va:up?-120:90,c:i%2?'#ffb347':'#fff1c2',l:.4,ml:.4,s:6});G.fx.push({k:'s',x:x+(rnd()-.5)*12,y:y+(rnd()-.5)*12,a,vx:(rnd()-.5)*20,vy:(rnd()-.5)*20,va:0,l:2,ml:2,s:9,c:'#8a8580'})}}
function nukeHit(s){for(const e of G.ents)if(!e.dead&&e.team!==s.team){const d=Math.hypot(e.x-s.x,e.y-s.y)-(e.b?e.rad*.7:0);if(d<5.4*T)damage(e,2300*(1-.65*d/(5.4*T)),null)}
 boom(s.x,s.y,5.2,'#ffb347');boom(s.x,s.y,3.4,'#fff1c2');G.fx.push({k:'f',x:s.x,y:s.y,a:60,r:260,c:0,l:.7,ml:.7});for(let i=0;i<3;i++)G.fx.push({k:'ring',x:s.x,y:s.y,r0:10,r1:(5+i*2)*T,c:i?'#ffd9a0':'#ff7a2a',l:.7+i*.3,ml:.7+i*.3});
 for(let i=0;i<46;i++){const a=rnd()*6.28,r=rnd()*46;G.fx.push({k:'s',x:s.x+Math.cos(a)*r*.4,y:s.y+Math.sin(a)*r*.4,a:rnd()*150,vx:Math.cos(a)*r*1.6,vy:Math.sin(a)*r*1.6,va:50+rnd()*55,l:3.4,ml:3.4,s:20+rnd()*16,c:i%3?'#4a3a32':'#c8622a'})}
 addScorch(s.x,s.y,9);sfx('orb');shake=OPT.shake*1.6}
function updStrikes(dt)""")
# cibles, furtivité, brouillard
rep("if(u.team===0&&!G.vis[tIdx(e)])continue;if(e.d.stl&&!(e.rev>0)&&Math.hypot(e.x-u.x,e.y-u.y)>2.5*T)continue;if(e.k==='wall')continue;","if(WL[e.k]||e.clk===2||!canSee(u.team,e))continue;if(hid(e)&&!det(u.team,e))continue;")
rep("(u.team===0&&!t.b&&!G.vis[tIdx(t)])","(!t.b&&!canSee(u.team,t))")
rep("const L=u.team?12:LEASH[u.st];","const L=bot(u.team)?12:LEASH[u.st];")
rep("const R=u.team||u.st==='aggr'","const R=bot(u.team)||u.st==='aggr'")
rep("u.k==='kami'&&!u.team?null","u.k==='kami'&&!bot(u.team)?null")
rep("if(u.st==='hold'&&!u.team&&","if(u.st==='hold'&&!bot(u.team)&&")
rep(" if(u.d.jet){u.ang=turn(u.ang,a,"," if(u.k==='spectre'){u.ang=turn(u.ang,dd>w.rng*T*.7?a:a+1.45,1.1*dt);u.tang=a;u.x+=Math.cos(u.ang)*u.d.spd*T*dt;u.y+=Math.sin(u.ang)*u.d.spd*T*dt;u.mv=1;if(dd<w.rng*T&&u.cd<=0)fire(u,t);return}\n if(u.d.jet){u.ang=turn(u.ang,a,")
rep("if(!e.dead&&e.team===u.team&&e!==u&&!e.air&&e.hp<e.mhp)","if(!e.dead&&e.team===u.team&&e!==u&&(!e.air||u.air)&&e.hp<e.mhp&&(!u.d.hf||UD[e.k]&&UD[e.k].f===u.d.hf))")
rep("t.team=u.team;t.tg=null;t.rally=null;recalcPow();if(!u.team){say(t.d.n+' capturé');sfx('ready')}else say('Un de nos bâtiments a été capturé');","{const ot=t.team;t.team=u.team;t.tg=null;t.rally=null;t.mp=null;refit(t);recalcPow();tell(u.team,t.d.n+' capturé','ready');tell(ot,'Un de nos bâtiments a été capturé')}")
rep("if(!u.team)say('QG saboté : affaiblis-le encore pour le capturer')","tell(u.team,'QG saboté : affaiblis-le encore pour le capturer')")
rep("const v=m*(u.team?DIFF.inc[G.diff]:OPT.gain);","const v=m*(NET.pvp?1:u.team?DIFF.inc[G.diff]:NET.on?1:OPT.gain)*(1+.25*(G.tec[u.team].mine||0))*((o.r.mods||[]).includes('deep')?1.3:1);")
rep("function updB(e,dt){\n","function updB(e,dt){\n if(e.k==='mines'){if(e.bt<1)e.bt=Math.min(1,e.bt+dt*1.4);mineLogic(e);return}if(e.rev>0)e.rev-=dt;\n")
rep("(e.team===0&&!G.vis[tIdx(e.tg)])))e.tg=null","!canSee(e.team,e.tg)))e.tg=null")
# combat
rep("const w=s.d.wp;s.rev=2.5;","const w=s.d.wp;s.rev=2.5;s.lf=G.t;")
rep("case 'kami':P(","""case 'tesla':teslaFire(s,t,w,s.b?s.x:mx,s.b?s.y:my,sa);break;
  case 'prism':G.fx.push({k:'beam',x1:s.x,y1:s.y,a1:sa,x2:t.x,y2:t.y,a2:ta,c:'#ff4a5e',w:9,l:.4,ml:.4});G.fx.push({k:'beam',x1:s.x,y1:s.y,a1:sa,x2:t.x,y2:t.y,a2:ta,c:'#fff',w:3,l:.3,ml:.3});G.fx.push({k:'f',x:s.x,y:s.y,a:sa,r:34,c:0,l:.25,ml:.25});damage(t,w.dmg*m,s);spark(t.x,t.y,ta,'#ff8a8a',12);sfx('rail',s.x,s.y);break;
  case 'shot':G.fx.push({k:'f',x:mx,y:my,a:sa,r:12,c:0,l:.1,ml:.1});P({spd:17*T,k:'shell',arc:0});sfx('flak',s.x,s.y);break;
  case 'kami':P(""")
rep("const n=s.k==='mlrs'?2:1;","const n={mlrs:2,multi:2,rockt:3,artih:4}[s.k]||1;")
rep("ang:s.tang+(i?.5:-.5)","ang:s.tang+(i%2?.5:-.5)*(1+(i>>1)*.6)")
rep("if(e.dead)return;if(e.b&&G.shields","if(e.dead)return;if(NET.cl){e.hit=.12;return}if(!e.b&&G.aeg.some(h=>h.team===e.team&&!h.dead&&Math.hypot(h.x-e.x,h.y-e.y)<4*T))amt*=.66;if(e.b&&G.shields")
rep(" if(e.hp<=0)kill(e);\n}"," if(e.hp<=0){if(src&&!src.b&&!src.dead&&src.team!==e.team)gainXp(src,e);kill(e)}\n}")
rep("function kill(e){\n","function kill(e,net){\n if(NET.cl&&!net)return;\n")
# production
rep("(team?DIFF.sp[G.diff]:OPT.bld)","(NET.pvp?1:team?DIFF.sp[G.diff]:NET.on?1:OPT.bld)")
rep("if(b.k&&!b.ready){b.p+=dt*f/BD[b.k].t;if(b.p>=1){b.p=1;b.ready=true;if(!team){say('Construction terminée');sfx('ready')}}}","if(b.k&&!b.ready){b.p+=dt*f/BD[b.k].t;if(b.p>=1){if(NET.cl)b.p=1;else{b.p=1;b.ready=true;tell(team,'Construction terminée','ready')}}}")
rep("for(const cat of ['inf','veh','air']){","for(const cat of CATS){")
rep("c.p+=dt*f*(1+.35*(srcs.length-1))/UD[c.q[0]].t;\n  if(c.p>=1){","c.p+=dt*f*(1+.35*(srcs.length-1)+(srcs.some(s=>(s.mods||[]).includes('chain'))?.4:0))/UD[c.q[0]].t;if(NET.cl){c.p=Math.min(1,c.p);continue}\n  if(c.p>=1){")
rep("const u=spawnU(team,k,ex[0],ex[1]);\n   if(k==='harv')","const u=spawnU(team,k,ex[0],ex[1]);if(srcs.some(s=>(s.mods||[]).includes('elite'))){u.rk=1;u.xp=u.d.cost*2;refit(u)}\n   if(k==='harv')")
rep("s.rally||(team?aiRally()","s.rally||(bot(team)?aiRally()")
rep("if(!team){say(UD[k].n+' prêt');sfx('ready')}}","tell(team,UD[k].n+' prêt','ready')}")
fn("enqueue","""function enqueue(team,k,silent){
 const d=UD[k]||BD[k],P=G.prod[team],no=m=>{if(!silent)tell(team,m);return false};
 if(!reqOK(team,d))return no(team?'Il manque un bâtiment':'Requiert : '+missing(d).join(', '));
 if(WL[k]){if(team||silent)return false;if(G.cr[0]<d.cost)return no('Cristaux insuffisants');G.placing=k;return true}
 if(BD[k]){const b=P.build;
  if(b.k===k&&b.ready){if(!team&&!silent){G.placing=k;say('Choisis l’emplacement')}return true}
  if(b.k)return no('Construction en cours');
  if(G.cr[team]<d.cost)return no('Cristaux insuffisants');
  if(NET.cl)return netCmd('q',k);
  G.cr[team]-=d.cost;P.build={k,p:0,ready:false};return true}
 const c=P[d.f];if(c.q.length>=9)return false;
 if(G.cr[team]<d.cost)return no('Cristaux insuffisants');
 if(NET.cl){c.q.push(k);return netCmd('q',k)}
 G.cr[team]-=d.cost;c.q.push(k);return true;
}""")
fn("cancel","""function cancel(k,team=0){
 if(NET.cl){if(G.placing===k)G.placing=null;return netCmd('x',k)}
 const P=G.prod[team];
 if(BD[k]){if(P.build.k===k){G.cr[team]+=BD[k].cost;P.build={k:null,p:0,ready:false};if(!team&&G.placing===k)G.placing=null;tell(team,'Annulé')}return}
 const c=P[UD[k].f],i=c.q.lastIndexOf(k);if(i<0)return;c.q.splice(i,1);if(i===0)c.p=0;G.cr[team]+=UD[k].cost;tell(team,'Annulé');
}""")
rep(" for(const b of G.ents)if(b.b&&!b.dead&&b.team===team&&tx<"," if(k==='mines'||G.ents.some(m=>m.k==='mines'&&!m.dead&&m.tx>=tx&&m.tx<tx+d.w&&m.ty>=ty&&m.ty<ty+d.h)){for(const m of G.ents)if(m.k==='mines'&&!m.dead&&m.team===team&&m.tx>=tx&&m.tx<tx+d.w&&m.ty>=ty&&m.ty<ty+d.h)return false}\n for(const b of G.ents)if(b.b&&!b.dead&&b.k!=='mines'&&b.team===team&&tx<")
fn("tryPlace","""function placeB(team,k,tx,ty){
 const d=BD[k],P=G.prod[team];if(!d||!canPlace(team,k,tx,ty,0))return false;
 if(WL[k]){if(!reqOK(team,d)||G.cr[team]<d.cost){tell(team,'Cristaux insuffisants');return 0}G.cr[team]-=d.cost;spawnB(team,k,tx,ty).bt=.5;return true}
 if(P.build.k!==k||!P.build.ready)return false;spawnB(team,k,tx,ty);P.build={k:null,p:0,ready:false};if(!team){G.stats.built++;if(G.placing===k)G.placing=null}return true}
function tryPlace(wx,wy){
 const k=G.placing,d=BD[k],tx=Math.round(wx/T-d.w/2),ty=Math.round(wy/T-d.h/2);
 if(!canPlace(0,k,tx,ty,0)){G.badGhost={k,tx,ty,t:1};say('Emplacement impossible');return}
 if(NET.cl){netCmd('pl',k,tx,ty);sfx('place');if(!WL[k]){G.placing=null;G.prod[0].build={k:null,p:0,ready:false}}else if(G.cr[0]<d.cost)G.placing=null;return}
 if(placeB(0,k,tx,ty)===0){G.placing=null;return}sfx('place')
}""")
# IA
rep("k==='turret'||k==='bunker'||k==='sam'||k==='ion'","BD[k].wp")
rep("const nt=G.ents.filter(e=>e.b&&!e.dead&&e.team===1&&(e.k==='turret'||e.k==='sam')).length","const nt=G.ents.filter(e=>e.b&&!e.dead&&e.team===1&&BD[e.k].wp).length")
rep("nt<8&&G.cr[1]>1500)A.order.push(rnd()<.6?'turret':'sam')","nt<12&&G.cr[1]>1500){const q=LISTS.def.filter(k=>BD[k].wp&&reqOK(1,BD[k]));A.order.push(q[Math.floor(rnd()*q.length)]||'turret')}")
rep("const W8={","aiUp();const W8={minig:1.2,medic:.5,mort:.8,shock:1.1,guard:1.3,jetp:.8,apc:1.1,light:1.6,flamet:1,aegis:.5,teslat:1.3,spider:1.2,howit:.6,strafe:.7,multi:.7,spectre:.35,scouth:.9,artih:.7,coloss:.45,")
rep("const ob=G.ents.find(e=>e.team===1&&e.k==='orbital'&&!e.dead&&e.chg>=CHG)","const ob=readyGun(1)")
rep("e.team===0&&e.k!=='wall');if(tg.length){const q=tg[Math.floor(rnd()*tg.length)];ob.chg=0;callStrike(1,q.x,q.y)}","e.team===0&&!WL[e.k]);if(tg.length){const q=tg[Math.floor(rnd()*tg.length)];useGun(1,q.x,q.y)}")
# vision
fn("updVis","""function updVis(){if(!OPT.fog&&!NET.on){G.vis.fill(1);G.exp.fill(1);return}
 G.vis.fill(0);if(NET.pvp)G.vis1.fill(0);
 for(const e of G.ents){if(e.dead||e.team&&!(NET.pvp&&NET.host))continue;const V=e.team?G.vis1:G.vis,X=e.team?null:G.exp,r=e.d.vis+(e.b?Math.max(e.d.w,e.d.h)/2:0),cx=e.x/T,cy=e.y/T;
  for(let y=Math.max(0,Math.floor(cy-r));y<=Math.min(MH-1,cy+r);y++)for(let x=Math.max(0,Math.floor(cx-r));x<=Math.min(MW-1,cx+r);x++)if((x+.5-cx)**2+(y+.5-cy)**2<=r*r){V[y*MW+x]=1;if(X)X[y*MW+x]=1}}
 if(G.sat[0]>0){G.vis.fill(1);G.exp.fill(1)}if(G.sat[1]>0)G.vis1.fill(1);
}""")
# boucle
rep("G.t+=dt;if(OPT.rep&&!demo)","if(NET.cl)return netStep(dt);\n G.t+=dt;if(OPT.rep&&!demo&&!NET.on)")
rep(" prodTick(0,dt);prodTick(1,dt);"," prodTick(0,dt);prodTick(1,dt);modTick(dt);if(NET.host)netHost(dt);")
rep("&&!lowPow(e.team));aiTick();","&&!lowPow(e.team));extraTick();if(!NET.pvp)aiTick();")
ra("e.k!=='wall')","!WL[e.k])")
rep("const win=a;","if(NET.host)netEv(['end',a?0:1]);endGame(a)}\nfunction endGame(a){G.over=true;const win=a;")
rep(" if(a&&b)return;G.over=true;"," if(a&&b)return;")
rep("'La base ennemie est réduite en cendres. Le réseau est à toi.':'Ton QG est tombé. Les machines ennemies contrôlent la zone.'","'La base ennemie est réduite en cendres. Le terrain est à toi.':'Ta base est tombée. L’ennemi contrôle la zone.'")
# rendu : invisibles
rep("!(e.d.stl&&!(e.rev>0)&&!G.ents.some(o=>o.team===0&&!o.dead&&Math.hypot(o.x-e.x,o.y-e.y)<2.5*T)))","!(hid(e)&&!det(0,e)))")
rep("(e.b?G.exp[tIdx(e)]:G.vis[tIdx(e)]&&","(e.b?G.exp[tIdx(e)]&&!((e.clk||e.k==='mines')&&hid(e)&&!det(0,e)):G.vis[tIdx(e)]&&")
rep("(e.d.stl&&!(e.rev>0)?.45:1)","(hid(e)?.45:1)")
exec(open('more_ui.py').read())
