/* réglages, gardés sur l'appareil */
const ODEF={wait:0,wf:1,ws:1,cr:3000,gain:1,bld:1,speed:1,fog:1,rep:0,apause:1,tips:1,
 mus:1,mvol:35,mou:0,mord:0,mfade:8,mmix:1,mduck:1,mpau:1,mbas:0,mtre:0,t0:1,t1:1,t2:1,t3:1,t4:1,t5:1,t6:1,tv7:1,
 vgen:100,vol:70,vtir:100,vboom:100,vui:100,pano:1,
 res:100,sh:-1,aa:-1,bloom:100,lum:100,con:100,sat:100,part:1,eclat:1,trace:1,shake:1,lim:0,auto:1,fps:0,
 big:0,opa:100,mini:1,bars:0,atk:1,tt:1,sq:0,gauche:0,col:0,cole:0,
 pan:100,inv:0,zv:100,z0:1,twist:1,rot:0,dbl:1,lp:470,vib:1},OPT={...ODEF};
try{const o=JSON.parse(localStorage.getItem('wx_opt')||'{}');for(const k in ODEF)if(typeof o[k]==='number')OPT[k]=o[k];if(!o.tv7)for(let i=0;i<7;i++)OPT['t'+i]=1}catch(e){}
const ON=[[1,'Oui'],[0,'Non']],PC=(a,b,s=5)=>({a,b,s,u:' %'}),DB={a:-10,b:10,s:1,u:' dB'};
const OSPEC={
 jeu:['Partie',[
  ['#','Attaques ennemies'],['wait','Première attaque','Le temps que tu as pour bâtir ta base',[[0,'Selon le niveau'],[10,'10 min'],[20,'20 min'],[-1,'Jamais']]],['wf','Fréquence des vagues','',[[1.8,'Rares'],[1,'Normales'],[.6,'Fréquentes']]],['ws','Taille des vagues','',[[.6,'Petites'],[1,'Normales'],[1.6,'Grosses']]],
  ['#','Économie et construction'],['cr','Cristaux de départ','Pour la prochaine mission',[[3000,'3000'],[6000,'6000'],[12000,'12000'],[30000,'30000']]],['gain','Récolte des cristaux','Pour toi seulement',[[1,'×1'],[1.5,'×1,5'],[2,'×2'],[3,'×3']]],['bld','Vitesse de production','Pour toi seulement',[[1,'×1'],[1.5,'×1,5'],[2,'×2'],[4,'×4']]],['rep','Réparation automatique','Tes bâtiments abîmés se réparent lentement',ON],
  ['#','Déroulement'],['speed','Vitesse du jeu','',[[.5,'×0,5'],[.7,'×0,7'],[1,'×1'],[1.5,'×1,5'],[2,'×2']]],['fog','Brouillard de guerre','Sans lui, toute la carte est visible',ON],['apause','Pause en quittant l’appli','',ON],['tips','Conseils pendant la partie','Indique quoi construire ensuite',ON]]],
 mus:['Musique',[
  ['mus','Musique','',[[1,'Activée'],[0,'Coupée']]],['mvol','Volume de la musique','',PC(0,100)],['*'],
  ['#','Enchaînement'],['mord','Ordre des morceaux','',[[0,'Aléatoire'],[1,'Dans l’ordre'],[2,'Un en boucle']]],['mfade','Durée du mélange','Temps où les deux morceaux jouent ensemble',[[4,'4 s'],[8,'8 s'],[16,'16 s']]],['mmix','Style de mélange','Mix DJ : calé sur le temps, les basses passent d’un morceau à l’autre',[[1,'Mix DJ'],[0,'Fondu simple']]],
  ['#','Quand elle joue'],['mou','Où','',[[0,'Partout'],[1,'Menus'],[2,'Missions']]],['mduck','Baisser pendant les combats','Pour mieux entendre les tirs',[[0,'Non'],[1,'Un peu'],[2,'Beaucoup']]],['mpau','Pendant la pause','',[[0,'Continue'],[1,'Baisse'],[2,'S’arrête']]],
  ['#','Égaliseur'],['mbas','Basses','',DB],['mtre','Aigus','',DB]]],
 son:['Sons',[['vgen','Volume général','Effets et musique',PC(0,100)],['vol','Tous les effets','',PC(0,100)],['#','Réglage fin'],['vtir','Tirs','',PC(0,150,10)],['vboom','Explosions','',PC(0,150,10)],['vui','Boutons et alertes','',PC(0,150,10)],['pano','Son placé à gauche ou à droite','Selon l’endroit de l’action à l’écran',ON]]],
 img:['Image',[
  ['q','Qualité générale','Baisse-la si le jeu ralentit',[[0,'Basse'],[1,'Moyenne'],[2,'Haute']]],['auto','Adapter la qualité tout seul','Au début d’une mission, si ça rame',ON],['lim','Limite d’images par seconde','30 économise la batterie',[[30,'30'],[60,'60'],[0,'Aucune']]],['fps','Afficher les images par seconde','',ON],
  ['#','Détails'],['res','Netteté','',PC(50,100)],['sh','Ombres','',[[-1,'Auto'],[0,'Sans'],[1,'Simples'],[2,'Fines']]],['aa','Lissage des bords','Il faut une qualité moyenne ou haute',[[-1,'Auto'],[1,'Oui'],[0,'Non']]],['part','Fumée et étincelles','',[[.35,'Réduites'],[1,'Normales']]],['eclat','Lumière des explosions','',ON],['trace','Traces de chenilles','',ON],['shake','Secousses','Lors des frappes orbitales',[[0,'Non'],[.5,'Légères'],[1,'Fortes']]],
  ['#','Couleurs'],['bloom','Lueurs','Lasers, néons, lave',PC(0,200,10)],['lum','Luminosité','',PC(60,160)],['con','Contraste','',PC(70,140)],['sat','Couleurs vives','',PC(0,180,10)]]],
 ui:['Interface',[
  ['big','Taille des boutons','',[[0,'Normale'],[1,'Grande']]],['gauche','Panneau de construction','',[[0,'À droite'],[1,'À gauche']]],['mini','Taille de la petite carte','',[[0,'Petite'],[1,'Normale'],[2,'Grande']]],['opa','Opacité des panneaux','',PC(40,100)],
  ['#','Informations'],['bars','Barres de vie','',[[2,'Jamais'],[0,'Unités blessées'],[1,'Toujours']]],['atk','Compte à rebours d’attaque','',ON],['tt','Fiche au toucher d’un bâtiment','Prix, durée et description',ON],['sq','Équipes 1 à 5','Des cases à gauche pour garder tes propres groupes',ON],
  ['#','Couleurs des camps','Au prochain démarrage du jeu'],['col','Ton camp','',[[0,'Bleu'],[1,'Vert'],[2,'Or'],[3,'Violet']]],['cole','L’ennemi','',[[0,'Rouge'],[4,'Orange'],[5,'Blanc']]]]],
 cmd:['Commandes',[
  ['#','Vue'],['pan','Vitesse de déplacement','',PC(40,250,10)],['inv','Sens du glissement','',[[0,'Suit le doigt'],[1,'Inversé']]],['zv','Vitesse du zoom','',PC(50,200,10)],['z0','Zoom au départ','',[[.75,'Loin'],[1,'Normal'],[1.4,'Près']]],['twist','Pivoter avec deux doigts','',ON],['rot','Boutons pour pivoter','',ON],
  ['#','Toucher'],['dbl','Double toucher','Sélectionne toutes les unités du même type à l’écran',ON],['lp','Durée de l’appui long','',[[330,'Courte'],[470,'Normale'],[720,'Longue']]],['vib','Vibrations','',ON]]]};
