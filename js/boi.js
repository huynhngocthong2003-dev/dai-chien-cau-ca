// ---------- bơi: người chơi xuống nước được, bơi chậm, hao sức ----------
const BOI={on:0,t:0,tip:0};
const boiWet=(m,x,y)=>!!m&&m.get(Math.floor(x),Math.floor(y-.05))==='W';
function boiNow(){return!!(S&&S.map&&boiWet(curMap(),S.px,S.py))}
// khi người chơi di chuyển, mặt nước không còn là vật cản (vật trên nước vẫn chặn)
{const f=solidAt;solidAt=function(m,x,y){if(BOI.on&&m.get(x,y)==='W'){const k=key(x,y),dc=m.deco[k],o=m.obj[k];return!!(dc&&SOLID_OBJ[dc.k])||m.solidB.has(k)||!!(o&&SOLID_OBJ[o.k])}return f(m,x,y)}}
{const f=movePlayer;movePlayer=function(dt){const w=boiNow();BOI.on=1;try{f(w?dt*.55:dt)}finally{BOI.on=0}
 if(boiNow()){if(G.moving){BOI.t+=dt;if(BOI.t>=3){BOI.t=0;if(S.energy>0)S.energy=Math.max(0,S.energy-1)}}
  if(!BOI.w)sfx('water');BOI.w=1;
  if(!S.boiTip){S.boiTip=1;toast('Đang bơi: chậm và tốn sức. Cầu gỗ đi nhanh hơn.')}}else BOI.w=0}}
// đang bơi: chỉ câu cá / múc nước
{const f=useItem;useItem=function(it,m,tx,ty,o){if(boiNow()&&it&&!['cau','binh'].includes(it.id)&&!(ITEMS[it.id]&&ITEMS[it.id].t==='food')){toast('Đang bơi, lên bờ đã.');sfx('no');return}return f(it,m,tx,ty,o)}}
// vẽ: chìm nửa người + gợn nước
function boiDraw(c,X,Y,fn){c.save();c.beginPath();c.rect(X-24,Y-48,48,40);c.clip();c.translate(0,5);fn();c.restore();
 const a=G.t*3;c.fillStyle='rgba(255,255,255,.55)';for(let i=0;i<10;i++){const ang=i/10*Math.PI*2+a*.3,r=7+Math.sin(a+i)*.8;c.fillRect(Math.round(X+Math.cos(ang)*r)-1,Math.round(Y-8+Math.sin(ang)*2.4),2,1)}}
{const f=drawPlayer;drawPlayer=function(){if(!boiNow())return f();boiDraw(ctx,S.px*16,S.py*16,f)}}
if(typeof peerDraw==='function'){const f=peerDraw;peerDraw=function(P){const m=curMap();if(!P||!boiWet(m,P.x,P.y))return f(P);boiDraw(ctx,P.x*16,P.y*16,()=>f(P))}}
