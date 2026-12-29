# cartes 128x128, phase de construction
rep("MW=72,MH=72","MW=256,MH=256")
# distance aux tracés, calculée une fois
rep("function genMap(P){","""function dField(L){const N=2*MW+1,F=new Float32Array(N*N).fill(10);for(const l of L)for(const p of l)for(let j=Math.max(0,Math.ceil(p[1]*2-20));j<=Math.min(N-1,p[1]*2+20);j++)for(let i=Math.max(0,Math.ceil(p[0]*2-20));i<=Math.min(N-1,p[0]*2+20);i++){const d=Math.hypot(i/2-p[0],j/2-p[1]),k=j*N+i;if(d<F[k])F[k]=d}return F}
function dAt(F,x,y){const N=2*MW+1;x=clamp(x*2,0,N-1.001);y=clamp(y*2,0,N-1.001);const a=x|0,b=y|0,u=x-a,v=y-b,i=b*N+a;return(F[i]*(1-u)+F[i+1]*u)*(1-v)+(F[i+N]*(1-u)+F[i+N+1]*u)*v}
function genMap(P){""")
rep("const P=[[9,62],[62,9]];","const P=[[22,233],[233,22]];")
rep("const r1=[P[0],[19,q(50,55)],[q(25,30),q(40,45)],[35.5,35.5]],r2=[P[0],[24,q(62,65)],[42,q(57,62)],[q(56,60),q(43,47)],[q(61,65),27],P[1]];",
 "const C=(MW-1)/2,r1=[P[0],[60,q(188,200)],[q(74,92),q(146,164)],[q(98,112),q(132,150)],[C,C]],r2=[P[0],[78,q(220,234)],[124,q(210,228)],[q(158,176),q(186,206)],[q(196,212),q(150,168)],[q(216,234),92],P[1]],r3=[r2[2],[q(108,132),q(176,192)],r1[3]],r4=[r1[2],[q(88,98),q(118,128)],[q(116,128),q(84,94)],sy(...r2[2])];")
rep("r1.slice(0,3)","r1.slice(0,4)")
rep("spline(r2.map(p=>sy(...p)))];","spline(r2.map(p=>sy(...p))),...[r3,r4].flatMap(r=>[spline(r),spline(r.map(p=>sy(...p)))])];")
rep("const rd=(x,y)=>{let m=99;for(const r of G.roads)for(let i=0;i<r.length;i++){const d=Math.hypot(r[i][0]-x,r[i][1]-y);if(d<m)m=d}return m};","const rdF=G.rdF=dField(G.roads),rd=(x,y)=>dAt(rdF,x,y);")
rep("const half=[[21,58.5],[14.5,49.5],[22,30],[24,50],[47,q(62,65)]],fields=(th.liq?[]:[[35.5,35.5]])",
 "const half=[[37.5,228.5],[27.5,217.5],[22,q(180,190)],[q(60,72),q(240,246)],[48,q(164,174)],[q(74,82),q(106,114)],[30,q(120,135)],[84,180],[q(110,120),q(238,245)],[q(112,122),q(196,204)],[q(150,165),q(225,240)],[q(100,108),q(158,166)],[q(18,26),q(60,75)],[q(45,55),q(84,94)],[q(136,146),q(166,176)],[q(194,206),q(212,226)]],fields=(th.liq?[]:[[C,C]])")
rep("const w1=q(-1,2.5),w2=q(-.5,3.5),w3=q(-1,3),h=[[-6,-5],[5+w1,5-w1],[15-w3*.6,15+w3*.6],[25+w2,25-w2]];G.riv=spline(h.concat([[35.5,35.5]]",
 "const w1=q(-2,7),w2=q(-2,8),w3=q(-2,8),h=[[-6,-5],[16+w1,16-w1],[42-w3,42+w3],[72+w2,72-w2],[99-w1*.8,99+w1*.8]];G.riv=spline(h.concat([[C,C]]")
