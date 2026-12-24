'use strict';
// ================= NGHỀ: CHỈ MỘT NGHỀ, ĐỔI LÀ MẤT HẾT · HƯỚNG PHÁT TRIỂN RIÊNG CHO THỢ SĂN =================
// Chỉ theo được 1 nghề. Muốn đổi sang nghề kia thì phải bỏ nghề cũ: mất hết cung tên / đũa phép / phép / kỹ năng của nghề cũ
// (trong túi, balo, mọi rương), cấp nghề về 0, rồi đóng học phí nghề mới như người mới.
// Thợ săn có cây kỹ năng riêng: mỗi cấp nghề được 1 điểm (cấp 10 có 9 điểm, tổng các kỹ năng cần 13 điểm nên phải chọn hướng).
// Thêm 2 chiêu riêng: Tên nổ (cấp 5) và Mưa tên (cấp 8), dùng như cầm phép: đặt lên thanh công cụ, bấm nút hành động.
const SAN_TAL={
 mat:  {n:'Mắt ưng',max:3,d:r=>'Sát thương +'+12*r+'%'},
 nhanh:{n:'Tay nhanh',max:3,d:r=>'Bắn nhanh hơn '+10*r+'%'},
 doi:  {n:'Liên xạ',max:2,d:r=>'Thêm '+20*r+'% cơ hội bắn 2 mũi'},
 lao:  {n:'Lão luyện',max:3,d:r=>['','Tên xuyên thêm 1 con','Thêm: 15% phát chí mạng ×3','Thêm: xuyên thêm 1 con nữa, sát thương +20%'][r]},
 tk:   {n:'Tiết kiệm',max:2,d:r=>25*r+'% không tốn mũi tên'}};
const SAN_RESET=500;
const KY={ky_tenno:{n:'Tên nổ',lv:5,gold:800,ten:3,d:'Mũi tên nổ tung ở mục tiêu, đánh cả vùng quanh nó. Tốn 3 mũi tên.'},
 ky_muaten:{n:'Mưa tên',lv:8,gold:2000,ten:8,cd:10,d:'Gọi mưa tên trút xuống vùng rộng quanh mục tiêu 5 đợt. Tốn 8 mũi tên, nghỉ 10 giây.'}};
for(const k in KY)ITEMS[k]={n:KY[k].n,t:'tool',price:0,d:'Chiêu thợ săn. '+KY[k].d+' Cần mang theo cung.'};
const kyOf=id=>!!KY[id];
const salS=()=>{const N=ngS();N.tal=N.tal||{};return N.tal};
const salSpent=()=>Object.values(salS()).reduce((a,b)=>a+b,0);
const salPts=()=>Math.max(0,ngLv()-1-salSpent());
const salR=k=>S&&S.nghe==='san'?(salS()[k]||0):0;
const sanBow=()=>{let b=null;for(const k of Object.keys(BOWS))if(countItem(k)&&(!b||BOWS[k].dmg>BOWS[b].dmg))b=k;return b};

// ---- bỏ nghề: thu hết đồ của nghề cũ ở mọi nơi
const NG_ITEMS={san:id=>!!BOWS[id]||id==='muiten'||!!KY[id],phap:id=>id==='dua_phep'||!!spOf(id)};
function ngStrip(arr,test){let n=0;if(!Array.isArray(arr))return 0;for(let i=0;i<arr.length;i++){const s=arr[i];if(s&&test(s.id)){n+=s.n||1;arr[i]=null}}return n}
function ngDrop(){const old=S.nghe;if(!old)return;const test=NG_ITEMS[old];let n=ngStrip(S.inv,test)+ngStrip(S.balo,test);
 const seen=new Set();const scan=O=>{for(const k in O||{}){const o=O[k];if(o&&Array.isArray(o.it)&&!seen.has(o.it)){seen.add(o.it);n+=ngStrip(o.it,test)}}};
 for(const id in S.md||{})scan(S.md[id]&&S.md[id].obj);for(const id in G.maps||{})scan(G.maps[id]&&G.maps[id].obj);
 for(const k of Object.keys(ITEMS))if(test(k)){if(S.wup)delete S.wup[k];if(S.du)delete S.du[k]}
 S.ng={xp:0,el:null,mp:40};S.ngSp=[];S.nghe=null;S.ngOffer=null;
 toast('Đã bỏ nghề '+(old==='san'?'thợ săn':'pháp sư')+'. Mất '+n+' món đồ và mọi kỹ năng của nghề cũ.','lv');sfx('no');save()}

