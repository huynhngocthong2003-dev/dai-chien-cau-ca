'use strict';
// ================= CHỐNG KẸT KHI ĐẶT KHỐI =================
// Thân người rộng hơn nửa ô: đứng sát mép rồi đặt khối ô trước mặt là khối đè lên người.
// 1) Đặt xong mà đè lên người: lùi về giữa ô đang đứng (hoặc ô trống gần nhất).
// 2) Lỡ kẹt (người khác đặt khối, tải lại...): bấm đi mà không nhúc nhích thì tự ra chỗ trống gần nhất.
function ketFree(m,px,py){if(!blocked(m,px,py))return[px,py];const tx=Math.floor(px),ty=Math.floor(py-.1);
 for(let r=0;r<=8;r++){let best=null,bd=1e9;for(let a=tx-r;a<=tx+r;a++)for(let b=ty-r;b<=ty+r;b++){if(Math.max(Math.abs(a-tx),Math.abs(b-ty))!==r)continue;
   for(const[x,y]of[[a+.5,b+.6],[a+.5,b+.3],[a+.3,b+.6],[a+.7,b+.6]]){if(x<0||y<0||(m.w&&x>m.w)||(m.h&&y>m.h)||blocked(m,x,y))continue;const d=Math.hypot(x-px,y-py);if(d<bd){bd=d;best=[x,y]}}}
  if(best)return best}return null}
{const f=useItem;useItem=function(it,m,tx,ty,o){const was=m&&blocked(m,S.px,S.py);const r=f.apply(this,arguments);
 try{const M=curMap();if(M&&!was&&blocked(M,S.px,S.py)){const p=ketFree(M,S.px,S.py);if(p){S.px=p[0];S.py=p[1]}}}catch(e){}return r}}
{const f=movePlayer;movePlayer=function(dt){const x=S.px,y=S.py;f(dt);if(!G.moving||S.px!==x||S.py!==y)return;const m=curMap();if(!m||!blocked(m,S.px,S.py))return;
 G.ketT=(G.ketT||0)+dt;if(G.ketT<.25)return;G.ketT=0;const p=ketFree(m,S.px,S.py);if(p){S.px=p[0];S.py=p[1]}}}
