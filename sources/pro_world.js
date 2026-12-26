/* ---------- matières du terrain ---------- */
let terT=null,plantMat=null;
const uni=v=>({value:v,isU:1}),uTop=uni(new THREE.Color('#a9835a')),uSky=uni(new THREE.Color('#ffffff'));
/* R sable, G gravier (pierres séparées), B bitume et béton, A herbe */
function makeTer(){
 const N=512,D=new Uint8Array(N*N*4),r=rngS(77),a=noiseField(N,11,[4,8,16,32,64]),b=noiseField(N,29,[16,32,64]);
 const C=30,cs=N/C,px=new Float32Array(C*C),py=new Float32Array(C*C),pv=new Float32Array(C*C);for(let i=0;i<C*C;i++){px[i]=.12+r()*.76;py[i]=.12+r()*.76;pv[i]=r()}
 const cv=document.createElement('canvas');cv.width=cv.height=N;const x=cv.getContext('2d',{willReadFrequently:true});x.fillStyle='#4a4a4a';x.fillRect(0,0,N,N);x.lineCap='round';
 for(let i=0;i<11000;i++){const X=r()*N,Y=r()*N,A=-1.57+(r()-.5)*2.2,L=5+r()*13,v=40+(i/11000)*110+r()*90|0;x.strokeStyle=`rgb(${v},${v},${v})`;x.lineWidth=.8+r()*1.3;for(const ox of [0,-N,N])for(const oy of [0,-N,N]){if(X+ox<-20||X+ox>N+20||Y+oy<-20||Y+oy>N+20)continue;x.beginPath();x.moveTo(X+ox,Y+oy);x.lineTo(X+ox+Math.cos(A)*L,Y+oy+Math.sin(A)*L);x.stroke()}}
 const H=x.getImageData(0,0,N,N).data;
 for(let y=0;y<N;y++)for(let X=0;X<N;X++){const i=y*N+X,g=r();
  const rip=Math.sin((y/N*26+a[i]*4.2+Math.sin(X/N*6.2832)*.6)*6.2832)*.5+.5;
  const s=.3+(a[i]-.5)*.5+.12+rip*rip*.2+(g-.5)*.2+(g>.992?.35:g<.006?-.25:0);
  const u=X/cs+(b[i]-.5)*.5,v=y/cs+(b[i]-.5)*.5,cx=Math.floor(u),cy=Math.floor(v);let f1=9,f2=9,id=0;
  for(let q=-1;q<=1;q++)for(let p=-1;p<=1;p++){const ix=(cx+p+C)%C,iy=(cy+q+C)%C,k=iy*C+ix,d=Math.hypot(cx+p+px[k]-u,cy+q+py[k]-v);if(d<f1){f2=f1;f1=d;id=k}else if(d<f2)f2=d}
  const e=clamp((f2-f1)*3.2,0,1),st=e*e*(3-2*e),sm=pv[id]<.5?.12:1,gr=.2+(a[i]-.5)*.3+st*sm*(.24+pv[id]*.38)-(1-st)*sm*.14+(b[i]-.5)*.3+(g-.5)*.12;
  const cr=Math.abs(a[(i*3+91)%(N*N)]-.5),con=.46+(a[i]-.5)*.35+(g-.5)*.3+(g>.985?.22:0)-(Math.abs(a[i]-.52)<.004?.22:0);
  D[i*4]=clamp(s,0,1)*255;D[i*4+1]=clamp(gr,0,1)*255;D[i*4+2]=clamp(con,0,1)*255;D[i*4+3]=H[i*4]}
 const t=new THREE.DataTexture(D,N,N,THREE.RGBAFormat);t.wrapS=t.wrapT=THREE.RepeatWrapping;t.magFilter=THREE.LinearFilter;t.minFilter=THREE.LinearMipmapLinearFilter;t.generateMipmaps=true;t.anisotropy=Math.min(8,R3.capabilities.getMaxAnisotropy());t.needsUpdate=true;return t;
}
function wrapMat(m,key,un,vs,fs){fogify(m);const base=m.onBeforeCompile;m.customProgramCacheKey=()=>key;m.onBeforeCompile=sh=>{base(sh);for(const k in un)sh.uniforms[k]=un[k]&&un[k].isU?un[k]:{value:un[k]};if(vs)sh.vertexShader=vs(sh.vertexShader);sh.fragmentShader=fs(sh.fragmentShader)};return m}
liqT.isU=1;
function groundMat(th,map,mask,em){
 const m=new THREE.MeshStandardMaterial({map,roughness:1,metalness:0,envMapIntensity:.5,...(em?{emissiveMap:em,emissive:'#ffffff',emissiveIntensity:1.5}:{})}),pl=th.plant;
 return wrapMat(m,'gnd'+(em?1:0),{uTer:terT,uDetail:detailT,uMask:mask,uBs:new THREE.Color(th.base),uRk:new THREE.Color(th.rock[1]).lerp(new THREE.Color(th.rock[0]),.45),uGr:pl==='jungle'?1:0,uWet:pl==='neon'?1:pl==='jungle'?.35:0,uCl:th.night?0:1,uT:liqT},null,f=>`uniform sampler2D uTer,uDetail,uMask;uniform vec3 uBs,uRk;uniform float uGr,uWet,uCl,uT;float g_wg,g_wc,g_wet;
float gH(vec2 p){vec4 a=texture2D(uTer,p*.27);return mix(mix(mix(a.r,a.a,uGr),a.g*1.5,g_wg),a.b*.55,g_wc);}
`+f.replace('#include <map_fragment>',`#include <map_fragment>
vec2 gp=vFogW;vec4 ta=texture2D(uTer,gp*.27),tb=texture2D(uTer,gp.yx*.083+.31);vec3 nl=texture2D(uDetail,gp*.021+.17).rgb;vec4 mk=texture2D(uMask,gp/72.);
float hs=mix(ta.r*.7+tb.r*.3,ta.a*.78+tb.a*.22,uGr),hg=ta.g*.8+tb.g*.2,hc=ta.b*.75+tb.b*.25;
g_wg=smoothstep(.4,.56,mk.g*.92+(hg-.4)*.75-(hs-.45)*.4+(nl.g-.5)*.9-.06);
g_wc=smoothstep(.36,.6,mk.r+(hc-.5)*.3-(hs-.45)*.35);g_wg*=1.-g_wc;
vec3 cb=diffuseColor.rgb;vec3 c1=cb*mix(.5,1.5,hs);c1=mix(c1,c1*vec3(1.12,1.06,.72),uGr*smoothstep(.45,.62,nl.r)*.7);
vec3 c2=mix(cb,uRk,.5)*mix(.42,1.62,hg);
float du=smoothstep(.62,.86,nl.r*.7+tb.r*.35+(1.-mk.r)*.6)*.5;vec3 c3=mix(cb*mix(.66,1.3,hc),uBs*mix(.6,1.3,hs),du);
vec3 gc=mix(mix(c1,c2,g_wg),c3,g_wc)*mix(.78,1.22,nl.r*.6+nl.g*.4);
float pu=texture2D(uDetail,gp*.055+.6).r*.7+nl.g*.3;g_wet=uWet*smoothstep(.53,.63,pu)*smoothstep(.6,.95,mk.r);gc*=mix(1.,.42,g_wet);
if(uCl>0.){float cl=texture2D(uDetail,gp*.0085+uT*vec2(.0042,.0018)).r;gc*=mix(.74,1.,smoothstep(.4,.62,cl));}
diffuseColor.rgb=gc;`)
  .replace('#include <roughnessmap_fragment>','float roughnessFactor=mix(mix(mix(.96,.84,g_wg),.78,g_wc),.05,g_wet);')
  .replace('#include <normal_fragment_maps>','{float e=.02,h0=gH(vFogW),hx=gH(vFogW+vec2(e,0.))-h0,hz=gH(vFogW+vec2(0.,e))-h0,k=mix(2.3,.06,g_wet);normal=normalize((viewMatrix*vec4(normalize(vec3(-hx*k,1.,-hz*k)),0.)).xyz);}'));
}
/* roche : strates, fissures et dépôts sur les replats */
function makeRock(){
 const vv=v=>'varying vec3 vOP;varying vec3 vON;\n'+v.replace('#include <begin_vertex>','#include <begin_vertex>\nvOP=position;vON=normal;');
 const fs=f=>'uniform sampler2D uDetail,uTer;uniform vec3 uTop;varying vec3 vOP;varying vec3 vON;float rkH;\n'+f.replace('#include <map_fragment>',`#include <map_fragment>
vec3 bw=pow(abs(vON),vec3(4.));bw/=(bw.x+bw.y+bw.z+1e-4);
#define TRI(t,s,c) (texture2D(t,vOP.zy*s).c*bw.x+texture2D(t,vOP.xz*s).c*bw.y+texture2D(t,vOP.xy*s).c*bw.z)
float r1=TRI(uDetail,.33,g),r2=TRI(uTer,.21,g),r3=TRI(uTer,.62,r);
float wob=texture2D(uDetail,vOP.xz*.05).r,stt=texture2D(uDetail,vec2(wob*.25+(vOP.x+vOP.z)*.012,vOP.y*.62)).g,side=1.-smoothstep(.55,.85,vON.y);
rkH=r1*.5+r2*.42+r3*.16+stt*.5*side;
vec3 rc=diffuseColor.rgb*mix(.3,1.62,r1*.45+r2*.35+r3*.2);rc*=mix(1.,mix(.62,1.32,smoothstep(.36,.6,stt)),side);
float cv=smoothstep(.62,.8,vON.y+(r1-.5)*.55+(r2-.4)*.25);float tn=texture2D(uDetail,vOP.xz*.045+.3).g;rc=mix(rc,mix(uTop,diffuseColor.rgb,smoothstep(.42,.62,tn)*.75)*mix(.6,1.4,r3)*mix(.85,1.15,r1),cv*.85);rkH=mix(rkH,r3*.4,cv);diffuseColor.rgb=rc;`)
 .replace('#include <normal_fragment_maps>','{vec3 sp=-vViewPosition,sx=dFdx(sp),sy=dFdy(sp),q1=cross(sy,normal),q2=cross(normal,sx);float dd=dot(sx,q1),hh=rkH*.13;vec3 gd=sign(dd)*(dFdx(hh)*q1+dFdy(hh)*q2);normal=normalize(abs(dd)*normal-gd);}');
 return wrapMat(new THREE.MeshStandardMaterial({vertexColors:true,roughness:.93,metalness:0,envMapIntensity:.45}),'rock',{uDetail:detailT,uTer:terT,uTop},vv,fs);
}
/* végétation : feuilles fines, vent */
function makePlant(){
 return wrapMat(new THREE.MeshStandardMaterial({vertexColors:true,roughness:.78,metalness:0,envMapIntensity:.35,side:THREE.DoubleSide}),'plant',{uT:liqT},v=>'attribute float sw;uniform float uT;\n'+v.replace('#include <begin_vertex>',`#include <begin_vertex>
#ifdef USE_INSTANCING
float wp=instanceMatrix[3].x*.7+instanceMatrix[3].z*.5;transformed.x+=sw*(sin(uT*1.3+wp)*.5+sin(uT*3.1+wp*2.+position.y*3.)*.22);transformed.z+=sw*sin(uT*1.7+wp*1.3)*.32;
#endif`),f=>f.replace('#include <normal_fragment_begin>','#include <normal_fragment_begin>\nif(!gl_FrontFacing)normal=-normal;normal=normalize(mix(normal,normalize((viewMatrix*vec4(0.,1.,0.,0.)).xyz),.45));'));
}
/* constructeur de plantes : tubes, feuilles courbes, masses */
function LB(sd){
 const P=[],N=[],C=[],S=[],r=rngS(sd),c=new THREE.Color(),c2=new THREE.Color(),v3=(x,y,z)=>new THREE.Vector3(x,y,z),UP=v3(0,1,0);
 const tri=(a,b,d,na,nb,nd,ca,cb,cd,sa,sb,sc)=>{P.push(a.x,a.y,a.z,b.x,b.y,b.z,d.x,d.y,d.z);for(const n of [na,nb,nd])N.push(n.x,n.y,n.z);for(const q of [ca,cb,cd])C.push(q[0],q[1],q[2]);S.push(sa,sb,sc)};
 const K=(h,m=1)=>{c.set(h);return[c.r*m,c.g*m,c.b*m]};
 const o={r,v3,K,
  tube(pts,rad,col,seg=7,ribs=0,sw=0){const R=[];for(let i=0;i<pts.length;i++){const d=(pts[Math.min(i+1,pts.length-1)]).clone().sub(pts[Math.max(0,i-1)]).normalize(),x=Math.abs(d.y)>.9?v3(1,0,0):UP.clone(),u=x.cross(d).normalize(),w=d.clone().cross(u),L=[];for(let j=0;j<seg;j++){const a=j/seg*6.2832,k=rad[i]*(ribs?(j%2?.82:1.08):1),n=u.clone().multiplyScalar(Math.cos(a)).addScaledVector(w,Math.sin(a));L.push([pts[i].clone().addScaledVector(n,k),n,K(col,(ribs?(j%2?.62:1.12):.86+r()*.28)*(.75+.3*i/pts.length))])}R.push(L)}
   for(let i=0;i<R.length-1;i++)for(let j=0;j<seg;j++){const a=R[i][j],b=R[i][(j+1)%seg],d=R[i+1][j],e=R[i+1][(j+1)%seg],s0=sw*i/R.length,s1=sw*(i+1)/R.length;tri(a[0],d[0],b[0],a[1],d[1],b[1],a[2],d[2],b[2],s0,s1,s0);tri(b[0],d[0],e[0],b[1],d[1],e[1],b[2],d[2],e[2],s0,s1,s1)}return o},
  /* feuille : bande effilée qui retombe */
  leaf(p,dir,len,w,drop,ca,cb,n=3,sw=.02,wf=t=>Math.sin(Math.PI*(.16+t*.84))){const d=dir.clone().normalize(),side=v3(-d.z,0,d.x);if(side.lengthSq()<.01)side.set(1,0,0);side.normalize();let q=p.clone(),pr=null;for(let i=0;i<=n;i++){const t=i/n,ww=w*wf(t)*.5,nr=side.clone().cross(d).normalize();if(nr.y<0)nr.negate();const L=q.clone().addScaledVector(side,ww),R=q.clone().addScaledVector(side,-ww),A=K(ca),B=K(cb),cc=A.map((v,k)=>v+(B[k]-v)*t);if(pr){tri(pr[0],pr[1],L,pr[2],pr[2],nr,pr[3],pr[3],cc,pr[4],pr[4],sw*t);if(ww>.0008)tri(pr[1],R,L,pr[2],nr,nr,pr[3],cc,cc,pr[4],sw*t,sw*t)}pr=[L,R,nr,cc,sw*t];d.y-=drop/n;d.normalize();q.addScaledVector(d,len/n)}return o},
  blob(x,y,z,R,sy,col,det=1,sw=0,rough=.32){const g=new THREE.IcosahedronGeometry(1,det),p=g.attributes.position,mp={};for(let i=0;i<p.count;i+=3){const V=[],M=[];for(let j=0;j<3;j++){const a=v3(p.getX(i+j),p.getY(i+j),p.getZ(i+j)),k=a.x.toFixed(2)+a.y.toFixed(2)+a.z.toFixed(2),f=mp[k]||(mp[k]=1-rough/2+r()*rough);M.push(a.clone());V.push(v3(x+a.x*R*f,y+a.y*R*f*sy,z+a.z*R*f))}const c0=V.map((q,j)=>K(col,.55+.6*(M[j].y*.5+.5)));tri(...V,...M,...c0,sw,sw,sw)}return o},
  done(){const g=new THREE.BufferGeometry();g.setAttribute('position',new THREE.Float32BufferAttribute(P,3));g.setAttribute('normal',new THREE.Float32BufferAttribute(N,3));g.setAttribute('color',new THREE.Float32BufferAttribute(C,3));g.setAttribute('sw',new THREE.Float32BufferAttribute(S,1));g.userData.pl=1;return g}};return o}
