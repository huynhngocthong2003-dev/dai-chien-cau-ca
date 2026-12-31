'use strict';
// ================= NGHỀ: THỢ SĂN HOẶC PHÁP SƯ (chọn một; đổi nghề thì mất hết nghề cũ, xem nghesan.js) =================
// Thợ săn: theo Anh Khoa (nói chuyện với anh ở làng). Cung tên bắn xa, lên cấp thì mở cung tốt hơn, bắn đôi, tên xuyên.
// Pháp sư: tìm Nhà Phép của Bà Lam sâu trong rừng già phía tây cổng Miền Hoang (có lối mòn), chỉ gặp bà từ 19h tới 5h sáng. Chọn 1 trong 6 nguyên tố, học phép từ cơ bản tới cao cấp.
// Đã theo nghề nào thì người thầy bên kia không dạy nữa.
const NG_XP=[0,40,100,180,280,400,550,730,940,1200];
const ngLv=()=>{const x=(S.ng&&S.ng.xp)||0;let l=1;while(l<10&&x>=NG_XP[l])l++;return l};
const ngS=()=>{S.ng=S.ng||{xp:0,el:null,mp:40};if(S.nghe==='phap'&&S.ng.thi===undefined){S.ng.thi=1;if(!countItem('dua_phep'))addItem('dua_phep',1)}return S.ng};
function ngXp(n){const N=ngS(),l0=ngLv();N.xp+=n;const l1=ngLv();if(l1>l0){toast((S.nghe==='san'?'Thợ săn':'Pháp sư')+' lên cấp '+l1+'!','lv');sfx('lv');const u=NG_UNLOCK[S.nghe].find(q=>q[0]===l1);if(u)setTimeout(()=>toast('Mở: '+u[1],'lv'),900)}}
const NG_UNLOCK={san:[[2,'Bắn xa hơn'],[3,'Cung sừng (mua ở Anh Khoa)'],[4,'Bắn đôi: hay bắn ra 2 mũi'],[6,'Cung thép'],[7,'Tên xuyên qua nhiều con'],[9,'Cung trăng'],[10,'Phát bắn chí mạng mạnh gấp ba']],
 phap:[[3,'Phép bậc 2 (học ở Bà Lam)'],[6,'Phép bậc 3'],[9,'Phép bậc 4']]};

// ---- vật phẩm
const BOWS={cung_go:{n:'Cung gỗ',dmg:14,cd:.6,lv:1,gold:0,need:{}},cung_sung:{n:'Cung sừng',dmg:24,cd:.52,lv:3,gold:400,need:{go:10,nanhheo:2,thachanh:1}},
 cung_thep:{n:'Cung thép',dmg:36,cd:.46,lv:6,gold:900,need:{thoisat:4,dathu:3,ngoclam:1}},cung_trang:{n:'Cung trăng',dmg:54,cd:.4,lv:9,gold:2000,need:{thoibk:2,hongngoc:1}}};
for(const k in BOWS)ITEMS[k]={n:BOWS[k].n,t:'tool',price:0,d:'Cầm cung bấm nút hành động để bắn về phía trước. Mỗi phát tốn 1 mũi tên.'};
ITEMS.dua_phep={n:'Đũa phép cơ bản',t:'tool',price:0,d:'Quà của Bà Lam khi qua thí luyện. Phải mang theo đũa mới dùng được phép. Nâng cấp ở Bà Lam để phép mạnh hơn.'};
const wLv=id=>(S.wup&&S.wup[id])||0,wMul=id=>1+.15*wLv(id);
const THI={hoa:{than:5,gunggio:2},thuy:{hoasen:2,rauma:3},moc:{namhuong:2,lalot:3},kim:{thoisat:2,da:10},tho:{da:20,cumai:2},phong:{longvu:5,hoamua:2}};
ITEMS.muiten={n:'Mũi tên',t:'loot',price:2,d:'Đạn cho cung. Mua ở Anh Khoa.'};
const ELS={hoa:{n:'Hỏa',c:'#ff6a2a',c2:'#ffd23f'},thuy:{n:'Thủy',c:'#3aa0ff',c2:'#bfe8ff'},moc:{n:'Mộc',c:'#4ab83a',c2:'#b4f08a'},kim:{n:'Kim',c:'#8a92a8',c2:'#ffffff'},tho:{n:'Thổ',c:'#b8863a',c2:'#e8c88a'},phong:{n:'Phong',c:'#7ad8c8',c2:'#e0fff8'}};
const SPN={hoa:['Hỏa cầu','Lửa sưởi','Lửa bùng','Phượng hỏa'],thuy:['Thủy tiễn','Mưa phùn','Sóng dữ','Mưa lành'],moc:['Lá sắc','Thúc mầm','Dây gai','Đại thụ'],
 kim:['Phi đao','Phá đá','Kiếm trận','Vạn kiếm'],tho:['Đá bay','Xới đất','Động đất','Địa chấn'],phong:['Gió chém','Gió chân','Lốc xoáy','Bão tố']};
