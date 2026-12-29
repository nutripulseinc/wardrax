import re
s=open('../v6.html').read()
a=s.index("{\nconst $=id=>"); b=s.index("</script>",a)
js=s[a:b]
def rep(x,y):
    global js
    assert x in js,'MISSING '+x[:80]
    js=js.replace(x,y,1)
def cut(x,y,new):
    global js
    i=js.index(x); j=js.index(y,i+1); js=js[:i]+new+js[j:]

# --- définitions
rep(" ion:{n:'Canon à ions'",""" bunker:{n:'Bunker',w:1,h:1,hp:900,cost:450,pow:0,ht:14,vis:7,t:5,req:['barracks'],ds:'Mitrailleuse lourde. Fauche l’infanterie, fonctionne sans énergie.',wp:{rng:6,dmg:7,rof:.13,w:'gun',ag:1,aa:0,vs:{inf:1.8,veh:.5}}},
 wall:{n:'Mur blindé',w:1,h:1,hp:900,cost:80,pow:0,ht:12,vis:2,t:1,req:['barracks'],ds:'Se pose segment par segment pour canaliser l’ennemi.'},
 shield:{n:'Générateur de bouclier',w:2,h:2,hp:900,cost:1500,pow:-60,ht:26,vis:6,t:12,req:['tech'],ds:'Réduit de moitié les dégâts sur les bâtiments sous son dôme.'},
 orbital:{n:'Liaison orbitale',w:2,h:2,hp:1100,cost:2800,pow:-80,ht:30,vis:7,t:18,req:['tech'],ds:'Super-arme : une frappe depuis l’orbite toutes les 4 minutes.'},
 ion:{n:'Canon à ions'""")
rep(" sniper:{n:'Tireur",""" pyro:{n:'Pyro',f:'inf',cost:220,t:4,hp:190,spd:1.7,r:6,vis:6,ds:'Lance-flammes. Redoutable de près contre infanterie et bâtiments.',wp:{rng:2.6,dmg:7,rof:.12,w:'flame',ag:1,aa:0,vs:{inf:1.8,veh:.6,bld:1.5}}},
 engi:{n:'Ingénieur',f:'inf',cost:500,t:7,hp:90,spd:1.7,r:6,vis:6,cap:1,ds:'Capture un bâtiment ennemi en y entrant.'},
 commando:{n:'Commando furtif',f:'inf',cost:900,t:11,hp:260,spd:2.3,r:6,vis:11,req:['radar'],stl:1,ds:'Invisible tant qu’il ne tire pas. Sabote les bâtiments.',wp:{rng:4,dmg:26,rof:.55,w:'laser',ag:1,aa:0,vs:{inf:1.5,veh:.7,bld:2.2}}},
 sniper:{n:'Tireur""")
rep(" plasma:{n:'Tank plasma'",""" hover:{n:'Aéroglisseur',f:'veh',cost:650,t:7,hp:330,spd:3.7,r:11,vis:9,tur:1,ds:'Raider à missiles, le véhicule le plus rapide.',wp:{rng:6,dmg:36,rof:1.6,w:'missile',ag:1,aa:1,vs:{inf:.5}}},
 emp:{n:'Brouilleur EMP',f:'veh',cost:900,t:10,hp:360,spd:2,r:12,vis:8,tur:1,req:['radar'],ds:'Paralyse les véhicules et tourelles quelques secondes.',wp:{rng:6.5,dmg:14,rof:5,w:'emp',ag:1,aa:0,spl:2}},
 plasma:{n:'Tank plasma'""")
rep(" intercept:{n:'Intercepteur'",""" kami:{n:'Drone kamikaze',f:'air',cost:300,t:4,hp:90,spd:4.6,r:7,vis:6,air:30,ds:'Fonce sur sa cible et explose.',wp:{rng:.45,dmg:230,rof:9,w:'kami',ag:1,aa:0,spl:1.5}},
 heavy:{n:'Hélico d’assaut',f:'air',cost:1500,t:13,hp:850,spd:2.5,r:15,vis:9,air:50,req:['radar'],ds:'Canon rotatif lourd, tient longtemps sous le feu.',wp:{rng:5,dmg:12,rof:.12,w:'gun',ag:1,aa:0,vs:{inf:1.4,bld:.7}}},
 intercept:{n:'Intercepteur'""")
