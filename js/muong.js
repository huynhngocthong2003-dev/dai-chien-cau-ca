'use strict';
// ================= MƯƠNG DẪN NƯỚC & ĐẤT KHÔ =================
// Xẻng đào mương. Mương nối (4 hướng) với sông, ao, biển hoặc mương có nước thì có nước chảy tới.
// Đất trong phạm vi 2 ô quanh mương có nước tự ướt mỗi sáng và ngay khi nước tới. Bình tưới múc được ở mương.
// Đất khô: cây không lớn; hạt mới gieo khô 2 đêm liền thì chết.
ITEMS.xeng={n:'Xẻng',t:'tool',price:0,d:'Đào mương dẫn nước từ mép sông, ao ra ruộng. Xúc vào ô đất đã cuốc để lấp lại thành đất thường.'};
TOOLKIND.xeng='chop';
const MUONG_T=['G','D','Q','R','S','P','O'];
const N4=[[1,0],[-1,0],[0,1],[0,-1]];
// gom mương + đất của một bản đồ (Miền Hoang: gom từ các khối đã nạp)
function irrView(m){if(!m)return null;
 if(m.wild){const obj={},soil={};const src=typeof NET!=='undefined'&&NET.on?[...WC.values()]:Object.values((S.wild&&S.wild.ch)||{}).concat([...WC.values()]);
  for(const C of src){if(!C)continue;for(const k in C.o)if(C.o[k]&&C.o[k].k==='muong')obj[k]=C.o[k];for(const k in C.s)soil[k]=C.s[k];for(const k in C.o)if(C.o[k]&&C.o[k].k==='crop')obj[k]=obj[k]||C.o[k]}
  return{obj,soil,water:(x,y)=>m.get(x,y)==='W'}}
 return{obj:m.obj,soil:m.soil,water:(x,y)=>isWater(m,x,y)||m.id==='kinh'&&kinhSrc(x,y)}}
// ---- nhà kính: giếng trong nhà là nguồn nước; mương ngoài vườn chạm tường nhà kính thì nước chảy vào qua ống ở tường đó
const KINH_PIPE={l:[0,6],r:[13,6],t:[2,1],b:[2,10]};
const KIN={on:new Set(),t:-1};
function kinhLinks(){const F=G.maps.farm,b=S&&S.bld&&S.bld.find(q=>q.k==='nhakinh'&&q.st==='done'&&!q.mv),on=new Set();if(!F||!b)return on;
 for(const k of irrWet(irrView(F))){const[x,y]=k.split(',').map(Number);
  if(x===b.x-1&&y>=b.y&&y<=b.y+2)on.add('l');if(x===b.x+6&&y>=b.y&&y<=b.y+2)on.add('r');if(y===b.y-1&&x>=b.x&&x<=b.x+5)on.add('t');if(y===b.y+3&&x>=b.x&&x<=b.x+5)on.add('b')}
 return on}
function kinhOn(){const t=G.t|0;if(KIN.t!==t){KIN.t=t;KIN.on=kinhLinks()}return KIN.on}
function kinhSrc(x,y){if(x===12&&y===2)return true;for(const s of kinhOn()){const P=KINH_PIPE[s];if(P[0]===x&&P[1]===y)return true}return false}
{const f=extraDraw;extraDraw=function(D,m){f(D,m);if(m.id!=='kinh')return;const on=kinhOn();
 for(const s in KINH_PIPE){const[px,py]=KINH_PIPE[s],w=on.has(s);D.push([py+(s==='b'?.9:.05),9,x=>{const X=px*16,Y=py*16;x.fillStyle='#5a5e66';
  if(s==='l'){x.fillRect(X+10,Y+5,6,7);x.fillStyle='#8a8e96';x.fillRect(X+10,Y+5,6,2);x.fillStyle=w?'#3a78b8':'#2a2a2e';x.fillRect(X+13,Y+8,3,3)}
  else if(s==='r'){x.fillRect(X,Y+5,6,7);x.fillStyle='#8a8e96';x.fillRect(X,Y+5,6,2);x.fillStyle=w?'#3a78b8':'#2a2a2e';x.fillRect(X,Y+8,3,3)}
  else if(s==='t'){x.fillRect(X+5,Y+9,7,7);x.fillStyle='#8a8e96';x.fillRect(X+5,Y+9,2,7);x.fillStyle=w?'#3a78b8':'#2a2a2e';x.fillRect(X+7,Y+13,3,3)}
  else{x.fillRect(X+5,Y,7,6);x.fillStyle='#8a8e96';x.fillRect(X+5,Y,2,6);x.fillStyle=w?'#3a78b8':'#2a2a2e';x.fillRect(X+7,Y,3,3)}
  if(w){x.fillStyle='#7ab8e8';const k=(G.t*8|0)%3;if(s==='l')x.fillRect(X+14,Y+9+k,1,1);else if(s==='r')x.fillRect(X+1,Y+9+k,1,1);else if(s==='t')x.fillRect(X+8+k%2,Y+14,1,1);else x.fillRect(X+8+k%2,Y+1,1,1)}}])}}}