const SPD={hoa:['','Hong khô người, hết lạnh, +15 sức','',''],thuy:['','Tưới ướt đất trong vùng 5×5 trước mặt','','Tưới cả vườn nhà, hồi đầy máu'],moc:['','Cây trong vùng 3×3 lớn thêm 1 ngày','','Mọi cây ngoài vườn lớn thêm 1 ngày'],
 kim:['','Phá đá, cành khô trong vùng 3×3','',''],tho:['','Xới đất vùng 3×3','',''],phong:['','Chạy nhanh trong 40 giây','','']};
const SP_COST=[4,10,14,30],SP_LV=[1,3,6,9],SP_GOLD=[0,300,800,2000];
for(const e in ELS)for(let t=0;t<4;t++)ITEMS['phep_'+e+'_'+t]={n:SPN[e][t],t:'tool',price:0,d:'Phép '+ELS[e].n+' bậc '+(t+1)+'. Tốn '+SP_COST[t]+' phép lực. '+(SPD[e][t]||(t===0?'Bắn một luồng về phía trước.':t===3?'Đánh mạnh vùng rộng quanh mình.':'Đánh quanh mình.'))};
const spOf=id=>{const m=/^phep_([a-z]+)_(\d)$/.exec(id||'');return m?[m[1],+m[2]]:null};
const ngMpMax=()=>40+ngLv()*8;

// ---- nhà phép trong rừng già (Miền Hoang, cố định)
const MAGE={x:WO-62,y:WO-10};
const mgOpen=()=>{const h=hour();return h>=19||h<5};
const mgClear=(x,y)=>Math.hypot(x-MAGE.x,(y-MAGE.y)*1.2)<7;
const mgForest=(x,y)=>Math.hypot(x-MAGE.x,(y-MAGE.y)*1.15)+(vnoise(x/5,y/5,5151)-.5)*5<24;
// lối mòn từ cổng sang nhà phép (luôn đi được, kể cả qua suối)
const mgPath=(x,y)=>{if(x<MAGE.x||x>WO-3)return 0;const t=(x-MAGE.x)/(WO-3-MAGE.x),cy=Math.round(MAGE.y+3+(WO-MAGE.y-3)*t*t);return y===cy||y===cy+1};
{const f=wInfo;wInfo=function(x,y){const r=f(x,y);if(mgClear(x,y)){if(x>=MAGE.x&&x<=MAGE.x+1&&y>MAGE.y+1)return['D',1];return['G',1]}if(mgPath(x,y))return['D',r[1]===1||mgForest(x,y)?1:r[1]];if(mgForest(x,y))return[hash2(x,y,5152)<.3?'T':'G',1];return r}}
{const f=wObjs;wObjs=function(C){f(C);for(let j=0;j<16;j++)for(let i=0;i<16;i++){const x=C.cx*16+i,y=C.cy*16+j;if(mgClear(x,y)||mgPath(x,y))delete C.o[x+','+y]}}}
{const f=wDeco;wDeco=function(C){f(C);for(let j=0;j<16;j++)for(let i=0;i<16;i++){const x=C.cx*16+i,y=C.cy*16+j,k=x+','+y;if((mgClear(x,y)||mgPath(x,y))&&C.d[k]&&SOLID_OBJ[C.d[k].k])delete C.d[k]}}}
{const f=mkWild;mkWild=function(){const m=f();for(let y=MAGE.y-3;y<=MAGE.y-1;y++)for(let x=MAGE.x-2;x<=MAGE.x+2;x++)m.solidB.add(key(x,y));m.spots.push({x:MAGE.x,y:MAGE.y,k:'nhaphep'});return m}}
const BL={n:'Bà Lam',look:{skin:'#e8c8a8',hair:'#e8e4f0',shirt:'#6a3a9a',pants:'#3a2a5a',long:1}};
function drawMageHut(x){const X=(MAGE.x-2)*16,Y=(MAGE.y-3)*16,t=G.t;
 x.fillStyle='rgba(0,0,0,.25)';x.fillRect(X+2,Y+46,80,4);
 P(x,X+4,Y+14,72,34,'#5a4632');P(x,X+4,Y+14,72,3,'#7a5e42');for(let i=0;i<5;i++)P(x,X+4,Y+20+i*6,72,1,'#4a3826');
 // mái nhọn tím
 x.fillStyle='#4a2a6a';x.beginPath();x.moveTo(X-2,Y+16);x.lineTo(X+40,Y-22);x.lineTo(X+82,Y+16);x.fill();x.fillStyle='#6a3a9a';x.beginPath();x.moveTo(X+6,Y+12);x.lineTo(X+40,Y-16);x.lineTo(X+74,Y+12);x.fill();
 for(let i=0;i<6;i++){const a=(i*47)%60;px(x,X+14+a,Y+4-(i%3)*5,'#ffe88a')}
 // cửa, cửa sổ sáng
 P(x,X+32,Y+28,16,20,'#2a1a3a');P(x,X+34,Y+30,12,18,'#3a2a5a');px(x,X+44,Y+38,'#ffd23f');
 const g=mgOpen()?.6+Math.sin(t*2)*.25:.12;x.globalAlpha=g;P(x,X+10,Y+24,12,10,'#9ae8ff');P(x,X+58,Y+24,12,10,'#d8a0ff');x.globalAlpha=1;P(x,X+15,Y+24,2,10,'#3a2a1a');P(x,X+63,Y+24,2,10,'#3a2a1a');
 // pha lê trên nóc
 const b=Math.sin(t*1.6)*2;x.fillStyle='#b48aff';x.beginPath();x.moveTo(X+40,Y-34+b);x.lineTo(X+45,Y-26+b);x.lineTo(X+40,Y-18+b);x.lineTo(X+35,Y-26+b);x.fill();x.globalAlpha=.25;x.fillStyle='#d8c0ff';x.beginPath();x.arc(X+40,Y-26+b,10,0,7);x.fill();x.globalAlpha=1;
 // vạc thuốc
 P(x,X-16,Y+38,12,9,'#2a2a30');P(x,X-18,Y+37,16,2,'#4a4a52');x.globalAlpha=.7;P(x,X-14,Y+35-((t*8|0)%4),8,3,'#7aff9a');x.globalAlpha=1}
{const f=extraDraw;extraDraw=function(D,m){f(D,m);try{if(m.wild&&Math.abs(S.px-MAGE.x)<30&&Math.abs(S.py-MAGE.y)<24){D.push([MAGE.y-.5,9,drawMageHut]);if(mgOpen())D.push([MAGE.y+.8,9,x=>drawPerson(x,(MAGE.x+3.2)*16,(MAGE.y+.8)*16,BL.look,0,0,0)])}
 for(const p of NGP)if(p.m===m.id)D.push([p.y+.1,9,x=>ngDrawP(x,p)])}catch(e){}}}
{const f=update;update=function(dt){f(dt);if(mode!=='play'||!S||S.map!=='hoang')return;if(!S.mgSeen&&Math.hypot(S.px-MAGE.x,S.py-MAGE.y)<8){S.mgSeen=1;toast('Khám phá: Nhà Phép của Bà Lam','lv');sfx('lv')}}}
{const f=PANELS.wtravel;PANELS.wtravel=()=>{const r=f();if(S.mgSeen)r[1]=r[1].replace('<button class="sb alt" data-wt="gate">','<button class="sb alt" data-wt="mg">Nhà Phép</button><button class="sb alt" data-wt="gate">');return r}}
$('#pn').addEventListener('click',e=>{const t=e.target.closest('[data-wt="mg"]');if(!t)return;wGo(MAGE.x+.5,MAGE.y+3.5,1);sfx('down')},true);
function mgNear(){return S.map==='hoang'&&Math.hypot(S.px-MAGE.x-3.2,S.py-MAGE.y-.8)<1.4}

