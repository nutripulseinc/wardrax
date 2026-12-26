/* ---------- interface ---------- */
const sv=(p,x='')=>`<svg viewBox="0 0 24 24" ${x}>${p}</svg>`;
const IC={
 inf:sv('<circle cx="12" cy="5.5" r="2.6"/><path d="M7 21v-6l-1-1v-4h12v4l-1 1v6M12 15v6"/>'),
 veh:sv('<path d="M3 17h18M4 13h16l1 4-2 3H5l-2-3zM8 13V9h7v4M15 10.5h7"/>'),
 air:sv('<path d="M12 2l2 7 8 5v2l-8-2-.6 5 2.6 2v1l-4-1-4 1v-1l2.6-2L10 14l-8 2v-2l8-5z"/>'),
 build:sv('<path d="M3 21V10l6 3v-3l6 3V4h5v17zM7 17h2M12 17h2"/>'),
 def:sv('<path d="M12 2.5l8 3v6c0 5-3.4 8.4-8 10-4.600-1.600-8-5-8-10v-6z"/>'),
 all:sv('<path d="M4 8V4h4M20 8V4h-4M4 16v4h4M20 16v4h-4M9 12h6M12 9v6"/>'),
 box:sv('<rect x="4" y="5" width="16" height="14" stroke-dasharray="3.200 2.600"/>'),
 home:sv('<path d="M4 11l8-7 8 7M6.500 9.500V20h11V9.500"/>'),
 atk:sv('<circle cx="12" cy="12" r="6.500"/><path d="M12 2v6M12 16v6M2 12h6M16 12h6"/>'),
 pat:sv('<path d="M4 8h13l-3-4M20 16H7l3 4"/>'),
 stop:sv('<path d="M8.500 3.500h7l5 5v7l-5 5h-7l-5-5v-7zM9 12h6"/>'),
 x:sv('<path d="M5 5l14 14M19 5L5 19"/>'),
 sell:sv('<path d="M12 3v18M16.500 7H10a2.500 2.500 0 0 0 0 5h4a2.500 2.500 0 0 1 0 5H7"/>'),
 orb:sv('<path d="M12 2v13M8 11l4 5 4-5M4 19c5 3 11 3 16 0"/>'),
 aggr:sv('<path d="M4 20L17 7M13 4h7v7M4 14l6 6"/>'),hold:sv('<path d="M12 3v11M7 10l5 5 5-5M5 20h14"/>'),
 menu:sv('<path d="M4 7h16M4 12h16M4 17h16"/>'),
 rotL:sv('<path d="M4 12a8 8 0 1 0 3-6.200M4 4v5h5"/>'),rotR:sv('<path d="M20 12a8 8 0 1 1-3-6.200M20 4v5h-5"/>'),
 more:sv('<path d="M5 6h14M5 12h14M5 18h14"/><path d="M9 4v4M15 10v4M8 16v4"/>'),
 front:sv('<path d="M5 20V9M12 20V6M19 20V9M2.500 11.500L5 8.500l2.500 3M9.500 8.500L12 5.500l2.500 3M16.500 11.500l2.500-3 2.500 3"/><path d="M6 2.500h12"/>'),
 cercle:sv('<circle cx="12" cy="12" r="2"/><path d="M12 2v5M12 22v-5M2 12h5M22 12h-5M5 5l3.500 3.500M19 19l-3.500-3.500M19 5l-3.500 3.500M5 19l3.500-3.500"/>'),
 tenaille:sv('<circle cx="12" cy="5" r="2"/><path d="M10 21C3 18 2 10 7 6M14 21c7-3 8-11 3-15M4 7.500L7.500 5.500 8 9.500M20 7.500l-3.500-2-.5 4"/>')
};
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
const FORMS={ligne:'Ligne',colonne:'Colonne',coin:'Coin',bloc:'Bloc',disperse:'Dispersé'},TACS={front:['Assaut frontal','Tout le monde fonce sur la cible'],cercle:['Encerclement','Entoure la cible puis ouvre le feu'],tenaille:['Tenaille','Deux groupes frappent par les flancs']},STANCE={aggr:['Agressif','Poursuit tout ennemi en vue'],def:['Défensif','Riposte puis revient à sa place'],hold:['Tenir','Ne quitte jamais sa position']};
const formSvg=k=>{const o=formOff(k,7),xs=o.map(p=>p[1]),ys=o.map(p=>-p[0]),a=Math.min(...xs),b=Math.max(...xs),c=Math.min(...ys),d=Math.max(...ys),s=Math.min(17/Math.max(1,b-a),17/Math.max(1,d-c),5);return sv(o.map((p,i)=>`<circle cx="${(12+(xs[i]-(a+b)/2)*s).toFixed(1)}" cy="${(12+(ys[i]-(c+d)/2)*s).toFixed(1)}" r="1.900"/>`).join(''),'class="fl"')};
for(const e of document.querySelectorAll('[data-i]'))e.innerHTML=IC[e.dataset.i]+e.innerHTML;
const icons={};
function makeIcons(){
 const sc=new THREE.Scene();sc.environment=scene.environment;sc.environmentIntensity=.9;sc.add(new THREE.HemisphereLight('#dfe8f2','#5a5248',2.2));const dl=new THREE.DirectionalLight('#fff2dd',3.4);dl.position.set(-3,6,4);sc.add(dl);
 const cm=new THREE.PerspectiveCamera(26,1,.05,100),bb=new THREE.Box3(),ctr=new THREE.Vector3(),sz=new THREE.Vector3();
 R3.setPixelRatio(1);R3.setSize(144,144,false);R3.setClearColor(0,0);
 for(const k of Object.keys(BD).concat(Object.keys(UD))){
  const v=makeView({k,team:0,b:BD[k]?1:0,x:0,y:0});if(v.tur)v.tur.rotation.y=BD[k]?.6:.25;sc.add(v.g);
  bb.setFromObject(v.g);bb.getCenter(ctr);bb.getSize(sz);const r=Math.max(Math.hypot(sz.x,sz.z)*.72,sz.y*1.02)*.47,dist=r/Math.tan(13*Math.PI/180)*1.12;
  cm.position.copy(ctr).add(tmpV.set(1.05,.85,1.2).normalize().multiplyScalar(dist));cm.lookAt(ctr);
  R3.render(sc,cm);icons[k]=glc.toDataURL();sc.remove(v.g);
 }
}
/* appui long fiable au doigt comme à la souris */
function hold(el,sel,onTap,onHold){let tm=0,held=0,sx=0,sy=0,tg=null;
 el.addEventListener('pointerdown',ev=>{tg=ev.target.closest(sel);held=0;clearTimeout(tm);if(!tg||ev.button)return;sx=ev.clientX;sy=ev.clientY;const t=tg;tm=setTimeout(()=>{held=1;onHold(t)},OPT.lp)});
 el.addEventListener('pointermove',ev=>{if(Math.hypot(ev.clientX-sx,ev.clientY-sy)>9)clearTimeout(tm)});
 for(const n of ['pointerup','pointercancel','pointerleave'])el.addEventListener(n,()=>clearTimeout(tm));
 el.addEventListener('click',ev=>{const t=ev.target.closest(sel);if(!t)return;if(held){held=0;return}onTap(t,ev)});
 el.addEventListener('contextmenu',ev=>{ev.preventDefault();const t=ev.target.closest(sel);if(t&&ev.pointerType==='mouse')onHold(t)})}
