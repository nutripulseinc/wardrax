/* ---------- rendu cinéma ---------- */
/* relief : collines, bosses et grain, à plat sous les bases, les cours d'eau et les bâtiments de départ */
const HN=145;let HT=new Float32Array(HN*HN),htT=null;
const uHt={value:null,isU:1},SD=new THREE.Vector3(-40,52,-26),uSL={value:new THREE.Vector3(),isU:1},uSC={value:new THREE.Color(),isU:1};
function gh(x,z){const X=clamp(x*2,0,HN-1.001),Z=clamp(z*2,0,HN-1.001),a=X|0,b=Z|0,u=X-a,v=Z-b,i=b*HN+a;return(HT[i]*(1-u)+HT[i+1]*u)*(1-v)+(HT[i+HN]*(1-u)+HT[i+HN+1]*u)*v}
const ghP=(x,y)=>gh(x/T,y/T);
/* hauteur d'assise d'un bâtiment : le point le plus haut de son emprise */
function ghB(e){let m=0;for(let j=0;j<=e.d.h*2;j++)for(let i=0;i<=e.d.w*2;i++)m=Math.max(m,gh(e.tx+i/2,e.ty+j/2));return m}
function makeRelief(){
 HT.fill(0);if(OPT.rel){const a=noiseField(256,seed%9973+77,[4,8]),b=noiseField(256,seed%9973+5,[16,32]),c=noiseField(256,seed%9973+9,[64]),M=new Float32Array(NN),hq=G.ents.filter(e=>e.k==='hq');
 const s=(f,x,z,k)=>{x=((x*k)%256+256)%256;z=((z*k)%256+256)%256;const i=x|0,j=z|0,u=x-i,v=z-j,g=(p,q)=>f[(q&255)*256+(p&255)];return(g(i,j)*(1-u)+g(i+1,j)*u)*(1-v)+(g(i,j+1)*(1-u)+g(i+1,j+1)*u)*v};
 const wet=[];for(let i=0;i<NN;i++)if(G.terr[i]>1)wet.push([i%MW+.5,(i/MW|0)+.5]);for(const v of G.riv||[])wet.push([v[0]+.5,v[1]+.5]);
 const W3=new Float32Array(HN*HN).fill(9);for(const [x,z] of wet)for(let j=Math.max(0,Math.floor(z*2-14));j<=Math.min(HN-1,z*2+14);j++)for(let i=Math.max(0,Math.floor(x*2-14));i<=Math.min(HN-1,x*2+14);i++){const k=j*HN+i;W3[k]=Math.min(W3[k],Math.hypot(i/2-x,j/2-z))}
 const sm=(e0,e1,v)=>{v=clamp((v-e0)/(e1-e0),0,1);return v*v*(3-2*v)};
 for(let j=0;j<HN;j++)for(let i=0;i<HN;i++){const x=i/2,z=j/2;let m=sm(2.6,6.5,W3[j*HN+i]);for(const h of hq)m=Math.min(m,sm(8.2,12.5,Math.hypot(h.x/T-x,h.y/T-z)));if(m<=0)continue;let rd=9;for(const p of G.roads)for(let q=0;q<p.length;q+=2)rd=Math.min(rd,Math.hypot(p[q][0]+.5-x,p[q][1]+.5-z));const q=.25+.75*sm(1.2,2.4,rd);
  HT[j*HN+i]=m*(sm(.3,.74,s(a,x,z,2.6))*1.05+q*(sm(.35,.75,s(b,x,z,2.4))*.24+(s(c,x,z,1.7))*.1))}}
 if(!htT){htT=new THREE.DataTexture(HT,HN,HN,THREE.RedFormat,THREE.FloatType);const li=R3.extensions.has('OES_texture_float_linear');htT.magFilter=htT.minFilter=li?THREE.LinearFilter:THREE.NearestFilter;uHt.value=htT}htT.needsUpdate=true}