// ---- gặp thầy
{const f=useSpot;useSpot=function(sp){if(sp&&sp.k==='nhaphep'){if(!mgOpen()){toast('Cửa đóng im lìm. Nghe nói bà phù thủy chỉ tiếp khách khi trời tối.');return}G.ngAt='phap';ui.open('nghe');return}return f.apply(this,arguments)}}
{const f=act;act=function(){if(G.fish||G.pause||G.place||mode!=='play')return f();if(mgNear()&&mgOpen()){G.ngAt='phap';ui.open('nghe');return}
 const it=selItem(),[fx,fy]=frontTile(),m=curMap();if(it&&(BOWS[it.id]||spOf(it.id)||it.id==='dua_phep')&&(npcNear(fx+.5,fy+.6)||m.spots.some(s=>s.x===fx&&s.y===fy)))return f();
 if(it&&BOWS[it.id])return ngShoot(it.id);const sp=it&&spOf(it.id);if(sp)return ngCast(sp[0],sp[1]);
 if(it&&it.id==='dua_phep')return ngWand();return f()}}
// cầm đũa bấm đánh: bắn phép tấn công bậc 1 của hệ mình
function ngWand(){const N=ngS();if(S.nghe!=='phap'||!N.el){toast('Đũa phép chỉ dùng được khi theo nghề Pháp sư.');sfx('no');return}
 const id='phep_'+N.el+'_0';if(!N.thi||!(countItem(id)||(S.ngSp||[]).includes(id))){toast('Qua thí luyện ở Bà Lam để học phép đầu tiên.');sfx('no');return}return ngCast(N.el,0)}
{const f=talkNpc;talkNpc=function(n){const it=selItem(),R=n&&S.rel[n.k],I=it&&ITEMS[it.id],gift=I&&!['tool','place','special','chick'].includes(I.t)&&R&&R.gift!==S.days,met=R&&R.met;const r=f.apply(this,arguments);
 if(n&&n.k==='anhkhoa'&&met&&!gift&&(S.nghe==='san'||!S.nghe&&S.ngOffer!==S.days)){if(!S.nghe)S.ngOffer=S.days;
  const go=()=>{if(G.dlgNext||!$('#dlg').hidden){setTimeout(go,150);return}G.ngAt='san';ui.open('nghe')};setTimeout(go,200)}return r}}

