cut("/* ---------- interface ---------- */","/* ---------- entrées ---------- */",open('ui.js').read())
rep(" if(right){"," if(G.strike){const o=G.ents.find(e=>e.k==='orbital'&&!e.dead&&!e.team&&e.chg>=CHG);G.strike=false;if(o&&!right){o.chg=0;callStrike(0,wx,wy)}updUI();return}\n pop=null;\n if(right){")
rep("G.amove=false;return}\n if(G.placing)","G.amove=G.pat=false;return}\n if(G.placing)")
rep("if(mine.length){issueAtk(mine,e);","if(mine.length){issueAtk(mine,e,G.tac);if(e.b&&mine.some(u=>u.d.cap)&&e.k!=='wall')say('Ingénieur en route pour capturer');G.pat=false;")
rep("if(mine.length){issueMove(mine,wx,wy,G.amove);","if(mine.length&&G.pat){issuePatrol(mine,wx,wy);G.pat=false;G.fx.push({k:'mk',x:wx,y:wy,c:'#4db8e8',l:.5,ml:.5});sfx('ack');return}\n if(mine.length){issueMove(mine,wx,wy,G.amove);")
rep("!e.b&&e.team===0&&(()=>","!e.b&&e.team===0&&(()=>") 
i=js.index("$('cBox').onclick="); j=js.index("/* ---------- son",i)
js=js[:i]+"""$('cRl').onclick=()=>{cam.r-=Math.PI/8};$('cRr').onclick=()=>{cam.r+=Math.PI/8};
function syncOpt(){optHTML()}
function panel(n){for(const p of document.querySelectorAll('.pan'))p.classList.toggle('on',p.id===n);if(n==='opt')syncOpt()}
document.addEventListener('input',ev=>{const k=ev.target.dataset.r;if(!k)return;OPT[k]=+ev.target.value;ev.target.nextElementSibling.textContent=osg(k,OPT[k])+ev.target.dataset.u;applyOpt()});
document.addEventListener('change',ev=>{const k=ev.target.dataset.r;if(k&&k[0]==='v')sfx(k==='vtir'?'plasma':k==='vboom'?'boom':'ui',undefined,undefined,1)});
$('bPause').onclick=()=>{if(demo||!G||G.over)return;paused=true;$('pause').classList.remove('hide')};
$('pRes').onclick=()=>{paused=false;panel('');$('pause').classList.add('hide')};
$('pQuit').onclick=()=>{panel('');$('pause').classList.add('hide');toMenu()};
document.addEventListener('click',ev=>{const b=ev.target.closest('[data-pan],[data-m],[data-o],[data-ot],[data-oreset],[data-fs]');if(!b)return;initAudio();const D=b.dataset;
 if(D.pan!==undefined){panel(D.pan);return}
 if(D.m!==undefined){if(b.closest('.deck'))musBtn(D.m,+D.n);return}
 if(D.ot)otab=D.ot;else if(D.o==='q'){if(R3)setQuality(+D.v)}else if(D.o)OPT[D.o]=+D.v;else if(D.oreset)resetOpt(D.oreset==='2');else if(D.fs)toggleFs();
 applyOpt();syncOpt()});

"""+js[j:]
rep(" if(k==='h')goHome();"," if(/^[1-5]$/.test(k)){const n=+k,us=G.sel.filter(u=>!u.b&&u.team===0);if(ev.ctrlKey||ev.metaKey){ev.preventDefault();setSquad(n,us);say('Escouade '+n+' : '+us.length)}else if(squad(n).length)setSel(squad(n))}\n if(k==='h')goHome();")
rep("if(k===' '){paused=!paused;ev.preventDefault()}","if(k===' '&&!demo&&!G.over){paused=!paused;$('pause').classList.toggle('hide',!paused);ev.preventDefault()}")
rep("if(k==='escape'){G.placing=null;","if(k==='escape'){G.placing=null;G.strike=false;pop=null;")
i=js.index("let diff=1,demo=true;"); j=js.index("function goFull()",i)
js=js[:i]+"""let diff=1;
$('diffs').addEventListener('click',ev=>{const b=ev.target.closest('button');if(!b)return;diff=+b.dataset.d;for(const x of $('diffs').children)x.classList.toggle('on',x===b);sfx('ui')});
$('maps').addEventListener('click',ev=>{const b=ev.target.closest('button');if(!b||!ready3)return;const i=+b.dataset.m;for(const x of $('maps').children)x.classList.toggle('on',x===b);if(i===mapId)return;mapId=i;$('fade').classList.add('on');setTimeout(()=>{demoScene();$('fade').classList.remove('on')},120)});
function demoScene(){newGame(1);demoArmy();G.exp.fill(1);G.vis.fill(1);fogCur.fill(1);cam.z=1.9;cam.r=.35;cam.x=G.war.x;cam.y=G.war.y;camKey=''}
function demoArmy(){const h=G.ents.find(e=>e.k==='hq'&&!e.team),bx=h.tx,by=h.ty;for(const [k,x,y] of [['power',5,-3],['barracks',-3,-4],['factory',5,2],['radar',-4,2]])try{if(canPlace(0,k,bx+x,by+y,0))spawnB(0,k,bx+x,by+y).bt=1}catch(e){}
 // terrain dégagé le plus proche de la base
 let best=null,bs=1e9;for(let y=9;y<MH-9;y++)for(let x=11;x<MW-11;x++){const d=Math.hypot(x-bx,y-by);if(d<8||d>26||d>bs)continue;let ok=1;for(let j=-5;j<=5&&ok;j++)for(let i=-7;i<=7;i++)if(!passable(x+i,y+j)||G.cry0[(y+j)*MW+x+i]>0){ok=0;break}if(ok){bs=d;best=[x,y]}}
 const [cx,cy]=best||[bx+8,by-8];G.war={x:(cx+.5)*T,y:(cy+.5)*T,t:1};
 const A=[['titan',-4.6,.4],['plasma',-3.6,-2.2],['plasma',-3.4,2.6],['rail',-5.6,-3.6],['mecha',-2.7,-.8],['cyborg',-2,-3.2],['cyborg',-1.9,1],['rocket',-2.3,1.8],['rocket',-2.6,-2.9],['mlrs',-6.6,2.4],['gunship',-4.4,-1.6],['intercept',-6,3.6]],B=[['titan',4.8,-.6],['plasma',3.6,2],['plasma',3.8,-2.6],['flak',5.6,3.4],['mecha',2.8,.6],['cyborg',2,-1.6],['cyborg',2.1,3],['pyro',1.7,.8],['rocket',2.6,-3.4],['arty',6.8,-2.8],['heavy',5,1.4]];
 [A,B].forEach((L,t)=>L.forEach(([k,x,y])=>{const e=spawnU(t,k,G.war.x+x*T,G.war.y+y*T);e.ang=e.tang=t?Math.PI:0;e.wr=1;e.hx=e.x;e.hy=e.y;e.mhp=e.hp=e.hp*6}));recalcPow()}
function toMenu(){demo=true;document.body.classList.remove('play');$('menu').classList.remove('hide');$('end').classList.add('hide');demoScene();requestAnimationFrame(resize)}
function startGame(){demo=false;$('menu').classList.add('hide');$('end').classList.add('hide');document.body.classList.add('play');resize();newGame(diff);shownCr=G.cr[0];cmdK=popK=sqK=trK=goK='';pop=null;selMode=false;goHome();cam.z=W<700?1.15:1.35;paused=false;fpsN=0;fpsT=0;tab='build';for(const x of $('tabs').children)x.classList.toggle('on',x.dataset.c==='build');buildItems();G.cr[0]=OPT.cr;shownCr=OPT.cr;if(OPT.wait)G.ai.next=OPT.wait<0?1e9:OPT.wait*60;updUI()}
$('bGo').onclick=()=>{if(!ready3)return;initAudio();goFull();startGame()};
$('bAgain').onclick=startGame;$('bEndMenu').onclick=toMenu;
"""+js[j:]
rep("let mapId=0;\n","let mapId=0,demo=true;\n")
rep("$('bFs').onclick=()=>{","function toggleFs(){")
i=js.index("$('bQ').onclick="); j=js.index("\n",i); js=js[:i]+js[j+1:]
rep("catch(e){say('Plein écran indisponible ici')}};","catch(e){say('Plein écran indisponible ici')}}")
rep("cam.r+=dt*.04;render3D","cam.r+=dt*.018;render3D")
rep("newGame(1);G.exp.fill(1);G.vis.fill(1);fogCur.fill(1);cam.x=MW*T*.3;cam.y=MH*T*.7;cam.z=.9;\n","demoScene();\n")
rep("$('bGo').textContent='LANCER LA MISSION'","$('bGo').textContent='Lancer la mission'")
rep("'WEBGL INDISPONIBLE'","'WebGL indisponible sur cet appareil'")
rep(",cam};\n}",",cam,mk:spawnU,mkb:spawnB,setSel,issueMove,issueAtk,setSquad,squad,callStrike,updUI,R:()=>R3.info,startGame,toMenu,frame:()=>{render3D(1,.03);renderHUD();drawMini();updUI()},recalcPow,setMap:i=>{mapId=i},setQ:setQuality,updVis,tap,w2s}\n}") if ",cam};\n}" in js else None
import re as _r
js=js.replace("'#27e1ff'","'#4db8e8'").replace("rgba(39,225,255,","rgba(77,184,232,").replace("#3dff9a","#7ccf5b").replace("rgba(61,255,154,","rgba(124,207,91,").replace("#ffd23f","#f2a31b").replace("#ff3b5c","#e2483d").replace("rgba(255,59,92,","rgba(226,72,61,")
js=_r.sub(r"\$\('bQ'\)\.textContent=[^;}]+;?","",js)

