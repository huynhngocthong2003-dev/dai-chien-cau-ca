'use strict';
// ================= ĐAU BỤNG & CẦU CÁ TRA =================
// Ăn đồ sống, ăn dồn dập thì có khi đau bụng: đi chậm, mất sức dần. Ra cầu cá tra (dựng trên mặt nước) giải quyết là khỏe ngay.
// Cá tra dưới cầu được "cho ăn" thì cả ngày hôm đó câu quanh cầu cắn nhanh, hay ra cá tra.
Object.assign(ITEMS,{caucatra:{n:'Cầu cá tra',t:'place',price:80}});
BP_ITEM.push({id:'caucatra',n:'Cầu cá tra',out:1,need:{go:20,co:10},gold:0});
SOLID_OBJ.cauca=1;
const CAU_MAPS=['farm','hoang'];
// ---- ăn uống → có thể đau bụng
{const f=sfx;sfx=function(k){if(k==='eat')G.ate=1;return f.apply(this,arguments)}}
function dauRisk(id){const I=ITEMS[id]||{};let r=.05;if(I.t==='fish')r=.35;else if(I.t==='meat')r=.3;else if(id==='nammoi'||id==='namrom')r=.15;else if(I.t==='forage'||I.t==='crop')r=.1;
 const now=S.days*1440+S.min;S.anGan=(S.anGan||[]).filter(t=>now-t<90);S.anGan.push(now);if(S.anGan.length>=3)r+=.25;return Math.min(.7,r)}
function dauStart(){S.dau={left:240};toast('Ui da... đau bụng quá! Tìm cầu cá tra gấp!','lv');sfx('no')}
{const f=act;act=function(){const it=selItem(),id=it&&it.id;G.ate=0;const r=f.apply(this,arguments);if(G.ate&&id&&!S.dau&&Math.random()<dauRisk(id))setTimeout(()=>{if(S&&!S.dau)dauStart()},1200);G.ate=0;return r}}
// ---- khi đang đau bụng
{let lastM=null;const f=update;update=function(dt){f(dt);if(mode!=='play'||!S||!S.dau){lastM=null;return}const now=S.days*1440+S.min;if(lastM==null)lastM=now;const d=now-lastM;if(d<=0)return;lastM=now;
 const D=S.dau;D.left-=d;D.acc=(D.acc||0)+d;if(D.acc>=30){D.acc-=30;S.energy=Math.max(0,S.energy-2);if(Math.random()<.5)toast(['Bụng sôi ùng ục...','Ráng nhịn... ráng nhịn...','Cầu cá tra ở đâu rồi trời!'][Math.random()*3|0])}
 if(D.left<=0){S.dau=null;S.energy=Math.max(0,S.energy-25);toast('Nhịn hết nổi... mất 25 sức. Lần sau dựng cầu cá tra sẵn nha!');sfx('no')}}}
{const f=movePlayer;movePlayer=function(dt){return f(S&&S.dau?dt*.72:dt)}}
{const f=sleep;sleep=function(...a){if(S)S.dau=null;return f.apply(this,a)}}
// mồ hôi, tay ôm bụng
{const f=render;render=function(){f();if(!S||!S.dau||mode!=='play')return;ctx.setTransform(K,0,0,K,-G.cam[0]*K,-G.cam[1]*K);const X=S.px*16,Y=S.py*16-34,t=G.t;
 for(let i=0;i<2;i++){const q=(t*1.4+i*.5)%1;ctx.globalAlpha=1-q;ctx.fillStyle='#8ad0ff';ctx.beginPath();ctx.ellipse(X+(i?7:-7),Y+8+q*8,1.3,2,0,0,7);ctx.fill()}ctx.globalAlpha=1;
 const s=1+Math.sin(t*10)*.08;ctx.save();ctx.translate(X,Y-2);ctx.scale(s,s);ctx.fillStyle='#fff8e0';ctx.beginPath();ctx.ellipse(0,0,6,5,0,0,7);ctx.fill();ctx.strokeStyle='#3a2414';ctx.lineWidth=.8;ctx.stroke();
 ctx.strokeStyle='#5aa83c';ctx.lineWidth=1;ctx.beginPath();for(let a=0;a<9;a+=.3){const r=a*.45;ctx.lineTo(Math.cos(a)*r*.9,Math.sin(a)*r*.7)}ctx.stroke();ctx.restore()}}

