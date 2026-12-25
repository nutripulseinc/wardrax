
/* ---------- écran titre ---------- */
const TT={on:true,x:$('fx').getContext('2d'),em:[],sm:[],fl:[],tr:[],nt:.6,nf:.4,px:0,py:0};
{const s=document.createElement('canvas');s.width=s.height=64;const q=s.getContext('2d'),g=q.createRadialGradient(32,32,0,32,32,32);g.addColorStop(0,'rgba(190,185,180,.5)');g.addColorStop(.5,'rgba(150,140,135,.18)');g.addColorStop(1,'rgba(120,110,105,0)');q.fillStyle=g;q.fillRect(0,0,64,64);TT.sp=s;for(let i=0;i<70;i++)TT.em.push(ember(true));for(let i=0;i<14;i++)TT.sm.push({x:Math.random()*1344,y:560+Math.random()*190,r:150+Math.random()*180,v:6+Math.random()*14,a:.1+Math.random()*.16})}
function ember(a){const s=Math.random()<.5;return{x:s?Math.random()*430:914+Math.random()*430,y:a?Math.random()*756:600+Math.random()*170,vx:14+Math.random()*26,vy:-22-Math.random()*60,r:.7+Math.random()*1.9,p:Math.random()*6,l:1+Math.random()}}
/* repères dans l'illustration : phares, canons, horizon */
function drawTitle(t,dt){
 const x=TT.x,k=896/1344,rad=(X,Y,r,c)=>{const g=x.createRadialGradient(X,Y,0,X,Y,r);g.addColorStop(0,c);g.addColorStop(1,'rgba(0,0,0,0)');x.fillStyle=g;x.fillRect(X-r,Y-r,r*2,r*2)};
 x.setTransform(k,0,0,k,0,0);x.clearRect(0,0,1344,756);x.globalCompositeOperation='source-over';
 for(const s of TT.sm){s.x+=s.v*dt;if(s.x>1344+s.r)s.x=-s.r;x.globalAlpha=s.a;x.drawImage(TT.sp,s.x-s.r,s.y-s.r*.45,s.r*2,s.r*.9)}
 x.globalAlpha=1;x.globalCompositeOperation='lighter';
 for(const [X,Y,a0,am,sp,L] of [[118,297,.62,.34,.42,330],[1219,232,2.05,.36,.33,400]]){const a=a0+Math.sin(t*sp+X)*am,g=x.createRadialGradient(X,Y,4,X,Y,L);g.addColorStop(0,'rgba(205,228,240,.6)');g.addColorStop(.35,'rgba(170,205,225,.17)');g.addColorStop(1,'rgba(150,190,215,0)');x.fillStyle=g;x.beginPath();x.moveTo(X,Y);x.arc(X,Y,L,a-.085,a+.085);x.fill();rad(X,Y,26,'rgba(225,240,250,.8)')}
 // lueur des néons, tour rouge
 const pu=.5+.5*Math.sin(t*1.7);for(const [X,Y,r,m] of [[672,160,120,.3],[672,600,120,.32],[262,372,70,.24],[1068,378,70,.24],[472,275,70,.22],[872,275,70,.22]])rad(X,Y,r,`rgba(255,130,30,${(m*(.35+.65*pu)).toFixed(3)})`);
 if(Math.sin(t*2.6)>.3){rad(67,192,16,'rgba(255,50,40,.9)');rad(1255,134,16,'rgba(255,50,40,.9)')}
 if(Math.random()<dt*1.1)TT.arc=.12;if((TT.arc-=dt)>0){x.strokeStyle='rgba(150,235,255,.85)';x.lineWidth=2;for(const [X,Y] of [[508,372],[968,372]]){x.beginPath();x.moveTo(X-14,Y-46);for(let i=1;i<6;i++)x.lineTo(X-14+i*7+(Math.random()-.5)*16,Y-46+i*19);x.stroke();rad(X+4,Y,60,'rgba(80,200,255,.4)')}}
 // explosions à l'horizon
 if((TT.nf-=dt)<0){TT.nf=.5+Math.random()*1.7;const s=Math.random()<.5;TT.fl.push({x:s?60+Math.random()*300:980+Math.random()*320,y:480+Math.random()*50,l:.55,r:70+Math.random()*120})}
 TT.fl=TT.fl.filter(f=>(f.l-=dt)>0);for(const f of TT.fl){const a=f.l/.55;rad(f.x,f.y,f.r*(1.5-a*.5),`rgba(255,${120+80*a|0},50,${(a*a*.75).toFixed(3)})`)}
 // tirs des deux tourelles
 if((TT.nt-=dt)<0){TT.nb=(TT.nb||0)+1;const s=TT.sd||0;if(TT.nb>7){TT.nb=0;TT.sd=1-s;TT.nt=.7+Math.random()*1.4}else TT.nt=.09;const m=s?[[1270,436],[1291,446]][TT.nb&1]:[[84,436],[63,448]][TT.nb&1],a=s?-.52:Math.PI+.5;TT.tr.push({x:m[0],y:m[1],mx:m[0],my:m[1],c:Math.cos(a+(Math.random()-.5)*.05),s:Math.sin(a+(Math.random()-.5)*.05),l:.5,f:1})}
 TT.tr=TT.tr.filter(q=>(q.l-=dt)>0);for(const q of TT.tr){if(q.f){q.f=0;rad(q.mx,q.my,46,'rgba(255,205,120,.95)')}q.x+=q.c*1500*dt;q.y+=q.s*1500*dt;x.strokeStyle='rgba(255,205,130,.9)';x.lineWidth=2.4;x.beginPath();x.moveTo(q.x,q.y);x.lineTo(q.x-q.c*46,q.y-q.s*46);x.stroke()}
 // braises
 for(let i=0;i<TT.em.length;i++){const e=TT.em[i];e.p+=dt*3;e.x+=(e.vx+Math.sin(e.p)*22)*dt;e.y+=e.vy*dt;if(e.y<-10||e.x>1360){TT.em[i]=ember();continue}const a=clamp(e.y/500,.1,1)*(.6+.4*Math.sin(e.p*2.3));x.fillStyle=`rgba(255,150,50,${(a*.22).toFixed(3)})`;x.beginPath();x.arc(e.x,e.y,e.r*3.2,0,7);x.fill();x.fillStyle=`rgba(255,215,150,${a.toFixed(3)})`;x.beginPath();x.arc(e.x,e.y,e.r,0,7);x.fill()}
 x.globalCompositeOperation='source-over';
 const z=1.025+.018*Math.sin(t*.16);$('art').style.transform=`translate(calc(-50% + ${(Math.sin(t*.11)*7-TT.px*8).toFixed(1)}px),calc(-50% + ${(-TT.py*5).toFixed(1)}px)) scale(${z.toFixed(4)})`;
}
const STILL=matchMedia('(prefers-reduced-motion:reduce)').matches;
addEventListener('pointermove',e=>{TT.px+=(e.clientX/innerWidth*2-1-TT.px)*.08;TT.py+=(e.clientY/innerHeight*2-1-TT.py)*.08},{passive:true});
function showTitle(v){TT.on=v;$('title').classList.toggle('off',!v)}
$('bPlay').onclick=()=>{if(!ready3)return;initAudio();goFull();showTitle(false);if(!G.war)demoScene()};
$('bBack').onclick=()=>showTitle(true);
/* bataille de démonstration derrière le choix de mission */
const warX=()=>{const w=G.war;for(const e of G.ents)if(e.wr&&e.hp<e.mhp*.45)e.hp=e.mhp;if((w.t-=1/30)<0){w.t=2.5;for(const e of G.ents)if(e.wr&&!e.b){const f=G.ents.find(o=>o.wr&&o.team!==e.team&&!o.b&&(!o.air||e.d.wp&&e.d.wp.aa));if(f&&Math.hypot(e.x-e.hx,e.y-e.hy)>T*2.2)e.o={t:'move',x:e.hx,y:e.hy}}}G.vis.fill(1);G.exp.fill(1)};