rep("const vd=(x,y)=>{let m=99;if(G.riv)for(const p of G.riv)m=Math.min(m,Math.hypot(p[0]-x,p[1]-y));return m};","const vdF=G.riv?dField([G.riv]):null,vd=(x,y)=>vdF?dAt(vdF,x,y):99;")
rep("const dens=th.dens||mapId===1?26:mapId===2?13:16;","const dens=th.dens||mapId===1?330:mapId===2?160:210;")
rep("<12+r)||fields.some","<18+r)||fields.some")
rep("G.ruins.length<(mapId===2?14:8)","G.ruins.length<(mapId===2?120:70)");rep("k<80&&G.ruins","k<1200&&G.ruins")
rep("r=q(1.6,th.big||(mapId===1?4.4:3.8))","r=q(1.8,th.big?6.2:mapId===1?5.8:5)")
rep("Math.hypot(p[0]-x,p[1]-y)<13)||rd(x+1","Math.hypot(p[0]-x,p[1]-y)<19)||rd(x+1")
rep("Math.round(450+600*(1-d/r)+rnd()*150)","Math.round(700+900*(1-d/r)+rnd()*200)")
# chemins plus longs
rep("it++<3500","it++<45000")
rep("fS[n]=gg+oct(nx,ny,gx,gy)","fS[n]=gg+oct(nx,ny,gx,gy)*1.15")
# base : plus d'espace pour bâtir
rep("tx<b.tx+b.d.w+5&&tx+d.w>b.tx-5&&ty<b.ty+b.d.h+5&&ty+d.h>b.ty-5","tx<b.tx+b.d.w+7&&tx+d.w>b.tx-7&&ty<b.ty+b.d.h+7&&ty+d.h>b.ty-7")
rep("[h.x-5*T,h.y+5*T]","[h.x-9*T,h.y+9*T]")
rep("for(let y=cy-15;y<=cy+15;y++)for(let x=cx-15;x<=cx+15;x++){","const cr=k==='ref'?G.cl.filter(i=>G.cry[i]>0&&Math.hypot(i%MW-cx,(i/MW|0)-cy)<34):[];for(let y=cy-17;y<=cy+17;y++)for(let x=cx-17;x<=cx+17;x++){")
rep("for(let i=0;i<NN;i+=1)if(G.cry[i]>0){const d","for(const i of cr){const d")
rep("Math.hypot(x-(cx-7),y-(cy+7))","Math.hypot(x-(cx-9),y-(cy+9))")
# relief
rep("const HN=145;","const HN=2*MW+1;")
rep("sm(8.2,12.5,Math.hypot","sm(15,21,Math.hypot")
i=js.index("let rd=9;for(const p of G.roads)");j=js.index("const q=.25",i);js=js[:i]+"const rd=dAt(G.rdF,x-.5,z-.5);"+js[j:]
ra("/145.",f"/{2*256+1}.");ra("vFogW/72.","vFogW/256.");ra("position.xz/72.","position.xz/256.");ra("gp/72.","gp/256.");ra("vFogW.x>72.||vFogW.y>72.","vFogW.x>256.||vFogW.y>256.")
rep("const gg=new THREE.PlaneGeometry(MW,MH,144,144)","const gg=new THREE.PlaneGeometry(MW,MH,MW*2,MH*2)")
rep("gg.computeBoundingSphere()}const gm=new THREE.Mesh(gg,gmat);gm.layers.set(1);gm.receiveShadow=true;world.add(gm);","""}
 {const Z=16,S=32,N=MW*2+1,ix=gg.index.array,q=MW*2;for(let b=0;b<MW/Z;b++)for(let a=0;a<MW/Z;a++){const l=new Uint32Array(S*S*6);for(let j=0;j<S;j++){const o=((b*S+j)*q+a*S)*6;l.set(ix.subarray(o,o+S*6),j*S*6)}
  const g=new THREE.BufferGeometry();for(const n of ['position','normal','uv'])g.setAttribute(n,gg.attributes[n]);g.setIndex(new THREE.BufferAttribute(l,1));g.boundingSphere=new THREE.Sphere(new THREE.Vector3((a+.5)*Z,.6,(b+.5)*Z),12);const gm=new THREE.Mesh(g,gmat);gm.layers.set(1);gm.receiveShadow=true;world.add(gm)}}""")
