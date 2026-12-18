'use strict';
// ================= MỞ RỘNG: XƯỞNG, NÂNG CẤP, KHỐI XÂY, VẬT PHẨM =================
// Bảng thiết kế có thêm mục "Xưởng": Lò gạch, Xưởng mộc, Cối xay, Nhà nấm, Nhà nuôi ong.
// Mỗi xưởng đều vào được bên trong; chạm máy trong xưởng (hoặc bấm cửa khi đứng trong) để làm hàng, chờ vài giờ rồi lấy.
// Nâng cấp: Ao vịt, Chuồng thỏ (10 con), Chòi nghỉ (hồi 80 sức), các xưởng cấp 2 (làm nhanh gấp đôi).
// Khối xây mới: vách tre, tường gạch nung, hàng rào đá, cổng gỗ, tủ gỗ, kệ sách, thảm cỏ, đèn lồng, chậu cây. Chia 3 nhóm cho gọn.

// ---------- vật phẩm mới ----------
Object.assign(ITEMS,{gach:{n:'Gạch nung',t:'res',price:6},vango:{n:'Ván gỗ',t:'res',price:5},
 botnep:{n:'Bột nếp',t:'res',price:150},botbap:{n:'Bột bắp',t:'res',price:95},banhday:{n:'Bánh dày',t:'food',price:260,e:90},
 namrom:{n:'Nấm rơm',t:'food',price:42,e:22},sapong:{n:'Sáp ong',t:'res',price:70}});

// ---------- xưởng ----------
const MX={
 logach:{n:'Lò gạch',spot:'gach',verb:'nung',R:[{out:['gach',6],need:{da:5,than:1},min:240}]},
 xuongmoc:{n:'Xưởng mộc',spot:'moc',verb:'xẻ',R:[{out:['vango',5],need:{go:6},min:120},{out:['ruonggo',1],need:{vango:4},min:90},{out:['ban',1],need:{vango:3},min:60}]},
 coixay:{n:'Cối xay',spot:'xay',verb:'xay',R:[{out:['botnep',2],need:{luanep:3},min:180},{out:['botbap',2],need:{bap:3},min:150},{out:['banhday',2],need:{botnep:2,matong:1},min:120}]},
 nhanam:{n:'Nhà nấm',spot:'nam',verb:'ủ',R:[{out:['namrom',6],need:{co:6,go:1},min:1440}]},
 nhaong:{n:'Nhà nuôi ong',spot:'ong',verb:'nuôi',R:[{out:['matong',2],need:{luonghoa:1},min:2880},{out:['sapong',3],need:{co:4},min:1440}]}};
Object.assign(ITEMS,{matong:{n:'Mật ong vườn',t:'food',price:120,e:50}});
Object.assign(BP,{
 logach:{cat:5,n:'Lò gạch',d:'Nung đá với than ra gạch nung',w:2,h:2,need:{da:60,go:20},gold:800,days:1,spot:'gach',max:2},
 xuongmoc:{cat:5,n:'Xưởng mộc',d:'Xẻ gỗ ra ván, đóng rương, bàn',w:4,h:2,need:{go:80,da:20},gold:1200,days:2,spot:'moc',max:1},
 coixay:{cat:5,n:'Cối xay',d:'Xay lúa nếp, bắp ra bột; làm bánh dày',w:3,h:3,need:{go:60,da:60},gold:1800,days:2,spot:'xay',max:1},
 nhanam:{cat:5,n:'Nhà nấm',d:'Ủ rơm ra nấm rơm (một ngày một mẻ)',w:3,h:2,need:{go:40,co:30},gold:700,days:1,spot:'nam',max:2},
 nhaong:{cat:5,n:'Nhà nuôi ong',d:'Đặt luống hoa cho ong: mật ong, sáp ong',w:2,h:2,need:{go:30,luonghoa:2},gold:900,days:1,spot:'ong',max:3}});
