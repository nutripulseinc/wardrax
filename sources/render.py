rep("const rim=new THREE.DirectionalLight('#ff9a5a',.6);rim.position.set(40,12,60);scene.add(rim);","rimL=new THREE.DirectionalLight('#ff9a5a',.6);rimL.position.set(60,22,90);scene.add(rimL);")
rep("let hullU=null,","let rimL=null,hullU=null,")
rep("),.38,.12,.78)","),.42,.18,1.0)")
rep("mix(.03,1.,fv)","mix(.025,1.,fv)")
rep("vFogW.y>72.)fv=.3;","vFogW.y>72.)fv=max(.42,texture2D(uFog,clamp(vFogW/72.,vec2(.01),vec2(.99))).r*.8);")
js=js.replace("metalness:.62,roughness:.42,envMapIntensity:.45","metalness:.3,roughness:.52,envMapIntensity:1.1")
rep("mix(.42,1.,smoothstep(0.,uAO,vOP.y))+dt.b*.25","mix(.5,1.,smoothstep(0.,uAO,vOP.y))+dt.b*.12")
rep("vec3(.16,.3,.55)*rim*.55","vec3(.3,.36,.42)*rim*.3")
rep("sun.position.set(tx-18,32,tz-12)","sun.position.set(tx-20,26,tz-13)")
rep("const PAL={bl:'#0a0d12',dk:'#161c25',gm:'#2a3341',md:'#3a4555',lt:'#5b6879',wh:'#9aa6b5'};","const PAL={bl:'#121417',dk:'#24282d',gm:'#434a51',md:'#737b80',lt:'#a3a9aa',wh:'#d8dad6'};")
rep("const TA=['#1b6f8c','#8c1f33']","const TA=['#1f6f9f','#a3282b']")
# moins de néon : bandes fines sur les dalles
rep("b.gbox(w-.14,.012,.025,0,.075,h/2-.07,TG[t],1.6).gbox(w-.14,.012,.025,0,.075,-h/2+.07,TG[t],1.6).gbox(.025,.012,h-.14,w/2-.07,.075,0,TG[t],1.6).gbox(.025,.012,h-.14,-w/2+.07,.075,0,TG[t],1.6)}",
"for(const x of [-1,1])for(const z of [-1,1]){b.box(.3,.03,.05,x*(w/2-.2),.085,z*(h/2-.07),'#c78a1d').box(.05,.03,.3,x*(w/2-.07),.085,z*(h/2-.2),'#c78a1d').box(.07,.16,.07,x*(w/2-.07),.12,z*(h/2-.07),PAL.gm).gsph(.022,x*(w/2-.07),.215,z*(h/2-.07),TG[t],3)}}")
rep("b.gbox(len/n*.55,.045,.012,x+o,y,z,col,1.7);else b.gbox(.012,.045,len/n*.55,x,y,z+o,col,1.7)","(b.box(len/n*.74,.1,.02,x+o,y,z,PAL.bl),b.gbox(len/n*.55,.045,.026,x+o,y,z,'#ffd9a0',1.1));else (b.box(.02,.1,len/n*.74,x,y,z+o,PAL.bl),b.gbox(.026,.045,len/n*.55,x,y,z+o,'#ffd9a0',1.1))")
# toute bande lumineuse "ceinture" devient peinture d'équipe
import re as _re
js=_re.sub(r"\.gbox\(([\d.]+),\.0(?:3|35),([\d.]+),([-\d.]+),([\d.]+),([-\d.]+),gl,(?:1\.4|1\.6|1\.8|2|2\.2)\)",lambda m:f".box({m[1]},.05,{m[2]},{m[3]},{m[4]},{m[5]},a)" if float(m[1])>1 and float(m[2])>1 else m[0],js)
# train de roulement plus détaillé
cut("function treads(","function buildModel(","""function treads(b,L,z,w=.11){for(const s of [-1,1]){b.box(L-.06,.05,w,0,.125,s*z,PAL.dk).box(L-.1,.03,w,0,.016,s*z,PAL.dk).box(L-.12,.09,w*.55,0,.07,s*z,PAL.bl);for(const e of [-1,1])b.cyl(.062,.062,w,e*(L/2-.06),.07,s*z,PAL.dk,{rx:Math.PI/2,seg:12}).cyl(.03,.03,w+.024,e*(L/2-.06),.07,s*z,PAL.md,{rx:Math.PI/2,seg:8});
 const n=Math.max(3,Math.round((L-.2)/.1));for(let i=0;i<n;i++)b.cyl(.042,.042,w+.016,-L/2+.13+i*(L-.26)/(n-1),.052,s*z,PAL.gm,{rx:Math.PI/2,seg:10});
 const k=Math.round(L/.055);for(let i=0;i<k;i++)b.box(.018,.012,w+.012,-L/2+.05+i*(L-.1)/(k-1),.153,s*z,PAL.bl);b.box(L*.8,.018,w+.03,-.02,.172,s*z,PAL.gm)}}
function soldier(t,o){const b=MB(),a=TA[t],gl=TG[t],P=PAL,ar=o.armor||P.md;
 b.box(.1,.07,.13,0,.21,0,P.dk).box(.125,.14,.175,-.005,.305,0,ar).box(.03,.1,.13,.062,.315,0,a).box(.11,.055,.075,0,.375,-.118,a).box(.11,.055,.075,0,.375,.118,a)
 .box(.05,.13,.05,.035,.29,-.125,P.gm,{rz:.75}).box(.05,.13,.05,.035,.29,.125,P.gm,{rz:.75}).box(.07,.13,.12,-.095,.31,0,o.pack||P.gm)
 .sph(.056,.004,.432,0,o.helm||ar,{seg:12}).box(.05,.025,.09,.035,.42,0,P.dk).gbox(.012,.02,.062,.06,.424,0,o.eye||gl,2);
 o.gun(b,P,a,gl);const L=MB().box(.06,.1,.058,0,-.045,0,P.gm).box(.05,.09,.05,-.006,-.125,0,ar).box(.09,.035,.06,.014,-.185,0,P.bl).done();
 return{b,legs:[[L,0,.205,-.042,0],[L,0,.205,.042,Math.PI]]}}
""")
rep("tur=null,turPos=[0,0,0],spin=null,spinPos=[0,0,0],rot=null;\n const b=MB();","tur=null,turPos=[0,0,0],spin=null,spinPos=[0,0,0],rot=null,legs=null;\n let b=MB();const inf=o=>{const s=soldier(t,o);b=s.b;legs=s.legs};")
# fantassins
def case(name,new):
    global js
    i=js.index("\n case '"+name+"':")+1; j=_re.compile(r"\n case '|\n \}\n body=|\n /\*").search(js,i+5).start(); js=js[:i]+new+js[j:]
