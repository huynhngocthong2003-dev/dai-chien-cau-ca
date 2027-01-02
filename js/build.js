'use strict';
// ================= XÂY DỰNG THEO BẢN THIẾT KẾ =================
// Xem bảng thiết kế, chọn chỗ đặt ở vườn (trả tiền công thợ), công trường hiện ra.
// Mang vật liệu tới công trường góp đủ, thợ xây trong vài ngày (qua mỗi đêm) là xong.

const BP={
 kho:  {n:'Nhà kho',d:'Cất đồ: 36 ô chứa riêng',w:4,h:2,need:{go:60,da:20},gold:800,days:2,spot:'kho',max:1},
 choi: {n:'Chòi nghỉ mát',d:'Ngồi nghỉ: hồi 40 sức, mỗi ngày một lần',w:3,h:2,need:{go:40,co:15},gold:300,days:1,spot:'nghi',max:2},
 gieng:{n:'Giếng đá',d:'Thêm chỗ múc nước gần ruộng',w:1,h:1,need:{da:25,go:10},gold:200,days:1,obj:'well'},
 thung:{n:'Thùng bán hàng',d:'Thêm thùng gỗ để bán đồ ngay ngoài ruộng',w:1,h:1,need:{go:15},gold:50,days:0,obj:'crate'},
 vua:  {cat:1,n:'Vựa cỏ khô',d:'Cỏ cắt bằng liềm tự đổ vào máng gà (chứa 240)',w:2,h:2,need:{go:30,da:30},gold:400,days:1,max:1},
 nha2: {n:'Mở rộng nhà',d:'Nhà hai tầng: +30 sức tối đa',w:6,h:4,need:{go:120,da:60},gold:2500,days:3,house:1,max:1}};
const BP_ITEM=[
 {id:'hangrao',n:'Hàng rào gỗ ×10',out:10,need:{go:10},gold:0},
 {id:'den',n:'Đèn sân vườn',out:1,need:{da:5,go:5},gold:100},
 {id:'luonghoa',n:'Luống hoa',out:1,need:{co:3},gold:40}];
const PLACE_OBJ={hangrao:'fence',den:'den',luonghoa:'hoa'};
Object.assign(ITEMS,{hangrao:{n:'Hàng rào gỗ',t:'place',price:1},den:{n:'Đèn sân vườn',t:'place',price:20},luonghoa:{n:'Luống hoa',t:'place',price:8}});
Object.assign(BLDDEF,{
 kho:{w:4,h:2,roof:2,wall:'#9a6a3a',wt:'plank',roofc:'#6a4a3a',door:1,win:[3],doorc:'#5e3a20'},
 choi:{w:3,h:2,roof:2,wall:'#b88a50',wt:'log',roofc:'#d8b458',door:1,win:[],thatch:1,doorc:'#8a5a32'},
 vua:{w:2,h:2,roof:1,wall:'#a8a49a',wt:'brick',roofc:'#5a6a7a',door:0,win:[],doorc:'#6e4628'},
 nha2:{w:6,h:4,roof:3,wall:'#f2e2b8',roofc:'#a83a2a',door:2,win:[1,4],win2:[4],doorc:'#8a4a24',tim:1,shut:'#3f8a5a',chim:1,floors:1}});

