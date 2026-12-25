/* ---------- modèles ---------- */
const PAL={bl:'#17181a',dk:'#2a2d30',gm:'#494d50',md:'#6e7169',lt:'#8f9293',wh:'#bcbcb4'};
const TA=['#2a6592','#9a2c27'],TG=['#4db8e8','#ff4a3a'],PNT=['#6d7165','#72644f'],PNT2=['#575c52','#5c5041'],GLS='#0d161d';
const CONC=new Set(['#8d8c86','#6f706d','#8f8c82','#7d7a70','#83827c','#999891','#77756f','#b3b2ac','#8f9391','#55595a','#8b5a43','#7a6a50','#9a8560','#8b7855','#5e5c58']);
const MT={[PAL.bl]:[0,.92],[PAL.dk]:[.4,.68],[PAL.gm]:[.6,.52],[PAL.lt]:[.8,.38],[GLS]:[.02,.07]};
const mtOf=c=>MT[c]||(CONC.has(c)?[0,.96]:[.1,.6]);
/* tôle : R relief et panneaux, G crasse, B rayures */
function detTex(){
 const N=512,c=document.createElement('canvas');c.width=c.height=N;const x=c.getContext('2d',{willReadFrequently:true});let sd=7;const r=()=>(sd=(sd*16807)%2147483647,(sd-1)/2147483646),g=v=>`rgb(${v},${v},${v})`;
 const panel=(X,Y,W,H)=>{const v=186+r()*34|0;x.fillStyle=g(v);x.fillRect(X,Y,W,H);x.fillStyle=g(238);x.fillRect(X+2,Y+2,W-3,1.2);x.fillRect(X+2,Y+2,1.2,H-3);x.fillStyle=g(52);x.fillRect(X,Y,W,2);x.fillRect(X,Y,2,H);
  if(W>34&&H>34&&r()<.34){for(let i=8;i<W-6;i+=16)for(const b of [7,H-6]){x.fillStyle=g(130);x.fillRect(X+i-1,Y+b-1,4,4);x.fillStyle=g(225);x.fillRect(X+i,Y+b,2,2)}}
  if(r()<.13&&W>50&&H>36){for(let i=10;i<H-10;i+=7){x.fillStyle=g(48);x.fillRect(X+12,Y+i,W-24,3);x.fillStyle=g(240);x.fillRect(X+12,Y+i+3,W-24,1)}}
  else if(r()<.16&&W>44&&H>44){x.strokeStyle=g(60);x.lineWidth=2;x.strokeRect(X+W*.25,Y+H*.25,W*.5,H*.5)}};
 const cell=(X,Y,W,H,d)=>{if(d<5&&(W>72||H>72||(d<3&&r()<.5&&W>40&&H>40))){if(W>=H){const k=Math.round(W*(.32+r()*.36));cell(X,Y,k,H,d+1);cell(X+k,Y,W-k,H,d+1)}else{const k=Math.round(H*(.32+r()*.36));cell(X,Y,W,k,d+1);cell(X,Y+k,W,H-k,d+1)}}else panel(X,Y,W,H)};
 cell(0,0,N,N,0);
 const im=x.getImageData(0,0,N,N),D=im.data,a=noiseField(N,31,[4,8,16,32,64]),b=noiseField(N,57,[16,32,64]);const sc=new Float32Array(N*N);
 for(let i=0;i<260;i++){let X=r()*N,Y=r()*N;const A=r()*6.28,L=6+r()*46,v=.25+r()*.5;for(let j=0;j<L;j++){sc[((Y|0)&511)*N+((X|0)&511)]=v;X+=Math.cos(A);Y+=Math.sin(A)}}
 for(let i=0;i<N*N;i++){const st=a[((i/N|0)>>3)*N+(i%N)];D[i*4+1]=clamp((a[i]*.75+st*.5-.38)*1.7,0,1)*255;D[i*4+2]=clamp((b[i]-.5)*1.9+.5+sc[i]*.5+(r()-.5)*.12,0,1)*255}
 x.putImageData(im,0,0);const t=new THREE.CanvasTexture(c);t.wrapS=t.wrapT=THREE.RepeatWrapping;t.anisotropy=Math.min(8,R3.capabilities.getMaxAnisotropy());return t;
}
const uDust={value:new THREE.Color('#a9835a')};
function hullPatch(sh,det){
 sh.uniforms.uDet={value:detT};sh.uniforms.uDS={value:det.s};sh.uniforms.uDust=uDust;sh.uniforms.uCam={value:det.cam};
 sh.vertexShader='attribute vec4 meta;varying vec4 vM;varying vec2 vDu;varying vec3 vOP;varying vec3 vON;\n'+sh.vertexShader.replace('#include <begin_vertex>','#include <begin_vertex>\nvOP=position;vON=normal;vM=meta;vDu=uv;');
 sh.fragmentShader='uniform sampler2D uDet;uniform float uDS,uCam;uniform vec3 uDust;varying vec4 vM;varying vec2 vDu;varying vec3 vOP;varying vec3 vON;\n'+sh.fragmentShader
 .replace('#include <map_fragment>',`vec3 bw=pow(abs(vON),vec3(6.));bw/=(bw.x+bw.y+bw.z+1e-4);
vec3 dt=texture2D(uDet,vOP.zy*uDS).rgb*bw.x+texture2D(uDet,vOP.xz*uDS).rgb*bw.y+texture2D(uDet,vOP.xy*uDS).rgb*bw.z;
float gls=step(vM.y,.1),pnt=step(.05,vM.x)*step(vM.x,.15),conc=step(vM.x,.01)*step(.94,vM.y);
float sft=step(.015,vM.x)*step(vM.x,.03)*step(.5,vM.y);dt.r=mix(dt.r,.8+(dt.b-.5)*.18,max(sft,conc*.62));
float cm=smoothstep(.47,.52,texture2D(uDet,(vOP.xz+vOP.yy*.6)*uDS*.21+.37).g);
vec3 cc=diffuseColor.rgb;cc*=mix(1.,.66,cm*(pnt+sft)*uCam*vDu.y);cc*=mix(mix(.5,1.12,dt.r),1.,max(gls,conc*.55));
cc*=mix(1.,mix(1.1,.66,dt.g),1.-gls);cc*=mix(.24,1.,vM.z);
float wr=smoothstep(.62,.86,vM.w*.72+dt.b*.42)*pnt;cc=mix(cc,vec3(.36,.345,.32),wr*.9);cc=mix(cc,cc*1.35+.012,conc*vM.w*.6);
float du=clamp(vDu.x*(.45+dt.g*.95)+max(vON.y,0.)*smoothstep(.45,.9,dt.g)*.3,0.,.78)*(1.-gls);cc=mix(cc,uDust*(.55+.5*dt.b),du);diffuseColor.rgb=cc;`)
 .replace('#include <roughnessmap_fragment>','float roughnessFactor=mix(clamp(vM.y*(.72+dt.b*.4)+dt.g*.14-wr*.24,.16,1.),.07,gls);roughnessFactor=mix(roughnessFactor,.95,du);')
 .replace('#include <metalnessmap_fragment>','float metalnessFactor=mix(vM.x*step(.15,vM.x)+.08,.85,wr)*(1.-du)*(1.-conc);')
 .replace('#include <normal_fragment_maps>','{vec3 sp=-vViewPosition,sx=dFdx(sp),sy=dFdy(sp),r1=cross(sy,normal),r2=cross(normal,sx);float dd=dot(sx,r1);float hh=dt.r*(1.-gls)*(1.-conc*.6)*BUMP;vec3 gd=sign(dd)*(dFdx(hh)*r1+dFdy(hh)*r2);normal=normalize(abs(dd)*normal-gd);}'.replace('BUMP',det.b.toFixed(4)))
 .replace('#include <emissivemap_fragment>','#include <emissivemap_fragment>\n{float rim=pow(1.-clamp(abs(dot(normal,normalize(vViewPosition))),0.,1.),3.);totalEmissiveRadiance+=vec3(.3,.36,.42)*rim*(.12+gls*.5)*vM.z;}');
}
/* ombrage de contact cuit dans les sommets par une grille de voxels */
function bakeAO(g,ground){
 const p=g.attributes.position.array,nr=g.attributes.normal.array,m=g.attributes.meta.array,uv=g.attributes.uv.array,n=p.length/3;g.computeBoundingBox();const bb=g.boundingBox,S=Math.max(bb.max.x-bb.min.x,bb.max.y-bb.min.y,bb.max.z-bb.min.z),cs=Math.max(S/52,.011),ox=bb.min.x-3*cs,oy=bb.min.y-3*cs,oz=bb.min.z-3*cs,nx=Math.ceil((bb.max.x-ox)/cs)+4,ny=Math.ceil((bb.max.y-oy)/cs)+4,nz=Math.ceil((bb.max.z-oz)/cs)+4,V=new Uint8Array(nx*ny*nz);
 for(let i=0;i<n;i+=3){const a=i*3,ax=p[a],ay=p[a+1],az=p[a+2],ux=p[a+3]-ax,uy=p[a+4]-ay,uz=p[a+5]-az,vx=p[a+6]-ax,vy=p[a+7]-ay,vz=p[a+8]-az,k=Math.min(60,Math.ceil(Math.max(Math.hypot(ux,uy,uz),Math.hypot(vx,vy,vz))/cs*1.2)+1);
  for(let s=0;s<=k;s++)for(let t=0;t<=k-s;t++){const u=s/k,v=t/k;V[(((az+uz*u+vz*v-oz)/cs|0)*ny+((ay+uy*u+vy*v-oy)/cs|0))*nx+((ax+ux*u+vx*v-ox)/cs|0)]=1}}
 const dirs=AOD,cache=new Map();
 for(let i=0;i<n;i++){const x=p[i*3],y=p[i*3+1],z=p[i*3+2],a=nr[i*3],b=nr[i*3+1],c=nr[i*3+2],key=((x*400|0)*73856093)^((y*400|0)*19349663)^((z*400|0)*83492791)^(((a*3|0)+4)*5+((b*3|0)+4)*31+((c*3|0)+4)*211);let o=cache.get(key);
  if(o===undefined){let h=0,w=0;for(const d of dirs){const q=d[0]*a+d[1]*b+d[2]*c;if(q<.2)continue;w+=q;for(let s=1.9;s<8;s*=1.6){const X=x+(a*.9+d[0]*s)*cs,Y=y+(b*.9+d[1]*s)*cs,Z=z+(c*.9+d[2]*s)*cs;if(ground&&Y<-.004){h+=q*.75;break}const I=(X-ox)/cs|0,J=(Y-oy)/cs|0,K=(Z-oz)/cs|0;if(I<0||J<0||K<0||I>=nx||J>=ny||K>=nz)break;if(V[(K*ny+J)*nx+I]){h+=q*(1.12-s*.1);break}}}o=clamp(1.12-h/(w||1)*1.05,.12,1);cache.set(key,o)}
  m[i*4+2]=o;if(ground)uv[i*2]=ground*Math.pow(clamp(1-y/(ground>.5?.24:.55),0,1),1.4)}
}
const AOD=(()=>{const o=[];for(let i=0;i<26;i++){const y=1-(i+.5)/13,r=Math.sqrt(1-y*y),a=i*2.39996;o.push([Math.cos(a)*r,y,Math.sin(a)*r])}return o})();
function chamfer(pts,b){return new THREE.Shape(pts.map(p=>new THREE.Vector2(p[0],p[1])))}
function MB(bt){
 const H=[],L=[];let sd=77;const jit=()=>(sd=(sd*16807)%2147483647,sd/2147483647);
 const put=(arr,g,col,x,y,z,o={})=>{
  if(g.index)g=g.toNonIndexed();g.clearGroups();
  const n=g.attributes.position.count,N0=g.attributes.normal.array,mt=o.mt||(api.soft&&!MT[col]?[.02,.88]:mtOf(col)),mm=arr===H?new Float32Array(n*4):null,uu=new Float32Array(n*2);
  if(mm)for(let i=0;i<n;i++){let e=0;if(o.ed===1)e=Math.max(Math.abs(N0[i*3]),Math.abs(N0[i*3+1]),Math.abs(N0[i*3+2]))<.985?1:0;else if(o.ed===2){const q=Math.abs(N0[i*3+2]);e=q>.2&&q<.97?1:0}mm[i*4]=mt[0];mm[i*4+1]=mt[1];mm[i*4+2]=1;mm[i*4+3]=e;uu[i*2+1]=o.nc?0:1}
  if(o.sx||o.sy||o.sz)g.scale(o.sx||1,o.sy||1,o.sz||1);if(o.rx)g.rotateX(o.rx);if(o.rz)g.rotateZ(o.rz);if(o.ry)g.rotateY(o.ry);g.translate(x,y,z);
  for(const k of Object.keys(g.attributes))if(!['position','normal'].includes(k))g.deleteAttribute(k);
  g.setAttribute('uv',new THREE.BufferAttribute(uu,2));if(mm)g.setAttribute('meta',new THREE.BufferAttribute(mm,4));
  const a=new Float32Array(n*3),c=new THREE.Color(col),m=(o.m||1)*(arr===H?.93+jit()*.14:1);for(let i=0;i<n;i++){a[i*3]=c.r*m;a[i*3+1]=c.g*m;a[i*3+2]=c.b*m}g.setAttribute('color',new THREE.BufferAttribute(a,3));arr.push(g)};
 const api={
  box:(w,h,d,x,y,z,c,o)=>{const m=Math.min(w,h,d);
   if(bt!==undefined&&c===TA[bt]&&w*d>.2&&h<.14){const p={...o};api.box(w,h,d,x,y,z,PAL.gm,o);const s=w>d;for(const q of [-.36,.36])put(H,new THREE.BoxGeometry(s?w*.1:w*.94,h+.012,s?d*.94:d*.1).translate(s?w*q:0,.002,s?0:d*q),c,x,y,z,{...o,nc:1});return api}
   put(H,m>.04?new RoundedBoxGeometry(w,h,d,1,Math.min(m*.13,.022)):new THREE.BoxGeometry(w,h,d),c,x,y,z,{ed:m>.04?1:0,...o});return api},
  cyl:(rt,rb,h,x,y,z,c,o={})=>(put(H,new THREE.CylinderGeometry(rt,rb,h,o.seg||16),c,x,y,z,o),api),
  sph:(r,x,y,z,c,o={})=>(put(H,new THREE.SphereGeometry(r,o.seg||14,o.seg2||10,0,6.2832,0,o.half?Math.PI/2:Math.PI),c,x,y,z,o),api),
  tor:(r,t,x,y,z,c,o={})=>(put(o.m?L:H,new THREE.TorusGeometry(r,t,6,o.seg||40),c,x,y,z,{rx:Math.PI/2,...o}),api),
  geo:(g,x,y,z,c,o={})=>(put(o.m?L:H,g,c,x,y,z,o),api),
  /* profil latéral extrudé en largeur, arêtes biseautées */
  pr:(pts,w,z,c,o={})=>{const b=o.b??.012;put(H,new THREE.ExtrudeGeometry(chamfer(pts),{depth:w-2*b,bevelEnabled:true,bevelThickness:b,bevelSize:b,bevelOffset:-b,bevelSegments:1,curveSegments:1}).translate(0,0,-w/2+b),c,o.x||0,o.y||0,z,{ed:2,...o});return api},
  /* contour vu de dessus, extrudé en hauteur */
  pl:(pts,h,y,c,o={})=>{const b=o.b??.012;const g=new THREE.ExtrudeGeometry(chamfer(pts.map(p=>[p[0],-p[1]])),{depth:h-2*b,bevelEnabled:true,bevelThickness:b,bevelSize:b,bevelOffset:-b,bevelSegments:1,curveSegments:1}).translate(0,0,b);const q={ed:2,...o};
   const f=g.index?g.toNonIndexed():g,N0=f.attributes.normal.array,n=f.attributes.position.count,k=H.length;put(H,f,c,0,0,0,q);const G0=H[k];G0.rotateX(-Math.PI/2);if(o.rx)G0.rotateX(o.rx);if(o.rz2)G0.rotateZ(o.rz2);if(o.ry2)G0.rotateY(o.ry2);G0.translate(o.x||0,y,o.z||0);return api},
  /* fuselage : sections [x, demi-largeur, demi-hauteur, yCentre, exposant] */
  lo:(S,c,o={})=>{const n=o.seg||16,P=[],I=[];for(const s of S)for(let j=0;j<n;j++){const a=j/n*6.28318,e=2/(s[4]||2),C=Math.cos(a),D=Math.sin(a);P.push(s[0],(s[3]||0)+s[2]*Math.sign(D)*Math.pow(Math.abs(D),e),s[1]*Math.sign(C)*Math.pow(Math.abs(C),e))}
   for(let i=0;i<S.length-1;i++)for(let j=0;j<n;j++){const a=i*n+j,b=i*n+(j+1)%n,d=a+n,e=b+n;I.push(a,d,b,b,d,e)}
   const cap=(i,f)=>{const s=S[i],k=P.length/3;P.push(s[0],s[3]||0,0);for(let j=0;j<n;j++){const q=P.length/3;P.push(...P.slice((i*n+j)*3,(i*n+j)*3+3),...P.slice((i*n+(j+1)%n)*3,(i*n+(j+1)%n)*3+3));I.push(...(f?[k,q,q+1]:[k,q+1,q]))}};if(S[0][1]>.004)cap(0,1);if(S[S.length-1][1]>.004)cap(S.length-1,0);
   const g=new THREE.BufferGeometry();g.setAttribute('position',new THREE.Float32BufferAttribute(P,3));g.setIndex(S[0][0]<S[1][0]?I:I.map((v,i)=>I[i-i%3+2-i%3]));g.computeVertexNormals();put(H,g,c,o.x||0,o.y||0,o.z||0,o);return api},
  /* membre entre deux points */
  li:(x1,y1,z1,x2,y2,z2,r1,r2,c,o={})=>{const d=new THREE.Vector3(x2-x1,y2-y1,z2-z1),l=d.length(),g=new THREE.CylinderGeometry(r2,r1,l,o.seg||8);g.applyQuaternion(new THREE.Quaternion().setFromUnitVectors(new THREE.Vector3(0,1,0),d.normalize()));put(H,g,c,(x1+x2)/2,(y1+y2)/2,(z1+z2)/2,o);if(!o.nj)put(H,new THREE.SphereGeometry(r1*1.03,8,6),c,x1,y1,z1,o);return api},
  gbox:(w,h,d,x,y,z,c,m=3,o={})=>(put(L,new THREE.BoxGeometry(w,h,d),c,x,y,z,{...o,m:Math.min(m,2.4)}),api),
  gcyl:(rt,rb,h,x,y,z,c,m=3,o={})=>(put(L,new THREE.CylinderGeometry(rt,rb,h,o.seg||16),c,x,y,z,{...o,m:Math.min(m,2)*(rt>.1&&h<.06?.4:1)}),api),
  gsph:(r,x,y,z,c,m=3)=>(put(L,new THREE.SphereGeometry(r*.8,8,6),c,x,y,z,{m:Math.min(m,2.2)}),api),
  done:gr=>{const h=H.length?mergeGeometries(H):null;if(h)bakeAO(h,gr||0);return{hull:h,glow:L.length?mergeGeometries(L):null}}
 };
 return api;
}
function plate(b,w,h,t){const C='#77756f';b.pl([[-w/2+.1,-h/2+.03],[w/2-.1,-h/2+.03],[w/2-.03,-h/2+.1],[w/2-.03,h/2-.1],[w/2-.1,h/2-.03],[-w/2+.1,h/2-.03],[-w/2+.03,h/2-.1],[-w/2+.03,-h/2+.1]],.085,0,C,{b:.02});
 for(const s of [-1,1]){const n=Math.round(w*4);for(let i=0;i<n;i++)if((i+(s>0?1:0))%2)b.box((w-.4)/n*.96,.004,.035,-w/2+.2+(i+.5)*(w-.4)/n,.087,s*(h/2-.09),'#b98b2c',{nc:1});
  for(const z of [-1,1])b.cyl(.028,.032,.13,s*(w/2-.1),.14,z*(h/2-.1),PAL.gm,{seg:8}).cyl(.03,.03,.03,s*(w/2-.1),.17,z*(h/2-.1),'#b98b2c',{seg:8,nc:1})}}