let otab='jeu';
const vib=n=>{if(OPT.vib&&navigator.vibrate)navigator.vibrate(n)};
const osg=(k,v)=>`${v>0&&(k==='mbas'||k==='mtre')?'+':''}${v}`;
function optHTML(){$('otabs').innerHTML=Object.entries(OSPEC).map(([k,v])=>`<button data-ot="${k}" class="${k===otab?'on':''}">${v[0]}</button>`).join('');
 const el=$('obody'),y=el.dataset.t===otab?el.scrollTop:0;el.dataset.t=otab;
 el.innerHTML=OSPEC[otab][1].map(([k,n,d,c])=>k==='#'?`<h3>${n}${d?`<span>${d}</span>`:''}</h3>`:k==='*'?musHTML():`<div class="or"><p><b>${n}</b>${d?`<span>${d}</span>`:''}</p>${Array.isArray(c)?`<div class="seg">${c.map(([v,t])=>`<button data-o="${k}" data-v="${v}" class="${(k==='q'?QUAL:OPT[k])===v?'on':''}">${t}</button>`).join('')}</div>`:`<div class="vol"><input type="range" min="${c.a}" max="${c.b}" step="${c.s}" value="${OPT[k]}" data-r="${k}" data-u="${c.u}" aria-label="${n}"><output>${osg(k,OPT[k])}${c.u}</output></div>`}</div>`).join('')
  +`<div class="ofoot"><button class="sec" data-oreset="1">Remettre cette page à zéro</button>${otab==='img'?'<button class="sec" data-fs="1">Plein écran</button>':''}${otab==='jeu'?'<button class="sec" data-oreset="2">Tout remettre à zéro</button>':''}</div>`;el.scrollTop=y;musUI()}
