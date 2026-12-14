'use strict';
// ================= NHIỆM VỤ ẨN CỦA NHÀ THÁM HIỂM ẢO =================
// Mỗi người ảo theo đuổi con đường nghề ẩn Bậc III của nghề mình, cùng điều kiện như người chơi (jReq trong jobs2.js).
// Tiến độ tăng khi họ hạ quái trước mặt người chơi (ban đêm, tinh anh, hồn ma tính riêng), khi đánh trùm cùng tổ đội,
// và tự tăng theo giờ họ online lúc người chơi không thấy (tối đa 72 giờ bù mỗi lần). Xong thì khoe, nhưng vẫn giữ
// ngoại hình nghề gốc (giới hạn 6 của advent.js).
const AVQ_T={knight:['saint','dragoon'],mage:['necro'],archer:['windsage'],barb:['titan'],rogue:['nightblade'],cleric:['hierarch']};
const avqN=k=>(typeof CLASSES!=='undefined'&&CLASSES[k]&&CLASSES[k].n)||(typeof JOBS!=='undefined'&&JOBS[k]&&JOBS[k].n)||k;
const avqB=k=>(FOES[k]&&FOES[k].n)||'trùm';
// bước riêng: [nhãn, khoá, mục tiêu]
const AVQ_SP={saint:[['Hạ quái','k',800]],necro:[['Hạ hồn ma ban đêm','g',3],['Hạ '+avqB('rootlord'),'b7',1]],dragoon:[['Hạ '+avqB('rootlord'),'b7',1],['Thuần phục thú cưỡi','mt',1]],
 windsage:[['Thuần phục thú cưỡi','mt',1]],titan:[['Hạ quái Tinh anh','e',40]],nightblade:[['Hạ quái ban đêm','n',200]],hierarch:[['Hạ '+avqB('rootlord'),'b7',1]]};
function avqS(id){const a=AVM[id],m=avM(id);if(!a||!m)return null;const L=AVQ_T[a.c];if(!L)return null;
 let q=m.hq;if(!q||!L.includes(q.k)){let h=0;for(const ch of id)h=(h*31+ch.charCodeAt(0))>>>0;q=m.hq={k:L[h%L.length],k0:0,n:0,e:0,g:0,b6:0,b7:0,mt:0,done:0,said:0,t:Date.now()};
  // đã chơi từ trước: tiến độ khởi điểm theo cấp
  const lv=m.lv;q.k0=Math.round(lv*rand(9,16));q.n=Math.round(lv*rand(1.2,3));q.e=Math.round(lv*rand(.25,.6));q.g=lv>=15?Math.floor(rand(0,3)):0;
  q.mt=lv>=12&&Math.random()<.5?1:0;q.b6=lv>=40&&Math.random()<.6?1:0;q.b7=lv>=48&&Math.random()<.55?1:0}
 return q}
function avqSteps(id){const q=avqS(id),m=avM(id);if(!q)return[];const v=k=>k==='k'?q.k0:q[k]||0;
 return[['Chuyển chức Bậc II',m.lv>=JT2_LV?1:0,1,m.lv>=JT2_LV?1:0],['Đạt cấp '+JT3_LV,Math.min(m.lv,JT3_LV),JT3_LV],['Hạ '+avqB('abyss'),q.b6,1],...(AVQ_SP[q.k]||[]).map(([n,k,g])=>[n,Math.min(v(k),g),g])]
  .map(s=>({n:s[0],v:s[1],g:s[2],ok:s[1]>=s[2]}))}
function avqPct(id){const L=avqSteps(id);if(!L.length)return 0;return L.reduce((s,x)=>s+Math.min(1,x.v/x.g),0)/L.length}
// giờ online trong ngày của người ảo (để mô phỏng lúc vắng mặt)
const avqHr=a=>a.hrs.reduce((s,[x,y])=>s+(y-x),0)/24;
function avqSim(id,hrs){const q=avqS(id),a=AVM[id],m=avM(id);if(!q||hrs<=0)return;const h=hrs*avqHr(a);
 q.k0+=Math.round(h*rand(35,70));q.n+=Math.round(h*.35*rand(8,18));q.e+=Math.round(h*rand(.6,2));
 if(m.lv>=15&&q.g<3&&Math.random()<h*.06)q.g++;
 if(m.lv>=12&&!q.mt&&Math.random()<h*.04)q.mt=1;
 if(m.lv>=40&&!q.b6&&Math.random()<h*.05)q.b6=1;
 if(m.lv>=48&&!q.b7&&Math.random()<h*.05)q.b7=1;
 avqCheck(id)}
