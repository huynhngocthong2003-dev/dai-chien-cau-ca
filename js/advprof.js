'use strict';
// ================= HỒ SƠ 10 NHÀ THÁM HIỂM (theo bản thiết kế AI Adventurers) =================
// Giữ nguyên tên teen; mỗi người mang tính cách, sở thích, hành vi, nhánh phát triển và lịch hoạt động riêng của một hồ sơ trong bản thiết kế.
// Nhánh dùng đúng nhánh có trong game (thức tỉnh nhánh từ Lv20, như người chơi). Không ai có chức nghiệp ẩn.
// Mọi lựa chọn "ngẫu nhiên" về nơi chốn/hoạt động đều tính từ đồng hồ chung → người chơi nào cũng thấy giống nhau.
const AVP={
 tisun:   {c:'knight',br:'kcrus',     vt:'Thủ hộ',     tc:'Chính trực, trách nhiệm', th:'Săn trùm, bảo vệ đồng đội', hv:'Đi đầu, lao vào cứu người đang gặp nguy',ai:'Chuyên gia',p:'tot', soc:.8,
  hrs:[[6,23]],town:.12,
  say:['Đứng sau lưng tui nè, tui đỡ cho!','Ai bị quái rượt thì la lên nha!','Hôm nay phải hạ con trùm đó mới chịu!'],rival:'Trùm khu này để tui hạ trước nha, đừng giành!'},
 gaubong: {c:'archer',br:'sniper',    vt:'Tầm xa',     tc:'Bình tĩnh, cẩn thận',     th:'Farm quái, săn nguyên liệu', hv:'Luôn giữ khoảng cách, chọn chỗ đứng an toàn',ai:'Nâng cao',p:'ngau',soc:.5,
  hrs:[[8,14],[19,27]],town:.1,
  say:['Đừng đứng chắn tầm bắn nha.','Còn thiếu ba cục nguyên liệu nữa thôi…','Bình tĩnh, nhắm kỹ rồi hẵng bắn.'],rival:'Nghe nói bồ bắn cũng được. Thi coi ai hạ trùm trước?'},
 bodau:   {c:'barb',  br:'kimchien',  vt:'Cận chiến',  tc:'Nóng tính, gan lì',       th:'Trùm mạnh, quái cấp cao',   hv:'Ưu tiên tấn công, gần như không bỏ chạy',ai:'Nâng cao',p:'hang',soc:.6,
  hrs:[[12,28]],town:.06,lvA:1,
  say:['Quái yếu quá, có con nào to hơn không?!','Chạy? Từ điển tui không có chữ đó!','Rìu tui đói rồi nè!'],rival:'Bồ lên cấp nhanh ghê ha. Con trùm kế tiếp là của tui!'},
 meomap:  {c:'rogue', br:'shadow',    vt:'Ẩn nấp',     tc:'Ít nói, độc lập',          th:'Quái tinh anh, nhiệm vụ bí mật',hv:'Đi đường vòng, phục kích mục tiêu',ai:'Nâng cao',p:'ngau',soc:.3,
  hrs:[[10,26]],town:.08,wide:1,
  say:['…','Suỵt. Có con tinh anh gần đây.','Tui đi đường tắt, gặp sau.'],rival:'…Con tinh anh đó, tui thấy trước.'},
 banhbao: {c:'mage',  br:'bangsuong', vt:'Nguyên tố',  tc:'Ham học hỏi',              th:'Khám phá nguyên tố, phụ bản',hv:'Hay thử chiêu mới và kết hợp nguyên tố',ai:'Cơ bản',p:'loi', soc:.75,
  hrs:[[7,23]],town:.15,
  say:['Thử ghép băng với lửa coi sao… ủa nổ rồi?','Nguyên tố thứ bảy có thật không ta?','Chiêu này tui mới học, coi nè!'],rival:'Bồ biết nguyên tố gì chưa? Tui biết nhiều hơn đó nha!'},
 susu:    {c:'cleric',br:'warden',    vt:'Hỗ trợ',     tc:'Dịu dàng, vị tha',         th:'Hỗ trợ, cứu người',         hv:'Ưu tiên hồi máu và bảo vệ đồng đội',ai:'Chuyên gia',p:'tot', soc:.9,
  hrs:[[6,19]],town:.15,heal:1,
  say:['Ai bị thương thì lại đây mình hồi cho.','Đừng liều quá nha…','Có mình ở đây rồi, không sao đâu.'],rival:''},
 cutun:   {c:'knight',br:'kguard',    vt:'Phòng thủ',  tc:'Kỷ luật, thực tế',         th:'Phụ bản, nhiệm vụ nhóm',    hv:'Đánh giá rủi ro trước khi lao vào trận',ai:'Chuyên gia',p:'ngau',soc:.65,
  hrs:[[11,24]],town:.1,risk:1,
  say:['Khoan, đếm quái trước đã.','Đội hình chưa đủ thì đừng đụng trùm.','Kế hoạch là: tui đỡ, mấy bồ đánh.'],rival:'Bồ đánh liều quá. Coi tui đánh chuẩn bài nè.'},
 chethai: {c:'mage',  br:'daidia',    vt:'Nghề phụ',   tc:'Thực dụng, tò mò',         th:'Thu thập, chế tạo, buôn bán',hv:'Hay ghé làng và các thương nhân',ai:'Cơ bản',p:'loi', soc:.6,
  hrs:[[7,19]],town:.55,
  say:['Cục quặng này bán được bao nhiêu ta?','Đổi đồ hông? Giá hữu nghị!','Chế tạo xong món này là giàu to!'],rival:'Tui sắp chế được món xịn hơn đồ bồ đang mặc đó!'},
 khoailang:{c:'archer',br:'ranger',   vt:'Khám phá',   tc:'Tự do, thích phiêu lưu',   th:'Thuần thú, tìm vùng đất mới',hv:'Hay đi lệch khỏi đường chính',ai:'Nâng cao',p:'loi', soc:.7,
  hrs:[[9,21]],town:.05,wide:1,roam:1,
  say:['Bên kia có gì vậy ta? Đi coi thử!','Con thú kia dễ thương ghê, bắt về nuôi!','Lạc đường nữa rồi… mà vui!'],rival:'Tui sắp thuần được con thú hiếm nhất vùng này nha!'},
 mituot:  {c:'rogue', br:'phongsat',  vt:'Săn bí mật', tc:'Bí ẩn, tham vọng',         th:'Trùm ẩn, vật phẩm hiếm',    hv:'Có thể tự rời nhóm để điều tra dấu vết',ai:'Nâng cao',p:'ngau',soc:.35,
  hrs:[[19,29]],town:.04,lvA:1,sneak:1,
  say:['Có dấu vết lạ quanh đây…','Trùm ẩn không tự hiện đâu, phải tìm.','Đêm xuống mới là lúc săn.'],rival:'Bồ chưa biết con trùm ẩn ở đâu đúng không? Tui biết.'}};
