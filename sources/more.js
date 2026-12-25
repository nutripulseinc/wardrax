const NET={on:0,cl:0,host:0,pvp:0};
const WL={wall:1,wallh:1,mines:1},bot=t=>t===1&&!NET.pvp;
Object.assign(BD,{
 solar:{n:'Champ solaire',w:2,h:2,hp:420,cost:180,pow:45,ht:10,vis:4,t:4,req:[],ds:'Petite énergie pas chère, utile tout au début.'},
 fusion:{n:'Centrale à antimatière',w:3,h:2,hp:1300,cost:2000,pow:520,ht:28,vis:5,t:14,req:['tech'],ds:'Alimente à elle seule une grande base.'},
 drill:{n:'Foreuse profonde',w:2,h:2,hp:900,cost:1200,pow:-35,ht:30,vis:5,t:10,req:['ref'],ds:'Extrait 6 cristaux par seconde, sans collecteur.'},
 hosp:{n:'Hôpital de campagne',w:2,h:2,hp:800,cost:700,pow:-20,ht:18,vis:6,t:7,req:['barracks'],ds:'Soigne tous les soldats à 5 cases autour.'},
 heliport:{n:'Base d’hélicoptères',w:3,h:3,hp:1100,cost:1300,pow:-35,ht:14,vis:7,t:10,req:['factory'],cat:'hel',ds:'Produit les hélicoptères.'},
 arsenal:{n:'Arsenal de recherche',w:2,h:2,hp:900,cost:1000,pow:-40,ht:22,vis:6,t:9,req:['ref'],ds:'Touche-le pour rechercher les améliorations de toute ton armée.'},
 hub:{n:'Nid de drones',w:2,h:2,hp:900,cost:1500,pow:-45,ht:24,vis:8,t:12,req:['radar'],ds:'Fabrique tout seul des drones d’attaque gratuits, trois au maximum.'},
 uplink:{n:'Centre satellite',w:2,h:2,hp:800,cost:1600,pow:-60,ht:32,vis:10,t:12,req:['radar'],ds:'Dévoile toute la carte 12 secondes, toutes les 90 secondes.'},
 cloak:{n:'Générateur d’invisibilité',w:2,h:2,hp:800,cost:1700,pow:-70,ht:26,vis:5,t:12,req:['tech'],ds:'Cache tes bâtiments et tes troupes à 6 cases autour.'},
 watch:{n:'Tour de guet',w:1,h:1,hp:500,cost:250,pow:0,ht:36,vis:14,t:4,req:['barracks'],ds:'Voit très loin et repère les unités furtives.'},
 mg:{n:'Nid de mitrailleuse',w:1,h:1,hp:520,cost:250,pow:0,ht:9,vis:7,t:3,req:['barracks'],ds:'Petite défense bon marché, sans énergie.',wp:{rng:5,dmg:5,rof:.12,w:'gun',ag:1,aa:1,vs:{inf:1.6,veh:.45,bld:.4}}},
 flamer:{n:'Tourelle lance-flammes',w:1,h:1,hp:800,cost:500,pow:-10,ht:14,vis:6,t:5,req:['barracks'],ds:'Grille tout ce qui approche.',wp:{rng:3.6,dmg:11,rof:.12,w:'flame',ag:1,aa:0,vs:{inf:2,veh:.8}}},
 flakt:{n:'Tourelle flak',w:1,h:1,hp:700,cost:650,pow:-15,ht:18,vis:9,t:6,req:['factory'],ds:'Quatre canons qui saturent le ciel.',wp:{rng:8,dmg:17,rof:.24,w:'flak',ag:0,aa:1}},
 rockt:{n:'Lance-roquettes multiple',w:1,h:1,hp:650,cost:950,pow:-25,ht:18,vis:9,t:8,req:['radar'],ds:'Salves guidées contre le sol et l’air.',wp:{rng:9.5,dmg:52,rof:2.4,w:'missile',ag:1,aa:1,spl:1}},
 empt:{n:'Tour EMP',w:1,h:1,hp:700,cost:1100,pow:-40,ht:26,vis:8,t:8,req:['radar'],ds:'Paralyse les blindés et les tourelles ennemies.',wp:{rng:7.5,dmg:18,rof:5,w:'emp',ag:1,aa:0,spl:2.2}},
 tesla:{n:'Tour Tesla',w:1,h:1,hp:900,cost:1000,pow:-50,ht:34,vis:8,t:8,req:['radar'],ds:'Éclair qui saute d’un ennemi à l’autre.',wp:{rng:6.5,dmg:70,rof:1.7,w:'tesla',ag:1,aa:0,vs:{inf:1.5}}},
 mortar:{n:'Batterie d’artillerie',w:2,h:2,hp:1200,cost:1500,pow:-20,ht:18,vis:9,t:11,req:['radar'],ds:'Pilonne à très longue distance, pas de près.',wp:{rng:15,min:4,dmg:120,rof:3.6,w:'shell',ag:1,aa:0,spl:1.8}},
 prism:{n:'Obélisque laser',w:1,h:1,hp:1300,cost:1900,pow:-90,ht:46,vis:10,t:12,req:['tech'],ds:'Rayon dévastateur, gourmand en énergie.',wp:{rng:9.5,dmg:210,rof:2.4,w:'prism',ag:1,aa:1,vs:{inf:.6}}},
 mines:{n:'Champ de mines',w:1,h:1,hp:60,cost:90,pow:0,ht:2,vis:1,t:1,req:['barracks'],ds:'Caché. Explose quand un ennemi marche dessus.'},
 wallh:{n:'Rempart en titane',w:1,h:1,hp:2600,cost:220,pow:0,ht:20,vis:2,t:1,req:['factory'],ds:'Mur très épais. Se pose segment par segment.'},
 nuke:{n:'Silo à missile balistique',w:2,h:2,hp:1300,cost:4000,pow:-110,ht:22,vis:7,t:22,req:['tech','arsenal'],ds:'Super-arme : un missile géant toutes les 5 minutes.'}
});
BD.airfield.n='Base aérienne';BD.airfield.ds='Produit drones, chasseurs et bombardiers.';
Object.assign(UD,{
 medic:{n:'Médecin de combat',f:'inf',cost:300,t:5,hp:140,spd:1.9,r:6,vis:7,heal:30,hf:'inf',ds:'Soigne les soldats blessés autour de lui.'},
 minig:{n:'Mitrailleur lourd',f:'inf',cost:380,t:6,hp:260,spd:1.3,r:7,vis:7,ds:'Canon rotatif porté. Fauche l’infanterie.',wp:{rng:5,dmg:5,rof:.1,w:'gun',ag:1,aa:1,vs:{inf:1.7,veh:.5,bld:.5}}},
 mort:{n:'Soldat mortier',f:'inf',cost:420,t:7,hp:130,spd:1.4,r:7,vis:8,ds:'Tire en cloche par-dessus les murs.',wp:{rng:9,min:2.2,dmg:46,rof:2.8,w:'shell',ag:1,aa:0,spl:1.2,vs:{veh:.7,bld:1.3}}},
 shock:{n:'Soldat Tesla',f:'inf',cost:480,t:7,hp:240,spd:1.6,r:7,vis:7,req:['radar'],ds:'Décharge qui saute sur les ennemis voisins.',wp:{rng:3.8,dmg:34,rof:1.3,w:'tesla',ag:1,aa:0,vs:{inf:1.3}}},
 guard:{n:'Garde blindé',f:'inf',cost:550,t:8,hp:620,spd:1.3,r:8,vis:7,req:['radar'],ds:'Exo-armure lourde et canon à plasma.',wp:{rng:4,dmg:30,rof:1.1,w:'plasma',ag:1,aa:0}},
 jetp:{n:'Fantassin jetpack',f:'inf',cost:520,t:7,hp:170,spd:3.1,r:7,vis:9,air:26,req:['radar'],ds:'Vole au-dessus des falaises et des murs.',wp:{rng:4.5,dmg:15,rof:.5,w:'laser',ag:1,aa:1}},
 apc:{n:'Blindé à roues',f:'veh',cost:600,t:7,hp:420,spd:3,r:12,vis:8,tur:1,ds:'Rapide, canon automatique contre le sol et l’air.',wp:{rng:5.2,dmg:9,rof:.2,w:'gun',ag:1,aa:1,vs:{inf:1.4,veh:.7,bld:.7}}},
 light:{n:'Char léger',f:'veh',cost:520,t:6,hp:360,spd:2.9,r:11,vis:8,tur:1,ds:'Petit char rapide et pas cher.',wp:{rng:4.8,dmg:26,rof:1,w:'shot',ag:1,aa:0}},
 flamet:{n:'Char lance-flammes',f:'veh',cost:850,t:9,hp:720,spd:2,r:13,vis:6,tur:1,ds:'Brûle l’infanterie et les bâtiments de près.',wp:{rng:3.2,dmg:13,rof:.12,w:'flame',ag:1,aa:0,vs:{inf:1.8,veh:.6,bld:1.5}}},
 aegis:{n:'Porte-bouclier',f:'veh',cost:1300,t:12,hp:600,spd:1.9,r:13,vis:7,req:['radar'],ds:'Réduit d’un tiers les dégâts des troupes à 4 cases autour.'},
 teslat:{n:'Char Tesla',f:'veh',cost:1250,t:12,hp:700,spd:1.9,r:13,vis:7,tur:1,req:['tech'],ds:'Ses éclairs frappent trois ennemis à la fois.',wp:{rng:5.5,dmg:75,rof:1.6,w:'tesla',ag:1,aa:0,vs:{inf:1.3}}},
 spider:{n:'Araignée de combat',f:'veh',cost:1500,t:14,hp:1300,spd:1.7,r:15,vis:9,tur:1,req:['tech'],ds:'Quatre pattes, deux canons à plasma.',wp:{rng:6,dmg:62,rof:1.3,w:'plasma2',ag:1,aa:0,spl:.6}},
 howit:{n:'Obusier « Tonnerre »',f:'veh',cost:1900,t:17,hp:520,spd:1.1,r:15,vis:8,tur:1,req:['tech'],ds:'La plus longue portée du jeu.',wp:{rng:16,min:4,dmg:190,rof:5,w:'shell',ag:1,aa:0,spl:2,vs:{bld:1.5}}},
 strafe:{n:'Avion d’attaque',f:'air',cost:1300,t:11,hp:620,spd:3.6,r:14,vis:8,air:52,jet:1,req:['radar'],ds:'Mitraille les blindés en rase-mottes.',wp:{rng:4.5,dmg:15,rof:.09,w:'gun',ag:1,aa:0,vs:{veh:1.3,bld:.6}}},
 multi:{n:'Chasseur multirôle',f:'air',cost:1400,t:11,hp:420,spd:5,r:13,vis:10,air:66,jet:1,req:['radar'],ds:'Attaque aussi bien les avions que le sol.',wp:{rng:6,dmg:58,rof:1.5,w:'missile',ag:1,aa:1}},
 awacs:{n:'Avion radar',f:'air',cost:1000,t:10,hp:480,spd:3,r:15,vis:18,air:84,jet:1,req:['radar'],ds:'Voit extrêmement loin. Pas d’arme.'},
 spectre:{n:'Canonnière volante',f:'air',cost:3000,t:22,hp:1900,spd:2,r:20,vis:10,air:78,jet:1,req:['tech'],ds:'Gros quadrimoteur qui tourne en crachant des obus.',wp:{rng:7.5,dmg:44,rof:.55,w:'shot',ag:1,aa:0,spl:.8}},
 scouth:{n:'Hélico léger',f:'hel',cost:600,t:6,hp:260,spd:4,r:11,vis:10,air:38,ds:'Éclaireur armé, très maniable.',wp:{rng:4.5,dmg:6,rof:.14,w:'gun',ag:1,aa:1,vs:{inf:1.4,veh:.6}}},
 medh:{n:'Hélico médical',f:'hel',cost:900,t:9,hp:480,spd:3.2,r:13,vis:8,air:42,heal:38,ds:'Soigne et répare depuis les airs.'},
 artih:{n:'Hélico lance-roquettes',f:'hel',cost:1700,t:14,hp:620,spd:2.6,r:14,vis:9,air:48,req:['radar'],ds:'Salves de roquettes à longue portée.',wp:{rng:8,dmg:88,rof:3,w:'missile',ag:1,aa:0,spl:1.3}},
 coloss:{n:'Hélico « Colosse »',f:'hel',cost:2600,t:20,hp:1900,spd:1.9,r:19,vis:9,air:58,req:['tech'],ds:'Double rotor géant, blindé, canons sur les flancs.',wp:{rng:5.5,dmg:19,rof:.12,w:'gun',ag:1,aa:1}}
});
UD.gunship.f=UD.heavy.f='hel';
/* modules : pièces ajoutées à un bâtiment */
const MD={
 turbo:{n:'Surcadenceur',c:400,t:8,ds:'+50 % d’énergie',on:d=>d.pow>0&&!d.cat&&d.vis<9},
 deep:{n:'Raffinage profond',c:700,t:12,ds:'+30 % de cristaux',on:(d,k)=>k==='ref'||k==='drill'},
 chain:{n:'Chaîne robotisée',c:700,t:12,ds:'+40 % de vitesse de production',on:d=>d.cat},
 elite:{n:'Simulateur de combat',c:900,t:14,ds:'Les unités sortent déjà expérimentées',on:d=>d.cat},
 optic:{n:'Optique longue portée',c:450,t:8,ds:'+25 % de portée',on:d=>d.wp},
 cryo:{n:'Refroidissement cryo',c:500,t:8,ds:'+35 % de cadence de tir',on:d=>d.wp},
 ampli:{n:'Amplificateur',c:600,t:10,ds:'+30 % de dégâts',on:d=>d.wp},
 guns:{n:'Tourelles de toit',c:900,t:14,ds:'Le QG se défend tout seul',on:(d,k)=>k==='hq'},
 scan:{n:'Antenne à balayage',c:500,t:8,ds:'+6 cases de vision',on:(d,k)=>['hq','radar','watch','uplink'].includes(k)},
 armor:{n:'Blindage composite',c:350,t:7,ds:'+60 % de solidité',on:(d,k)=>k!=='wall'&&k!=='mines'},
 nano:{n:'Nanobots',c:450,t:9,ds:'Se répare tout seul',on:(d,k)=>k!=='wall'&&k!=='mines'}
};
const modsFor=k=>['wall','wallh','mines'].includes(k)?[]:Object.keys(MD).filter(m=>MD[m].on(BD[k],k));
const slotsOf=d=>d.w*d.h>=6?3:d.w*d.h>=4?3:2;
/* recherches : améliorent toute l'armée, deux niveaux */
const RD={
 iarm:{n:'Exosquelettes',c:600,t:25,ds:'Soldats : +25 % de vie',g:'inf'},idmg:{n:'Munitions perforantes',c:700,t:25,ds:'Soldats : +20 % de dégâts',g:'inf'},
 varm:{n:'Blindage réactif',c:900,t:30,ds:'Blindés : +25 % de vie',g:'veh'},vdmg:{n:'Obus à noyau plasma',c:1000,t:30,ds:'Blindés : +20 % de dégâts',g:'veh'},vspd:{n:'Moteurs turbo',c:700,t:25,ds:'Blindés : +15 % de vitesse',g:'veh'},
 aarm:{n:'Fuselage composite',c:900,t:30,ds:'Avions et hélicos : +25 % de vie',g:'air'},admg:{n:'Guidage laser',c:1000,t:30,ds:'Avions et hélicos : +20 % de dégâts',g:'air'},
 optr:{n:'Optiques tactiques',c:800,t:28,ds:'Toutes les unités : portée et vision augmentées',g:'all'},
 mine:{n:'Extraction laser',c:800,t:25,ds:'Collecteurs : +25 % de récolte',g:'eco'},
 defa:{n:'Béton armé',c:900,t:30,ds:'Tous les bâtiments : +25 % de solidité',g:'bld'}
};
const RCOST=(k,l)=>Math.round(RD[k].c*(l?1.8:1)/50)*50;
const fam=k=>UD[k]?(UD[k].f==='hel'?'air':UD[k].f):'bld';
/* recalcule les capacités d'une entité selon modules, recherches et expérience */
function refit(e){
 const B=e.b?BD[e.k]:UD[e.k],R=G.tec[e.team],f=fam(e.k),M=e.mods||[],d={...B},r=e.rk||0;if(B.wp)d.wp={...B.wp};let h=1,dm=1+r*.12;
 if(e.b){h+=(R.defa||0)*.25+(M.includes('armor')?.6:0);if(M.includes('turbo'))d.pow=Math.round(B.pow*1.5);if(M.includes('scan'))d.vis+=6;if(M.includes('guns'))d.wp={rng:7,dmg:20,rof:.45,w:'laser',ag:1,aa:1};
  if(d.wp){if(M.includes('optic'))d.wp.rng*=1.25;if(M.includes('cryo'))d.wp.rof/=1.35;if(M.includes('ampli'))dm+=.3}}
 else{const a={inf:'iarm',veh:'varm',air:'aarm'}[f],b={inf:'idmg',veh:'vdmg',air:'admg'}[f];h+=(R[a]||0)*.25+r*.1;dm+=(R[b]||0)*.2;if(f==='veh')d.spd*=1+(R.vspd||0)*.15;const o=R.optr||0;d.vis+=o;if(d.wp)d.wp.rng+=o*.4}
 if(d.wp)d.wp.dmg*=dm;const m=Math.round(B.hp*h),q=e.mhp?e.hp/e.mhp:1;e.mhp=m;e.hp=Math.max(1,m*q);e.d=d;
}
const refitAll=t=>{for(const e of G.ents)if(e.team===t&&!e.dead)refit(e);recalcPow()};
function addMod(team,e,m){if(NET.cl)return netCmd("mod",e.id,m);if(!e||e.dead||e.team!==team||!e.b||e.bt<1||e.mp||!MD[m]||!modsFor(e.k).includes(m)||(e.mods||[]).includes(m)||(e.mods||[]).length>=slotsOf(BD[e.k]))return false;if(G.cr[team]<MD[m].c){tell(team,'Cristaux insuffisants');return false}G.cr[team]-=MD[m].c;e.mp={k:m,p:0};return true}
function research(team,k){if(NET.cl)return netCmd("res",k);if(G.res[team]||!RD[k]||!has(team,'arsenal'))return false;const l=G.tec[team][k]||0;if(l>1)return false;const c=RCOST(k,l);if(G.cr[team]<c){tell(team,'Cristaux insuffisants');return false}G.cr[team]-=c;G.res[team]={k,p:0};return true}
/* effets lents : une fois par seconde */
function extraTick(){
 G.aeg=[];for(const e of G.ents)e.clk=0;
 for(const e of G.ents){if(e.dead)continue;const on=!e.b||e.bt>=1&&!(e.stun>0)&&!(e.d.pow<0&&lowPow(e.team));
  if(e.k==='aegis'&&!(e.stun>0)){G.aeg.push(e);G.fx.push({k:'ring',x:e.x,y:e.y,r0:14,r1:4*T,c:TEAMC[e.team],l:.8,ml:.8})}
  if(!e.b)continue;
  if((e.mods||[]).includes('nano')&&e.hp<e.mhp)e.hp=Math.min(e.mhp,e.hp+e.mhp*.012);
  if(!on)continue;
  if(e.k==='drill'){if(!NET.cl){const v=6*((e.mods||[]).includes('deep')?1.3:1);G.cr[e.team]+=v;if(!e.team)G.stats.harv+=v}}
  else if(e.k==='hosp'){for(const u of G.ents)if(!u.b&&!u.dead&&u.team===e.team&&UD[u.k].f==='inf'&&u.hp<u.mhp&&Math.hypot(u.x-e.x,u.y-e.y)<5*T){u.hp=Math.min(u.mhp,u.hp+14);G.fx.push({k:'p',x:u.x,y:u.y,vx:0,vy:0,a:16,va:30,c:'#7dffb0',l:.6,ml:.6,s:3})}}
  else if(e.k==='cloak'){for(const u of G.ents)if(u.team===e.team&&!u.dead&&Math.hypot(u.x-e.x,u.y-e.y)<6*T)u.clk=1}
  else if(e.k==='hub'){e.chg=(e.chg||0)+1;if(e.chg>=22&&!NET.cl){const n=G.ents.filter(u=>!u.dead&&u.hubId===e.id).length;if(n<3){e.chg=0;const u=spawnU(e.team,'adrone',e.x,e.y);u.hubId=e.id;u.o={t:'move',gx:e.x+(rnd()-.5)*4*T,gy:e.y+(rnd()-.5)*4*T};moveTo(u,u.o.gx,u.o.gy)}}}
  else if(e.k==='uplink'){e.chg=(e.chg||0)+1;if(e.chg>=90){e.chg=0;G.sat[e.team]=12;tell(e.team,'Satellite en place : toute la carte est visible')}}
  else if(e.k==='nuke')e.chg=Math.min(NCHG,(e.chg||0)+1)}
 for(let t=0;t<2;t++){if(G.sat[t]>0)G.sat[t]--}
}
const NCHG=300,SUP={orbital:240,nuke:300};
const readyGun=t=>G.ents.find(e=>SUP[e.k]&&!e.dead&&e.team===t&&e.bt>=1&&e.chg>=SUP[e.k]);
function useGun(team,x,y){if(NET.cl)return netCmd("gun",x|0,y|0);const o=readyGun(team);if(!o)return false;o.chg=0;callStrike(team,x,y,o.k==='nuke'?1:0,o);return true}
/* progression des modules et recherches */
function modTick(dt){
 for(const e of G.ents)if(e.mp&&!e.dead){const k=e.mp.k;if((e.mp.p+=dt/MD[k].t)>=1){if(NET.cl){e.mp.p=1;continue}(e.mods||(e.mods=[])).push(k);e.mp=null;refit(e);recalcPow();tell(e.team,MD[k].n+' installé','ready');G.fx.push({k:'ring',x:e.x,y:e.y,r0:6,r1:e.rad*1.6,c:'#7dffb0',l:.8,ml:.8})}}
 for(let t=0;t<2;t++){const r=G.res[t];if(!r)continue;if(!has(t,'arsenal')||lowPow(t))continue;if((r.p+=dt/RD[r.k].t)>=1){if(NET.cl){r.p=1;continue}G.tec[t][r.k]=(G.tec[t][r.k]||0)+1;G.res[t]=null;refitAll(t);tell(t,'Recherche terminée : '+RD[r.k].n,'ready')}}
}
/* mines : explosent au contact */
function mineLogic(e){if(NET.cl||e.bt<1)return;for(const u of G.ents)if(!u.b&&!u.dead&&u.team!==e.team&&!u.air&&Math.hypot(u.x-e.x,u.y-e.y)<T*.75){for(const v of G.ents)if(!v.dead&&!v.air&&v.team!==e.team&&Math.hypot(v.x-e.x,v.y-e.y)<1.5*T)damage(v,v.d.f==='inf'?160:260,null);boom(e.x,e.y,1.5,'#ffb347');kill(e);return}}
const SRC={inf:'barracks',veh:'factory',air:'airfield',hel:'heliport'};
const CATS=['inf','veh','air','hel'];
const LISTS={build:['power','solar','ref','barracks','factory','radar','arsenal','airfield','heliport','drill','hosp','depot','hub','tech','adv','uplink','fusion','cloak'],
 def:['mg','bunker','turret','sam','watch','wall','mines','flamer','flakt','wallh','rockt','tesla','empt','mortar','shield','ion','prism','orbital','nuke'],
 inf:['cyborg','rocket','minig','medic','pyro','sniper','mort','engi','recon','repair','shock','guard','jetp','commando','mecha'],
 veh:['harv','light','apc','buggy','hover','plasma','flak','flamet','mlrs','emp','aegis','arty','teslat','rail','spider','howit','titan'],
 air:['adrone','kami','intercept','multi','strafe','awacs','bomber','spectre','siege'],
 hel:['scouth','gunship','medh','heavy','artih','coloss']};