function plantGeo(kind,v){
 const L=LB(v*97+kind.length*31),{r,v3}=L,PI=Math.PI,dirA=(a,e)=>v3(Math.cos(a)*Math.cos(e),Math.sin(e),Math.sin(a)*Math.cos(e));
 switch(kind){
 case 'palm':{const pts=[],rad=[];let x=0;for(let i=0;i<8;i++){pts.push(v3(x,i*.185,Math.sin(i*.5)*.03));rad.push(i?.047-i*.0028:.075);x+=.008*i}L.tube(pts,rad,'#7a6547',8,0,.012);const t=pts[7];for(let i=0;i<3;i++)L.blob(t.x+Math.cos(i*2.1)*.05,t.y-.03,Math.sin(i*2.1)*.05,.038,1.1,'#6b4a26',0);
  for(let i=0;i<12;i++){const a=i*2.399+r()*.4,e=.95-i*.075,d=dirA(a,e),n=8,len=.66+r()*.14;let q=t.clone();const dd=d.clone(),g=['#3d6a2a','#4f7f33','#6a9440'][i%3];for(let j=0;j<n;j++){const u=j/n,s=v3(-dd.z,0,dd.x).normalize(),l=(.26-.17*u)*(j?1:.6);if(j)for(const k of [-1,1])L.leaf(q,s.clone().multiplyScalar(k).addScaledVector(dd,.75),l,.042,.9,g,'#8fb04c',2,.03+u*.03,t=>1-t*.96);dd.y-=.24;dd.normalize();const q2=q.clone().addScaledVector(dd,len/n);L.leaf(q,dd,len/n*1.1,.016,0,'#6d7a35','#8a9a48',1,.03,()=>1);q=q2}}break}
 case 'jtree':{const h=.72+r()*.2;L.tube([v3(0,0,0),v3(.02,.25,.01),v3(-.01,.5,.02),v3(.02,h,0)],[.11,.065,.055,.04],'#5d4a33',8);const cl=[[0,h+.3,0,.33]];for(let i=0;i<5;i++){const a=i*1.257+v,R=.3+r()*.08,y=h+.02+r()*.2;cl.push([Math.cos(a)*R,y,Math.sin(a)*R,.24+r()*.07]);L.tube([v3(0,h*.62,0),v3(Math.cos(a)*R*.6,h*.86,Math.sin(a)*R*.6),v3(Math.cos(a)*R,y,Math.sin(a)*R)],[.032,.022,.01],'#5d4a33',5)}
  const G1=v%2?['#2f5426','#41702f','#5c8a3a']:['#355a24','#50762e','#7a9440'];for(const [x,y,z,R] of cl){L.blob(x,y,z,R*.86,.74,'#2a4a21',0,.018,.4);for(let i=0;i<27;i++){const u=1-(i+.5)/27*1.45,a=i*2.399,q=Math.sqrt(Math.max(0,1-u*u)),d=v3(Math.cos(a)*q,u,Math.sin(a)*q);L.leaf(v3(x+d.x*R*.8,y+d.y*R*.62,z+d.z*R*.8),d.clone().add(v3((r()-.5)*.7,.12+r()*.3,(r()-.5)*.7)),R*(.38+r()*.24),R*.36,.9,G1[u>.35?1:0],G1[u>.1?2:1],2,.026)}}break}
 case 'pine':{L.tube([v3(0,0,0),v3(0,.6,0),v3(0,1.25,0)],[.055,.035,.008],'#4a3527',7);for(let i=0;i<9;i++){const y=.24+i*.115,R=.44*(1-i/9.6),n=11-(i>>1);for(let j=0;j<n;j++){const a=j/n*6.283+i*.7+r()*.2,d=dirA(a,.18),q=v3(0,y+r()*.03,0),l=R*(.85+r()*.3);L.leaf(q,d,l,.13*(1-i*.06),.75,'#16301f',i%2?'#2f5a3c':'#264a35',2,.012,t=>.35+Math.sin(PI*t)*.9-t*.25);if(j%5!==4)L.leaf(q.clone().add(v3(d.x*l*.2,.022,d.z*l*.2)),d,l*.72,.085*(1-i*.06),.75,'#cfdbe4','#eef4f8',2,.012)}}L.leaf(v3(0,1.2,0),v3(.05,1,0),.16,.05,0,'#2f5a3c','#e6eef3',1);break}
 case 'cactus':{const col=v%2?'#56763f':'#4b6b3a',arm=(a,y0,o,y1,rr)=>{const C=Math.cos(a),D=Math.sin(a);L.tube([v3(C*.05,y0,D*.05),v3(C*o*.75,y0+.01,D*o*.75),v3(C*o,y0+.06,D*o),v3(C*o,y1-.03,D*o),v3(C*o,y1,D*o)],[rr*.85,rr,rr,rr*.94,rr*.3],col,12,1)};L.tube([v3(0,0,0),v3(0,.2,0),v3(.01,.55,0),v3(.01,.8,0),v3(.01,.87,0),v3(.01,.9,0)],[.075,.085,.083,.074,.05,.008],col,16,1);arm(.3+v,.32,.19,.66,.045);arm(3.6+v,.24,.17,.5,.042);if(v%2)arm(1.9,.44,.15,.7,.036);for(let i=0;i<5;i++)L.blob(.01+Math.cos(i*1.26)*.035,.9,Math.sin(i*1.26)*.035,.014,1,'#d86a7a',0);break}
 case 'bush':{for(let i=0;i<22;i++){const a=i*2.399,e=.35+r()*.95,d=dirA(a,e),l=.16+r()*.2;L.leaf(v3(0,0,0),d,l,.014,.25,'#6b5636','#a8935a',2,.02,t=>1-t*.7);for(let j=0;j<2;j++)L.leaf(d.clone().multiplyScalar(l*(.45+j*.3)),d.clone().add(v3((r()-.5)*1.6,r()*.7,(r()-.5)*1.6)),.07+r()*.05,.022,.5,'#8a7c46',i%3?'#b3a565':'#8f9550',1,.025,t=>1-t*.9)}break}
 case 'grass':case 'dry':case 'weed':{const G1={grass:['#3d5a26','#86a046','#6d8c3a'],dry:['#8a7040','#d0b673','#b5975a'],weed:['#4a4f38','#8a8a5a','#6f7648']}[kind];for(let i=0;i<15;i++){const a=r()*6.28,q=r()*.1;L.leaf(v3(Math.cos(a)*q,0,Math.sin(a)*q),dirA(a+r()-.5,.85+r()*.6),.13+r()*.13,.022,.55,G1[0],G1[1+i%2],2,.03,t=>1-t*.95)}break}
 case 'fern':{for(let i=0;i<10;i++){const a=i*2.399,dd=dirA(a,.85+r()*.25);let q=v3(0,0,0);for(let j=0;j<6;j++){const s=v3(-dd.z,0,dd.x).normalize();if(j)for(const k of [-1,1])L.leaf(q,s.clone().multiplyScalar(k).addScaledVector(dd,.5),.1-.012*j,.034,.5,'#3f6428','#7fa244',1,.02,t=>1-t*.95);dd.y-=.24;dd.normalize();q=q.clone().addScaledVector(dd,.055)}}break}
 case 'burnt':{const br=(p,d,l,R,k)=>{const q=p.clone().addScaledVector(d,l*.5).add(v3((r()-.5)*.05,0,(r()-.5)*.05)),e=p.clone().addScaledVector(d,l);L.tube([p,q,e],[R,R*.78,R*.5],k>2?'#3a302b':'#2a2320',k>1?6:4);if(k>0)for(let i=0;i<(k>2?4:2);i++){const a=r()*6.28+i*2;br(k>2&&i<2?q:e,d.clone().add(v3(Math.cos(a)*.8,.15+r()*.3,Math.sin(a)*.8)).normalize(),l*(.55+r()*.2),R*.48,k-1)}};br(v3(0,0,0),v3(.06,1,.03).normalize(),.55,.05,3);break}
 }
 if(kind in{palm:1,jtree:1,pine:1,cactus:1,bush:1,grass:1,dry:1,weed:1,fern:1,burnt:1}){const g=L.done();if(kind in{grass:1,dry:1,weed:1,fern:1})g.userData.ns=1;return g}
 const b=MB(),q=rngS(v*7+3);
 if(kind==='basalt'){for(let i=0;i<17;i++){const a=i*2.399,d=.088*Math.sqrt(i),h=Math.max(.12,1.05-d*2.1+q()*.28);b.cyl(.076,.079,h,Math.cos(a)*d,h/2,Math.sin(a)*d,['#453c3a','#524745','#362f2e'][i%3],{seg:6,ry:.5})}return b.done().hull}
 if(kind==='spire'){const G=[];for(let k=0;k<3;k++){const H=[1.25,.72,.42][k]*(.9+q()*.25),W=[.36,.3,.26][k],g=boulder(40+v*7+k*3,3),p=g.attributes.position;for(let i=0;i<p.count;i++){let y=clamp(p.getY(i)/.95*.5+.45,0,1);const u=Math.min(1,y*1.12),st=1+.13*Math.sin(Math.floor(u*9)*2.7+k)+.05*Math.sin(u*31),w=W*(1.35-.62*u)*st;p.setXYZ(i,(p.getX(i)*w)+[0,.42,-.3][k]+u*.05*(k-1),u*H,(p.getZ(i)*w)+[0,.18,.34][k])}g.computeVertexNormals();G.push(g)}const g=mergeGeometries(G);return tintGeo(g,MAPS[mapId].rock[1],1)}
 if(kind==='crate'){const C=['#8a4a2c','#3f6070','#75703f'][v%3],box=(x,y,z,ry,c)=>{const co=Math.cos(ry),si=Math.sin(ry),at=(a,h,d,A,B,D,cc)=>b.box(a,h,d,x+A*co+D*si,y+B,z-A*si+D*co,cc,{ry});at(1.2,.5,.5,0,.27,0,c);for(let i=0;i<17;i++){at(.034,.42,.53,-.54+i*.0675,.27,0,c);if(i<16)at(.034,.012,.46,-.51+i*.0675,.525,0,c)}for(const e of [-1,1])for(const s of [-1,1]){at(.045,.54,.045,e*.59,.27,s*.24,'#494d50');for(const Y of [.03,.51])at(.07,.05,.07,e*.59,Y,s*.24,'#2a2d30')}for(const s of [-.12,.12]){at(.012,.44,.22,.605,.27,s,c);at(.012,.46,.014,.617,.27,s+.05,'#8f9293');at(.012,.46,.014,.617,.27,s-.05,'#8f9293');at(.014,.012,.05,.622,.24,s,'#b98b2c')}at(.4,.12,.003,.1,.36,.268,'#bcbcb4')};box(0,0,0,0,C);if(v%2)box(.1,.54,.04,.13,'#5a6066');return b.done().hull}
 if(kind==='barrel'){for(let i=0;i<5;i++){const x=[-.12,.1,0,.24,-.3][i],z=[-.1,-.12,.1,.12,.14][i],c=['#9a5a24','#566066','#7a2f26','#5c6a3f','#9a5a24'][i],f=i===4;b.cyl(.09,.09,.25,x,f?.09:.125,z,c,{seg:14,rz:f?PI/2:0,ry:f?.6:0});if(!f){for(const y of [.01,.085,.165,.245])b.cyl(.095,.095,.012,x,y,z,c,{seg:14});b.cyl(.075,.075,.006,x,.247,z,'#2a2d30',{seg:12}).cyl(.014,.014,.012,x+.04,.254,z,'#8f9293',{seg:7})}}return b.done().hull}
 if(kind==='hedge'){for(const [rx,rz,ry] of [[.95,0,0],[-.48,.83,.4],[-.48,-.83,-.4]]){for(const s of [-1,1])b.box(.075,.8,.012,0,.26,0,'#5a4a3e',{rx,rz,ry,mt:[.5,.7]});b.box(.014,.8,.08,0,.26,0,'#6a4a36',{rx,rz,ry,mt:[.5,.7]}).box(.08,.8,.016,0,.26,0,'#4f443c',{rx,rz,ry,mt:[.5,.7]})}b.cyl(.09,.09,.02,0,.26,0,'#494d50',{seg:8});return b.done().hull}
 if(kind==='barrier'){for(let i=0;i<3;i++){const x=(i-1)*.78+(q()-.5)*.05,g=[[-.15,0],[.15,0],[.15,.06],[.07,.16],[.045,.36],[-.045,.36],[-.07,.16],[-.15,.06]];b.pr(g,.74,-x,'#8d8a84',{b:.012,ry:PI/2+(i===2?.14:0)});for(let j=0;j<4;j++)b.box(.09,.05,.004,x-.25+j*.17,.29,.052,j%2?'#b98b2c':'#2a2d30',{rx:-.12,nc:1});b.box(.05,.02,.02,x,.365,0,'#494d50')}return b.done().hull}
 if(kind==='bags'){for(let R=0;R<4;R++)for(let i=0;i<9-(R>2?3:0);i++){const a=-1.15+(i+(R%2)*.5+(R>2?1.5:0))*.27;b.geo(new RoundedBoxGeometry(.19,.085,.12,1,.034),Math.cos(a)*.62-.3,.045+R*.078,Math.sin(a)*.62,['#8f7f5c','#7f7050','#9a8a66'][(i+R)%3],{ry:-a+PI/2+(q()-.5)*.12,mt:[0,.95],nc:1})}b.box(.24,.14,.16,-.05,.07,.25,'#5c5f4a').box(.02,.15,.17,-.1,.07,.25,'#2a2d30').box(.2,.1,.14,-.1,.05,-.2,'#6a4a2c');return b.done().hull}
 if(kind==='mast'){const H=2.7;for(let i=0;i<3;i++){const a=i*2.094,b0=(i+1)*2.094,R0=.22,R1=.05;b.li(Math.cos(a)*R0,0,Math.sin(a)*R0,Math.cos(a)*R1,H,Math.sin(a)*R1,.018,.01,'#8a3a2e',{nj:1,seg:5});for(let j=0;j<11;j++){const u=j/11,w=(j+1)/11,ra=R0+(R1-R0)*u,rb=R0+(R1-R0)*w;b.li(Math.cos(a)*ra,u*H,Math.sin(a)*ra,Math.cos(b0)*rb,w*H,Math.sin(b0)*rb,.007,.007,j%4<2?'#bcbcb4':'#8a3a2e',{nj:1,seg:4})}}b.box(.6,.05,.6,0,.02,0,'#77756f').cyl(.13,.13,.03,.08,2.2,0,'#bcbcb4',{rz:PI/2,seg:16}).cyl(.09,.09,.03,-.06,1.9,.06,'#bcbcb4',{rz:PI/2,ry:1,seg:14}).box(.24,.3,.18,.28,.17,.1,'#6e7169').cyl(.006,.006,.5,0,H+.22,0,'#8f9293',{seg:5});return b.done().hull}
 return null}