rep(" ready3=true;$('bGo').disabled=false;"," ready3=true;setTimeout(()=>$('splash').classList.add('off'),Math.max(0,1800-performance.now()));$('bGo').disabled=false;")
rep("$('bGo').textContent='WebGL indisponible sur cet appareil';","$('splash').classList.add('off');$('bGo').textContent='WebGL indisponible sur cet appareil';")
js=js.replace("window.__ts={","window.__ts={MU,OPT,TRK,ac:()=>[AC,MST],shots:(ks,t,S)=>{const o={},sc=new THREE.Scene();sc.environment=scene.environment;sc.environmentIntensity=.5;sc.background=new THREE.Color('#8b8f92');sc.add(new THREE.HemisphereLight('#dfe8f2','#6a5a48',1.3));const dl=new THREE.DirectionalLight('#fff2dd',3.6);dl.position.set(-3,6,4);sc.add(dl);const cm=new THREE.PerspectiveCamera(26,1,.05,100),bb=new THREE.Box3(),ctr=new THREE.Vector3(),sz=new THREE.Vector3();R3.setPixelRatio(1);R3.setSize(S,S,false);for(const k of ks){const v=makeView({k,team:t,b:BD[k]?1:0,x:0,y:0});sc.add(v.g);bb.setFromObject(v.g);bb.getCenter(ctr);bb.getSize(sz);const r=Math.max(Math.hypot(sz.x,sz.z)*.72,sz.y*1.1)*.5;cm.position.copy(ctr).add(new THREE.Vector3(1.05,.75,1.2).normalize().multiplyScalar(r/Math.tan(13*Math.PI/180)));cm.lookAt(ctr);R3.render(sc,cm);o[k]=[glc.toDataURL(),R3.info.render.triangles];sc.remove(v.g)}resize();return o},",1)

