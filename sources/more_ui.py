rep("const IC={","""const IC={
 hel:sv('<path d="M3 4.500h16M11 4.500V8M4 12.500c0-2.500 2.500-4.500 6-4.500 4.500 0 6 2.500 6 5s-1.500 3.500-4 3.500H9c-3 0-5-1.500-5-4zM15.500 11.500H21v-3M7 20h10M9 16.500V20M13 16.500V20"/>'),
 mod:sv('<path d="M12 2.500l7.500 4.300v8.400L12 19.500l-7.500-4.300V6.800zM12 8v6M9 11h6"/>'),""")
rep("const SN={","const SN={solar:'Solaire',fusion:'Antimatière',drill:'Foreuse',hosp:'Hôpital',heliport:'Héliport',arsenal:'Arsenal',hub:'Nid drones',uplink:'Satellite',cloak:'Invisibilité',watch:'Tour guet',mg:'Nid mitr.',flamer:'Flammes',flakt:'Flak',rockt:'Roquettes',empt:'Tour EMP',tesla:'Tesla',mortar:'Mortiers',prism:'Obélisque',mines:'Mines',wallh:'Rempart',nuke:'Missile géant',medic:'Médecin',minig:'Mitrailleur',mort:'Mortier',shock:'Tesla',guard:'Garde',jetp:'Jetpack',apc:'Blindé roues',light:'Char léger',flamet:'Char feu',aegis:'Bouclier',teslat:'Char Tesla',spider:'Araignée',howit:'Obusier',strafe:'Attaque',multi:'Multirôle',awacs:'Radar volant',spectre:'Canonnière',scouth:'Léger',medh:'Médical',artih:'Roquettes',coloss:'Colosse',intercept:'Chasseur',bomber:'Bombardier',airfield:'Base aérienne',")
rep("heavy:'Hélico lourd',gunship:'Hélico furtif'","heavy:'Lourd',gunship:'Furtif'")
rep("air:'Avions'};\n/* une carte","air:'Avions',hel:'Hélicos'};\n/* une carte")
rep("for(const g of ['*','inf','veh','air'])if(same(g))","for(const g of ['*',...CATS])if(same(g))")
rep("for(const c of ['inf','veh','air']){const ks","for(const c of CATS){const ks")
ra("G.placing==='wall'","WL[G.placing]")
# listes : d'abord ce qui est disponible
rep("el.innerHTML=LISTS[tab].map(k=>","{const L=LISTS[tab],ok=k=>reqOK(0,BD[k]||UD[k]);lstK=L.map(k=>ok(k)?1:0).join('');el._l=[...L.filter(ok),...L.filter(k=>!ok(k))]}el.innerHTML=el._l.map(k=>")
rep("function buildItems(){","let lstK='';\nfunction buildItems(){")
rep(" const P=G.prod[0];\n for(const b of $('items').children){"," const P=G.prod[0];{const q=LISTS[tab].map(k=>reqOK(0,BD[k]||UD[k])?1:0).join('');if(q!==lstK){const y=$('items').scrollTop;lstK=q;buildItems();$('items').scrollTop=y;return}}\n for(const b of $('items').children){")
# bâtiment sélectionné : modules et recherches
rep("(e.b&&!e.team&&e.d.cat?`<small class=\"ral\">Touche le sol pour choisir où sortent les troupes</small>`:'')","(e.b&&!e.team&&e.d.cat?`<small class=\"ral\">Touche le sol pour choisir où sortent les troupes</small>`:'')+(e.b&&!e.team&&e.k==='arsenal'?cb('pop',IC.mod,'Recherches',pop==='res'?'on':'','data-p=\"res\"'):'')+(e.b&&!e.team&&e.bt>=1&&modsFor(e.k).length?cb('pop',IC.mod,`Modules ${(e.mods||[]).length}/${slotsOf(BD[e.k])}`,pop==='mod'?'on':'','data-p=\"mod\"'):'')")
rep("function popHTML(){\n","""const card=(a,k,n,ds,c,st,p)=>`<button class="mc ${st}" data-a="${a}" data-k="${k}" ${st==='off'||st==='done'||st==='run'?'disabled':''}><b>${n}</b><span>${ds}</span><em>${st==='done'?'Installé':st==='run'?Math.floor(p*100)+' %':c}</em>${st==='run'?`<i style="transform:scaleX(${p.toFixed(2)})"></i>`:''}</button>`;
function popHTML(){
 if(pop==='mod'){const e=G.sel[0],M=e.mods||[],full=M.length>=slotsOf(BD[e.k]);return`<h4>Modules<span>${M.length} sur ${slotsOf(BD[e.k])}</span></h4><div class="mcs">`+modsFor(e.k).map(m=>{const run=e.mp&&e.mp.k===m;return card('mod',m,MD[m].n,MD[m].ds,MD[m].c,M.includes(m)?'done':run?'run':e.mp||full?'off':G.cr[0]<MD[m].c?'poor':'',run?e.mp.p:0)}).join('')+'</div>'}
 if(pop==='res'){const r=G.res[0];return`<h4>Recherches<span>pour toute l’armée</span></h4><div class="mcs">`+Object.keys(RD).map(k=>{const l=G.tec[0][k]||0,run=r&&r.k===k,c=RCOST(k,l);return card('res',k,RD[k].n+(l?' '+'I'.repeat(l):''),RD[k].ds,l>1?'Max':c,l>1?'done':run?'run':r?'off':G.cr[0]<c?'poor':'',run?r.p:0)}).join('').replace(/Installé/g,'Niveau max')+'</div>'}
""")
rep("if(!us.length||G.placing||G.strike)pop=null;","const sb=G.sel.length===1&&G.sel[0].b&&!G.sel[0].team&&G.sel[0];if(G.placing||G.strike||(pop==='mod'||pop==='res'?!sb||sb.bt<1||pop==='res'&&sb.k!=='arsenal':!us.length))pop=null;")
rep("const key=[","const key=[sb?[sb.id,(sb.mods||[]).join(),sb.bt>=1,...(pop?[sb.mp&&sb.mp.k+Math.floor(sb.mp.p*25),G.res[0]&&G.res[0].k+Math.floor(G.res[0].p*25),JSON.stringify(G.tec[0]),Math.floor(G.cr[0]/50)]:[])]:'',")
rep("  case 'less':","  case 'mod':{const e=G.sel[0];if(e&&addMod(0,e,k)){sfx('place');say(MD[k].n+' : installation')}break}\n  case 'res':if(research(0,k)){sfx('place');say('Recherche lancée')}break;\n  case 'less':")
rep("mine().forEach(u=>u.st=k)","ordSt(mine(),k)")
rep("case 'stop':mine().forEach(idle);","case 'stop':ordStop(mine());")
rep("{const e=G.sel[0];if(e&&e.b&&e.team===0&&e.k!=='hq'){G.cr[0]+=Math.round(e.d.cost*.5*e.hp/e.mhp);kill(e);G.stats.lost--;setSel([]);say('Bâtiment vendu')}break}","{sellB(0,G.sel[0]);setSel([]);break}")
rep("G.sel.forEach(u=>{if(!u.b)idle(u)})","ordStop(G.sel.filter(u=>!u.b&&!u.team))")
rep("${e.k==='harv'?","${e.rk?` · ${RKN[e.rk]}`:''}${e.k==='harv'?")
rep("e.k==='orbital'?` · ${Math.floor(e.chg/CHG*100)} %`","SUP[e.k]?` · ${Math.floor((e.chg||0)/SUP[e.k]*100)} %`:e.k==='uplink'?` · balayage dans ${Math.max(0,90-(e.chg||0)|0)} s`")
# super-armes
rep("const o=G.ents.find(e=>e.k==='orbital'&&!e.dead&&!e.team&&e.chg>=CHG);if(o){G.strike=!G.strike;G.placing=null;sfx('ui')}else say('Frappe orbitale en charge')","const o=readyGun(0);if(o){G.strike=!G.strike;G.placing=null;sfx('ui');if(G.strike)say(o.k==='nuke'?'Missile balistique : touche la cible':'Frappe orbitale : touche la cible')}else say('Super-arme en charge')")
rep("const ob=G.ents.find(e=>e.k==='orbital'&&!e.dead&&!e.team&&e.bt>=1);","const ob=G.ents.filter(e=>SUP[e.k]&&!e.dead&&!e.team&&e.bt>=1).sort((a,b)=>(b.chg||0)/SUP[b.k]-(a.chg||0)/SUP[a.k])[0];")
rep("const f=ob.chg/CHG;","const f=(ob.chg||0)/SUP[ob.k];")
rep("Math.ceil(CHG-ob.chg)+' s'","Math.ceil(SUP[ob.k]-(ob.chg||0))+' s'")
rep("const o=G.ents.find(e=>e.k==='orbital'&&!e.dead&&!e.team&&e.chg>=CHG);G.strike=false;if(o&&!right){o.chg=0;callStrike(0,wx,wy)}","G.strike=false;if(!right)useGun(0,wx,wy);")
# entrées
rep("mine.forEach(u=>u.o={t:'heal',tg:e})","ordHeal(mine,e)")
rep("pb.rally=[wx,wy];","ordRally(pb,wx,wy);")
rep("if(e.team===1&&!G.vis[tIdx(e)])continue;const [px,py]","if(e.team===1&&(!G.vis[tIdx(e)]||hid(e)&&!det(0,e)))continue;const [px,py]")
rep("(e.team===1&&!G.exp[tIdx(e)])","(e.team===1&&(!G.exp[tIdx(e)]||hid(e)&&!det(0,e)))")
rep("if(e.team===1&&!(e.b?G.exp[tIdx(e)]:G.vis[tIdx(e)]))continue;mctx","if(e.team===1&&(!(e.b?G.exp[tIdx(e)]:G.vis[tIdx(e)])||hid(e)&&!det(0,e)))continue;mctx")
rep("const rad=has(0,'radar')&&!lowPow(0);","const rad=(has(0,'radar')||has(0,'uplink'))&&!lowPow(0);")
# compte à rebours, galons, modules en cours
rep("t=A.next>1e8?'Pas d’attaque'","t=NET.pvp?NET.vs:A.next>1e8?'Pas d’attaque'")
rep(" for(const e of G.ents){if(OPT.bars===2||"," for(const e of G.ents){if(!(e.rk||e.mp&&!e.team))continue;const v=views.get(e.id);if(!v||!v.g.visible)continue;const [sx,sy]=w2s(v.g.position.x*T,v.g.position.z*T,(e.b?v.h:v.h+(e.alt||0)/T)*T+10);if(sx<0||sy<0||sx>W||sy>H)continue;\n  if(e.rk){ctx.strokeStyle='#ffd24a';ctx.lineWidth=2;const q=clamp(5*cam.z,4,7);for(let i=0;i<e.rk;i++){ctx.beginPath();ctx.moveTo(sx-q,sy-5-i*4);ctx.lineTo(sx,sy-9-i*4);ctx.lineTo(sx+q,sy-5-i*4);ctx.stroke()}}\n  if(e.mp){ctx.fillStyle='rgba(0,0,0,.75)';ctx.fillRect(sx-21,sy-9,42,6);ctx.fillStyle='#7dffb0';ctx.fillRect(sx-20,sy-8,40*e.mp.p,4)}}\n for(const e of G.ents){if(OPT.bars===2||")
# en ligne
rep("acc+=dt*OPT.speed;let n=0;","acc+=dt*(NET.on?1:OPT.speed);let n=0;")
rep("if(document.hidden&&OPT.apause&&!demo&&G","if(document.hidden&&OPT.apause&&!NET.on&&!demo&&G")
rep("if(k===' '&&!demo&&!G.over){","if(k===' '&&!demo&&!G.over&&!NET.on){")
rep("return;paused=true;$('pause').classList.remove('hide')};","return;paused=!NET.on;$('pause').firstElementChild.firstElementChild.textContent=NET.on?'Menu':'Pause';$('pause').classList.remove('hide')};")
rep("$('pause').classList.add('hide');toMenu()};","$('pause').classList.add('hide');if(NET.on)leave();toMenu()};")
rep("resize();newGame(diff);shownCr","resize();newGame(NET.on?RM.diff:diff,NET.on?RM.seed:0);shownCr")
rep("G.cr[0]=OPT.cr;shownCr=OPT.cr;if(OPT.wait)","if(NET.on)netSetup();else{G.cr[0]=OPT.cr;shownCr=OPT.cr}$('bAgain').textContent=NET.on?'Retour au salon':'Rejouer';$('bEndMenu').textContent=NET.on?'Quitter':'Choisir une autre carte';if(OPT.wait&&!NET.on)")
rep("$('bAgain').onclick=startGame;$('bEndMenu').onclick=toMenu;","$('bAgain').onclick=()=>NET.on?netBack():startGame();$('bEndMenu').onclick=()=>{if(NET.on)leave();toMenu()};")
rep("if(n==='opt')syncOpt()}","if(n==='opt')syncOpt();if(n==='net'){nk='';netUI()}}")
rep("/* ---------- son ---------- */",open('net.js').read()+"/* ---------- son ---------- */")
rep("['plasma',3.8,-2.6],['flak',5.6,3.4]","['teslat',3.8,-2.6],['flak',5.6,3.4]")
rep("['rail',-5.6,-3.6],['mecha',-2.7,-.8]","['spider',-5.6,-3.6],['mecha',-2.7,-.8]")
rep("window.__ts={","window.__ts={NET,RM,wld:()=>world,s2w,setQuality,CIN,BD,UD,LISTS,addMod,research,refitAll,useGun,spawnU,spawnB,placeB,canPlace,enqueue,netUI,")
