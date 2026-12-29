'use strict';
// ================= PHÁT HÀNH: cài lên màn hình chính, giảm nóng máy =================
// Khung hình: tối đa 60/giây (máy 120Hz khỏi chạy gấp đôi), mở bảng thì 30; bật Tiết kiệm pin thì luôn 30.
let fpsLast=0;
{const f=frame;frame=function(now){const eco=S&&S.opt&&S.opt.eco,cap=eco||(ui.k&&!G.title)?33:15.5;
 if(now-fpsLast<cap){requestAnimationFrame(frame);return}fpsLast=now;f(now)}}
document.addEventListener('click',e=>{const b=e.target.closest('#pn [data-eco]');if(!b)return;e.stopPropagation();S.opt.eco=S.opt.eco?0:1;save();ui.draw();sfx('ui')},true);
// chơi khi mất mạng: chỉ khi mở trực tiếp trên https (không phải khung nhúng)
try{if('serviceWorker' in navigator&&location.protocol==='https:'&&window.top===window)addEventListener('load',()=>navigator.serviceWorker.register('sw.js').catch(()=>{}))}catch(e){}