js=js.replace("function demoScene()",open('title.js').read()+"function demoScene()",1)
js=js.replace("if(demo){cam.r+=dt*.018;render3D(1,dt);","if(demo){if(TT.on){if(!STILL||!TT.once){drawTitle(now,dt);TT.once=1}if(TT.w>1)return;TT.w=(TT.w||0)+1}acc+=dt;let n=0;while(acc>=1/30&&n<3){step(1/30);warX();acc-=1/30;n++}if(n===3)acc=0;cam.r+=dt*.045;render3D(clamp(acc*30,0,1),dt);")
js=js.replace(" if(!G||!ready3)return;\n if(demo)"," if(!G||!ready3){if(TT.on&&!STILL)drawTitle(now,dt);return}\n if(demo)")
rep("setTimeout(()=>$('splash').classList.add('off'),Math.max(0,1800-performance.now()));","$('bPlay').disabled=false;$('bPlay').firstChild.textContent='Jouer';")
rep("$('splash').classList.add('off');$('bGo').textContent=","$('bPlay').firstChild.textContent='3D indisponible';$('bGo').textContent=")
rep("function sfx(k,x,y){","function sfx(k,x,y){if(demo)return;")
rep("D=30/cam.z,zn=clamp((cam.z-.3)/2.1,0,1),p=(60-18*zn)*Math.PI/180","D=demo?13.5:30/cam.z,zn=clamp((cam.z-.3)/2.1,0,1),p=demo?.42:(60-18*zn)*Math.PI/180")
rep("cam3.lookAt(tx,0,tz);","cam3.lookAt(tx,demo?-1.6:0,tz);")
rep("color:'#a98be8',emissive:'#6a35d8',emissiveIntensity:MAPS[mapId].night?1.9:1.1,roughness:.12,metalness:.1,flatShading:true,envMapIntensity:1.6","color:'#7650a8',emissive:'#5a259c',emissiveIntensity:MAPS[mapId].night?1.1:.42,roughness:.08,metalness:.25,flatShading:true,envMapIntensity:2.2")
rep("['#ffffff','#e6d8ff','#bfe9ff']","['#ffffff','#c9b4ff','#9fb4ff']")