// vào nhà kính lần đầu khi đã có nước dẫn vào: nhắc
{const f=goMap;goMap=function(id,...a){const r=f.call(this,id,...a);if(id==='kinh'&&S&&!S.kinhTip){S.kinhTip=1;setTimeout(()=>toast('Đào mương sát giếng, hoặc sát ống ở tường (nối với mương ngoài vườn) để có nước.'),900)}return r}}
// mương nào có nước: lan từ mương sát nước
function irrWet(V){const W=new Set(),q=[];for(const k in V.obj){if(V.obj[k].k!=='muong')continue;const[x,y]=k.split(',').map(Number);if(N4.some(([a,b])=>V.water(x+a,y+b))){W.add(k);q.push([x,y])}}
 while(q.length){const[x,y]=q.pop();for(const[a,b]of N4){const k=(x+a)+','+(y+b);if(!W.has(k)&&V.obj[k]&&V.obj[k].k==='muong'){W.add(k);q.push([x+a,y+b])}}}return W}
const IRR_R=2;// tầm tưới của mương: 2 ô mỗi phía (vùng 5×5)
function irrSoak(V,W){let n=0;for(const k of W){const[x,y]=k.split(',').map(Number);for(let a=-IRR_R;a<=IRR_R;a++)for(let b=-IRR_R;b<=IRR_R;b++){const s=V.soil[(x+a)+','+(y+b)];if(s&&!s.wet){s.wet=1;n++}}}return n}
function irrMap(m){const V=irrView(m);if(!V)return new Set();const W=irrWet(V);irrSoak(V,W);return W}
// bản đồ đang đứng: tính lại mỗi giây để vẽ nước chảy và làm ướt đất
const IRR={id:'',w:new Set(),t:0};
function irrNow(){const m=S&&curMap();if(!m||!(m.id==='farm'||m.wild||m.id==='kinh')){IRR.id='';IRR.w=new Set();return}IRR.w=irrMap(m);IRR.id=m.id}
{const f=update;update=function(dt){f(dt);if(!S||mode!=='play')return;IRR.t-=dt;if(IRR.t<=0){IRR.t=1;irrNow()}}}
// ---- đào / lấp
function muongOk(m,x,y){const k=key(x,y);return MUONG_T.includes(m.get(x,y))&&!m.obj[k]&&!m.soil[k]&&!m.solidB.has(k)&&!m.spots.some(s=>s.x===x&&s.y===y)&&!(Math.floor(S.px)===x&&Math.floor(S.py-.1)===y)}
{const f=useItem;useItem=function(it,m,tx,ty,o){if(!it||it.id!=='xeng')return f(it,m,tx,ty,o);G.swing=.28;
 const k=key(tx,ty);
 // lấp đất đã cuốc, trả lại đất thường
 if(m.soil&&m.soil[k]&&!(o&&o.k==='muong')){if(o&&o.k!=='weed'){toast('Có cây trên ô này, thu hoạch hoặc nhổ trước đã.');sfx('no');return}
  if(m.wild&&typeof NET!=='undefined'&&NET.on&&typeof netBlocked==='function'&&netBlocked(tx,ty))return;if(!useEnergy(1))return;
  if(o)delete m.obj[k];delete m.soil[k];sfx('hoe');pop(tx,ty,'#7ac048');irrDirty(m,tx,ty);toast('Đã lấp đất cuốc, trở lại đất thường.');return}
 if(!(m.id==='farm'||m.wild||m.id==='kinh')){toast('Chỉ đào mương ở vườn nhà hoặc Miền Hoang.');sfx('no');return}
 if(m.wild&&typeof NET!=='undefined'&&NET.on&&typeof netBlocked==='function'&&netBlocked(tx,ty))return;
 if(o&&o.k==='muong'){if(!useEnergy(2))return;delete m.obj[k];sfx('hoe');pop(tx,ty,'#9c6a3c');irrDirty(m,tx,ty);irrNow();toast('Đã lấp mương.');return}
 if(o&&o.k==='weed'){delete m.obj[k];pop(tx,ty,'#6cc048');return}
 if(!muongOk(m,tx,ty)){toast('Không đào được chỗ này.');sfx('no');return}
 if(!useEnergy(4))return;delete m.deco[k];m.obj[k]={k:'muong',pl:1};sfx('hoe');pop(tx,ty,'#7a5434');S.st.muong=(S.st.muong||0)+1;irrDirty(m,tx,ty);irrNow();
 const wet=IRR.w.has(k);toast(wet?'Nước đã chảy tới. Đất trong 2 ô quanh mương sẽ luôn ướt.':'Mương chưa nối với nước. Đào tiếp tới sông, ao.');sfx(wet?'water':'ui')}}
