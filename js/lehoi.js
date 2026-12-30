'use strict';
// ================= LÀNG BIỂN B5: Lễ hội theo lịch âm, chung hai game =================
// Không cần máy chủ: hai game cùng xem lịch. Mỗi hội 3 việc ở mỗi game (một việc gửi đồ sang game kia); xong nhận quà trang trí.
const LH_DD=LBX.game==='dd';
// ngày mùng 1 Tết (dương lịch) và ngày rằm tháng Tám
const LH_TET={2026:'2026-02-17',2027:'2027-02-06',2028:'2028-01-26',2029:'2029-02-13',2030:'2030-02-03',2031:'2031-01-23',2032:'2032-02-11',2033:'2033-01-31',2034:'2034-02-19',2035:'2035-02-08'};
const LH_TT={2026:'2026-09-25',2027:'2027-09-15',2028:'2028-10-03',2029:'2029-09-22',2030:'2030-09-12',2031:'2031-10-01',2032:'2032-09-19',2033:'2033-09-08',2034:'2034-09-27',2035:'2035-09-16'};
const LH_EV={
 tet:{n:'Tết Nguyên Đán',s:'Tết',d:'Từ 23 tháng Chạp đến mùng 7. Cả làng sắm Tết, đón năm mới.',
  dd:[['catch',15,'Bắt 15 sinh vật biển'],['treasure',3,'Mở 3 kho báu'],['put',3,'Gửi 3 món về làng']],
  vq:[['plant',20,'Gieo 20 hạt giống'],['fish',8,'Câu 8 con cá'],['put',3,'Gửi 3 món ăn ra khơi']],
  gift:{dd:'Dây đèn lồng đỏ ở căn cứ',vq:[['chaumai',1],['banhchung',3]]}},
 caungu:{n:'Lễ Cầu Ngư',s:'Cầu Ngư',d:'Giữa tháng Hai âm lịch. Làng chài rước thuyền, cầu biển êm cá nhiều.',
  dd:[['catch',20,'Bắt 20 sinh vật biển'],['depth',40,'Lặn tới 40 m'],['put',5,'Gửi 5 món về làng']],
  vq:[['fish',12,'Câu 12 con cá'],['plant',15,'Gieo 15 hạt giống'],['put',5,'Gửi 5 món ăn ra khơi']],
  gift:{dd:'Dây cờ hội ở căn cứ',vq:[['longden',1],['xoi',3]]}},
 trungthu:{n:'Tết Trung Thu',s:'Trung Thu',d:'Mùng 8 đến 22 tháng Tám. Rước đèn, phá cỗ dưới trăng.',
  dd:[['night',3,'Bắt 3 sinh vật lúc trời tối'],['scan',10,'Quét 10 sinh vật'],['put',3,'Gửi 3 món về làng']],
  vq:[['plant',20,'Gieo 20 hạt giống'],['fish',8,'Câu 8 con cá'],['put',3,'Gửi 3 món ăn ra khơi']],
  gift:{dd:'Dây đèn ông sao ở căn cứ',vq:[['longden',2],['banhtrung',3]]}}};
const lhNow=()=>window.LH_DATE?new Date(window.LH_DATE):new Date();
const lhDay=s=>{const[y,m,d]=s.split('-').map(Number);return Date.UTC(y,m-1,d)/864e5};
function lhList(){const L=[];for(const y in LH_TET){const t=lhDay(LH_TET[y]);L.push({id:'tet',y:+y,a:t-7,b:t+7},{id:'caungu',y:+y,a:t+37,b:t+51})}
 for(const y in LH_TT){const t=lhDay(LH_TT[y]);L.push({id:'trungthu',y:+y,a:t-7,b:t+7})}return L.sort((p,q)=>p.a-q.a)}