# peinture du sol
rep("const S=28,N=MW*S","const S=QUAL>1?12:8,KS=QUAL>1?8:6,U=S/25,KN=MW*KS,N=MW*S")
i=js.index("function paintGround(");j=js.index("\nfunction buildRiver",i);b=js[i:j]
b=b.replace("1008","KN").replace("k.scale(14,14)","k.scale(KS,KS)").replace("q.scale(14,14)","q.scale(KS,KS)").replace("i<420","i<4600").replace("40+r()*260","(40+r()*260)*U").replace("g.lineWidth=1+r()*3","g.lineWidth=(1+r()*3)*U").replace("(14+r()*20)","(14+r()*20)*U").replace("g.lineWidth=1.1;","g.lineWidth=.6;").replace("i<90;i++){const x=r()*72,y=r()*72","i<1080;i++){const x=r()*MW,y=r()*MH").replace("i<70;i++){let x=r()*N","i<800;i++){let x=r()*N").replace("i<34;i++","i<400;i++").replace("R=7.6,oc","R=10.4,oc").replace("a=-4;a<4","a=-6;a<6").replace("e=-4;e<4","e=-6;e<6").replace("i<46;i++","i<80;i++").replace("s*5.6-.25","s*7.4-.25").replace("*6.6","*9.4")
def cut(a,z,n):
    global b
    p=b.index(a);q=b.index(z,p)+len(z);b=b[:p]+n+b[q:]