let tab='build',tipT=0;
function showTip(k,ms){const d=BD[k]||UD[k],el=$('tip'),miss=missing(d),w=d.wp,m=[`<b>${d.cost}</b> cristaux`,`<b>${d.t||0}</b> s`];if(BD[k]&&d.pow)m.push(`<b>${d.pow>0?'+':'−'}${Math.abs(d.pow)}</b> énergie`);if(w)m.push(`portée <b>${w.rng}</b>`,w.aa&&w.ag?'sol et air':w.aa?'anti-aérien':'sol');
 el.innerHTML=`<h4>${d.n}</h4><p class="m">${m.join('<i></i>')}</p><p>${d.ds||''}</p>${miss.length?`<p class="r">Requiert : ${miss.join(', ')}</p>`:''}`;el.classList.add('on');clearTimeout(tipT);if(ms)tipT=setTimeout(()=>el.classList.remove('on'),ms)}
function buildItems(){
 const el=$('items');el.scrollTop=0;el.innerHTML=LISTS[tab].map(k=>{const d=BD[k]||UD[k];return `<button class="it" data-k="${k}" aria-label="${d.n}, ${d.cost} cristaux"><img src="${icons[k]}" alt="" draggable="false"><i class="ov"></i><span class="cs">${d.cost}</span><b class="q"></b><span class="rd">PRÊT</span>${sv('<rect x="6" y="11" width="12" height="9"/><path d="M8.500 11V8a3.500 3.500 0 0 1 7 0v3"/>','class="lk"')}<span class="nm">${SN[k]||d.n}</span></button>`}).join('');updUI()}