// ---- bảng nghề
const ngBar=()=>{const l=ngLv(),x=ngS().xp,a=NG_XP[l-1],b=NG_XP[l]||x;return`<div class="ngb"><i style="width:${l>=10?100:Math.round((x-a)/(b-a)*100)}%"></i></div>`};
PANELS.nghe=()=>{const at=G.ngAt,N=ngS(),l=ngLv();
 if(S.nghe&&S.nghe!==at)return[at==='san'?'Anh Khoa':'Bà Lam',`<p>${at==='san'?'Em theo nghề phép rồi, anh không dạy săn được nữa. Đi đường mình chọn cho tới nơi nha.':'Con đã cầm cung theo nghề săn. Phép thuật không chung đường với cung tên được đâu.'}</p>`];
 if(!S.nghe&&at==='san')return['Học nghề Thợ săn',`<p>Anh Khoa: Muốn theo anh đi săn không? Anh cho cây cung gỗ và 20 mũi tên. Học phí 1.500đ.</p><p class="dim">Chỉ theo được một nghề: sau này đổi sang học phép thì mất hết cung tên và kỹ năng săn. Nghe đồn sâu trong rừng già phía tây cổng Miền Hoang có bà phù thủy dạy phép, mà chỉ gặp được bà lúc trời tối.</p><div class="row c"><button class="sb" data-ngpick="san" ${S.gold<1500?'disabled':''}>Theo nghề săn 1.500đ</button></div>`];
 if(!S.nghe&&at==='phap')return['Nhà Phép',`<p>Bà Lam: Chọn một nguyên tố làm gốc. Chọn rồi thì theo nó cả đời. Học phí 2.000đ.</p><div class="ngel">${Object.keys(ELS).map(e=>`<button class="sb alt" data-ngel="${e}" style="border-color:${ELS[e].c}" ${S.gold<2000?'disabled':''}><b style="color:${ELS[e].c}">${ELS[e].n}</b><small>${SPN[e][0]}, ${SPN[e][1].toLowerCase()}</small></button>`).join('')}</div>`,1];
 const head=`<div class="ngh"><b>${S.nghe==='san'?'Thợ săn':'Pháp sư '+ELS[N.el].n} · cấp ${l}</b>${ngBar()}${S.nghe==='phap'?`<small>Phép lực ${Math.floor(N.mp)}/${ngMpMax()}</small>`:''}</div>`;
 if(S.nghe==='san'){const rows=Object.keys(BOWS).filter(k=>k!=='cung_go').map(k=>{const B=BOWS[k],has=countItem(k)>0,ok=!has&&l>=B.lv&&S.gold>=B.gold&&Object.entries(B.need).every(([i,n])=>countItem(i)>=n);
   return`<div class="sr">${img(k)}<div><b>${B.n}</b><small>Sát thương ${B.dmg} · cấp ${B.lv} · ${fmt(B.gold)}đ + ${Object.entries(B.need).map(([i,n])=>`<span class="wn ${countItem(i)>=n?'g':'r'}">${img(i,'xs')}${Math.min(n,countItem(i))}/${n} ${esc(ITEMS[i].n)}</span>`).join(' · ')}</small></div><button class="sb" data-ngbow="${k}" ${ok?'':'disabled'}>${has?'Đã có':'Rèn'}</button></div>`}).join('');
  const nx=NG_UNLOCK.san.find(q=>q[0]>l);
  return['Anh Khoa · nghề săn',head+`<div class="sr">${img('muiten')}<div><b>Mũi tên ×10</b><small>Đang có ${countItem('muiten')}</small></div><button class="sb" data-ngarr ${S.gold<30?'disabled':''}>30đ</button></div>${rows}${nx?`<p class="dim">Cấp ${nx[0]}: ${nx[1]}</p>`:''}`,1]}
 if(!N.thi){const T=THI[N.el]||{},ok=Object.entries(T).every(([i,n])=>countItem(i)>=n);
  return['Bà Lam · thí luyện',`<p>Muốn cầm đũa phép ${ELS[N.el].n} thì phải chứng tỏ con hiểu nó. Mang về cho ta:</p>${Object.entries(T).map(([i,n])=>`<div class="sr">${img(i)}<div><b>${esc(ITEMS[i].n)}</b><small>${Math.min(n,countItem(i))}/${n}</small></div></div>`).join('')}<div class="row c"><button class="sb" data-ngthi ${ok?'':'disabled'}>Nộp, nhận đũa phép</button></div>`]}
 const wl=wLv('dua_phep'),wup=typeof WUPC!=='undefined'&&WUPC[wl],wrow=countItem('dua_phep')?`<div class="sr">${img('dua_phep')}<div><b>${esc(ITEMS.dua_phep.n)}</b><small>${wup?'Lên +'+(wl+1)+': '+wupNeed(wl):'Đã nâng tối đa'}</small></div><button class="sb" data-wup="dua_phep" ${wup&&wupCan(wl)?'':'disabled'}>${wup?'Nâng':'Tối đa'}</button></div>`:`<div class="sr"><div><b>Mất đũa phép?</b><small>Bà Lam làm lại 300đ</small></div><button class="sb" data-ngdua ${S.gold<300?'disabled':''}>Làm lại</button></div>`;
 const rows=wrow+[0,1,2,3].map(t=>{const id='phep_'+N.el+'_'+t,has=countItem(id)>0||(S.ngSp||[]).includes(id),ok=!has&&l>=SP_LV[t]&&S.gold>=SP_GOLD[t];
  return`<div class="sr">${img(id)}<div><b>${SPN[N.el][t]}</b><small>Bậc ${t+1} · cấp ${SP_LV[t]} · ${SP_COST[t]} phép lực${SPD[N.el][t]?' · '+SPD[N.el][t]:''}</small></div><button class="sb" data-ngsp="${t}" ${ok?'':'disabled'}>${has?(countItem(id)?'Đã học':'Lấy lại'):SP_GOLD[t]?fmt(SP_GOLD[t])+'đ':'Học'}</button></div>`}).join('');
 return['Bà Lam · phép '+ELS[N.el].n,head+rows,1]};