function irrDirty(m,x,y){if(m.wild&&typeof wDirty==='function')wDirty(wChunk(x>>4,y>>4))}
// bình tưới múc ở mương có nước
{const f=useItem;useItem=function(it,m,tx,ty,o){if(it&&it.id==='binh'&&o&&o.k==='muong'){if(IRR.w.has(key(tx,ty))){G.swing=.28;S.water=WATER_CAP[S.tools.binh];toast('Đã đổ đầy bình ('+S.water+')');sfx('water')}else{toast('Mương này chưa có nước.');sfx('no')}return}return f(it,m,tx,ty,o)}}
// ---- qua đêm: mương tưới trước khi cây lớn; hạt khô 2 đêm thì chết
function dryCheck(V,label){let dead=0;for(const k in V.obj){const o=V.obj[k];if(o.k!=='crop'||!o.c||o.c.ripe)continue;const s=V.soil[k],C=CROPS[o.c.k];if(!C)continue;
 if(s&&s.wet){o.c.dry=0;continue}o.c.dry=(o.c.dry||0)+1;if(o.c.dry>=2&&o.c.d<C.days/3){delete V.obj[k];dead++}}return dead}
{const f=sleep;sleep=function(...a){let dead=0;try{if(S){const ms=[G.maps.farm,G.maps.kinh].filter(Boolean);
  for(const m of ms){irrMap(m);dead+=dryCheck({obj:m.obj,soil:m.soil})}
  if(S.wild&&!(typeof NET!=='undefined'&&NET.on)&&G.maps.hoang){const V=irrView(G.maps.hoang);irrSoak(V,irrWet(V));
   for(const ck in S.wild.ch){const C=S.wild.ch[ck];dead+=dryCheck({obj:C.o,soil:C.s})}}}}catch(e){console.warn(e)}
 const r=f.apply(this,a);
 try{for(const m of[G.maps.farm,G.maps.kinh,G.maps.hoang].filter(Boolean))irrMap(m);irrNow();
  if(dead&&S.summary)S.summary.notes.push(dead+' hạt mới gieo bị khô chết. Tưới nước hoặc đào mương dẫn nước vào ruộng.')}catch(e){console.warn(e)}return r}}
// ---- cho xẻng
['newGame','loadGame'].forEach(fn=>{const f=window[fn];window[fn]=function(...a){const r=f.apply(this,a);if(S&&r!==false&&!S.xeng){const has=S.inv.some(s=>s&&s.id==='xeng');
 if(has||addItem('xeng',1)){S.xeng=1;if(fn==='loadGame')setTimeout(()=>toast('Chú Ba gửi bạn cái Xẻng để đào mương dẫn nước.','lv'),1500)}}return r}});
