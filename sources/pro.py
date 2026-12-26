for n in ['wrapMat','groundMat','boulder','ruinGeo','plantGeo','propInst']: fn(n,'')
rep("/* relief : maillage continu, falaises aux tuiles bloquées */",open('pro_world.js').read()+"/* relief : maillage continu, falaises aux tuiles bloquées */")
i=js.index(" if(!rockMat){const tri=");j=js.index(" // ambiance",i)
js=js[:i]+""" if(!terT)terT=makeTer();if(!rockMat){rockMat=makeRock();plantMat=makePlant();
  propMat=fogify(new THREE.MeshStandardMaterial({vertexColors:true,roughness:.86,metalness:.06,envMapIntensity:.6}))}
 uTop.value.set(th.cap).lerp(new THREE.Color(th.base),.55);
"""+js[j:]
rep("scene.environmentIntensity=th.night?.22:.4;","buildSky(th);scene.environmentIntensity=th.night?1.05:.5;")
# falaises : corniches et fissures
rep("const M=11,Q=3,n=(MW+2*M)*Q+1","const M=11,Q=4,n=(MW+2*M)*Q+1")
rep("h=h*.7+Math.round(h*3.2)/3.2*.3;H[j*n+i]","{const q=h*1.9,f=q-Math.floor(q),tr=(Math.floor(q)+Math.min(1,Math.pow(f,3.2)*1.3))/1.9;h=h*.42+tr*.58;const ck=ns(x*2.7+31,z*2.7+5);h-=Math.max(0,.36-ck)*1.1*st*(1-clamp(d-1.4,0,1)*.6);h+=(ns(x*5,z*5)-.5)*.14*st}H[j*n+i]")
rep("pos.push(x+(ns(x*3,z*3)-.5)*.22,h,z+(ns(z*3+40,x*3)-.5)*.22)","pos.push(x+(ns(x*3,z*3)-.5)*.34+(ns(x*7+3,z*7)-.5)*.12,h,z+(ns(z*3+40,x*3)-.5)*.34+(ns(z*7,x*7+8)-.5)*.12)")
# végétation et objets
i=js.index(" const K={desert:[[");j=js.index("[th.plant];",i)+len("[th.plant];")
js=js[:i]+""" const K={desert:[['cactus',54,.8,1.35],['bush',170,.8,1.6],['dry',420,.8,1.7]],glacier:[['pine',260,.85,1.7],['dry',160,.6,1.1]],canyon:[['spire',34,.9,2],['bush',130,.8,1.5],['cactus',22,.7,1.15],['dry',260,.7,1.4]],jungle:[['palm',100,.9,1.45],['jtree',95,.85,1.5],['fern',220,.9,1.8],['grass',560,.8,1.7]],caldera:[['basalt',70,.8,1.7],['burnt',64,.85,1.5]],neon:[['crate',36,.85,1],['barrel',50,.9,1.2],['weed',380,.8,1.6]]}[th.plant];"""+js[j:]
rep("k==='crate'||k==='barrel'?((x,z)=>{const d=rd(x,z);return d>2&&d<5})","k==='crate'?((x,z)=>{const d=rd(x,z);return d>2.2&&d<5&&near(x,z)||d>2.2&&d<3.4}):k==='barrel'?((x,z)=>{const d=rd(x,z);return d>2&&d<5})")
rep(" for(let v=0;v<4;v++)propInst(ruinGeo(v)",""" {const mid=(x,z)=>hq.every(h=>Math.hypot(h.x/T-x,h.y/T-z)>13),edge=(x,z)=>{const d=rd(x,z);return d>1.7&&d<2.3&&mid(x,z)};
  propInst(plantGeo('hedge',1),propMat,scat(22,edge,.8,1));propInst(plantGeo('barrier',1),propMat,scat(9,edge,.85,1));propInst(plantGeo('barrier',2),propMat,scat(8,(x,z)=>rd(x,z)>3&&mid(x,z),.85,1));
  propInst(plantGeo('bags',1),propMat,scat(14,(x,z)=>rd(x,z)>1.9&&rd(x,z)<4&&mid(x,z),.9,1.1));propInst(plantGeo('mast',1),propMat,scat(5,near,.95,1.15));
  const wr=scat(12,(x,z)=>rd(x,z)>1.9&&(near(x,z)||rd(x,z)<3)&&mid(x,z),1.55,1.62);propInst(wreckGeo('light',0,3),propMat,wr.slice(0,4));propInst(wreckGeo('plasma',1,8),propMat,wr.slice(4,8));propInst(wreckGeo('apc',0,5),propMat,wr.slice(8));th._wr=wr}
 for(let v=0;v<4;v++)propInst(ruinGeo(v)""")