cut(" g.save();g.globalAlpha=.5;road(","g.restore();","")
cut(" g.setLineDash([S*.9","g.setLineDash([]);","")
cut("for(const h of G.ents.filter(e=>e.k==='hq')){const cx","{const cx","const PS=1024/21.6,pc=mkc(1024);pc.width=2048;const px=pc.getContext('2d');padC.value.set(0,0,0,0);for(const h of G.ents.filter(e=>e.k==='hq')){const S=PS,g=px,hi=h.team?1:0;px.restore();px.setTransform(1,0,0,1,0,0);px.save();px.beginPath();px.rect(hi*1024+2,2,1020,1020);px.clip();px.setTransform(1,0,0,1,hi*1024-(h.x/T-10.8)*PS,-(h.y/T-10.8)*PS);if(hi){padC.value.z=h.x/T;padC.value.w=h.y/T}else{padC.value.x=h.x/T;padC.value.y=h.y/T}const cx")
b=b.replace("g.fillRect(X,Y,q,1.6);g.fillRect(X,Y,1.6,q)","g.fillRect(X,Y,q,2.6);g.fillRect(X,Y,2.6,q)").replace(" return[tx(b,true,true)"," if(padT.value)padT.value.dispose();padT.value=tx(pc,true,true);\n return[tx(b,true,true)")
b="const padT={value:null,isU:1},padC={value:new THREE.Vector4(),isU:1};\n"+b
js=js[:i]+b+js[j:]
rep("uT:liqT,uHt},null,f=>`uniform sampler2D uHt;","uT:liqT,uHt,uPad:padT,uPc:padC},null,f=>`uniform sampler2D uHt,uPad;uniform vec4 uPc;")
rep("vec3 cb=diffuseColor.rgb;vec3 c1=","{vec2 d0=gp-uPc.xy,d1=gp-uPc.zw;float s=step(dot(d1,d1),dot(d0,d0));vec2 pd=mix(d0,d1,s)/21.6+.5,pq=clamp(pd,.004,.996);vec4 pt=texture2D(uPad,vec2((pq.x+s)*.5,1.-pq.y));if(pd==pq)diffuseColor.rgb=mix(diffuseColor.rgb,pt.rgb,pt.a);}\nvec3 cb=diffuseColor.rgb;vec3 c1=")
# marquage des routes : bandes nettes posées sur le bitume
rep("function groundMat(","""function buildLines(th){const p=[],ix=[],r=rngS(seed%977+3),F=G.roads.map(o=>dField([o])),hq=G.ents.filter(e=>e.k==='hq');
 G.roads.forEach((R,ri)=>{const N=R.map((v,i)=>{const a=R[Math.max(0,i-1)],b=R[Math.min(R.length-1,i+1)],dx=b[0]-a[0],dy=b[1]-a[1],l=Math.hypot(dx,dy)||1;return[-dy/l,dx/l]});
  for(let i=0;i<R.length-1;i++)for(const [o,w] of [[-1.1,.05],[1.1,.05],[0,.06]]){if(!o&&i%4>1||r()<(o?.05:.12))continue;const q=[i,i+1].map(j=>[R[j][0]+N[j][0]*o,R[j][1]+N[j][1]*o]);
   if(q.some(v=>F.some((f,k)=>k!==ri&&dAt(f,v[0],v[1])<1.2)||hq.some(h=>Math.hypot(h.x/T-v[0],h.y/T-v[1])<11)))continue;const b=p.length/3;for(let j=0;j<2;j++)for(const s of [-1,1])p.push(q[j][0]+.5+N[i+j][0]*w*s,.012,q[j][1]+.5+N[i+j][1]*w*s);ix.push(b,b+1,b+2,b+1,b+3,b+2)}});
 const g=new THREE.BufferGeometry();g.setAttribute('position',new THREE.Float32BufferAttribute(p,3));g.setAttribute('normal',new THREE.Float32BufferAttribute(p.map((_,i)=>i%3===1?1:0),3));g.setIndex(ix);
 const m=reliefMat(fogify(new THREE.MeshStandardMaterial({color:th.line,roughness:.9,transparent:true,opacity:.72,depthWrite:false,side:THREE.DoubleSide})));m.userData={own:1};const me=new THREE.Mesh(g,m);me.receiveShadow=true;me.renderOrder=1;me.layers.set(1);world.add(me)}
function groundMat(""")
rep("buildCliffs(th);buildRiver(th);","buildCliffs(th);buildLines(th);buildRiver(th);")
# décor
rep("rd=(x,z)=>{let m=99;for(const p of G.roads)for(let i=0;i<p.length;i+=2)m=Math.min(m,Math.hypot(p[i][0]+.5-x,p[i][1]+.5-z));return m}","rd=(x,z)=>dAt(G.rdF,x-.5,z-.5)")
rep(">8.4);",">11.2);")
rep("const scat=(n,cond,s0,s1)=>{const l=[];","const scat=(n,cond,s0,s1)=>{n=Math.round(n*11.6);const l=[];")
rep("wr.slice(0,4)","wr.slice(0,46)");rep("wr.slice(4,8)","wr.slice(46,92)");rep("wr.slice(8)","wr.slice(92)")
rep(">13),edge",">18),edge")
# temps de construction
rep("w1:[720,540,330]","w1:[1500,1200,900]")
rep(",wait:0,",",wait:20,")
rep("[[0,'Selon le niveau'],[10,'10 min'],[20,'20 min'],[-1,'Jamais']]","[[10,'10 min'],[20,'20 min'],[30,'30 min'],[-1,'Jamais']]")
rep("if(OPT.wait&&!NET.on)G.ai.next=OPT.wait<0?1e9:OPT.wait*60;","if(!OPT.wait)OPT.wait=20;if(!NET.pvp&&!NET.cl){G.ai.next=OPT.wait<0?1e9:OPT.wait*60;if(OPT.wait>0)setTimeout(()=>say(OPT.wait+' min pour bâtir ta forteresse'),900)}")
rep("`${A.wave?'Prochaine attaque':'Attaque'} dans ","`${A.wave?'Prochaine attaque':'Construction'} ${A.wave?'dans ':''}")
rep("e.className=l<60&&A.next<1e8?'hot':''}","e.className=l<60&&A.next<1e8?'hot':'';if(!A.wave&&!NET.pvp&&A.next<1e8){const s=l<=0?0:l<60?1:l<300?2:3;if(A.wn!==undefined&&s<A.wn&&s){say(s===1?'Attaque dans 1 minute, à tes postes':'Attaque dans 5 minutes');sfx('ready')}A.wn=s}}")
rep("$('bGo').onclick=","""$('atk').onclick=()=>{const A=G&&G.ai;if(!A||demo||NET.cl||NET.pvp||A.next-G.t<5)return;const t=performance.now();if(A.next<1e8||OPT.wait<0){if(t-(A.tp||-1e9)<3500){A.next=G.t;A.tp=0;say('Attaque appelée');sfx('ready')}else{A.tp=t;say('Touche encore pour appeler l’attaque maintenant');sfx('ui')}}};
const waitUI=()=>{for(const x of $('waits').children)x.classList.toggle('on',+x.dataset.w===(OPT.wait||20))};
$('waits').addEventListener('click',ev=>{const b=ev.target.closest('button');if(!b)return;OPT.wait=+b.dataset.w;applyOpt();waitUI();sfx('ui')});waitUI();
$('bGo').onclick=""")
rep("function toMenu(){","function toMenu(){waitUI();")
rep("NV=1,","NV=3,")
rep("setTimeout(()=>{demoScene();$('fade')","setTimeout(()=>{if(demo&&!document.body.classList.contains('play'))demoScene();$('fade')")
rep("if(d<8||d>26||d>bs)continue","if(d<18||d>40||d>bs)continue")
# décor et cristaux : un seul lot par modèle, réduit à ce que voit la caméra
fn("propInst","""function propInst(geo,mat,list,sh=true){if(!list.length||!geo)return;if(geo.userData.pl)mat=plantMat;const n=list.length,im=new THREE.InstancedMesh(geo,mat,n);im.castShadow=sh&&!geo.userData.ns;im.receiveShadow=sh;const c=new THREE.Color();
 list.forEach((o,i)=>{im.setMatrixAt(i,tmpM.compose(tmpP.set(o[0],(o[4]||0)+gh(o[0],o[1])-(geo.userData.pl?.01:.03)*o[2],o[1]),tmpQ.setFromAxisAngle(tmpV.set(0,1,0),o[3]),tmpS.setScalar(o[2])));const k=.8+Math.random()*.36;im.setColorAt(i,c.setRGB(k*(1+(Math.random()-.5)*.14),k,k*(1+(Math.random()-.5)*.12)))});
 im.frustumCulled=false;if(geo.userData.ns)im.layers.set(1);world.add(im);props.push({im,list,M:im.instanceMatrix.array.slice(),C:im.instanceColor.array.slice(),sh:im.castShadow,tiny:geo.userData.ns});lodK='';VW=null}
let VW=null;
const inVw=(x,z)=>{for(const e of VW.e)if((x-e[0])*e[2]+(z-e[1])*e[3]>e[4])return false;return true};
function viewUpd(){
 const q=[[0,0],[W,0],[W,H],[0,H]].map(p=>s2w(p[0],p[1]).map(v=>v/T));if(VW&&q.every((p,i)=>Math.hypot(p[0]-VW.q[i][0],p[1]-VW.q[i][1])<1.3))return;
 let A=0;q.forEach((p,i)=>{const b=q[(i+1)%4];A+=p[0]*b[1]-b[0]*p[1]});const s=A>0?1:-1,sl=Math.hypot(SD.x,SD.z);
 VW={q,e:q.map((p,i)=>{const b=q[(i+1)%4],dx=b[0]-p[0],dz=b[1]-p[1],l=Math.hypot(dx,dz)||1,nx=s*dz/l,nz=-s*dx/l;return[p[0],p[1],nx,nz,3.2+Math.max(0,(nx*SD.x+nz*SD.z)/sl)*4.5]})};
 for(const p of props){const a=p.im.instanceMatrix,c=p.im.instanceColor;let n=0;for(let i=0;i<p.list.length;i++){const o=p.list[i];if(o.h||!inVw(o[0],o[1]))continue;const f=i*16;for(let j=0;j<16;j++)a.array[n*16+j]=p.M[f+j];c.array[n*3]=p.C[i*3];c.array[n*3+1]=p.C[i*3+1];c.array[n*3+2]=p.C[i*3+2];n++}
  p.im.count=n;if(n){a.clearUpdateRanges();a.addUpdateRange(0,n*16);a.needsUpdate=true;c.clearUpdateRanges();c.addUpdateRange(0,n*3);c.needsUpdate=true}}
 updCrystals()}""")