rifle="b.box(.26,.032,.028,.13,.3,.03,P.bl).box(.07,.06,.026,.09,.27,.03,P.dk).box(.1,.02,.02,.17,.33,.03,P.lt)"
case('cyborg'," case 'cyborg':inf({gun:(b,P)=>"+rifle+"});break;")
case('rocket'," case 'rocket':inf({armor:'#6d7053',gun:(b,P)=>b.cyl(.04,.04,.42,.03,.43,.1,P.gm,{rz:PI/2,seg:12}).cyl(.055,.045,.06,-.2,.43,.1,P.dk,{rz:PI/2,seg:12}).cyl(.02,.034,.07,.27,.43,.1,'#c0532a',{rz:-PI/2,seg:10}).box(.05,.06,.03,.06,.38,.1,P.bl)});break;")
case('sniper'," case 'sniper':inf({armor:'#5d6452',helm:'#4b5143',eye:'#ff5a3a',pack:'#4b5143',gun:(b,P)=>b.box(.46,.024,.022,.22,.31,.03,P.bl).box(.1,.055,.024,.04,.285,.03,P.dk).cyl(.015,.015,.1,.1,.345,.03,P.lt,{rz:PI/2,seg:8}).box(.05,.034,.034,.45,.31,.03,P.gm).box(.03,.2,.19,-.14,.3,0,'#4b5143')});break;")
case('pyro'," case 'pyro':inf({armor:'#8a6a3c',helm:P.gm,eye:'#ffb347',gun:(b,P)=>b.cyl(.045,.045,.2,-.15,.32,-.05,'#a3431f',{seg:12}).cyl(.045,.045,.2,-.15,.32,.05,'#a3431f',{seg:12}).box(.24,.04,.035,.13,.29,.03,P.dk).cyl(.028,.02,.07,.27,.29,.03,P.lt,{rz:PI/2,seg:10}).gsph(.018,.31,.275,.03,'#ff9a1f',3)});break;") if " case 'pyro':" in js else None
rep(" /* ---- unités ---- */",""" /* ---- unités ---- */
 case 'pyro':inf({armor:'#8a6a3c',helm:P.gm,eye:'#ffb347',gun:(b,P)=>b.cyl(.045,.045,.2,-.15,.32,-.05,'#a3431f',{seg:12}).cyl(.045,.045,.2,-.15,.32,.05,'#a3431f',{seg:12}).box(.24,.04,.035,.13,.29,.03,P.dk).cyl(.028,.02,.07,.27,.29,.03,P.lt,{rz:PI/2,seg:10}).gsph(.018,.31,.275,.03,'#ff9a1f',3)});break;
 case 'engi':inf({armor:'#c99b2e',helm:'#e0b23c',pack:'#6b5a2a',gun:(b,P)=>b.box(.14,.1,.05,.09,.2,.15,P.gm).box(.06,.02,.02,.09,.26,.15,P.lt).box(.09,.06,.1,.12,.29,0,P.dk).gbox(.012,.04,.07,.166,.3,0,'#7dffb0',1.6)});break;
 case 'commando':inf({armor:'#33383e',helm:'#23272b',pack:'#23272b',eye:'#7dffb0',gun:(b,P)=>b.box(.2,.03,.026,.11,.3,.05,P.bl).cyl(.018,.018,.1,.25,.3,.05,P.gm,{rz:PI/2,seg:8}).box(.012,.2,.03,-.14,.36,.05,P.lt,{rz:.5}).box(.16,.02,.2,-.06,.245,0,'#23272b')});break;
 case 'hover':b.cyl(.3,.34,.09,0,.1,0,P.bl,{seg:20,sx:1.15,sz:.72}).cyl(.27,.31,.07,0,.17,0,P.md,{seg:20,sx:1.15,sz:.7}).box(.26,.08,.22,.03,.24,0,a).box(.1,.05,.18,.17,.24,0,P.dk,{rz:-.4});for(const z of [-.12,.12])b.cyl(.085,.085,.08,-.24,.3,z,P.gm,{rz:PI/2,seg:14}).cyl(.065,.065,.085,-.242,.3,z,P.bl,{rz:PI/2,seg:12}).box(.012,.15,.02,-.24,.3,z,P.lt);b.gbox(.01,.02,.05,.335,.18,.1,'#fff2d8',2).gbox(.01,.02,.05,.335,.18,-.1,'#fff2d8',2);
  tur=MB().cyl(.05,.06,.05,0,.02,0,P.gm,{seg:10}).box(.16,.06,.07,.02,.07,-.08,P.lt).box(.16,.06,.07,.02,.07,.08,P.lt).box(.012,.045,.055,.1,.07,-.08,'#c0532a').box(.012,.045,.055,.1,.07,.08,'#c0532a').done();turPos=[-.02,.28,0];break;
 case 'emp':for(const x of [-.2,0,.2])for(const z of [-.16,.16])b.cyl(.075,.075,.07,x,.075,z,P.bl,{rx:PI/2,seg:14}).cyl(.035,.035,.076,x,.075,z,P.md,{rx:PI/2,seg:8});b.box(.6,.12,.27,0,.18,0,P.md).box(.16,.13,.25,.2,.28,0,a).box(.02,.06,.2,.285,.29,0,P.bl).box(.3,.05,.24,-.12,.26,0,P.gm);
  tur=MB().cyl(.07,.1,.1,0,.05,0,P.gm,{seg:12}).box(.03,.26,.34,.02,.22,0,P.lt,{rz:-.15}).box(.02,.2,.28,.045,.22,0,P.dk,{rz:-.15}).gsph(.035,.1,.22,0,'#7db8ff',3).box(.1,.015,.015,.05,.22,0,P.gm).done();turPos=[-.14,.28,0];break;
 case 'kami':b.box(.2,.05,.06,0,0,0,P.dk).cyl(.035,.045,.1,.09,0,0,'#c0532a',{rz:-PI/2,seg:10}).box(.05,.012,.34,-.02,.02,0,a).box(.04,.09,.01,-.1,.05,0,P.gm).gsph(.016,.145,0,0,'#ff5a3a',4);rot=[[MB().box(.01,.16,.018,0,0,0,P.lt).box(.01,.018,.16,0,0,0,P.lt).done(),-.125,0,0,1]];break;
 case 'heavy':b.box(.5,.15,.16,.02,0,0,P.md).box(.16,.11,.13,.3,-.015,0,a,{rz:-.15}).box(.1,.05,.11,.33,.05,0,P.bl,{rz:-.35}).box(.4,.05,.055,-.4,.04,0,P.gm).box(.09,.16,.025,-.58,.11,0,a).box(.06,.02,.2,-.56,.05,0,P.gm).box(.12,.025,.56,0,-.02,0,P.gm);for(const z of [-.24,.24])b.cyl(.045,.045,.18,.02,-.06,z,P.dk,{rz:PI/2,seg:10}).box(.02,.05,.05,.12,-.06,z,'#c0532a');for(const z of [-.09,.09])b.cyl(.04,.045,.22,-.02,.1,z,P.gm,{rz:PI/2,seg:10});b.cyl(.02,.02,.2,.34,-.09,0,P.bl,{rz:PI/2,seg:8}).cyl(.03,.03,.09,0,.13,0,P.dk,{seg:8});
  rot=[[MB().box(1,.01,.045,0,0,0,P.dk).box(1,.01,.045,0,0,0,P.dk,{ry:PI/2}).done(),0,.18,0],[MB().box(.012,.2,.02,0,0,0,P.dk).done(),-.6,.13,.03,2]];break;
""")
i=js.index(" /* ---- unités ---- */")
js=js[:i]+""" case 'bunker':b.box(.94,.06,.94,0,.03,0,P.dk).cyl(.4,.47,.26,0,.19,0,'#7d7a70',{seg:8}).cyl(.44,.42,.08,0,.36,0,'#8f8c82',{seg:8});for(let i=0;i<8;i++){const q=i*PI/4+PI/8;b.box(.03,.05,.16,Math.cos(q)*.4,.24,Math.sin(q)*.4,P.bl,{ry:-q})}for(let i=0;i<9;i++){const q=i*.7;b.sph(.085,Math.cos(q)*.44,.07,Math.sin(q)*.44,'#8a7a58',{seg:8,seg2:6,sy:.6})}
  tur=MB().cyl(.15,.17,.07,0,.03,0,P.gm,{seg:12}).box(.05,.17,.26,.09,.12,0,a).box(.18,.07,.08,0,.12,0,P.dk).cyl(.028,.028,.34,.24,.12,0,P.bl,{rz:PI/2,seg:8}).box(.09,.09,.1,-.05,.1,.1,'#6b6440').done();turPos=[0,.4,0];break;
 case 'wall':b.box(1,.12,1,0,.06,0,P.dk).box(.96,.42,.5,0,.3,0,'#83827c').box(.5,.42,.96,0,.3,0,'#83827c').box(1,.09,.56,0,.53,0,'#999891').box(.56,.09,1,0,.53,0,'#999891').box(.34,.05,.34,0,.59,0,a);break;
 case 'shield':{plate(b,2,2,t);b.cyl(.72,.84,.3,0,.25,0,P.md,{seg:8}).cyl(.5,.66,.16,0,.46,0,a,{seg:8});for(let i=0;i<4;i++){const q=i*PI/2+PI/4;b.box(.14,.95,.2,Math.cos(q)*.66,.6,Math.sin(q)*.66,P.gm,{ry:-q,rz:0}).box(.3,.1,.14,Math.cos(q)*.52,1.08,Math.sin(q)*.52,P.lt,{ry:-q})}b.cyl(.14,.2,.4,0,.7,0,P.dk,{seg:12}).gsph(.2,0,1.05,0,'#6fd0ff',1.7);greeble(b,0,.42,.1,1.3,1.3,4,91,gl);
  spin=MB().tor(.36,.03,0,0,0,P.wh).done();spinPos=[0,1.05,0];break}
 case 'orbital':{plate(b,2,2,t);b.box(1.55,.4,1.2,0,.28,.2,P.md).box(1.4,.05,1.05,0,.5,.2,a).cyl(.22,.34,.75,-.05,.85,-.1,P.gm,{seg:10});wins(b,0,.3,.805,1.3,'x',6,gl);greeble(b,.45,.52,.45,.5,.4,3,83,gl);b.box(.06,1.3,.06,.72,.9,-.7,P.gm).box(.3,.03,.03,.72,1.3,-.7,P.lt).box(.2,.03,.03,.72,1.45,-.7,P.lt).gsph(.03,.72,1.58,-.7,'#ff3b3b',4).box(.4,.34,.5,-.6,.3,-.65,P.gm);
  spin=MB().cyl(.7,.2,.26,0,.12,0,P.wh,{seg:24,rz:.55}).cyl(.62,.16,.1,-.1,.24,0,P.gm,{seg:24,rz:.55}).cyl(.02,.02,.55,-.25,.42,0,P.dk,{rz:.55,seg:6}).box(.1,.1,.1,-.39,.64,0,P.dk).gsph(.045,-.42,.69,0,'#8fe6ff',3).done();spinPos=[-.05,1.25,-.1];break}
"""+js[i:]
rep("return{body,tur,turPos,spin,spinPos,rot,h:bb.max.y","if(legs)for(const l of legs)bb.union(new THREE.Box3(new THREE.Vector3(-.1,0,-.1),new THREE.Vector3(.1,.4,.1)));return{body,tur,turPos,spin,spinPos,rot,legs,h:bb.max.y")
exec(open('bld.py').read())
# mécha articulé
case('mecha',""" case 'mecha':b.box(.2,.09,.3,0,.36,0,P.dk).box(.34,.24,.3,.01,.52,0,P.md).box(.12,.2,.26,.14,.54,0,a,{rz:-.18}).box(.03,.055,.16,.21,.58,0,P.bl).gbox(.012,.025,.13,.228,.585,0,'#ffc36b',2).box(.2,.06,.24,-.05,.67,0,P.gm).box(.12,.22,.22,-.2,.55,0,P.dk);
  for(const s of [-1,1]){b.box(.18,.15,.12,0,.58,s*.22,a).box(.36,.1,.1,.1,.48,s*.24,P.gm).cyl(.035,.04,.2,.36,.48,s*.24,P.bl,{rz:PI/2,seg:10}).gsph(.024,.46,.48,s*.24,'#c77dff',2.6).cyl(.03,.03,.14,-.24,.7,s*.07,P.bl,{seg:8})}b.box(.008,.24,.008,-.14,.8,.09,P.wh);
  {const L=MB().box(.12,.17,.11,.02,-.07,0,P.gm,{rz:.25}).box(.09,.19,.09,-.005,-.22,0,P.md,{rz:-.2}).box(.24,.05,.15,.035,-.33,0,P.dk).box(.13,.06,.12,.05,-.12,0,a).done();legs=[[L,0,.36,-.13,0],[L,0,.36,.13,PI]]}break;""")
