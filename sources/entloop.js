 // entités : tout passe par les lots d'instances
 for(const p of pools.values())p.n=0;
 if(!blobMat)blobMat=fogify(new THREE.MeshBasicMaterial({map:radTex([[0,'rgba(0,0,0,.7)'],[.55,'rgba(0,0,0,.36)'],[1,'rgba(0,0,0,0)']]),transparent:true,depthWrite:false}));
 const mg=230*Math.max(1,cam.z);let dm=0;
 for(const e of G.ents){
  let v=views.get(e.id);if(!v){v={e,g:{position:new THREE.Vector3(e.x/T,0,e.y/T),visible:true},h:getModel(e.k,e.team).h*(e.b?1:uScale(e.k)),bank:0,tx:e.x,ty:e.y};views.set(e.id,v)}v.f=frameN;
  const vis=e.team===0||(e.b?G.exp[tIdx(e)]:G.vis[tIdx(e)]&&!(e.d.stl&&!(e.rev>0)&&!G.ents.some(o=>o.team===0&&!o.dead&&Math.hypot(o.x-e.x,o.y-e.y)<2.5*T)));v.g.visible=!!vis;
  if(!vis){if(v.holo)v.holo[0].visible=v.holo[1].visible=false;continue}
  const m=getModel(e.k,e.team);
  if(e.b){
   const s=e.bt<1?easeOut(e.bt):1;
   if(e.bt<1){if(!v.holo){if(!holoM)holoM=[0,1].map(t=>{const c=new THREE.Color(TEAMC[t]);return[new THREE.MeshBasicMaterial({color:c.clone().multiplyScalar(.4),transparent:true,opacity:.16,blending:THREE.AdditiveBlending,depthWrite:false,toneMapped:false}),new THREE.LineBasicMaterial({color:c.clone().multiplyScalar(1.6),transparent:true,toneMapped:false}),new THREE.MeshBasicMaterial({color:c.clone().multiplyScalar(1.4),transparent:true,opacity:.5,blending:THREE.AdditiveBlending,depthWrite:false,toneMapped:false,side:THREE.DoubleSide})]});
     const hm=holoM[e.team],hh=m.h,hg=new THREE.Group();hg.add(new THREE.Mesh(HOLOG,hm[0]),new THREE.LineSegments(HOLOE,hm[1]));hg.scale.set(e.d.w*.95,hh,e.d.h*.95);hg.position.copy(v.g.position);const sc=new THREE.Mesh(SCANG,hm[2]);sc.scale.set(e.d.w*1.02,1,e.d.h*1.02);sc.position.copy(v.g.position);scene.add(hg,sc);v.holo=[hg,sc];v.hh=hh}
    v.holo[1].position.y=v.hh*s+.02;v.holo[0].visible=v.holo[1].visible=true}
   else if(v.holo){scene.remove(...v.holo);v.holo=null}
   if(e.k==='shield'&&e.bt>=1&&!lowPow(e.team)&&dm<4){let d=domeM[dm];if(!d){d=new THREE.Mesh(new THREE.SphereGeometry(1,40,16,0,6.2832,0,Math.PI/2),new THREE.ShaderMaterial({transparent:true,depthWrite:false,side:THREE.DoubleSide,blending:THREE.AdditiveBlending,uniforms:{c:{value:new THREE.Color()},t:{value:0}},vertexShader:'varying vec3 vN,vV,vP;void main(){vP=position;vN=normalize(normalMatrix*normal);vec4 p=modelViewMatrix*vec4(position,1.);vV=normalize(-p.xyz);gl_Position=projectionMatrix*p;}',fragmentShader:'uniform vec3 c;uniform float t;varying vec3 vN,vV,vP;void main(){float f=pow(1.-abs(dot(vN,vV)),2.6);float b=smoothstep(.04,.0,abs(fract(vP.y*1.2-t*.12)-.5));gl_FragColor=vec4(c*(f*.5+b*.05+smoothstep(.05,0.,vP.y)*.35),1.);}'}));scene.add(d);domeM[dm]=d}d.visible=true;d.position.copy(v.g.position);d.scale.set(6.5,4.2,6.5);d.material.uniforms.c.value.set(TEAMC[e.team]);d.material.uniforms.t.value=now;dm++}
   const [sx,sy]=w2s(e.x,e.y);if(sx<-mg||sy<-mg||sx>W+mg||sy>H+mg)continue;
   const br=(.5+.5*Math.min(1,e.hp/e.mhp*1.5))*(1+Math.max(0,e.hit)*5);
   const bs=Math.max(e.d.w,e.d.h)*1.3;push(BLOBG,blobMat,false,bM.compose(tmpP.set(e.x/T,.018,e.y/T),tmpQ.identity(),tmpS.set(bs,1,bs)),1);
   bM.compose(v.g.position,tmpQ.identity(),tmpS.set(1,Math.max(.03,s),1));part(m.body,hullMat,bM,br);
   if(m.tur){const w=e.d.wp,rc=w&&w.rof>.5?clamp((e.cd/w.rof-.75)*4,0,1)*.08:0;child(m.tur,hullMat,m.turPos[0]-Math.cos(e.tang)*rc,m.turPos[1],m.turPos[2]-Math.sin(e.tang)*rc,0,-e.tang,0,br)}
   if(m.spin)child(m.spin,hullMat,m.spinPos[0],m.spinPos[1]+(e.k==='hq'||e.k==='tech'||e.k==='shield'?Math.sin(now*1.5)*.05:0),m.spinPos[2],e.k==='shield'?now*1.3:0,e.k==='orbital'?now*.12+e.id:now*(e.k==='radar'?.6:e.k==='depot'?(e.rep?3:0):.9),0,br);
   continue}
  const x=e.px+(e.x-e.px)*al,y=e.py+(e.y-e.py)*al,us=uScale(e.k);let h=(e.alt||0)/T;
  if(e.air)h+=Math.sin(e.anim*2)*.05;else if(m.legs&&e.mv)h+=Math.abs(Math.sin(e.anim*(e.k==='mecha'?5:9)))*.02;else if(e.k==='recon')h+=Math.sin(e.anim*3)*.03;else if(e.k==='hover')h+=.04+Math.sin(e.anim*2.4)*.02;
  v.g.position.set(x/T,h,y/T);
  if(e.d.f==='veh'&&e.mv&&e.k!=='hover'&&Math.hypot(e.x-v.tx,e.y-v.ty)>T*.42){v.tx=e.x;v.ty=e.y;addTrack(e.x,e.y,e.rad/T*1.25,e.ang)}
  if(e.air){const tb=e.mv?clamp(adiff(e.lang??e.ang,e.ang)*9,-.6,.6):0;v.bank+=(tb-v.bank)*.1;e.lang=e.ang}
  const [sx,sy]=w2s(x,y,e.alt);if(sx<-90||sy<-90||sx>W+90||sy>H+90)continue;
  const br=(.55+.45*Math.min(1,e.hp/e.mhp*1.6))*(1+Math.max(0,e.hit)*7)*(e.d.stl&&!(e.rev>0)?.45:1);
  if(!e.air){const bs=e.rad/T*3.1;push(BLOBG,blobMat,false,bM.compose(tmpP.set(x/T,.02,y/T),tmpQ.identity(),tmpS.set(bs,1,bs)),1)}
  eul.set(v.bank,-e.ang,e.air&&e.mv&&!e.d.jet?-.1:0);bM.compose(v.g.position,tmpQ.setFromEuler(eul),tmpS.setScalar(us));const mt=hullU;
  part(m.body,mt,bM,br);
  if(m.tur){const w=e.d.wp,ta=e.tang-e.ang,rc=w&&w.rof>.5?clamp((e.cd/w.rof-.75)*4,0,1)*.06:0;child(m.tur,mt,m.turPos[0]-Math.cos(ta)*rc,m.turPos[1],m.turPos[2]-Math.sin(ta)*rc,0,-ta,0,br)}
  if(m.legs)for(const l of m.legs)child(l[0],mt,l[1],l[2],l[3],0,0,e.mv?Math.sin(e.anim*(e.k==='mecha'?5:9)+l[4])*(e.k==='mecha'?.4:.65):0,br);
  if(m.rot)for(const r of m.rot)child(r[0],mt,r[1],r[2],r[3],r[4]===1?now*40:0,r[4]?0:now*34,r[4]===2?now*40:0,br);
 }
 for(let i=dm;i<domeM.length;i++)domeM[i].visible=false;
 for(const p of pools.values()){p.m.count=p.n;p.m.visible=p.n>0;if(p.n){p.m.instanceMatrix.needsUpdate=true;p.m.instanceColor.needsUpdate=true}}
 pools.get(BLOBG)&&(pools.get(BLOBG).m.renderOrder=2);
 for(const [id,v] of views)if(v.f!==frameN){if(v.holo)scene.remove(...v.holo);views.delete(id);if(v.e.b&&v.e.dead&&G.exp[tIdx(v.e)])addRuin(v.e)}