for a_,b_ in ((".box(.94,.06,.94,0,.03,0,P.dk).cyl(.4,.47",".pl([[-.36,-.46],[.36,-.46],[.46,-.36],[.46,.36],[.36,.46],[-.36,.46],[-.46,.36],[-.46,-.36]],.06,0,'#77756f').cyl(.4,.47"),(".box(.05,.17,.26,.09,.12,0,a)",".box(.05,.17,.26,.09,.12,0,PNT[t]).box(.052,.03,.26,.09,.17,0,a,{nc:1})"),("b.box(1,.12,1,0,.06,0,P.dk)","b.box(1,.12,1,0,.06,0,'#6f706d')"),(".cyl(.5,.66,.16,0,.46,0,a,{seg:8})",".cyl(.5,.66,.16,0,.46,0,PNT2[t],{seg:8}).cyl(.585,.605,.03,0,.45,0,a,{seg:8,nc:1})"),("gbox(.6,.012,.14,0,.18,0,'#7ccf5b',2.5).gbox(.14,.012,.6,0,.18,0,'#7ccf5b',2.5).tor(.7,.018,0,.18,0,'#7ccf5b',{m:1.8})","box(.6,.012,.14,0,.18,0,P.wh,{nc:1}).box(.14,.013,.6,0,.18,0,P.wh,{nc:1}).tor(.7,.018,0,.175,0,'#b98b2c',{nc:1})")): rep(a_,b_)