hold($('items'),'.it',b=>{if(!G||G.over)return;initAudio();sfx('ui');const k=b.dataset.k;showTip(k,2600);enqueue(0,k);updUI()},b=>{if(!G)return;cancel(b.dataset.k);vib(15);updUI()});
$('items').addEventListener('pointerover',ev=>{const b=ev.target.closest('.it');if(b&&ev.pointerType==='mouse')showTip(b.dataset.k)});
$('items').addEventListener('pointerleave',ev=>{if(ev.pointerType==='mouse')$('tip').classList.remove('on')});
$('tabs').addEventListener('click',ev=>{const b=ev.target.closest('button');if(!b)return;tab=b.dataset.c;for(const x of $('tabs').children)x.classList.toggle('on',x===b);buildItems();sfx('ui')});

/* Escouades */
hold($('squads'),'button',b=>{if(!G)return;const n=+b.dataset.n,us=squad(n),sel=G.sel.filter(u=>!u.b&&u.team===0);initAudio();
 if(!us.length){if(sel.length){setSquad(n,sel);say(`Escouade ${n} : ${sel.length} unité${sel.length>1?'s':''}`);sfx('ready')}else say('Sélectionne des unités puis touche ce numéro');updUI();return}
 if(now-(b._t||-9)<.45){const [x,y]=centroid(us);cam.x=x;cam.y=y;clampCam()}b._t=now;setSel(us);sfx('ui');updUI()},
 b=>{if(!G)return;const n=+b.dataset.n,sel=G.sel.filter(u=>!u.b&&u.team===0);vib(15);if(sel.length&&!(sel.length===squad(n).length&&sel.every(u=>u.sq===n))){setSquad(n,sel);say(`Escouade ${n} remplacée : ${sel.length} unités`)}else{setSquad(n,[]);say(`Escouade ${n} dissoute`)}updUI()});