Object.assign(BLDDEF,{
 logach:{w:2,h:2,roof:1,wall:'#b8583a',wt:'brick',roofc:'#5a4a3a',door:0,win:[],chim:1,doorc:'#3a2418'},
 logach2:{w:2,h:2,roof:1,wall:'#c86a48',wt:'brick',roofc:'#8a3a2a',door:0,win:[],chim:1,doorc:'#3a2418',shut:'#5a3a20'},
 xuongmoc:{w:4,h:2,roof:2,wall:'#c8a070',wt:'plank',roofc:'#6a5040',door:1,win:[3],doorc:'#6e4628'},
 xuongmoc2:{w:4,h:2,roof:2,wall:'#d8b080',wt:'log',roofc:'#a8502a',door:1,win:[0,3],doorc:'#6e4628',shut:'#3f6a5a'},
 coixay:{w:3,h:3,roof:3,wall:'#e0d0b0',wt:'plank',roofc:'#c8a048',thatch:1,door:1,win:[2],doorc:'#7a5030'},
 coixay2:{w:3,h:3,roof:3,wall:'#e8dcc0',wt:'brick',roofc:'#8a3a2a',door:1,win:[0,2],doorc:'#7a5030',shut:'#3f6a8a'},
 nhanam:{w:3,h:2,roof:2,wall:'#8a7a60',wt:'log',roofc:'#5a6a4a',thatch:1,door:1,win:[],doorc:'#4a3a28'},
 nhanam2:{w:3,h:2,roof:2,wall:'#9a8a6a',wt:'plank',roofc:'#3a6a4a',door:1,win:[2],doorc:'#4a3a28'},
 nhaong:{w:2,h:2,roof:1,wall:'#f0d070',wt:'plank',roofc:'#a8702a',door:0,win:[],doorc:'#6e4628'},
 nhaong2:{w:2,h:2,roof:1,wall:'#f8e090',wt:'plank',roofc:'#c8502a',door:0,win:[],doorc:'#6e4628',shut:'#a8702a'},
 aovit2:{w:4,h:2,roof:2,wall:'#ece0c0',wt:'plank',roofc:'#c86a3a',door:1,win:[0,3],doorc:'#7a5030',shut:'#3f6a8a'},
 chuongtho2:{w:3,h:2,roof:2,wall:'#d8b088',wt:'plank',roofc:'#a83a2a',door:1,win:[2],doorc:'#6e4628',shut:'#c84a3a'},
 choi2:{w:3,h:2,roof:2,wall:'#c89a60',wt:'plank',roofc:'#a8502a',door:1,win:[2],doorc:'#8a5a32',shut:'#3f8a5a'}});
Object.assign(UPGB,{
 aovit:{to:'aovit2',n:'Ao vịt lớn',d:'Nuôi tới 10 con',need:{go:80,da:40},gold:1800,days:2},
 chuongtho:{to:'chuongtho2',n:'Chuồng thỏ lớn',d:'Nuôi tới 10 con',need:{go:70,co:30},gold:1500,days:2},
 choi:{to:'choi2',n:'Chòi nghỉ lớn',d:'Nghỉ hồi 80 sức (gấp đôi)',need:{go:40,vango:10},gold:600,days:1},
 logach:{to:'logach2',n:'Lò gạch cấp 2',d:'Nung nhanh gấp đôi',need:{da:60,gach:20},gold:1000,days:1},
 xuongmoc:{to:'xuongmoc2',n:'Xưởng mộc cấp 2',d:'Làm nhanh gấp đôi',need:{vango:30,da:30},gold:1500,days:2},
 coixay:{to:'coixay2',n:'Cối xay cấp 2',d:'Xay nhanh gấp đôi',need:{gach:30,go:40},gold:2200,days:2},
 nhanam:{to:'nhanam2',n:'Nhà nấm cấp 2',d:'Ủ nhanh gấp đôi',need:{vango:15,co:30},gold:900,days:1},
 nhaong:{to:'nhaong2',n:'Nhà nuôi ong cấp 2',d:'Ong làm nhanh gấp đôi',need:{vango:10,sapong:5},gold:1200,days:1}});