cut("const LISTS=","const cls=","""const LISTS={build:['power','ref','barracks','factory','radar','airfield','depot','tech','adv'],def:['bunker','turret','sam','wall','ion','shield','orbital'],inf:['cyborg','rocket','pyro','sniper','engi','recon','repair','commando','mecha'],veh:['harv','buggy','hover','plasma','flak','mlrs','emp','arty','rail','titan'],air:['adrone','kami','intercept','gunship','heavy','bomber','siege']};
const CHG=240;
""")
# --- partie
rep("function newGame(diff){","let mapId=0;\nfunction newGame(diff){")
rep("stats:{kills:0,lost:0,harv:0,built:0},","stats:{kills:0,lost:0,harv:0,built:0},form:'bloc',tac:'front',pat:false,strike:false,strikes:[],shields:[],")
rep("order:['power','ref','barracks','power','factory','turret','radar','ref','power','airfield','tech','sam','depot','adv','turret','ion','sam','turret']","order:['power','ref','barracks','power','factory','bunker','radar','ref','power','turret','airfield','tech','sam','adv','depot','shield','ion','adv','orbital','sam','turret','bunker']")
rep("cam.x=h0.x+80;cam.y=h0.y-80;cam.z=W<700?.75:1;cam.r=0;","cam.x=h0.x+60;cam.y=h0.y-60;cam.z=1.35;cam.r=0;")
rep("load:0,scan:rnd()*.4","load:0,st:'def',sq:0,stun:0,rev:0,scan:rnd()*.4")
rep("unl:0,scan:0,tg:null","unl:0,chg:0,stun:0,scan:0,tg:null")
rep(" recalcPow();return e;\n}"," if(R3)propHide(tx,ty,d.w,d.h);recalcPow();return e;\n}")
# --- ordres / logique
cut("function issueMove(","/* ---------- logique",open('orders.js').read())
rep("if(e.air?!w.aa:!w.ag)continue;if(u.team===0&&!G.vis[tIdx(e)])continue;","if(e.air?!w.aa:!w.ag)continue;if(u.team===0&&!G.vis[tIdx(e)])continue;if(e.d.stl&&!(e.rev>0)&&Math.hypot(e.x-u.x,e.y-u.y)>2.5*T)continue;if(e.k==='wall')continue;")
rep("Math.min(u.d.spd*T*dt*","Math.min((u.o.spd||u.d.spd)*T*dt*")
cut("function updUnit(","function findHeal(",open('units.js').read())
rep(" const w=e.d.wp;if(!w||lowPow(e.team)||e.bt<1)return;"," if(e.stun>0){e.stun-=dt;return}if(e.k==='orbital'&&e.bt>=1&&!lowPow(e.team))e.chg=Math.min(CHG,e.chg+dt);\n const w=e.d.wp;if(!w||(e.d.pow<0&&lowPow(e.team))||e.bt<1)return;")
rep(" const w=s.d.wp;s.cd="," const w=s.d.wp;s.rev=2.5;s.cd=")
rep("  case 'plasma':G.fx.push(","""  case 'gun':{const jx=(rnd()-.5)*10,jy=(rnd()-.5)*10;G.fx.push({k:'beam',x1:mx,y1:my,a1:sa,x2:t.x+jx,y2:t.y+jy,a2:ta,c:'#ffd58a',w:1.1,l:.05,ml:.05});if(rnd()<.5)G.fx.push({k:'f',x:mx,y:my,a:sa,r:7,c:0,l:.05,ml:.05});damage(t,w.dmg*m,s);if(rnd()<.4)spark(t.x+jx,t.y+jy,ta,'#ffd58a',1);sfx('gun',s.x,s.y);break}
  case 'flame':{const A=s.tang;for(let i=0;i<3;i++){const v=150+rnd()*70,j=A+(rnd()-.5)*.3;G.fx.push({k:'s',x:mx,y:my,a:sa,vx:Math.cos(j)*v*1.6,vy:Math.sin(j)*v*1.6,va:8,l:.45,ml:.45,s:3.4,c:'#ff7a2a'});G.fx.push({k:'p',x:mx,y:my,a:sa,vx:Math.cos(j)*v*1.5,vy:Math.sin(j)*v*1.5,va:12,c:'#ff9a1f',l:.35,ml:.35,s:3})}damage(t,w.dmg*m,s);sfx('flame',s.x,s.y);break}
  case 'emp':{G.fx.push({k:'beam',x1:mx,y1:my,a1:sa+8,x2:t.x,y2:t.y,a2:ta,c:'#7db8ff',w:4,l:.3,ml:.3});G.fx.push({k:'ring',x:t.x,y:t.y,r0:6,r1:w.spl*T,c:'#7db8ff',l:.6,ml:.6});
   for(const e of G.ents)if(!e.dead&&e.team!==s.team&&!e.air&&Math.hypot(e.x-t.x,e.y-t.y)-(e.b?e.rad*.7:0)<w.spl*T){damage(e,w.dmg,s);if(e.b?e.d.wp:e.d.f!=='inf')e.stun=e.b?4:3.2;spark(e.x,e.y,8,'#7db8ff',6)}sfx('rail',s.x,s.y);break}
  case 'kami':P({x:s.x,y:s.y,sx:s.x,sy:s.y,tx:s.x,ty:s.y,ta:0,tg:null,spd:20*T,k:'bomb'});kill(s);break;
  case 'plasma':G.fx.push(""")