rep("ch=0;p.list.forEach((o,i)=>{","ch=0;p.list.forEach(o=>{");rep("{p.im.setMatrixAt(i,tmpM.makeScale(0,0,0));ch=1}});if(ch)p.im.instanceMatrix.needsUpdate=true}}","{o.h=1;ch=1}});if(ch)VW=null}}")
rep("p.im.visible=!(p.tiny&&(far||!QUAL))","p.im.visible=p.im.count>0&&!(p.tiny&&(far||!QUAL))")
rep("k=far+','+QUAL;","k=far+','+QUAL+(VW?VW.q[0][0]+VW.q[2][1]:'');")
rep("propLod();if(shake>0){shake","viewUpd();propLod();if(shake>0){shake")
rep("cryMesh.setColorAt(cryInst.length-1,c.set(","cryInst[cryInst.length-1].c=new THREE.Color(");rep("[Math.floor(Math.random()*3)]))}}","[Math.floor(Math.random()*3)])}}")
i=js.index("function updCrystals(){");j=js.index("\n}",i)+2
js=js[:i]+"""function updCrystals(){
 if(!cryMesh||!VW)return;let n=0;
 for(const o of cryInst){const v=G.cry[o.t];if(v<=0||o.s.x<.0009||!inVw(o.p.x,o.p.z))continue;const k=clamp(.45+v/900,.45,1.25);tmpS.copy(o.s).multiplyScalar(k);tmpP.copy(o.p);tmpP.y=tmpP.y*k+o.g;cryMesh.setMatrixAt(n,tmpM.compose(tmpP,o.q,tmpS));cryMesh.setColorAt(n++,o.c)}
 cryMesh.count=n;cryMesh.visible=n>0;if(cryMesh.instanceColor)cryMesh.instanceColor.needsUpdate=true;cryMesh.instanceMatrix.needsUpdate=true;n=0;
 for(const t of cryTiles){const v=G.cry[t],x=t%MW+.5,z=(t/MW|0)+.5;if(v<=0||!inVw(x,z))continue;const k=clamp(.4+v/1000,.4,1.2);cryGlow.setMatrixAt(n++,tmpM.compose(tmpP.set(x,.02,z),tmpQ.identity(),tmpS.set(k,1,k)))}
 cryGlow.count=n;cryGlow.visible=n>0;cryGlow.instanceMatrix.needsUpdate=true;
}"""+js[j:]
rep("cryMesh=new THREE.InstancedMesh(sg,cm,cryTiles.length*4);","cryMesh=new THREE.InstancedMesh(sg,cm,Math.max(1,cryTiles.length*4));cryMesh.setColorAt(0,c);")