# rythme de l'ennemi : plus de temps, vagues qui grossissent peu à peu
rep("w1:[380,280,200],wi:[110,85,65],cap:[16,26,38]","w1:[720,540,330],wi:[260,190,110],cap:[14,22,36]")
rep("tr:[2,4,7]","tr:[1,3,6]")
rep("need=Math.min(5+A.wave*2,16);","need=Math.min([3,4,6][D]+A.wave*[1,2,3][D],[9,15,22][D]);")
rep("if(tg){issueMove(idleA,tg.x,tg.y,true);","if(tg){idleA.sort((a,b)=>b.id-a.id);issueMove(idleA.slice(0,need),tg.x,tg.y,true);")
rep("if(A.wave>1)say('Vague ennemie détectée')","say('Attaque ennemie en route');sfx('ready')")
rep("e.chg>=CHG);if(ob){const tg","e.chg>=CHG);if(ob&&G.t>A.next0){const tg")
rep("A.next=G.t+DIFF.wi[D];","A.next=G.t+DIFF.wi[D];if(A.next0>1e8)A.next0=G.t+300;")
rep("wave:0,next:DIFF.w1[diff]","wave:0,next0:1e9,next:DIFF.w1[diff]")
# réglages branchés dans le jeu
rep("acc+=dt;let n=0;while(acc>=1/30&&n<4){step(1/30);acc-=1/30;n++}if(n===4)acc=0","acc+=dt*OPT.speed;let n=0;while(acc>=1/30&&n<7){step(1/30);acc-=1/30;n++}if(n===7)acc=0")
rep("panScreen(p.x-ox,p.y-oy)","panScreen((p.x-ox)*OPT.pan/100*(OPT.inv?-1:1),(p.y-oy)*OPT.pan/100*(OPT.inv?-1:1))")
rep("!(G.sel.includes(e)||e.hp<e.mhp)","OPT.bars===2||!(G.sel.includes(e)||OPT.bars===1||e.hp<e.mhp)")
rep("sfx('orb');shake=1","sfx('orb');shake=OPT.shake")
rep("function sfx(k,x,y){if(demo)return;","const KCAT={laser:'vtir',plasma:'vtir',rail:'vtir',missile:'vtir',gun:'vtir',flame:'vtir',flak:'vtir',boom:'vboom',orb:'vboom'};\nfunction sfx(k,x,y,test){if(demo&&k!=='ui'&&!test)return;")
rep("const g=AC.createGain();g.connect(OUT);" if "const g=AC.createGain();g.connect(OUT);" in js else "const g=AC.createGain();g.connect(AC.destination);","const ct=KCAT[k]||'vui',cv=OPT[ct]/100;if(!cv)return;if(ct!=='vui'&&!test)MU.hit=t;const g=AC.createGain(),cg=AC.createGain();cg.gain.value=cv;g.connect(cg);if(OPT.pano&&x!==undefined&&AC.createStereoPanner){const p=AC.createStereoPanner();p.pan.value=clamp((w2s(x,y)[0]/W-.5)*1.5,-.8,.8);cg.connect(p);p.connect(OUT)}else cg.connect(OUT);")
rep("let AC=null,mute=false,","let AC=null,OUT=null,MST=null,mute=false,")
rep("noiseB=AC.createBuffer(","MST=AC.createGain();MST.gain.value=(OPT.vgen/100)**1.5;MST.connect(AC.destination);OUT=AC.createGain();OUT.gain.value=(OPT.vol/70)**1.5;OUT.connect(MST);noiseB=AC.createBuffer(")
rep("if((uiT-=dt)<=0)","if(OPT.fps){fN++;if((fT+=dt)>.5){$('fps').textContent=Math.round(fN/fT)+' i/s';fN=0;fT=0}}\n if((uiT-=dt)<=0)")
rep("let last=performance.now(),","let fN=0,fT=0,last=performance.now(),")
rep(" frameN++;if(shake"," frameN++;liqT.value=now;if(shake")
rep(" demoScene();\n ready3=true;"," applyOpt();demoScene();\n ready3=true;")
rep("if(k==='escape'){G.placing=null;","if(k==='escape'){selMode=false;G.placing=null;")
# compter les ordres donnés, pour retirer l'aide une fois comprise
rep("if(mine.length){issueAtk(mine,e,G.tac);","if(mine.length){ordered();issueAtk(mine,e,G.tac);")
rep("if(mine.length){issueMove(mine,wx,wy,G.amove);","if(mine.length){ordered();issueMove(mine,wx,wy,G.amove);")
rep("function tap(sx,sy,right){","function ordered(){if(orders<9){orders++;try{localStorage.setItem('wx_ord',orders)}catch(e){}}}\nfunction tap(sx,sy,right){")

