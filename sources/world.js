/* ---------- monde ---------- */
let detailT=null,propMat=null,rockMat=null,props=[],scorchM=null,trackM=null,scI=0,trI=0,domes=[],shake=0;
function noiseField(N,seed,pers){ // bruit périodique, 0..1
 const r=rngS(seed),tab=new Float32Array(4096);for(let i=0;i<4096;i++)tab[i]=r();
 const o=new Float32Array(N*N);let amp=1,tot=0;
 for(const p of pers){const sh=(p*37)&63;for(let y=0;y<N;y++){const fy=y/N*p,y0=Math.floor(fy),ty=fy-y0,sy=ty*ty*(3-2*ty),a=((y0%p)+sh&63)*64,b=(((y0+1)%p)+sh&63)*64;
   for(let x=0;x<N;x++){const fx=x/N*p,x0=Math.floor(fx),tx=fx-x0,sx=tx*tx*(3-2*tx),c=x0%p&63,d=(x0+1)%p&63;const u=tab[a+c]+(tab[a+d]-tab[a+c])*sx,v=tab[b+c]+(tab[b+d]-tab[b+c])*sx;o[y*N+x]+=(u+(v-u)*sy)*amp}}tot+=amp;amp*=.55}
 for(let i=0;i<o.length;i++)o[i]/=tot;return o;
}
function makeDetail(){ // R sable/neige, G roche/gravier, B béton
 const N=512,a=noiseField(N,11,[4,8,16,32,64]),b=noiseField(N,23,[5,10,20,40,60]),c=noiseField(N,41,[8,16,32,64]),D=new Uint8Array(N*N*4),r=rngS(5);
 for(let y=0;y<N;y++)for(let x=0;x<N;x++){const i=y*N+x,g=r();
  const rip=Math.sin((y/N*22+a[i]*5+x/N*3)*6.2832)*.5+.5;
  const sand=.28+a[i]*.45+rip*.13+(g-.5)*.16;
  const rid=1-Math.abs(b[i]*2-1)*1.9,rock=.15+b[i]*.55+(rid>.88?-.22:0)+(g-.5)*.22+(g>.985?.25:0);
  const sx=Math.min(x%256,256-x%256),sy=Math.min(y%256,256-y%256),e=Math.min(sx,sy);
  let con=.45+c[i]*.25+(g-.5)*.1;if(e<3)con=.12;else if(e<5)con+=.12;const cr=Math.abs(c[i]-.5);if(cr<.006)con-=.2;
  D[i*4]=clamp(sand,0,1)*255;D[i*4+1]=clamp(rock,0,1)*255;D[i*4+2]=clamp(con,0,1)*255;D[i*4+3]=255}
 const t=new THREE.DataTexture(D,N,N,THREE.RGBAFormat);t.wrapS=t.wrapT=THREE.RepeatWrapping;t.magFilter=THREE.LinearFilter;t.minFilter=THREE.LinearMipmapLinearFilter;t.generateMipmaps=true;t.anisotropy=Math.min(8,R3.capabilities.getMaxAnisotropy());t.needsUpdate=true;return t;
}
function wrapMat(m,key,un,vs,fs){fogify(m);const base=m.onBeforeCompile;m.customProgramCacheKey=()=>key;m.onBeforeCompile=sh=>{base(sh);for(const k in un)sh.uniforms[k]={value:un[k]};if(vs)sh.vertexShader=vs(sh.vertexShader);sh.fragmentShader=fs(sh.fragmentShader)};return m}
function groundMat(th,map,mask,em){
 const m=new THREE.MeshStandardMaterial({map,roughness:1,metalness:0,envMapIntensity:.25,...(em?{emissiveMap:em,emissive:'#ffffff',emissiveIntensity:1.5}:{})});
 return wrapMat(m,'gnd'+(em?1:0),{uDetail:detailT,uMask:mask},null,f=>'uniform sampler2D uDetail,uMask;\nfloat gH(vec2 p,vec3 w){vec3 a=texture2D(uDetail,p*.25).rgb,b=texture2D(uDetail,p.yx*.071+.31).rgb;return dot(vec3(a.r*.6+b.r*.4,a.g*.62+b.g*.38,a.b),w);}\n'+f
  .replace('#include <map_fragment>','#include <map_fragment>\nvec4 mk=texture2D(uMask,vFogW/72.);vec3 gw=vec3(max(0.,1.-mk.r-mk.g),mk.g,mk.r);gw/=(gw.x+gw.y+gw.z+1e-4);float gh=gH(vFogW,gw);diffuseColor.rgb*=mix(.42,1.5,gh);')
  .replace('#include <roughnessmap_fragment>','float roughnessFactor=mix(.97,.72,gw.z);')
  .replace('#include <normal_fragment_maps>','{float e=.022,hx=gH(vFogW+vec2(e,0.),gw)-gh,hz=gH(vFogW+vec2(0.,e),gw)-gh;normal=normalize((viewMatrix*vec4(normalize(vec3(-hx*2.6,1.,-hz*2.6)),0.)).xyz);}'));
}
function hexA(h,a){const n=parseInt(h.slice(1),16);return`rgba(${n>>16},${n>>8&255},${n&255},${a})`}
function paintGround(th){
 const S=28,N=MW*S,mkc=n=>{const c=document.createElement('canvas');c.width=c.height=n;return c},b=mkc(N),g=b.getContext('2d'),kc=mkc(1008),k=kc.getContext('2d'),ec=th.night?mkc(1008):null,q=ec&&ec.getContext('2d'),r=rngS(seed%99991+7);
 const blob=(c,x,y,R,col,a)=>{const gr=c.createRadialGradient(x,y,0,x,y,R);gr.addColorStop(0,hexA(col,a));gr.addColorStop(.55,hexA(col,a*.55));gr.addColorStop(1,hexA(col,0));c.fillStyle=gr;c.fillRect(x-R,y-R,2*R,2*R)};
 g.fillStyle=th.base;g.fillRect(0,0,N,N);k.fillStyle='#000';k.fillRect(0,0,1008,1008);k.scale(14,14);if(q){q.fillStyle='#000';q.fillRect(0,0,1008,1008);q.scale(14,14)}
 for(let i=0;i<420;i++)blob(g,r()*N,r()*N,40+r()*260,th.alt[Math.floor(r()*4)],.18+r()*.3);
 // plaques de gravier
 for(let i=0;i<90;i++){const x=r()*72,y=r()*72,R=1+r()*4;blob(k,x,y,R,'#00ff00',.9);blob(g,x*S,y*S,R*S,th.rock[0],.35)}
 for(let i=0;i<NN;i++)if(G.terr[i]===1){const x=i%MW+.5,y=(i/MW|0)+.5;blob(k,x,y,2.1,'#00ff00',.8);blob(g,x*S,y*S,2.1*S,th.rock[2],.34)}
 for(let i=0;i<NN;i++)if(G.cry0[i]>0){const x=i%MW+.5,y=(i/MW|0)+.5;blob(g,x*S,y*S,1.6*S,'#3a2a55',.2);blob(k,x,y,1.4,'#00ff00',.6)}
 // traces d'érosion
 g.lineCap='round';for(let i=0;i<70;i++){let x=r()*N,y=r()*N,a=r()*6.28;g.strokeStyle=hexA(th.rock[2],.1+r()*.12);g.lineWidth=1+r()*3;g.beginPath();g.moveTo(x,y);for(let j=0;j<9;j++){a+=(r()-.5)*.9;x+=Math.cos(a)*(14+r()*20);y+=Math.sin(a)*(14+r()*20);g.lineTo(x,y)}g.stroke()}
 if(G.riv){for(const p of G.riv){blob(g,(p[0]+.5)*S,(p[1]+.5)*S,4.3*S,th.bank,.3);blob(k,p[0]+.5,p[1]+.5,3.6,'#00ff00',.35)}if(q)for(const p of G.riv)blob(q,p[0]+.5,p[1]+.5,4.6,'#ff5a14',.1)}
 // routes
 const road=(c,sc,w,col)=>{c.strokeStyle=col;c.lineWidth=w*sc;c.lineJoin=c.lineCap='round';for(const p of G.roads){c.beginPath();p.forEach((v,i)=>i?c.lineTo((v[0]+.5)*sc,(v[1]+.5)*sc):c.moveTo((v[0]+.5)*sc,(v[1]+.5)*sc));c.stroke()}};
 road(g,S,3.5,hexA(th.rock[2],.22));road(g,S,3.0,hexA(th.rock[2],.3));road(g,S,2.5,th.road);road(k,1,2.5,'#ff0000');
 g.save();g.globalAlpha=.5;road(g,S,2.28,th.line);g.restore();road(g,S,2.14,th.road);
 g.setLineDash([S*.9,S*.8]);road(g,S,.1,hexA(th.line,.7));g.setLineDash([]);
 for(const p of G.roads)for(let i=0;i<p.length;i++)if(r()<.75){const x=p[i][0]+.5+(r()-.5)*2.8,y=p[i][1]+.5+(r()-.5)*2.8,R=.25+r()*.9;if(r()<.5)blob(g,x*S,y*S,R*S,th.base,.5);else blob(g,x*S,y*S,R*S,'#15171a',.3)}
 // dalles des bases
 for(const h of G.ents.filter(e=>e.k==='hq')){const cx=h.x/T,cy=h.y/T,R=7.6,oc=(c,sc,R)=>{c.beginPath();for(let i=0;i<8;i++){const a=(i+.5)*Math.PI/4;c.lineTo((cx+Math.cos(a)*R)*sc,(cy+Math.sin(a)*R)*sc)}c.closePath()};
  oc(g,S,R+.5);g.fillStyle=hexA(th.rock[2],.35);g.fill();oc(g,S,R);g.fillStyle=th.pad;g.fill();oc(k,1,R);k.fillStyle='#ff0000';k.fill();
  oc(g,S,R-.45);g.strokeStyle=hexA(th.line,.75);g.lineWidth=S*.12;g.stroke();
  for(let i=0;i<46;i++){const a=r()*6.28,d=r()*R;blob(g,(cx+Math.cos(a)*d)*S,(cy+Math.sin(a)*d)*S,S*(.3+r()*1.6),r()<.45?th.base:'#17191c',.22)}
  g.save();g.translate(cx*S,(cy+3.6)*S);g.fillStyle=hexA(h.team?'#c23b3b':'#2f8fc4',.75);g.font=`800 ${S*1.5}px Saira Condensed,sans-serif`;g.textAlign='center';g.fillText(h.team?'R-09':'WX-01',0,S*.5);g.restore();
  for(const s of [-1,1])for(let i=0;i<7;i++){g.fillStyle=i%2?'#1c1d1f':th.line;g.globalAlpha=.7;g.fillRect((cx+s*5.6-.25)*S,(cy-1.75+i*.5)*S,S*.5,S*.5);g.globalAlpha=1}
 }
 if(q){for(const h of G.ents.filter(e=>e.k==='hq'))for(let i=0;i<16;i++){const a=i*Math.PI/8,x=h.x/T+Math.cos(a)*6.6,y=h.y/T+Math.sin(a)*6.6;blob(q,x,y,.3,h.team?'#ff5a4a':'#ffd9a0',.7)}
  for(const p of G.roads)for(let i=6;i<p.length;i+=9){blob(q,p[i][0]+.5,p[i][1]+.5,2.6,'#8a5a1c',.33)}}
 // cratères anciens
 for(let i=0;i<34;i++){const x=r()*N,y=r()*N,R=S*(.35+r()*.9);blob(g,x,y,R*1.7,'#1a1512',.32);blob(g,x-R*.15,y-R*.15,R*.7,'#0f0d0c',.35)}
 const tx=(c,srgb,flip)=>{const t=new THREE.CanvasTexture(c);if(srgb)t.colorSpace=THREE.SRGBColorSpace;t.flipY=flip;t.anisotropy=Math.min(8,R3.capabilities.getMaxAnisotropy());return t};
 return[tx(b,true,true),tx(kc,false,false),ec?tx(ec,true,true):null];
}
/* cours d'eau et coulées de lave */
const liqT={value:0};
function buildRiver(th){
 if(!G.riv)return;const R=G.riv,C=[-1,-.6,-.2,.2,.6,1],p=[],ed=[],ix=[],nr=[];R.forEach((v,i)=>{const a=R[Math.max(0,i-1)],b=R[Math.min(R.length-1,i+1)],dx=b[0]-a[0],dy=b[1]-a[1],l=Math.hypot(dx,dy)||1;for(const c of C){p.push(v[0]+.5-dy/l*c*2.75,.03,v[1]+.5+dx/l*c*2.75);ed.push(c);nr.push(0,1,0)}if(i)for(let j=0;j<5;j++){const o=(i-1)*6+j;ix.push(o,o+6,o+1,o+1,o+6,o+7)}});
 const g=new THREE.BufferGeometry();g.setAttribute('position',new THREE.Float32BufferAttribute(p,3));g.setAttribute('normal',new THREE.Float32BufferAttribute(nr,3));g.setAttribute('ed',new THREE.Float32BufferAttribute(ed,1));g.setIndex(ix);
 const lv=th.liq==='lave',m=fogify(new THREE.MeshStandardMaterial({roughness:lv?.9:.09,metalness:0,transparent:true,depthWrite:false,side:THREE.DoubleSide,envMapIntensity:lv?.3:1.5})),base=m.onBeforeCompile;m.userData={own:1};m.customProgramCacheKey=()=>'liq'+th.liq;
 m.onBeforeCompile=sh=>{base(sh);sh.uniforms.uDetail={value:detailT};sh.uniforms.uT=liqT;sh.vertexShader='attribute float ed;varying float vEd;\n'+sh.vertexShader.replace('#include <begin_vertex>','#include <begin_vertex>\nvEd=ed;');
  sh.fragmentShader='uniform sampler2D uDetail;uniform float uT;varying float vEd;\n'+sh.fragmentShader.replace('#include <map_fragment>',`vec2 lp=vFogW;float n1=texture2D(uDetail,lp*.1+vec2(uT*${lv?'.005,uT*.006':'.015,uT*.019'})).g,n2=texture2D(uDetail,lp.yx*.16-vec2(uT*${lv?'.004,uT*.003':'.017,uT*.01'})).r,n3=texture2D(uDetail,lp*.31).g;float le=abs(vEd)+(n3-.45)*.2;
`+(lv?`float hot=(1.-smoothstep(.27,.47,n1*.62+n2*.38))*(1.-smoothstep(.55,.98,le));float ember=1.-smoothstep(.62,.98,le);diffuseColor=vec4(vec3(.05,.035,.03)*(.5+n3),1.-smoothstep(.86,1.,le));`
   :`float dp=1.-smoothstep(.3,.95,le);float foam=smoothstep(.76,.86,le+(n1-.45)*.16)*(1.-smoothstep(.9,1.,le));diffuseColor=vec4(mix(mix(vec3(.17,.29,.21),vec3(.012,.085,.1),dp),vec3(.62,.68,.62),foam*.45),(1.-smoothstep(.86,1.,le))*.95);`))
   .replace('#include <normal_fragment_maps>',lv?'':'normal=normalize((viewMatrix*vec4(normalize(vec3((n1-.42)*.42,1.,(n2-.5)*.42)),0.)).xyz);')
   .replace('#include <emissivemap_fragment>',lv?'totalEmissiveRadiance=mix(vec3(.42,.035,.0)*ember*(1.-n3*.8),vec3(2.6,.62,.07),hot)*(.9+.1*sin(uT*1.3+lp.x));':'')};
 const me=new THREE.Mesh(g,m);me.receiveShadow=!lv;me.renderOrder=1;world.add(me);
 for(const [a,b] of G.bridges){const L=Math.hypot(b[0]-a[0],b[1]-a[1])+1.6,q=MB(),n=Math.round(L/.8);
  q.box(L,.09,3.1,0,.005,0,'#77756f').box(L,.012,2.4,0,.052,0,'#4d4b48');for(let i=0;i<n;i++)q.box(.03,.014,2.4,-L/2+(i+.5)*L/n,.054,0,'#343331');
  for(const s of [-1,1]){q.box(L,.13,.16,0,.1,s*1.5,'#8d8c86').box(L,.022,.03,0,.36,s*1.5,'#8f9293').box(L,.016,.02,0,.26,s*1.5,'#8f9293');for(let i=0;i<=n;i++)q.box(.03,.22,.03,-L/2+i*L/n*.98+.04,.26,s*1.5,'#6e7169');for(const e of [-1,1])q.box(.34,.42,.34,e*(L/2-.17),.2,s*1.55,'#8f8c82').box(.36,.05,.36,e*(L/2-.17),.43,s*1.55,'#b98b2c')}
  const o=new THREE.Mesh(q.done().hull,propMat);o.position.set((a[0]+b[0])/2+.5,0,(a[1]+b[1])/2+.5);o.rotation.y=-Math.atan2(b[1]-a[1],b[0]-a[0]);o.castShadow=o.receiveShadow=true;world.add(o)}
}
/* relief : maillage continu, falaises aux tuiles bloquées */
function buildCliffs(th){
 const M=11,Q=3,n=(MW+2*M)*Q+1,H=new Float32Array(n*n).fill(-1),nf=noiseField(128,seed%9973+3,[4,8,16,32]),ns=(x,z)=>{x=((x*7)%128+128)%128;z=((z*7)%128+128)%128;const a=x|0,b=z|0,u=x-a,v=z-b,g=(i,j)=>nf[(j&127)*128+(i&127)];return(g(a,b)*(1-u)+g(a+1,b)*u)*(1-v)+(g(a,b+1)*(1-u)+g(a+1,b+1)*u)*v};
 const solid=(x,y)=>inb(x,y)?(G.terr[y*MW+x]===1?1:0):1,W2=MW+2*M,dist=new Float32Array(W2*W2);
 for(let y=0;y<W2;y++)for(let x=0;x<W2;x++)dist[y*W2+x]=solid(x-M,y-M)?9:0;
 for(let k=0;k<5;k++){const o=dist.slice();for(let y=0;y<W2;y++)for(let x=0;x<W2;x++)if(o[y*W2+x]){let m=9;for(let dy=-1;dy<=1;dy++)for(let dx=-1;dx<=1;dx++){const X=x+dx,Y=y+dy;if(X>=0&&Y>=0&&X<W2&&Y<W2)m=Math.min(m,o[Y*W2+X]+Math.hypot(dx,dy))}dist[y*W2+x]=Math.min(o[y*W2+x],m)}}
 const D=(x,z)=>{x=clamp(x-.5+M,0,W2-1.01);z=clamp(z-.5+M,0,W2-1.01);const a=x|0,b=z|0,u=x-a,v=z-b,g=(i,j)=>Math.min(dist[j*W2+i],5);return(g(a,b)*(1-u)+g(a+1,b)*u)*(1-v)+(g(a,b+1)*(1-u)+g(a+1,b+1)*u)*v};
 const pos=[],col=[],idx=[],id=new Int32Array(n*n).fill(-1),c1=new THREE.Color(th.rock[0]),c2=new THREE.Color(th.rock[1]),c3=new THREE.Color(th.rock[2]),cp=new THREE.Color(th.cap),c=new THREE.Color();
 for(let j=0;j<n;j++)for(let i=0;i<n;i++){const x=i/Q-M,z=j/Q-M,d=D(x,z);if(d<=.02)continue;const nn=ns(x*.6,z*.6),n2=ns(x*2.1+9,z*2.1);const e=clamp((d-.32)/.55,0,1),st=e*e*(3-2*e);let h=st*(.75+nn*1.15+n2*.4)+Math.max(0,d-1)*(.28+nn*.35);h=h*.7+Math.round(h*3.2)/3.2*.3;H[j*n+i]=Math.max(-.12,h-.06)}
 const need=(i,j)=>H[j*n+i]>-.5;
 const V=(i,j)=>{const k=j*n+i;if(id[k]<0){id[k]=pos.length/3;const x=i/Q-M,z=j/Q-M,h=Math.max(H[k],-.15);pos.push(x+(ns(x*3,z*3)-.5)*.22,h,z+(ns(z*3+40,x*3)-.5)*.22);const g=(a,b)=>Math.max(0,H[clamp(b,0,n-1)*n+clamp(a,0,n-1)]),sl=Math.hypot(g(i+1,j)-g(i-1,j),g(i,j+1)-g(i,j-1))*Q/2,t=ns(x*1.3+5,z*1.3);c.copy(c1).lerp(t>.5?c2:c3,Math.abs(t-.5)*2.4);c.lerp(cp,clamp(1.05-sl*.8,0,1)*clamp(h*1.5,0,1)*(mapId===1?.95:.75));c.multiplyScalar(.55+.45*clamp(h*1.6,0,1));col.push(c.r,c.g,c.b)}return id[k]};
 for(let j=0;j<n-1;j++)for(let i=0;i<n-1;i++){if(!(need(i,j)||need(i+1,j)||need(i,j+1)||need(i+1,j+1)))continue;if(i/Q-M<-M+.1)continue;const a=V(i,j),b=V(i+1,j),d=V(i,j+1),e=V(i+1,j+1);if((i+j)&1)idx.push(a,d,b,b,d,e);else idx.push(a,d,e,a,e,b)}
 const g=new THREE.BufferGeometry();g.setAttribute('position',new THREE.Float32BufferAttribute(pos,3));g.setAttribute('color',new THREE.Float32BufferAttribute(col,3));g.setIndex(idx);g.computeVertexNormals();
 const m=new THREE.Mesh(g,rockMat);m.castShadow=m.receiveShadow=true;world.add(m);
}
function propInst(geo,mat,list,sh=true){if(!list.length||!geo)return;const im=new THREE.InstancedMesh(geo,mat,list.length);im.castShadow=im.receiveShadow=sh;list.forEach((o,i)=>{im.setMatrixAt(i,tmpM.compose(tmpP.set(o[0],o[4]||0,o[1]),tmpQ.setFromAxisAngle(tmpV.set(0,1,0),o[3]),tmpS.setScalar(o[2])));im.setColorAt(i,new THREE.Color().setScalar(.78+Math.random()*.4))});im.frustumCulled=false;world.add(im);props.push({im,list})}
function propHide(tx,ty,w,h){for(const p of props){let ch=0;p.list.forEach((o,i)=>{if(o[0]>tx-.4&&o[0]<tx+w+.4&&o[1]>ty-.4&&o[1]<ty+h+.4){p.im.setMatrixAt(i,tmpM.makeScale(0,0,0));ch=1}});if(ch)p.im.instanceMatrix.needsUpdate=true}}
function boulder(sd){const g=new THREE.IcosahedronGeometry(1,1),p=g.attributes.position,r=rngS(sd),mp={};for(let i=0;i<p.count;i++){const k=[p.getX(i),p.getY(i),p.getZ(i)].map(v=>v.toFixed(2)).join();const f=mp[k]||(mp[k]=.72+r()*.5);p.setXYZ(i,p.getX(i)*f,p.getY(i)*f*.72,p.getZ(i)*f)}g.computeVertexNormals();return g}
function ruinGeo(v){const b=MB(),r=rngS(17+v*31),wc=['#8d8a84','#77756f','#97948c'];
 const wall=(x,z,L,ax,h)=>{const n=Math.round(L/.24);for(let i=0;i<n;i++){const hh=h*(.35+.65*Math.abs(Math.sin(i*1.7+v)))*(.7+r()*.4);const p=-L/2+(i+.5)*L/n;b.box(ax?L/n+.01:.12,hh,ax?.12:L/n+.01,x+(ax?p:0),hh/2,z+(ax?0:p),wc[i%3])}};
 b.box(1.8,.06,1.8,0,.03,0,'#5e5c58');wall(0,-.8,1.7,1,1.5);wall(-.8,0,1.6,0,1.2);if(v%2)wall(.8,-.3,1,0,.7);else wall(.2,.8,1.1,1,.6);
 if(v>1){b.box(.9,.07,.8,-.35,.75,-.4,'#807d77',{rz:.12});b.cyl(.05,.05,1.6,.35,.8,-.35,'#5a4a3d',{seg:8})}
 for(let i=0;i<14;i++)b.box(.08+r()*.22,.06+r()*.14,.08+r()*.2,(r()-.5)*1.6,.08,(r()-.5)*1.6,wc[i%3],{ry:r()*3,rz:r()*.5});return b.done().hull}