// ---- dựng lại bản đồ vườn theo các công trình đã đặt
function rebuildFarm(){const f=genFarm();f.obj=S.md.farm.obj;f.soil=S.md.farm.soil;if(S.coop.ok)f.bld=f.bld.map(b=>b.k==='chuongHu'?{...b,k:'chuong'}:b);applyBuilt(f);G.maps.farm=f}
function fpTiles(k,x,y){const B=BP[k],L=[];for(let j=0;j<B.h;j++)for(let i=0;i<B.w;i++)L.push([x+i,y+j]);return L}
function applyBuilt(m){m.sites=[];
 m.deco[key(15,6)]={k:'bang',v:0};m.spots.push({x:15,y:7,k:'bp'});
 for(const b of S.bld){if(b.mv)continue;const B=BP[b.k];for(const[a,c]of fpTiles(b.k,b.x,b.y))delete m.deco[key(a,c)];
  if(b.st==='done'){for(const[a,c]of fpTiles(b.k,b.x,b.y))if(!BP[b.k].obj)delete m.obj[key(a,c)];
   if(B.obj){m.obj[key(b.x,b.y)]={k:B.obj};m.spots.push({x:b.x,y:b.y+1,k:B.obj})}
   else if(B.house){const old=m.bld.find(q=>q.k==='nha');if(old){m.bld=m.bld.filter(q=>q!==old);for(let j=0;j<old.h;j++)for(let i=0;i<old.w;i++)m.solidB.delete(key(old.x+i,old.y+j));m.spots=m.spots.filter(s=>s.k!=='bed')}addB(m,'nha2',b.x,b.y,'bed')}
   else{const vk=(b.lv===2&&typeof UPGB!=='undefined'&&UPGB[b.k])?UPGB[b.k].to:b.k,nb=addB(m,vk,b.x,b.y,B.spot);const sp=m.spots[m.spots.length-1];if(sp&&sp.b===nb){sp.id=b.id;if(b.upg)m.spots.unshift({x:sp.x,y:sp.y,k:'upsite',id:b.id})}}}
  else{m.sites.push(b);if(!B.house)for(const[a,c]of fpTiles(b.k,b.x,b.y))m.solidB.add(key(a,c));
   m.spots.push(B.house?{x:b.x+4,y:b.y+B.h,k:'site',id:b.id}:{x:b.x+(B.w>>1),y:b.y+B.h,k:'site',id:b.id})}}}
['newGame','loadGame'].forEach(fn=>{const f=window[fn];window[fn]=function(...a){const r=f.apply(this,a);if(S&&r!==false){S.bld=S.bld||[];S.kho=S.kho||new Array(36).fill(null);S.bid=S.bid||1;rebuildFarm();initChk()}return r}});
{const f=emaxCalc;emaxCalc=function(){return f()+(S.house?30:0)}}

// ---- chọn chỗ đặt
function placeFp(){const P=G.place,B=BP[P.k];if(B.house)return{x:4,y:3};if(P.fix)return{x:P.fx,y:P.fy};const[tx,ty]=frontTile();
 if(S.dir===0)return{x:tx-(B.w>>1),y:ty};if(S.dir===1)return{x:tx-(B.w>>1),y:ty-B.h+1};if(S.dir===2)return{x:tx-B.w+1,y:ty-(B.h>>1)};return{x:tx,y:ty-(B.h>>1)}}
function placeOk(k,x,y){const m=G.maps.farm,B=BP[k];if(S.map!=='farm')return'Về vườn nhà để xây.';if(B.house)return'';
 const pt=key(Math.floor(S.px),Math.floor(S.py-.2));
 for(const[a,c]of fpTiles(k,x,y)){const kk=key(a,c),t=m.get(a,c);if(a<2||a>37||c<3||c>27+((S.datM||0)*8))return(c>27?'Mua thêm đất ở biển Bán đất phía nam để xây tới đây.':'Quá sát rìa vườn.');if(a>=18&&a<20&&c>=26)return'Chừa lối đi ra cổng Miền Hoang.';
  if(t!=='G'&&t!=='D')return'Chỗ này không xây được.';if(m.obj[kk])return'Dọn sạch cỏ, đá, cành trên nền trước đã.';if(m.soil[kk])return'Không xây lên đất đã cuốc.';
  if(m.solidB.has(kk)||m.spots.some(s=>s.x===a&&s.y===c))return'Vướng công trình khác.';if(kk===pt)return'Bước ra khỏi chỗ định xây.';
  if(a>=24&&a<=35&&c<=11)return'Vướng sân gà.'}
 if(!B.obj){const dx=x+(B.w>>1),dy=y+B.h;if(solidAt(m,dx,dy)||m.obj[key(dx,dy)])return'Trước cửa phải để trống lối đi.'}return''}