const SN={power:'Réacteur',ref:'Raffinerie',barracks:'Caserne',factory:'Usine',radar:'Radar',depot:'Atelier',tech:'Labo',adv:'Réacteur II',turret:'Laser',sam:'Anti-air',shield:'Bouclier',orbital:'Orbital',ion:'Canon ion',cyborg:'Cyborg',rocket:'Roquette',commando:'Commando',sniper:'Sniper',recon:'Éclaireur',repair:'Réparateur',mecha:'Mécha',buggy:'Buggy',plasma:'Plasma',emp:'EMP',flak:'Flak',mlrs:'Missiles',arty:'Artillerie',rail:'Railgun',titan:'Titan',adrone:'Drone',kami:'Kamikaze',heavy:'Hélico lourd',gunship:'Hélico furtif',siege:'Vaisseau'};
const catOf=k=>UD[k].f;
const own=f=>G.ents.filter(e=>!e.dead&&!e.b&&e.team===0&&f(e));
function pickN(k,n){const cur=new Set(G.sel),near=own(e=>e.k===k).sort((a,b)=>(cur.has(b)-cur.has(a))||Math.hypot(a.x-cam.x,a.y-cam.y)-Math.hypot(b.x-cam.x,b.y-cam.y));setSel(near.slice(0,n))}
let pop=null,cmdK='',popK='',sqK='',trK='',trTo='',goK='',orders=0;
try{orders=+localStorage.getItem('wx_ord')||0}catch(e){}
const cb=(a,i,t,c='',x='')=>`<button class="cb ${c}" data-a="${a}" ${x}>${i}<span>${t}</span></button>`;
const CATN={inf:'Soldats',veh:'Blindés',air:'Avions'};
/* une carte = un groupe : tout, une catégorie ou un type d'unité */
const grp=g=>g==='*'?own(e=>e.d.wp):CATN[g]?own(e=>catOf(e.k)===g&&e.k!=='harv'):own(e=>e.k===g);
const grpN=g=>g==='*'?'Toute l’armée':CATN[g]||UD[g].n;
function selName(us){const ks=[...new Set(us.map(u=>u.k))];if(ks.length===1)return UD[ks[0]].n;const same=g=>{const a=grp(g);return a.length===us.length&&a.every(u=>us.includes(u))};for(const g of ['*','inf','veh','air'])if(same(g))return grpN(g);return'Groupe mixte'}
function cmdHTML(){
 const s=G.sel,us=s.filter(u=>!u.b&&u.team===0);
 if(G.strike)return`<div class="note">${IC.orb}<b>Touche la zone à frapper</b></div>`+cb('nostrike',IC.x,'Annuler','warn');
 if(G.placing)return`<div class="note">${IC.build}<b>${BD[G.placing].n}</b><em>${G.placing==='wall'?'touche les cases une par une':'touche un endroit libre près de ta base'}</em></div>`+cb('noplace',IC.x,G.placing==='wall'?'Terminer':'Annuler','warn');
 if(us.length){const ks=[...new Set(us.map(u=>u.k))],all=ks.length===1?own(e=>e.k===ks[0]).length:0,mode=G.amove||G.pat;
  return(mode?`<div class="hint">${G.pat?'Touche l’endroit jusqu’où patrouiller':'Touche l’endroit à attaquer : ils tirent sur tout ce qu’ils croisent'}</div>`:OPT.tips&&orders<6&&!pop?'<div class="hint">Touche le sol pour les envoyer, un ennemi pour l’attaquer</div>':'')+`<div class="bar"><img src="${icons[ks[0]]}" alt=""><div class="who"><b>${selName(us)}</b>${us.length===1&&all<2?'<span id="onehp"></span>':`<small>${us.length} sélectionné${us.length>1?'s':''}${all>us.length?` sur ${all}`:''}</small>`}</div>`
   +(all>1?`<div class="stp"><button data-a="less" data-k="${ks[0]}" aria-label="En prendre un de moins">−</button><button data-a="more" data-k="${ks[0]}" aria-label="En prendre un de plus">+</button></div>`:'')
   +(us.some(u=>u.d.wp)?cb('am',IC.atk,'Attaquer',G.amove?'on':''):'')+cb('stop',IC.stop,'Stop')+cb('pop',IC.more,'Plus',pop==='plus'?'on':'','data-p="plus"')+cb('desel',IC.x,'Fermer')+'</div>'}
 if(s.length){const e=s[0];return`<div class="bar"><img src="${icons[e.k]}" alt=""><div class="who ${e.team?'en':''}"><b>${e.d.n}</b><span id="onehp"></span></div>`+(e.b&&!e.team&&e.d.cat?`<small class="ral">Touche le sol pour choisir où sortent les troupes</small>`:'')+(e.b&&!e.team&&e.k!=='hq'?cb('sell',IC.sell,'Vendre +'+Math.round(e.d.cost*.5*e.hp/e.mhp),'warn'):'')+cb('desel',IC.x,'Fermer')+'</div>'}
 return''}
function trHTML(){
 const sel=new Set(G.sel),card=(g,ic,name)=>{const a=grp(g);if(!a.length)return'';const n=a.filter(e=>sel.has(e)).length,h=a.reduce((q,e)=>q+e.hp,0)/a.reduce((q,e)=>q+e.mhp,0);return`<button class="tc ${n===a.length&&sel.size===n?'on':n?'part':''} ${UD[g]?'':'cat'}" data-g="${g}" aria-label="${grpN(g)}, ${a.length}">${ic}<b>${a.length}</b><span>${name}</span>${UD[g]?`<i style="transform:scaleX(${h.toFixed(2)});background:${h>.6?'var(--ok)':h>.3?'var(--am)':'var(--bad)'}"></i>`:''}</button>`};
 let o='',types=0;const cats=[];for(const c of ['inf','veh','air']){const ks=LISTS[c].filter(k=>k!=='harv'&&own(e=>e.k===k).length);types+=ks.length;if(ks.length)cats.push([c,ks])}
 let f='';if(types>1){f=card('*',IC.all,'Tous');if(types>2)for(const [c] of cats)f+=card(c,IC[c],CATN[c])}
 for(const [,ks] of cats){for(const k of ks)o+=card(k,`<img src="${icons[k]}" alt="">`,SN[k]||UD[k].n)}
 return o?`${f?`<div class="fix">${f}</div>`:''}<div class="scr">${o}</div>`:'<p>Aucune troupe pour l’instant</p>'}