function avqCatch(){if(!S||typeof AV==='undefined')return;const now=Date.now();for(const a of AV){const q=avqS(a.id);if(!q)continue;const hrs=Math.min(72,(now-(q.t||now))/36e5);if(hrs>=.25){q.t=now;avqSim(a.id,hrs)}}}
// cột mốc: nói ra khi đang ở gần, xong thì báo cho cả vùng
function avqCheck(id){const q=avqS(id),a=AVM[id];if(!q||q.done)return;const p=avqPct(id),o=G&&G.av&&G.av.find(x=>x.id===id),N=avqN(q.k);
 if(avqSteps(id).every(s=>s.ok)){q.done=1;q.said=3;try{ui.sys('<b>'+esc(a.n)+'</b> đã mở khoá nghề ẩn','<b>'+esc(N)+'</b>','secret')}catch(e){}if(o)avSay(o,'Mở khoá '+N+' rồi nè! Ngầu chưa!',1);return}
 const lv=p>=.9?2:p>=.6?1:0;if(lv>q.said){q.said=lv;if(o&&Dd(o,P)<700)avSay(o,lv>=2?'Sắp mở '+N+' rồi, còn chút xíu nữa thôi!':'Nhiệm vụ ẩn '+N+' của tui được hơn nửa rồi nha.',1)}}
// hạ quái trước mặt người chơi
{const _h=avHit;avHit=function(o,f,mul,inP){const was=f&&f.dead;const r=_h.apply(this,arguments);try{if(f&&!was&&f.dead){const q=avqS(o.id);if(q){q.k0++;if(G.sky&&G.sky.d>.38)q.n++;if(f.elite)q.e++;if(f.type==='ghost'&&q.g<3)q.g++;avqCheck(o.id)}}}catch(e){}return r}}
// trùm hạ cùng tổ đội
{const _bk=bossKilled;bossKilled=function(f){const r=_bk.apply(this,arguments);try{for(const id of avParty){const q=avqS(id);if(!q)continue;if(f.type==='abyss')q.b6=1;if(f.type==='rootlord')q.b7=1;avqCheck(id)}}catch(e){}return r}}
// tick: bù giờ vắng mặt + thỉnh thoảng kể tiến độ khi đứng gần
{const _su=secretsU;let T=0,C=30;secretsU=function(dt){_su(dt);if(mode!=='play'||!S||!G||!G.av)return;T-=dt;C-=dt;if(T<=0){T=60;try{avqCatch()}catch(e){}}
 if(C<=0){C=rand(70,140);const o=G.av.find(o=>o.st!=='off'&&Dd(o,P)<300&&!avParty.includes(o.id));if(o&&Math.random()<.45){const q=avqS(o.id);if(q&&!q.done){const nx=avqSteps(o.id).find(s=>!s.ok);if(nx)avSay(o,'Đang cày '+avqN(q.k)+': '+nx.n+(nx.g>1?' '+nx.v+'/'+nx.g:'')+'…')}}}}}
// thẻ hồ sơ: một dòng nhiệm vụ ẩn; danh sách bước gộp vào nút "?" như các dòng chữ dài khác (khung không cuộn)
if(typeof avCard==='function'){const _c=avCard;avCard=function(id){const r=_c.apply(this,arguments);try{const q=avqS(id),d=$('#sysc .avcard dl');if(q&&d){const p=Math.round(avqPct(id)*100);
 const st=avqSteps(id).map(s=>'<span class="'+(s.ok?'ok':'')+'">'+(s.ok?'✓ ':'')+esc(s.n)+(s.g>1&&!s.ok?' '+s.v+'/'+s.g:'')+'</span>').join(' · ');
 d.insertAdjacentHTML('beforeend',`<dt>Nhiệm vụ ẩn</dt><dd><b style="color:${q.done?'#8fe3a8':'#ffd27a'}">${esc(avqN(q.k))}</b> · ${q.done?'Đã mở khoá':p+'%'}<small class="avql">${st}</small></dd>`)}}catch(e){}return r}}
// bảng Bạn Đường: vạch tiến độ dưới mỗi hàng
if(typeof EXTRA_P!=='undefined'&&EXTRA_P.adv){const _p=EXTRA_P.adv;EXTRA_P.adv=function(){try{avqCatch()}catch(e){}let h=_p.apply(this,arguments);
 return h.replace(/<canvas width="80" height="80" data-avp="([a-z]+)"><\/canvas>/g,(s,id)=>{const q=avqS(id);if(!q)return s;const p=q.done?100:Math.round(avqPct(id)*100);return s+`<span class="avqr" title="${esc(avqN(q.k))} ${p}%"><i style="width:${p}%;background:${q.done?'#8fe3a8':'#ffd27a'}"></i></span>`})}}
{const st=document.createElement('style');st.textContent=`.avr{position:relative}.avqr{position:absolute;left:6px;right:6px;bottom:2px;height:2px;border-radius:2px;background:#ffffff14;overflow:hidden;pointer-events:none}.avqr i{display:block;height:100%}
.avql{display:block;font-size:10.5px;line-height:1.35;color:#ffd9a8}.avql .ok{color:#8fe3a8}.avqd{padding:0 8px!important;font-size:10.5px;line-height:16px;margin-left:4px}`;document.head.appendChild(st)}