function tintGeo(g,col,m){const c=new THREE.Color(col),n=g.attributes.position.count,a=new Float32Array(n*3);for(let i=0;i<n;i++){a[i*3]=c.r*m;a[i*3+1]=c.g*m;a[i*3+2]=c.b*m}g.setAttribute('color',new THREE.BufferAttribute(a,3));return g}
/* rocher taillé : sphère coupée par des plans */
function boulder(sd,dt=2){const g=new THREE.IcosahedronGeometry(1,dt),p=g.attributes.position,r=rngS(sd),pl=[];for(let i=0;i<13;i++){const n=new THREE.Vector3(r()-.5,r()-.42,r()-.5).normalize();pl.push([n,.5+r()*.32])}const v=new THREE.Vector3();for(let i=0;i<p.count;i++){v.set(p.getX(i),p.getY(i),p.getZ(i));for(const [n,d] of pl){const k=v.dot(n)-d;if(k>0)v.addScaledVector(n,-k*.96)}const f=1+.05*Math.sin(v.x*9+sd)*Math.sin(v.z*8+v.y*7);p.setXYZ(i,v.x*f*1.2,v.y*f*.92+.1,v.z*f*1.05)}g.computeVertexNormals();return g}
/* immeuble en ruine : poteaux, dalles, murs percés, gravats, ferraille */
function ruinGeo(v){const b=MB(),r=rngS(17+v*31),W1=['#9a958c','#8d8a84','#a39c90'],BR=['#8b5a43','#7d4f3b','#96664d'],hgt=(x,z)=>.25+1.35*Math.max(0,.5+.5*Math.sin(x*1.6+z*1.1+v*2.1))*(v%2?1:.8);
 b.box(1.86,.07,1.86,0,.035,0,'#5e5c58');for(let i=0;i<5;i++)b.box(.36+r()*.2,.012,.36,(r()-.5)*1.3,.076,(r()-.5)*1.3,'#77756f',{ry:r()});
 for(const x of [-.86,0,.86])for(const z of [-.86,0,.86]){if(!x&&!z)continue;const h=clamp(hgt(x,z)+.15,.2,1.75);b.box(.11,h,.11,x,h/2,z,W1[1]);if(h<1.6)for(const [a,c] of [[-.03,-.03],[.03,.03],[.03,-.03]])b.cyl(.005,.005,.16,x+a,h+.07,z+c,'#6a4a36',{seg:4,rz:(r()-.5)*.7,rx:(r()-.5)*.7})}
 const wall=(ax,c,skip)=>{const n=14;for(let i=0;i<n;i++){const p=-.86+(i+.5)*1.72/n,x=ax?p:c,z=ax?c:p,h=hgt(x,z)*(.82+r()*.3),win=[2,3,4,9,10,11].includes(i),dr=skip&&(i===6||i===7),lay=[];if(dr)lay.push([.62,h]);else if(win){lay.push([0,.26],[.56,.92],[1.2,h])}else lay.push([0,h]);for(const [a,q] of lay){const t=Math.min(q,h);if(t-a<.04)continue;const w=1.72/n+.002,cc=(i+v)%5===0?BR[i%3]:W1[i%3];b.box(ax?w:.075,t-a,ax?.075:w,x,.07+(a+t)/2,z,cc,{ed:0})}if(win&&h>.62&&i%3===0)b.box(ax?.37:.1,.03,ax?.1:.37,x+(ax?.12:0),.62+.01,z+(ax?0:.12),W1[0])}};
 wall(1,-.86,0);wall(0,-.86,1);if(v!==1)wall(0,.86,0);if(v!==2)wall(1,.86,1);
 b.box(.95,.07,.9,-.42,.86,-.42,'#807d77').box(.3,.07,.35,.2,.84,-.62,'#77756f',{rz:-.12});if(v%2)b.box(.8,.06,.66,.25,.42,.3,'#807d77',{rz:.62,ry:.3});for(let i=0;i<7;i++)b.cyl(.005,.005,.22,.06+(r()-.5)*.05,.86+(r()-.5)*.04,-.82+i*.13,'#6a4a36',{seg:4,rz:PI2h+(r()-.5)*.6});
 for(let i=0;i<22;i++){const s=.06+r()*.14,a=r()*6.28,d=r()*.95;b.geo(new THREE.DodecahedronGeometry(s,0),Math.cos(a)*d,s*.4+.05,Math.sin(a)*d,i%4?W1[i%3]:BR[i%3],{rx:r()*3,ry:r()*3})}
 b.box(.34,.12,.18,.35,.13,.1,'#494d50',{ry:.7,rz:.1}).cyl(.012,.012,.9,.1,.25,.45,'#6a4a36',{rz:1.2,ry:.5,seg:5});return b.done().hull}