const LH_LIST=lhList();
function lhToday(){const n=lhNow();return Date.UTC(n.getFullYear(),n.getMonth(),n.getDate())/864e5}
const lhCur=()=>{const t=lhToday();return LH_LIST.find(e=>t>=e.a&&t<=e.b)||null};
const lhNext=()=>{const t=lhToday();return LH_LIST.find(e=>e.a>t)||null};
const LH={open:0};
// tiến độ: S.lh={k:'tet2027',n:{catch:2,...},got:0}
function lhSt(){const e=lhCur();if(!e||!S)return null;const k=e.id+e.y;if(!S.lh||S.lh.k!==k)S.lh={k,n:{},got:0,b:LH_DD?{}:{plant:S.st&&S.st.plant|0,fish:S.st&&S.st.fish|0}};return S.lh}
function lhAdd(t,v,max){const s=lhSt();if(!s||s.got)return;const n=s.n;n[t]=max?Math.max(n[t]|0,v|0):(n[t]|0)+(v||1)}
function lhVal(t){const s=lhSt();if(!s)return 0;if(!LH_DD&&(t==='plant'||t==='fish'))return Math.max(0,(S.st[t]|0)-(s.b[t]|0));return s.n[t]|0}
// đếm việc
if(LH_DD){const f=missAdd;missAdd=function(t,k,n){const r=f.apply(this,arguments);try{if(t==='catch'){lhAdd('catch');if(typeof isNight==='function'&&isNight())lhAdd('night')}
  else if(t==='treasure')lhAdd('treasure');else if(t==='scan'&&k!=='all')lhAdd('scan');else if(t==='depth')lhAdd('depth',n,1)}catch(e){}return r}}
{const f=lbDo;lbDo=async function(kind,a){const r=await f.apply(this,arguments);try{if(kind==='put'&&!LBB.err)lhAdd('put')}catch(e){}return r}}
// quà
function lhGive(){const e=lhCur(),s=lhSt();if(!e||!s||s.got)return;const E=LH_EV[e.id],T=E[LBX.game];if(!T.every(([t,n])=>lhVal(t)>=n))return;
 if(LH_DD){S.lhDeco=S.lhDeco||{};S.lhDeco[e.id]=1;S.lhLast=e.id}
 else{const got=[];for(const[k,n]of E.gift.vq){if(!addItem(k,n)){for(const[k2,n2]of got)takeItem(k2,n2);toast('Túi đầy, dọn bớt rồi nhận quà.','bad');return}got.push([k,n])}}
 s.got=1;save();toast('Nhận quà '+E.n+': '+(LH_DD?E.gift.dd:E.gift.vq.map(([k,n])=>n+' '+ITEMS[k].n.toLowerCase()).join(', '))+'.','lv');sfx('lv');try{ui.draw()}catch(x){}}
// giao diện: dòng ngắn trong Hồ sơ, bấm Xem để mở chi tiết
const lhB=(a,t,dis)=>`<button class="${LH_DD?'b':'sb'} lhb" data-lh="${a}" ${dis?'disabled':''}>${t}</button>`;
function lhStrip(){const e=lhCur();if(!e)return'';const E=LH_EV[e.id],s=lhSt(),ok=E[LBX.game].filter(([k,n])=>lhVal(k)>=n).length;
 return`<button class="${LH_DD?'b':'sb'} lht0${LH.open?' on':''}" data-lh="${LH.open?'back':'open'}">${E.s} ${s.got?'xong':ok+'/3'}</button>`}
function lhRows(){const e=lhCur();if(!e){LH.open=0;return''}const E=LH_EV[e.id],T=E[LBX.game],s=lhSt(),all=T.every(([k,n])=>lhVal(k)>=n);
 const rows=T.map(([k,n,lab])=>{const v=Math.min(n,lhVal(k));return`<div class="lhr"><span>${lab}</span><i><b style="width:${v/n*100}%"></b></i><small>${v>=n?'Xong':v+'/'+n}</small></div>`}).join('');
 const gift=LH_DD?E.gift.dd:E.gift.vq.map(([k,n])=>n+' '+ITEMS[k].n.toLowerCase()).join(', ');
 return`<div class="lhd"><div class="lhh"><b>${E.n}</b><span class="dim">${E.d}</span></div>${rows}
 <div class="row lhg"><span>Quà: <b>${gift}</b></span>${s.got?'<span class="dim">Đã nhận</span>':lhB('give','Nhận quà',!all)}${lhB('back','Quay lại')}</div>
 <p class="dim lhn">Việc gửi đồ tính khi gửi thành công sang ${LH_DD?'Vườn Quê':'Deep Diver'}. Quà chỉ để trang trí.</p></div>`}