function startPlace(k){const B=BP[k];if(S.gold<B.gold){toast('Không đủ tiền công thợ.');sfx('no');return}
 const have=S.bld.filter(b=>b.k===k).length;if(B.max&&have>=B.max){toast('Đã có '+B.n+' rồi.');return}
 if(S.map!=='farm'){toast('Về vườn nhà rồi mở bảng thiết kế để chọn chỗ xây.');return}
 ui.close();if(B.house){G.place={k};confirmPlace();return}G.place={k,fix:0};plcBar()}
function confirmPlace(){const P=G.place;if(!P)return;const B=BP[P.k],p=placeFp(),why=placeOk(P.k,p.x,p.y);if(why){toast(why);sfx('no');return}
 S.gold-=B.gold;S.bld.push({id:S.bid++,k:P.k,x:p.x,y:p.y,st:'site',got:{},days:B.days});if(B.house)S.house=0;G.place=null;plcBar();rebuildFarm();sfx('hoe');G.shake=.2;
 toast('Đã dựng công trường '+B.n+'. Mang vật liệu tới góp nhé!','lv');save()}
function cancelPlace(){G.place=null;plcBar()}
function plcBar(){let el=$('#plc');if(!el){el=document.createElement('div');el.id='plc';el.className='wood';document.body.appendChild(el);
  el.addEventListener('click',e=>{const t=e.target.closest('button');if(!t)return;sfx('ui');if('ok' in t.dataset)confirmPlace();else cancelPlace()})}
 if(!G.place){el.hidden=true;return}el.hidden=false;const B=BP[G.place.k];
 el.innerHTML=`<b>${esc(B.n)}</b><span class="dim">Đi tới hoặc chạm chỗ muốn xây</span><button class="sb" data-ok>Xây ở đây</button><button class="sb alt">Hủy</button>`}
// chạm bản đồ khi đang chọn chỗ: đặt khung vào chỗ chạm
cv.addEventListener('pointerdown',e=>{if(!G.place||mode!=='play')return;e.stopImmediatePropagation();const B=BP[G.place.k];
 const wx=(e.clientX*DPR/K+G.cam[0])/16,wy=(e.clientY*DPR/K+G.cam[1])/16;G.place.fix=1;G.place.fx=Math.floor(wx-B.w/2+.5);G.place.fy=Math.floor(wy-B.h/2+.5);G.place.at=[S.px,S.py]},true);
addEventListener('keydown',e=>{if(G.place&&e.key==='Escape')cancelPlace()});
{const f=act;act=function(){if(G.place){confirmPlace();return}return f()}}
{const f=update;update=function(dt){f(dt);const P=G.place;if(P&&P.fix&&Math.hypot(S.px-P.at[0],S.py-P.at[1])>.6)P.fix=0}}
function drawBuildOverlay(x,m){const P=G.place;if(!P||m.id!=='farm')return;const B=BP[P.k],p=placeFp(),ok=!placeOk(P.k,p.x,p.y);
 x.globalAlpha=.55;if(B.obj){const s=objSprite(B.obj);x.drawImage(s.c,p.x*16+s.ox,p.y*16+s.oy)}else{const D=BLDDEF[P.k];x.drawImage(bldSprite(P.k,S.season),p.x*16-5,(p.y-D.roof)*16-11)}x.globalAlpha=1;
 x.fillStyle=ok?'rgba(90,230,90,.38)':'rgba(240,60,50,.42)';for(const[a,c]of fpTiles(P.k,p.x,p.y))x.fillRect(a*16+1,c*16+1,14,14);
 if(!B.obj){x.strokeStyle=ok?'#9bff9b':'#ff8a80';x.strokeRect(p.x*16+(B.w>>1)*16+2.5,(p.y+B.h)*16+2.5,11,11)}}

