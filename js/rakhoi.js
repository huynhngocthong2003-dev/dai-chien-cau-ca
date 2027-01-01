'use strict';
// ================= RA KHƠI NGAY TRONG VƯỜN QUÊ: Deep Diver chạy trong lớp phủ (dd/index.html, cùng trang) =================
async function vqRaKhoi(){if(document.getElementById('ddw'))return;try{await netLoad()}catch(e){}if(document.getElementById('ddw'))return;try{ui.close()}catch(e){}
 try{save()}catch(e){}G.pause=1;try{if(typeof AC!=='undefined'&&AC)AC.suspend()}catch(e){}
 const w=document.createElement('div');w.id='ddw';w.style.cssText='position:fixed;inset:0;z-index:99999;background:#04121f';
 const f=document.createElement('iframe');f.src='dd/index.html#ra-khoi';f.title='Deep Diver';f.setAttribute('allow','autoplay');f.style.cssText='border:0;width:100%;height:100%;display:block';
 w.appendChild(f);document.body.appendChild(w);setTimeout(()=>{try{f.focus()}catch(e){}},400)}
window.vqVeLang=function(){const w=document.getElementById('ddw');if(!w)return;const f=w.querySelector('iframe');
 try{f.contentWindow.save()}catch(e){}w.remove();G.pause=PN?1:0;try{if(typeof AC!=='undefined'&&AC)AC.resume()}catch(e){}
 try{NET.sb&&NET.sb.auth.getSession().then(({data})=>{const u=data&&data.session&&data.session.user;if(u&&(!NET.user||NET.user.id!==u.id)){NET.user=u;NET.name=(u.user_metadata&&u.user_metadata.display_name)||S.name}}).catch(()=>{})}catch(e){}try{LBB.at=0;LBB.st=null;if(NET.user)lbBankLoad()}catch(e){}toast('Đã về làng.','lv');try{$('#cv').focus()}catch(e){}};
// nút Ra khơi ở Bến thuyền: mở lớp phủ thay vì link sang trang khác
// Ra khơi chỉ ở Cảng Phú An: tới tàu ở cảng bấm nút hành động. Bến thuyền Miền Hoang chỉ chỉ đường.
{const f=PANELS.benthuyen;PANELS.benthuyen=()=>{const r=f();r[1]=r[1].replace(/<div class="row c">(<a class="sb big lnk"[^>]*>Ra khơi<\/a>|<button class="sb big" disabled>[^<]*<\/button>)<\/div>/,'<p class="nmsg">Tàu ra khơi neo ở Cảng Phú An: đi xe buýt lên Phố, đi về mép đông ra Cảng, tới tàu bấm nút hành động.</p>');return r}}
document.addEventListener('click',e=>{if(!e.target.closest('#pn [data-rakhoi]'))return;e.stopPropagation();sfx('ui');vqRaKhoi()},true);
// phím Esc không đóng nhầm khi đang ngoài khơi; Vườn Quê không nhận phím lúc lớp phủ mở
addEventListener('keydown',e=>{if(document.getElementById('ddw'))e.stopImmediatePropagation()},true);
window.vqNet=()=>NET;
