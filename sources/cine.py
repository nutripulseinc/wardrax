rep("function init3D(){",open('cine.js').read()+"function init3D(){")
# passe et profondeur
rep("samples:(devicePixelRatio||1)>1.4?0:4});","samples:(devicePixelRatio||1)>1.4?0:4});rt.depthTexture=new THREE.DepthTexture(4,4,THREE.UnsignedIntType);cam3.layers.enable(1);")
rep("composer.addPass(new RenderPass(scene,cam3));","composer.renderTarget2.depthTexture=new THREE.DepthTexture(4,4,THREE.UnsignedIntType);composer.addPass(new RenderPass(scene,cam3));cineP=new CinePass();composer.addPass(cineP);")
rep(" resize3D();try{localStorage.setItem('ts_q',q)}"," applyCine();resize3D();try{localStorage.setItem('ts_q',q)}")
rep("R3.toneMappingExposure=OPT.lum/100;","R3.toneMappingExposure=OPT.lum/100;applyCine();")
rep(" if(QUAL>0)composer.render();"," drawMirror();if(QUAL>0)composer.render();")
# soleil bas, pénombre
rep("sun.position.set(tx-20,26,tz-13)","sun.position.set(tx+SD.x,SD.y,tz+SD.z)")
rep("sc.near=1;sc.far=100;sc.updateProjectionMatrix()}","sc.near=1;sc.far=150;sc.updateProjectionMatrix();sun.shadow.radius=.05*149/(2*e)}\n uSL.value.copy(SD).normalize().transformDirection(cam3.matrixWorldInverse);")
rep("new THREE.Vector3(-20.,26.,-13.)","SD") if "new THREE.Vector3(-20.,26.,-13.)" in js else None
rep("normalize(vec3(-20.,26.,-13.))","normalize(sd)")
rep("uniform vec3 a,b,g,s;uniform float n;varying vec3 d;","uniform vec3 a,b,g,s,sd;uniform float n;varying vec3 d;")
rep("n:{value:th.night?1.15:1}","n:{value:th.night?1.15:1},sd:{value:SD}")
rep("float bd=smoothstep(.1,.0,abs(h-.42","c+=s*pow(max(0.,dot(normalize(vec3(q.x,0.,q.z)),normalize(vec3(sd.x,0.,sd.z)))),3.)*exp(-abs(h)*5.)*.8;float bd=smoothstep(.1,.0,abs(h-.42")
rep(" const th=MAPS[mapId];if(world){"," const th=mood(MAPS[mapId]);makeRelief();if(world){")
rep("scene.environmentIntensity=th.night?1.05:.5;","scene.environmentIntensity=th.night?1.05:th.eve?.78:.5;uSC.value.copy(sun.color).multiplyScalar(sun.intensity*.3);CIN.hv=th.night?.004:th.eve?.0115:.006;lampOn=th.night||th.eve?(th.night?.62:.3):0;")
rep("let lodK='';","let lodK='',lampOn=0;")
# étalonnage : ombres froides, lumières chaudes, bords assombris
rep("u.tl.value.set(...G0[0]);u.th.value.set(...G0[1]);u.sat.value=G0[2]}","u.tl.value.set(...G0[0]);u.th.value.set(...G0[1]);u.sat.value=G0[2]*(th.eve?.88:1);if(th.eve){u.tl.value.multiply(tmpV.set(.93,.99,1.12));u.th.value.multiply(tmpV.set(1.05,1,.93))}else if(th.night)u.th.value.multiply(tmpV.set(1.06,1,.9))}")
rep("dot(d,d)*.34;","dot(d,d)*.46;")
# sol : maillage déformé
rep("const gm=new THREE.Mesh(new THREE.PlaneGeometry(MW,MH).rotateX(-Math.PI/2).translate(MW/2,0,MH/2),gmat);","const gg=new THREE.PlaneGeometry(MW,MH,144,144).rotateX(-Math.PI/2).translate(MW/2,0,MH/2);{const p=gg.attributes.position;for(let i=0;i<p.count;i++)p.setY(i,gh(p.getX(i),p.getZ(i)));gg.computeBoundingSphere()}const gm=new THREE.Mesh(gg,gmat);gm.layers.set(1);")
rep("translate(MW/2,-.2,MH/2),omat);world.add(om);","translate(MW/2,-.2,MH/2),omat);om.layers.set(1);world.add(om);")
rep("uCl:th.night?0:1,uT:liqT},null,f=>`uniform sampler2D uTer","uCl:th.night?0:1,uT:liqT,uHt},null,f=>`uniform sampler2D uHt;uniform sampler2D uTer")
rep("k=mix(2.3,.06,g_wet);normal=normalize((viewMatrix*vec4(normalize(vec3(-hx*k,1.,-hz*k)),0.)).xyz);","k=mix(2.7,.06,g_wet);vec2 hu=(vFogW*2.+.5)/145.;float q=1./145.,sx=texture2D(uHt,hu+vec2(q,0.)).r-texture2D(uHt,hu-vec2(q,0.)).r,sz=texture2D(uHt,hu+vec2(0.,q)).r-texture2D(uHt,hu-vec2(0.,q)).r;normal=normalize((viewMatrix*vec4(normalize(vec3(-hx*k-sx,1.,-hz*k-sz)),0.)).xyz);")
rep("mix(mix(mix(.96,.84,g_wg),.78,g_wc),.05,g_wet)","mix(mix(mix(.98,.8,g_wg),.92,g_wc),.05,g_wet)")
# caméra et écran
rep("const t=d.y<-1e-4?Math.min(-o.y/d.y,300):300;return[(o.x+d.x*t)*T,(o.z+d.z*t)*T]}","let t=300;if(d.y<-1e-4){t=Math.min(-o.y/d.y,300);for(let i=0;i<4;i++)t=Math.min((gh(o.x+d.x*t,o.z+d.z*t)-o.y)/d.y,300)}return[(o.x+d.x*t)*T,(o.z+d.z*t)*T]}")
rep("tmpV.set(x/T,a/T,y/T).project(cam3)","tmpV.set(x/T,a/T+gh(x/T,y/T),y/T).project(cam3)")
# décor posé sur le relief
rep("tmpP.set(o[0],o[4]||0,o[1])","tmpP.set(o[0],(o[4]||0)+gh(o[0],o[1])-(geo.userData.pl?.01:.03)*o[2],o[1])")
rep("im.computeBoundingSphere();world.add(im);","im.computeBoundingSphere();if(geo.userData.ns)im.layers.set(1);world.add(im);")
rep("m.userData={own:1};const im=new THREE.InstancedMesh(new THREE.PlaneGeometry(1,1).rotateX(-Math.PI/2),m,n);","reliefMat(m);m.userData={own:1};const im=new THREE.InstancedMesh(new THREE.PlaneGeometry(1,1,4,4).rotateX(-Math.PI/2),m,n);im.layers.set(1);")
rep("cryInst.push({t,p:new THREE.Vector3(x+Math.cos(a)*d,sy*.6,z+Math.sin(a)*d)","cryInst.push({t,g:gh(x+Math.cos(a)*d,z+Math.sin(a)*d),p:new THREE.Vector3(x+Math.cos(a)*d,sy*.6,z+Math.sin(a)*d)")
rep("tmpP.copy(o.p);tmpP.y*=k;","tmpP.copy(o.p);tmpP.y=tmpP.y*k+o.g;")
rep("gmx.userData={own:1};","reliefMat(gmx);gmx.userData={own:1};")
rep("new THREE.PlaneGeometry(1.9,1.9).rotateX(-Math.PI/2),gmx,cryTiles.length);","new THREE.PlaneGeometry(1.9,1.9,3,3).rotateX(-Math.PI/2),gmx,cryTiles.length);cryGlow.layers.set(1);")
rep("m.position.set(e.x/T,0,e.y/T);m.castShadow","m.position.set(e.x/T,gh(e.x/T,e.y/T),e.y/T);m.castShadow")
rep("trackM=mkDecal(700,new THREE.CanvasTexture(tc),.33);scI","trackM=mkDecal(700,new THREE.CanvasTexture(tc),.36);scI")
# entités
rep("g:{position:new THREE.Vector3(e.x/T,0,e.y/T)","g:{position:new THREE.Vector3(e.x/T,e.b&&e.k!=='mines'?ghB(e):gh(e.x/T,e.y/T),e.y/T)")
rep("v.holo[1].position.y=v.hh*s+.02;","v.holo[1].position.y=v.g.position.y+v.hh*s+.02;")
rep("bM.compose(v.g.position,tmpQ.identity(),tmpS.set(1,Math.max(.03,s),1));part(m.body,hullMat,bM,br);","if(e.k!=='mines'&&v.g.position.y>.03)push(SKG,propMat,false,bM.compose(tmpP.copy(v.g.position).setY(v.g.position.y+.02),tmpQ.identity(),tmpS.set(e.d.w*.985,1,e.d.h*.985)),1);bM.compose(v.g.position,tmpQ.identity(),tmpS.set(1,Math.max(.03,s),1));part(m.body,hullMat,bM,br);")
rep("  v.g.position.set(x/T,h,y/T);","  const gy=gh(x/T,y/T);let sp=0,sr=0;if(!e.air&&e.d.f==='veh'){const q=.45,ca=Math.cos(e.ang)*q,sa=Math.sin(e.ang)*q;sp=Math.atan2(gh(x/T+ca,y/T+sa)-gh(x/T-ca,y/T-sa),q*2);sr=-Math.atan2(gh(x/T-sa,y/T+ca)-gh(x/T+sa,y/T-ca),q*2);v.sp=(v.sp??sp)+(sp-(v.sp??sp))*Math.min(1,dt*9);v.sr=(v.sr??sr)+(sr-(v.sr??sr))*Math.min(1,dt*9);sp=v.sp;sr=v.sr}\n  v.g.position.set(x/T,h+gy,y/T);")
rep("eul.set(v.bank,-e.ang,e.air&&e.mv&&!e.d.jet?-.1:0);","eul.set(v.bank+sr,-e.ang,sp+(e.air&&e.mv&&!e.d.jet?-.1:0));")
ra("h+.14,y/T","h+gy+.14,y/T")
# phares
rep("  part(m.body,mt,bM,br);if(G.tec[e.team].varm","  if(lampOn&&e.d.f==='veh'&&!e.stun&&OPT.phare){if(!beamG)beamInit();if(m.fx===undefined){m.body.hull.computeBoundingBox();m.fx=m.body.hull.boundingBox.max.x*us}const L=3.1;cM.compose(tmpP.set(x/T+Math.cos(e.ang)*m.fx,.05,y/T+Math.sin(e.ang)*m.fx),tmpQ.setFromAxisAngle(tmpV.set(0,1,0),-e.ang),tmpS.set(L,1,1.9));push(beamG,beamM,false,cM,lampOn);eul.set(v.bank+sr,-e.ang,sp);bM.compose(v.g.position,tmpQ.setFromEuler(eul),tmpS.setScalar(us))}\n  part(m.body,mt,bM,br);if(G.tec[e.team].varm")
# anneaux de sélection, fantôme, effets
rep("m.position.set(v.g.position.x,.04,v.g.position.z)","m.position.set(v.g.position.x,e.air?gh(v.g.position.x,v.g.position.z)+.1:v.g.position.y+.09,v.g.position.z)")
rep("ghost.position.set(gh.tx+d.w/2,0,gh.ty+d.h/2)","ghost.position.set(gh.tx+d.w/2,ghB({d,tx:gh.tx,ty:gh.ty}),gh.ty+d.h/2)")
i=js.index("const gh=G.placing&&hoverW");j=js.index(" // effets\n",i);js=js[:i]+js[i:j].replace("const gh=","const gx=").replace("if(gh){","if(gx){").replace("gh.k","gx.k").replace("gh.tx","gx.tx").replace("gh.ty","gx.ty")+js[j:]
ra("f.x/T,f.a/T,f.y/T","f.x/T,f.a/T+ghP(f.x,f.y),f.y/T")
rep("tmpP.set(f.x1/T,f.a1/T,f.y1/T);tmpV.set(f.x2/T,f.a2/T,f.y2/T);","tmpP.set(f.x1/T,f.a1/T+ghP(f.x1,f.y1),f.y1/T);tmpV.set(f.x2/T,f.a2/T+ghP(f.x2,f.y2),f.y2/T);")
rep("m.position.set(f.x/T,.06,f.y/T);m.scale.setScalar(r)","m.position.set(f.x/T,.08+ghP(f.x,f.y),f.y/T);m.scale.setScalar(r)")
rep("l.position.set(f.x/T,f.a/T+.6,f.y/T)","l.position.set(f.x/T,f.a/T+.6+ghP(f.x,f.y),f.y/T)")
rep("const x=p.x/T,y=p.a/T,z=p.y/T;","const x=p.x/T,y=p.a/T+ghP(p.x,p.y),z=p.y/T;")
rep("if(!blobMat)blobMat=fogify(","if(!blobMat)blobMat=reliefMat(fogify(")
i=js.index("if(!blobMat)blobMat=reliefMat(");j=js.index("\n",i);assert js[i:j].endswith("}));");js=js[:j-1]+");"+js[j:]
rep("BLOBG=new THREE.PlaneGeometry(1,1)","BLOBG=new THREE.PlaneGeometry(1,1,3,3)")
rep("m.count=0;scene.add(m);return m}","m.count=0;if(geo===BLOBG||geo===beamG||geo===SKG)m.layers.set(1);scene.add(m);return m}")
# poussière et feuilles, plus fortes à l'accélération et à la retombée
i=js.index("if(G.fx.length<420){const c='#'+uDust");j=js.index("dz:1})}}",i)+len("dz:1})}}")
js=js[:i]+"""if(G.fx.length<420){const c='#'+uDust.value.getHexString(),vv=Math.hypot(e.x-e.px,e.y-e.py),kk=clamp(Math.max(0,vv-(v.vl||0))*1.6+Math.abs(gy-(v.gl??gy))*5,0,1.6);v.vl=vv;v.gl=gy;const lf=mapId===4?['#5f7a2c','#8a7a34','#46602a']:mapId===1?['#eef4f8']:mapId===0||mapId===3?['#b8955c']:null;
   for(const s of [-1,1]){const X=e.x-Math.cos(e.ang)*e.rad*.9-Math.sin(e.ang)*e.rad*.5*s,Y=e.y-Math.sin(e.ang)*e.rad*.9+Math.cos(e.ang)*e.rad*.5*s;for(let i=0;i<=Math.round(kk);i++)G.fx.push({k:'s',x:X+(Math.random()-.5)*6,y:Y+(Math.random()-.5)*6,a:3,va:7+kk*9,vx:-Math.cos(e.ang)*(9+kk*22),vy:-Math.sin(e.ang)*(9+kk*22),l:.9+kk*.4,ml:.9+kk*.4,s:(5+Math.random()*3)*(1+kk*.4),c,dz:1});
    if(lf&&Math.random()<.3+kk*.5)for(let i=0;i<1+Math.round(kk*2);i++){const l=.7+Math.random()*.6;G.fx.push({k:'s',x:X,y:Y,a:3,va:34+Math.random()*50*(1+kk),vx:-Math.cos(e.ang)*30+(Math.random()-.5)*60,vy:-Math.sin(e.ang)*30+(Math.random()-.5)*60,l,ml:l,s:1.1+Math.random(),c:lf[Math.floor(Math.random()*lf.length)]})}}}}"""+js[j:]