// áp hồ sơ vào dữ liệu nhân vật (lớp, lịch online, độ thân thiện, kiểu lời thoại)
for(const a of AV){const q=AVP[a.id];if(!q)continue;a.c=q.c;a.hrs=q.hrs;a.soc=q.soc;a.p=q.p}
const avBr=(a,lv)=>{const q=AVP[a.id];if(!q||lv<JT2_LV)return null;const J=(typeof JOBS!=='undefined'&&JOBS[q.br])||(typeof BRANCH!=='undefined'&&BRANCH[q.br]);return J?{k:q.br,n:J.n}:null};
const avBrN=a=>{const q=AVP[a.id],J=q&&((typeof JOBS!=='undefined'&&JOBS[q.br])||(typeof BRANCH!=='undefined'&&BRANCH[q.br]));return J?J.n:''};
// ---- lịch hoạt động: mỗi khung 30 phút là "ghé làng" hoặc "đi farm" ----
const avTown=(a,t)=>avH(a.id,Math.floor(t/AVS_BLK),'town')<((AVP[a.id]||{}).town||.1);
// đi farm: khu vực theo tính cách (ham trùm → vùng cao nhất; khám phá → hay đi vùng lạ; còn lại như cũ)
{const _r=avRegAt;avRegAt=function(a,t){const q=AVP[a.id]||{};const blk=Math.floor(t/AVS_BLK),lv=avGLv(a,t),L=avRL();let b=0;for(let i=0;i<L.length;i++)if(L[i][0]<=lv+2&&L[i][1]<900)b=i;
 if(avTown(a,t))return Math.max(0,b-Math.floor(avH(a.id,blk,'tw')*2));
 if(q.lvA)return b;
 if(q.roam&&avH(a.id,blk,'rm')<.5)return Math.floor(avH(a.id,blk,'rv')*(b+1));
 return _r(a,t)}}