# grandes cartes : longs trajets partagés, brouillard et cristaux calculés au plus juste
rep("function astar(sx,sy,gx,gy){","""const PTH=[];
function astar(sx,sy,gx,gy){if(Math.hypot(sx-gx,sy-gy)<60)return astar0(sx,sy,gx,gy);const t2=v=>[v[0]/T|0,v[1]/T|0];
 for(const c of PTH)if(c.g===G&&G.t-c.t<5&&Math.hypot(c.sx-sx,c.sy-sy)<10&&Math.hypot(c.gx-gx,c.gy-gy)<11){const p=c.p,a=14,b=p.length-15,A=t2(p[a]),B=t2(p[b]),h=astar0(sx,sy,...A),z=astar0(...B,gx,gy),e=h[h.length-1];if(e&&e[0]===p[a][0]&&e[1]===p[a][1])return h.concat(p.slice(a+1,b+1),z)}
 const p=astar0(sx,sy,gx,gy);if(p.length>45){PTH.unshift({g:G,t:G.t,sx,sy,gx,gy,p:p.slice()});if(PTH.length>6)PTH.pop()}return p}
function astar0(sx,sy,gx,gy){""")
rep(" mmBase=document.createElement('canvas');"," G.cl=[];for(let i=0;i<NN;i++)if(G.cry0[i]>0)G.cl.push(i);\n mmBase=document.createElement('canvas');")
rep("for(let i=0;i<NN;i++){if(G.cry[i]<=0)continue;const x=i%MW,y=i/MW|0;let d=","const hv=G.ents.filter(h=>h!==u&&h.k==='harv'&&!h.dead&&h.o.ct);for(const i of G.cl){if(G.cry[i]<=0)continue;const x=i%MW,y=i/MW|0;let d=")
rep("for(const h of G.ents)if(h!==u&&h.k==='harv'&&!h.dead&&h.o.ct&&h.o.ct[0]===x","for(const h of hv)if(h.o.ct[0]===x")
rep("mctx.fillStyle='#a76bff';for(let i=0;i<NN;i++)","mctx.fillStyle='#a76bff';for(const i of G.cl)")
i=js.index("const kf=Math.min(1,dt*10);for(let i=0;i<NN;i++)fogRaw");j=js.index("fogTex.needsUpdate=true",i)
js=js[:i]+"""const kf=Math.min(1,dt*10),all=frameN<4||frameN%40===0||!VW,xs=VW?VW.q.map(p=>p[0]):[0],ys=VW?VW.q.map(p=>p[1]):[0],vx0=clamp(Math.floor(Math.min(...xs))-3,0,MW-1),vx1=clamp(Math.ceil(Math.max(...xs))+3,0,MW-1),vy0=clamp(Math.floor(Math.min(...ys))-3,0,MH-1),vy1=clamp(Math.ceil(Math.max(...ys))+3,0,MH-1),x0=all?0:vx0,x1=all?MW-1:vx1,y0=all?0:vy0,y1=all?MH-1:vy1;
  for(let y=Math.max(0,y0-1);y<=Math.min(MH-1,y1+1);y++)for(let x=Math.max(0,x0-1),i=y*MW+x;x<=Math.min(MW-1,x1+1);x++,i++)fogRaw[i]=G.vis[i]?1:G.exp[i]?.36:0;
  for(let y=y0;y<=y1;y++)for(let x=x0,i=y*MW+x;x<=x1;x++,i++){let tg;if(x&&y&&x<MW-1&&y<MH-1)tg=(fogRaw[i]*4+(fogRaw[i-1]+fogRaw[i+1]+fogRaw[i-MW]+fogRaw[i+MW])*2+fogRaw[i-MW-1]+fogRaw[i-MW+1]+fogRaw[i+MW-1]+fogRaw[i+MW+1])/16;else tg=fogRaw[i];let c=fogCur[i];c+=(tg-c)*(x>=vx0&&x<=vx1&&y>=vy0&&y<=vy1?kf:1);fogCur[i]=c;fogData[i*4]=c*255}"""+js[j:]