const PI2h=Math.PI/2;
/* carcasses : vrais modèles calcinés */
function wreckGeo(k,t,sd){const m=getModel(k,t),r=rngS(sd),L=[m.body.hull.clone()];if(m.tur){const g=m.tur.hull.clone();g.rotateY(.6+r()*2);g.rotateX(.12);g.translate(m.turPos[0]+.03,m.turPos[1]-.012,m.turPos[2]+.03);L.push(g)}const g=mergeGeometries(L),c=g.attributes.color,p=g.attributes.position,a=new THREE.Color('#231d1a'),b=new THREE.Color('#7a4426'),q=new THREE.Color();for(let i=0;i<c.count;i++){const n=.5+.5*Math.sin(p.getX(i)*23+p.getZ(i)*17)*Math.sin(p.getY(i)*31+p.getX(i)*9),l=c.getX(i)*.35;q.copy(a).lerp(b,n*n*.75);c.setXYZ(i,q.r*.7+l*.4,q.g*.7+l*.35,q.b*.7+l*.3)}g.rotateZ(.05);return g}
/* décor découpé en secteurs : seuls ceux à l'écran sont dessinés */
function propInst(geo,mat,list,sh=true){if(!list.length||!geo)return;if(geo.userData.pl)mat=plantMat;const Q=24,B=new Map();for(const o of list){const k=(Math.floor(o[0]/Q)+9)*99+Math.floor(o[1]/Q);let l=B.get(k);if(!l)B.set(k,l=[]);l.push(o)}
 for(const l of B.values()){const im=new THREE.InstancedMesh(geo,mat,l.length);im.castShadow=sh&&!geo.userData.ns;im.receiveShadow=sh;const c=new THREE.Color();l.forEach((o,i)=>{im.setMatrixAt(i,tmpM.compose(tmpP.set(o[0],o[4]||0,o[1]),tmpQ.setFromAxisAngle(tmpV.set(0,1,0),o[3]),tmpS.setScalar(o[2])));const k=.8+Math.random()*.36;im.setColorAt(i,c.setRGB(k*(1+(Math.random()-.5)*.14),k,k*(1+(Math.random()-.5)*.12)))});im.computeBoundingSphere();world.add(im);props.push({im,list:l,sh:im.castShadow,tiny:geo.userData.ns});lodK=''}}