rep(",near,.1,.36).concat(scat(45,(x,z)=>rd(x,z)>1.6,.04,.13))",",near,.1,.44).concat(scat(70,(x,z)=>rd(x,z)>1.6,.035,.15))") if ",near,.1,.36).concat(scat(45,(x,z)=>rd(x,z)>1.6,.04,.13))" in js else None
rep("scorchM=mkDecal(110,sc,.75);trackM=mkDecal(700,new THREE.CanvasTexture(tc),.33);scI=trI=0;","scorchM=mkDecal(110,sc,.75);trackM=mkDecal(700,new THREE.CanvasTexture(tc),.33);scI=trI=0;for(const w of th._wr||[])addScorch(w[0]*T,w[1]*T,2.3);")
# route : traces de pneus, fissures, rustines ; dalles : joints, taches
rep(" // dalles des bases",""" {const off=(o,w,c)=>{g.strokeStyle=c;g.lineWidth=w*S;g.lineCap='butt';for(const p of G.roads){g.beginPath();for(let i=0;i<p.length;i++){const a=p[Math.max(0,i-1)],e=p[Math.min(p.length-1,i+1)],dx=e[0]-a[0],dy=e[1]-a[1],l=Math.hypot(dx,dy)||1,X=(p[i][0]+.5-dy/l*o)*S,Y=(p[i][1]+.5+dx/l*o)*S;i?g.lineTo(X,Y):g.moveTo(X,Y)}g.stroke()}};
  for(const o of [-.78,-.36,.36,.78])off(o,.2,'rgba(12,13,15,.16)');
  for(const p of G.roads)for(let i=2;i<p.length-2;i++){const x=(p[i][0]+.5)*S,y=(p[i][1]+.5)*S;if(r()<.1){g.save();g.translate(x+(r()-.5)*S,y+(r()-.5)*S);g.rotate(Math.atan2(p[i+1][1]-p[i][1],p[i+1][0]-p[i][0]));g.fillStyle=r()<.6?'rgba(14,15,17,.34)':'rgba(170,165,155,.1)';g.fillRect(-S*.4,-S*.24,S*(.5+r()*.7),S*(.3+r()*.3));g.restore()}
   if(r()<.3){let X=x+(r()-.5)*S*1.8,Y=y+(r()-.5)*S*1.8,a=r()*6.28;g.strokeStyle='rgba(8,9,10,.5)';g.lineWidth=1.1;g.beginPath();g.moveTo(X,Y);for(let j=0;j<7;j++){a+=(r()-.5)*1.3;X+=Math.cos(a)*S*.17;Y+=Math.sin(a)*S*.17;g.lineTo(X,Y)}g.stroke()}}}
 // dalles des bases""")