$('#pn').addEventListener('click',e=>{if(PN!=='nghe')return;const t=e.target.closest('button');if(!t||t.disabled)return;const d=t.dataset,N=ngS();
 if(d.ngpick==='san'){ui.confirm('Theo nghề thợ săn? Sau này muốn học phép thì phải bỏ hết nghề săn.',()=>{if(S.gold<1500)return;S.gold-=1500;S.nghe='san';N.xp=0;addItem('cung_go',1);addItem('muiten',20);sfx('lv');toast('Đã theo nghề thợ săn! Cầm cung bấm nút hành động để bắn.','lv');save();ui.open('nghe')});return}
 if(d.ngel){const el=d.ngel;ui.confirm('Chọn nguyên tố '+ELS[el].n+'? Chọn rồi theo nó luôn. Muốn đổi nghề thì mất hết phép đã học.',()=>{if(S.gold<2000)return;S.gold-=2000;S.nghe='phap';N.xp=0;N.el=el;N.mp=ngMpMax();N.thi=0;S.ngSp=[];sfx('lv');toast('Bà Lam giao thí luyện. Mang đủ đồ về đây lúc trời tối.','lv');save();ui.open('nghe')});return}
 if('ngarr' in d){if(S.gold<30)return;if(!addItem('muiten',10)){toast('Túi đầy rồi.');return}S.gold-=30;sfx('coin');ui.draw();return}
 if(d.ngbow){const B=BOWS[d.ngbow];if(ngLv()<B.lv||S.gold<B.gold||!Object.entries(B.need).every(([i,n])=>countItem(i)>=n))return;if(!addItem(d.ngbow,1)){toast('Túi đầy rồi.');return}
  S.gold-=B.gold;for(const[i,n]of Object.entries(B.need))takeItem(i,n);sfx('coin');toast('Anh Khoa rèn xong '+B.n+'!','lv');save();ui.draw();return}
 if('ngthi' in d){const T=THI[N.el];if(N.thi||!Object.entries(T).every(([i,n])=>countItem(i)>=n))return;for(const[i,n]of Object.entries(T))takeItem(i,n);N.thi=1;addItem('dua_phep',1);addItem('phep_'+N.el+'_0',1);S.ngSp=['phep_'+N.el+'_0'];sfx('lv');toast('Qua thí luyện! Nhận Đũa phép cơ bản và phép '+SPN[N.el][0]+'.','lv');save();ui.draw();return}
 if('ngdua' in d){if(S.gold<300||countItem('dua_phep'))return;if(!addItem('dua_phep',1))return;S.gold-=300;sfx('coin');save();ui.draw();return}
 if(d.ngsp!=null){if(!N.thi)return;const tr=+d.ngsp,id='phep_'+N.el+'_'+tr;S.ngSp=S.ngSp||[];const had=S.ngSp.includes(id);if(countItem(id))return;if(!had&&(ngLv()<SP_LV[tr]||S.gold<SP_GOLD[tr]))return;
  if(!addItem(id,1)){toast('Túi đầy rồi.');return}if(!had){S.gold-=SP_GOLD[tr];S.ngSp.push(id);toast('Học được phép '+SPN[N.el][tr]+'!','lv');sfx('lv')}save();ui.draw()}});