/* garde-corps, conduites, climatiseur, échelle */
function rail(b,x,y,z,w,d,h=.09){for(const s of [-1,1]){b.box(w,.007,.007,x,y+h,z+s*d/2,PAL.lt).box(w,.005,.005,x,y+h*.5,z+s*d/2,PAL.lt).box(.007,.007,d,x+s*w/2,y+h,z,PAL.lt).box(.005,.005,d,x+s*w/2,y+h*.5,z,PAL.lt);const n=Math.max(2,Math.round(w/.22)),m=Math.max(2,Math.round(d/.22));for(let i=0;i<=n;i++)b.box(.008,h,.008,x-w/2+i*w/n,y+h/2,z+s*d/2,PAL.lt);for(let i=1;i<m;i++)b.box(.008,h,.008,x+s*w/2,y+h/2,z-d/2+i*d/m,PAL.lt)}}
function ac(b,x,y,z,s=1){b.box(.2*s,.12*s,.16*s,x,y+.06*s,z,PAL.wh).cyl(.055*s,.055*s,.012,x-.03*s,y+.123*s,z,PAL.bl,{seg:12});for(let i=0;i<4;i++)b.box(.004,.07*s,.022*s,x+.101*s,y+.06*s,z+(-.05+i*.034)*s,PAL.dk);b.box(.1*s,.006,.01,x-.03*s,y+.131*s,z,PAL.lt).box(.01,.006,.1*s,x-.03*s,y+.131*s,z,PAL.lt)}
function pipe(b,p,r,c){for(let i=0;i<p.length-1;i++)b.li(...p[i],...p[i+1],r,r,c||PAL.lt)}
function ladder(b,x,y,z,h,ax){for(const s of [-1,1])b.box(ax?.008:.01,h,ax?.01:.008,x+(ax?0:0),y+h/2,z+(ax?s*.035:0),PAL.lt);for(let i=1;i<h/.05;i++)b.box(.006,.006,.07,x,y+i*.05,z,PAL.lt)}
function extraB(k,b,t){const P=PAL;switch(k){
 case 'hq':rail(b,-.1,1.28,-.1,1.12,1.02,.08);ac(b,.12,1.28,.28,.8);ac(b,.33,1.28,.1,.6);pipe(b,[[-1.1,.1,.4],[-1.1,.5,.4],[-.95,.62,.35]],.03);pipe(b,[[1.12,.12,-.2],[1.12,.45,-.2],[1,.55,-.2]],.024);ladder(b,-.69,.72,.2,.55,1);for(let i=0;i<6;i++)b.box(.13,.09,.16,-1.05+i*.02,.2+(i%2)*.09,-.35+(i>>1)*.18,i%3?'#5c5f4a':'#7a6236');break;
 case 'power':pipe(b,[[-.1,.2,-.1],[-.1,.62,-.1],[.05,.7,-.2]],.035);rail(b,-.2,.59,.48,1.04,.48,.07);ladder(b,.4,.55,.02,.6,1);ac(b,.7,.17,.02,.8);for(let i=0;i<3;i++)b.cyl(.035,.045,.16,-.72+i*.13,.25,.86,P.wh,{seg:10}).cyl(.05,.05,.012,-.72+i*.13,.24,.86,P.gm,{seg:10}).cyl(.05,.05,.012,-.72+i*.13,.29,.86,P.gm,{seg:10});break;
 case 'ref':pipe(b,[[-.3,.55,-.6],[.1,.55,-.72],[1.3,.55,-.72],[1.3,.2,-.6]],.03);rail(b,.62,1.225,-.45,1.24,.2,.07);ladder(b,.38,.17,-.22,1.05,1);ac(b,-.6,.83,.05,.8);for(let i=0;i<5;i++)b.sph(.06+i%2*.03,.15+i*.17,.21,.52,'#7a52c8',{seg:6,seg2:4,mt:[.02,.2]});break;
 case 'barracks':for(let i=0;i<4;i++)b.box(.16,.1,.1,.75,.15+(i%2)*.1,-.6+(i>>1)*.13,'#5c5f4a').box(.165,.012,.03,.75,.17+(i%2)*.1,-.6+(i>>1)*.13,P.dk);b.cyl(.055,.055,.15,.82,.17,-.2,'#6a3f2c',{seg:12}).cyl(.055,.055,.15,.82,.17,-.07,'#4c5a4a',{seg:12});rail(b,.62,.67,.6,.5,.4,.07);ladder(b,.36,.1,.6,.55,1);break;
 case 'factory':ac(b,1,.67,-.72,.9);pipe(b,[[-1.34,.1,-.7],[-1.34,.62,-.7],[-1.2,.75,-.7]],.03);ladder(b,.68,.1,-.7,.6,1);for(let i=0;i<5;i++)b.cyl(.075,.075,.045,.55+(i%2)*.02,.13+i*.045,.72,P.bl,{seg:14}).cyl(.035,.035,.047,.55+(i%2)*.02,.13+i*.045,.72,P.gm,{seg:10});break;
 case 'airfield':rail(b,1.1,.985,-1.1,.52,.52,.07);ladder(b,.92,.17,-1.1,.8,1);pipe(b,[[-1.15,.4,.35],[-1.15,.45,.15],[-1,.3,.1]],.025);b.box(.3,.1,.16,1.15,.23,.95,'#b98b2c').box(.1,.1,.14,1.05,.32,.95,P.gm).box(.03,.06,.12,1.1,.33,.95,GLS);for(const [x,z] of [[1.05,.88],[1.25,.88],[1.05,1.02],[1.25,1.02]])b.cyl(.035,.035,.03,x,.2,z,P.bl,{rx:Math.PI/2,seg:10});for(let i=0;i<4;i++)b.lo([[-.12,.018,.018,0],[.06,.018,.018,0],[.1,.002,.002,0]],P.wh,{seg:8,x:.75,y:.2+(i>>1)*.045,z:-.95+(i%2)*.05});break;
 case 'tech':rail(b,-.2,.74,.42,1.08,.68,.07);ac(b,.12,.74,.5,.8);ac(b,-.5,.74,.3,.7);pipe(b,[[.3,.2,-.75],[.3,.5,-.75],[.45,.7,-.6]],.025);for(let i=0;i<6;i++){const q=i*Math.PI/3;b.li(-.2+Math.cos(q)*.55,.55,-.32+Math.sin(q)*.55,-.2+Math.cos(q)*.28,1.0,-.32+Math.sin(q)*.28,.011,.011,P.gm,{nj:1,seg:5}).li(-.2+Math.cos(q)*.28,1.0,-.32+Math.sin(q)*.28,-.2,1.085,-.32,.011,.011,P.gm,{nj:1,seg:5})}break;
 case 'radar':rail(b,-.35,.65,0,.96,1.36,.07);ac(b,-.1,.65,-.45,.8);ladder(b,.33,.15,-.14,1.1,1);pipe(b,[[.2,.12,.6],[.2,.3,.6],[.14,.4,.55]],.022);break;
 case 'adv':for(let i=0;i<4;i++){const q=i*Math.PI/2;pipe(b,[[Math.cos(q)*.82,.12,Math.sin(q)*.82],[Math.cos(q)*.8,.6,Math.sin(q)*.8],[Math.cos(q)*.5,.72,Math.sin(q)*.5]],.03)}rail(b,0,.42,0,1.3,1.3,.07);break;
 case 'depot':for(let i=0;i<3;i++)b.cyl(.06,.06,.16,-.2+i*.14,.25,-.75,['#6a3f2c','#4c5a4a','#b98b2c'][i],{seg:12});b.box(.4,.16,.2,.35,.25,-.75,'#8a2f28').box(.4,.01,.02,.35,.3,-.645,P.lt).box(.4,.01,.02,.35,.24,-.645,P.lt);for(const s of [-1,1])b.li(s*.75,.78,.2,s*.4,.95,-.1,.03,.025,'#b98b2c').li(s*.4,.95,-.1,s*.3,.6,.1,.022,.018,P.gm);break;
 case 'shield':for(let i=0;i<4;i++){const q=i*Math.PI/2;pipe(b,[[Math.cos(q)*.85,.12,Math.sin(q)*.85],[Math.cos(q)*.62,.42,Math.sin(q)*.62],[Math.cos(q)*.2,.62,Math.sin(q)*.2]],.03,P.gm)}break;
 case 'orbital':rail(b,0,.53,.2,1.36,1.02,.07);ac(b,-.5,.53,.5,.9);ladder(b,.79,.1,.3,.42,1);pipe(b,[[-.75,.12,-.3],[-.75,.4,-.3],[-.4,.7,-.2]],.03);break;
 case 'ion':for(const s of [-1,1])pipe(b,[[s*.7,.15,-.2],[s*.7,.42,-.1],[s*.45,.42,0]],.035,P.gm);rail(b,0,.33,0,1.5,1.5,.08);break}}