rep("m.rot)for(const r of m.rot){const o=new THREE.Group();o.position.set(r[1],r[2],r[3]);","m.rot||m.legs)for(const r of (m.rot||[]).concat(m.legs||[])){const o=new THREE.Group();o.position.set(r[1],r[2],r[3]);")
rep("else g.scale.setScalar(US);","else g.scale.setScalar(uScale(e.k));")
rep("h:e.b?m.h:m.h*US,","h:e.b?m.h:m.h*uScale(e.k),")
rep("const US=1.55,","const uScale=k=>UD[k].f==='inf'&&k!=='mecha'?1.75:1.6;const US=1.6,")
# --- instanciation GPU
cut("/* ---------- monde","/* ---------- rendu ---",open('world.js').read()+"""function updCrystals(){
 if(!cryMesh)return;
 cryInst.forEach((o,i)=>{const v=G.cry[o.t],k=v<=0?0:clamp(.45+v/900,.45,1.25);tmpS.copy(o.s).multiplyScalar(k);tmpP.copy(o.p);tmpP.y*=k;cryMesh.setMatrixAt(i,tmpM.compose(tmpP,o.q,tmpS))});cryMesh.instanceMatrix.needsUpdate=true;
 cryTiles.forEach((t,i)=>{const v=G.cry[t],k=v<=0?0:clamp(.4+v/1000,.4,1.2);cryGlow.setMatrixAt(i,tmpM.compose(tmpP.set(t%MW+.5,.02,(t/MW|0)+.5),tmpQ.identity(),tmpS.set(k,1,k)))});cryGlow.instanceMatrix.needsUpdate=true;
}
function addRuin(e){
 addScorch(e.x,e.y,Math.max(e.d.w,e.d.h)*1.9);
 const b=MB();for(let i=0;i<8+e.d.w*5;i++)b.box(.08+Math.random()*.34,.04+Math.random()*.16,.08+Math.random()*.3,(Math.random()-.5)*e.d.w*.85,.05,(Math.random()-.5)*e.d.h*.85,['#2a2725',PAL.dk,PAL.gm][i%3],{ry:Math.random()*3,rz:(Math.random()-.5)*.6});
 const m=new THREE.Mesh(b.done().hull,hullMat);m.position.set(e.x/T,0,e.y/T);m.castShadow=m.receiveShadow=true;world.add(m);
}
/* Un seul appel de dessin par modèle, quel que soit le nombre d'unités */
const pools=new Map(),bM=new THREE.Matrix4(),cM=new THREE.Matrix4(),eul=new THREE.Euler(0,0,0,'YXZ'),ONE=new THREE.Vector3(1,1,1);
function mkPool(geo,mat,sh,cap){const m=new THREE.InstancedMesh(geo,mat,cap);m.frustumCulled=false;m.castShadow=sh;m.receiveShadow=sh;m.instanceColor=new THREE.InstancedBufferAttribute(new Float32Array(cap*3).fill(1),3);m.count=0;scene.add(m);return m}
function push(geo,mat,sh,M,br){let p=pools.get(geo);if(!p){p={m:mkPool(geo,mat,sh,16),n:0,cap:16,mat,sh};pools.set(geo,p)}
 if(p.n>=p.cap){const o=p.m;p.cap*=2;p.m=mkPool(geo,mat,sh,p.cap);p.m.instanceMatrix.array.set(o.instanceMatrix.array);p.m.instanceColor.array.set(o.instanceColor.array);scene.remove(o);o.dispose()}
 M.toArray(p.m.instanceMatrix.array,p.n*16);const c=p.m.instanceColor.array,i=p.n*3;c[i]=c[i+1]=c[i+2]=br;p.n++}
function part(pt,mat,M,br){if(pt.hull)push(pt.hull,mat,true,M,br);if(pt.glow)push(pt.glow,glowMat,false,M,1)}
function child(pt,mat,x,y,z,rx,ry,rz,br){eul.set(rx,ry,rz);cM.compose(tmpP.set(x,y,z),tmpQ.setFromEuler(eul),ONE).premultiply(bM);part(pt,mat,cM,br)}
const domeM=[];
""")
i=js.index(" // entités\n for(const e of G.ents){"); j=js.index(" // sélection\n let si=0;",i)
js=js[:i]+open('entloop.js').read()+js[j:]
rep("const r=e.b?Math.max(e.d.w,e.d.h)*.62:e.rad/T*1.35+.08;","const r=e.b?Math.max(e.d.w,e.d.h)*.66:e.rad/T*1.5+.1;")
rep("ghost.scale.set(d.w,.5","ghost.scale.set(d.w,.35")
# pic : boîte simple par bâtiment
i=js.index(" syncCam();ndc.set(sx/W*2-1,-(sy/H)*2+1);ray.setFromCamera(ndc,cam3);const objs"); j=js.index(" return null;",i)
js=js[:i]+""" syncCam();ndc.set(sx/W*2-1,-(sy/H)*2+1);ray.setFromCamera(ndc,cam3);const bx=new THREE.Box3(),hp=new THREE.Vector3();
 for(const e of G.ents){if(!e.b||e.dead||(e.team===1&&!G.exp[tIdx(e)]))continue;bx.min.set(e.tx+.05,0,e.ty+.05);bx.max.set(e.tx+e.d.w-.05,Math.min(getModel(e.k,e.team).h,1.6),e.ty+e.d.h-.05);if(ray.ray.intersectBox(bx,hp)){const d=hp.distanceTo(ray.ray.origin);if(d<bd){bd=d;best=e}}}
 if(best)return best;
"""+js[j:]
rep(" syncCam();\n // brouillard"," if(shake>0){shake=Math.max(0,shake-dt*1.6);camKey=''}syncCam();if(shake>0){cam3.position.x+=(Math.random()-.5)*shake*.7;cam3.position.y+=(Math.random()-.5)*shake*.7;cam3.updateMatrixWorld()}\n // brouillard") if " syncCam();\n // brouillard" in js else rep("frameN++;syncCam();","frameN++;if(shake>0){shake=Math.max(0,shake-dt*1.6);camKey=''}syncCam();if(shake>0){cam3.position.x+=(Math.random()-.5)*shake*.7;cam3.position.y+=(Math.random()-.5)*shake*.7;cam3.updateMatrixWorld()}")
rep("function boom(x,y,s,c,a=4){","function boom(x,y,s,c,a=4){\n if(a<20&&s>=.9&&R3&&!G.occ[clamp(Math.floor(y/T),0,MH-1)*MW+clamp(Math.floor(x/T),0,MW-1)])addScorch(x,y,s*1.1);")
# vignette plus légère
rep("rgba(0,4,10,.45)","rgba(0,0,0,.28)")