/* furtivité */
const hid=e=>(e.d.stl||e.clk||e.k==='mines')&&!(e.rev>0);
const det=(team,e)=>G.ents.some(o=>o.team===team&&!o.dead&&o.bt!==0&&Math.hypot(o.x-e.x,o.y-e.y)<(o.k==='watch'||o.k==='awacs'?10:e.k==='mines'?1.6:2.5)*T);
const canSee=(team,e)=>team===0?G.vis[tIdx(e)]:!NET.pvp||G.vis1[tIdx(e)];
/* messages : à l'écran, et aux joueurs du même camp en ligne */
function tell(team,m,s){if(team===0){say(m);if(s)sfx(s)}if(NET.host)netTell(team,m,s)}
/* expérience */
const RKX=[2,5,10],RKN=['','Aguerri','Vétéran','Élite'];
function gainXp(u,e){if(NET.cl)return;u.xp=(u.xp||0)+(e.d.cost||300);const r=u.rk||0;if(r<3&&u.xp>=u.d.cost*RKX[r]){u.rk=r+1;refit(u);G.fx.push({k:'ring',x:u.x,y:u.y,r0:4,r1:34,c:'#ffd24a',l:.6,ml:.6})}}
function bolt(x1,y1,a1,x2,y2,a2,c,w){const n=6;let p=[x1,y1,a1];for(let i=1;i<=n;i++){const f=i/n,j=i<n?1:0,q=[x1+(x2-x1)*f+(rnd()-.5)*22*j,y1+(y2-y1)*f+(rnd()-.5)*22*j,a1+(a2-a1)*f+(rnd()-.5)*16*j];G.fx.push({k:'beam',x1:p[0],y1:p[1],a1:p[2],x2:q[0],y2:q[1],a2:q[2],c,w,l:.16,ml:.16});p=q}}
function teslaFire(s,t,w,mx,my,sa){let from=[mx,my,sa],cur=t,d=w.dmg;const hit=new Set();for(let i=0;i<3&&cur;i++){const a=cur.b?cur.d.ht*.5:(cur.alt||0)+8;bolt(from[0],from[1],from[2],cur.x,cur.y,a,i?'#7fb6ff':'#cfe6ff',i?2:3.2);spark(cur.x,cur.y,a,'#a9d0ff',5);hit.add(cur);const p=cur;damage(cur,d*mul(w,cur),s);d*=.65;from=[p.x,p.y,a];cur=null;let bd=2.6*T;for(const e of G.ents)if(!e.dead&&e.team!==s.team&&!e.air&&!hit.has(e)&&!WL[e.k]){const q=Math.hypot(e.x-p.x,e.y-p.y);if(q<bd){bd=q;cur=e}}}sfx('rail',s.x,s.y)}
/* ordres directs, par camp */
function ordStop(us){if(NET.cl)return netCmd('stop',ids(us));us.forEach(idle)}
function ordSt(us,k){if(NET.cl){us.forEach(u=>u.st=k);return netCmd('st',ids(us),k)}us.forEach(u=>u.st=k)}
function ordHeal(us,e){if(NET.cl)return netCmd('heal',ids(us),e.id);us.forEach(u=>{u.o={t:'heal',tg:e};u.rp=0})}
function ordRally(b,x,y){b.rally=[x,y];if(NET.cl)netCmd('rally',b.id,x|0,y|0)}
function sellB(team,e){if(!e||e.dead||!e.b||e.team!==team||e.k==='hq')return;if(NET.cl)return netCmd('sell',e.id);G.cr[team]+=Math.round(e.d.cost*.5*e.hp/e.mhp);kill(e);if(!team)G.stats.lost--;tell(team,'Bâtiment vendu')}
const ids=us=>us.map(u=>u.id);
/* conseils de l'IA : modules et recherches */
function aiUp(){if(NET.pvp)return;const D=G.diff;if(rnd()>[.05,.1,.2][D]||G.cr[1]<2600)return;
 if(!G.res[1]&&rnd()<.5&&has(1,'arsenal')){const ks=Object.keys(RD).filter(k=>(G.tec[1][k]||0)<D);if(ks.length)research(1,ks[Math.floor(rnd()*ks.length)]);return}
 const bs=G.ents.filter(e=>e.b&&!e.dead&&e.team===1&&!e.mp&&modsFor(e.k).length&&(e.mods||[]).length<slotsOf(BD[e.k]));if(!bs.length)return;const e=bs[Math.floor(rnd()*bs.length)],ms=modsFor(e.k).filter(m=>!(e.mods||[]).includes(m));if(ms.length)addMod(1,e,ms[Math.floor(rnd()*ms.length)])}