// sức chứa ao vịt, chuồng thỏ theo cấp
for(const k of['vit','tho'])Object.defineProperty(K2[k],'cap',{get(){const b=p2B(k);return b&&b.lv===2?10:6},configurable:true});
// chòi nghỉ lớn: hồi thêm 40
{const f=useSpot;useSpot=function(sp){if(sp.k==='nghi'){const b=S.bld.find(q=>q.id===sp.id),e0=S.energy,d0=S.rest;const r=f(sp);if(b&&b.lv===2&&S.rest===S.days&&d0!==S.days&&S.energy>e0){S.energy=Math.min(S.emax,S.energy+40);toast('Chòi lớn mát rượi... +80 sức')}return r}return f(sp)}}

// bên trong các xưởng
const MXSP={};for(const k in MX)MXSP[MX[k].spot]=k;
Object.assign(FROOM,{
 gach:{w:7,h:6,door:2,win:[],fl:'h9',o:[['lorenlua',1,2],['lorenlua',2,2],['baogao',5,2],['baogao',5,4]]},
 moc:{w:10,h:7,door:4,win:[2,7],fl:'h5',o:[['deban',2,2],['ban',4,2],['giadc',7,2],['giadc',8,2],['thungkho',1,5]]},
 xay:{w:9,h:7,door:3,win:[2,6],fl:'h5',o:[['coida',4,3],['baogao',1,2],['baogao',2,2],['rom',7,2],['rom',7,5]]},
 nam:{w:8,h:6,door:3,win:[],fl:'h9',o:[['kenam',1,2],['kenam',2,2],['kenam',5,2],['kenam',6,2],['rom',1,4]]},
 ong:{w:7,h:6,door:2,win:[5],fl:'h5',o:[['thungong',1,2],['thungong',2,2],['thungong',4,2],['thungong',5,2]]}});
Object.assign(FUSE,{gach:{lorenlua:1},moc:{deban:1,ban:1,giadc:1},xay:{coida:1},nam:{kenam:1},ong:{thungong:1}});
Object.assign(FRNAME,{gach:'Lò gạch',moc:'Xưởng mộc',xay:'Cối xay',nam:'Nhà nấm',ong:'Nhà nuôi ong'});
const MXSOL={coida:1,kenam:1,thungong:1};Object.assign(SOLID_OBJ,MXSOL);
setTimeout(()=>{if(typeof NEARK!=='undefined')for(const k of['coida','kenam','thungong','lorenlua','deban','ban','giadc'])NEARK.add(k);if(typeof DOORSP!=='undefined')for(const s in MXSP)DOORSP.add(s)},0);
{const f=useSpot;useSpot=function(sp){if(MXSP[sp.k]&&G.frUse){G.mxId=sp.id;return ui.open('mx')}return f(sp)}}

// ---------- bảng xưởng ----------
const mxB=()=>S.bld.find(q=>q.id===G.mxId);
const mxMin=(b,R)=>Math.round(R.min/(b.lv===2?2:1));
const hrs=m=>m>=1440?Math.round(m/1440*10)/10+' ngày':Math.round(m/60*10)/10+' giờ';
PANELS.mx=()=>{const b=mxB();if(!b||!MX[b.k])return['Xưởng','<p class="dim">Không thấy xưởng.</p>'];const X=MX[b.k],M=b.m;let top='';
 if(M){const left=M.done-absMin();top=left<=0?`<div class="row c">${img(M.id)}<b>${M.n} × ${esc(ITEMS[M.id].n)} đã xong</b><button class="sb" data-mxtake>Lấy</button></div>`
  :`<div class="row c">${img(M.id)}<b>Đang ${X.verb} ${M.n} × ${esc(ITEMS[M.id].n)}</b><span class="dim">còn khoảng ${hrs(left)}</span></div>`}
 const rows=X.R.map((R,i)=>{const can=!M&&Object.entries(R.need).every(([id,n])=>countItem(id)>=n);return`<div class="rc">${img(R.out[0])}<div><b>${esc(ITEMS[R.out[0]].n)} ×${R.out[1]}</b><div>${needHTML(R.need)}<span class="nd">${hrs(mxMin(b,R))}</span></div></div><button class="sb" data-mxgo="${i}" ${can?'':'disabled'}>${X.verb[0].toUpperCase()+X.verb.slice(1)}</button></div>`}).join('');
 return[X.n+(b.lv===2?' cấp 2':''),top+`<div class="cols">${rows}</div><p class="dim">Mỗi lần làm một mẻ. Xong thì quay lại lấy.</p>`,1]};
