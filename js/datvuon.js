'use strict';
// ================= MUA THÊM ĐẤT VƯỜN (mở rộng vườn về phía nam) =================
// Vườn ban đầu giữ nguyên. Phía nam vườn là rừng; mua đất thì rừng được phát quang thành đất trồng.
// 5 đợt, mỗi đợt thêm 8 hàng đất (36×8 ô) phía nam vườn. Đất đã mua trồng cây và xây công trình được.
// Mua ở biển "Bán đất" sát mép nam vườn (chạm biển hoặc bấm hành động trước biển). Cổng Miền Hoang tự dời xuống mép nam mới.
const DAT=[{n:'Đất mới phía nam',gia:5000},{n:'Đất xa phía nam',gia:15000},{n:'Đất ven rừng',gia:35000},{n:'Đất đồi thông',gia:70000},{n:'Đất cuối thung',gia:120000}];
const DAT_ROWS=8,DAT_N=DAT.length,DAT_Y0=28;
const datLv=()=>(S&&S.datM)||0;
const datBien=()=>{const l=datLv();return l>=DAT_N?null:[12,DAT_Y0-1+l*DAT_ROWS]};
// vườn dài thêm 16 hàng: chưa mua thì vẫn là rừng
{const f=genFarm;genFarm=function(){const m=f();const W=m.w,H0=m.h,H=H0+DAT_ROWS*DAT_N,t=new Array(W*H).fill('T');for(let i=0;i<W*H0;i++)t[i]=m.t[i];
 m.t=t;m.h=H;m.get=(x,y)=>x<0||y<0||x>=W||y>=H?'T':m.t[y*W+x];m.set=(x,y,c)=>{if(x>=0&&y>=0&&x<W&&y<H)m.t[y*W+x]=c};
 const f0=m.farmable;m.farmable=(x,y)=>f0(x,y)||(x>=2&&x<38&&y>=DAT_Y0&&y<DAT_Y0+datLv()*DAT_ROWS&&m.get(x,y)!=='T');return m}}
function datApply(){const F=G.maps&&G.maps.farm;if(!F||!S)return;const l=datLv();
 for(let s=0;s<l;s++){const y0=DAT_Y0+s*DAT_ROWS;rect(F,2,y0,37,y0+DAT_ROWS-1,'G');
  for(const[x,y]of[[5,y0+3],[33,y0+5]])F.set(x,y,'A');
  for(let y=y0;y<y0+DAT_ROWS;y+=3){const k1=key(2,y+1),k2=key(37,y);if(!F.obj[k1]&&!F.soil[k1])F.deco[k1]={k:'bush',v:y};if(!F.obj[k2]&&!F.soil[k2])F.deco[k2]={k:'hoa',v:y}}}
 // đường ra cổng Miền Hoang chạy xuyên đất mới tới mép nam mới
 const gy=DAT_Y0+l*DAT_ROWS;for(let y=26;y<gy+2;y++)for(const x of[18,19]){F.set(x,y,'D');const k=key(x,y);if(F.obj[k]&&!F.soil[k]&&F.obj[k].k!=='crop')delete F.obj[k];delete F.deco[k]}
 F.spots=F.spots.filter(s=>s.k!=='bandat');const b=datBien();if(b)F.spots.push({x:b[0],y:b[1],k:'bandat'})}
function datClear(s){const F=G.maps.farm,y0=DAT_Y0+s*DAT_ROWS,r=rng(777+s*31);
 for(let y=y0;y<y0+DAT_ROWS;y++)for(let x=2;x<38;x++){const k=key(x,y);if(F.obj[k]||F.get(x,y)!=='G')continue;const v=r();const o=v<.12?'weed':v<.16?'stone':v<.19?'branch':v<.2?'stump':null;if(o)F.obj[k]={k:o,hp:o==='stump'?3:1}}}
{const f=rebuildFarm;rebuildFarm=function(...a){const r=f.apply(this,a);try{datApply()}catch(e){}return r}}
['newGame','loadGame'].forEach(fn=>{const f=window[fn];window[fn]=function(...a){const r=f.apply(this,a);try{if(S&&r!==false)datApply()}catch(e){}return r}});
// ---- biển bán đất
{const f=useSpot;useSpot=function(sp){if(sp&&sp.k==='bandat'){ui.open('datvuon');return}return f.apply(this,arguments)}}
{const f=act;act=function(){try{if(mode==='play'&&S&&S.map==='farm'&&!G.pause&&!G.fish&&!G.place){const b=datBien(),[tx,ty]=frontTile();if(b&&tx===b[0]&&ty===b[1]){ui.open('datvuon');return}}}catch(e){}return f()}}
PANELS.datvuon=()=>{const l=datLv();const rows=DAT.map((D,i)=>{const own=i<l,next=i===l;
 return`<div class="sr"><div><b>${D.n}</b><small>${36*DAT_ROWS} ô đất trồng, xây được${own?' · đã mua':next?'':' · mua đợt trước đã'}</small></div>${own?'<span class="dim">Của mình</span>':`<button class="sb" data-datb="${i}" ${next&&S.gold>=D.gia?'':'disabled'}>Mua ${fmt(D.gia)}đ</button>`}</div>`}).join('');
 return['Mua thêm đất',`<p class="dim">Phát quang rừng phía nam để vườn rộng thêm. Đất mới có sẵn cỏ đá cần dọn.</p>${rows}`]};
$('#pn').addEventListener('click',e=>{if(PN!=='datvuon')return;const b=e.target.closest('[data-datb]');if(!b||b.disabled)return;const i=+b.dataset.datb,D=DAT[i];if(i!==datLv()||S.gold<D.gia)return;
 ui.confirm('Mua '+D.n+' với giá '+fmt(D.gia)+'đ?',()=>{if(S.gold<D.gia||i!==datLv())return;S.gold-=D.gia;S.datM=i+1;datApply();datClear(i);sfx('lv');G.shake=.2;toast('Đã mua '+D.n+'! Rừng phía nam đã phát quang thành đất trồng.','lv');save();ui.close()})});
// ---- vẽ biển bán đất
{const f=extraDraw;extraDraw=function(D,m){f(D,m);if(m.id!=='farm'||!S)return;const b=datBien();if(!b)return;const L=DAT[datLv()];
 D.push([b[1]+.8,9,x=>{const X=b[0]*16,Y=b[1]*16;P(x,X+7,Y-2,2,16,'#5a3a1e');P(x,X-6,Y-14,28,13,'#3a1e0c');P(x,X-5,Y-13,26,11,'#e8c88a');
  x.fillStyle='#6a2a0a';x.font='bold 5px sans-serif';x.textAlign='center';x.fillText('BÁN ĐẤT',X+8,Y-8);x.fillText(fmt(L.gia)+'đ',X+8,Y-3)}])}}