rep("const q=[[0,0],[W,0],[W,H],[0,H]].map(p=>s2w(p[0],p[1]).map(v=>v/T));","const q=[[0,0],[W,0],[W,H],[0,H]].map(p=>s2w(p[0],p[1]).map(v=>v/T));")
rep("for(const p of props){const a=p.im","const bx0=Math.min(...q.map(p=>p[0]))-8,bx1=Math.max(...q.map(p=>p[0]))+8,by0=Math.min(...q.map(p=>p[1]))-8,by1=Math.max(...q.map(p=>p[1]))+8;for(const p of props){const a=p.im")
rep("if(o.h||!inVw(o[0],o[1]))continue;","if(o.h||o[0]<bx0||o[0]>bx1||o[1]<by0||o[1]>by1||!inVw(o[0],o[1]))continue;")
# peinture douce faite en petit puis agrandie, falaises allégées, écran de chargement
i=js.index("function paintGround(");p0=js.index(" for(let i=0;i<4600",i);p1=js.index(" // traces d'érosion",p0);sec=js[p0:p1].replace("blob(g,","blob(lg,").replace("blob(k,","blob(lk,")
js=js[:p0]+" const lo=mkc(MW*4),lg=lo.getContext('2d'),lm=mkc(MW*4),lk=lm.getContext('2d');lg.fillStyle=th.base;lg.fillRect(0,0,MW*4,MW*4);lg.scale(4/S,4/S);lk.fillStyle='#000';lk.fillRect(0,0,MW*4,MW*4);lk.scale(4,4);\n"+sec+" g.imageSmoothingQuality=k.imageSmoothingQuality='high';g.drawImage(lo,0,0,N,N);k.drawImage(lm,0,0,MW,MH);\n"+js[p1:]
rep("const M=11,Q=4,","const M=11,Q=3,")
rep("$('bGo').onclick=()=>{if(!ready3)return;initAudio();goFull();startGame()};","$('bGo').onclick=()=>{const b=$('bGo');if(!ready3||b.disabled)return;initAudio();goFull();b.disabled=true;b.textContent='Chargement…';setTimeout(()=>{try{startGame()}finally{b.disabled=false;b.textContent='Lancer la mission'}},60)};")