$('#pn').addEventListener('click',e=>{const t=e.target.closest('button');if(!t||PN!=='mx')return;const b=mxB();if(!b)return;const X=MX[b.k];
 if('mxtake' in t.dataset){const M=b.m;if(!M||M.done>absMin())return;if(!addItem(M.id,M.n))return;toast('Nhận '+M.n+' '+ITEMS[M.id].n.toLowerCase());sfx('coin');gainXp('farm',3);b.m=null;S.st.mx=(S.st.mx||0)+1;ui.draw();return}
 if(t.dataset.mxgo!=null){const R=X.R[+t.dataset.mxgo];if(!R||b.m||!Object.entries(R.need).every(([id,n])=>countItem(id)>=n))return;for(const[id,n]of Object.entries(R.need))takeItem(id,n);
  b.m={id:R.out[0],n:R.out[1],done:absMin()+mxMin(b,R)};sfx('plant');toast('Bắt đầu '+X.verb+'. Xong sau khoảng '+hrs(mxMin(b,R))+'.');ui.draw()}});
// hàng xong: bong bóng trên mái xưởng ở ngoài vườn
{const f=extraDraw;extraDraw=function(D,m){f(D,m);if(m.id!=='farm'||!S.bld)return;for(const b of S.bld){if(b.st!=='done'||b.mv||!MX[b.k]||!b.m||b.m.done>absMin())continue;const B=BP[b.k];
 D.push([b.y+B.h+.2,9,x=>bubble(x,(b.x+B.w/2)*16,b.y*16-6,b.m.id)])}}}
GOALS.push({k:'xuong',n:'Làm ra một mẻ hàng ở xưởng',t:s=>s.st&&s.st.mx>=1},{k:'xuong5',n:'Có đủ 3 loại xưởng',t:s=>new Set((s.bld||[]).filter(b=>b.st==='done'&&MX[b.k]).map(b=>b.k)).size>=3});

// ---------- Bảng thiết kế: mục "Xưởng" ----------
{const f=PANELS.build;PANELS.build=()=>{if(PNtab!==5){const r=f();r[1]=r[1].replace(/(<div class="tabs">[\s\S]*?)<\/div>/,'$1<button data-tab="5">Xưởng</button></div>');return r}
 const save={};for(const k in BP){save[k]=BP[k].cat;BP[k].cat=BP[k].cat===5?0:-1}PNtab=0;let r;try{r=f()}finally{for(const k in BP)BP[k].cat=save[k];PNtab=5}
 r[1]=r[1].replace(/<button class="on" data-tab="0">/,'<button class="" data-tab="0">').replace(/(<div class="tabs">[\s\S]*?)<\/div>/,'$1<button class="on" data-tab="5">Xưởng</button></div>');return r}}