// điểm đi: trong làng thì loanh quanh làng; người đi đường vòng/khám phá thì đi xa hơn
{const _w=avWp;avWp=function(id,rid,i){const a=AVM[id],q=AVP[id]||{};const t=i*AVS_SEG;
 if(a&&avTown(a,t)&&VEND>400)return{x:200+avH(id,rid,'tx',i)*(VEND-380),y:TOP+30+avH(id,rid,'ty',i)*(BOT-TOP-60)};
 const p=_w(id,rid,i);if(q.wide){const c=avCenter(id,rid,t);p.x=clamp(c+(avH(id,rid,'w',i)-.5)*1100,160,ARENA[0]-220)}return p}}
// ---- hành vi trong trận (áp cho người trong tổ đội của bạn) ----
const avBossNear=()=>G.foes.find(f=>!f.dead&&FOES[f.type].boss&&f.mode!=='idle'&&Dd(f,P)<700);
{const _u=avU;avU=function(dt){_u(dt);if(!G.av||mode!=='play')return;const t=avNow();
 for(const o of G.av){const q=AVP[o.id];if(!q)continue;const a=AVM[o.id],inP=avParty.includes(o.id);o.pfT=(o.pfT||0)-dt;
  if(inP&&o.pfT<=0){o.pfT=.8;
   const boss=avBossNear();
   // Tí Sún / Cu Tũn: giữ quái đang đánh bạn (đứng giữa bạn và quái)
   if(q.c==='knight'){const L=avFoesNear(P,240,0).filter(f=>f.atkT>0||f.aggro>0).sort((x,y)=>Dd(x,P)-Dd(y,P));if(L[0])o.tgt=L[0];else if(boss)o.tgt=boss}
   // Bơ Đậu / Mít Ướt: lao vào trùm trước tiên
   else if(q.lvA&&boss)o.tgt=boss;
   // Mèo Mập / Mít Ướt: ưu tiên quái tinh anh
   if(q.c==='rogue'&&!boss){const e=avFoesNear(P,420,0).find(f=>f.elite||f.tier);if(e)o.tgt=e}
   // Su Su: hồi máu sớm hơn (dưới 75%) cho bạn
   if(q.heal&&!P.dead&&P.hp<D.hp*.75&&(o.hcd=(o.hcd||0)-.8)<=0&&Dd(o,P)<460){o.hcd=rand(6,8);const h=Math.round(D.hp*.05);P.hp=Math.min(D.hp,P.hp+h);num(P.x,P.y-96,'+'+h,'heal');sparkRise(P.x,P.y,'#c8ffd8',12);o.cast={p0:0,t0:G.t,ty:'raise'};if(Math.random()<.4)avSay(o,avPick(AVL.heal))}
   // Cu Tũn: thấy trùm mà đội yếu thì nhắc lùi lại
   if(q.risk&&boss&&!o.rkSaid&&P.hp<D.hp*.4){o.rkSaid=1;avSay(o,'Máu thấp rồi, lùi lại hồi máu đã!',1)}
   // Mít Ướt: thỉnh thoảng tự rời nhóm đi điều tra dấu vết (không bỏ giữa trận trùm)
   if(q.sneak&&!boss&&o.ptT&&o.ptT-G.t>200&&avH(o.id,Math.floor(t/60),'sn')<.05){o.ptT=G.t+3;avSay(o,'Tui thấy dấu vết lạ, đi điều tra chút nha. Hẹn gặp lại!',1)}}
  // lời thoại riêng khi ở gần bạn
  if(!inP&&Dd(o,P)<300&&G.t-(o.chatT||-99)>rand(22,40)){const m=avM(o.id);const rv=q.rival&&Math.abs(m.lv-S.lv)<=8&&avH(o.id,Math.floor(t/600),'rv')<.35;avSay(o,rv?q.rival:avPick(q.say))}
  else if(inP&&G.t-(o.chatT||-99)>rand(45,80)&&Math.random()<dt*.2)avSay(o,avPick(q.say))}}}