// ---- dựng / gỡ cầu cá tra
const cauOk=(m,x,y)=>m.get(x,y)==='W'&&!m.obj[key(x,y)]&&!m.solidB.has(key(x,y))&&[[0,1],[0,-1],[1,0],[-1,0]].some(([a,b])=>{const t=m.get(x+a,y+b);return t&&t!=='W'&&t!=='T'});
{const f=useItem;useItem=function(it,m,tx,ty,o){
 if(it.id==='caucatra'){if(!CAU_MAPS.includes(m.id)){toast('Dựng ở ao vườn nhà hoặc Miền Hoang.');return}if(!cauOk(m,tx,ty)){toast('Cầu cá tra chỉ dựng trên mặt nước, sát bờ.');sfx('no');return}
  if(m.wild&&typeof netBlocked==='function'&&NET.on&&netBlocked(m,tx,ty))return;takeItem('caucatra',1);m.obj[key(tx,ty)]={k:'cauca',pl:1};sfx('plant');G.swing=.28;toast('Đã dựng cầu cá tra!','lv');return}
 if(it.id==='riu'&&o&&o.k==='cauca'){delete m.obj[key(tx,ty)];addItem('caucatra',1);sfx('chop');G.swing=.28;return}
 return f(it,m,tx,ty,o)}}
// ---- dùng cầu
function cauUse(m,tx,ty){if(!S.dau){toast('Chưa có nhu cầu. Ngắm đàn cá tra bơi chút cho vui.');cauSplash(tx,ty,6);return}
 G.pause=1;ui.fadeMap&&ui.fadeMap();setTimeout(()=>{G.pause=0;S.dau=null;S.min+=20;S.energy=Math.min(S.emax,S.energy+10);S.cauFeed={m:m.id,x:tx,y:ty,d:S.days};S.cauN=(S.cauN||0)+1;
  toast('Nhẹ cả người! Cá tra dưới cầu được bữa no nê.','lv');sfx('water');cauSplash(tx,ty,18)},700)}
function cauSplash(tx,ty,n){for(let i=0;i<n;i++)setTimeout(()=>{const a=Math.random()*6.283,r=.3+Math.random()*1.2;G.fx.push({k:'spark',x:tx+.5+Math.cos(a)*r,y:ty+.7+Math.sin(a)*r*.6,vx:(Math.random()-.5)*2,vy:-1.5-Math.random()*2,t:0,d:.6,c:'#d8f0ff'});if(i%3===0)sfx('water')},i*90)}
{const f=act;act=function(){if(G.fish||G.pause||G.place)return f();const m=curMap();if(!m||!CAU_MAPS.includes(m.id))return f();const[tx,ty]=frontTile(),o=m.obj[key(tx,ty)],it=selItem();
 if(o&&o.k==='cauca'&&!(it&&it.id==='riu'))return cauUse(m,tx,ty);return f()}}
// câu quanh cầu đã "cho ăn" hôm nay: cá cắn nhanh, hay ra cá tra
const cauNear=F=>{const c=S.cauFeed;return c&&c.d===S.days&&c.m===S.map&&F&&Math.hypot(F.x-c.x-.5,F.y-c.y-.5)<5};
{const f=fishPress;fishPress=function(){const was=G.fish&&G.fish.phase;f();const F=G.fish;if(was==='charge'&&F&&F.phase==='wait'&&cauNear(F))F.wait*=.5}}
{const f=pickFish;pickFish=function(){if(cauNear(G.fish)&&Math.random()<.35)return'catra';return f()}}
GOALS.push({k:'cauca',n:'Dựng cầu cá tra và… giải quyết nỗi buồn',t:s=>s.cauN>0});