// ---- công trường: giàn giáo, nền móng, đống vật liệu
const SITEC={};
function siteSprite(w,h,season,open){const id=w+'x'+h+season+(open?'o':'');if(SITEC[id])return SITEC[id];const W=w*16,H=h*16+22;const[c,x]=mkCv(W,H);const r=rng(w*7+h);
 const top=22,wd=['#5e3a20','#8a5a32','#b07a46','#d8a468'];
 if(!open){P(x,1,top+2,W-2,h*16-3,season===3?'#d8d0c8':'#a87a4a');for(let i=0;i<W*h/3;i++)px(x,1+r()*(W-2)|0,top+2+r()*(h*16-4)|0,r()<.5?'#8a5e36':'#c49260')}
 if(!open)for(let i=0;i<W;i+=5){P(x,i,H-4,5,4,'#8a867c');P(x,i,H-4,5,1,'#b4b0a6')}
 const posts=[2,W-4];if(w>=3)posts.push((W>>1)-1);
 for(const X of posts){P(x,X,2,2,H-4,wd[1]);P(x,X,2,1,H-4,wd[3])}
 for(const Y of[8,top+10]){P(x,0,Y,W,3,wd[2]);P(x,0,Y,W,1,wd[3]);P(x,0,Y+3,W,1,wd[0])}
 x.strokeStyle=wd[1];x.lineWidth=1;x.beginPath();x.moveTo(3,8);x.lineTo(W-3,top+10);x.moveTo(W-3,8);x.lineTo(3,top+10);x.stroke();
 if(w>=2){P(x,4,H-9,10,5,wd[2]);P(x,4,H-9,10,1,wd[3]);P(x,5,H-7,10,1,wd[0]);ball(x,W-8,H-7,4,3,['#4e4c48','#76736c','#a09c94','#d0ccc4'])}
 if(w>=3){P(x,(W>>1)+4,top+14,10,7,'#6e4628');P(x,(W>>1)+5,top+15,8,5,'#3a6ac8');P(x,(W>>1)+6,top+16,6,1,'#e8f0ff');P(x,(W>>1)+6,top+18,4,1,'#e8f0ff')}
 return SITEC[id]=outline(c)}
function drawSite(x,b){const B=BP[b.k];
 if(b.st==='build'&&!B.obj){const D=BLDDEF[b.k],sp=bldSprite(b.k,S.season),pr=.25+.75*(1-b.days/Math.max(1,B.days));const sy=Math.floor(sp.height*(1-pr));
  x.drawImage(sp,0,sy,sp.width,sp.height-sy,b.x*16-5,(b.y-D.roof)*16-11+sy,sp.width,sp.height-sy)}
 const s=siteSprite(B.w,B.h,S.season,B.house);x.drawImage(s,b.x*16-1,b.y*16-23);
 if(b.st==='build'){const wx=(b.x+(B.house?4.6:Math.min(B.w-.2,B.w/2+1.2)))*16,wy=(b.y+B.h+.55)*16;drawPerson(x,wx,wy,WORKER,1,0,(G.t*3.5|0)%2);if((G.t*3.5|0)%2&&(G.t*7|0)%2){x.fillStyle='#fff6c0';x.fillRect(wx-1,wy-30,2,2);x.fillRect(wx+3,wy-28,1,1)}}
 // thanh tiến độ góp vật liệu
 const tot=Object.values(B.need).reduce((a,c)=>a+c,0),got=Object.values(b.got).reduce((a,c)=>a+c,0),p=b.st==='site'?got/tot:1;
 const bw=Math.max(14,B.w*16-6),bx=b.x*16+(B.w*16-bw)/2,by=b.y*16-30;x.fillStyle='#2a1a10';x.fillRect(bx-1,by-1,bw+2,5);x.fillStyle='#5a4030';x.fillRect(bx,by,bw,3);x.fillStyle=b.st==='site'?'#ffcc33':'#5ad85a';x.fillRect(bx,by,bw*p,3)}