/* décalques qui épousent le terrain */
const HGL='uniform sampler2D uHt;\nfloat ghT(vec2 p){return texture2D(uHt,(p*2.+.5)/145.).r;}\n';
function reliefMat(m){const b=m.onBeforeCompile,k=m.customProgramCacheKey();m.customProgramCacheKey=()=>'rl'+k;m.onBeforeCompile=sh=>{b&&b(sh);sh.uniforms.uHt=uHt;sh.vertexShader=HGL+sh.vertexShader.replace('#include <project_vertex>','vec4 mvPosition=vec4(transformed,1.);\n#ifdef USE_INSTANCING\nmvPosition=instanceMatrix*mvPosition;\n#endif\nmvPosition=modelMatrix*mvPosition;mvPosition.y+=ghT(mvPosition.xz);mvPosition=viewMatrix*mvPosition;gl_Position=projectionMatrix*mvPosition;')};m.polygonOffset=true;m.polygonOffsetFactor=-2;m.polygonOffsetUnits=-6;return m}
/* fin de journée : soleil bas et chaud, ciel qui vire à l'orange */
function mood(th){SD.set(-40,52,-26);if(th.night||!OPT.soir){return{...th}}SD.set(-52,25,-29);const mix=(a,b,k)=>'#'+new THREE.Color(a).lerp(new THREE.Color(b),k).getHexString(),j=th.plant==='glacier'?.75:1;
 return{...th,eve:1,sun:[mix(th.sun[0],'#ffa860',.58*j),th.sun[1]*1.85],sky:[mix(th.sky[0],'#7f8fd0',.5),mix(th.sky[1],'#6a4038',.4),th.sky[2]*1.05],bg:[mix(th.bg[0],'#4a5a98',.55),mix(th.bg[1],'#f59a68',.5*j)],fog:mix(th.fog,'#c98a6a',.45),rim:[mix(th.rim[0],'#6f86ff',.6),th.rim[1]*1.2]}}
/* ombres : nettes au contact, floues avec la distance */
THREE.ShaderChunk.shadowmap_pars_fragment=THREE.ShaderChunk.shadowmap_pars_fragment.replace('float getShadow( sampler2D shadowMap',`
	float wxPcss(sampler2D sm,vec2 sz,float rad,vec3 c){
		float n=fract(52.9829189*fract(dot(gl_FragCoord.xy,vec2(.06711056,.00583715))))*6.2831853,bz=0.,bn=0.,sr=min(rad*.032,9./sz.x+rad*.012);
		for(int i=0;i<7;i++){float a=n+float(i)*2.3999632,r=sqrt((float(i)+.5)/7.)*sr;float z=unpackRGBAToDepth(texture2D(sm,c.xy+vec2(cos(a),sin(a))*r));if(z<c.z-.0004){bz+=z;bn+=1.;}}
		if(bn<.5)return 1.;
		float pr=clamp((c.z-bz/bn)*rad,.9/sz.x,14./sz.x),s=0.;
		for(int i=0;i<11;i++){float a=n+float(i)*2.3999632,r=sqrt((float(i)+.5)/11.)*pr;s+=texture2DCompare(sm,c.xy+vec2(cos(a),sin(a))*r,c.z);}
		return s/11.;
	}
	float getShadow( sampler2D shadowMap`).replace('if ( frustumTest ) {','if ( frustumTest ) {\n if(shadowMapSize.x>1500.)return wxPcss(shadowMap,shadowMapSize,shadowRadius,shadowCoord.xyz);');