// ---- Anh Khoa cũng nói chuyện với pháp sư (để đổi nghề)
{const f=talkNpc;talkNpc=function(n){const r=f.apply(this,arguments);try{if(n&&n.k==='anhkhoa'&&S.nghe==='phap'&&S.ngOffer2!==S.days&&S.rel[n.k]&&S.rel[n.k].met){S.ngOffer2=S.days;
 const go=()=>{if(G.dlgNext||!$('#dlg').hidden){setTimeout(go,150);return}G.ngAt='san';ui.open('nghe')};setTimeout(go,200)}}catch(e){}return r}}

// ---- bảng nghề: đổi nghề, tab kỹ năng thợ săn
const KY_SH={ky_tenno:'nổ cả vùng, 3 tên',ky_muaten:'5 đợt tên, 8 tên, nghỉ 10 giây'};
function salPanel(){const N=ngS(),l=ngLv(),T=salS(),pts=salPts();
 const head=`<div class="row" style="justify-content:space-between;align-items:center;margin:2px 0"><b>Thợ săn cấp ${l} · còn ${pts} điểm</b><button class="sb alt" data-salr ${salSpent()&&S.gold>=SAN_RESET?'':'disabled'}>Tẩy điểm ${fmt(SAN_RESET)}đ</button></div>`;
 const rows=Object.entries(SAN_TAL).map(([k,D])=>{const r=T[k]||0,nx=r<D.max;
  return`<div class="sr sal"><div><b>${D.n} <span class="dim">${r}/${D.max}</span></b><small>${nx?D.d(r+1):D.d(r)}</small></div><button class="sb" data-sal="${k}" ${nx&&pts>0?'':'disabled'}>${nx?'+1':'Đủ'}</button></div>`}).join('');
 const ky=Object.entries(KY).map(([k,D])=>{const has=countItem(k)>0||(N.ky||[]).includes(k),ok=!has&&l>=D.lv&&S.gold>=D.gold;
  return`<div class="sr sal"><div><b>${img(k,'xs')} ${D.n}</b><small>Cấp ${D.lv} · ${KY_SH[k]}</small></div><button class="sb" data-saky="${k}" ${has&&countItem(k)?'disabled':ok||has?'':'disabled'}>${has?(countItem(k)?'Đã học':'Lấy lại'):fmt(D.gold)+'đ'}</button></div>`}).join('');
 return head+`<div class="salg">${rows}${ky}</div>`}
const ngTabs=()=>`<div class="tabs"><button class="${PNtab!==1?'on':''}" data-tab="0">Cung tên</button><button class="${PNtab===1?'on':''}" data-tab="1">Kỹ năng</button></div>`;
{const f=PANELS.nghe;PANELS.nghe=()=>{const at=G.ngAt;
 if(S.nghe&&S.nghe!==at){const old=S.nghe==='san'?'thợ săn':'pháp sư',neu=at==='san'?'thợ săn':'pháp sư';
  return[at==='san'?'Anh Khoa':'Bà Lam',`<p>${at==='san'?'Em đang theo nghề phép. Muốn cầm cung theo anh thì phải bỏ hẳn nghề phép.':'Con đang theo nghề săn. Muốn học phép thì phải buông cung tên.'}</p>
   <p class="dim">Bỏ nghề ${old}: mất hết ${S.nghe==='san'?'cung, mũi tên, chiêu săn':'đũa phép, các phép đã học'} (cả trong rương), cấp nghề về 0. Sau đó đóng học phí nghề ${neu} như người mới.</p>
   <div class="row c"><button class="sb alt" data-ngbo>Bỏ nghề ${old}</button></div>`]}
 if(S.nghe==='san'&&at==='san'){if(PNtab===1)return['Anh Khoa · nghề săn',ngTabs()+salPanel(),1];const r=f();r[1]=ngTabs()+r[1];return r}
 return f()}}