// ---- tiến độ mỗi đêm
{const f=sleep;sleep=function(...a){const r=f.apply(this,a);let ch=0;
 for(const b of S.bld){if(b.st==='build'){b.days--;if(b.days<=0){b.st='done';ch=1;if(BP[b.k].house)S.house=1;const n='Thợ đã xây xong '+BP[b.k].n+'!';S.summary&&S.summary.notes.push(n)}else S.summary&&S.summary.notes.push(BP[b.k].n+': còn '+b.days+' ngày nữa là xong.')}}
 if(ch){rebuildFarm();S.emax=emaxCalc()}if(PN==='summary')ui.draw();return r}}

// ---- điểm tương tác mới
{const f=useSpot;useSpot=function(sp){if(sp.k==='bp')return ui.open('build');if(sp.k==='site'){G.siteId=sp.id;return ui.open('site')}if(sp.k==='kho')return ui.open('kho');
 if(sp.k==='nghi'){if(S.rest===S.days){toast('Hôm nay nghỉ rồi. Mai ghé lại nha.');return}S.rest=S.days;S.energy=Math.min(S.emax,S.energy+40);sfx('eat');toast('Ngồi hóng mát một lát... +40 sức');return}
 return f(sp)}}
// đặt hàng rào, đèn, luống hoa; dùng rìu để gỡ lại
{const f=useItem;useItem=function(it,m,tx,ty,o){
 if(PLACE_OBJ[it.id]){const k=key(tx,ty);if(m.id!=='farm'||tx<2||tx>37||ty<3||ty>27||o||m.deco[k]||m.soil[k]||m.solidB.has(k)||solidAt(m,tx,ty)||m.spots.some(s=>s.x===tx&&s.y===ty)||!['G','D'].includes(m.get(tx,ty))){toast('Không đặt được ở đây.');return}
  takeItem(it.id,1);m.obj[k]={k:PLACE_OBJ[it.id],pl:1,v:Math.random()*5|0};sfx('plant');G.swing=.28;return}
 if(it.id==='riu'&&o&&o.pl){const back={fence:'hangrao',den:'den',hoa:'luonghoa'}[o.k];delete m.obj[key(tx,ty)];addItem(back,1);sfx('chop');G.swing=.28;return}
 return f(it,m,tx,ty,o)}}
{const f=drawIcon;drawIcon=function(x,k,X,Y,S){if(PLACE_OBJ[k]&&ART_SEASON>=0){const sp=k==='hangrao'?fenceSprite(3):objSprite(PLACE_OBJ[k],1);const c=sp.c,s=Math.min(S/c.width,S/c.height);x.drawImage(c,X+(S-c.width*s)/2,Y+(S-c.height*s)/2,c.width*s,c.height*s);return}return f(x,k,X,Y,S)}}
// bảng thiết kế (vật thể trên vườn)
{const f=objSprite;objSprite=function(k,v=0){if(k!=='bang')return f(k,v);const id='bang|'+ART_SEASON;if(OBJC[id])return OBJC[id];const[c,x]=mkCv(16,28);
 P(x,3,14,2,14,'#6e4628');P(x,11,14,2,14,'#6e4628');P(x,1,2,14,14,'#8a5a32');P(x,1,2,14,1,'#b07a46');P(x,2,3,12,11,'#3a6ac8');for(let i=0;i<3;i++)P(x,4,5+i*3,8-i*2,1,'#e8f0ff');P(x,9,5,3,7,'#8ab8f0');P(x,9,5,3,1,'#e8f0ff');
 if(ART_SEASON===3)P(x,1,1,14,2,'#f4f8fc');return OBJC[id]={c:outline(c),ox:-1,oy:-13}}}