function resetOpt(all){const ks=all?Object.keys(ODEF):OSPEC[otab][1].map(r=>r[0]).filter(k=>k in ODEF).concat(otab==='mus'?TRK.map((_,i)=>'t'+i):[]);for(const k of ks)OPT[k]=ODEF[k]}
let gfxK='';
function applyOpt(){const c=document.body.classList,D=document.documentElement.style;for(const [n,v] of [['big',OPT.big],['sq',OPT.sq],['rotb',OPT.rot],['lefty',OPT.gauche],['noatk',!OPT.atk]])c.toggle(n,!!v);
 D.setProperty('--op',OPT.opa/100);$('fps').style.display=OPT.fps?'block':'none';
 const mw=['min(100%,23vh)','','min(100%,46vh)'][OPT.mini];if(mm.style.width!==mw){mm.style.width=mw;requestAnimationFrame(resize)}
 glc.style.filter=OPT.con===100&&OPT.sat===100?'':`contrast(${OPT.con/100}) saturate(${OPT.sat/100})`;
 if(R3){bloomP.strength=.42*OPT.bloom/100;bloomP.enabled=OPT.bloom>0;R3.toneMappingExposure=OPT.lum/100;const k=[OPT.res,OPT.sh,OPT.aa].join();if(k!==gfxK){gfxK=k;setQuality(QUAL)}}
 if(MST){MST.gain.value=(OPT.vgen/100)**1.5;OUT.gain.value=(OPT.vol/70)**1.5}
 musOpt();try{localStorage.setItem('wx_opt',JSON.stringify(OPT))}catch(e){}cmdK=trK=goK=''}