rep("for(let i=0;i<NN;i++){const tg=G.vis[i]?1:G.exp[i]?.34:0;let c=fogCur[i];c+=(tg-c)*Math.min(1,dt*5);fogCur[i]=c;fogData[i*4]=c*255}fogTex.needsUpdate=true;",
"if(frameN%2===0||frameN<4){const kf=Math.min(1,dt*10);for(let i=0;i<NN;i++)fogRaw[i]=G.vis[i]?1:G.exp[i]?.36:0;for(let y=0,i=0;y<MH;y++)for(let x=0;x<MW;x++,i++){let tg;if(x&&y&&x<MW-1&&y<MH-1)tg=(fogRaw[i]*4+(fogRaw[i-1]+fogRaw[i+1]+fogRaw[i-MW]+fogRaw[i+MW])*2+fogRaw[i-MW-1]+fogRaw[i-MW+1]+fogRaw[i+MW-1]+fogRaw[i+MW+1])/16;else tg=fogRaw[i];let c=fogCur[i];c+=(tg-c)*kf;fogCur[i]=c;fogData[i*4]=c*255}fogTex.needsUpdate=true}")
rep("const fogData=","const fogRaw=new Float32Array(NN);const fogData=")

exec(open('defs3d.py').read())
cut("/* ---------- modèles ---------- */","function rngS(",open('gfx.js').read())
cut("function soldier(","function buildModel(",open('units3d.js').read())
i=js.index("function detTex(){"); 
if i<js.index("function fogify("): j=js.index("function fogify(",i); js=js[:i]+js[j:]
i=js.index("  if(det){sh.uniforms.uDet"); j=js.index("  sh.vertexShader=vs;sh.fragmentShader=fs}",i)
js=js[:i]+"  if(det){sh.vertexShader=vs;sh.fragmentShader=fs;hullPatch(sh,det);return}\n"+js[j:]
js=js.replace("{s:2.2,ao:.35}","{s:.95,b:.014,cam:0}").replace("{s:7,ao:.1}","{s:2.7,b:.006,cam:1}").replace("metalness:.3,roughness:.52,envMapIntensity:1.1","metalness:.3,roughness:.52,envMapIntensity:1.5")
rep(" switch(k){\n /* ---- bâtiments ---- */"," {const u=UD[k]&&unitModel(k,t);if(u){body=u.b.done(u.gr);tur=u.tur;turPos=u.turPos;rot=u.rot;legs=u.legs;const bb=new THREE.Box3();for(const g of [body.hull,tur&&tur.hull])if(g){g.computeBoundingBox();bb.union(g.boundingBox)}if(legs)bb.expandByPoint(new THREE.Vector3(0,.47,0));return{body,tur,turPos,spin,spinPos,rot,legs,h:bb.max.y+(tur?turPos[1]:0)}}b=MB(t);extraB(k,b,t)}\n switch(k){\n /* ---- bâtiments ---- */")
rep(" body=b.done();\n const bb"," body=b.done(.4);\n const bb")
rep("scene.fog.color.set(th.fog);","scene.fog.color.set(th.fog);uDust.value.set(th.base);")
js=js.replace("P.md).box","PNT2[t]).box") if False else js

