'use strict';
// ================= CÂY RỪNG: thêm nhiều loài cây hái được và cây quý hiếm ở Miền Hoang =================
// Cây thường mọc theo vùng và mùa. Cây quý chỉ mọc sâu trong rừng, núi xa cổng, rất hiếm, có ánh lấp lánh để dễ nhận ra.
Object.assign(ITEMS,{
 lalot:{n:'Lá lốt',t:'forage',price:30,e:10},sim:{n:'Trái sim',t:'forage',price:45,e:12},gunggio:{n:'Gừng gió',t:'forage',price:60,e:8},
 rausang:{n:'Rau sắng',t:'forage',price:85,e:20},namhuong:{n:'Nấm hương',t:'forage',price:120,e:30},hoamua:{n:'Hoa mua',t:'forage',price:40,e:0},
 linhchi:{n:'Nấm linh chi',t:'forage',price:650,e:90,d:'Cây quý. Ăn hồi nhiều sức, hoặc đem tặng, bán giá cao.'},
 lanhai:{n:'Lan hài',t:'forage',price:900,e:0,d:'Cây quý. Hoa lan rừng hiếm, người làng ai cũng mê.'},
 thatdiep:{n:'Thất diệp nhất chi',t:'forage',price:1200,e:0,d:'Cây quý. Bảy lá một hoa, chỉ mọc trên núi đá xa.'},
 samnl:{n:'Sâm núi',t:'forage',price:2500,e:250,d:'Cây rất quý. Ăn hồi gần đầy sức.'},
 tramhuong:{n:'Trầm hương',t:'forage',price:3000,e:0,d:'Cây rất quý. Khúc gỗ thơm nằm sâu trong rừng già.'}});
// vùng: 0 Đồng cỏ, 1 Rừng già, 2 Đầm sen, 3 Đồi đá, 4 Núi đá vôi, 5 Trảng cỏ lau
const CR_RB=typeof RBDB!=='undefined'?RBDB:-1;
const CR_COM=[// [món, vùng, mùa]
 ['lalot',[1],[0,1,2,3]],['sim',[0,3],[1,2]],['gunggio',[1,5],[0,1,2]],['rausang',[3],[0,1]],['namhuong',[1,CR_RB],[2,3]],['hoamua',[0,5],[0,1]]];
const CR_RARE=[// [món, vùng, cách cổng tối thiểu, tỉ lệ]
 ['linhchi',[1,CR_RB],150,.002],['lanhai',[1,CR_RB],200,.0013],['thatdiep',[3],250,.0025],['samnl',[3],400,.0018],['tramhuong',[1],450,.0007]];
const CR_Q=new Set(CR_RARE.map(r=>r[0]));
{const f=wObjs;wObjs=function(C){f(C);const sd=S.wild.seed;
 for(let j=0;j<16;j++)for(let i=0;i<16;i++){const tt=C.t[j*16+i],b0=C.b[j*16+i];if(tt!=='G'&&!(tt==='R'&&b0===3))continue;const x=C.cx*16+i,y=C.cy*16+j,k=x+','+y;if(C.o[k]||C.d[k])continue;
  const d=Math.hypot(x-WO,y-WO);if(d<12)continue;const b=C.b[j*16+i];if(b===CR_RB&&typeof rbClear==='function'&&rbClear(x,y))continue;
  const r=hash2(x,y,sd+311);let acc=0,put=null;
  for(const[id,bio,minD,p]of CR_RARE){if(!bio.includes(b)||d<minD)continue;acc+=p;if(r<acc){put=id;break}}
  if(!put&&r>=.02&&r<.034){const L=CR_COM.filter(c=>c[1].includes(b)&&c[2].includes(S.season));if(L.length)put=L[(hash2(x,y,sd+313)*L.length)|0][0]}
  if(put)C.o[k]={k:put,f:1}}}}
// hái cây quý: báo vui
{const f=addItem;addItem=function(id,n){const first=S&&CR_Q.has(id)&&!(S.got&&S.got[id]);const r=f(id,n);
 if(r&&S&&CR_Q.has(id)&&S.map==='hoang'){S.st.quy=(S.st.quy||0)+1;toast((first?'Lần đầu tìm thấy cây quý: ':'Cây quý: ')+ITEMS[id].n+'!','lv');sfx('lv')}return r}}
NPCS.batu.love.push('lanhai');NPCS.utmay.love.push('hoamua','lanhai');NPCS.cudo.love.push('samnl','thatdiep','tramhuong');NPCS.anhkhoa.love.push('linhchi');NPCS.chuba.like.push('gunggio','namhuong');
{const R=COLL.find(c=>c[0]==='Săn bắt'),L=['lalot','sim','gunggio','rausang','namhuong','hoamua','linhchi','lanhai','thatdiep','samnl','tramhuong'];if(R){const g=R[1];R[0]='Rừng núi';R[1]=()=>g().concat(L)}else COLL.push(['Cây rừng',()=>L])}
GOALS.push({k:'cayquy',n:'Tìm thấy một cây quý trong rừng',t:s=>s.st&&s.st.quy>=1},{k:'cayquy5',n:'Tìm đủ 5 loài cây quý',t:s=>s.got&&[...CR_Q].every(k=>s.got[k])});

