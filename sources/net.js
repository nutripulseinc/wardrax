/* ---------- jeu en ligne ---------- */
/* L'hôte fait tourner la partie ; les autres envoient leurs ordres et affichent l'état reçu.
   Liaison directe entre téléphones quand le réseau le permet, sinon par le relais. */
const NV=1,RELAY=window.__wxr||'wss://cxpdbndlgfrqnyndtsam.supabase.co/realtime/v1/websocket?apikey=sb_publishable_-UGwCGwf_pqhBS2I69-0Zg_eUxeFiNV&vsn=1.0.0';
const KL=[...Object.keys(BD),...Object.keys(UD)],KI=Object.fromEntries(KL.map((k,i)=>[k,i])),MK=Object.keys(MD),RK=Object.keys(RD),OT=['idle','move','amove','atk','harv','heal','cap'],STS=['def','aggr','hold'];
const esc=s=>String(s).replace(/[&<>"']/g,c=>'&#'+c.charCodeAt(0)+';'),nn=v=>Number.isFinite(+v)?+v:0,b36=v=>Math.round(v).toString(36),p36=s=>parseInt(s,36)||0;
const RM={ws:null,ok:0,code:'',me:Math.random().toString(36).slice(2,10),name:'',host:0,hid:'',pl:[],mode:'pvp',map:0,diff:0,cr:5000,st:0,seed:0,q:0,lq:0,peers:{},ref:1,seen:0,tj:0,msg:'',side:0};
try{RM.name=localStorage.getItem('wx_nom')||''}catch(e){}
const raw=(topic,event,payload)=>{if(RM.ws&&RM.ws.readyState===1)RM.ws.send(JSON.stringify({topic,event,payload,ref:String(RM.ref++),join_ref:'1'}))};
const relay=m=>raw('realtime:wardrax-'+RM.code,'broadcast',{type:'broadcast',event:'m',payload:m});
function connect(){if(!RM.code)return;clearTimeout(RM.rt);try{if(RM.ws){RM.ws.onclose=null;RM.ws.close()}}catch(e){}RM.ok=0;let w;try{w=RM.ws=new WebSocket(RELAY)}catch(e){RM.msg='Le jeu en ligne est bloqué ici. Ouvre le jeu depuis son adresse internet.';netUI();return}
 w.onopen=()=>raw('realtime:wardrax-'+RM.code,'phx_join',{config:{broadcast:{ack:false,self:false},presence:{key:''},postgres_changes:[],private:false}});
 w.onmessage=ev=>{let m;try{m=JSON.parse(ev.data)}catch(e){return}if(m.event==='phx_reply'&&m.topic!=='phoenix'&&m.payload){if(m.payload.status==='ok'){if(!RM.ok){RM.ok=1;RM.msg='';if(RM.host)sendLob();else hello();netUI()}}else if(!RM.ok){RM.msg='Le relais a refusé la connexion.';netUI()}}
  else if(m.event==='broadcast'&&m.payload&&m.payload.payload)onNet(m.payload.payload)};
 w.onclose=()=>{if(RM.ok)RM.ko=0;RM.ok=0;if(RM.code){RM.ko=(RM.ko||0)+1;if(!NET.on){RM.msg=RM.ko>2?'Pas de connexion ici. Le jeu en ligne marche depuis tech-strike.vercel.app':'Connexion au relais…';netUI()}RM.rt=setTimeout(connect,1800)}}}
/* envoi : direct si possible, sinon relais */
function nsend(y,d,to){const m={f:RM.me,y,d,q:++RM.q};if(to)m.t=to;
 if(RM.host){let need=0;const s=JSON.stringify(m);for(const p of RM.pl){if(p.id===RM.me||to&&p.id!==to)continue;const c=RM.peers[p.id];if(c&&c.dc&&c.dc.readyState==='open'&&c.dc.bufferedAmount<4e5)try{c.dc.send(s);continue}catch(e){}need=1}if(need)relay(m)}
 else{const c=RM.peers[RM.hid];if(c&&c.dc&&c.dc.readyState==='open')try{c.dc.send(JSON.stringify(m));return}catch(e){}relay(m)}}
const netCmd=(...a)=>{nsend('c',a);return true};
const netTell=(t,m,s)=>nsend('v',['say',t,m,s||'']),netEv=a=>nsend('v',a);
const hello=()=>relay({f:RM.me,y:'hi',d:{n:RM.name,v:NV}});
const lob=()=>({pl:RM.pl.map(p=>[p.id,p.n,p.s]),mode:RM.mode,map:RM.map,diff:RM.diff,cr:RM.cr,st:RM.st,seed:RM.seed,v:NV});
const sendLob=()=>{if(RM.ok)relay({f:RM.me,y:'lob',d:lob()})};
function peer(id,offer){let c=RM.peers[id];if(c&&c.pc)try{c.pc.close()}catch(e){}c=RM.peers[id]={};if(typeof RTCPeerConnection==='undefined')return c;try{
 const pc=c.pc=new RTCPeerConnection({iceServers:[{urls:'stun:stun.l.google.com:19302'},{urls:'stun:stun.cloudflare.com:3478'}]});c.w=[];pc.onicecandidate=e=>{if(e.candidate)relay({f:RM.me,t:id,y:'rtc',d:{c:e.candidate.toJSON()}})};
 const use=dc=>{c.dc=dc;dc.onmessage=e=>{let m;try{m=JSON.parse(e.data)}catch(x){return}if(m.f===id)onNet(m)};dc.onopen=dc.onclose=()=>netUI()};
 if(offer){use(pc.createDataChannel('wx'));pc.createOffer().then(o=>pc.setLocalDescription(o)).then(()=>relay({f:RM.me,t:id,y:'rtc',d:{s:pc.localDescription.toJSON()}})).catch(()=>{})}else pc.ondatachannel=e=>use(e.channel)}catch(e){}return c}
async function onRtc(id,d){let c=RM.peers[id];try{if(d.s){if(d.s.type==='offer')c=peer(id,0);if(!c||!c.pc)return;await c.pc.setRemoteDescription(d.s);c.rd=1;for(const k of c.w.splice(0))await c.pc.addIceCandidate(k);if(d.s.type==='offer'){await c.pc.setLocalDescription(await c.pc.createAnswer());relay({f:RM.me,t:id,y:'rtc',d:{s:c.pc.localDescription.toJSON()}})}}
 else if(d.c&&c&&c.pc){if(c.rd)await c.pc.addIceCandidate(d.c);else c.w.push(d.c)}}catch(e){}}
function onNet(m){if(!m||!m.f||m.f===RM.me||m.t&&m.t!==RM.me||!RM.code)return;const t=performance.now();
 if(RM.host){let p=RM.pl.find(p=>p.id===m.f);
  if(m.y==='hi'){const n=String(m.d&&m.d.n||'Joueur').slice(0,14);if(m.d&&m.d.v!==NV)return;if(!p){if(RM.pl.length>=4){relay({f:RM.me,t:m.f,y:'full'});return}
    const n0=RM.pl.filter(p=>p.s===0).length,n1=RM.pl.length-n0;p={id:m.f,n,s:RM.mode==='pvp'&&n1<n0?1:0};RM.pl.push(p);say(n+' a rejoint la partie');sfx('ready')}p.n=n;p.t=t;if(!p.rtc||!RM.peers[p.id]||(RM.peers[p.id].dc&&RM.peers[p.id].dc.readyState==='closed')){p.rtc=1;peer(p.id,1)}if(NET.host&&G){NET.full=1}sendLob();netUI();return}
  if(!p)return;p.t=t;if(p.off){p.off=0;say(p.n+' est de retour')}
  if(m.y==='c'){if(NET.host&&G&&!G.over&&Array.isArray(m.d))try{doCmd(RM.mode==='pvp'?p.s:0,m.d)}catch(e){console.warn(e)}}
  else if(m.y==='side'){if(!RM.st&&RM.mode==='pvp'){p.s=m.d?1:0;sendLob();netUI()}}
  else if(m.y==='rtc')onRtc(m.f,m.d||{});else if(m.y==='bye'){dropP(p)}
  return}
 if(m.y==='lob'){if(RM.hid&&RM.hid!==m.f)return;const d=m.d||{};if(d.v!==NV){RM.msg='Versions différentes : recharge la page sur les deux téléphones.';netUI();return}
  RM.hid=m.f;RM.seen=t;RM.pl=(d.pl||[]).slice(0,4).map(p=>({id:p[0],n:String(p[1]).slice(0,14),s:p[2]?1:0}));RM.mode=d.mode==='coop'?'coop':'pvp';RM.map=clamp(nn(d.map)|0,0,MAPS.length-1);RM.diff=clamp(nn(d.diff)|0,0,2);RM.cr=nn(d.cr);const me=RM.pl.find(p=>p.id===RM.me),was=RM.st;RM.st=d.st?1:0;RM.seed=nn(d.seed)|0;
  if(me){RM.side=RM.mode==='pvp'?me.s:0;RM.tj=0;RM.msg=''}else if(!was)hello();
  if(me&&RM.st&&(!NET.on||NET.seed!==RM.seed)&&ready3&&RM.dn!==RM.seed)netStart();if(!RM.st&&NET.on&&NET.cl&&G&&!G.over){netStopGame();say('L’hôte est revenu au salon')}netUI();return}
 if(m.f!==RM.hid)return;RM.seen=t;
 if(m.y==='rtc')onRtc(m.f,m.d||{});else if(m.y==='full'){leave('Cette partie est complète (4 joueurs).')}
 else if(m.y==='bye'){const g=NET.on;leave('L’hôte a quitté la partie.');if(g&&!demo){toMenu();panel('net');netUI()}}
 else if((m.y==='s'||m.y==='v')&&NET.cl&&G){if(m.q<=RM.lq)return;RM.lq=m.q;try{m.y==='s'?applySnap(m.d):applyEv(m.d)}catch(e){console.warn(e)}}}
function dropP(p){RM.pl=RM.pl.filter(q=>q!==p);const c=RM.peers[p.id];if(c&&c.pc)try{c.pc.close()}catch(e){}delete RM.peers[p.id];say(p.n+' a quitté la partie');sendLob();netUI();if(NET.host&&NET.pvp&&G&&!G.over&&!RM.pl.some(q=>q.s===1)){netEv(['end',0]);endGame(true)}}
function leave(msg){if(RM.code&&RM.ok)relay({f:RM.me,y:'bye'});const c=RM.ws;RM.code='';RM.ok=0;clearTimeout(RM.rt);for(const p of Object.values(RM.peers))if(p.pc)try{p.pc.close()}catch(e){}RM.peers={};RM.pl=[];RM.hid='';RM.host=RM.st=0;RM.msg=msg||'';if(c){c.onclose=null;setTimeout(()=>{try{c.close()}catch(e){}},300)}Object.assign(NET,{on:0,cl:0,host:0,pvp:0});netUI()}
/* battement régulier : salon, absents, présence */
setInterval(()=>{const t=performance.now(),late=t-(RM.tk||t)>3500;RM.tk=t;if(!RM.code)return;if(++RM.hb%12===0)raw('phoenix','heartbeat',{});if(RM.host){sendLob();for(const p of [...RM.pl]){if(p.id===RM.me)continue;const a=t-(p.t||t);if(late)p.t=t;else if(a>12000&&!p.off&&NET.on){p.off=1;say(p.n+' ne répond plus')}if(!late&&a>(NET.on?60000:15000))dropP(p)}}
 else if(RM.ok){if(RM.hid&&RM.pl.some(p=>p.id===RM.me))relay({f:RM.me,y:'hb'});else{hello();if(++RM.tj>5&&!RM.hid){leave('Aucune partie ouverte avec ce code.')}}if(NET.cl&&!demo&&!late&&!G.over&&t-RM.seen>8000)say('Connexion avec l’hôte interrompue…')}},2000);RM.hb=0;
/* ---- côté hôte ---- */
const uRec=e=>{const o=e.o||{},tg=o.tg&&!o.tg.dead?o.tg.id:0,fire=e.lf!==undefined&&e.d.wp&&G.t-e.lf<e.d.wp.rof*1.25+.3;return[e.id,KI[e.k],e.team,e.x,e.y,((e.ang%6.2832+6.2832)%6.2832)*20,((e.tang%6.2832+6.2832)%6.2832)*20,Math.max(1,e.hp/e.mhp*250),(e.mv?1:0)|(e.stun>0?2:0)|(e.rev>0?4:0)|(e.clk?8:0)|(fire?16:0)|(o.s==='mine'?32:0)|(e.healing?64:0),Math.max(0,OT.indexOf(o.t)),tg,e.load||0,e.rk||0,STS.indexOf(e.st)].map(b36).join()};
const bRec=e=>{const fire=e.lf!==undefined&&e.d.wp&&G.t-e.lf<e.d.wp.rof*1.25+.3,mm=(e.mods||[]).map(m=>MK.indexOf(m).toString(36)).join('')||'-';return[KI[e.k],e.team,e.tx,e.ty,Math.max(1,e.hp/e.mhp*250),e.bt*20,(e.stun>0?2:0)|(e.rev>0?4:0)|(e.clk?8:0)|(fire?16:0)|(e.unl>0?32:0)|(e.rep?64:0),e.tg&&!e.tg.dead?e.tg.id:0,((e.tang||0)%6.2832+6.2832)%6.2832*20,e.chg||0,e.mp?MK.indexOf(e.mp.k)+1:0,e.mp?e.mp.p*30:0].map(b36).concat(mm,b36(e.id)).join()};
function netHost(dt){if((NET.nt=(NET.nt||0)-dt)>0)return;NET.nt=.28;const n=NET.n=(NET.n||0)+1,F=NET.full;NET.full=0;const S=NET.sent||(NET.sent=new Map()),U=[],B=[],D={t:Math.round(G.t*10)/10};
 for(const e of G.ents){if(e.dead)continue;if(!e.b){const r=uRec(e);if(F||S.get(e.id)!==r||(e.id+n)%14===0){S.set(e.id,r);U.push(r)}e.healing=null}else if(F||n%2===0){const r=bRec(e);if(F||S.get(e.id)!==r||(e.id+(n>>1))%9===0){S.set(e.id,r);B.push(r)}}}
 if(U.length)D.u=U.join(';');if(B.length)D.b=B.join(';');if(F||n%3===0)D.a=G.ents.filter(e=>!e.dead).map(e=>b36(e.id)).join();
 if(F||n%2===1)D.e=[G.cr.map(Math.floor),G.pw,G.prod.map(P=>[P.build.k?KI[P.build.k]:-1,+P.build.p.toFixed(2),P.build.ready?1:0,...CATS.map(c=>[+P[c].p.toFixed(2),...P[c].q.map(k=>KI[k])])]),G.tec.map(t=>RK.map(k=>t[k]||0).join('')),G.res.map(r=>r?[RK.indexOf(r.k),+r.p.toFixed(2)]:0),G.sat,Math.round(G.ai.next>1e8?-1:G.ai.next)];
 if(F||n%18===0){const c=[];for(let i=0;i<NN;i++)if(G.cry0[i]>0)c.push(b36(Math.ceil(G.cry[i]/G.cry0[i]*35)));D.c=c.join('')}
 nsend('s',D)}
function doCmd(team,a){const [c,...p]=a,us=l=>Array.isArray(l)?l.slice(0,200).map(i=>G.ents.find(e=>e.id===i)).filter(e=>e&&!e.dead&&!e.b&&e.team===team):[],E=i=>G.ents.find(e=>e.id===i&&!e.dead),X=v=>clamp(nn(v),0,MW*T),bk=k=>typeof k==='string'&&Object.hasOwn(BD,k),uk=k=>typeof k==='string'&&Object.hasOwn(UD,k);
 switch(c){
  case 'mv':{const l=us(p[0]);if(l.length)issueMove(l,X(p[1]),X(p[2]),p[3],Object.hasOwn(FORMS,p[4])?p[4]:'bloc');break}
  case 'pat':{const l=us(p[0]);if(l.length)issuePatrol(l,X(p[1]),X(p[2]),Object.hasOwn(FORMS,p[3])?p[3]:'bloc');break}
  case 'atk':{const l=us(p[0]),t=E(p[1]);if(l.length&&t&&t.team!==team)issueAtk(l,t,Object.hasOwn(TACS,p[2])?p[2]:'front');break}
  case 'heal':{const t=E(p[1]);if(t&&t.team===team)us(p[0]).filter(u=>u.d.heal).forEach(u=>{u.o={t:'heal',tg:t};u.rp=0});break}
  case 'stop':us(p[0]).forEach(idle);break;case 'st':if(STS.includes(p[1]))us(p[0]).forEach(u=>u.st=p[1]);break;
  case 'rally':{const b=E(p[0]);if(b&&b.b&&b.team===team&&b.d.cat)b.rally=[X(p[1]),X(p[2])];break}
  case 'q':if(bk(p[0])||uk(p[0]))enqueue(team,p[0],1);break;case 'x':if(bk(p[0])||uk(p[0]))cancel(p[0],team);break;
  case 'pl':if(bk(p[0]))if(placeB(team,p[0],nn(p[1])|0,nn(p[2])|0)===false)tell(team,'Emplacement impossible');break;
  case 'mod':{const b=E(p[0]);if(b&&Object.hasOwn(MD,p[1]))addMod(team,b,p[1]);break}
  case 'res':if(Object.hasOwn(RD,p[0]))research(team,p[0]);break;case 'gun':useGun(team,X(p[0]),X(p[1]));break;case 'sell':sellB(team,E(p[0]));break}}
/* ---- côté invité ---- */
function applyEv(d){const fl=t=>t^NET.side;if(d[0]==='say'){if(d[1]===NET.side){say(String(d[2]).slice(0,120));if(d[3])sfx(d[3])}}else if(d[0]==='k')callStrike(fl(d[1]),nn(d[2]),nn(d[3]),d[4],d[4]?{x:nn(d[5]),y:nn(d[6])}:null);else if(d[0]==='end'&&!G.over){endGame(d[1]===NET.side)}}
function applySnap(D){const fl=t=>t^NET.side,by=new Map(G.ents.map(e=>[e.id,e]));if(Math.abs(D.t-G.t)>1)G.t=D.t;NET.got=1;const first=!NET.init;
 if(D.e){const e=D.e,o=i=>fl(i);G.cr=[e[0][o(0)],e[0][o(1)]];G.pw=[e[1][o(0)],e[1][o(1)]];for(let t=0;t<2;t++){const q=e[2][o(t)],P=G.prod[t],bk=KL[q[0]]||null,rd=!!q[2];if(t===0&&rd&&!P.build.ready)buildItemsSoon();P.build={k:bk,p:q[1],ready:rd};if(!t&&G.placing&&!WL[G.placing]&&!(bk===G.placing&&rd))G.placing=null;CATS.forEach((c,i)=>{const L=q[3+i]||[0];P[c].p=L[0];P[c].q=L.slice(1).map(i=>KL[i]).filter(Boolean)});
   const tc={};RK.forEach((k,i)=>{const v=+e[3][o(t)][i];if(v)tc[k]=v});const ch=JSON.stringify(tc)!==JSON.stringify(G.tec[t]);G.tec[t]=tc;if(ch)for(const x of G.ents)if(x.team===t)refit(x);const r=e[4][o(t)];G.res[t]=r?{k:RK[r[0]],p:r[1]}:null;G.sat[t]=e[5][o(t)]}G.ai.next=e[6]<0?1e9:e[6]}
 if(D.b)for(const s of D.b.split(';')){const f=s.split(','),id=p36(f[13]),v=f.slice(0,12).map(p36),k=KL[v[0]],tm=fl(v[1]);if(!BD[k])continue;let e=by.get(id);if(e&&e.k!==k)continue;if(!e){G.nid=id;e=spawnB(tm,k,v[2],v[3]);e.bt=v[5]/20;by.set(id,e);if(!tm&&!first&&!WL[k])buildItemsSoon()}
  const ms=f[12]==='-'?[]:[...f[12]].map(c=>MK[p36(c)]).filter(Boolean),sg=ms.join()+tm;if(e.sg!==sg){e.team=tm;e.mods=ms;e.sg=sg;refit(e)}const h=v[4]/250*e.mhp;if(h<e.hp-1){e.hit=.12;if(!tm&&!WL[k]&&G.t-G.alertT>12&&!first){G.alertT=G.t;say('Notre base est attaquée');G.ping={x:e.x,y:e.y,t:3}}}e.hp=h;e.bt=Math.max(e.bt,v[5]/20);e.stun=v[6]&2?.6:0;e.rev=v[6]&4?.8:0;e.clk=v[6]&8?1:0;e.fr=v[6]&16;if(v[6]&32)e.unl=.8;e.rep=v[6]&64?1:0;e.tg=by.get(v[7])||null;e.ta=v[8]/20;e.chg=v[9];e.mp=v[10]?{k:MK[v[10]-1],p:v[11]/30}:null}
 if(D.u)for(const s of D.u.split(';')){const v=s.split(',').map(p36),k=KL[v[1]],tm=fl(v[2]);if(!UD[k])continue;let e=by.get(v[0]);if(e&&e.k!==k)continue;if(!e){G.nid=v[0];e=spawnU(tm,k,v[3],v[4]);e.ang=e.aa=v[5]/20;e.tang=e.ta=v[6]/20;e.nx=e.x;e.ny=e.y;by.set(v[0],e)}
  if(Math.hypot(v[3]-e.x,v[4]-e.y)>5*T){e.x=e.px=v[3];e.y=e.py=v[4]}e.nx=v[3];e.ny=v[4];e.vx=(e.nx-e.x)/.3;e.vy=(e.ny-e.y)/.3;e.vt=.4;e.aa=v[5]/20;e.ta=v[6]/20;if((e.rk||0)!==v[12]){e.rk=v[12];refit(e)}const h=v[7]/250*e.mhp;if(h<e.hp-1)e.hit=.12;e.hp=h;const F=v[8];e.smv=F&1;e.stun=F&2?.6:0;e.rev=F&4?.8:0;e.clk=F&8?1:0;e.fr=F&16;e.smn=F&32;e.shl=F&64;e.o={t:OT[v[9]]||'idle',tg:by.get(v[10])||null};e.load=v[11];e.st=STS[v[13]]||'def'}
 if(D.a){const A=new Set(D.a.split(',').map(p36));for(const e of G.ents)if(!A.has(e.id)&&!e.dead)kill(e,1)}
 if(D.c){let j=0;for(let i=0;i<NN;i++)if(G.cry0[i]>0)G.cry[i]=p36(D.c[j++]||'0')/35*G.cry0[i]}
 if(first&&D.b&&D.a){NET.init=1;updVis();goHome();updUI()}}
let bis=0;function buildItemsSoon(){if(!bis)bis=setTimeout(()=>{bis=0;if(G&&!demo)buildItems()},60)}
function netStep(dt){G.t+=dt;
 for(const e of G.ents){if(e.dead)continue;if(e.hit>0)e.hit-=dt;if(e.unl>0)e.unl-=dt;if(e.cd>0)e.cd-=dt;const w=e.d.wp;
  if(e.b){if(e.bt<1)e.bt=Math.min(1,e.bt+dt*1.4);if(e.ta!==undefined)e.tang=turn(e.tang||0,e.ta,6*dt);if(e.hp<e.mhp*.5&&rnd()<dt*5)G.fx.push({k:'s',x:e.x+(rnd()-.5)*e.rad,y:e.y+(rnd()-.5)*e.rad,a:e.d.ht,va:25,vx:6,vy:-3,l:1.6,ml:1.6,s:6,c:e.hp<e.mhp*.25?'#ff7a2a':'#3a4658'});if(e.fr&&w&&e.tg&&!e.tg.dead&&!(e.cd>0)&&canSee(e.team,e.tg)|e.team)fire(e,e.tg);continue}
  e.px=e.x;e.py=e.y;e.anim+=dt;e.mv=e.smv?1:0;
  if(e.vt>0){e.vt-=dt;const d=Math.hypot(e.nx-e.x,e.ny-e.y),s=Math.hypot(e.vx,e.vy)*dt;if(!e.smv&&d<=s){e.x=e.nx;e.y=e.ny;e.vt=0}else{e.x+=e.vx*dt;e.y+=e.vy*dt}}
  e.ang=turn(e.ang,e.aa,7*dt);e.tang=turn(e.tang,e.ta,8*dt);
  if(e.smn&&rnd()<dt*8)G.fx.push({k:'p',x:e.x+Math.cos(e.ang)*14,y:e.y+Math.sin(e.ang)*14,vx:(rnd()-.5)*40,vy:(rnd()-.5)*40,a:2,va:40,c:'#c08bff',l:.4,ml:.4,s:2});
  if(e.stun>0&&rnd()<dt*8)spark(e.x,e.y,10,'#7db8ff',1);const t=e.o.tg;if(e.shl&&t&&rnd()<dt*12)G.fx.push({k:'p',x:t.x+(rnd()-.5)*t.rad,y:t.y+(rnd()-.5)*t.rad,vx:0,vy:0,a:20,va:30,c:'#7ccf5b',l:.5,ml:.5,s:2});
  if(e.fr&&w&&t&&!t.dead&&!(e.cd>0)&&e.k!=='kami')fire(e,t)}
 updProj(dt);updStrikes(dt);for(const f of G.fx){f.l-=dt;if(f.vx!==undefined){f.x+=f.vx*dt;f.y+=f.vy*dt;f.a+=(f.va||0)*dt;f.vx*=.94;f.vy*=.94}}G.fx=G.fx.filter(f=>f.l>0);
 prodTick(0,dt);modTick(dt);if((G.vt-=dt)<=0){G.vt=.25;updVis()}if((G.st-=dt)<=0){G.st=1;G.shields=G.ents.filter(e=>e.k==='shield'&&!e.dead&&e.bt>=1&&!lowPow(e.team))}
 if(G.ents.some(e=>e.dead)){G.ents=G.ents.filter(e=>!e.dead);G.sel=G.sel.filter(e=>!e.dead)}if(G.badGhost&&(G.badGhost.t-=dt)<=0)G.badGhost=null;if(G.ping&&(G.ping.t-=dt)<=0)G.ping=null}
/* ---- lancement, retour ---- */
function netStart(){NET.on=1;NET.host=RM.host?1:0;NET.cl=RM.host?0:1;NET.pvp=RM.mode==='pvp'?1:0;NET.side=RM.host?0:RM.side;NET.seed=RM.seed;NET.init=0;NET.n=0;NET.sent=null;NET.full=1;RM.lq=0;const foe=RM.pl.filter(p=>p.s!==NET.side).map(p=>p.n).join(' et ');NET.vs=NET.pvp?'Contre '+(foe||'?'):'';mapId=RM.map;panel('');showTitle(false);selMap();startGame()}
function selMap(){for(const x of $('maps').children)x.classList.toggle('on',+x.dataset.m===mapId)}
function netSetup(){G.cr=[RM.cr,RM.cr];shownCr=RM.cr;if(NET.pvp)G.ai.next=1e9;if(NET.cl){G.ents=[];G.occ.fill(0);G.pw=[[0,0],[0,0]];views.forEach(v=>v.f=-1);if(NET.side){cam.r=Math.PI;cam.x=62*T;cam.y=9*T}else{cam.x=9*T;cam.y=62*T}say('Synchronisation avec l’hôte…')}else say(NET.pvp?'La partie commence':'Mission en équipe : la base est partagée')}
function netStopGame(){RM.dn=NET.seed;Object.assign(NET,{on:0,cl:0,host:0,pvp:0});toMenu();panel('net');netUI()}
function netBack(){if(RM.host){RM.st=0;sendLob()}netStopGame()}
function go(){if(!RM.host||!ready3)return;if(RM.mode==='pvp'&&!RM.pl.some(p=>p.s===1)){RM.msg='Il faut au moins un joueur dans le camp B.';return netUI()}RM.msg='';RM.st=1;RM.seed=(Math.random()*2e9|0)+1;sendLob();setTimeout(sendLob,400);netStart()}
const CODE='ABCDEFGHJKLMNPRSTUVWXYZ';
function openRoom(host,code){const n=($('nNom')?$('nNom').value:RM.name).trim().slice(0,14);if(!n){RM.msg='Écris d’abord ton prénom ou ton pseudo.';return netUI()}RM.name=n;try{localStorage.setItem('wx_nom',n)}catch(e){}
 if(!host){code=String(code||'').toUpperCase().replace(/[^A-Z]/g,'');if(code.length!==4){RM.msg='Le code fait 4 lettres.';return netUI()}}
 RM.host=host?1:0;RM.code=host?Array.from({length:4},()=>CODE[Math.floor(Math.random()*CODE.length)]).join(''):code;RM.hid='';RM.tj=0;RM.st=0;RM.dn=0;RM.peers={};RM.pl=host?[{id:RM.me,n,s:0}]:[];RM.map=mapId;RM.diff=diff;RM.msg='';netUI();connect()}
const inv=()=>location.origin.startsWith('http')?location.origin+location.pathname+'?salon='+RM.code:'';
let nk='';
function netUI(){const el=$('nbody');if(!el||!$('net').classList.contains('on'))return;const seg=(k,v,L)=>`<div class="seg">${L.map(([x,n])=>`<button data-n="${k}" data-v="${x}" class="${v===x?'on':''}" ${RM.host?'':'disabled'}>${n}</button>`).join('')}</div>`;let h;
 if(!RM.code)h=`<div class="nin"><label for="nNom">Ton pseudo</label><input id="nNom" maxlength="14" autocomplete="off" value="${esc(RM.name)}"></div><div class="n2"><div><h3>Créer une partie</h3><p>Tu choisis la carte et tu donnes le code à tes potes.</p><button class="pri" data-n="new">Créer</button></div><div><h3>Rejoindre un pote</h3><div class="nj"><input id="nCode" maxlength="4" autocomplete="off" autocapitalize="characters" placeholder="Code" aria-label="Code de la partie" value="${esc(RM.pre||'')}"><button class="pri" data-n="join">Rejoindre</button></div></div></div>`;
 else if(!RM.pl.length)h=`<div class="nw"><b>${esc(RM.code)}</b><p>${RM.msg?'':'Recherche de la partie…'}</p><button data-n="quit">Annuler</button></div>`;
 else{const P=s=>RM.pl.filter(p=>RM.mode==='coop'||p.s===s).map(p=>{const c=RM.peers[p.id===RM.me?RM.hid:p.id],d=c&&c.dc&&c.dc.readyState==='open';return`<li>${esc(p.n)}${p.id===RM.me?'<small>toi</small>':RM.host&&d?'<small>direct</small>':''}</li>`}).join(''),me=RM.pl.find(p=>p.id===RM.me);
  h=`<div class="nr"><div class="nc"><span>Code</span><b>${esc(RM.code)}</b><button data-n="inv">Inviter</button></div><div class="nt ${RM.mode}"><div class="b"><h4>${RM.mode==='pvp'?'Camp A':'Votre équipe'}</h4><ul>${P(0)}</ul></div>${RM.mode==='pvp'?`<div class="r"><h4>Camp B</h4><ul>${P(1)}</ul>${me&&!RM.host?`<button data-n="side">${me.s?'Passer dans le camp A':'Passer dans le camp B'}</button>`:''}</div>`:'<div class="r"><h4>Ordinateur</h4></div>'}</div></div>
   <div class="ns"><div><label>Mode</label>${seg('mode',RM.mode,[['pvp','Les uns contre les autres'],['coop','Ensemble contre l’ordi']])}</div><div><label>Carte</label><div class="nm">${MAPS.map((m,i)=>`<button data-n="map" data-v="${i}" class="${RM.map===i?'on':''}" ${RM.host?'':'disabled'}>${m.n}</button>`).join('')}</div></div>${RM.mode==='coop'?`<div><label>Niveau de l’ordi</label>${seg('diff',RM.diff,[[0,'Facile'],[1,'Moyen'],[2,'Difficile']])}</div>`:''}<div><label>Cristaux de départ</label>${seg('cr',RM.cr,[[3000,'3000'],[5000,'5000'],[10000,'10000'],[30000,'30000']])}</div></div>
   <div class="nf"><button data-n="quit">Quitter</button>${RM.host?`<button class="pri" data-n="go">Lancer la partie</button>`:'<p>L’hôte lance la partie quand tout le monde est là.</p>'}</div>`}
 h+=`<p class="nmsg" role="status">${esc(RM.msg||'')}</p>`;if(h===nk&&el.innerHTML)return;nk=h;const y=el.scrollTop,a=document.activeElement,id=a&&a.id;el.innerHTML=h;el.scrollTop=y}
$('net').addEventListener('click',ev=>{const b=ev.target.closest('[data-n]');if(!b)return;initAudio();sfx('ui');const k=b.dataset.n,v=b.dataset.v;
 if(k==='new'){openRoom(1);return}if(k==='join'){RM.pre=$('nCode').value;openRoom(0,$('nCode').value);return}if(k==='quit'){leave();return}if(k==='go'){goFull();go();return}
 if(k==='inv'){const u=inv(),x='Viens jouer à Wardrax avec moi, code '+RM.code;if(navigator.share)navigator.share({title:'Wardrax',text:x,url:u||undefined}).catch(()=>{});else if(navigator.clipboard)navigator.clipboard.writeText(x+' '+u).then(()=>{RM.msg='Invitation copiée';netUI()}).catch(()=>{});return}
 if(k==='side'){nsend('side',RM.side?0:1);return}if(!RM.host)return;if(k==='mode'){RM.mode=v;RM.pl.forEach((p,i)=>p.s=v==='pvp'&&p.id!==RM.me?i%2:0)}else if(k==='map')RM.map=+v;else if(k==='diff')RM.diff=+v;else if(k==='cr')RM.cr=+v;RM.msg='';sendLob();netUI()});
$('net').addEventListener('keydown',ev=>{ev.stopPropagation();if(ev.key==='Enter'&&ev.target.id==='nCode')openRoom(0,ev.target.value)});
addEventListener('pagehide',()=>{if(RM.code&&!NET.on)relay({f:RM.me,y:'bye'})});
{const q=new URLSearchParams(location.search).get('salon');if(q&&/^[a-z]{4}$/i.test(q)){RM.pre=q.toUpperCase();setTimeout(()=>{panel('net');netUI()},50)}}