# réglages détaillés branchés dans le jeu
rep("const TEAMC=['#4db8e8','#e2483d'],TEAMD=['#0e3550','#4a1222'];","""const CAMP=[['#4db8e8','#0e3550','#2a6592','#4db8e8'],['#6fd36a','#123a18','#3f7a35','#7dff7a'],['#f2c230','#44340a','#a07a1c','#ffd24a'],['#b58bff','#2c1650','#6a45a8','#b58bff'],['#ff8a2a','#4a2408','#b0561a','#ff9a3a'],['#e8ecee','#33383c','#a9b0b4','#ffffff']],CMP=(()=>{let o={};try{o=JSON.parse(localStorage.getItem('wx_opt')||'{}')}catch(e){}const E=['#e2483d','#4a1222','#9a2c27','#ff4a3a'];return[CAMP[o.col]||CAMP[0],o.cole?CAMP[o.cole]||E:E]})();
const TEAMC=[CMP[0][0],CMP[1][0]],TEAMD=[CMP[0][1],CMP[1][1]];""")
rep("const TA=['#2a6592','#9a2c27'],TG=['#4db8e8','#ff4a3a'],","const TA=[CMP[0][2],CMP[1][2]],TG=[CMP[0][3],CMP[1][3]],")
rep("R3.setPixelRatio(Math.min(devicePixelRatio||1,[1,1.35,2][q]));","R3.setPixelRatio(Math.min(devicePixelRatio||1,[1,1.35,2][q])*OPT.res/100);")
rep(" const sh=q>0;if(R3.shadowMap.enabled!==sh)"," const sh=OPT.sh<0?q>0:OPT.sh>0;if(R3.shadowMap.enabled!==sh)")
rep("smaaP.enabled=q===2;","smaaP.enabled=OPT.aa<0?q===2:!!OPT.aa;")
rep("const ms=q===2?2048:1024;","const ms=(OPT.sh<0?q===2:OPT.sh===2)?2048:1024;")
rep("function addTrack(x,y,w,a){if(!trackM)return;","function addTrack(x,y,w,a){if(!trackM||!OPT.trace)return;")
rep("for(const f of G.fx){const al=f.l/f.ml;","for(const f of G.fx){const al=f.l/f.ml;if(OPT.part<1&&(f.k==='p'||f.k==='s')&&(f.rq??=Math.random())>OPT.part)continue;")
rep("if(f.r>=18)fl.push(f);","if(f.r>=18&&OPT.eclat)fl.push(f);")
rep("if(fpsT<6){","if(fpsT<6&&OPT.auto){")
rep(" requestAnimationFrame(frame);const dt="," requestAnimationFrame(frame);if(OPT.lim&&t-last<1000/OPT.lim-3)return;const dt=")
rep("const v=m*(u.team?DIFF.inc[G.diff]:1)","const v=m*(u.team?DIFF.inc[G.diff]:OPT.gain)")
rep("*(team?DIFF.sp[G.diff]:1),b=P.build","*(team?DIFF.sp[G.diff]:OPT.bld),b=P.build")
rep("A.next=G.t+DIFF.wi[D];","A.next=G.t+DIFF.wi[D]*OPT.wf;")
rep("need=Math.min([3,4,6][D]+A.wave*[1,2,3][D],[9,15,22][D]);","need=Math.max(1,Math.round(Math.min([3,4,6][D]+A.wave*[1,2,3][D],[9,15,22][D])*OPT.ws));")
rep("function updVis(){","function updVis(){if(!OPT.fog){G.vis.fill(1);G.exp.fill(1);return}")
rep("function step(dt){\n G.t+=dt;","function step(dt){\n G.t+=dt;if(OPT.rep&&!demo)for(const e of G.ents)if(e.b&&!e.team&&!e.dead&&e.bt>=1&&e.hp<e.mhp)e.hp=Math.min(e.mhp,e.hp+e.mhp*.005*dt);")
rep("cam.r=gest.r+(an-gest.an);","if(OPT.twist)cam.r=gest.r+(an-gest.an);")
rep("cam.z=clamp(gest.z*d/gest.d,.3,2.4)","cam.z=clamp(gest.z*(d/gest.d)**(OPT.zv/100),.3,2.4)")
rep("-ev.deltaY*.0015","-ev.deltaY*.000015*OPT.zv")
rep("if(!e.b&&now-lastTap.t<.4","if(OPT.dbl&&!e.b&&now-lastTap.t<.4")
rep("cam.z=W<700?1.15:1.35;","cam.z=(W<700?1.15:1.35)*OPT.z0;")
rep("function showTip(k,ms){","function showTip(k,ms){if(!OPT.tt&&![].concat(missing(BD[k]||UD[k])||[]).length)return;")