UIICON.hammer=x=>{P(x,14,10,4,19,'#5e3a20');P(x,15,10,2,19,'#a06c40');P(x,6,4,20,8,'#3a3a40');P(x,7,5,18,6,'#8a8a96');P(x,7,5,18,2,'#c8c8d4');P(x,24,5,3,6,'#5a5a64')};
{const f=buildHud;buildHud=function(){f();$('#hbtn').insertAdjacentHTML('beforeend',`<button class="wb" data-o="build" title="Bảng thiết kế (B)">${img('hammer')}</button>`)}}
addEventListener('keydown',e=>{if(mode!=='play'||e.target.tagName==='INPUT'||e.key.toLowerCase()!=='b')return;PN==='build'?ui.close():(!PN&&ui.open('build'))});

// ---- bảng: thiết kế, công trường, nhà kho
const PREV={};
function bpPreview(k){const id=k+ART_SEASON;if(PREV[id])return PREV[id];const B=BP[k];const src=B.obj?objSprite(B.obj).c:bldSprite(k,S.season);const[c,x]=mkCv(64,48);const s=Math.min(64/src.width,48/src.height);
 x.drawImage(src,(64-src.width*s)/2,48-src.height*s,src.width*s,src.height*s);return PREV[id]=c.toDataURL()}
PANELS.build=()=>{const tabs=['Nhà cửa','Trang trại','Đồ đặt','Của bạn'];let b='';
 if(PNtab<2){b='<div class="bpg">'+Object.keys(BP).filter(k=>(BP[k].cat||0)===PNtab).map(k=>{const B=BP[k],have=S.bld.filter(q=>q.k===k).length,full=B.max&&have>=B.max;
  return`<div class="bp"><img class="bpi" src="${bpPreview(k)}" alt=""><div><b>${esc(B.n)}</b><small>${esc(B.d)}</small><div class="bpl">${Object.entries(B.need).map(([id,n])=>`<span class="nd">${img(id,'xs')}${n}</span>`).join('')}<span class="nd">${img('coin','xs')}${fmt(B.gold)}</span><span class="nd">${B.days?B.days+' ngày':'ngay'}</span><button class="sb" data-bp="${k}" ${full||S.gold<B.gold?'disabled':''}>${full?'Đã có':B.house?'Xây':'Chọn chỗ'}</button></div></div></div>`}).join('')+'</div>';
  b+='<p class="dim hint">Chọn bản thiết kế, đặt chỗ ở vườn rồi mang vật liệu tới công trường.</p>'}
 else if(PNtab===3){const run=S.bld.filter(q=>q.st!=='done'),done=S.bld.filter(q=>q.st==='done'&&!BP[q.k].house);
  b=(run.length?`<h4>Đang xây</h4>`+run.map(q=>{const B=BP[q.k];return`<div class="row">${img('hammer','sm')}<b>${esc(B.n)}</b><span class="dim">${q.st==='site'?'Chờ góp vật liệu tại công trường':'Thợ đang xây, còn '+q.days+' ngày'}</span></div>`}).join(''):'')+
   (done.length?`<h4>Đã xây</h4><div class="cols">`+done.map(q=>`<div class="row"><b>${esc(BP[q.k].n)}</b><button class="sb alt" data-mv="${q.id}">Dời chỗ</button><button class="sb alt" data-rz="${q.id}">Dỡ</button></div>`).join('')+'</div>':'')||'<p class="dim">Chưa có công trình nào.</p>'}
 else b='<div class="cols c3">'+BP_ITEM.map(r=>{const can=S.gold>=r.gold&&Object.entries(r.need).every(([id,n])=>countItem(id)>=n);return`<div class="rc">${img(r.id)}<div><b>${esc(r.n)}</b><div>${needHTML(r.need)}${r.gold?`<span class="nd">${img('coin','sm')}${r.gold}</span>`:''}</div></div><button class="sb" data-bpi="${r.id}" ${can?'':'disabled'}>Làm</button></div>`}).join('')+'</div><p class="dim">Đặt xuống vườn như hạt giống. Dùng rìu để gỡ lại.</p>';
 return['Bảng thiết kế',`<div class="tabs">${tabs.map((t,i)=>`<button class="${i===PNtab?'on':''}" data-tab="${i}">${t}</button>`).join('')}</div>${b}`,1]};