rep("g.fillStyle=th.pad;g.fill();oc(k,1,R)","""g.fillStyle=th.pad;g.fill();g.save();g.clip();for(let a=-4;a<4;a++)for(let e=-4;e<4;e++){const X=(cx+a*1.9)*S,Y=(cy+e*1.9)*S,q=1.9*S;g.fillStyle=r()<.5?`rgba(0,0,0,${r()*.1})`:`rgba(255,250,235,${r()*.075})`;g.fillRect(X,Y,q,q);g.fillStyle='rgba(10,11,12,.42)';g.fillRect(X,Y,q,1.6);g.fillRect(X,Y,1.6,q);g.fillStyle='rgba(255,250,235,.13)';g.fillRect(X,Y+2.4,q,1.2);g.fillRect(X+2.4,Y,1.2,q);if(r()<.4){let u=X+r()*q,w=Y+r()*q,z=r()*6.28;g.strokeStyle='rgba(12,12,13,.45)';g.lineWidth=1;g.beginPath();g.moveTo(u,w);for(let j=0;j<8;j++){z+=(r()-.5)*1.4;u+=Math.cos(z)*7;w+=Math.sin(z)*7;g.lineTo(u,w)}g.stroke()}}g.restore();oc(g,S,R);oc(k,1,R)""")
# étalonnage des couleurs
rep("smaaP=new SMAAPass(4,4);composer.addPass(smaaP);","""smaaP=new SMAAPass(4,4);composer.addPass(smaaP);
 gradeP=new ShaderPass({uniforms:{tDiffuse:{value:null},px:{value:new THREE.Vector2()},sat:{value:1.12},tl:{value:new THREE.Vector3(1,1,1)},th:{value:new THREE.Vector3(1,1,1)}},vertexShader:'varying vec2 vU;void main(){vU=uv;gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);}',
  fragmentShader:'uniform sampler2D tDiffuse;uniform vec2 px;uniform float sat;uniform vec3 tl,th;varying vec2 vU;void main(){vec3 c=texture2D(tDiffuse,vU).rgb;vec3 n=(texture2D(tDiffuse,vU+vec2(px.x,0.)).rgb+texture2D(tDiffuse,vU-vec2(px.x,0.)).rgb+texture2D(tDiffuse,vU+vec2(0.,px.y)).rgb+texture2D(tDiffuse,vU-vec2(0.,px.y)).rgb)*.25;c+=clamp((c-n)*.55,-.07,.07);float l=dot(c,vec3(.299,.587,.114));c=mix(vec3(l),c,sat);c*=mix(tl,th,smoothstep(.1,.75,l));c=clamp(c,0.,1.);c=mix(c,c*c*(3.-2.*c),.2);vec2 d=vU-.5;c*=1.-dot(d,d)*.34;gl_FragColor=vec4(c,1.);}'});composer.addPass(gradeP);""")
