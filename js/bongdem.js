'use strict';
// ================= BÓNG ĐÊM: quái canh rừng quanh Nhà Phép =================
// Đêm xuống (19h–5h), một khối bóng đen lảng vảng trong rừng quanh nhà Bà Lam, thấy người là lao tới đánh rất đau.
// Dao kiếm, mũi tên chém xuyên qua nó như chém khói: chỉ phép thuật mới làm nó bị thương. Trảng cỏ quanh nhà có kết giới, nó không vào được.
ITEMS.tinhbong={n:'Tinh thể bóng đêm',t:'gem',price:1500,d:'Rơi ra khi hạ Bóng Đêm quanh Nhà Phép. Rất hiếm, bán được giá cao.'};
const BD={hp:360,dmg:24,sp:2.6,r0:8,r1:17,see:7};
G.bong=null;
const bdIn=(x,y)=>{const d=Math.hypot(x-MAGE.x-.5,(y-MAGE.y)*1.15);return d>=BD.r0&&d<=BD.r1};
function bdSpawn(){for(let i=0;i<30;i++){const a=Math.random()*6.283,d=BD.r0+2+Math.random()*(BD.r1-BD.r0-3),x=MAGE.x+.5+Math.cos(a)*d,y=MAGE.y+Math.sin(a)*d/1.15;
 if(!blocked(curMap(),x,y)&&Math.hypot(x-S.px,y-S.py)>6)return G.bong={x,y,tx:x,ty:y,hp:BD.hp,mx:BD.hp,bong:1,t:0,cd:0,fl:0,kb:0,kx:0,ky:0,mad:0,a:0}}return null}
// trúng đòn: chỉ phép mới đau
{const f=ngTargets;ngTargets=function(){const L=f();return G.bong&&S.map==='hoang'&&G.bong.hp>0?[...L,G.bong]:L}}
{const f=ngHit;ngHit=function(q,dmg){if(!q||!q.bong)return f(q,dmg);
 if(!G.ngMag){MFX.push({k:'num',x:q.x,y:q.y-1.4,n:'Miễn',c:'#a8a8c8',t:0,d:.7});return}
 let d=Math.max(1,Math.round(dmg*(.85+Math.random()*.3)));q.hp-=d;q.fl=.18;q.mad=8;sfx('hit');MFX.push({k:'num',x:q.x,y:q.y-1.4,n:d,c:'#d8b8ff',t:0,d:.7});
 const a=Math.atan2(q.y-S.py,q.x-S.px);q.kb=.12;q.kx=Math.cos(a)*4;q.ky=Math.sin(a)*4;ngXp(2);
 if(q.hp<=0){sfx('die');for(let i=0;i<30;i++)G.fx.push({k:'spark',x:q.x,y:q.y-.6,vx:(Math.random()-.5)*5,vy:-Math.random()*4,t:0,d:.8,c:i%2?'#2a1a3a':'#b48aff'});
  addItem('tinhbong',1);ngXp(60);S.bdKill=S.days;toast('Hạ được Bóng Đêm! Nhận Tinh thể bóng đêm.','lv');G.bong=null}}}
