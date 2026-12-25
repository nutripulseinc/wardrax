/* Formations : décalages (avant, côté) en cases ; rang 0 = devant */
const ROLE=u=>u.air?1:u.d.heal||u.d.cap||u.k==='harv'?3:u.k==='arty'||u.k==='mlrs'||u.k==='sniper'?2:u.d.f==='inf'?1:0;
function formOff(kind,n){
 const o=[];
 if(kind==='ligne'){const per=Math.min(n,14);for(let i=0;i<n;i++){const row=Math.floor(i/per),c=i%per,m=Math.min(per,n-row*per);o.push([-row*1.15,(c-(m-1)/2)*1.05])}}
 else if(kind==='colonne'){for(let i=0;i<n;i++)o.push([-Math.floor(i/2)*1.05,(i%2-.5)*1.05*(n>1?1:0)])}
 else if(kind==='coin'){for(let i=0;i<n;i++){const k=Math.ceil(i/2);o.push([-k*.9,(i%2?1:-1)*k*.95])}}
 else if(kind==='disperse'){const w=Math.ceil(Math.sqrt(n));for(let i=0;i<n;i++){const r=Math.floor(i/w),c=i%w,m=Math.min(w,n-r*w);o.push([-r*2.1+(c%2)*.7,(c-(m-1)/2)*2.2])}}
 else{const w=Math.ceil(Math.sqrt(n*1.4));for(let i=0;i<n;i++){const r=Math.floor(i/w),c=i%w,m=Math.min(w,n-r*w);o.push([-r*1,(c-(m-1)/2)*1])}}
 return o;
}
function centroid(us){let x=0,y=0;for(const u of us){x+=u.x;y+=u.y}return[x/us.length,y/us.length]}
/* Attribue à chaque unité une case libre autour du point, selon la formation */
function slots(units,wx,wy,ang,kind){
 const us=[...units].sort((a,b)=>ROLE(a)-ROLE(b)||a.id-b.id),off=formOff(kind,us.length),used=new Set(),c=Math.cos(ang),s=Math.sin(ang);
 const mid=off.reduce((a,o)=>a+o[0],0)/off.length,res=[];
 // dans chaque rôle, garder l'ordre latéral actuel pour éviter que les unités se croisent
 const side=u=>-(u.x-wx)*s+(u.y-wy)*c;let i=0;
 while(i<us.length){let j=i;while(j<us.length&&ROLE(us[j])===ROLE(us[i]))j++;const seg=us.slice(i,j).sort((a,b)=>side(a)-side(b)),of=off.slice(i,j).sort((a,b)=>a[1]-b[1]);seg.forEach((u,q)=>{us[i+q]=u;off[i+q]=of[q]});i=j}
 us.forEach((u,q)=>{const f=(off[q][0]-mid)*T,l=off[q][1]*T;let gx=clamp(wx+c*f-s*l,T,MW*T-T),gy=clamp(wy+s*f+c*l,T,MH*T-T);
  if(!u.air){let tx=Math.floor(gx/T),ty=Math.floor(gy/T);if(!passable(tx,ty)||used.has(ty*MW+tx)){let best=null,bd=1e9;for(let r=1;r<9&&!best;r++)for(let dy=-r;dy<=r;dy++)for(let dx=-r;dx<=r;dx++){if(Math.max(Math.abs(dx),Math.abs(dy))!==r)continue;const nx=tx+dx,ny=ty+dy;if(!passable(nx,ny)||used.has(ny*MW+nx))continue;const d=dx*dx+dy*dy;if(d<bd){bd=d;best=[nx,ny]}}if(best){tx=best[0];ty=best[1];gx=(tx+.5)*T;gy=(ty+.5)*T}}used.add(ty*MW+tx)}
  res.push([u,gx,gy])});
 return res;
}
function order(u,o){u.o=o;u.idleT=0;if(o.gx!==undefined)moveTo(u,o.gx,o.gy)}
function issueMove(units,wx,wy,am,kind,next){
 if(!units.length)return;const [cx,cy]=centroid(units);let ang=Math.atan2(wy-cy,wx-cx);if(Math.hypot(wx-cx,wy-cy)<T)ang=units[0].ang;
 kind=kind||(units[0].team?'coin':G.form);
 const sp=units.length>1&&kind!=='disperse'?Math.min(...units.map(u=>u.d.spd))*1.05:0;
 for(const [u,gx,gy] of slots(units,wx,wy,ang,kind)){const o={t:am&&u.d.wp?'amove':'move',gx,gy,face:ang};if(sp)o.spd=Math.min(u.d.spd,Math.max(sp,u.d.spd*.45));if(next)o.next=next(u,gx,gy);order(u,o)}
}
function issuePatrol(units,wx,wy){
 const [cx,cy]=centroid(units);for(const [u,gx,gy] of slots(units,wx,wy,Math.atan2(wy-cy,wx-cx),G.form))order(u,{t:u.d.wp?'amove':'move',gx,gy,pat:[u.x,u.y]});
}
const canHit=(u,t)=>u.d.wp&&(t.air?u.d.wp.aa:u.d.wp.ag);
function issueAtk(units,t,tac){
 tac=tac||'front';const [cx,cy]=centroid(units),base=Math.atan2(cy-t.y,cx-t.x),fit=units.filter(u=>canHit(u,t));
 for(const u of units){if(fit.includes(u))continue;
  if(u.d.cap&&t.b&&t.team!==u.team&&t.k!=='wall'){u.o={t:'cap',tg:t};u.rp=0}
  else if(!u.d.wp||tac==='front'){const k=u.d.heal||u.d.cap?4*T:2*T;order(u,{t:'move',gx:t.x+Math.cos(base)*k,gy:t.y+Math.sin(base)*k})}}
 const at={t:'atk',tg:t};
 if(tac==='front'||fit.length<3||t.air){for(const u of fit){u.o={...at};u.rp=0}return}
 const pos=(u,a,r)=>{const gx=clamp(t.x+Math.cos(a)*r,T,MW*T-T),gy=clamp(t.y+Math.sin(a)*r,T,MH*T-T);return[gx,gy]};
 const byAng=[...fit].sort((a,b)=>adiff(base,Math.atan2(a.y-t.y,a.x-t.x))-adiff(base,Math.atan2(b.y-t.y,b.x-t.x))),n=byAng.length;
 if(tac==='cercle')byAng.forEach((u,i)=>{const a=base+(i/n-.5+.5/n)*6.283,r=Math.max(1.4,u.d.wp.rng*.8)*T+(t.b?t.rad*.8:0),[gx,gy]=pos(u,a,r);order(u,{t:'move',gx,gy,next:{...at}})});
 else byAng.forEach((u,i)=>{const s=i<n/2?-1:1,a=base+s*(1.35+.12*(i%3)),r=(u.d.wp.rng+1.5+.8*(i%3))*T+(t.b?t.rad:0),[gx,gy]=pos(u,a,r);order(u,{t:'move',gx,gy,next:{...at}})});
}
/* Escouades */
const squad=n=>G.ents.filter(e=>!e.dead&&!e.b&&e.team===0&&e.sq===n);
function setSquad(n,us){for(const u of squad(n))u.sq=0;for(const u of us)if(!u.b&&u.team===0)u.sq=n}
/* Frappe orbitale */
function callStrike(team,x,y){G.strikes.push({team,x,y,t:3});say(team?'Alerte : frappe orbitale ennemie':'Frappe orbitale en approche');if(team)G.ping={x,y,t:3}}
function updStrikes(dt){for(const s of G.strikes){s.t-=dt;if(rnd()<dt*8)G.fx.push({k:'ring',x:s.x,y:s.y,r0:3.4*T,r1:10,c:s.team?'#ff5a4a':'#8fe6ff',l:.5,ml:.5});
  if(s.t<=0){s.dead=1;for(let i=0;i<5;i++)G.fx.push({k:'beam',x1:s.x+(rnd()-.5)*24,y1:s.y+(rnd()-.5)*24,a1:1600,x2:s.x,y2:s.y,a2:0,c:'#a8ecff',w:i?14:46,l:.7+i*.1,ml:1.1});
   for(const e of G.ents)if(!e.dead&&e.team!==s.team){const d=Math.hypot(e.x-s.x,e.y-s.y)-(e.b?e.rad*.7:0);if(d<3.6*T)damage(e,1100*(1-.6*d/(3.6*T)),null)}
   boom(s.x,s.y,3.4,'#8fe6ff');boom(s.x,s.y,2.4,'#ffb347');addScorch(s.x,s.y,6);sfx('orb');shake=1}}
 G.strikes=G.strikes.filter(s=>!s.dead)}