const lhInto=h=>{const t=lhStrip();h=h.replace(/(<div class="row lbseg">[\s\S]*?)(<\/div>)/,'$1'+t+'$2');if(LH.open&&lhCur())h=h.replace(/(<div class="row lbseg">[\s\S]*?<\/div>)[\s\S]*$/,'$1'+lhRows());return h};
if(LH_DD){const f=langRows;langRows=function(){const h=f();return LBB.v?h:lhInto(h)}}
else{const f=PANELS.benthuyen;PANELS.benthuyen=(...a)=>{const r=f(...a);if(!LBB.v)r[1]=lhInto(r[1]);return r}}
document.addEventListener('click',e=>{const b=e.target.closest('#pn [data-lh]');if(!b||b.disabled)return;e.stopPropagation();const k=b.dataset.lh;sfx('ui');
 if(k==='open')LH.open=1;else if(k==='back')LH.open=0;else if(k==='give')return lhGive();ui.draw()},true);
// Deep Diver: trang trí căn cứ trong mùa hội và mãi sau khi nhận quà
if(LH_DD&&typeof drawBase==='function'){const f=drawBase;drawBase=function(x,cx,cy,sy){f(x,cx,cy,sy);try{if(W.zone!=='reef')return;const e=lhCur(),D=S.lhDeco||{};
  const pick=e?e.id:(S.lhLast&&D[S.lhLast]?S.lhLast:null);if(!pick)return;const on=id=>id===pick;const wy=WL*T-cy,gy=3*T-cy;
  const rope=(c)=>{for(let X=130;X<=370;X+=2){const yy=wy-30+Math.round(Math.sin((X-130)/240*Math.PI)*6);x.fillStyle='#3a2a1a';x.fillRect(X-cx,yy,2,1)}};
  rope();if(on('caungu')){const C=['#e84a3a','#f8d040','#3ac87a','#3a8ae8','#e86ac8'];for(let i=0;i<12;i++){const X=136+i*20,yy=wy-30+Math.round(Math.sin((X-130)/240*Math.PI)*6)+1;x.fillStyle=C[i%5];x.beginPath();x.moveTo(X-cx,yy);x.lineTo(X-cx+8,yy);x.lineTo(X-cx+4,yy+8);x.fill()}}
  const lantern=(X,yy,c,star)=>{if(star){x.fillStyle=c;x.beginPath();for(let i=0;i<10;i++){const r=i%2?2.4:5.5,a=-Math.PI/2+i*Math.PI/5;x.lineTo(X-cx+Math.cos(a)*r,yy+5+Math.sin(a)*r)}x.fill()}else{x.fillStyle='#f8c040';x.fillRect(X-cx-1,yy,3,1);x.fillStyle=c;x.fillRect(X-cx-3,yy+1,7,7);x.fillStyle='#ff8a6a';x.fillRect(X-cx-2,yy+2,1,5);x.fillStyle='#f8c040';x.fillRect(X-cx-1,yy+8,3,2)}
   if(typeof isNight==='function'&&isNight()){x.save();x.globalCompositeOperation='lighter';x.globalAlpha=.5;x.drawImage(glowSprite(),X-cx-12,yy-7,24,24);x.restore()}};
  if(on('tet')){for(let i=0;i<6;i++){const X=150+i*40,yy=wy-28+Math.round(Math.sin((X-130)/240*Math.PI)*6);x.fillStyle='#3a2a1a';x.fillRect(X-cx,yy-3,1,4);lantern(X,yy,'#d82a2a')}}
  if(on('trungthu')){for(let i=0;i<5;i++){const X=165+i*48,yy=wy-26+Math.round(Math.sin((X-130)/240*Math.PI)*6);x.fillStyle='#3a2a1a';x.fillRect(X-cx,yy-4,1,4);lantern(X,yy,i%2?'#f8d040':'#e8603a',1)}}
 }catch(err){}}}
setInterval(()=>{try{if(typeof S!=='undefined'&&S)lhSt()}catch(e){}},4000);