/* passe cinéma : occlusion, rayons dans la brume, flou de mouvement */
const CIN={ao:0,vol:0,mb:0,rf:0,hv:.0};
class CinePass extends Pass{
 constructor(){super();this.h=new THREE.WebGLRenderTarget(4,4,{type:THREE.HalfFloatType,depthBuffer:false});const V='varying vec2 vU;void main(){vU=uv;gl_Position=vec4(position.xy,0.,1.);}',D='uniform highp sampler2D tD;uniform mat4 iPV;varying vec2 vU;vec3 wp(vec2 u){vec4 q=iPV*vec4(vec3(u,texture2D(tD,u).r)*2.-1.,1.);return q.xyz/q.w;}\n';this.iPV=new THREE.Matrix4();this.pPV=new THREE.Matrix4();this.PV=new THREE.Matrix4();
  this.a=new THREE.ShaderMaterial({uniforms:{tD:{value:null},iPV:{value:this.iPV},cp:{value:new THREE.Vector3()},sm:{value:null},sM:{value:new THREE.Matrix4()},L:{value:new THREE.Vector3()},kA:{value:1},kV:{value:1},ps:{value:1},asp:{value:1}},vertexShader:V,depthTest:false,depthWrite:false,
   fragmentShader:'#include <packing>\n'+D+`uniform vec3 cp,L;uniform sampler2D sm;uniform mat4 sM;uniform float kA,kV,ps,asp;
void main(){float dz=texture2D(tD,vU).r;vec3 P=wp(vU);float n=fract(52.9829189*fract(dot(gl_FragCoord.xy,vec2(.06711056,.00583715)))),ao=1.,vo=0.;
 vec3 N=normalize(cross(dFdx(P),dFdy(P)));float dc=distance(P,cp);if(dot(N,cp-P)<0.)N=-N;
 if(kA>0.&&dz<1.){float o=0.,R=.85*ps/dc;for(int i=0;i<9;i++){float a=(n+float(i)*.381966)*6.2831853,r=(float(i)+.6)/9.*R;vec3 v=wp(vU+vec2(cos(a)/asp,sin(a))*r)-P;float d2=dot(v,v);o+=max(0.,dot(v,N)-.035-.0012*dc)/(d2+.05)*smoothstep(1.6,.5,d2);}ao=clamp(1.-o*.105,.18,1.);}
 if(kV>0.){vec3 d=(P-cp)/dc;float t1=min(dc,160.),t0=d.y<-.02?clamp((4.6-cp.y)/d.y,0.,t1):0.;if(t1-t0>60.)t0=t1-60.;float s=(t1-t0)/12.;for(int i=0;i<12;i++){vec3 q=cp+d*(t0+(float(i)+n)*s);vec4 c=sM*vec4(q,1.);float l=(c.x<0.||c.y<0.||c.x>1.||c.y>1.)?1.:step(c.z-.0015,unpackRGBAToDepth(texture2D(sm,c.xy)));vo+=l*exp(-max(q.y,0.)*.42)*s;}float g=dot(d,L);vo*=.35+1.5*pow(.5+.5*g,4.);}
 gl_FragColor=vec4(ao,vo,0.,1.);}`});
  this.b=new THREE.ShaderMaterial({uniforms:{tC:{value:null},tD:{value:null},tH:{value:this.h.texture},iPV:{value:this.iPV},pPV:{value:this.pPV},px:{value:new THREE.Vector2()},kM:{value:0},kA:{value:1},kV:{value:0},vc:{value:new THREE.Color()}},vertexShader:V,depthTest:false,depthWrite:false,
   fragmentShader:D+`uniform sampler2D tC,tH;uniform mat4 pPV;uniform vec2 px;uniform float kM,kA,kV;uniform vec3 vc;
void main(){vec4 c=texture2D(tC,vU);if(kM>0.){vec4 q=pPV*vec4(wp(vU),1.);vec2 v=(vU-(q.xy/q.w*.5+.5))*kM;float l=length(v);if(l>.0008){v*=min(1.,.028/l);vec3 s=c.rgb;for(int i=1;i<7;i++)s+=texture2D(tC,vU-v*(float(i)/6.)).rgb;c.rgb=s/7.;}}
 vec2 h=vec2(0.);for(int i=0;i<4;i++)h+=texture2D(tH,vU+vec2(i<2?-1.:1.,(i==0||i==2)?-1.:1.)*px).rg*.25;
 float lu=dot(c.rgb,vec3(.3,.6,.1));c.rgb*=mix(1.,mix(h.r,1.,smoothstep(.9,2.,lu)),kA);c.rgb+=vc*h.g*kV;gl_FragColor=c;}`});
  this.q=new FullScreenQuad();this.first=1}
 setSize(w,h){this.h.setSize(Math.max(1,w>>1),Math.max(1,h>>1));this.b.uniforms.px.value.set(1.5/w*1.4,1.5/h*1.4)}
 render(r,wb,rb){const a=this.a.uniforms,b=this.b.uniforms;this.PV.multiplyMatrices(cam3.projectionMatrix,cam3.matrixWorldInverse);this.iPV.copy(this.PV).invert();if(this.first){this.pPV.copy(this.PV);this.first=0}
  a.tD.value=b.tD.value=rb.depthTexture;a.cp.value.copy(cam3.position);a.L.value.copy(SD).normalize();a.ps.value=.5/Math.tan(cam3.fov*Math.PI/360);a.asp.value=cam3.aspect;const sh=sun.shadow.map&&R3.shadowMap.enabled;a.sm.value=sh?sun.shadow.map.texture:null;a.sM.value.copy(sun.shadow.matrix);a.kA.value=CIN.ao;a.kV.value=sh?CIN.vol:0;
  if(CIN.ao||a.kV.value){this.q.material=this.a;r.setRenderTarget(this.h);this.q.render(r)}else if(!this.cl){r.setRenderTarget(this.h);const o=new THREE.Color();r.getClearColor(o);const oa=r.getClearAlpha();r.setClearColor('#ff0000',1);r.clear();r.setClearColor(o,oa);this.cl=1}
  if(CIN.ao||a.kV.value)this.cl=0;b.tC.value=rb.texture;b.kM.value=shake>0?0:CIN.mb;b.kA.value=CIN.ao;b.kV.value=a.kV.value*CIN.hv;b.vc.value.copy(sun.color);this.q.material=this.b;r.setRenderTarget(this.renderToScreen?null:wb);this.q.render(r);this.pPV.copy(this.PV)}
}
let cineP=null;
let cineL=2;try{const v=localStorage.getItem('wx_cine');if(v!==null)cineL=clamp(+v||0,0,2)}catch(e){}
/* si l'appareil peine : d'abord les effets, puis la qualité */
function easeDown(){if(cineL>0&&QUAL>1){cineL--;applyCine();if(!cineL)setQuality(QUAL);try{localStorage.setItem('wx_cine',cineL)}catch(e){}return true}if(QUAL>0){setQuality(QUAL-1);return true}return false}
function applyCine(){const v=(k,q)=>OPT[k]<0?QUAL>1&&cineL>=q:!!OPT[k];CIN.ao=v('ao',1)?1:0;CIN.vol=v('ray',2)?1:0;CIN.mb=v('mb',2)?.55:0;CIN.rf=v('rf',2)?1:0;if(cineP)cineP.enabled=!!(CIN.ao||CIN.vol||CIN.mb)}
/* miroir de l'eau : la scène rendue une seconde fois, vue de dessous */
const RF={rt:null,cam:null,m:{value:new THREE.Matrix4(),isU:1},t:{value:null,isU:1},k:{value:0,isU:1}};
function drawMirror(){const wet=G.riv&&MAPS[mapId].liq!=='lave';if(!CIN.rf||!wet||QUAL<1){RF.k.value=0;return}
 const D=demo?26:22/cam.z+4,cx=cam.x/T,cz=cam.y/T;if(!G.riv.some(v=>Math.hypot(v[0]-cx,v[1]-cz)<D*1.3))return;if(RF.k.value&&frameN%2)return;
 if(!RF.rt){RF.rt=new THREE.WebGLRenderTarget(768,384,{type:THREE.HalfFloatType});RF.cam=new THREE.PerspectiveCamera();RF.t.value=RF.rt.texture}
 const c=RF.cam,wy=.03,f=new THREE.Vector3(0,0,-1).applyQuaternion(cam3.quaternion),up=new THREE.Vector3(0,1,0).applyQuaternion(cam3.quaternion);c.position.copy(cam3.position);c.position.y=2*wy-c.position.y;c.up.set(up.x,-up.y,up.z);c.lookAt(c.position.x+f.x,c.position.y-f.y,c.position.z+f.z);c.projectionMatrix.copy(cam3.projectionMatrix);c.updateMatrixWorld();c.matrixWorldInverse.copy(c.matrixWorld).invert();
 RF.m.value.set(.5,0,0,.5,0,.5,0,.5,0,0,.5,.5,0,0,0,1).multiply(c.projectionMatrix).multiply(c.matrixWorldInverse);
 const pl=new THREE.Plane().setFromNormalAndCoplanarPoint(new THREE.Vector3(0,1,0),new THREE.Vector3(0,wy-.02,0)).applyMatrix4(c.matrixWorldInverse),cp=new THREE.Vector4(pl.normal.x,pl.normal.y,pl.normal.z,pl.constant),e=c.projectionMatrix.elements,q=new THREE.Vector4((Math.sign(cp.x)+e[8])/e[0],(Math.sign(cp.y)+e[9])/e[5],-1,(1+e[10])/e[14]);cp.multiplyScalar(2/cp.dot(q));e[2]=cp.x;e[6]=cp.y;e[10]=cp.z+1;e[14]=cp.w;c.projectionMatrixInverse.copy(c.projectionMatrix).invert();
 const au=R3.shadowMap.autoUpdate;R3.shadowMap.autoUpdate=false;R3.setRenderTarget(RF.rt);R3.clear();R3.render(scene,c);R3.setRenderTarget(null);R3.shadowMap.autoUpdate=au;RF.k.value=1}
