'use strict';
// ================= NHIỆM VỤ ẨN TRÊN BẢNG NHIỆM VỤ =================
// Chuỗi ẩn đã kích hoạt (Lữ Khách Không Tên, nghề ẩn đã thức tỉnh, lối Thần Thoại sau khi bù nhìn mở lời, Chân Danh)
// hiện ở tab Nhiệm vụ, ngay dưới Nhiệm vụ chính. Chuỗi chưa kích hoạt vẫn giữ bí mật.
function hidQ(){const Q=[];if(!S)return Q;
 // Lữ Khách Không Tên
 try{const h=hxS(),n=h.g.length;if(h.st>0||n>0){
  const step=['Tìm 2 Ấn Ký rồi về làng lúc đêm xuống, tìm người đứng ở rìa làng.','Linh Vũ cấp 10 và 4 Ấn Ký, rồi tìm Lữ Khách lúc đêm.',h.mirQ?'Hạ Bóng Của Chính Ngươi ngoài cánh đồng, lúc đêm.':'Tìm 6 Ấn Ký, rồi gặp Lữ Khách.','Có 9 Ấn Ký và hạ Kẻ Nuốt Bình Minh, rồi gặp Lữ Khách.','Tìm Ấn Ký cuối cùng giữa Tâm Cổng.','Đã hoàn thành. Lữ Khách tên là Sơ Minh.'][Math.min(5,h.st)];
  Q.push({n:'Lữ Khách Không Tên · bước '+Math.min(6,h.st+1)+'/6',o:step,p:n+'/10 Ấn',done:h.st>=5})}}catch(e){}
 // nghề ẩn đã thức tỉnh, chờ chuyển chức
 try{const J=S.jobs||{};for(const k of jobList())if(J[k]){const I=jobInfo(k);Q.push({n:'Chuyển chức · '+I.n,o:'Đã đủ điều kiện. Mở Hệ Thống (C) → Bí Ẩn để chuyển chức.',p:'',done:0})}}catch(e){}
 // lối Thần Thoại (bù nhìn đã chỉ đường)
 try{const m=S.my;if(m&&m.wh&&m.wh.dumH){const b=myBase(),M=MYJ[b];if(M){
  if(m.ok[M.k])Q.push({n:'Thần Thoại · '+M.n,o:'Đã tiếp nhận.',p:'',done:1});
  else{const T=(typeof DTR_TIP!=='undefined'&&DTR_TIP[b])||['',''],nd=m[M.need[0]]||0;
   const G6=[[S.lv>=MY_LV,'Đạt cấp '+MY_LV+' (hiện '+S.lv+').'],[m.dum>=MY_C.dum,'Đánh bù nhìn '+m.dum+'/'+MY_C.dum+' đòn.'],[m.tree>=MY_C.tree,'Đốn ngã cây '+m.tree+'/'+MY_C.tree+'.'],
    [m.soul>=MY_C.soul,'Săn linh hồn (hồn ma ban đêm, Hồn Lạc) '+m.soul+'/'+MY_C.soul+'.'],[mtS().length>=1,'Thuần phục 1 thú cưỡi hoang dã.'],[nd>=M.need[1],T[0]+' ('+Math.min(nd,M.need[1])+'/'+M.need[1]+')']];
   const ok=G6.filter(g=>g[0]).length,nx=G6.find(g=>!g[0]);
   Q.push({n:'Thần Thoại · '+M.n,o:nx?nx[1]:'Đủ điều kiện. Chờ khoảnh khắc: '+T[1],p:ok+'/6',done:0})}}}}catch(e){}
 // Chân Danh
 try{if(typeof cdJ==='function'){const J=cdJ();if(J){const n=cdN();Q.push({n:'Chân Danh · '+J.n,o:n>=CD_MAX?'Sách Vô Cực đã đầy Danh Ấn.':'Hạ trùm Vô Cực Giới để khắc thêm Danh Ấn.',p:n+'/'+CD_MAX,done:n>=CD_MAX})}}}catch(e){}
 return Q}
function hidQHtml(){const Q=hidQ();if(!Q.length)return'';
 return'<h4>NHIỆM VỤ ẨN</h4><div class="ql">'+Q.map(q=>`<div class="qi secret ${q.done?'done':'cur'}"><span class="mk">${q.done?'✓':'!'}</span><div><b>${esc(q.n)}</b><span class="qo">${esc(q.o)}</span></div><small>${esc(q.p)}</small></div>`).join('')+'</div>'}
{const _r=renderSys;renderSys=function(){const r=_r.apply(this,arguments);try{if(sysTab==='quests'){const box=$('#sysc'),h=hidQHtml();if(box&&h){box.insertAdjacentHTML('afterbegin',h)}}}catch(e){}return r}}
{const st=document.createElement('style');st.textContent='.qi .qo{display:block;font-size:.86em;color:#8fb3c9;line-height:1.25}';document.head.appendChild(st)}
// khung nhiệm vụ trên màn hình chơi: thêm nhiệm vụ ẩn đang làm (1 nhiệm vụ; điện thoại chỉ ghi tên + tiến độ), cập nhật mỗi 0,5 giây
{const _t=tickQuest;tickQuest=function(){const r=_t.apply(this,arguments);try{const el=$('#quest');if(!el)return r;const now=performance.now();
 if(el.querySelector('.hqb')&&now-(tickQuest.hT||0)<500)return r;tickQuest.hT=now;
 const Q=hidQ().filter(q=>!q.done).slice(0,1),sm=coarse||innerHeight<520,k=Q.map(q=>q.n+q.o+q.p).join('|');let b=el.querySelector('.hqb');
 if(!Q.length){if(b)b.remove();return r}if(b&&b.dataset.k===k)return r;
 const h=Q.map(q=>`<div class="qn hqn">${esc(q.n)}${sm&&q.p?' · '+esc(q.p):''}</div>${sm?'':`<div class="qo">${esc(q.o)}</div>`}${!sm&&q.p?`<span class="qp">${esc(q.p)}</span>`:''}`).join('');
 if(!b){b=document.createElement('div');b.className='hqb';const dl=el.querySelector('.dl');dl?el.insertBefore(b,dl):el.appendChild(b)}b.dataset.k=k;b.innerHTML='<h4>NHIỆM VỤ ẨN</h4>'+h}catch(e){}return r}}
{const st=document.createElement('style');st.textContent='#quest .hqb h4{color:#c9a8ff}#quest .hqn{color:#e4d4ff}';document.head.appendChild(st)}