# feuillage traversé par le soleil, écorce en relief
rep("'plant',{uT:liqT},v=>'attribute float sw;uniform float uT;\\n'+","'plant',{uT:liqT,uSL,uSC,uTer:terT},v=>'attribute float sw;uniform float uT;varying float vSw;varying vec3 vOP;\\n'+")
rep("#include <begin_vertex>\n#ifdef USE_INSTANCING\nfloat wp","#include <begin_vertex>\nvSw=clamp(sw*55.,0.,1.);vOP=position;\n#ifdef USE_INSTANCING\nfloat wp")
rep("f=>f.replace('#include <normal_fragment_begin>','#include <normal_fragment_begin>\\nif(!gl_FrontFacing)normal=-normal;","f=>'uniform vec3 uSL,uSC;uniform sampler2D uTer;varying float vSw;varying vec3 vOP;\\n'+f.replace('#include <opaque_fragment>','{float bk=dot(-normalize(vViewPosition),uSL),th=saturate(dot(-normal,uSL))*.55+pow(saturate(.5+.5*bk),3.)*.95;outgoingLight+=diffuseColor.rgb*vec3(1.35,1.2,.45)*uSC*th*vSw;}\\n#include <opaque_fragment>').replace('#include <normal_fragment_begin>','#include <normal_fragment_begin>\\nif(!gl_FrontFacing)normal=-normal;if(vSw<.35){vec3 sp=-vViewPosition,sx=dFdx(sp),sy=dFdy(sp),q1=cross(sy,normal),q2=cross(normal,sx);float dd=dot(sx,q1),hh=texture2D(uTer,vec2(vOP.x+vOP.z,vOP.y*.3)*1.7).g*.05;normal=normalize(abs(dd)*normal-sign(dd)*(dFdx(hh)*q1+dFdy(hh)*q2));}")
# eau : miroir déformé par les vagues
rep("sh.uniforms.uT=liqT;sh.vertexShader='attribute float ed;","sh.uniforms.uT=liqT;sh.uniforms.uRf=RF.t;sh.uniforms.uRM=RF.m;sh.uniforms.uRk=RF.k;sh.vertexShader='attribute float ed;")
rep("sh.fragmentShader='uniform sampler2D uDetail;uniform float uT;varying float vEd;\\n'+sh.fragmentShader.replace(","sh.fragmentShader='uniform sampler2D uDetail,uRf;uniform mat4 uRM;uniform float uRk;uniform float uT;varying float vEd;\\n'+(lv?sh.fragmentShader:sh.fragmentShader.replace('#include <opaque_fragment>','if(uRk>0.){vec4 rp=uRM*vec4(vFogW.x,.03,vFogW.y,1.);vec2 ru=rp.xy/rp.w+vec2(n1-.45,n2-.5)*.11;vec3 rc=min(texture2D(uRf,clamp(ru,.002,.998)).rgb,vec3(3.));float fr=pow(1.-saturate(dot(normalize(vViewPosition),normalize((viewMatrix*vec4(0.,1.,0.,0.)).xyz))),2.);outgoingLight=mix(outgoingLight,rc,(.14+.8*fr)*(1.-foam*.8));}\\n#include <opaque_fragment>')).replace(")
rep("me.renderOrder=1;world.add(me);","me.renderOrder=1;me.layers.set(1);world.add(me);")
# options
rep("const ODEF={","const ODEF={soir:1,rel:1,ao:-1,ray:-1,mb:-1,rf:-1,phare:1,")
rep("  ['#','Couleurs'],['bloom'","  ['#','Effets cinéma','Auto les active si ton appareil suit'],['soir','Lumière du jour','À la prochaine mission',[[1,'Fin de journée'],[0,'Plein jour']]],['rel','Terrain en relief','À la prochaine mission',ON],['ao','Ombres dans les creux','',AON],['ray','Rayons dans la brume','',AON],['rf','Reflets dans l’eau','',AON],['mb','Flou de mouvement','Quand la vue bouge vite',AON],['phare','Phares des véhicules','',ON],\n  ['#','Couleurs'],['bloom'")
rep("const OSPEC=","const AON=[[-1,'Auto'],[1,'Oui'],[0,'Non']];\nconst OSPEC=")

rep("[PAL.gm]:[.6,.52],[PAL.lt]:[.8,.38]","[PAL.gm]:[.72,.42],[PAL.lt]:[.96,.16]")
rep("[PAL.bl]:[0,.92]","[PAL.bl]:[0,.97]")

rep("const ms=(OPT.sh<0?q===2:OPT.sh===2)?2048:1024;","const ms=(OPT.sh<0?q===2&&cineL>0:OPT.sh===2)?2048:1024;")
rep("if(fpsT<6&&OPT.auto){fpsT+=dt;fpsN++;if(fpsT>=6&&fpsN/fpsT<26&&QUAL>0){setQuality(QUAL-1);say('Qualité adaptée à ton appareil');fpsT=0;fpsN=0}}","if(OPT.auto&&!document.hidden&&dt<.5){fpsT+=dt;fpsN++;if(fpsT>=5){const f=fpsN/fpsT;fpsT=fpsN=0;if(f<27){if(++fpsB>1){fpsB=0;if(easeDown())say('Effets adaptés à ton appareil')}}else fpsB=0}}")
rep("let frameN=0,","let fpsB=0,frameN=0,")