// ---------- ánh lấp lánh quanh cây quý gần người chơi ----------
let CRL=[],CRT=0;
{const f=extraDraw;extraDraw=function(D,m){f(D,m);if(!m.wild||!S)return;
 if(G.t-CRT>.5||G.t<CRT){CRT=G.t;CRL=[];const X=Math.floor(S.px),Y=Math.floor(S.py);for(let j=-9;j<=9;j++)for(let i=-14;i<=14;i++){const o=m.obj[(X+i)+','+(Y+j)];if(o&&o.f&&CR_Q.has(o.k))CRL.push([X+i,Y+j])}}
 for(const[x,y]of CRL)D.push([y+.95,9,c=>{for(let n=0;n<3;n++){const t=(G.t*.8+n/3)%1,a=n*2.1+G.t*.6,X=x*16+8+Math.cos(a)*7,Y=y*16+10-t*14;c.globalAlpha=1-t;c.fillStyle=n?'#fff6b0':'#ffffff';c.fillRect(X|0,Y|0,2,2);c.fillRect((X|0)-1,(Y|0)+1,1,1);c.fillRect((X|0)+2,(Y|0)+1,1,1)}c.globalAlpha=1}])}}

// ---------- hình cây ngoài rừng ----------
const CR_SPR={
 lalot:x=>{for(const[a,b]of[[5,9],[10,8],[8,12],[4,13],[11,12]]){ball(x,a,b,3,2,['#1e5a22','#2e7a32','#4a9a3a'])}},
 sim:x=>{ball(x,8,9,6,5,['#2e5a2a','#4a7a3a','#6a9a4a']);for(const[a,b]of[[4,8],[9,6],[11,10],[6,12],[8,9]]){P(x,a,b,2,2,'#4a1a5a');px(x,a,b,'#9a5ac8')}},
 gunggio:x=>{for(const a of[4,7,11])P(x,a,4,2,10,'#3a8a3a');P(x,5,3,1,4,'#4a9a4a');P(x,8,2,2,6,'#4a9a4a');P(x,7,9,3,4,'#d84a6a');P(x,8,8,1,1,'#ff8aa0');P(x,6,14,6,2,'#c8a050')},
 rausang:x=>{ball(x,8,10,6,4,['#2a7a2a','#4aa83a','#7ad04a']);for(const[a,b]of[[4,9],[8,7],[12,9],[6,12],[10,12]])px(x,a,b,'#b8f080')},
 namhuong:x=>{P(x,2,12,12,3,'#6a4a2a');P(x,2,12,12,1,'#8a6a3a');for(const[a,b,w]of[[4,7,5],[9,8,4]]){P(x,a,b,w,3,'#7a4a22');P(x,a+1,b-1,w-2,1,'#7a4a22');px(x,a+1,b,'#f0e0c0');px(x,a+3,b+1,'#f0e0c0');P(x,a+(w>>1),b+3,1,2,'#e8d8b8')}},
 hoamua:x=>{ball(x,8,10,6,4,['#2e6a2a','#4a8a3a','#5a9a4a']);for(const[a,b]of[[4,8],[10,7],[8,11],[12,11]]){P(x,a-1,b,3,1,'#c84ab8');P(x,a,b-1,1,3,'#c84ab8');px(x,a,b,'#ffe060')}},
 linhchi:x=>{P(x,4,11,9,4,'#5a3a20');P(x,4,11,9,1,'#7a5a30');P(x,3,6,10,3,'#8a2a1a');P(x,4,5,8,1,'#a83a22');P(x,5,6,5,1,'#e07a40');P(x,4,9,8,1,'#f0d890');P(x,7,9,2,2,'#c8a060')},
 lanhai:x=>{P(x,3,12,4,2,'#2e6a2a');P(x,9,12,4,2,'#2e6a2a');P(x,5,11,6,2,'#3e8a3a');P(x,8,4,1,8,'#4a7a3a');P(x,5,3,2,2,'#8a3a8a');P(x,10,3,2,2,'#8a3a8a');P(x,7,2,3,2,'#c8a8d8');P(x,7,5,3,3,'#e8c030');px(x,8,6,'#a87a10')},
 thatdiep:x=>{P(x,8,5,1,10,'#3a6a2a');for(let i=0;i<7;i++){const a=i/7*6.283,X=8+Math.round(Math.cos(a)*5),Y=9+Math.round(Math.sin(a)*2);P(x,Math.min(8,X),Y,Math.abs(X-8)+1,1,'#3a8a3a');px(x,X,Y,'#5aaa4a')}
  for(const[a,b]of[[8,1],[6,2],[10,2],[7,3],[9,3]])px(x,a,b,'#d8d060');P(x,8,3,1,2,'#a8a030')},
 samnl:x=>{P(x,8,6,1,8,'#4a7a3a');for(const s of[-1,1]){P(x,8+s*1,5,s>0?4:-4,1,'#4a9a3a');P(x,s>0?9:4,4,4,1,'#5aaa4a');P(x,s>0?9:4,8,4,1,'#4a9a3a')}P(x,6,1,5,3,'#c82a2a');px(x,7,1,'#ff6a5a');px(x,9,2,'#ff6a5a');P(x,6,14,5,2,'#d8c8a0')},
 tramhuong:x=>{P(x,2,9,12,5,'#4a3020');P(x,2,9,12,1,'#6a4a30');for(const[a,b,w]of[[3,10,4],[8,11,5],[4,12,3]])P(x,a,b,w,1,'#1a0e08');P(x,13,9,1,5,'#8a6a4a');P(x,2,9,1,5,'#8a6a4a');px(x,6,7,'#d8c8e8');px(x,9,6,'#d8c8e8')}};
{const f=objSprite;objSprite=function(k,v=0){if(!CR_SPR[k])return f(k,v);const id=k+'|'+v;if(OBJC[id])return OBJC[id];const[c,x]=mkCv(16,16);CR_SPR[k](x);return OBJC[id]={c:outline(c),ox:-1,oy:-1}}}
// ---------- hình món trong túi ----------
{const f=drawIcon;drawIcon=function(x,k,X,Y,Sz){const D={
  lalot:p=>{p(4,3,8,9,'#2e7a32');p(3,5,10,5,'#2e7a32');p(5,4,3,3,'#4a9a3a');p(7,5,1,8,'#1e5a22');p(7,12,1,3,'#6a8a3a')},
  sim:p=>{for(const[a,b]of[[3,7],[8,5],[9,10]]){p(a,b,5,5,'#5a2a6a');p(a+1,b+1,2,2,'#9a5ac8');p(a+1,b-1,3,1,'#2a1a3a')}},
  gunggio:p=>{p(2,8,12,4,'#d8b060');p(4,6,3,3,'#d8b060');p(9,6,3,3,'#d8b060');p(3,9,10,1,'#f0d890');p(5,12,2,2,'#b89040');p(11,12,2,1,'#b89040')},
  rausang:p=>{p(7,9,2,6,'#5a8a3a');for(const[a,b]of[[3,4],[8,2],[10,6],[4,8]])p(a,b,4,3,'#4aa83a');p(9,3,2,1,'#7ad04a');p(4,5,2,1,'#7ad04a')},
  namhuong:p=>{p(2,4,12,5,'#7a4a22');p(4,3,8,1,'#7a4a22');p(4,5,1,1,'#f0e0c0');p(8,4,1,1,'#f0e0c0');p(11,6,1,1,'#f0e0c0');p(6,9,4,6,'#e8d8b8')},
  hoamua:p=>{p(7,7,2,8,'#3a7a3a');p(5,2,6,6,'#c84ab8');p(3,4,10,2,'#c84ab8');p(6,3,4,4,'#e070d0');p(7,4,2,2,'#ffe060')},
  linhchi:p=>{p(2,4,12,6,'#8a2a1a');p(3,3,10,1,'#a83a22');p(4,5,6,1,'#e07a40');p(3,9,10,1,'#f0d890');p(7,10,2,5,'#c8a060')},
  lanhai:p=>{p(7,8,1,7,'#4a7a3a');p(3,3,3,3,'#8a3a8a');p(10,3,3,3,'#8a3a8a');p(6,1,4,3,'#c8a8d8');p(5,5,6,5,'#e8c030');p(6,6,3,2,'#f8e070');p(3,13,10,2,'#2e6a2a')},
  thatdiep:p=>{p(7,6,2,9,'#3a6a2a');p(1,8,14,2,'#3a8a3a');p(3,7,3,1,'#5aaa4a');p(10,10,3,1,'#5aaa4a');for(const[a,b]of[[7,1],[5,2],[9,2],[6,3],[9,4]])p(a,b,1,2,'#d8d060')},
  samnl:p=>{p(6,3,4,6,'#e8d8b0');p(5,8,2,6,'#e8d8b0');p(9,8,2,6,'#d8c8a0');p(4,7,2,3,'#d8c8a0');p(10,6,3,2,'#d8c8a0');p(7,4,2,1,'#fff4dc');p(6,1,4,2,'#4a9a3a');p(7,0,2,1,'#c82a2a')},
  tramhuong:p=>{p(1,5,14,7,'#4a3020');p(1,5,14,1,'#6a4a30');p(2,7,6,1,'#1a0e08');p(7,9,7,1,'#1a0e08');p(3,10,4,1,'#1a0e08');p(14,5,1,7,'#8a6a4a');p(5,2,1,2,'#d8c8e8');p(9,1,1,3,'#d8c8e8')}};
 if(D[k]){x.save();x.translate(X,Y);x.scale(Sz/16,Sz/16);D[k]((a,b,w,h,c)=>P(x,a,b,w,h,c));x.restore();return}return f(x,k,X,Y,Sz)}}