/* ---------- musique : deux platines et un mélange calé sur le temps ---------- */
/* fichier, titre, entrée, sortie (s), tempo */
const TRK=[['mw1a','Military War, version 1',.03,104.03,120],['mw1b','Military War, version 2',.03,90.03,120],['mw2a','Military War 2, version 1',.03,98.03,120],['mw2b','Military War 2, version 2',.345,90.345,120],['mw3','Military War 3, version 1',0,62,0],['mw3b','Military War 3, version 2',0,54,0],['mw4','Military War 4',.03,100.355,120,.355]];
const MU={d:[],cur:0,i:-1,nx:-1,bag:[],url:new Map(),bus:null,run:false,user:false,busy:0,hit:-9,vol:-1,err:0,tok:0,xEnd:0,pt:0};
const trOn=()=>{const a=TRK.map((_,i)=>i).filter(i=>OPT['t'+i]);return a.length?a:TRK.map((_,i)=>i)};
function musInit(){if(MU.bus||!AC)return;const A=AC,b=A.createGain(),lo=A.createBiquadFilter(),hi=A.createBiquadFilter();b.gain.value=0;lo.type='lowshelf';lo.frequency.value=140;hi.type='highshelf';hi.frequency.value=5000;b.connect(lo);lo.connect(hi);hi.connect(MST);Object.assign(MU,{bus:b,lo,hi});
 for(let n=0;n<2;n++){const el=new Audio();el.preload='auto';const g=A.createGain(),f=A.createBiquadFilter();g.gain.value=0;f.type='highpass';f.frequency.value=10;f.Q.value=.5;A.createMediaElementSource(el).connect(f);f.connect(g);g.connect(b);
  el.src='data:audio/wav;base64,UklGRiYAAABXQVZFZm10IBAAAAABAAEAgLsAAAB3AQACABAAZGF0YQIAAAAAAA==';el.play().catch(()=>{});MU.d.push({el,g,f,i:-1,live:false,ready:false})}
 musOpt();setInterval(musTick,40)}
async function musUrl(i){const h=MU.url.get(i);if(h)return h;const r=await fetch(`music/${TRK[i][0]}.mp3`);if(!r.ok)throw Error('music');const u=URL.createObjectURL(new Blob([await r.arrayBuffer()],{type:'audio/mpeg'}));MU.url.set(i,u);for(const [k,v] of MU.url){if(MU.url.size<4)break;if(k!==i&&!MU.d.some(d=>d.i===k)){URL.revokeObjectURL(v);MU.url.delete(k)}}return u}
function musNext(step=1){const a=trOn(),c=MU.i;if(OPT.mord===2&&c>=0&&step===0)return c;if(OPT.mord===1||step<0){const n=TRK.length;for(let s=1;s<=n;s++){const j=((c<0?-1:c)+s*(step<0?-1:1)+n*2)%n;if(a.includes(j))return j}return a[0]}
 MU.bag=MU.bag.filter(i=>a.includes(i));if(!MU.bag.length){MU.bag=a.slice();for(let i=MU.bag.length-1;i>0;i--){const j=Math.random()*(i+1)|0;[MU.bag[i],MU.bag[j]]=[MU.bag[j],MU.bag[i]]}if(MU.bag.length>1&&MU.bag[0]===c)MU.bag.push(MU.bag.shift())}return MU.bag.shift()}
/* charge un morceau sur la platine libre */
async function musLoad(i){const t=++MU.tok,B=MU.d[1-MU.cur];MU.busy=1;MU.nx=i;B.ready=false;B.live=false;B.el.pause();
 try{const u=await musUrl(i);if(t!==MU.tok)return false;B.i=i;B.el.playbackRate=1;B.el.src=u;await new Promise((ok,no)=>{B.el.onloadeddata=ok;B.el.onerror=no;B.el.load()});if(t!==MU.tok)return false;await new Promise(ok=>{B.el.onseeked=ok;B.el.currentTime=TRK[i][2]+.0001;setTimeout(ok,600)});if(t!==MU.tok)return false;B.ready=true;MU.err=0;return true}
 catch(e){if(t===MU.tok){MU.err=AC.currentTime+20;MU.nx=-1}musUI();return false}finally{if(t===MU.tok)MU.busy=0}}