$('#pn').addEventListener('click',e=>{if(PN!=='nghe')return;const t=e.target.closest('button');if(!t||t.disabled)return;const d=t.dataset;
 if('ngbo' in d){const old=S.nghe==='san'?'thợ săn':'pháp sư';ui.confirm('Bỏ nghề '+old+'? Mất hết đồ và kỹ năng của nghề này, không lấy lại được.',()=>{ngDrop();PNtab=0;ui.open('nghe')});return}
 if(d.sal){const k=d.sal,D=SAN_TAL[k],T=salS();if((T[k]||0)>=D.max||salPts()<1)return;T[k]=(T[k]||0)+1;sfx('lv');toast(D.n+' bậc '+T[k]+': '+D.d(T[k]),'lv');save();ui.draw();return}
 if('salr' in d){if(S.gold<SAN_RESET||!salSpent())return;S.gold-=SAN_RESET;ngS().tal={};sfx('coin');toast('Đã tẩy điểm, chia lại tùy ý.');save();ui.draw();return}
 if(d.saky){const k=d.saky,D=KY[k],N=ngS();N.ky=N.ky||[];const had=N.ky.includes(k);if(countItem(k))return;if(!had&&(ngLv()<D.lv||S.gold<D.gold))return;if(!addItem(k,1)){toast('Túi đầy rồi.');return}
  if(!had){S.gold-=D.gold;N.ky.push(k);sfx('lv');toast('Học được chiêu '+D.n+'!','lv')}save();ui.draw()}});
document.head.insertAdjacentHTML('beforeend','<style>#pn .salg{display:grid;grid-template-columns:1fr 1fr;gap:0 10px}#pn .sr.sal{grid-template-columns:1fr auto}#pn .sr.sal small{display:block}#pn .sr.sal{padding:3px 0}</style>');

// ---- kỹ năng bị động khi bắn
{const f=ngShoot;ngShoot=function(id){const B=BOWS[id];if(!B||S.nghe!=='san')return f(id);const a0=countItem('muiten'),n0=NGP.length;
 const r=f(id);
 if(NGP.length>n0){const L=salR('lao'),p=NGP[NGP.length-1];if(G.atk>0)G.atk*=1-.1*salR('nhanh');
  for(let i=n0;i<NGP.length;i++){const q=NGP[i];q.dmg=Math.round(q.dmg*(1+.12*salR('mat')));if(L>=1)q.pierce+=1;if(L>=2)q.crit=true;if(L>=3){q.pierce+=1;q.dmg=Math.round(q.dmg*1.2)}}
  if(salR('doi')&&Math.random()<.2*salR('doi')){const l=Math.hypot(p.vx,p.vy)||1;NGP.push(Object.assign({},p,{x:p.x+p.vy/l*.35,y:p.y-p.vx/l*.35,hit:new Set()}))}
  if(countItem('muiten')<a0&&Math.random()<.25*salR('tk'))addItem('muiten',1)}return r}}
