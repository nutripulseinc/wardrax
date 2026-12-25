rep("/* ---- bâtiments ---- */","/* ---- bâtiments ---- */\n"+open('more_b.js').read())
i=js.index("function unitModel(");k=js.index(" default:return null}",i);js=js[:k]+open('more_u.js').read()+js[k:]
rep("function buildModel(k,t){","""const pad=b=>b.pl([[-.36,-.46],[.36,-.46],[.46,-.36],[.46,.36],[.36,.46],[-.36,.46],[-.46,.36],[-.46,-.36]],.07,0,'#77756f',{b:.018});
/* pièces 3D des modules, posées aux coins du bâtiment */
function modPart(m,t){const b=MB(),P=PAL,a=TA[t],g=TG[t],PI=Math.PI;b.cyl(.13,.15,.05,0,.025,0,P.dk,{seg:8});switch(m){
case 'turbo':b.cyl(.085,.095,.26,0,.18,0,P.gm,{seg:14}).tor(.095,.018,0,.12,0,P.lt,{seg:18}).tor(.095,.018,0,.24,0,P.lt,{seg:18}).gcyl(.09,.09,.03,0,.18,0,'#ffd24a',2,{seg:14}).cyl(.05,.085,.06,0,.34,0,P.dk,{seg:12});break;
case 'deep':b.box(.16,.2,.16,0,.15,0,'#8d8c86').geo(new THREE.OctahedronGeometry(.075),0,.33,0,'#a77bff',{m:1.5}).cyl(.02,.02,.2,.09,.2,.09,P.lt,{seg:7});break;
case 'chain':b.cyl(.06,.08,.08,0,.09,0,'#c9861f',{seg:12}).li(0,.13,0,.04,.32,0,.03,.024,'#c9861f').li(.04,.32,0,.2,.26,.04,.024,.018,'#c9861f').box(.05,.03,.06,.21,.24,.04,P.dk).gsph(.018,.21,.215,.04,'#ffd58a',2);break;
case 'elite':b.box(.03,.26,.03,0,.18,0,P.gm).box(.2,.14,.02,0,.32,0,P.bl).gbox(.17,.11,.008,0,.32,.013,g,1.2).gbox(.17,.11,.008,0,.32,-.013,g,1.2);break;
case 'optic':b.cyl(.025,.035,.26,0,.17,0,P.gm,{seg:9}).box(.14,.08,.08,.02,.33,0,P.dk).cyl(.035,.035,.03,.1,.33,0,P.lt,{rz:PI/2,seg:12}).gcyl(.026,.026,.006,.118,.33,0,'#ff5a3a',2,{rz:PI/2,seg:12});break;
case 'cryo':b.cyl(.07,.07,.24,0,.17,0,'#c4d6de',{seg:14}).sph(.07,0,.29,0,'#c4d6de',{half:1,seg:14,seg2:5}).gcyl(.073,.073,.035,0,.2,0,'#8fe6ff',1.8,{seg:14}).cyl(.012,.012,.12,.08,.12,0,P.lt,{rz:1,seg:6});break;
case 'ampli':b.cyl(.04,.06,.1,0,.1,0,P.gm,{seg:10});for(let i=0;i<4;i++)b.tor(.06,.013,0,.16+i*.045,0,'#a5672f',{seg:16,mt:[.8,.35]});b.gsph(.04,0,.36,0,'#ff6a4a',2.2);break;
case 'guns':b.cyl(.09,.1,.08,0,.08,0,P.gm,{seg:12}).box(.16,.1,.13,0,.17,0,PNT[t]);for(const s of [-1,1])b.cyl(.014,.014,.2,.16,.18,s*.035,P.bl,{rz:PI/2,seg:8});b.box(.08,.006,.08,-.02,.223,0,a);break;
case 'scan':b.cyl(.014,.02,.5,0,.28,0,P.lt,{seg:7}).box(.02,.02,.24,0,.42,0,P.lt).box(.02,.02,.16,0,.35,0,P.lt).gsph(.025,0,.55,0,'#ffb04a',2.4);break;
case 'armor':b.pr([[-.05,0],[.05,0],[.02,.24],[-.03,.24]],.3,0,PNT[t],{b:.012,x:.06,y:.03}).pr([[-.05,0],[.05,0],[.02,.24],[-.03,.24]],.3,.06,PNT[t],{b:.012,ry:-PI/2,y:.03}).box(.03,.02,.24,.045,.275,0,a);break;
case 'nano':b.cyl(.06,.07,.1,0,.1,0,P.wh,{seg:12}).gsph(.075,0,.22,0,'#7dffb0',1.5).tor(.09,.01,0,.22,0,P.lt,{seg:20}).tor(.09,.01,0,.22,0,P.lt,{seg:20,rx:0});break}return b.done()}
const MODM={};const getMod=(m,t,z)=>{const i=m+t+z;if(!MODM[i]){const p=MODM[i]=modPart(m,t);for(const g of [p.hull,p.glow])if(g)g.scale(z,z,z)}return MODM[i]};
/* blindage réactif ajouté sur les véhicules */
const KITM={};function getKit(k,t){const id=k+t;if(KITM[id])return KITM[id];const m=getModel(k,t);m.body.hull.computeBoundingBox();const B=m.body.hull.boundingBox,b=MB(),L=B.max.x-B.min.x,n=Math.max(3,Math.round(L/.12)),l=L*.8/n,cx=(B.max.x+B.min.x)/2,y=Math.min(.16,B.max.y*.5);for(const s of [-1,1])for(let i=0;i<n;i++)b.box(l*.86,.06,.022,cx-L*.4+l*(i+.5),y,(s>0?B.max.z:B.min.z)+s*.006,i%2?PNT[t]:PNT2[t],{rx:s*-.12}).box(l*.3,.014,.006,cx-L*.4+l*(i+.5),y+.018,(s>0?B.max.z:B.min.z)+s*.02,TA[t],{nc:1});return KITM[id]=b.done()}
const MPOS=[[1,1],[-1,1],[1,-1]];
function buildModel(k,t){""")
rep("   if(m.tur){const w=e.d.wp,rc=w&&w.rof>.5?clamp((e.cd/w.rof-.75)*4,0,1)*.08:0;","   if(e.mods&&e.bt>=1)for(let i=0;i<e.mods.length;i++){const S=e.d.w*e.d.h>1?1.55:1,q=MPOS[i],o=e.d.w*e.d.h>1?.2:.1;child(getMod(e.mods[i],e.team,S),hullMat,q[0]*(e.d.w/2-o),.08,q[1]*(e.d.h/2-o),0,0,0,br)}\n   if(m.tur){const w=e.d.wp,rc=w&&w.rof>.5?clamp((e.cd/w.rof-.75)*4,0,1)*.08:0;")
rep("e.k==='radar'?.6:","e.k==='radar'?.6:e.k==='uplink'?.35:e.k==='watch'?.8:e.k==='drill'?(lowPow(e.team)?0:5):")
rep("  part(m.body,mt,bM,br);\n  if(m.tur)","  part(m.body,mt,bM,br);if(G.tec[e.team].varm&&e.d.f==='veh'&&e.k!=='spider')part(getKit(e.k,e.team),mt,bM,br);\n  if(m.tur)")
rep("r[4]===1?now*40:0,r[4]?0:now*34","r[4]===1?now*40:0,r[4]===3?now*2.2:r[4]?0:now*34")
ra("e.k==='mecha'?5:9","e.k==='mecha'?5:e.k==='spider'?7:9")
ra("(e.k==='mecha'?.4:.65)","(e.k==='mecha'?.4:e.k==='spider'?.16:.65)")
rep("k!=='mecha'?0:.95","k!=='mecha'&&k!=='spider'?0:.95")
