'use strict';
// ================= BÁC SĨ MUA THẢO DƯỢC Ở QUẦY → CHẾ THUỐC XỊN =================
// Chiều tối (sau giờ trạm xá đóng cửa) Bác sĩ Hạnh ghé quầy của bạn mua thảo dược. Bà trả giá hậu.
// Thảo dược gom vào kho của trạm xá. Đủ đúng nguyên liệu của bài thuốc thì đêm đó bà chế thuốc, sáng hôm sau bán ở Trạm xá.
const HERB=['gunggio','lalot','rauma','hoamua','namhuong','linhchi','thatdiep','samnl','tramhuong','lanhai'].filter(k=>ITEMS[k]);
const BAI=[
 {id:'caogung',n:'Cao gừng ấm',need:{gunggio:3,lalot:2},price:150,d:'Khỏi cảm, 3 ngày đề kháng lạnh gấp đôi'},
 {id:'bolinhchi',n:'Thuốc bổ linh chi',need:{linhchi:2,rauma:3},price:600,d:'Tăng 10 sức tối đa vĩnh viễn (tối đa 5 lọ)'},
 {id:'samhoan',n:'Sâm hoàn thất diệp',need:{samnl:1,thatdiep:1,namhuong:2},price:1500,d:'Tăng 20 sức tối đa, đề kháng lạnh thêm 20% vĩnh viễn (tối đa 2 viên)'}];
for(const B of BAI)ITEMS[B.id]={n:B.n,t:'use',price:Math.round(B.price/2),d:B.d+'. Bác sĩ Hạnh chế từ thảo dược bạn bán.'};
const tdS=()=>(S.td=S.td||{kho:{},sp:{},lc:0,sh:0,dk:-1});
// ---- đề kháng: nâng ngưỡng bị cảm
const tdRes=()=>{const T=tdS();return Math.min(.75,(T.dk>=S.days?.5:0)+T.sh*.2)};
{const f=cuCatch;cuCatch=function(...a){if((S.lanh||0)<CU_LANH/(1-tdRes()))return;return f.apply(this,a)}}
{const f=emaxCalc;emaxCalc=function(){const T=S&&S.td;return f()+(T?T.lc*10+T.sh*20:0)}}
{const f=useItem;useItem=function(it,m,tx,ty,o){const B=it&&BAI.find(b=>b.id===it.id);if(!B)return f.apply(this,arguments);const T=tdS();G.swing=.2;
 if(B.id==='caogung'){takeItem(B.id,1);sfx('eat');T.dk=S.days+2;if(S.cam)cuCure('Cao gừng nóng ran, khỏi cảm rồi!');else toast('Người ấm hẳn. 3 ngày tới khó bị cảm.');S.lanh=0;return}
 if(B.id==='bolinhchi'){if(T.lc>=5){toast('Uống đủ 5 lọ rồi, thêm nữa không tác dụng.');return}takeItem(B.id,1);T.lc++;S.emax=emaxCalc();S.energy=S.emax;sfx('lv');toast('Khỏe ra! Sức tối đa +10 ('+T.lc+'/5).','lv');return}
 if(T.sh>=2){toast('Uống đủ 2 viên rồi.');return}takeItem(B.id,1);T.sh++;S.emax=emaxCalc();S.energy=S.emax;if(S.cam)cuCure('Khỏi cảm rồi.');sfx('lv');toast('Sức tối đa +20, đề kháng lạnh +20% ('+T.sh+'/2).','lv')}}

// ---- Bác sĩ Hạnh làm khách của quầy
KH.bshanh={n:BS.n,look:BS.look,like:[],gen:1.3,keo:.3,q:4,
 hi:['Chào con, có thảo dược không? Cô mua về chế thuốc.','Trạm xá đóng cửa rồi, cô ghé coi chút.'],ok:['Hàng tốt đó con. Cô lấy hết.','Phơi khéo ghê, cô mua.'],
 dat:['Giá này thì trạm xá không kham nổi con ơi.','Mắc quá, để cô lên rừng tự hái.'],tra:['Thuốc để chữa bệnh cho bà con, bớt cho cô chút nha.','Cô trả nhiêu đây được không con?'],
 up:['Thôi được, cô thêm.','Con khéo nói ghê, cô thêm cho.'],bo:['Thôi để bữa khác.','Cô về trạm xá đây.'],
 chat:['Gừng gió với lá lốt nấu cao thì trị cảm hay lắm.','Linh chi phải đủ tuổi mới tốt. Con kiếm được thì để dành cho cô.','Sâm núi với thất diệp nhất chi là thuốc quý, hiếm lắm.']};