// ---------- khối xây mới + chia nhóm ----------
BLK.push(
 {id:'vachtre',o:'vtre',n:'Vách tre ×5',out:5,need:{go:2,co:3},solid:1,g:0},
 {id:'tuonggachnung',o:'tgn',n:'Tường gạch nung ×5',out:5,need:{gach:6},solid:1,g:0},
 {id:'hangraoda',o:'hrd',n:'Hàng rào đá ×5',out:5,need:{da:6},solid:1,g:0},
 {id:'congo',o:'cong2',n:'Cổng gỗ',out:1,need:{vango:4},solid:0,g:0},
 {id:'tugo',o:'tugo',n:'Tủ gỗ',out:1,need:{vango:6},solid:1,g:1},
 {id:'kesach',o:'ksach',n:'Kệ sách',out:1,need:{vango:5,co:2},solid:1,g:1},
 {id:'thamco',o:'tham',n:'Thảm cói ×2',out:2,need:{co:8},solid:0,g:1},
 {id:'denlong',o:'dlong',n:'Đèn lồng',out:1,need:{go:2,sapong:1},solid:1,g:2},
 {id:'chaucay',o:'chau',n:'Chậu cây',out:1,need:{gach:2,co:2},solid:1,g:2});
for(const b of BLK){if(b.g!=null)continue;b.g=['ruonggo','giuong','ban','ghe'].includes(b.id)?1:['leu','cotmoc','cokhu'].includes(b.id)?2:0}
for(const b of BLK)if(b.o&&!BLKO[b.o])BLKO[b.o]=b;
Object.assign(ITEMS,{vachtre:{n:'Vách tre',t:'place',price:2},tuonggachnung:{n:'Tường gạch nung',t:'place',price:6},hangraoda:{n:'Hàng rào đá',t:'place',price:3},congo:{n:'Cổng gỗ',t:'place',price:12},
 tugo:{n:'Tủ gỗ',t:'place',price:30},kesach:{n:'Kệ sách',t:'place',price:28},thamco:{n:'Thảm cói',t:'place',price:10},denlong:{n:'Đèn lồng',t:'place',price:25},chaucay:{n:'Chậu cây',t:'place',price:15}});
Object.assign(PLACE_OBJ,{vachtre:'vtre',tuonggachnung:'tgn',hangraoda:'hrd',congo:'cong2',tugo:'tugo',kesach:'ksach',thamco:'tham',denlong:'dlong',chaucay:'chau'});
Object.assign(SOLID_OBJ,{vtre:1,tgn:1,hrd:1,tugo:1,ksach:1,dlong:1,chau:1});
if(typeof WALLK!=='undefined')Object.assign(WALLK,{vtre:1,tgn:1});
if(typeof HOME_OK!=='undefined')HOME_OK.push('tugo','kesach','thamco','denlong','chaucay');
G.bkg=G.bkg||0;
{const f=PANELS.build;PANELS.build=()=>{const r=f();if(PNtab!==4)return r;const grp=['Tường, cửa','Thang, nội thất','Trang trí'];
 const L=BLK.filter(b=>b.g===G.bkg).map(b=>{const can=S.gold>=(b.gold||0)&&Object.entries(b.need).every(([id,n])=>countItem(id)>=n);return`<div class="rc">${img(b.id)}<div><b>${esc(b.n)}</b><div>${needHTML(b.need)}${b.gold?`<span class="nd">${img('coin','sm')}${b.gold}</span>`:''}</div></div><button class="sb" data-bpk="${b.id}" ${can?'':'disabled'}>Làm</button></div>`}).join('');
 const sub=`<div class="row bkg">${grp.map((t,i)=>`<button class="sb${i===G.bkg?'':' alt'}" data-bkg="${i}">${t}</button>`).join('')}</div>`;
 r[1]=r[1].replace(/<div class="cols c3 bk">[\s\S]*?<\/div><p class="dim">/,sub+'<div class="cols c3 bk">'+L+'</div><p class="dim">');return r}}
$('#pn').addEventListener('click',e=>{const t=e.target.closest('[data-bkg]');if(!t)return;G.bkg=+t.dataset.bkg;ui.draw()});
{const css=document.createElement('style');css.textContent='#pn .bkg{gap:4px;margin:2px 0 4px}#pn .bkg .sb{padding:3px 10px}';document.head.appendChild(css)}