// đòn vật lý trong Miền Hoang: báo là vô hiệu
{const f=act;act=function(){const q=G.bong,it=selItem();if(q&&S.map==='hoang'&&!G.pause&&it&&WEAP[it.id]&&G.atk<=0){const[dx,dy]=DIRV[S.dir];if(Math.hypot(q.x-(S.px+dx*.85),q.y-.3-(S.py-.4+dy*.75))<1.4)MFX.push({k:'num',x:q.x,y:q.y-1.4,n:'Miễn',c:'#a8a8c8',t:0,d:.7})}return f()}}
{const f=update;update=function(dt){f(dt);try{if(mode!=='play'||!S||G.pause)return;
 if(S.map!=='hoang'||!mgOpen()){if(G.bong){G.bong=null}return}
 const near=Math.hypot(S.px-MAGE.x,S.py-MAGE.y)<BD.r1+12;if(!near){G.bong=null;return}
 if(!G.bong){if(S.bdKill===S.days||S.bdKill===S.days-1&&hour()<5)return;if(!bdSpawn())return;if(!S.bdTip){S.bdTip=1;toast('Có thứ gì đen kịt đang lảng vảng trong rừng... Dao kiếm không chém được nó.')}}
 const q=G.bong,m=curMap();q.t+=dt;q.a+=dt;if(q.fl>0)q.fl-=dt;if(q.cd>0)q.cd-=dt;
 if(q.kb>0){q.kb-=dt;const nx=q.x+q.kx*dt,ny=q.y+q.ky*dt;if(bdIn(nx,ny)){q.x=nx;q.y=ny}return}
 const pd=Math.hypot(S.px-q.x,S.py-q.y),safe=Math.hypot(S.px-MAGE.x-.5,(S.py-MAGE.y)*1.15)<BD.r0;
 if(!safe&&(pd<BD.see||q.mad>0)&&S.hp>0){q.mad=Math.max(0,q.mad-dt);q.tx=S.px;q.ty=S.py}
 else if(Math.hypot(q.tx-q.x,q.ty-q.y)<.5||q.t>6){q.t=0;const a=Math.random()*6.283,d=BD.r0+1+Math.random()*(BD.r1-BD.r0-2);q.tx=MAGE.x+.5+Math.cos(a)*d;q.ty=MAGE.y+Math.sin(a)*d/1.15}
 const dx=q.tx-q.x,dy=q.ty-q.y,dd=Math.hypot(dx,dy);if(dd>.3){const sp=BD.sp*(pd<BD.see?1.15:.6),nx=q.x+dx/dd*sp*dt,ny=q.y+dy/dd*sp*dt;if(bdIn(nx,ny)){q.x=nx;q.y=ny}else{q.t=99}}
 if(!safe&&pd<.95&&q.cd<=0&&G.inv<=0){q.cd=1.2;hurt(BD.dmg,q);G.shake=.35}}catch(e){}}}
// vẽ: khối khói đen, mắt đỏ, tua tủa
function bdDraw(x,q){const X=q.x*16,Y=q.y*16,t=q.a;x.save();
 x.globalAlpha=.3;x.fillStyle='#000';x.beginPath();x.ellipse(X,Y,13,4,0,0,7);x.fill();
 for(let i=0;i<9;i++){const a=i/9*6.283+t*.8,r=9+Math.sin(t*3+i)*3;x.globalAlpha=.55;x.fillStyle=i%2?'#1a1024':'#2e1a40';x.beginPath();x.arc(X+Math.cos(a)*r*.8,Y-16+Math.sin(a)*r*.6,7,0,7);x.fill()}
 x.globalAlpha=q.fl>0?.6:.92;x.fillStyle=q.fl>0?'#e8d8ff':'#0e0814';x.beginPath();x.ellipse(X,Y-15,11,14,0,0,7);x.fill();
 x.globalAlpha=1;const bl=Math.sin(t*2.3)>.95?1:3;x.fillStyle='#ff2a3a';x.fillRect(X-6,Y-19,4,bl);x.fillRect(X+2,Y-19,4,bl);x.fillStyle='#ffb0b8';x.fillRect(X-5,Y-19,1,1);x.fillRect(X+3,Y-19,1,1);
 // thanh máu
 if(q.hp<q.mx){x.fillStyle='#000';x.fillRect(X-15,Y-36,30,4);x.fillStyle='#b48aff';x.fillRect(X-14,Y-35,28*q.hp/q.mx,2)}
 x.restore()}
{const f=extraDraw;extraDraw=function(D,m){f(D,m);try{const q=G.bong;if(q&&m.wild)D.push([q.y+2,9,x=>bdDraw(x,q)])}catch(e){}}}
{const f=sleep;sleep=function(...a){G.bong=null;return f.apply(this,a)}}