const tdOnStall=()=>qStalls().some(b=>qSlots(b.id).some(s=>s&&HERB.includes(s.id)));
{const f=khPlan;khPlan=function(){const P=f();try{if(!P.L.some(e=>e.k==='bshanh')&&hour()<17.6&&tdOnStall()){P.L.push({k:'bshanh',h:Math.max(hour(),17.1+Math.random()*.4),on:0});P.L.sort((a,b)=>a.h-b.h)}}catch(e){}return P}}
{const f=khSpawn;khSpawn=function(e){f(e);if(e.k!=='bshanh')return;const k=G.kh[G.kh.length-1];const p=[TX()+2,TY()+3];k.x=p[0]+.5;k.y=p[1]+.8;k.todo=0;k.visit=1;k.st='dao';khNext(k)}}
{const f=khChoose;khChoose=function(k){if(k.k!=='bshanh')return f(k);const T=tdS();let best=null,bs=-1;
 for(const b of qStalls())qSlots(b.id).forEach((s,i)=>{if(!s||!HERB.includes(s.id))return;const want=BAI.some(B=>B.need[s.id]&&(T.kho[s.id]||0)<B.need[s.id]*2)?1.5:1;const sc=want*qFair(s.id)/Math.max(1,s.p);if(sc>bs){bs=sc;best={b,i}}});return best}}
{const f=khSell;khSell=function(k,s,p,n,happy){const id=s.id;f(k,s,p,n,happy);if(k.k==='bshanh'&&HERB.includes(id)){const T=tdS();T.kho[id]=(T.kho[id]||0)+n}}}
// ---- đêm chế thuốc
{const f=sleep;sleep=function(...a){const r=f.apply(this,a);try{const T=tdS(),made=[];for(const B of BAI){let n=0;while(n<2&&Object.entries(B.need).every(([i,q])=>(T.kho[i]||0)>=q)){for(const[i,q]of Object.entries(B.need))T.kho[i]-=q;T.sp[B.id]=(T.sp[B.id]||0)+1;n++}if(n)made.push(n+' '+B.n.toLowerCase())}
 if(made.length&&S.summary)S.summary.notes.push('Bác sĩ Hạnh chế được '+made.join(', ')+' từ thảo dược của bạn.')}catch(e){}return r}}
// ---- bảng trạm xá: thêm kho thảo dược và thuốc xịn
{const f=PANELS.tramxa;PANELS.tramxa=()=>{const r=f(),T=tdS();
 const rows=BAI.map(B=>{const st=T.sp[B.id]||0,need=Object.entries(B.need).map(([i,q])=>`<span class="wn ${(T.kho[i]||0)>=q?'g':''}">${img(i,'xs')}${esc(ITEMS[i].n)} ${Math.min(q,T.kho[i]||0)}/${q}</span>`).join(' · ');
  return`<div class="sr tdr">${img(B.id)}<div><b>${B.n}</b><small>${st?B.d:need}</small></div><button class="sb" data-td="${B.id}" ${st&&S.gold>=B.price?'':'disabled'}>${st?fmt(B.price)+'đ · còn '+st:'Thiếu'}</button></div>`}).join('');
 r[1]+=`<div class="tdh">Bán thảo dược ở quầy, chiều tối cô ghé mua</div>${rows}`;r[2]=1;return r}}
$('#pn').addEventListener('click',e=>{if(PN!=='tramxa')return;const t=e.target.closest('[data-td]');if(!t||t.disabled)return;const B=BAI.find(b=>b.id===t.dataset.td),T=tdS();
 if(!B||!(T.sp[B.id]>0)||S.gold<B.price)return;if(!addItem(B.id,1)){toast('Túi đầy rồi.');return}S.gold-=B.price;T.sp[B.id]--;sfx('coin');toast('Đã mua '+B.n+'.');save();ui.draw()});
{const st=document.createElement('style');st.textContent='.tdh{font-size:11px;opacity:.75;margin:4px 0 2px;text-align:center}.tdr small .g{color:#2e8a2a;font-weight:700}.tdr{padding:2px 0}';document.head.appendChild(st)}
// ---- biểu tượng
{const f=drawIcon;drawIcon=function(x,k,X,Y,Sz){const B=BAI.find(b=>b.id===k);if(!B)return f(x,k,X,Y,Sz);x.save();x.translate(X,Y);x.scale(Sz/16,Sz/16);
 if(k==='caogung'){P(x,3,5,10,9,'#8a5a2c');P(x,4,6,8,7,'#c88a3a');P(x,3,4,10,2,'#5a3a1c');P(x,5,8,6,3,'#ffd23f')}
 else if(k==='bolinhchi'){P(x,6,1,4,2,'#d8d4cc');P(x,5,3,6,1,'#6a3a1a');P(x,4,4,8,10,'#5a2a6a');P(x,5,5,6,8,'#7a3a8a');P(x,5,8,6,3,'#c8402a');P(x,7,7,2,1,'#ffd0a0')}
 else{x.fillStyle='#c89a3a';x.beginPath();x.arc(8,9,5,0,7);x.fill();x.fillStyle='#ffe08a';x.beginPath();x.arc(7,8,2.2,0,7);x.fill();P(x,3,13,10,2,'#8a2a1a')}
 x.restore()}}
