# cartes 128x128, phase de construction
rep("MW=72,MH=72","MW=128,MH=128")
# distance aux tracés, calculée une fois
rep("function genMap(P){","""function dField(L){const N=2*MW+1,F=new Float32Array(N*N).fill(10);for(const l of L)for(const p of l)for(let j=Math.max(0,Math.ceil(p[1]*2-20));j<=Math.min(N-1,p[1]*2+20);j++)for(let i=Math.max(0,Math.ceil(p[0]*2-20));i<=Math.min(N-1,p[0]*2+20);i++){const d=Math.hypot(i/2-p[0],j/2-p[1]),k=j*N+i;if(d<F[k])F[k]=d}return F}
function dAt(F,x,y){const N=2*MW+1;x=clamp(x*2,0,N-1.001);y=clamp(y*2,0,N-1.001);const a=x|0,b=y|0,u=x-a,v=y-b,i=b*N+a;return(F[i]*(1-u)+F[i+1]*u)*(1-v)+(F[i+N]*(1-u)+F[i+N+1]*u)*v}
function genMap(P){""")
rep("const P=[[9,62],[62,9]];","const P=[[17,110],[110,17]];")
rep("const r1=[P[0],[19,q(50,55)],[q(25,30),q(40,45)],[35.5,35.5]],r2=[P[0],[24,q(62,65)],[42,q(57,62)],[q(56,60),q(43,47)],[q(61,65),27],P[1]];",
 "const C=(MW-1)/2,r1=[P[0],[31,q(92,99)],[q(36,46),q(72,82)],[q(50,56),q(66,74)],[C,C]],r2=[P[0],[40,q(110,117)],[62,q(104,115)],[q(80,88),q(92,102)],[q(98,106),q(74,84)],[q(108,117),46],P[1]];")
rep("r1.slice(0,3)","r1.slice(0,4)")
rep("const rd=(x,y)=>{let m=99;for(const r of G.roads)for(let i=0;i<r.length;i++){const d=Math.hypot(r[i][0]-x,r[i][1]-y);if(d<m)m=d}return m};","const rdF=G.rdF=dField(G.roads),rd=(x,y)=>dAt(rdF,x,y);")
rep("const half=[[21,58.5],[14.5,49.5],[22,30],[24,50],[47,q(62,65)]],fields=(th.liq?[]:[[35.5,35.5]])",
 "const half=[[32.5,105.5],[22.5,94.5],[18,q(66,72)],[q(37,41),q(53,57)],[42,90],[q(66,72),q(114,119)],[q(56,62),q(86,92)]],fields=(th.liq?[]:[[C,C]])")
rep("const w1=q(-1,2.5),w2=q(-.5,3.5),w3=q(-1,3),h=[[-6,-5],[5+w1,5-w1],[15-w3*.6,15+w3*.6],[25+w2,25-w2]];G.riv=spline(h.concat([[35.5,35.5]]",
 "const w1=q(-1,4),w2=q(-.5,5),w3=q(-1,5),h=[[-6,-5],[8+w1,8-w1],[22-w3*.6,22+w3*.6],[36+w1,36-w1],[49-w2*.6,49+w2*.6]];G.riv=spline(h.concat([[C,C]]")