// Tí Sún thấy bạn đánh trùm một mình mà máu thấp → chủ động xin vào nhóm (không tự chen vào khi chưa được đồng ý)
{const _iv=avInviteU;avInviteU=function(dt){const s=avS().set;
 if(!avInv&&s.inv&&avParty.length<s.max&&!P.dead&&P.hp<D.hp*.45&&avBossNear()){const o=G.av.find(o=>AVP[o.id]&&AVP[o.id].c==='knight'&&!avParty.includes(o.id)&&Dd(o,P)<700);
  const m=o&&avM(o.id);if(o&&Date.now()-(m.li||0)>3*6e4){m.li=Date.now();avInv=o.id;avInvT=10;avSay(o,'Bồ đang gặp nguy! Cho tui vào nhóm đỡ đòn nha?',1);avInvShow(o);sfx('ting');return}}
 return _iv.apply(this,arguments)}}
// ngoại hình: từ Lv20 mặc áo theo nhánh (giống người chơi đã thức tỉnh nhánh)
{const _d=avDraw;avDraw=function(c,o){const a=o&&AVM[o.id];AVBRJ=a?avBr(a,avM(o.id).lv):null;try{return _d.apply(this,arguments)}finally{AVBRJ=null}}}
let AVBRJ=null;
if(typeof drawChar==='function'){const _dc=drawChar;drawChar=function(c,k,o){if(AVBRJ&&o&&typeof JLOOK!=='undefined'&&JLOOK[AVBRJ.k])o.job=AVBRJ.k;return _dc.apply(this,arguments)}}
{const _pp=avPortrait;avPortrait=function(cv,a){AVBRJ=a?avBr(a,avM(a.id).lv):null;try{return _pp.apply(this,arguments)}finally{AVBRJ=null}}}
// ---- thẻ hồ sơ trong bảng Bạn Đường (chạm vào hàng để xem) ----
{const st=document.createElement('style');st.textContent=`.avcard{position:absolute;inset:8px;z-index:5;display:grid;grid-template-columns:110px 1fr;gap:10px;background:#140d26f2;border-radius:12px;padding:10px 12px;box-shadow:0 0 0 1px #ffffff22,0 8px 30px #0008}
.avcard canvas{width:110px;height:110px;border-radius:10px;background:radial-gradient(#3a2a5a,#140c24)}.avcard h4{margin:0 0 2px;font-size:15px;color:#ffe9c8}.avcard .avk{font-size:11px;color:#c8b8e8;margin-bottom:6px}
.avcard dl{display:grid;grid-template-columns:auto 1fr;gap:3px 8px;margin:0;font-size:11.5px}.avcard dt{color:#a898c8}.avcard dd{margin:0;color:#f0e6ff}.avcard .x{position:absolute;right:8px;top:6px}
.avr{cursor:pointer}`;document.head.appendChild(st)}
function avCard(id){const a=AVM[id],q=AVP[id];if(!a||!q)return;const host=$('#sysc');const m=avM(id),t=avNow(),on=avOnVN(a),r=avRegAt(a,t),br=avBr(a,m.lv);
 host.querySelector('.avcard')?.remove();const d=document.createElement('div');d.className='avcard';
 d.innerHTML=`<canvas width="220" height="220"></canvas><div><button class="sbtn x" data-avx="1">${icSvg('x')}</button><h4>${esc(a.n)}</h4>
 <div class="avk">Lv${m.lv} · ${esc(CLASSES[a.c].n)} · ${esc(q.vt)} · Nhà thám hiểm AI</div>
 <dl><dt>Tính cách</dt><dd>${esc(q.tc)}</dd><dt>Thích</dt><dd>${esc(q.th)}</dd><dt>Hành vi</dt><dd>${esc(q.hv)}</dd>
 <dt>Nhánh</dt><dd>${esc(avBrN(a))}${br?'':' <small>(thức tỉnh ở Lv'+JT2_LV+')</small>'}</dd><dt>Online</dt><dd>${avHrs(a)} (giờ VN)</dd>
 <dt>Lúc này</dt><dd>${on?(avTown(a,t)?'Ghé làng ở ':'Đi farm ở ')+esc(regNm(r)):'Đang nghỉ'}</dd><dt>Thân thiết</dt><dd>${'♥'.repeat(Math.min(10,Math.floor(m.aff)))||'Mới quen'}</dd></dl></div>`;
 host.style.position='relative';host.appendChild(d);avPortrait(d.querySelector('canvas'),a)}
$('#sysc').addEventListener('click',e=>{if(e.target.closest('[data-avx]')){e.target.closest('.avcard')?.remove();return}
 const r=e.target.closest('.avr');if(!r||e.target.closest('button'))return;const cv=r.querySelector('[data-avp]');if(cv)avCard(cv.dataset.avp)});