// ---------- hình vẽ ----------
{const f=objSprite;objSprite=function(k,v=0){const own={vtre:24,tgn:24,hrd:16,cong2:24,tugo:26,ksach:28,tham:16,dlong:24,chau:20,coida:22,kenam:26,thungong:20};if(!own[k])return f(k,v);
 const id='mr|'+k;if(OBJC[id])return OBJC[id];const H=own[k];const[c,x]=mkCv(16,H);const p=(a,b,w,h,cl)=>P(x,a,b,w,h,cl);
 if(k==='vtre'){p(0,0,16,24,'#c8b060');for(let i=0;i<16;i+=3){p(i,0,2,24,'#d8c070');p(i,0,1,24,'#e8d890')}for(const y of[5,13,20])p(0,y,16,1,'#8a7a40');p(0,23,16,1,'#5a4a20')}
 else if(k==='tgn'){p(0,0,16,8,'#e8a080');p(0,0,16,1,'#f8c0a0');p(0,8,16,16,'#c8603a');for(let y=8;y<24;y+=3){p(0,y,16,1,'#8a3a20');for(let i=((y/3)%2)*3;i<16;i+=6)p(i,y,1,3,'#8a3a20')}p(0,23,16,1,'#5a2010')}
 else if(k==='hrd'){p(0,4,16,10,'#9a948c');p(0,4,16,2,'#bab4ac');for(const[a,b,w]of[[0,6,5],[6,6,4],[11,6,5],[2,10,6],[9,10,5]])p(a,b,w,3,'#8a847c');p(0,13,16,2,'#5e5852')}
 else if(k==='cong2'){p(0,0,2,24,'#8a5a32');p(14,0,2,24,'#8a5a32');p(0,0,16,3,'#6e4628');p(0,1,16,1,'#a87240');for(let i=3;i<13;i+=3)p(i,8,2,14,'#a87240');p(2,10,12,2,'#8a5a32');p(2,18,12,2,'#8a5a32')}
 else if(k==='tugo'){p(1,0,14,26,'#8a5a32');p(2,1,12,24,'#a87240');p(7,1,2,24,'#6e4628');p(5,11,1,3,'#e8c040');p(10,11,1,3,'#e8c040');p(1,25,14,1,'#3a2214');p(2,1,12,1,'#c89058')}
 else if(k==='ksach'){p(0,0,16,28,'#6e4628');p(1,1,14,26,'#4a2c18');const C=['#c8402a','#3a82c8','#4aa83a','#e8c040','#8a4aa8','#e88a3a'];for(const y of[1,10,19]){p(1,y+7,14,2,'#a87240');for(let i=0;i<6;i++){const cl=C[(i+y)%6];p(2+i*2,y+1+(i%2),2,7-(i%2),cl)}}p(0,27,16,1,'#2a1a10')}
 else if(k==='tham'){p(0,2,16,13,'#c8a050');p(1,3,14,11,'#d8b868');for(let y=4;y<14;y+=2)p(1,y,14,1,'#b89040');p(3,6,10,5,'#a8402a');p(5,7,6,3,'#d8b868')}
 else if(k==='dlong'){p(7,0,2,6,'#6e4628');p(3,5,10,2,'#8a1a12');p(2,7,12,12,'#d8302a');p(3,7,2,12,'#e85a3a');p(2,11,12,1,'#a81a12');p(2,15,12,1,'#a81a12');p(6,9,4,8,'#ffd23f');p(3,19,10,2,'#8a1a12');p(7,21,2,3,'#e8c040')}
 else if(k==='chau'){p(4,1,8,7,'#4a9a3a');p(2,4,4,5,'#3a8a2a');p(10,3,4,5,'#3a8a2a');p(6,0,4,2,'#6ac04a');p(7,7,2,4,'#6e4628');p(3,11,10,8,'#b85a3a');p(2,11,12,2,'#d87050');p(4,18,8,1,'#6a2a1a')}
 else if(k==='coida'){p(1,8,14,12,'#8a847c');p(1,8,14,3,'#aaa49c');p(3,9,10,2,'#6e6860');p(7,2,2,8,'#6e4628');p(7,2,7,2,'#8a5a32');p(1,19,14,2,'#5e5852')}
 else if(k==='kenam'){p(1,0,2,26,'#6e4628');p(13,0,2,26,'#6e4628');for(const y of[4,12,20]){p(1,y+3,14,2,'#c8a050');for(let i=3;i<13;i+=3){p(i,y,3,3,'#e8dcc8');p(i+1,y+3,1,1,'#c8bca8')}}p(0,25,16,1,'#3a2214')}
 else if(k==='thungong'){p(2,2,12,16,'#e8c060');p(2,2,12,2,'#c8a048');for(const y of[7,12])p(2,y,12,1,'#b89040');p(6,14,4,2,'#3a2214');p(1,0,14,3,'#a87240');p(2,18,12,2,'#6e4628');p(11,5,1,1,'#2a1a10');p(12,4,2,1,'#fff')}
 return OBJC[id]={c:outline(c),ox:-1,oy:-(H-16)-1}}}
{const f=drawIcon;drawIcon=function(x,k,X,Y,Sz){const P2I={gach:1,vango:1,botnep:1,botbap:1,banhday:1,namrom:1,sapong:1,matong:1};if(!P2I[k])return f(x,k,X,Y,Sz);x.save();x.translate(X,Y);x.scale(Sz/16,Sz/16);const p=(a,b,w,h,c)=>P(x,a,b,w,h,c);
 if(k==='gach'){p(1,5,14,7,'#c8603a');p(1,5,14,2,'#e8805a');p(1,11,14,1,'#8a3a20');p(5,8,1,3,'#8a3a20');p(10,8,1,3,'#8a3a20')}
 else if(k==='vango'){p(1,4,14,3,'#c89058');p(1,4,14,1,'#e8b880');p(2,8,13,3,'#b88048');p(2,8,13,1,'#d8a068');p(0,12,14,3,'#a87240');p(0,12,14,1,'#c89058')}
 else if(k==='botnep'||k==='botbap'){const c=k==='botnep'?'#f4f0e8':'#f0d870';p(3,3,10,12,'#d8c8a0');p(2,6,12,8,'#e8d8b0');p(4,2,8,2,'#b8a880');p(5,7,6,5,c);p(6,6,4,1,c)}
 else if(k==='banhday'){p(2,5,12,8,'#f4f0e8');p(3,4,10,1,'#ffffff');p(2,12,12,1,'#d8d0c0');p(1,13,14,2,'#6ab04a')}
 else if(k==='namrom'){p(3,3,10,5,'#8a7a6a');p(4,2,8,2,'#a8988a');p(6,8,4,6,'#e8dcc8');p(2,6,4,3,'#7a6a5a');p(10,6,4,3,'#7a6a5a')}
 else if(k==='sapong'){p(3,4,10,9,'#e8c040');p(3,4,10,2,'#f8d860');for(const[a,b]of[[4,7],[8,7],[6,10],[10,10]])p(a,b,2,2,'#c89a20')}
 else{p(4,3,8,2,'#8a5a32');p(3,5,10,9,'#e8a020');p(4,6,4,3,'#f8c850');p(3,13,10,1,'#a86a10')}
 x.restore()}}
{const f=drawIcon;drawIcon=function(x,k,X,Y,Sz){const b=['vachtre','tuonggachnung','hangraoda','congo','tugo','kesach','thamco','denlong','chaucay'].includes(k)&&BLK.find(q=>q.id===k);
 if(!b)return f(x,k,X,Y,Sz);const s=objSprite(b.o,0);x.save();x.translate(X,Y);const h=s.c.height,sc=Sz/Math.max(h,18);x.scale(sc,sc);x.drawImage(s.c,(Math.max(h,18)-s.c.width)/2,(Math.max(h,18)-h)/2);x.restore()}}