GOALS.push({k:'muong',n:'Đào mương dẫn nước tới ruộng',t:s=>s.st&&s.st.muong>=3});
// ---- vẽ
{const f=objSprite;objSprite=function(k,v=0){if(k!=='muong')return f(k,v);const id='muong|0';if(OBJC[id])return OBJC[id];const[c]=mkCv(1,1);return OBJC[id]={c,ox:0,oy:0}}}
{const f=drawObj;drawObj=function(x,k,X,Y,t,v){if(k!=='muong')return f(x,k,X,Y,t,v);const m=curMap();if(!m)return;const tx=X/16|0,ty=Y/16|0;
 const is=(a,b)=>{const o=m.obj[key(a,b)];return o&&o.k==='muong'||m.get(a,b)==='W'||m.id==='kinh'&&kinhSrc(a,b)};const wet=IRR.id===m.id&&IRR.w.has(key(tx,ty));
 const L=is(tx-1,ty),R=is(tx+1,ty),U=is(tx,ty-1),D=is(tx,ty+1);
 const bank='#6e4424',dirt='#8a5a32',bed=wet?'#3a78b8':'#5a3a20',hi=wet?'#7ab8e8':'#704a2a';
 // bờ đất
 x.fillStyle=dirt;x.fillRect(X+3,Y+3,10,10);if(L)x.fillRect(X,Y+3,3,10);if(R)x.fillRect(X+13,Y+3,3,10);if(U)x.fillRect(X+3,Y,10,3);if(D)x.fillRect(X+3,Y+13,10,3);
 // lòng mương
 x.fillStyle=bank;x.fillRect(X+4,Y+4,8,8);if(L)x.fillRect(X,Y+4,4,8);if(R)x.fillRect(X+12,Y+4,4,8);if(U)x.fillRect(X+4,Y,8,4);if(D)x.fillRect(X+4,Y+12,8,4);
 x.fillStyle=bed;x.fillRect(X+5,Y+5,6,6);if(L)x.fillRect(X,Y+5,5,6);if(R)x.fillRect(X+11,Y+5,5,6);if(U)x.fillRect(X+5,Y,6,5);if(D)x.fillRect(X+5,Y+11,6,5);
 // gợn nước
 if(wet){x.fillStyle=hi;const s=(t*6|0)%6;if(L||R){x.fillRect(X+((s*3)%14),Y+7,2,1);x.fillRect(X+((s*3+7)%14),Y+9,2,1)}if(U||D){x.fillRect(X+7,Y+((s*3)%14),1,2);x.fillRect(X+9,Y+((s*3+7)%14),1,2)}if(!(L||R||U||D))x.fillRect(X+7,Y+7,2,1)}
 else{x.fillStyle='#4a2e18';x.fillRect(X+6,Y+8,2,1);x.fillRect(X+9,Y+6,1,1)}}}
{const f=drawIcon;drawIcon=function(x,k,X,Y,Sz){if(k!=='xeng')return f(x,k,X,Y,Sz);x.save();x.translate(X,Y);x.scale(Sz/16,Sz/16);const p=(a,b,w,h,c)=>P(x,a,b,w,h,c);
 // cán gỗ chéo + lưỡi xẻng
 for(let i=0;i<8;i++){p(3+i,12-i,2,2,'#8a5a32');p(3+i,12-i,1,1,'#b07a44')}p(2,12,3,3,'#6e4424');p(1,14,4,1,'#6e4424');
 p(10,1,5,6,'#8a96a2');p(11,1,4,5,'#b8c4ce');p(14,1,1,6,'#5a6672');p(10,6,4,2,'#5a6672');p(11,2,1,3,'#e4ecf2');x.restore()}}
// Cách chơi: thêm dòng
if(typeof HOW!=='undefined')HOW.splice(2,1,['xeng','Đào mương từ sông, ao ra ruộng: đất trong 2 ô quanh mương tự ướt. Nhà kính: đào sát giếng, hoặc dẫn mương ngoài vườn chạm tường nhà kính. Hạt gieo khô 2 đêm sẽ chết.']);