// ---- đạn: mũi tên, luồng phép
const NGP=[];
function ngTargets(){return S.map==='hoang'?(G.bst||[]):S.map==='hang'?(G.mon||[]):[]}
function ngHit(q,dmg){const before=q.hp;if(S.map==='hoang')bstHit(q,dmg);else if(S.map==='hang')hitMon(q,dmg);ngXp(2);if(before>0&&q.hp<=0)ngXp(4+Math.round((q.mx||q.hp0||20)/12))}
function ngHitArea(x,y,r,dmg){let n=0;G.ngMag=1;for(const q of ngTargets())if(q.hp>0&&Math.hypot(q.x-x,q.y-.3-y)<r){ngHit(q,dmg);n++}return n}
function ngShoot(id){if(G.atk>0)return;const B=BOWS[id];if(countItem('muiten')<1){toast('Hết mũi tên. Mua ở Anh Khoa.');sfx('no');return}
 takeItem('muiten',1);G.atk=B.cd;G.swing=.22;sfx('cast');const l=ngLv(),[dx,dy]=DIRV[S.dir],dmg=Math.round(B.dmg*(1+l*.05));
 const mk=(ox,oy)=>NGP.push({m:S.map,k:'ten',x:S.px+dx*.4+ox,y:S.py-.45+dy*.4+oy,vx:dx*14,vy:dy*14,left:l>=2?8:6.5,dmg,pierce:l>=7?3:1,hit:new Set(),crit:l>=10});
 mk(0,0);if(l>=4&&Math.random()<.35)mk(dy*.35,dx*.35)}
function ngCast(el,tr){if(G.atk>0)return;const N=ngS(),cost=SP_COST[tr];if(!countItem('dua_phep')){toast('Phải mang theo đũa phép mới dùng phép được.');sfx('no');return}const wm=wMul('dua_phep');if(N.mp<cost){toast('Hết phép lực. Nghỉ ngơi hoặc ngủ để hồi.');sfx('no');return}
 const m=curMap(),l=ngLv(),[dx,dy]=DIRV[S.dir],[tx,ty]=frontTile(),E=ELS[el];G.atk=.45;G.swing=.25;
 const burst=(x,y,r,n)=>{for(let i=0;i<n;i++){const a=Math.random()*6.283,d=Math.random()*r;G.fx.push({k:'spark',x:x+Math.cos(a)*d,y:y+Math.sin(a)*d*.7,vx:(Math.random()-.5)*3,vy:-Math.random()*3,t:0,d:.6,c:i%2?E.c:E.c2})}};
 let used=1;
 if(tr===0){const x0=S.px+dx*.4,y0=S.py-.5+dy*.4;NGP.push({m:S.map,k:'phep',el,x:x0,y:y0,vx:dx*10,vy:dy*10,left:7,dmg:Math.round((12+l*2)*wm),pierce:1,hit:new Set(),tr:[]});G.fx.push({k:'ngring',x:x0,y:y0,t:0,d:.3,c:E.c});burst(x0,y0,.3,10)}
 else if(tr===2||tr===3&&['hoa','tho'].includes(el)){const r=tr===2?2.6:4.2,dmg=Math.round((tr===2?30+l*3:70+l*4)*wm);burst(S.px,S.py-.4,r,tr===2?30:60);ngHitArea(S.px,S.py-.4,r,dmg);G.shake=tr===3?.3:.12}
 else if(tr===3&&['kim','phong'].includes(el)){for(let i=0;i<8;i++){const a=i/8*6.283;NGP.push({m:S.map,k:'phep',el,x:S.px,y:S.py-.5,vx:Math.cos(a)*10,vy:Math.sin(a)*10,left:7,dmg:Math.round((42+l*3)*wm),pierce:3,hit:new Set()})}if(el==='phong')G.ngFast=40}
 else if(tr===1){used=ngUtil(el,m,tx,ty,burst)}
 else if(tr===3&&el==='thuy'){const F=G.maps.farm;for(const k in F.soil)F.soil[k].wet=1;if(S.hmax)S.hp=S.hmax;burst(S.px,S.py-.4,4,60);toast('Mưa lành: cả vườn ướt đẫm, máu hồi đầy.','lv')}
 else if(tr===3&&el==='moc'){if(S.ngMoc===S.days){toast('Đại thụ mỗi ngày dùng một lần.');used=0}else{S.ngMoc=S.days;let n=0;const F=G.maps.farm;for(const k in F.obj){const o=F.obj[k];if(o.k==='crop'&&!o.c.ripe&&!o.bug){o.c.d++;n++;if(o.c.d>=CROPS[o.c.k].days){o.c.d=CROPS[o.c.k].days;o.c.ripe=1}}}burst(S.px,S.py-.4,4,60);toast('Đại thụ: '+n+' cây ngoài vườn lớn thêm 1 ngày.','lv')}}
 if(!used)return;N.mp-=cost;sfx(tr===0?'cast':'lv');if(tr===1||tr===3&&['thuy','moc'].includes(el))ngXp(3)}