function popHTML(){
 const us=G.sel.filter(u=>!u.b),row=(t,l)=>`<h4>${t}</h4><div class="opts">${l}</div>`,b=(a,k,on,i,n)=>`<button class="${on?'on':''}" data-a="${a}" data-k="${k}">${i}<span>${n}</span></button>`;
 return row('Pour attaquer',Object.entries(TACS).map(([k,n])=>b('tac',k,G.tac===k,IC[k],n[0])).join('')+b('pat','',G.pat,IC.pat,'Patrouiller'))
 +row('Face à l’ennemi',Object.entries({aggr:'Poursuivre',def:'Défendre',hold:'Ne pas bouger'}).map(([k,n])=>b('st',k,us.every(u=>u.st===k),IC[k],n)).join(''))
 +row('Formation',Object.entries(FORMS).map(([k,n])=>b('form',k,G.form===k,formSvg(k),n)).join(''))}
hold($('troops'),'.tc',b=>{if(!G||G.over)return;initAudio();sfx('ui');const g=b.dataset.g,a=grp(g);if(!a.length)return;G.placing=null;G.strike=G.amove=G.pat=false;pop=null;
  if(G.sel.length===a.length&&a.every(e=>G.sel.includes(e))){const [x,y]=centroid(a);cam.x=x;cam.y=y;clampCam()}else{setSel(a);if(CATN[g])trTo=LISTS[g].find(k=>k!=='harv'&&grp(k).length)||''}updUI()},
 b=>{if(!G||G.over)return;const a=grp(b.dataset.g),cur=G.sel.filter(e=>!e.b&&!e.team);vib(20);setSel(a.every(e=>cur.includes(e))?cur.filter(e=>!a.includes(e)):[...new Set(cur.concat(a))]);updUI()});
/* prochaine étape conseillée */
function nextGoal(){
 const P=G.prod[0],hs=k=>G.ents.some(e=>!e.dead&&e.team===0&&e.k===k),arm=own(e=>e.d.wp).length;
 if(G.placing)return null;if(P.build.ready)return[P.build.k,`${SN[P.build.k]||BD[P.build.k].n} prêt : touche-le, puis touche le sol pour le poser`];
 for(const [k,t] of [['power','un réacteur, pour l’énergie'],['ref','une raffinerie, pour gagner des cristaux'],['barracks','une caserne, pour former des soldats']])if(!hs(k))return P.build.k===k?[k,'Construction en cours…']:P.build.k?null:[k,'Construis '+t];
 if(lowPow(0))return P.build.k==='power'?null:['power','Il manque d’énergie : construis un réacteur'];
 if(arm<7&&!P.inf.q.length)return['cyborg','Forme des soldats : touche plusieurs fois Cyborg'];
 for(const [k,t] of [['bunker','un bunker, pour défendre ta base'],['factory','une usine, pour les blindés'],['radar','un radar, pour voir la carte']])if(!hs(k))return P.build.k===k?null:P.build.k?null:[k,'Construis '+t];
 if(arm<14&&!P.veh.q.length&&!P.inf.q.length)return['plasma','Agrandis ton armée : ajoute des tanks'];
 return arm>=14&&G.t<1500?['','Ton armée est prête : touche « Tous », puis envoie-la sur la base ennemie']:null}