PANELS.site=()=>{const b=S.bld.find(q=>q.id===G.siteId);if(!b)return['Công trường','<p class="dim">Không còn công trường này.</p>'];const B=BP[b.k];
 if(b.st==='build')return['Công trường · '+B.n,`<p>Đã đủ vật liệu. Thợ đang xây, còn <b>${b.days}</b> ngày nữa là xong.</p>`];
 const rows=Object.entries(B.need).map(([id,n])=>{const g=b.got[id]||0,h=countItem(id),left=n-g;return`<div class="sr">${img(id)}<div><b>${esc(ITEMS[id].n)}</b><small>Đã góp ${g}/${n} · trong túi ${h}</small><div class="bar"><i style="width:${g/n*100}%"></i></div></div><button class="sb" data-give1="${id}" ${left>0&&h>0?'':'disabled'}>${left<=0?'Đủ':'Góp'}</button></div>`}).join('');
 return['Công trường · '+B.n,`${rows}<div class="row c"><button class="sb" data-giveall>Góp tất cả</button><button class="sb alt" data-raze>Dỡ bỏ</button></div><p class="dim">Góp đủ vật liệu thì thợ bắt đầu xây${B.days?' ('+B.days+' ngày)':''}.</p>`]};
PANELS.kho=()=>{const inv=S.inv.map((s,i)=>`<div class="sl${s&&ITEMS[s.id].t==='tool'?' off':''}" data-ki="${i}">${s?img(s.id)+(s.n>1?`<b>${s.n}</b>`:''):''}</div>`).join('');
 const kh=S.kho.map((s,i)=>`<div class="sl" data-ko="${i}">${s?img(s.id)+(s.n>1?`<b>${s.n}</b>`:''):''}</div>`).join('');
 return['Nhà kho',`<div class="two"><div><h4>Túi đồ · chạm để cất</h4><div class="grid g10">${inv}</div></div><div><h4>Trong kho · chạm để lấy</h4><div class="grid g9">${kh}</div></div></div>`,1]};
function giveTo(b,id){const B=BP[b.k],left=B.need[id]-(b.got[id]||0),n=Math.min(left,countItem(id));if(n<=0)return 0;takeItem(id,n);b.got[id]=(b.got[id]||0)+n;return n}
function siteCheck(b){const B=BP[b.k];if(Object.entries(B.need).every(([id,n])=>(b.got[id]||0)>=n)){sfx('lv');if(B.days>0){b.st='build';toast('Đủ vật liệu! Thợ sẽ xây xong sau '+B.days+' ngày.','lv')}else{b.st='done';toast('Đã xây xong '+B.n+'!','lv')}rebuildFarm();save();return 1}return 0}
$('#pn').addEventListener('click',e=>{const t=e.target.closest('button,[data-ki],[data-ko]');if(!t)return;const d=t.dataset;
 if(d.bp){startPlace(d.bp);return}
 if(d.bpi){const r=BP_ITEM.find(q=>q.id===d.bpi);for(const[id,n]of Object.entries(r.need))takeItem(id,n);S.gold-=r.gold;addItem(r.id,r.out);toast('Đã làm '+r.n);sfx('coin');ui.draw();return}
 const b=S.bld.find(q=>q.id===G.siteId);
 if(d.give1&&b){if(giveTo(b,d.give1))sfx('pick');if(siteCheck(b))return ui.close();ui.draw();return}
 if('giveall' in d&&b){let n=0;for(const id in BP[b.k].need)n+=giveTo(b,id);if(!n){toast('Trong túi chưa có vật liệu cần.');sfx('no')}else sfx('pick');if(siteCheck(b))return ui.close();ui.draw();return}
 if('raze' in d&&b){const B=BP[b.k];ui.confirm('Dỡ bỏ '+B.n+'? Nhận lại vật liệu đã góp và nửa tiền công.',()=>{for(const[id,n]of Object.entries(b.got))addItem(id,n);S.gold+=Math.floor(B.gold/2);S.bld=S.bld.filter(q=>q!==b);rebuildFarm();save();toast('Đã dỡ công trường.')});return}
 if(d.ki!=null){const i=+d.ki,s=S.inv[i];if(!s||ITEMS[s.id].t==='tool')return;let n=s.n;for(const k of S.kho)if(k&&k.id===s.id&&k.n<99){const a=Math.min(n,99-k.n);k.n+=a;n-=a}
  while(n>0){const j=S.kho.indexOf(null);if(j<0){toast('Kho đầy!');break}const a=Math.min(99,n);S.kho[j]={id:s.id,n:a};n-=a}if(n>0)s.n=n;else S.inv[i]=null;sfx('ui');ui.draw();return}
 if(d.ko!=null){const j=+d.ko,s=S.kho[j];if(!s)return;if(addItem(s.id,s.n))S.kho[j]=null;sfx('ui');ui.draw();return}});