/* ciel et reflets d'extérieur, propres à chaque carte */
let envRT=null;
function buildSky(th){const s=new THREE.Scene(),L=h=>new THREE.Color(h),m=new THREE.ShaderMaterial({side:THREE.BackSide,depthWrite:false,uniforms:{a:{value:L(th.bg[0])},b:{value:L(th.bg[1])},g:{value:L(th.base)},s:{value:L(th.sun[0])},n:{value:th.night?1.15:1}},vertexShader:'varying vec3 d;void main(){d=position;gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);}',fragmentShader:'uniform vec3 a,b,g,s;uniform float n;varying vec3 d;void main(){vec3 q=normalize(d);float h=q.y;vec3 c=h>0.?mix(b*1.5,a*1.15,pow(h,.55)):mix(b*.8,g*.55,smoothstep(0.,.25,-h));float k=max(0.,dot(q,normalize(vec3(-20.,26.,-13.))));c+=s*(pow(k,350.)*38.+pow(k,18.)*1.1);float bd=smoothstep(.1,.0,abs(h-.42+.06*sin(q.x*9.)))*.35;c+=vec3(bd);gl_FragColor=vec4(c*n,1.);}'});
 const me=new THREE.Mesh(new THREE.SphereGeometry(40,32,20),m);s.add(me);const pm=new THREE.PMREMGenerator(R3),rt=pm.fromScene(s,.02,.1,100);pm.dispose();scene.environment=rt.texture;if(envRT)envRT.dispose();envRT=rt;me.geometry.dispose();m.dispose()}