// ---------- vẽ ----------
{const f=objSprite;objSprite=function(k,v=0){if(k!=='cauca')return f(k,v);const id='cauca|'+v;if(OBJC[id])return OBJC[id];const H=34,[c,x]=mkCv(20,H);
 // cọc tre dưới nước
 for(const a of[3,15]){P(x,a,22,2,12,'#8a6a2a');P(x,a,22,1,12,'#c8a050')}P(x,1,30,18,1,'rgba(255,255,255,.5)');
 // sàn ván
 P(x,0,20,20,3,'#a87a48');P(x,0,20,20,1,'#d8a870');for(const a of[5,10,15])px(x,a,21,'#6e4a28');
 // vách lá dừa
 for(let i=0;i<14;i++){P(x,3+i,8,1,12,i%2?'#a8a058':'#c8c070');if(i%3===0)P(x,3+i,10,1,1,'#8a8040')}P(x,3,8,14,1,'#8a8040');
 // cửa vải, mái lá
 P(x,8,11,5,9,'#5a7a9a');P(x,8,11,5,1,'#7a9aba');for(let y=0;y<8;y++)P(x,1+y*.0|0,y,18,1,y%2?'#7a6a2a':'#a89040');for(let i=0;i<18;i+=2)px(x,1+i,8,'#5a4a1a');P(x,0,7,20,1,'#5a4a1a');
 return OBJC[id]={c:outline(c),ox:-3,oy:-(H-16)-1}}}
{const f=drawIcon;drawIcon=function(x,k,X,Y,Sz){if(k!=='caucatra')return f(x,k,X,Y,Sz);x.save();x.translate(X,Y);x.scale(Sz/16,Sz/16);const p=(a,b,w,h,c)=>P(x,a,b,w,h,c);
 p(0,12,16,4,'#3a82c8');p(0,12,16,1,'#8ac8f0');p(3,9,2,6,'#8a6a2a');p(11,9,2,6,'#8a6a2a');p(1,8,14,2,'#a87a48');p(3,3,10,5,'#c8c070');p(6,4,3,4,'#5a7a9a');p(1,1,14,2,'#a89040');p(1,1,14,1,'#7a6a2a');x.restore()}}
// cá tra quẫy quanh cầu
{const f=extraDraw;extraDraw=function(D,m){f(D,m);if(!CAU_MAPS.includes(m.id))return;const[cx,cy]=G.cam,vw=cv.width/K,vh=cv.height/K;
 for(let y=Math.floor(cy/16)-1;y<=Math.ceil((cy+vh)/16)+1;y++)for(let x=Math.floor(cx/16)-1;x<=Math.ceil((cx+vw)/16)+1;x++){const o=m.obj[key(x,y)];if(!o||o.k!=='cauca')continue;
  const fed=S.cauFeed&&S.cauFeed.d===S.days&&S.cauFeed.x===x&&S.cauFeed.y===y,n=fed?5:2;
  D.push([y+.3,9,c=>{for(let i=0;i<n;i++){const t=G.t*(fed?1.6:.8)+i*1.9,X=x*16+8+Math.cos(t)*12,Y=y*16+12+Math.sin(t*1.3)*7;c.globalAlpha=.55;c.fillStyle='#4a5a6a';c.beginPath();c.ellipse(X,Y,4,1.6,Math.cos(t)>0?-.3:.3,0,7);c.fill();
   if(fed&&Math.sin(t*3+i)>.9){c.globalAlpha=.8;c.fillStyle='#f4faff';c.fillRect(X-2,Y-2,4,1)}}c.globalAlpha=1}])}}}
