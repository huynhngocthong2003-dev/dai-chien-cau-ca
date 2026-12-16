'use strict';
// ================= SINH TỒN Ở MIỀN HOANG / THẾ GIỚI CHUNG =================
// Lửa trại: đặt ở đâu cũng được. Cầm thịt sống chạm lửa để nướng (tốn 1 gỗ). Ngồi gần lửa hồi sức, hồi máu.
// Lửa sáng nên kẻ xấu ban đêm ngại lại gần. Bẫy cũng đặt được ở Miền Hoang.
ITEMS.luatrai={n:'Lửa trại',t:'place',price:10,d:'Đặt ở vườn hoặc Miền Hoang. Cầm thịt chạm lửa để nướng (tốn 1 gỗ). Đứng gần lửa hồi sức, hồi máu. Kẻ xấu ngại lửa.'};
SOLID_OBJ.luatrai=1;KX_LIGHT.push('luatrai');
BP_ITEM.push({id:'luatrai',n:'Lửa trại',out:1,need:{go:6,da:4},gold:0});
// thịt nướng
const ST_MEAT=Object.keys(ITEMS).filter(k=>ITEMS[k].t==='meat');
for(const k of ST_MEAT){const I=ITEMS[k];ITEMS['n_'+k]={n:I.n+' nướng',t:'food',price:Math.round(I.price*1.6),e:Math.round(I.price*.9)+20,d:'Nướng trên lửa trại. Ăn hồi sức.'}}
function stFire(m,tx,ty){const it=selItem();
 if(it&&ITEMS[it.id]&&ITEMS[it.id].t==='meat'){if(countItem('go')<1){toast('Cần 1 gỗ để giữ lửa.');sfx('no');return}
  takeItem(it.id,1);takeItem('go',1);addItem('n_'+it.id,1);S.st.nuong=(S.st.nuong||0)+1;sfx('cut');G.fx.push({k:'item',id:'n_'+it.id,x:tx+.5,y:ty-.3,t:0,d:1});toast('Nướng xong '+ITEMS['n_'+it.id].n.toLowerCase()+'!');return}
 toast('Cầm thịt sống chạm lửa để nướng. Đứng gần lửa để hồi sức.')}
{const f=act;act=function(){if(G.fish||G.pause||G.place)return f();const m=curMap();if(!m)return f();const[tx,ty]=frontTile(),o=m.obj[key(tx,ty)];
 if(!o||o.k!=='luatrai')return f();const it=selItem();
 if(it&&(it.id==='riu'||it.id==='xeng')){if(m.wild&&typeof netBlocked==='function'&&netBlocked(tx,ty))return;delete m.obj[key(tx,ty)];addItem('luatrai',1);chunkDirty(m,tx,ty);sfx('chop');G.swing=.28;toast('Đã dập lửa, cất lại vào túi.');return}
 return stFire(m,tx,ty)}}
// đứng gần lửa: hồi sức, hồi máu
let stT=0;const stNear=(m,r)=>{const X=Math.floor(S.px),Y=Math.floor(S.py-.2);for(let y=Y-r;y<=Y+r;y++)for(let x=X-r;x<=X+r;x++){const o=m.obj[key(x,y)];if(o&&o.k==='luatrai')return[x,y]}return null};
{const f=update;update=function(dt){f(dt);if(!S||mode!=='play'||G.pause)return;stT+=dt;if(stT<2)return;stT=0;const m=curMap();if(!m)return;
 if(stNear(m,2)){let up=0;if(S.energy<S.emax){S.energy=Math.min(S.emax,S.energy+2);up=1}if(S.hmax&&S.hp<S.hmax){S.hp=Math.min(S.hmax,S.hp+2);up=1}
  if(up&&!G.stWarm){G.stWarm=1;toast('Ngồi bên lửa trại ấm áp, sức và máu hồi dần.')}}else G.stWarm=0}}
// hình lửa trại: củi xếp, đá vây quanh, lửa bập bùng
function stLog(x){P(x,2,12,12,2,'#6e4628');P(x,3,10,10,2,'#8a5a32');for(const a of[1,5,10,14])P(x,a,13,2,2,'#8a8a86')}
{const f=objSprite;objSprite=function(k,v=0){if(k!=='luatrai')return f(k,v);const id='luatrai|0';if(OBJC[id])return OBJC[id];const[c,x]=mkCv(16,16);stLog(x);return OBJC[id]={c:outline(c),ox:0,oy:0}}}
{const f=extraDraw;extraDraw=function(D,m){f(D,m);if(!m)return;const X0=Math.floor(S.px),Y0=Math.floor(S.py);
 for(let y=Y0-11;y<=Y0+11;y++)for(let x=X0-17;x<=X0+17;x++){const o=m.obj[key(x,y)];if(!o||o.k!=='luatrai')continue;
  D.push([y+.96,9,c=>{const X=x*16,Y=y*16,t=G.t*9;const h=[7,9,6,8,10,7][(t|0)%6];
   c.fillStyle='rgba(255,170,60,.16)';c.beginPath();c.arc(X+8,Y+8,22+Math.sin(G.t*5)*2,0,7);c.fill();
   P(c,X+4,Y+11-h+3,8,h-2,'#e8501a');P(c,X+5,Y+11-h+1,6,h-3,'#ff8a2a');P(c,X+6,Y+11-h*.7,4,h*.6|0,'#ffd23f');px(c,X+7+((t|0)%3)-1,Y+10-h,'#fff0a0');
   for(let i=0;i<2;i++){const k=(G.t*.6+i*.5)%1;c.globalAlpha=.5*(1-k);P(c,X+7+Math.sin(k*7+i)*2|0,Y-2-k*14|0,2,2,'#c8c8c8')}c.globalAlpha=1}])}}}
{const f=drawIcon;drawIcon=function(x,k,X,Y,Sz){if(k==='luatrai'){x.save();x.translate(X,Y);x.scale(Sz/16,Sz/16);stLog(x);P(x,5,4,6,6,'#e8501a');P(x,6,5,4,5,'#ff8a2a');P(x,7,7,2,3,'#ffd23f');x.restore();return}
 if(k.startsWith('n_')&&ITEMS[k]&&ITEMS[k.slice(2)]){f(x,k.slice(2),X,Y,Sz);x.save();x.globalCompositeOperation='source-atop';x.fillStyle='rgba(140,60,10,.35)';x.fillRect(X,Y,Sz,Sz);x.restore();x.save();x.translate(X,Y);x.scale(Sz/16,Sz/16);for(const a of[4,8,12])P(x,a,2,1,3,'rgba(220,220,220,.8)');x.restore();return}
 return f(x,k,X,Y,Sz)}}
GOALS.push({k:'nuong',n:'Đốt lửa trại, nướng thịt ở Miền Hoang',t:s=>s.st&&s.st.nuong>=1});