rep(" if(e.dead)return;e.hp-=amt;"," if(e.dead)return;if(e.b&&G.shields.some(h=>h.team===e.team&&!h.dead&&Math.hypot(h.x-e.x,h.y-e.y)<6.5*T))amt*=.5;e.hp-=amt;")
rep("if(!e.b&&e.o&&e.o.t==='idle'&&e.d.wp&&","if(!e.b&&e.o&&e.o.t==='idle'&&e.st!=='hold'&&e.d.wp&&")
rep("if(!team&&!silent)say('Prérequis manquant');return false}","if(!team&&!silent)say('Requiert : '+missing(d).join(', '));return false}\n if(k==='wall'){if(team)return false;if(G.cr[0]<d.cost){say('Cristaux insuffisants');return false}G.placing='wall';return true}")
rep("function enqueue(","const missing=d=>[...(d.req||[]),...(d.f?[SRC[d.f]]:[])].filter(r=>!has(0,r)).map(r=>BD[r].n);\nfunction enqueue(")
rep(" spawnB(0,k,tx,ty);G.prod[0].build="," if(k==='wall'){if(G.cr[0]<d.cost){G.placing=null;say('Cristaux insuffisants');return}G.cr[0]-=d.cost;spawnB(0,k,tx,ty).bt=.5;sfx('place');return}\n spawnB(0,k,tx,ty);G.prod[0].build=")
rep("const W8={","const W8={pyro:.8,commando:.3,hover:.9,emp:.4,kami:.6,heavy:.7,")
rep("k==='turret'||k==='sam'||k==='ion')s=","k==='turret'||k==='bunker'||k==='sam'||k==='ion')s=")
rep(" const h=aiHQ();\n if(A.alert"," const ob=G.ents.find(e=>e.team===1&&e.k==='orbital'&&!e.dead&&e.chg>=CHG);if(ob){const tg=G.ents.filter(e=>e.b&&!e.dead&&e.team===0&&e.k!=='wall');if(tg.length){const q=tg[Math.floor(rnd()*tg.length)];ob.chg=0;callStrike(1,q.x,q.y)}}\n const h=aiHQ();\n if(A.alert")
rep(" updProj(dt);\n"," updProj(dt);updStrikes(dt);\n")
rep("G.st=1;aiTick();","G.st=1;G.shields=G.ents.filter(e=>e.k==='shield'&&!e.dead&&e.bt>=1&&!lowPow(e.team));aiTick();")
rep("G.sel=G.sel.filter(e=>!e.dead)}\n","G.sel=G.sel.filter(e=>!e.dead&&e.team===0||e.team===1&&!e.dead)}\n")
rep("const a=G.ents.some(e=>e.b&&e.team===0),b=G.ents.some(e=>e.b&&e.team===1);","const a=G.ents.some(e=>e.b&&e.team===0&&e.k!=='wall'),b=G.ents.some(e=>e.b&&e.team===1&&e.k!=='wall');")
rep("case 'flak':noise(.08","case 'gun':noise(.05,.035,'bandpass',1800);break;case 'flame':noise(.16,.03,'lowpass',900);break;case 'orb':osc('sawtooth',90,30,1.6,.16);noise(1.6,.2,'lowpass',700);break;case 'flak':noise(.08")
# carte
cut("/* ---------- carte","/* ---------- pathfinding",open('map.js').read()+"\n")
# rendu
i=js.index("function init3D("); 
rep(";}scene.fog=new THREE.Fog('#060d1a',40,140);","}scene.fog=new THREE.Fog('#060d1a',40,140);") if ";}scene.fog=new THREE.Fog('#060d1a',40,140);" in js else None
exec(open('render.py').read())
exec(open('ui.py').read())
exec(open('more.py').read())
exec(open('more_3d.py').read())
exec(open('pro.py').read())
exec(open('cine.py').read())
exec(open('big.py').read())
import os
js=js.replace("win?'VICTOIRE':'DÉFAITE'","win?'Victoire':'Défaite'").replace("win?'#fff':","win?'#7ccf5b':")
imp=open('../v6.html').read();imp=imp[imp.index('<script type="module">'):imp.index("{\nconst $=id=>")]
imp=imp.replace('import {SMAAPass}',"import {Pass,FullScreenQuad} from 'three/addons/postprocessing/Pass.js';\nimport {ShaderPass} from 'three/addons/postprocessing/ShaderPass.js';\nimport {SMAAPass}")
exec(open('logo.py').read())
html=open('shell.html').read().replace('/*SCRIPT*/',imp+js+'</script>').replace('/*EMB*/',EMBS).replace('/*WORD*/',WORD)
import base64 as _b;html=html.replace('/*KEY*/','data:image/avif;base64,'+_b.b64encode(open('key.avif','rb').read()).decode())
for n in range(6):
    f=f'm{n}.b64'; html=html.replace(f'/*M{n}*/',"data:image/avif;base64,"+open(f).read() if os.path.exists(f) else 'data:,')
open('/tmp/game.mjs','w').write(imp.replace('<script type="module">','')+js)
open('../index.html','w').write(html);print(len(html))