function ngUtil(el,m,tx,ty,burst){const[dx,dy]=DIRV[S.dir];const area=(r,ox,oy)=>{const L=[];for(let y=-r;y<=r;y++)for(let x=-r;x<=r;x++)L.push([tx+ox+x,ty+oy+y]);return L};
 if(el==='hoa'){S.uot=0;S.lanh=0;S.energy=Math.min(S.emax,S.energy+15);burst(S.px,S.py-.4,1.2,20);toast('Lửa sưởi ấm người, khô ráo.');return 1}
 if(el==='phong'){G.ngFast=40;burst(S.px,S.py,1,16);toast('Gió nâng gót chân!');return 1}
 if(el==='thuy'){let n=0;for(const[x,y]of area(2,dx*2,dy*2)){const s=m.soil&&m.soil[key(x,y)];if(s&&!s.wet){s.wet=1;n++}G.fx.push({k:'drop',x:x+.5,y:y+.5,vx:0,vy:-1,t:0,d:.5})}if(!n){toast('Không có đất khô ở đây.');return 0}return 1}
 if(el==='moc'){let n=0;for(const[x,y]of area(1,dx,dy)){const o=m.obj[key(x,y)];if(o&&o.k==='crop'&&!o.c.ripe&&o.mocD!==S.days&&!o.bug){o.mocD=S.days;o.c.d++;if(o.c.d>=CROPS[o.c.k].days){o.c.d=CROPS[o.c.k].days;o.c.ripe=1}n++;burst(x+.5,y+.5,.5,6)}}if(!n){toast('Không có cây nào để thúc (mỗi cây mỗi ngày một lần).');return 0}return 1}
 if(el==='kim'){let n=0;for(const[x,y]of area(1,dx,dy)){const k=key(x,y),o=m.obj[k];if(o&&(o.k==='stone'||o.k==='branch'||o.k==='rock')&&!o.pl){delete m.obj[k];addItem(o.k==='branch'?'go':'da',2);n++;burst(x+.5,y+.5,.5,6);if(m.wild&&typeof chunkDirty==='function')chunkDirty(m,x,y)}}if(!n){toast('Không có đá hay cành khô ở đây.');return 0}return 1}
 if(el==='tho'){if(m.id!=='farm'&&!m.wild&&m.id!=='kinh'){toast('Xới đất ở vườn hoặc Miền Hoang.');return 0}let n=0;for(const[x,y]of area(1,dx,dy)){const k=key(x,y);if(!m.obj[k]&&!m.deco[k]&&!m.soil[k]&&m.farmable(x,y)&&['G','Q'].includes(m.get(x,y))&&!m.solidB.has(k)){m.soil[k]={wet:0};n++;pop(x,y,'#9c6a3c')}}if(!n){toast('Không xới được chỗ này.');return 0}S.st.till+=n;return 1}
 return 0}
{const f=update;update=function(dt){f(dt);if(mode!=='play'||!S||G.pause)return;try{
 if(S.nghe==='phap'){const N=ngS();N.mp=Math.min(ngMpMax(),N.mp+dt*.5)}
 if(G.ngFast>0)G.ngFast-=dt;
 const m=curMap();for(let i=NGP.length-1;i>=0;i--){const p=NGP[i];if(p.m!==S.map){NGP.splice(i,1);continue}if(p.tr){p.tr.unshift([p.x,p.y]);if(p.tr.length>7)p.tr.pop();if(Math.random()<dt*30){const E=ELS[p.el];G.fx.push({k:'spark',x:p.x+(Math.random()-.5)*.25,y:p.y+(Math.random()-.5)*.25,vx:(Math.random()-.5)*1.5,vy:-Math.random()*1.5,t:0,d:.35,c:Math.random()<.5?E.c:E.c2})}}
  const st=Math.hypot(p.vx,p.vy)*dt;p.x+=p.vx*dt;p.y+=p.vy*dt;p.left-=st;
  const t=m.get(Math.floor(p.x),Math.floor(p.y+.4));if(p.left<=0||t==='T'||t==='A'||m.solidB.has(key(Math.floor(p.x),Math.floor(p.y+.4)))){if(p.k==='phep')ngPop(p);NGP.splice(i,1);continue}
  for(const q of ngTargets()){if(q.hp<=0||p.hit.has(q)||Math.hypot(q.x-p.x,q.y-.35-p.y)>.65)continue;p.hit.add(q);G.ngMag=p.k==='phep';if(p.k==='phep')ngPop(p,1);ngHit(q,p.crit&&Math.random()<.15?p.dmg*3:p.dmg);p.pierce--;if(p.pierce<=0){p.left=0;break}}}}catch(e){}}}
{const f=movePlayer;movePlayer=function(dt){return f(G.ngFast>0?dt*1.6:dt)}}
{const f=sleep;sleep=function(...a){const r=f.apply(this,a);try{if(S.nghe==='phap'){ngS().mp=ngMpMax()}G.ngFast=0;NGP.length=0}catch(e){}return r}}
function ngPop(p,big){const E=ELS[p.el],n=big?18:9;for(let i=0;i<n;i++){const a=Math.random()*6.283,v=1.5+Math.random()*(big?4:2.5);G.fx.push({k:'spark',x:p.x,y:p.y,vx:Math.cos(a)*v,vy:Math.sin(a)*v-.8,t:0,d:.45,c:i%2?E.c:E.c2})}G.fx.push({k:'ngring',x:p.x,y:p.y,t:0,d:big?.35:.25,c:E.c,big})}
function ngDrawP(x,p){if(p.k==='ten'){const a=Math.atan2(p.vy,p.vx);x.save();x.translate(p.x*16,p.y*16);x.rotate(a);P(x,-7,0,11,1,'#8a5a2c');P(x,3,-1,3,3,'#c8ccd8');P(x,-8,-1,2,3,'#f4f0e8');x.restore();return}
 const E=ELS[p.el],X=p.x*16,Y=p.y*16,pl=.85+.15*Math.sin(G.t*30);
 if(p.tr)p.tr.forEach(([a,b],i)=>{const k=1-i/p.tr.length;x.globalAlpha=.5*k;x.fillStyle=i%2?E.c2:E.c;x.beginPath();x.arc(a*16,b*16,1.5+4*k,0,7);x.fill()});
 x.globalAlpha=.3;x.fillStyle=E.c;x.beginPath();x.arc(X,Y,11*pl,0,7);x.fill();x.globalAlpha=.6;x.beginPath();x.arc(X,Y,7.5*pl,0,7);x.fill();
 x.globalAlpha=1;x.fillStyle=E.c2;x.beginPath();x.arc(X,Y,4.5,0,7);x.fill();x.fillStyle='#ffffff';x.beginPath();x.arc(X,Y,2,0,7);x.fill()}