/* phares : nappe de lumière devant les véhicules */
let beamG=null,beamM=null;
function beamInit(){const c=document.createElement('canvas');c.width=256;c.height=128;const x=c.getContext('2d'),d=x.createImageData(256,128);for(let j=0;j<128;j++)for(let i=0;i<256;i++){const u=i/255,v=(j/127-.5)*2,w=.1+u*.78;let s=0;for(const o of [-.1,.1]){const q=(v-o*(1+u))/w;s+=Math.max(0,1-q*q)**2.2}s*=Math.min(1,u*14)*Math.pow(1-u,1.7);d.data[(j*256+i)*4]=d.data[(j*256+i)*4+1]=d.data[(j*256+i)*4+2]=Math.min(255,s*200);d.data[(j*256+i)*4+3]=255}x.putImageData(d,0,0);const t=new THREE.CanvasTexture(c);
 beamG=new THREE.PlaneGeometry(1,1,8,4).rotateX(-Math.PI/2).translate(.5,0,0);beamM=reliefMat(fogify(new THREE.MeshBasicMaterial({map:t,color:'#ffdca0',transparent:true,blending:THREE.AdditiveBlending,depthWrite:false,toneMapped:false})))}
const SKG=new THREE.BoxGeometry(1,1.3,1).translate(0,-.65,0);{const n=SKG.attributes.position.count,c=new Float32Array(n*3).fill(.13);SKG.setAttribute('color',new THREE.BufferAttribute(c,3))}