/* certains morceaux décalent leur temps fort en deuxième moitié */
const cueOut=(q,c)=>q[5]!==undefined&&c>64?q[5]:q[2];
function musMix(F,cut){const A=MU.d[MU.cur],B=MU.d[1-MU.cur],t=AC.currentTime,a=TRK[A.i],b=TRK[B.i],first=!A.live,sync=OPT.mmix&&!first&&a[4]&&a[4]===b[4];
 if(sync&&cut)B.el.currentTime=b[2]+((A.el.currentTime-cueOut(a,A.el.currentTime))%2+2)%2;
 B.live=true;B.ready=false;if(MU.run)B.el.play().catch(()=>{});
 const N=33,up=new Float32Array(N),dn=new Float32Array(N),h1=new Float32Array(N),h2=new Float32Array(N);for(let i=0;i<N;i++){const p=i/(N-1);up[i]=Math.sin(p*Math.PI/2);dn[i]=Math.cos(p*Math.PI/2);h1[i]=10*34**clamp(1.25-p*2.5,0,1);h2[i]=10*34**clamp(p*2.5-1.25,0,1)}
 for(const d of [A,B]){d.g.gain.cancelScheduledValues(0);d.f.frequency.cancelScheduledValues(0);d.f.frequency.value=10}
 if(first){B.g.gain.setValueAtTime(0,t);B.g.gain.linearRampToValueAtTime(1,t+2.5);A.g.gain.value=0}
 else{A.g.gain.setValueCurveAtTime(dn,t,F);B.g.gain.setValueCurveAtTime(up,t,F);if(OPT.mmix){B.f.frequency.setValueCurveAtTime(h1,t,F);A.f.frequency.setValueCurveAtTime(h2,t,F)}
  if(sync)setTimeout(()=>{let e=((B.el.currentTime-b[2])-(A.el.currentTime-cueOut(a,A.el.currentTime)))%2;if(e>1)e-=2;if(e<-1)e+=2;MU.sync=e;if(Math.abs(e)>.004&&Math.abs(e)<.15){B.el.playbackRate=1-e;setTimeout(()=>{B.el.playbackRate=1},1000)}},350)}
 MU.cur=1-MU.cur;MU.i=B.i;MU.nx=-1;MU.xEnd=first?0:t+F;MU.old=first?null:A;musUI()}
async function musGo(i){if(!AC)initAudio();if(!AC)return;musInit();MU.user=false;MU.err=0;if(!OPT.mus){OPT.mus=1;applyOpt()}if(MU.old)musDrop();if(await musLoad(i))musMix(2.5,true)}
function musDrop(){const o=MU.old;MU.old=null;MU.xEnd=0;if(!o)return;o.live=false;o.el.pause();o.g.gain.cancelScheduledValues(0);o.g.gain.value=0;const c=MU.d[MU.cur];c.g.gain.cancelScheduledValues(0);c.g.gain.value=1;c.f.frequency.cancelScheduledValues(0);c.f.frequency.value=10}
const musWant=()=>!!(OPT.mus&&!document.hidden&&!MU.user&&(OPT.mou===0||(OPT.mou===1)===demo)&&!(paused&&!demo&&OPT.mpau===2));
function musTick(){if(!MU.bus)return;const t=AC.currentTime,w=musWant();
 if(w!==MU.run){MU.run=w;MU.off=t+.7;if(w)for(const d of MU.d)if(d.live)d.el.play().catch(()=>{})}
 if(!w&&MU.off&&(t>MU.off||document.hidden)){MU.off=0;for(const d of MU.d)if(d.live)d.el.pause()}
 const v=w?(OPT.mvol/100)**1.6*(t-MU.hit<2.2?[1,.6,.3][OPT.mduck]:1)*(paused&&!demo&&OPT.mpau===1?.35:1):0;if(Math.abs(v-MU.vol)>.0005){MU.vol=v;MU.bus.gain.cancelScheduledValues(0);MU.bus.gain.setTargetAtTime(v,t,w?.35:.18)}
 if(!w)return;if(MU.old&&t>MU.xEnd+.05)musDrop();
 const A=MU.d[MU.cur],B=MU.d[1-MU.cur];
 if(!A.live){if(B.ready)musMix(0);else if(!MU.busy&&t>MU.err)musLoad(MU.nx>=0?MU.nx:musNext(0));return}
 if(MU.old)return;const q=TRK[A.i],F=Math.min(OPT.mfade,16),c=A.el.currentTime,o=q[3]-F;
 if(c>o-14&&!B.ready&&!MU.busy&&t>MU.err)musLoad(musNext(0));
 if(B.ready&&c>=o-.02)musMix(c<q[3]-1?Math.max(1.5,q[3]-c):1.5);else if(A.el.ended&&!MU.busy){A.live=false}
 if(t-MU.pt>.5){MU.pt=t;musUI()}}
