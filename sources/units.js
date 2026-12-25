function done1(u){const o=u.o;
 if(o.pat){const b=[o.gx,o.gy];order(u,{t:o.t,gx:o.pat[0],gy:o.pat[1],pat:b});return}
 if(o.next){const n=o.next;if(n.gx!==undefined)order(u,n);else{u.o=n;u.rp=0;u.path=null}return}
 const f=o.face;idle(u);u.face=f}
const LEASH={aggr:15,def:6,hold:0};
function updUnit(u,dt){
 const d=u.d,o=u.o;u.anim+=dt;u.mv=0;if(u.hit>0)u.hit-=dt;if(u.rev>0)u.rev-=dt;
 if(u.stun>0){u.stun-=dt;if(rnd()<dt*8)spark(u.x,u.y,10,'#7db8ff',1);return}
 if(u.cd>0)u.cd-=dt;u.scan-=dt;u.rp-=dt;
 switch(o.t){
  case 'idle':
   u.idleT+=dt;
   if(u.k==='harv'){if(u.idleT>1.5)u.o={t:'harv',s:'seek'};break}
   if(d.heal){if(u.scan<=0&&u.st!=='hold'){u.scan=.6;const t=findHeal(u);if(t)u.o={t:'heal',tg:t}}break}
   if(d.wp&&u.scan<=0){u.scan=.35+rnd()*.2;const R=u.team||u.st==='aggr'?d.vis+1:u.st==='hold'?d.wp.rng:Math.max(d.wp.rng+1.5,d.vis*.8);const t=u.k==='kami'&&!u.team?null:findTarget(u,R);if(t)u.o={t:'atk',tg:t,auto:1,hx:u.x,hy:u.y}}
   if(u.face!==undefined&&!d.jet){u.ang=turn(u.ang,u.face,3*dt);if(d.tur)u.tang=turn(u.tang,u.face,3*dt)}
   if(u.air&&d.jet){u.ang+=dt*.8;u.x+=Math.cos(u.ang)*d.spd*T*dt*.5;u.y+=Math.sin(u.ang)*d.spd*T*dt*.5}
   break;
  case 'move':if(d.tur)u.tang=turn(u.tang,u.ang,3*dt);if(follow(u,dt))done1(u);break;
  case 'amove':
   if(d.tur)u.tang=turn(u.tang,u.ang,3*dt);
   if(u.scan<=0){u.scan=.35;const t=findTarget(u,d.wp.rng+2.5);if(t){u.o={t:'atk',tg:t,res:o};break}}
   if(follow(u,dt))done1(u);break;
  case 'atk':atkLogic(u,dt);break;
  case 'harv':harvLogic(u,dt);break;
  case 'heal':healLogic(u,dt);break;
  case 'cap':{const t=o.tg;if(!t||t.dead||t.team===u.team){idle(u);break}
   if(Math.hypot(t.x-u.x,t.y-u.y)<t.rad+T*1.2){
    if(t.k==='hq'&&t.hp>t.mhp*.35){t.hp-=t.mhp*.3;if(!u.team)say('QG saboté : affaiblis-le encore pour le capturer')}
    else{t.team=u.team;t.tg=null;t.rally=null;recalcPow();if(!u.team){say(t.d.n+' capturé');sfx('ready')}else say('Un de nos bâtiments a été capturé');G.sel=G.sel.filter(e=>e!==t)}
    G.fx.push({k:'ring',x:t.x,y:t.y,r0:6,r1:t.rad*1.6,c:TEAMC[u.team],l:.8,ml:.8});u.dead=1;u.hp=0;break}
   if(u.rp<=0||!u.path){u.rp=1;moveTo(u,t.x,t.y)}follow(u,dt);break}
 }
}
function atkLogic(u,dt){
 const o=u.o,t=o.tg,w=u.d.wp;
 if(!w||!t||t.dead||t.team===u.team||(u.team===0&&!t.b&&!G.vis[tIdx(t)])){if(o.res){u.o=o.res;moveTo(u,o.res.gx,o.res.gy)}else if(o.auto&&u.st!=='aggr'&&Math.hypot(u.x-o.hx,u.y-o.hy)>T*1.5)order(u,{t:'move',gx:o.hx,gy:o.hy});else idle(u);return}
 const L=u.team?12:LEASH[u.st];
 if(o.auto&&L&&Math.hypot(u.x-o.hx,u.y-o.hy)>L*T){order(u,{t:'move',gx:o.hx,gy:o.hy});return}
 const dd=Math.hypot(t.x-u.x,t.y-u.y)-(t.b?t.rad*.8:0),a=Math.atan2(t.y-u.y,t.x-u.x);
 if(u.d.jet){u.ang=turn(u.ang,a,(u.k==='bomber'?1.6:2.6)*dt);u.tang=u.ang;u.x+=Math.cos(u.ang)*u.d.spd*T*dt;u.y+=Math.sin(u.ang)*u.d.spd*T*dt;u.mv=1;if(dd<w.rng*T&&u.cd<=0&&Math.abs(adiff(u.ang,a))<.5)fire(u,t);return}
 if(u.st==='hold'&&!u.team&&(o.auto||o.res)&&dd>w.rng*T){if(o.res){u.o=o.res;moveTo(u,o.res.gx,o.res.gy)}else idle(u);return}
 if(w.min&&dd<w.min*T&&u.st!=='hold'){if(u.rp<=0||!u.path){u.rp=1;moveTo(u,u.x-(t.x-u.x)*.8,u.y-(t.y-u.y)*.8)}follow(u,dt);return}
 if(dd>w.rng*T){if(u.rp<=0||!u.path){u.rp=.8;moveTo(u,t.x,t.y)}follow(u,dt);if(u.d.tur)u.tang=turn(u.tang,u.ang,4*dt);return}
 u.path=null;let diff;
 if(u.d.tur){u.tang=turn(u.tang,a,4*dt);diff=adiff(u.tang,a)}else{u.ang=turn(u.ang,a,6*dt);u.tang=u.ang;diff=adiff(u.ang,a)}
 if(u.air&&u.k!=='kami'){u.x+=Math.cos(u.anim*1.3)*8*dt;u.y+=Math.sin(u.anim*1.7)*8*dt}
 if(u.cd<=0&&(Math.abs(diff)<.25||u.k==='kami')&&!(w.min&&dd<w.min*T))fire(u,t);
}