function plantGeo(kind,v){const b=MB(),r=rngS(v*7+3);
 if(kind==='pine'){b.cyl(.04,.06,.3,0,.15,0,'#4a3527',{seg:6});for(let i=0;i<4;i++)b.cyl(.01,.34-i*.07,.36,0,.38+i*.2,0,i%2?'#1f4034':'#264a3a',{seg:7});b.cyl(.005,.12,.13,0,1.06,0,'#dfe8ee',{seg:7});return b.done().hull}
 if(kind==='cactus'){b.cyl(.06,.07,.7,0,.35,0,'#4c6b3c',{seg:8}).sph(.06,0,.7,0,'#4c6b3c').cyl(.04,.04,.22,.13,.36,0,'#557643',{rz:1.57,seg:7}).cyl(.04,.045,.28,.22,.48,0,'#557643',{seg:7}).cyl(.035,.035,.16,-.1,.26,0,'#557643',{rz:1.57,seg:7}).cyl(.035,.04,.2,-.17,.35,0,'#557643',{seg:7});return b.done().hull}
 if(kind==='palm'){let x=0;for(let i=0;i<5;i++){b.cyl(.036-i*.003,.042-i*.003,.26,x,.13+i*.24,0,i%2?'#6b5638':'#5a472e',{seg:6,rz:-.08*i});x+=.025*i}for(let i=0;i<9;i++){const a=i*.7+r()*.3,C=Math.cos(a),D=Math.sin(a),c=['#4f7a34','#3f682c','#6a8f3c'][i%3];b.geo(new THREE.BoxGeometry(.36,.012,.1).translate(.18,0,0).rotateZ(.25),x,1.28,0,c,{ry:-a}).geo(new THREE.BoxGeometry(.34,.01,.07).translate(.17,0,0).rotateZ(-.62),x+C*.34,1.365,D*.34,c,{ry:-a})}return b.done().hull}
 if(kind==='jtree'){b.cyl(.05,.08,.7,0,.35,0,'#4f3f2b',{seg:7});for(let i=0;i<5;i++){const a=i*1.26;b.sph(.27+r()*.12,i?Math.cos(a)*.24:0,.8+r()*.22,i?Math.sin(a)*.24:0,['#3c6230','#4d7536','#2f5229'][i%3],{seg:7,seg2:5,sy:.75})}return b.done().hull}
 if(kind==='fern'){for(let i=0;i<9;i++){const a=i*.7+r();b.geo(new THREE.BoxGeometry(.2,.008,.05).translate(.1,0,0).rotateZ(.75+r()*.4),0,.01,0,['#5d8238','#47692f','#7d9445'][i%3],{ry:a})}return b.done().hull}
 if(kind==='burnt'){b.li(0,0,0,.05,.6,.02,.05,.03,'#211c1a',{seg:6}).li(.05,.6,.02,-.04,1,.05,.03,.012,'#2a2320',{seg:5});for(let i=0;i<4;i++){const a=i*1.7+v;b.li(.04,.45+i*.12,.02,Math.cos(a)*.28,.7+i*.13,Math.sin(a)*.28,.018,.006,'#2a2320',{seg:5})}return b.done().hull}
 if(kind==='basalt'){for(let i=0;i<9;i++){const a=i*2.4,d=i?.14+.05*(i%4):0,h=.95-d*2+r()*.25;b.cyl(.085,.088,h,Math.cos(a)*d,h/2,Math.sin(a)*d,['#37302f','#453b39','#2b2526'][i%3],{seg:6,rz:.04})}return b.done().hull}
 if(kind==='spire'){let y=0;const w=[.34,.27,.31,.22,.25,.3,.2];for(let i=0;i<7;i++){const h=.18+r()*.14;b.cyl(w[i]*(.9+r()*.15),w[i]*(1+r()*.12),h,(r()-.5)*.06,y+h/2,(r()-.5)*.06,['#a4583a','#c27a52','#7f3f29'][i%3],{seg:9});y+=h*.96}return b.done().hull}
 if(kind==='bush'){for(let i=0;i<9;i++){const a=r()*6.28,t=.3+r()*.5;b.box(.018,.24+r()*.14,.018,Math.cos(a)*.07,.11,Math.sin(a)*.07,i%2?'#8a7a48':'#6f6a3c',{rx:Math.sin(a)*t,rz:-Math.cos(a)*t})}return b.done().hull}
 if(kind==='crate'){const C=['#7a4a2a','#3d5a66','#6b6440'][v%3];b.box(1.15,.5,.5,0,.25,0,C);for(let i=0;i<8;i++)b.box(.025,.44,.52,-.5+i*.143,.25,0,C);if(v%2)b.box(1.15,.5,.5,.12,.76,.03,'#55595d',{ry:.12});return b.done().hull}
 if(kind==='barrel'){for(let i=0;i<4;i++)b.cyl(.09,.09,.24,(i%2)*.2-.1,.12,(i>>1)*.2-.1,i%3?'#566066':'#9a5a24',{seg:12});return b.done().hull}
 return null}