$('dock').addEventListener('click',ev=>{const b=ev.target.closest('[data-a]');if(!b||!G||G.over)return;const a=b.dataset.a,k=b.dataset.k;initAudio();sfx('ui');
 const mine=()=>G.sel.filter(u=>!u.b&&u.team===0),cnt=()=>G.sel.filter(e=>e.k===k).length;
 switch(a){
  case 'pop':pop=pop===b.dataset.p?null:b.dataset.p;break;
  case 'less':pickN(k,Math.max(1,cnt()-1));break;case 'more':pickN(k,cnt()+1);break;
  case 'form':G.form=k;{const m=mine();if(m.length>1&&m.every(u=>u.o.t==='idle')){const [x,y]=centroid(m);issueMove(m,x,y,false)}}break;
  case 'tac':G.tac=k;say(TACS[k][0]+' : touche la cible');break;
  case 'st':mine().forEach(u=>u.st=k);break;
  case 'am':G.amove=!G.amove;G.pat=false;pop=null;break;
  case 'pat':G.pat=!G.pat;G.amove=false;pop=null;break;
  case 'stop':mine().forEach(idle);G.amove=G.pat=false;break;
  case 'desel':setSel([]);pop=null;break;
  case 'sell':{const e=G.sel[0];if(e&&e.b&&e.team===0&&e.k!=='hq'){G.cr[0]+=Math.round(e.d.cost*.5*e.hp/e.mhp);kill(e);G.stats.lost--;setSel([]);say('Bâtiment vendu')}break}
  case 'noplace':G.placing=null;break;case 'nostrike':G.strike=false;break;
 }updUI()});