G.kyCd={};
function kyUse(id){const D=KY[id];if(G.atk>0)return;const b=sanBow();if(!b){toast('Phải mang theo cung mới dùng được chiêu.');sfx('no');return}
 if(S.nghe!=='san'){toast('Chỉ thợ săn mới dùng được.');return}if(D.cd&&(G.kyCd[id]||0)>G.t){toast(D.n+' còn '+Math.ceil(G.kyCd[id]-G.t)+' giây.');return}
 if(countItem('muiten')<D.ten){toast('Cần '+D.ten+' mũi tên.');sfx('no');return}
 const q=typeof ghNear==='function'?ghNear(GH_R):null,[fx,fy]=frontTile(),tx=q?q.x:fx+.5,ty=q?q.y-.35:fy+.2;if(q)ghFace(q);
 takeItem('muiten',D.ten);const B=BOWS[b],base=B.dmg*(1+ngLv()*.05)*(1+.12*salR('mat'))*wMul(b);G.swing=.25;sfx('cast');
 const boom=(x,y,r,dm,n)=>{for(let i=0;i<n;i++){const a=Math.random()*6.283,dd=Math.random()*r;G.fx.push({k:'spark',x:x+Math.cos(a)*dd,y:y+Math.sin(a)*dd*.7,vx:(Math.random()-.5)*3,vy:-Math.random()*3,t:0,d:.6,c:i%2?'#ffb03a':'#fff0a0'})}return ngHitArea(x,y,r,dm)};
 if(id==='ky_tenno'){G.atk=1.2;const l=Math.hypot(tx-S.px,ty-S.py+.45)||1;NGP.push({m:S.map,k:'ten',x:S.px,y:S.py-.45,vx:(tx-S.px)/l*16,vy:(ty-S.py+.45)/l*16,left:Math.min(9,l+.2),dmg:Math.round(base),pierce:1,hit:new Set(),boom:Math.round(base*3)});}
 else{G.atk=.8;G.kyCd[id]=G.t+D.cd;G.shake=.15;for(let w=0;w<5;w++)setTimeout(()=>{try{if(mode!=='play')return;for(let i=0;i<10;i++){const a=Math.random()*6.283,dd=Math.random()*3;G.fx.push({k:'spark',x:tx+Math.cos(a)*dd,y:ty+Math.sin(a)*dd*.7-1.5,vx:0,vy:6,t:0,d:.35,c:'#e8d8b0'})}boom(tx,ty,3,Math.round(base*1.3),4)}catch(e){}},w*300)}
 if(typeof ngXp==='function')ngXp(1)}
// tên nổ: nổ khi trúng hoặc hết đường bay
{const f=update;update=function(dt){const bs=NGP.filter(p=>p.boom);f(dt);try{for(const p of bs){if(NGP.includes(p)&&p.hit.size===0&&p.left>0)continue;const i=NGP.indexOf(p);if(i>=0)NGP.splice(i,1);
 G.shake=.2;sfx('rock');for(let k=0;k<26;k++){const a=Math.random()*6.283,dd=Math.random()*1.8;G.fx.push({k:'spark',x:p.x+Math.cos(a)*dd,y:p.y+Math.sin(a)*dd*.7,vx:(Math.random()-.5)*4,vy:-Math.random()*3,t:0,d:.6,c:k%2?'#ff6a2a':'#ffd23f'})}ngHitArea(p.x,p.y,1.9,p.boom);p.boom=0}}catch(e){}}}
{const f=act;act=function(){try{if(mode==='play'&&S&&!G.pause&&!G.fish&&!G.place){const it=selItem();if(it&&KY[it.id])return kyUse(it.id)}}catch(e){}return f.apply(this,arguments)}}
// biểu tượng chiêu
{const f=drawIcon;drawIcon=function(x,k,X,Y,Sz){if(!KY[k])return f(x,k,X,Y,Sz);x.save();x.translate(X,Y);x.scale(Sz/16,Sz/16);const p=(a,b,w,h,c)=>P(x,a,b,w,h,c);
 if(k==='ky_tenno'){for(let i=0;i<8;i++)p(3+i,12-i,2,2,'#6a4a2a');p(11,3,3,3,'#8a92a8');p(10,1,5,1,'#ff6a2a');p(12,0,2,6,'#ffd23f');p(9,2,1,3,'#ff6a2a');p(2,12,3,2,'#e8e0d0')}
 else{for(let j=0;j<3;j++)for(let i=0;i<3;i++){const a=2+i*5,b=1+j*4+(i%2)*2;p(a,b,1,4,'#6a4a2a');p(a-1,b+4,3,2,'#8a92a8');p(a,b-1,1,1,'#e8e0d0')}}x.restore()}}
