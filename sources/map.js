/* ---------- carte ---------- */
const MAPS=[
 {n:'Dunes de Khar',ds:'Désert ouvert, idéal pour les blindés',base:'#a9835a',alt:['#c39a68','#8d6a48','#b58f63','#7d5f45'],rock:['#8a5f43','#b98a5e','#6b4a38'],cap:'#c9a271',road:'#4d4a47',pad:'#7f7b74',line:'#e6d9b8',
  sun:['#ffe0b0',4.1],sky:['#a9c4e6','#7a5638',1.25],fog:'#b8946c',bg:['#6f93bd','#e0c39a'],rim:['#8fb4ff',.5],mm:['#a37c54','#5e4131'],plant:'desert'},
 {n:'Glacier Säntis',ds:'Cols étroits et forêts de sapins',base:'#b4c0cb',alt:['#cbd6df','#94a4b2','#dbe3e9','#7f8e98'],rock:['#5c6873','#808d98','#444f5a'],cap:'#d5dee6',road:'#4b5157',pad:'#868e95',line:'#e8dfc4',
  sun:['#fff1dc',3.1],sky:['#bcd4f2','#74828f',1.15],fog:'#aabdcf',bg:['#5f86b4','#d3e0ea'],rim:['#9ec4ff',.5],mm:['#a9b6c2','#4c5964'],plant:'glacier'},
 {n:'Secteur 7',ds:'Friche industrielle, combat de nuit',base:'#3d4043',alt:['#4c4a45','#303439','#55524a','#2b2f33'],rock:['#3f444a','#565b60','#2c3036'],cap:'#4a4c4b',road:'#2a2d31',pad:'#4f545a',line:'#d99a2b',
  sun:['#a9c2ff',2.6],sky:['#5f7db8','#2a2622',1.15],fog:'#1a2433',bg:['#0a1220','#27384f'],rim:['#ff9a4a',1.1],mm:['#3a3e43','#1c2026'],plant:'neon',night:1},
 {n:'Canyon Rouge',ds:'Couloirs étroits entre les falaises',base:'#a4583a',alt:['#ba6c48','#8a4630','#c77f58','#74392a'],rock:['#96482e','#c06a46','#6b3022'],cap:'#c47c54',road:'#55463f',pad:'#8d7a70',line:'#f0dcb8',
  sun:['#ffd9b0',4.1],sky:['#c9b7c9','#7a3a24',1.2],fog:'#c08a6a',bg:['#8a8fb8','#f0c09a'],rim:['#a9b4ff',.5],mm:['#a4583a','#54281c'],plant:'canyon',dens:190,big:5.6},
 {n:'Delta d’Émeraude',ds:'Jungle, un fleuve et trois ponts',base:'#5b6a3a',alt:['#72803f','#46572d','#857a4c','#3b4b2b'],rock:['#5a5f4c','#7d8068','#3c4136'],cap:'#62783c',road:'#57524a',pad:'#85837a',line:'#e6dfc0',
  sun:['#fff0cf',3.7],sky:['#b6d4e4','#4a5a34',1.25],fog:'#9db7ae',bg:['#6ba0bd','#d8e6d8'],rim:['#9ec4ff',.5],mm:['#66743f','#3a422f'],plant:'jungle',dens:15,liq:'eau',bank:'#8c7a4e',mliq:'#3f86a3'},
 {n:'Caldera Noire',ds:'Volcan, rivière de lave à franchir',base:'#332d2c',alt:['#413734','#262222','#4b3e38','#1d1a1a'],rock:['#3d3534','#574844','#241f20'],cap:'#443a37',road:'#5a5450',pad:'#625c58',line:'#e0a24a',
  sun:['#ffbd8a',3.3],sky:['#8f86a0','#6a3018',1.35],fog:'#3a2722',bg:['#2a2230','#8a4a30'],rim:['#ff6a2a',1.3],mm:['#463d3a','#1b1717'],plant:'caldera',dens:16,liq:'lave',bank:'#141110',mliq:'#ff7a22',night:1}
];
const segD=(x,y,a,b)=>{const u=b[0]-a[0],v=b[1]-a[1],t=clamp(((x-a[0])*u+(y-a[1])*v)/(u*u+v*v||1),0,1);return Math.hypot(a[0]+u*t-x,a[1]+v*t-y)};
function spline(p){const o=[];for(let i=0;i<p.length-1;i++){const a=p[Math.max(0,i-1)],b=p[i],c=p[i+1],d=p[Math.min(p.length-1,i+2)],n=Math.ceil(Math.hypot(c[0]-b[0],c[1]-b[1])*2);for(let j=0;j<n;j++){const t=j/n,t2=t*t,t3=t2*t,f=k=>.5*(2*b[k]+(c[k]-a[k])*t+(2*a[k]-5*b[k]+4*c[k]-d[k])*t2+(3*b[k]-a[k]-3*c[k]+d[k])*t3);o.push([f(0),f(1)])}}o.push(p[p.length-1]);return o}
function genMap(P){
 const th=MAPS[mapId],sy=(x,y)=>[MW-1-x,MH-1-y],q=(a,b)=>a+rnd()*(b-a);
 const r1=[P[0],[19,q(50,55)],[q(25,30),q(40,45)],[35.5,35.5]],r2=[P[0],[24,q(62,65)],[42,q(57,62)],[q(56,60),q(43,47)],[q(61,65),27],P[1]];
 G.roads=[spline(r1.concat(r1.slice(0,3).reverse().map(p=>sy(...p)))),spline(r2),spline(r2.map(p=>sy(...p)))];
 const rd=(x,y)=>{let m=99;for(const r of G.roads)for(let i=0;i<r.length;i++){const d=Math.hypot(r[i][0]-x,r[i][1]-y);if(d<m)m=d}return m};
 const half=[[21,58.5],[14.5,49.5],[22,30],[24,50],[47,q(62,65)]],fields=(th.liq?[]:[[35.5,35.5]]).concat(half,half.map(f=>sy(...f)));
 G.riv=null;G.bridges=[];if(th.liq){const w1=q(-1,2.5),w2=q(-.5,3.5),w3=q(-1,3),h=[[-6,-5],[5+w1,5-w1],[15-w3*.6,15+w3*.6],[25+w2,25-w2]];G.riv=spline(h.concat([[35.5,35.5]],h.slice().reverse().map(p=>sy(...p))))}
 const vd=(x,y)=>{let m=99;if(G.riv)for(const p of G.riv)m=Math.min(m,Math.hypot(p[0]-x,p[1]-y));return m};
 const dens=th.dens||mapId===1?26:mapId===2?13:16;
 for(let n=0;n<dens;n++){
  const cx=q(3,MW-3),cy=q(3,MH-3),r=q(1.6,th.big||(mapId===1?4.4:3.8));
  if(P.some(p=>Math.hypot(p[0]-cx,p[1]-cy)<12+r)||fields.some(f=>Math.hypot(f[0]-cx,f[1]-cy)<r+4.2)||rd(cx,cy)<r+(mapId===3?.4:1.2)||vd(cx,cy)<r+3.6)continue;
  const e=q(.6,1.5),an=q(0,3.14),c=Math.cos(an),s=Math.sin(an);
  for(let y=Math.floor(cy-r*2);y<=cy+r*2;y++)for(let x=Math.floor(cx-r*2);x<=cx+r*2;x++){if(!inb(x,y))continue;const dx=x-cx,dy=y-cy,u=(dx*c+dy*s)/e,v=(-dx*s+dy*c)*e;if(Math.hypot(u,v)<r+rnd()*.7&&rd(x,y)>2){G.terr[y*MW+x]=1;const m=sy(x,y);G.terr[m[1]*MW+m[0]]=1}}
 }
 const carve=(a,b)=>{const s=Math.ceil(Math.hypot(b[0]-a[0],b[1]-a[1]))*2;for(let i=0;i<=s;i++){const x=Math.round(a[0]+(b[0]-a[0])*i/s),y=Math.round(a[1]+(b[1]-a[1])*i/s);for(let dy=-1;dy<=1;dy++)for(let dx=-1;dx<=1;dx++)if(inb(x+dx,y+dy))G.terr[(y+dy)*MW+x+dx]=0}};
 for(const f of fields){let b=null,m=99;for(const r of G.roads)for(const p of r){const d=Math.hypot(p[0]-f[0],p[1]-f[1]);if(d<m){m=d;b=p}}carve(f,b)}
 // tuiles isolées : on lisse le relief
 for(let i=0;i<NN;i++)if(G.terr[i]){const x=i%MW,y=i/MW|0;let c=0;for(const [dx,dy] of [[1,0],[-1,0],[0,1],[0,-1]])if(inb(x+dx,y+dy)&&G.terr[(y+dy)*MW+x+dx])c++;if(c<2)G.terr[i]=0}
 for(const f of fields){const r=2.3+rnd()*.9;for(let y=Math.floor(f[1]-r);y<=f[1]+r;y++)for(let x=Math.floor(f[0]-r);x<=f[0]+r;x++){if(!inb(x,y))continue;const d=Math.hypot(x-f[0],y-f[1]);if(d<r+rnd()*.6-.3){const i=y*MW+x;G.terr[i]=0;G.cry[i]=G.cry0[i]=Math.round(450+600*(1-d/r)+rnd()*150)}}}
 if(G.riv){
  for(const r of G.roads)for(let i=0;i<r.length;i++){if(vd(...r[i])>=3.1)continue;let j=i;while(j<r.length-1&&vd(...r[j+1])<3.1)j++;if(j>i+2&&r[i][0]>0){const a=r[i],b=r[j];if(!G.bridges.some(o=>Math.hypot((o[0][0]+o[1][0]-a[0]-b[0])/2,(o[0][1]+o[1][1]-a[1]-b[1])/2)<3))G.bridges.push([a,b])}i=j}
  for(let y=0;y<MH;y++)for(let x=0;x<MW;x++){const i=y*MW+x;if(vd(x,y)<2.15&&!G.cry0[i]&&!G.bridges.some(b=>segD(x,y,b[0],b[1])<1.5))G.terr[i]=3;else if(vd(x,y)<3.2&&G.terr[i]===1)G.terr[i]=0}}
 // ruines (obstacles 2×2)
 G.ruins=[];for(let k=0;k<80&&G.ruins.length<(mapId===2?14:8);k++){const x=Math.floor(q(3,MW-5)),y=Math.floor(q(3,MH-5));
  if(P.some(p=>Math.hypot(p[0]-x,p[1]-y)<13)||rd(x+1,y+1)<2.6||rd(x+1,y+1)>9||vd(x+1,y+1)<4)continue;let ok=1;for(let dy=-1;dy<3;dy++)for(let dx=-1;dx<3;dx++){const i=(y+dy)*MW+x+dx;if(G.terr[i]||G.cry0[i])ok=0}if(!ok)continue;
  for(const [a,b] of [[x,y],[MW-2-x,MH-2-y]]){let o2=1;for(let dy=0;dy<2;dy++)for(let dx=0;dx<2;dx++){const i=(b+dy)*MW+a+dx;if(G.terr[i]||G.cry0[i])o2=0}if(!o2)continue;for(let dy=0;dy<2;dy++)for(let dx=0;dx<2;dx++)G.terr[(b+dy)*MW+a+dx]=2;G.ruins.push([a,b,Math.floor(rnd()*4)])}}
 mmBase=document.createElement('canvas');mmBase.width=mmBase.height=MW*3;const m=mmBase.getContext('2d');m.scale(3,3);
 m.fillStyle=th.mm[0];m.fillRect(0,0,MW,MH);m.strokeStyle=th.road;m.lineWidth=1.8;for(const r of G.roads){m.beginPath();r.forEach((p,i)=>i?m.lineTo(p[0]+.5,p[1]+.5):m.moveTo(p[0]+.5,p[1]+.5));m.stroke()}
 for(let i=0;i<NN;i++)if(G.terr[i]){m.fillStyle=G.terr[i]===3?th.mliq:G.terr[i]===2?'#8b8f92':th.mm[1];m.fillRect(i%MW,i/MW|0,1.05,1.05)}
}