rep("const vd=(x,y)=>{let m=99;if(G.riv)for(const p of G.riv)m=Math.min(m,Math.hypot(p[0]-x,p[1]-y));return m};","const vdF=G.riv?dField([G.riv]):null,vd=(x,y)=>vdF?dAt(vdF,x,y):99;")
rep("const dens=th.dens||mapId===1?26:mapId===2?13:16;","const dens=th.dens||mapId===1?84:mapId===2?42:54;")
rep("<12+r)||fields.some","<18+r)||fields.some")
rep("G.ruins.length<(mapId===2?14:8)","G.ruins.length<(mapId===2?34:20)");rep("k<80&&G.ruins","k<260&&G.ruins")
rep("Math.hypot(p[0]-x,p[1]-y)<13)||rd(x+1","Math.hypot(p[0]-x,p[1]-y)<19)||rd(x+1")
rep("Math.round(450+600*(1-d/r)+rnd()*150)","Math.round(700+900*(1-d/r)+rnd()*200)")
# chemins plus longs
rep("it++<3500","it++<11000")
rep("fS[n]=gg+oct(nx,ny,gx,gy)","fS[n]=gg+oct(nx,ny,gx,gy)*1.15")
# base : plus d'espace pour bâtir
rep("tx<b.tx+b.d.w+5&&tx+d.w>b.tx-5&&ty<b.ty+b.d.h+5&&ty+d.h>b.ty-5","tx<b.tx+b.d.w+7&&tx+d.w>b.tx-7&&ty<b.ty+b.d.h+7&&ty+d.h>b.ty-7")
rep("[h.x-5*T,h.y+5*T]","[h.x-9*T,h.y+9*T]")
rep("for(let y=cy-15;y<=cy+15;y++)for(let x=cx-15;x<=cx+15;x++){","const cr=k==='ref'?[...G.cry.keys()].filter(i=>G.cry[i]>0&&Math.hypot(i%MW-cx,(i/MW|0)-cy)<34):[];for(let y=cy-17;y<=cy+17;y++)for(let x=cx-17;x<=cx+17;x++){")
rep("for(let i=0;i<NN;i+=1)if(G.cry[i]>0){const d","for(const i of cr){const d")
rep("Math.hypot(x-(cx-7),y-(cy+7))","Math.hypot(x-(cx-9),y-(cy+9))")
# relief
rep("const HN=145;","const HN=2*MW+1;")
rep("sm(8.2,12.5,Math.hypot","sm(15,21,Math.hypot")
i=js.index("let rd=9;for(const p of G.roads)");j=js.index("const q=.25",i);js=js[:i]+"const rd=dAt(G.rdF,x-.5,z-.5);"+js[j:]
ra("/145.",f"/{2*128+1}.");ra("vFogW/72.","vFogW/128.");ra("position.xz/72.","position.xz/128.");ra("gp/72.","gp/128.");ra("vFogW.x>72.||vFogW.y>72.","vFogW.x>128.||vFogW.y>128.")
rep("const gg=new THREE.PlaneGeometry(MW,MH,144,144)","const gg=new THREE.PlaneGeometry(MW,MH,MW*2,MH*2)")
rep("gg.computeBoundingSphere()}const gm=new THREE.Mesh(gg,gmat);gm.layers.set(1);gm.receiveShadow=true;world.add(gm);","""}
 {const Z=16,S=32,N=MW*2+1,ix=gg.index.array,q=MW*2;for(let b=0;b<MW/Z;b++)for(let a=0;a<MW/Z;a++){const l=new Uint32Array(S*S*6);for(let j=0;j<S;j++){const o=((b*S+j)*q+a*S)*6;l.set(ix.subarray(o,o+S*6),j*S*6)}
  const g=new THREE.BufferGeometry();for(const n of ['position','normal','uv'])g.setAttribute(n,gg.attributes[n]);g.setIndex(new THREE.BufferAttribute(l,1));g.boundingSphere=new THREE.Sphere(new THREE.Vector3((a+.5)*Z,.6,(b+.5)*Z),12);const gm=new THREE.Mesh(g,gmat);gm.layers.set(1);gm.receiveShadow=true;world.add(gm)}}""")
# peinture du sol
rep("const S=28,N=MW*S","const S=QUAL>1?25:19,KS=QUAL>1?14:10,KN=MW*KS,N=MW*S")
i=js.index("function paintGround(");j=js.index("\nfunction buildRiver",i);b=js[i:j]
b=b.replace("1008","KN").replace("k.scale(14,14)","k.scale(KS,KS)").replace("q.scale(14,14)","q.scale(KS,KS)").replace("i<420","i<1150").replace("i<90;i++){const x=r()*72,y=r()*72","i<270;i++){const x=r()*MW,y=r()*MH").replace("i<70;i++){let x=r()*N","i<200;i++){let x=r()*N").replace("i<34;i++","i<100;i++").replace("R=7.6,oc","R=10.4,oc").replace("a=-4;a<4","a=-6;a<6").replace("e=-4;e<4","e=-6;e<6").replace("i<46;i++","i<80;i++").replace("s*5.6-.25","s*7.4-.25").replace("*6.6","*9.4")
js=js[:i]+b+js[j:]
# décor
rep("rd=(x,z)=>{let m=99;for(const p of G.roads)for(let i=0;i<p.length;i+=2)m=Math.min(m,Math.hypot(p[i][0]+.5-x,p[i][1]+.5-z));return m}","rd=(x,z)=>dAt(G.rdF,x-.5,z-.5)")
rep(">8.4);",">11.2);")
rep("const scat=(n,cond,s0,s1)=>{const l=[];","const scat=(n,cond,s0,s1)=>{n=Math.round(n*2.9);const l=[];")
rep("wr.slice(0,4)","wr.slice(0,12)");rep("wr.slice(4,8)","wr.slice(12,24)");rep("wr.slice(8)","wr.slice(24)")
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
rep("NV=1,","NV=2,")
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