$('cBx').onclick=()=>{if(!G)return;selMode=!selMode;pop=null;if(selMode)say('Trace un cadre autour des unités');updUI()};$('cHm').onclick=()=>{if(G)goHome()};
$('orbB').addEventListener('click',()=>{if(!G)return;const o=G.ents.find(e=>e.k==='orbital'&&!e.dead&&!e.team&&e.chg>=CHG);if(o){G.strike=!G.strike;G.placing=null;sfx('ui')}else say('Frappe orbitale en charge');updUI()});
let shownCr=0;
function updUI(){
 if(!G||demo)return;
 shownCr+=(G.cr[0]-shownCr)*.35;if(Math.abs(G.cr[0]-shownCr)<1)shownCr=G.cr[0];$('cr').textContent=Math.floor(shownCr);
 const [p,u]=G.pw[0];$('powtxt').textContent=`${u}/${p}`;$('pow').className=u>p?'bad':u>p*.85?'mid':'';$('powfill').style.transform=`scaleX(${clamp(u/Math.max(1,p),0,1)})`;
 const m=Math.floor(G.t/60),s=Math.floor(G.t%60);$('clock').textContent=`${String(m).padStart(2,'0')}:${String(s).padStart(2,'0')}`;
 const P=G.prod[0];
 for(const b of $('items').children){const k=b.dataset.k,d=BD[k]||UD[k],lock=!reqOK(0,d);b.classList.toggle('lock',lock);b.classList.toggle('poor',G.cr[0]<d.cost);
  let busy=false,p=0,q=0,ready=false;
  if(BD[k]){if(P.build.k===k){busy=!P.build.ready;p=P.build.p;ready=P.build.ready}}else{const c=P[d.f];q=c.q.filter(x=>x===k).length;if(c.q[0]===k){busy=true;p=c.p}}
  b.classList.toggle('busy',busy);b.classList.toggle('ready',ready);b.style.setProperty('--p',p.toFixed(3));const qe=b.querySelector('.q'),qt=q?String(q):'';if(qe.textContent!==qt)qe.textContent=qt}
 for(const b of $('tabs').children){const c=b.dataset.c;b.classList.toggle('rdy',BD[LISTS[c][0]]?P.build.ready&&LISTS[c].includes(P.build.k):!!P[c].q.length)}
 // troupes, sélection, conseils
 const us=G.sel.filter(x=>!x.b&&x.team===0);if(!us.length||G.placing||G.strike)pop=null;if(!us.length)G.amove=G.pat=false;$('cBx').classList.toggle('on',selMode);
 const key=[G.sel.map(e=>e.id+(e.st||'')).join(),G.amove,G.pat,G.form,G.tac,G.placing,G.strike,pop,orders<6,own(()=>1).length].join('|');
 if(key!==cmdK){cmdK=key;$('cmd').innerHTML=cmdHTML();const el=$('pop'),st=el.scrollTop;el.classList.toggle('on',!!pop);if(pop){el.innerHTML=popHTML();el.scrollTop=st}}
 const tk=(G.placing||G.strike)?'':own(()=>1).map(e=>e.k+(G.sel.includes(e)?1:0)+Math.round(e.hp/e.mhp*8)).join();if(tk!==trK){trK=tk;const el=$('troops'),q=el.querySelector('.scr'),x=q?q.scrollLeft:0;el.style.display=G.placing||G.strike?'none':'';el.innerHTML=trHTML();const w=el.querySelector('.scr');if(w){w.scrollLeft=x;if(trTo){const b=w.querySelector(`[data-g="${trTo}"]`);if(b)w.scrollLeft=b.offsetLeft-w.offsetLeft;trTo=''}}}
 const g=OPT.tips?nextGoal():null,gk=g?g.join():'';if(gk!==goK){goK=gk;$('goal').textContent=g?g[1]:'';$('goal').classList.toggle('on',!!g)}
 for(const b of $('items').children)b.classList.toggle('next',!!g&&b.dataset.k===g[0]);for(const b of $('tabs').children)b.classList.toggle('next',!!g&&!!g[0]&&b.dataset.c!==tab&&LISTS[b.dataset.c].includes(g[0]));
 {const A=G.ai,l=A.next-G.t,e=$('atk'),t=A.next>1e8?'Pas d’attaque':l>0?`${A.wave?'Prochaine attaque':'Attaque'} dans ${Math.floor(l/60)}:${String(Math.floor(l%60)).padStart(2,'0')}`:'Attaque imminente';if(e.textContent!==t)e.textContent=t;e.className=l<60&&A.next<1e8?'hot':''}
 const oh=$('onehp');if(oh&&G.sel.length){const e=G.sel[0],f=e.hp/e.mhp;oh.innerHTML=`<i style="transform:scaleX(${Math.max(0,f).toFixed(3)});background:${f>.6?'var(--ok)':f>.3?'var(--am)':'var(--bad)'}"></i><em>${Math.ceil(e.hp)}/${e.mhp}${e.k==='harv'?` · charge ${Math.round(e.load)}/${CAP}`:e.k==='orbital'?` · ${Math.floor(e.chg/CHG*100)} %`:''}</em>`}
 // escouades
 const sk=[1,2,3,4,5].map(n=>{const q=squad(n);if(!q.length)return'0';const t={};q.forEach(e=>t[e.k]=(t[e.k]||0)+1);const k=Object.keys(t).sort((a,b)=>t[b]-t[a])[0];return[k,q.length,Math.round(q.reduce((a,e)=>a+e.hp,0)/q.reduce((a,e)=>a+e.mhp,0)*10),q.length===us.length&&q.every(e=>us.includes(e))?1:0].join()}).join('|')+(us.length?1:0);
 if(sk!==sqK){sqK=sk;sk.slice(0,-1).split('|').forEach((v,i)=>{const b=$('squads').children[i],[k,n,h,on]=v.split(',');b.className=n?(on==='1'?'on':''):us.length?'can':'mt';b.innerHTML=n?`<img src="${icons[k]}" alt=""><u>${i+1}</u><b>${n}</b><i style="transform:scaleX(${h/10})"></i>`:`<u>${i+1}</u><s>${us.length?'+':''}</s>`})}
 const ob=G.ents.find(e=>e.k==='orbital'&&!e.dead&&!e.team&&e.bt>=1);$('orbB').classList.toggle('on',!!ob);if(ob){const f=ob.chg/CHG;$('orbB').style.setProperty('--p',f);$('orbB').classList.toggle('rdy',f>=1);$('orbT').textContent=f>=1?'FEU':Math.ceil(CHG-ob.chg)+' s'}
}
let evaT=0;
function say(t){if(demo)return;const e=$('eva');e.textContent=t;e.classList.add('on');clearTimeout(evaT);evaT=setTimeout(()=>e.classList.remove('on'),2400)}
function setSel(a){G.sel=a.filter(e=>!e.dead)}

