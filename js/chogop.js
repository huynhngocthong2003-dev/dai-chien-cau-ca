'use strict';
// ================= GỘP HAI CHỢ: một bảng "Chợ", hai mục =================
// Trong làng: đồ trong túi, giá bằng đồng (vq_market). Liên game: kho chung, giá bằng Xu, chung với Deep Diver (lb_mk_*).
CHO.kind=CHO.kind||0;
{const f=PANELS.cho;PANELS.cho=()=>{const seg=`<div class="row lbseg chk">${['Trong làng','Liên game'].map((t,i)=>`<button class="sb ${CHO.kind===i?'on':''}" data-chk="${i}">${t}</button>`).join('')}<span class="dim">${CHO.kind?'Kho chung với Deep Diver, trả bằng Xu':'Đồ trong túi, trả bằng đồng'}</span></div>`;
 if(CHO.kind===1)return['Chợ',seg+(typeof mkRows==='function'?mkRows():''),1];
 const r=f();return['Chợ',seg+r[1],r[2]]}}
document.addEventListener('click',e=>{const b=e.target.closest('#pn [data-chk]');if(b){e.stopPropagation();CHO.kind=+b.dataset.chk;PNtab=0;CHO.t=0;if(CHO.kind===1&&Date.now()-MK.at>5000)mkLoad();sfx('ui');ui.draw();return}
 const g=e.target.closest('#pn [data-chgo]');if(g){e.stopPropagation();CHO.kind=1;PNtab=0;MK.at=0;sfx('ui');ui.open('cho');setTimeout(mkLoad,0)}},true);
// nút Mạng: bỏ nút trùng, chỉ còn "Chợ"
{const f=PANELS.net;PANELS.net=()=>{const r=f();r[1]=r[1].replace(/(data-open="cho">)Chợ làng</,'$1Chợ<');return r}}
// tab Chợ ở Bến thuyền mở thẳng bảng Chợ, mục Liên game
{const f=PANELS.benthuyen;PANELS.benthuyen=()=>{if(LBB.v===4)LBB.v=0;const r=f();r[1]=r[1].replace('data-lbv="4"','data-chgo="1"');return r}}