function musOpt(){if(!MU.bus)return;MU.lo.gain.value=OPT.mbas;MU.hi.gain.value=OPT.mtre;const B=MU.d[1-MU.cur];if(B.ready&&!trOn().includes(B.i)){B.ready=false;MU.nx=-1}}
function musHTML(){return`<div class="deck"><div class="dtop"><div class="dn"><b id="mnow"></b><div class="dbar"><i id="mbar"></i></div></div><button data-m="prev" aria-label="Morceau précédent">${sv('<path d="M18 5v14L8 12zM6 5v14"/>')}</button><button data-m="play" id="mplay" aria-label="Lecture ou pause"></button><button data-m="next" aria-label="Morceau suivant">${sv('<path d="M6 5v14l10-7zM18 5v14"/>')}</button></div>${TRK.map((q,i)=>`<div class="tr" data-n="${i}"><button data-m="go" data-n="${i}"><b>${q[1]}</b><span>${q[3]/60|0}:${String(q[3]%60|0).padStart(2,'0')}</span></button><button class="tg ${OPT['t'+i]?'on':''}" data-m="tog" data-n="${i}">${OPT['t'+i]?'Dans la liste':'Retiré'}</button></div>`).join('')}</div>`}
function musUI(){const n=$('mnow');if(!n)return;const A=MU.d[MU.cur],on=A&&A.live;n.textContent=!OPT.mus?'Musique coupée':MU.err&&!on?'Morceaux indisponibles pour l’instant':on?(MU.old?'Mélange : ':'')+TRK[A.i][1]:MU.busy?'Chargement…':'Choisis un morceau';$('mbar').style.transform=`scaleX(${on?clamp(A.el.currentTime/TRK[A.i][3],0,1).toFixed(3):0})`;
 $('mplay').innerHTML=sv(MU.run?'<path d="M8 5v14M16 5v14"/>':'<path d="M7 5v14l11-7z"/>');for(const r of document.querySelectorAll('.tr'))r.classList.toggle('on',!!on&&+r.dataset.n===A.i)}
function musBtn(m,n){if(m==='tog'){const k='t'+n,l=TRK.filter((_,i)=>OPT['t'+i]).length;if(OPT[k]&&l<2)return;OPT[k]=OPT[k]?0:1;applyOpt();optHTML()}else if(m==='go')musGo(n);else if(m==='next')musGo(musNext(1));else if(m==='prev')musGo(musNext(-1));else{if(!OPT.mus){OPT.mus=1;MU.user=false;applyOpt();optHTML()}else MU.user=MU.run||!MU.user;setTimeout(musUI,90)}}
document.addEventListener('visibilitychange',()=>{musTick();if(document.hidden&&OPT.apause&&!demo&&G&&!G.over&&!paused){paused=true;$('pause').classList.remove('hide')}});
for(const n of ['click','touchend','keydown'])document.addEventListener(n,()=>{initAudio();if(AC&&AC.state==='running')musInit();else if(AC)AC.resume().then(musInit).catch(()=>{})},{capture:true,passive:true});