// ---- thợ xây, dời chỗ, dỡ bỏ, vựa cỏ
const WORKER={skin:'#d8a070',hair:'#3a2418',shirt:'#d8822a',pants:'#3a4a6a',hat:1};
function startMove(id){const b=S.bld.find(q=>q.id===id);if(!b)return;if(S.map!=='farm'){toast('Về vườn nhà để dời công trình.');return}
 if(BP[b.k].obj)delete S.md.farm.obj[key(b.x,b.y)];b.mv=1;ui.close();rebuildFarm();G.place={k:b.k,fix:0,move:id};plcBar()}
{const fc=confirmPlace;confirmPlace=function(){const P=G.place;if(!P||!P.move)return fc();const b=S.bld.find(q=>q.id===P.move),p=placeFp(),why=placeOk(P.k,p.x,p.y);if(why){toast(why);sfx('no');return}
 b.x=p.x;b.y=p.y;delete b.mv;G.place=null;plcBar();rebuildFarm();sfx('hoe');G.shake=.2;toast('Đã dời '+BP[b.k].n+'.');save()}}
{const fc=cancelPlace;cancelPlace=function(){const P=G.place;if(P&&P.move){const b=S.bld.find(q=>q.id===P.move);if(b)delete b.mv;G.place=null;plcBar();rebuildFarm();return}fc()}}
function razeDone(id){const b=S.bld.find(q=>q.id===id),B=BP[b.k];if(b.k==='kho'&&S.bld.filter(q=>q.k==='kho').length===1&&S.kho.some(Boolean)){toast('Lấy hết đồ trong kho ra trước đã.');return}
 ui.confirm('Dỡ '+B.n+'? Nhận lại toàn bộ vật liệu, không hoàn tiền công.',()=>{for(const[id2,n]of Object.entries(B.need))addItem(id2,n);if(B.obj)delete S.md.farm.obj[key(b.x,b.y)];S.bld=S.bld.filter(q=>q!==b);rebuildFarm();save();toast('Đã dỡ '+B.n+'.')})}
$('#pn').addEventListener('click',e=>{const t=e.target.closest('button');if(!t)return;if(t.dataset.mv)startMove(+t.dataset.mv);else if(t.dataset.rz)razeDone(+t.dataset.rz)});
// vựa cỏ: cỏ cắt được đổ thẳng vào máng gà
{const f=useItem;useItem=function(it,m,tx,ty,o){const before=countItem('co');const r=f(it,m,tx,ty,o);
 if(it.id==='liem'&&S.bld.some(q=>q.k==='vua'&&q.st==='done')){const got=countItem('co')-before;const room=240-S.coop.hay;const n=Math.min(got,room);if(n>0){takeItem('co',n);S.coop.hay+=n;G.fx.push({k:'item',id:'co',x:tx+.5,y:ty,t:0,d:.8})}}return r}}