// ---- chip phép lực
{const f=hudU;hudU=function(){const r=f.apply(this,arguments);try{const c=$('#clock');if(!c||S.nghe!=='phap')return r;let e=$('#hmp');if(!e){e=document.createElement('div');e.id='hmp';c.appendChild(e)}const t='Phép lực '+Math.floor(ngS().mp)+'/'+ngMpMax();if(e.textContent!==t)e.textContent=t}catch(e){}return r}}
{const st=document.createElement('style');st.textContent=`#hmp{font-size:11px;font-weight:700;color:#f4f0e0;text-align:right;line-height:1.2}
.ngb{height:6px;background:#163454;border:1px solid #6a4618;margin:3px 0}.ngb i{display:block;height:100%;background:#5aa83c}.ngh{margin-bottom:4px}.ngh small{display:block}
.ngel{display:grid;grid-template-columns:repeat(3,minmax(0,1fr));gap:6px}.ngel button{display:flex;flex-direction:column;align-items:flex-start;padding:4px 8px}.ngel small{font-size:11px;opacity:.8}`;document.head.appendChild(st)}

// ---- biểu tượng: cung, mũi tên, phép
{const f=drawIcon;drawIcon=function(x,k,X,Y,Sz){const sp=spOf(k);if(!BOWS[k]&&k!=='muiten'&&!sp)return f(x,k,X,Y,Sz);x.save();x.translate(X,Y);x.scale(Sz/16,Sz/16);
 if(BOWS[k]){const c={cung_go:['#8a5a2c','#b07a46'],cung_sung:['#d8c8a0','#f4ecd0'],cung_thep:['#6e747e','#a8aeb8'],cung_trang:['#a8c8ff','#e8f4ff']}[k];x.strokeStyle=c[0];x.lineWidth=2.2;x.beginPath();x.arc(4,8,7,-1.25,1.25);x.stroke();x.strokeStyle=c[1];x.lineWidth=.8;x.beginPath();x.arc(4,8,7,-1.25,1.25);x.stroke();
  x.strokeStyle='#f4f0e8';x.lineWidth=.6;x.beginPath();x.moveTo(6.2,1.3);x.lineTo(6.2,14.7);x.stroke();P(x,3,7,10,1,'#8a5a2c');P(x,12,6,2,3,'#c8ccd8')}
 else if(k==='muiten'){for(let i=0;i<3;i++){P(x,2+i*2,12-i*4,12,1,'#8a5a2c');P(x,13+i*2-2,11-i*4,2,3,'#c8ccd8');P(x,1+i*2,11-i*4,2,3,'#f4f0e8')}}
 else{const E=ELS[sp[0]],t=sp[1];P(x,2,1,12,14,'#3a2a4a');P(x,3,2,10,12,'#f4ecd8');P(x,3,2,1,12,'#c8b898');x.fillStyle=E.c;x.beginPath();x.arc(8,8,2+t*.8,0,7);x.fill();x.fillStyle=E.c2;x.fillRect(7,7,2,2);for(let i=0;i<=t;i++)P(x,4+i*2,12,1,1,E.c)}
 x.restore()}}
