'use strict';
// ================= MÁY LỌC NƯỚC TRONG NHÀ =================
// Làm ở bảng Xây dựng (mục đồ vật), đặt bên trong nhà như đồ nội thất. Cầm rìu chạm vào để gỡ lại.
// Chạm vào máy: uống no khát, nước sạch không đau bụng; có chai rỗng trong túi thì rót đầy hết bằng nước lọc.
// Cầm bình tưới chạm vào: đổ đầy bình.
ITEMS.mayloc={n:'Máy lọc nước',t:'place',price:300,d:'Đặt trong nhà. Uống nước sạch, rót đầy chai rỗng.'};
SOLID_OBJ.mayloc=1;
if(typeof HOME_OK!=='undefined'&&!HOME_OK.includes('mayloc'))HOME_OK.push('mayloc');
BP_ITEM.push({id:'mayloc',n:'Máy lọc nước',out:1,need:{go:10,da:12},gold:300});
function mlDraw(x){const p=(a,b,w,h,c)=>P(x,a,b,w,h,c);
 p(4,0,8,2,'#2a6ab8');p(3,2,10,9,'#1a4a8a');p(4,2,8,8,'#6ac0f0');p(4,5,8,5,'#3a98e0');p(5,3,2,6,'#c8ecff');p(6,10,4,2,'#1a4a8a');
 p(2,12,12,14,'#c8ccd0');p(2,12,12,1,'#f0f2f4');p(3,13,10,12,'#e8eaec');p(2,25,12,1,'#7a8088');
 p(4,15,3,2,'#d83a2a');p(9,15,3,2,'#2a7ad8');p(5,17,1,2,'#7a8088');p(10,17,1,2,'#7a8088');p(4,20,8,4,'#a8aeb4');p(5,21,6,2,'#5a6068')}
{const f=objSprite;objSprite=function(k,v=0){if(k!=='mayloc')return f(k,v);const id='ml|'+k;if(OBJC[id])return OBJC[id];const[c,x]=mkCv(16,26);mlDraw(x);return OBJC[id]={c:outline(c),ox:-1,oy:-(26-16)-1}}}
{const f=drawIcon;drawIcon=function(x,k,X,Y,Sz){if(k!=='mayloc')return f(x,k,X,Y,Sz);x.save();x.translate(X+Sz*.19,Y);x.scale(Sz/26,Sz/26);mlDraw(x);x.restore()}}
// ngoài trời không đặt được
{const f=useItem;useItem=function(it,m,tx,ty,o){if(it&&it.id==='mayloc'&&m&&!m.home){G.swing=.2;toast('Máy lọc nước đặt trong nhà.');return}return f(it,m,tx,ty,o)}}
{const f=act;act=function(){try{if(mode==='play'&&S&&!G.pause&&!G.fish&&!G.place){const m=curMap(),[tx,ty]=frontTile(),o=m&&m.obj[key(tx,ty)];
 if(o&&o.k==='mayloc'){const it=selItem();if(it&&it.id==='riu')return f();
  if(it&&it.id==='binh'){S.water=WATER_CAP[S.tools.binh];toast('Đã đổ đầy bình ('+S.water+')');sfx('water');return}
  const n=countItem('chainhua'),k0=khS(),msg=[];if(k0<99){S.khat=100;msg.push('Uống ly nước lọc mát lạnh, hết khát')}
  if(n){takeItem('chainhua',n);addItem('nuocloc',n);msg.push('rót đầy '+n+' chai nước lọc')}
  if(!msg.length){toast('Đang no nước. Có chai rỗng thì rót đầy được.');return}sfx('water');G.swing=.2;const s=msg.join(', ');toast(s[0].toUpperCase()+s.slice(1)+'.');return}}}catch(e){}return f()}}