function buildWorld(){
 const th=MAPS[mapId];if(world){scene.remove(world);world.traverse(o=>{if(o.isInstancedMesh)o.dispose();if(o.geometry&&!o.userData.keep)o.geometry.dispose();const m=o.material;if(m&&m.userData.own){for(const k of ['map','emissiveMap'])if(m[k])m[k].dispose();if(m.userData.mask)m.userData.mask.dispose();m.dispose();const i=MATS.indexOf(m);if(i>=0)MATS.splice(i,1)}})}
 for(const v of views.values())if(v.holo)scene.remove(...v.holo);views.clear();props=[];
 world=new THREE.Group();scene.add(world);if(!detailT)detailT=makeDetail();
 if(!rockMat){const tri=f=>'uniform sampler2D uDetail;varying vec3 vOP;varying vec3 vON;\n'+f.replace('#include <map_fragment>','#include <map_fragment>\nvec3 bw=pow(abs(vON),vec3(3.));bw/=(bw.x+bw.y+bw.z+1e-4);float dt=texture2D(uDetail,vOP.zy*.4).g*bw.x+texture2D(uDetail,vOP.xz*.35).g*bw.y+texture2D(uDetail,vOP.xy*.4).g*bw.z;float d2=texture2D(uDetail,vec2(vOP.x+vOP.z,vOP.y*2.4)*.13).g;diffuseColor.rgb*=mix(.35,1.55,dt*.65+d2*.35);'),vv=v=>'varying vec3 vOP;varying vec3 vON;\n'+v.replace('#include <begin_vertex>','#include <begin_vertex>\nvOP=position;vON=normal;');
  rockMat=wrapMat(new THREE.MeshStandardMaterial({vertexColors:true,roughness:.95,metalness:0,envMapIntensity:.3}),'rock',{uDetail:detailT},vv,tri);
  propMat=fogify(new THREE.MeshStandardMaterial({vertexColors:true,roughness:.88,metalness:.05,envMapIntensity:.3}))}
 // ambiance
 sun.color.set(th.sun[0]);sun.intensity=th.sun[1];hemi.color.set(th.sky[0]);hemi.groundColor.set(th.sky[1]);hemi.intensity=th.sky[2];rimL.color.set(th.rim[0]);rimL.intensity=th.rim[1];scene.fog.color.set(th.fog);scene.environmentIntensity=th.night?.22:.4;
 {const c=document.createElement('canvas');c.width=4;c.height=256;const x=c.getContext('2d'),g=x.createLinearGradient(0,0,0,256);g.addColorStop(0,th.bg[0]);g.addColorStop(.5,th.bg[1]);g.addColorStop(1,th.fog);x.fillStyle=g;x.fillRect(0,0,4,256);const t=new THREE.CanvasTexture(c);t.colorSpace=THREE.SRGBColorSpace;t.mapping=THREE.EquirectangularReflectionMapping;if(scene.background&&scene.background.dispose)scene.background.dispose();scene.background=t}
 const [map,mask,em]=paintGround(th),gmat=groundMat(th,map,mask,em);gmat.userData={own:1,mask};
 const gm=new THREE.Mesh(new THREE.PlaneGeometry(MW,MH).rotateX(-Math.PI/2).translate(MW/2,0,MH/2),gmat);gm.receiveShadow=true;world.add(gm);
 const omat=fogify(new THREE.MeshStandardMaterial({color:th.rock[2],roughness:1}));omat.userData={own:1};const om=new THREE.Mesh(new THREE.PlaneGeometry(700,700).rotateX(-Math.PI/2).translate(MW/2,-.2,MH/2),omat);world.add(om);
 buildCliffs(th);buildRiver(th);
 // décor
 const r=rngS(seed%7919+13),free=(x,z)=>{const i=Math.floor(z)*MW+Math.floor(x);return x>0&&z>0&&x<MW&&z<MH&&!G.terr[i]&&!G.cry0[i]&&!G.occ[i]},near=(x,z)=>{for(let dy=-1;dy<=1;dy++)for(let dx=-1;dx<=1;dx++){const X=Math.floor(x)+dx,Y=Math.floor(z)+dy;if(inb(X,Y)&&G.terr[Y*MW+X]===1)return true}return false},rd=(x,z)=>{let m=99;for(const p of G.roads)for(let i=0;i<p.length;i+=2)m=Math.min(m,Math.hypot(p[i][0]+.5-x,p[i][1]+.5-z));return m},hq=G.ents.filter(e=>e.k==='hq'),fb=(x,z)=>hq.every(h=>Math.hypot(h.x/T-x,h.y/T-z)>8.4);
 const scat=(n,cond,s0,s1)=>{const l=[];for(let i=0;i<n*14&&l.length<n;i++){const x=r()*MW,z=r()*MH;if(free(x,z)&&fb(x,z)&&cond(x,z))l.push([x,z,s0+r()*(s1-s0),r()*6.28])}return l};
 const rc=new THREE.Color(th.rock[1]);for(let i=0;i<3;i++){const g=boulder(3+i*5),n=g.attributes.position.count,c=new Float32Array(n*3);for(let j=0;j<n;j++){c[j*3]=rc.r;c[j*3+1]=rc.g;c[j*3+2]=rc.b}g.setAttribute('color',new THREE.BufferAttribute(c,3));propInst(g,rockMat,scat(70,near,.1,.36).concat(scat(45,(x,z)=>rd(x,z)>1.6,.04,.13)))}
 const K={desert:[['cactus',46,.8,1.3],['bush',150,.8,1.7]],glacier:[['pine',240,.8,1.6],['bush',30,.7,1]],canyon:[['spire',26,.9,1.9],['bush',110,.8,1.5],['cactus',16,.7,1.1]],jungle:[['palm',150,.85,1.4],['jtree',120,.8,1.5],['fern',260,.8,1.7]],caldera:[['basalt',60,.8,1.7],['burnt',50,.8,1.3]],neon:[['crate',34,.85,1],['barrel',50,.9,1.2],['bush',50,.8,1.3]]}[th.plant];
 for(const [k,n,a,b] of K)for(let v=0;v<2;v++)propInst(plantGeo(k,v+1),propMat,scat(n>>1,['pine','jtree','spire','basalt'].includes(k)?((x,z)=>near(x,z)||(rd(x,z)>4&&Math.sin(x*.5)+Math.cos(z*.6)>.9)):k==='crate'||k==='barrel'?((x,z)=>{const d=rd(x,z);return d>2&&d<5}):((x,z)=>rd(x,z)>1.8),a,b));
 if(mapId===4){const l=[];for(let i=0;i<NN;i++)if(G.terr[i]===1&&r()<.3)l.push([i%MW+r(),(i/MW|0)+r(),1+r()*.6,r()*6,.6]);propInst(plantGeo('jtree',2),propMat,l)}
 if(mapId===1){const l=[];for(let i=0;i<NN;i++)if(G.terr[i]===1&&r()<.12)l.push([i%MW+r(),(i/MW|0)+r(),1+r()*.5,r()*6,.55]);propInst(plantGeo('pine',1),propMat,l)}
 for(let v=0;v<4;v++)propInst(ruinGeo(v),propMat,G.ruins.filter(o=>o[2]===v).map(o=>[o[0]+1,o[1]+1,1,Math.floor(r()*4)*Math.PI/2]));
 {const l=[];for(const p of G.roads)for(let i=8,s=1;i<p.length-1;i+=11,s=-s){const dx=p[i+1][0]-p[i][0],dy=p[i+1][1]-p[i][1],L=Math.hypot(dx,dy)||1,x=p[i][0]+.5-dy/L*1.6*s,z=p[i][1]+.5+dx/L*1.6*s;if(free(x,z)&&fb(x,z))l.push([x,z,1,Math.atan2(dx*s,dy*s)*1-Math.PI/2+Math.PI])}
  const b=MB().cyl(.025,.04,1.3,0,.65,0,'#565b60',{seg:7}).box(.4,.03,.05,.17,1.29,0,'#565b60').box(.16,.03,.08,.33,1.27,0,'#3a3e42').gbox(.13,.012,.06,.33,1.25,0,'#ffc36b',th.night?5:1.2).done();propInst(b.hull,propMat,l);propInst(b.glow,glowMat,l,false)}
 // marques au sol persistantes
 const mkDecal=(n,tex,op)=>{const m=fogify(new THREE.MeshBasicMaterial({map:tex,transparent:true,opacity:op,depthWrite:false,color:'#000000'}));m.userData={own:1};const im=new THREE.InstancedMesh(new THREE.PlaneGeometry(1,1).rotateX(-Math.PI/2),m,n);im.count=0;im.frustumCulled=false;im.renderOrder=1;world.add(im);return im};
 const sc=radTex([[0,'rgba(0,0,0,.9)'],[.45,'rgba(0,0,0,.6)'],[.8,'rgba(0,0,0,.15)'],[1,'rgba(0,0,0,0)']]);
 const tc=document.createElement('canvas');tc.width=32;tc.height=32;const tx=tc.getContext('2d');tx.fillStyle='rgba(0,0,0,.75)';for(let i=0;i<4;i++)for(const y of [2,22])tx.fillRect(i*8+1,y,5,8);
 scorchM=mkDecal(110,sc,.75);trackM=mkDecal(700,new THREE.CanvasTexture(tc),.33);scI=trI=0;
 buildCrystals();
}
function decal(im,i,x,z,sx,sz,a,y){im.setMatrixAt(i,tmpM.compose(tmpP.set(x,y,z),tmpQ.setFromAxisAngle(tmpV.set(0,1,0),a),tmpS.set(sx,1,sz)));im.instanceMatrix.needsUpdate=true}
function addScorch(x,y,s){if(!scorchM)return;const n=110;decal(scorchM,scI%n,x/T,y/T,s,s,Math.random()*6,.016+(scI%9)*.0006);scI++;scorchM.count=Math.min(n,scI)}
function addTrack(x,y,w,a){if(!trackM)return;const n=700;decal(trackM,trI%n,x/T,y/T,.5,w,-a,.012);trI++;trackM.count=Math.min(n,trI)}
function buildCrystals(){
 cryTiles=[];cryInst=[];for(let i=0;i<NN;i++)if(G.cry0[i]>0)cryTiles.push(i);const c=new THREE.Color();
 const g0=new THREE.CylinderGeometry(.62,1,1.5,6,1);const g1=new THREE.ConeGeometry(.62,.6,6,1).translate(0,1.05,0);const sg=mergeGeometries([g0.toNonIndexed(),g1.toNonIndexed()]);
 const cm=fogify(new THREE.MeshStandardMaterial({color:'#a98be8',emissive:'#6a35d8',emissiveIntensity:MAPS[mapId].night?1.9:1.1,roughness:.12,metalness:.1,flatShading:true,envMapIntensity:1.6}));cm.userData={own:1};
 cryMesh=new THREE.InstancedMesh(sg,cm,cryTiles.length*4);cryMesh.castShadow=true;cryMesh.frustumCulled=false;
 for(const t of cryTiles){const x=t%MW+.5+(Math.random()-.5)*.8,z=(t/MW|0)+.5+(Math.random()-.5)*.8,big=.55+Math.random()**2*1.25,n0=2+Math.floor(Math.random()*3);for(let s=0;s<4;s++){const a=s*2.1+Math.random(),d=s?.17+Math.random()*.13:0,sy=s>=n0?.001:((s?.13:.27)+Math.random()*.14)*big,w=(.04+sy*.17)*(s>=n0?.01:1);
  const q=new THREE.Quaternion().setFromEuler(new THREE.Euler(Math.sin(a)*(s?.45:.08),Math.random()*3,-Math.cos(a)*(s?.45:.08)));cryInst.push({t,p:new THREE.Vector3(x+Math.cos(a)*d,sy*.6,z+Math.sin(a)*d),q,s:new THREE.Vector3(w,sy,w)});cryMesh.setColorAt(cryInst.length-1,c.set(['#ffffff','#e6d8ff','#bfe9ff'][Math.floor(Math.random()*3)]))}}
 world.add(cryMesh);
 const gmx=fogify(new THREE.MeshBasicMaterial({map:radTex([[0,'rgba(255,255,255,1)'],[.4,'rgba(255,255,255,.35)'],[1,'rgba(255,255,255,0)']]),color:new THREE.Color('#7a3cff').multiplyScalar(MAPS[mapId].night?.13:.05),transparent:true,blending:THREE.AdditiveBlending,depthWrite:false,toneMapped:false}));gmx.userData={own:1};
 cryGlow=new THREE.InstancedMesh(new THREE.PlaneGeometry(1.9,1.9).rotateX(-Math.PI/2),gmx,cryTiles.length);cryGlow.frustumCulled=false;world.add(cryGlow);cryT=0;updCrystals();
}