rep("let camKey='';","let camKey='',gradeP=null;")
rep("composer.setSize(W,H);","composer.setSize(W,H);if(gradeP)gradeP.uniforms.px.value.set(1/(W*R3.getPixelRatio()),1/(H*R3.getPixelRatio()));")
rep("buildSky(th);scene.","buildSky(th);if(gradeP){const u=gradeP.uniforms,G0={desert:[[.95,.98,1.1],[1.02,1.,.98],.93],glacier:[[.92,.98,1.12],[1.02,1.01,1.],1.02],neon:[[1.22,1.22,1.25],[1.12,1.08,1.],.88],canyon:[[.95,.97,1.1],[1.03,1.02,1.02],.8],jungle:[[.94,1.,1.06],[1.03,1.01,.97],.98],caldera:[[1.12,1.1,1.16],[1.05,1.,.95],1.05]}[th.plant];u.tl.value.set(...G0[0]);u.th.value.set(...G0[1]);u.sat.value=G0[2]}scene.")
# fumée : vraies volutes
rep("function mkPoints(n,add){","""let puffT=null;function puffTex(){if(puffT)return puffT;const N=128,D=new Uint8Array(N*N*4),a=noiseField(N,61,[3,6,12,24]);const h=(x,y)=>{const u=(x-63.5)/63.5,v=(y-63.5)/63.5,q=Math.max(0,1-u*u-v*v);return q*(.45+a[(y&127)*N+(x&127)]*1.1)};for(let y=0;y<N;y++)for(let x=0;x<N;x++){const i=(y*N+x)*4,k=h(x,y),gx=h(x+3,y)-h(x-3,y),gy=h(x,y+3)-h(x,y-3),l=clamp(.62+(gx+gy)*1.5+(1-y/N)*.25,0,1);D[i]=l*255;D[i+3]=clamp((k-.16)*1.55,0,1)*255}puffT=new THREE.DataTexture(D,N,N,THREE.RGBAFormat);puffT.magFilter=puffT.minFilter=THREE.LinearFilter;puffT.needsUpdate=true;return puffT}
function mkPoints(n,add){""")
rep("uniforms:{uScale:{value:500},uFog:{value:fogTex}}","uniforms:{uScale:{value:500},uFog:{value:fogTex},uP:{value:puffTex()}}")
rep("attribute float size;attribute float alpha;attribute vec3 col;varying vec3 vC;","attribute float size;attribute float alpha;attribute vec3 col;varying vec3 vC;varying float vR;")
rep("vC=col;vA=alpha*","vR=fract(sin(col.r*91.7+size*7.1)*43.7)*.6+position.x*1.3+position.z*1.7;vC=col;vA=alpha*")
rep("'varying vec3 vC;varying float vA;void main(){vec2 d=gl_PointCoord-.5;float r=dot(d,d)*4.;if(r>1.)discard;gl_FragColor=vec4(vC,(1.-r)*vA*.75);}'","'uniform sampler2D uP;varying vec3 vC;varying float vA,vR;void main(){vec2 d=gl_PointCoord-.5;if(dot(d,d)>.25)discard;float s=sin(vR*.35),c=cos(vR*.35);vec4 p=texture2D(uP,mat2(c,s,-s,c)*d+.5);if(p.a*vA<.01)discard;gl_FragColor=vec4(vC*mix(.35,1.45,p.r),p.a*vA*.95);}'")
fn("boom","""function boom(x,y,s,c,a=4){
 if(a<20&&s>=.9&&R3&&!G.occ[clamp(Math.floor(y/T),0,MH-1)*MW+clamp(Math.floor(x/T),0,MW-1)])addScorch(x,y,s*1.1);
 G.fx.push({k:'f',x,y,a,r:30*s,c:0,l:.25,ml:.25});if(s>=.7)G.fx.push({k:'ring',x,y,r0:6,r1:42*s,c,l:.4,ml:.4});
 for(let i=0;i<9*s;i++)G.fx.push({k:'p',x,y,a,vx:(rnd()-.5)*300*s,vy:(rnd()-.5)*300*s,va:60+rnd()*130,c:rnd()<.5?c:'#fff1c2',l:.5,ml:.5,s:2});
 const n=Math.min(9,Math.round(4*s+1));for(let i=0;i<n;i++){const d=rnd()*6.28,q=rnd()*16*s,l=.38+rnd()*.3;G.fx.push({k:'s',x:x+Math.cos(d)*q*.5,y:y+Math.sin(d)*q*.5,a:a+rnd()*8*s,va:34+rnd()*26,vx:Math.cos(d)*q*4,vy:Math.sin(d)*q*4,l,ml:l,s:(7+rnd()*5)*Math.sqrt(s),c:i%3?'#ff7a2a':'#ffc45a'})}
 for(let i=0;i<n;i++){const l=1.1+rnd()*1.1;G.fx.push({k:'s',x:x+(rnd()-.5)*24*s,y:y+(rnd()-.5)*24*s,a:a+4,va:26+rnd()*18,vx:(rnd()-.5)*36,vy:(rnd()-.5)*36,l,ml:l,s:(8+rnd()*6)*Math.sqrt(s),c:i%2?'#2b2724':'#45403b'})}
 if(a<20&&s>=.7)for(let i=0;i<7*s;i++){const d=rnd()*6.28,q=60+rnd()*120*s;G.fx.push({k:'s',x,y,a:3,va:90+rnd()*110,vx:Math.cos(d)*q,vy:Math.sin(d)*q,l:.55,ml:.55,s:1.6+rnd()*1.6,c:'#1d1916'})}
 if(G.fx.length>600)G.fx.splice(0,G.fx.length-600);
}""")
ra("f.c==='#ff7a2a'?1.6:2.2","f.c==='#ff7a2a'||f.c==='#ffc45a'?3.4:2.2")
# peinture des unités : deux tons plus francs, camouflage net
rep("PNT=['#6d7165','#72644f'],PNT2=['#575c52','#5c5041']","PNT=['#7d8674','#94754f'],PNT2=['#616a5b','#6f5539']")
rep("cc*=mix(1.,.66,cm*(pnt+sft)*uCam*vDu.y);","cc*=mix(1.,.56,cm*(pnt+sft)*uCam*vDu.y);float c2m=smoothstep(.5,.53,texture2D(uDet,(vOP.zx*.9+vOP.yy*.5)*uDS*.17+.71).g)*(1.-cm);cc=mix(cc,cc*vec3(1.34,1.28,1.12),c2m*(pnt+sft)*uCam*vDu.y);")
rep("envMapIntensity:1.5}),{s:2.7","envMapIntensity:1.9}),{s:2.7")
# rotors flous, tuyères
rep("  if(m.rot)for(const r of m.rot)child(","  if(m.rot&&e.air){for(const r of m.rot)if(r[4]!==3){if(!r.R){r[0].hull.computeBoundingSphere();r.R=r[0].hull.boundingSphere.radius*2.02}if(!discG){discG=new THREE.CircleGeometry(.5,36).rotateX(-Math.PI/2);discX=new THREE.CircleGeometry(.5,30).rotateY(Math.PI/2);discZ=new THREE.CircleGeometry(.5,30);discM=discMat()}const g=r[4]===2?(r[0].hull.boundingBox||(r[0].hull.computeBoundingBox(),r[0].hull.boundingBox)).max.x-r[0].hull.boundingBox.min.x<.05?discX:discZ:discG;eul.set(0,r[4]?0:now*9,0);cM.compose(tmpP.set(r[1],r[2]+.006,r[3]),tmpQ.setFromEuler(eul),tmpV.setScalar(r.R)).premultiply(bM);push(g,discM,false,cM,1)}}\n  if(e.d.jet&&e.mv&&JETS[e.k]){if(!flmG)flmG=new THREE.ConeGeometry(1,1,10,1,true).translate(0,-.5,0).rotateZ(-Math.PI/2);if(!flmM)flmM=fogify(new THREE.MeshBasicMaterial({transparent:true,opacity:.8,blending:THREE.AdditiveBlending,depthWrite:false,toneMapped:false,color:new THREE.Color('#ff8a3a').multiplyScalar(1.7)}));for(const q of JETS[e.k]){const l=q[3]*(6+Math.random()*2.4);eul.set(0,0,0);cM.compose(tmpP.set(q[0],q[1],q[2]),tmpQ.setFromEuler(eul),tmpV.set(l,q[3],q[3])).premultiply(bM);push(flmG,flmM,false,cM,1)}}\n  if(m.rot)for(const r of m.rot)child(")
rep("const domeM=[];","""const domeM=[];let discG=null,discX=null,discZ=null,discM=null,flmG=null,flmM=null;
const JETS={intercept:[[-.42,.004,.045,.022],[-.42,.004,-.045,.022]],multi:[[-.455,0,.04,.021],[-.455,0,-.04,.021]],strafe:[[-.325,.1,.09,.026],[-.325,.1,-.09,.026]]};
function discMat(){const c=document.createElement('canvas');c.width=c.height=128;const x=c.getContext('2d'),g=x.createRadialGradient(64,64,4,64,64,64);g.addColorStop(0,'rgba(40,42,44,.5)');g.addColorStop(.12,'rgba(30,32,34,.16)');g.addColorStop(.8,'rgba(50,52,54,.2)');g.addColorStop(.93,'rgba(60,60,58,.14)');g.addColorStop(1,'rgba(20,20,20,0)');x.fillStyle=g;x.fillRect(0,0,128,128);x.globalCompositeOperation='source-atop';for(let i=0;i<4;i++){x.fillStyle='rgba(10,11,12,.5)';x.beginPath();x.moveTo(64,64);x.arc(64,64,64,i*1.571,i*1.571+.34);x.fill()}const t=new THREE.CanvasTexture(c);t.colorSpace=THREE.SRGBColorSpace;return fogify(new THREE.MeshBasicMaterial({map:t,transparent:true,depthWrite:false,side:THREE.DoubleSide}))}""")
rep("color:'#a98be8',emissive:'#6a35d8',emissiveIntensity:MAPS[mapId].night?1.9:1.1","color:'#b79af0',emissive:'#7a3ee0',emissiveIntensity:MAPS[mapId].night?2.1:1.5") if "color:'#a98be8',emissive:'#6a35d8'" in js else None
rep("color:'#7650a8',emissive:'#5a259c',emissiveIntensity:MAPS[mapId].night?1.1:.42","color:'#9468d6',emissive:'#7a38d8',emissiveIntensity:MAPS[mapId].night?.75:.55")
rep("blob(g,x,y,R*1.7,'#1a1512',.32);blob(g,x-R*.15,y-R*.15,R*.7,'#0f0d0c',.35)","blob(g,x,y,R*1.7,'#1a1512',.14);blob(g,x-R*.15,y-R*.15,R*.7,'#0f0d0c',.12)")
rep(" const g=new THREE.BufferGeometry();g.setAttribute('position',new THREE.Float32BufferAttribute(pos,3));g.setAttribute('color',new THREE.Float32BufferAttribute(col,3));g.setIndex(idx);g.computeVertexNormals();\n const m=new THREE.Mesh(g,rockMat);m.castShadow=m.receiveShadow=true;world.add(m);",
""" const g=new THREE.BufferGeometry();g.setAttribute('position',new THREE.Float32BufferAttribute(pos,3));g.setAttribute('color',new THREE.Float32BufferAttribute(col,3));g.setIndex(idx);g.computeVertexNormals();
 const Z=new Map();for(let i=0;i<idx.length;i+=3){const a=idx[i]*3,k=(Math.floor(pos[a]/16)+4)*64+Math.floor(pos[a+2]/16)+4;let l=Z.get(k);if(!l)Z.set(k,l=[]);l.push(idx[i],idx[i+1],idx[i+2])}
 for(const [k,l] of Z){const q=new THREE.BufferGeometry();for(const n of ['position','normal','color'])q.setAttribute(n,g.attributes[n]);q.setIndex(l);q.boundingSphere=new THREE.Sphere(new THREE.Vector3(((k>>6)-4)*16+8,1,((k&63)-4)*16+8),13.5);q.boundingBox=new THREE.Box3().setFromCenterAndSize(q.boundingSphere.center,new THREE.Vector3(18,6,18));const m=new THREE.Mesh(q,rockMat);m.castShadow=m.receiveShadow=true;world.add(m)}""")
rep("function propHide(","let lodK='';\n/* de loin ou en qualité basse : ni herbes ni ombres du décor */\nfunction propLod(){const far=cam.z<.72&&!demo?1:0,k=far+','+QUAL;if(k===lodK)return;lodK=k;for(const p of props){p.im.visible=!(p.tiny&&(far||!QUAL));p.im.castShadow=p.sh&&!far&&QUAL>0}}\nfunction propHide(")
rep("frameN++;liqT.value=now;","frameN++;liqT.value=now;propLod();")
rep("G.terr[i]===1&&r()<.3)l.push","G.terr[i]===1&&r()<.17)l.push")
exec(open('pro_ui.py').read())
