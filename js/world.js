'use strict';
// ================= THẾ GIỚI: sinh bản đồ Rạn San Hô theo hạt giống =================
// Ô: 0 nước, 1 đá, 2 cát, 3 bãi cát trên bờ, 4 không khí, 6 gỗ tàu đắm
const WL=5;                                   // hàng mặt nước
const SOLID=new Uint8Array([0,1,1,1,0,0,1]);
let W=null;                                   // thế giới hiện tại

function genWorld(seed,zone='reef'){if(zone==='kelp')return genKelp(seed);if(zone==='cave')return genCave(seed);if(zone==='wreck')return genWreck(seed);if(zone==='jelly')return genJelly(seed);if(zone==='abyss')return genAbyss(seed);const Z=ZONES[zone],w=Z.w,h=Z.h,t=new Uint8Array(w*h),r=rng(seed);
 const at=(x,y)=>x<0||y<0||x>=w||y>=h?1:t[y*w+x],set=(x,y,v)=>{if(x>=0&&y>=0&&x<w&&y<h)t[y*w+x]=v};
 const nz=(x,f,s)=>noise1(x*f,seed+s);
 // đáy biển theo cột
 const fl=new Int16Array(w);
 for(let x=0;x<w;x++){let f;
  if(x<10)f=3;else if(x<20)f=lerp(4,13,(x-10)/10);
  else if(x<95)f=13+nz(x,.09,1)*6+nz(x,.31,2)*3;
  else if(x<106)f=lerp(13+nz(95,.09,1)*6+nz(95,.31,2)*3,33,(x-95)/11);
  else if(x<148)f=32+nz(x,.08,3)*6+nz(x,.27,4)*3;
  else if(x<160)f=lerp(32+nz(148,.08,3)*6+nz(148,.27,4)*3,58,(x-148)/12);
  else if(x<214)f=58+nz(x,.07,5)*8+nz(x,.3,6)*3+Math.max(0,8-Math.abs(x-186)*.5);
  else f=lerp(66,8,Math.min(1,(x-214)/10));
  fl[x]=Math.round(f)}
 for(let x=0;x<w;x++)for(let y=0;y<h;y++){const f=fl[x];let v;
  if(y<WL)v=y>=f?3:4;else if(y<f)v=0;else v=(y===f&&f<45&&Math.abs(fl[Math.min(w-1,x+1)]-f)<2)?2:1;
  if(x<10&&y>=f)v=3;if(x===0||x===w-1||y===h-1)v=1;t[y*w+x]=v}
 // trụ đá trên rạn
 for(let i=0;i<7;i++){const x=24+Math.floor(r()*120),hh=3+Math.floor(r()*6),ww=2+Math.floor(r()*2);for(let a=0;a<ww;a++)for(let b=0;b<hh;b++)set(x+a,fl[x+a]-b-1,1)}
 // vòm đá (có chỗ nấp bên dưới)
 const arches=[];for(let i=0;i<3;i++){const x=30+Math.floor(r()*100),y=fl[x]-5,ln=6+Math.floor(r()*4);
  for(let a=0;a<ln;a++){set(x+a,y,1);set(x+a,y-1,1);if(a===0||a===ln-1)for(let b=y;b<fl[x+a];b++)set(x+a,b,1)}arches.push([x+Math.floor(ln/2),y+1])}
 // hang động: sâu đất đục đường
 const chests=[];let cid=0;
 const carve=(cx,cy,rad)=>{for(let a=-3;a<=3;a++)for(let b=-3;b<=3;b++){if(a*a+b*b>rad*rad)continue;const X=Math.round(cx+a),Y=Math.round(cy+b);if(X>1&&X<w-2&&Y>WL+2&&Y<h-2)set(X,Y,0)}};
 for(const sx of[40,70,118,170,196]){let x=sx+Math.floor(r()*10),y=fl[x]-1,dir=r()<.5?-1:1,len=40+Math.floor(r()*35);
  for(let s=0;s<len;s++){carve(x,y,1.6+r()*.8);x+=dir*(.6+r()*.7);y+=.35+r()*.5;if(r()<.08)dir=-dir;if(y>h-6)y=h-6}
  carve(x,y,3);const yy=Math.round(y)+2;let cy=Math.round(y);while(cy<h-3&&!SOLID[at(Math.round(x),cy+1)])cy++;
  chests.push({id:'c'+(cid++),x:Math.round(x),y:cy})}
 // tàu đắm
 const wx=120,wf=fl[wx];for(let x=wx;x<=wx+12;x++){set(x,wf,6);if(x<wx+5||x>wx+6)set(x,wf-6,6)}
 for(let y=wf-6;y<=wf;y++){set(wx,y,6);if(y<wf-3||y===wf)set(wx+12,y,6)}
 for(let x=wx+1;x<wx+12;x++)for(let y=wf-5;y<wf;y++)set(x,y,0);
 chests.push({id:'c'+(cid++),x:wx+3,y:wf-1,wreck:1},{id:'c'+(cid++),x:wx+9,y:wf-1,wreck:1});
 for(const[x,y]of arches)if(!SOLID[at(x,y)]){let yy=y;while(!SOLID[at(x,yy+1)])yy++;chests.push({id:'c'+(cid++),x,y:yy})}
 // trang trí đáy
 const deco=[],floorTop=x=>{for(let y=WL;y<h;y++)if(SOLID[at(x,y)]&&!SOLID[at(x,y-1)]&&at(x,y-1)===0)return y;return-1};
 for(let x=12;x<w-12;x++){const y=floorTop(x);if(y<0)continue;const d=y-WL,v=r();
  if(d<30&&v<.16)deco.push({k:'coral',x,y,v:Math.floor(r()*4),c:Math.floor(r()*5)});
  else if(v<.30)deco.push({k:'weed',x,y,v:3+Math.floor(r()*(d<30?6:4)),ph:r()*6});
  else if(d<18&&v<.36)deco.push({k:'anem',x,y,ph:r()*6});
  else if(v<.40)deco.push({k:'star',x,y,c:Math.floor(r()*3)});
  else if(v<.44)deco.push({k:'shell',x,y});
  else if(d>35&&v<.5)deco.push({k:'vent',x,y,ph:r()*6})}
 // con trai (tài nguyên tái sinh)
 const oys=[];for(let i=0;i<12;i++){for(let k=0;k<20;k++){const x=22+Math.floor(r()*(w-40)),y=floorTop(x);if(y<0||y-WL<6)continue;if(oys.some(o=>Math.abs(o.x-x)<4))continue;oys.push({id:'o'+i,x,y:y-1});break}}
 // cột mốc hạt giống cho đồ rơi ngẫu nhiên từng chuyến
 W={seed,zone,w,h,t,at,set,fl,deco,chests,oys,loose:[],floorTop,ent:[],cr:[],nextId:1,kelp:[]};return W}
// ---- Rừng Tảo: sườn thoải 20–30 m, dốc xuống đáy rừng 40–50 m. Tảo bẹ mọc thành cụm, cao gần tới mặt nước ----
function genKelp(seed){const Z=ZONES.kelp,w=Z.w,h=Z.h,t=new Uint8Array(w*h),r=rng(seed);
 const at=(x,y)=>x<0||y<0||x>=w||y>=h?1:t[y*w+x],set=(x,y,v)=>{if(x>=0&&y>=0&&x<w&&y<h)t[y*w+x]=v};
 const nz=(x,f,s)=>noise1(x*f,seed+s),fl=new Int16Array(w);
 const up=x=>25+nz(x,.08,1)*6+nz(x,.29,2)*2,dn=x=>46+nz(x,.07,3)*6+nz(x,.27,4)*2;
 for(let x=0;x<w;x++){let f;if(x<14)f=lerp(12,16,x/14);else if(x<28)f=lerp(16,up(28),(x-14)/14);else if(x<112)f=up(x);
  else if(x<126)f=lerp(up(112),dn(126),(x-112)/14);else if(x<190)f=dn(x);else f=lerp(dn(190),20,(x-190)/10);fl[x]=Math.round(f)}
 for(let x=0;x<w;x++)for(let y=0;y<h;y++){const f=fl[x];let v=y<WL?4:y<f?0:(y===f&&Math.abs(fl[Math.min(w-1,x+1)]-f)<2&&hash2(x,0,seed)<.75)?2:1;if(((x===0||x===w-1)&&y>=WL)||y===h-1)v=1;t[y*w+x]=v}
 // tảng đá và gờ đá
 const chests=[];let cid=0;
 for(let i=0;i<11;i++){const x=20+Math.floor(r()*165),ww=2+Math.floor(r()*4),hh=2+Math.floor(r()*4);for(let a=0;a<ww;a++)for(let b=0;b<hh-(a===0||a===ww-1?1:0);b++)set(x+a,fl[x+a]-b-1,1)}
 // khe đá có rương (nửa trên 2 cái, đáy rừng 3 cái)
 for(const sx of[50,90,135,160,180]){const x=sx+Math.floor(r()*8),y0=fl[x];for(let a=-1;a<=2;a++)for(let b=0;b<3;b++)set(x+a,y0+b,0);for(let a=-2;a<=3;a++)set(x+a,y0-1,a<-1||a>2?1:0);
  set(x-2,y0-2,1);set(x+3,y0-2,1);chests.push({id:'k'+(cid++),x,y:y0+2})}
 const floorTop=x=>{for(let y=WL;y<h;y++)if(SOLID[at(x,y)]&&!SOLID[at(x,y-1)]&&at(x,y-1)===0)return y;return-1};
 // tảo bẹ: cụm dày, chừa khoảng trống để bơi
 const kelp=[];for(let x=18;x<w-8;x++){const y=floorTop(x);if(y<0)continue;const dense=nz(x,.06,9);if(r()>(dense>.45?.72:.25))continue;
  const top=WL+2+Math.floor(r()*6)+(y-WL>40?8:0),len=y-top;if(len<6)continue;kelp.push({x:x*T+4+Math.floor(r()*8),y:y*T+2,len,ph:r()*6,f:r()<.38?1:0,b:0})}
 const deco=[];for(let x=12;x<w-8;x++){const y=floorTop(x);if(y<0)continue;const v=r();
  if(v<.22)deco.push({k:'weed',x,y,v:2+Math.floor(r()*4),ph:r()*6});else if(v<.29)deco.push({k:'star',x,y,c:Math.floor(r()*3)});else if(v<.35)deco.push({k:'shell',x,y})}
 const oys=[];for(let i=0;i<10;i++){for(let k=0;k<20;k++){const x=22+Math.floor(r()*(w-35)),y=floorTop(x);if(y<0)continue;if(oys.some(o=>Math.abs(o.x-x)<4))continue;oys.push({id:'ko'+i,x,y:y-1});break}}
 W={seed,zone:'kelp',w,h,t,at,set,fl,deco,chests,oys,loose:[],floorTop,ent:[],cr:[],nextId:1,kelp};return W}
// Vực Đá Ngầm: thềm cạn, giếng đá dẫn xuống ba khoang hang tối nối bằng đường hầm, có túi khí dưới trần
function genCave(seed){const Z=ZONES.cave,w=Z.w,h=Z.h,t=new Uint8Array(w*h),r=rng(seed);
 const at=(x,y)=>x<0||y<0||x>=w||y>=h?1:t[y*w+x],set=(x,y,v)=>{if(x>=0&&y>=0&&x<w&&y<h)t[y*w+x]=v};
 const nz=(x,f,s)=>noise1(x*f,seed+s),fl=new Int16Array(w);
 for(let x=0;x<w;x++){let f;if(x<14)f=lerp(12,16,x/14);else if(x<24)f=lerp(16,20,(x-14)/10);else if(x<40)f=20+nz(x,.2,1)*2;else f=22+nz(x,.1,2)*3;fl[x]=Math.round(f)}
 for(let x=0;x<w;x++)for(let y=0;y<h;y++){let v=y<WL?4:y<fl[x]?0:1;if(((x===0||x===w-1)&&y>=WL)||y>=h-2)v=1;t[y*w+x]=v}
 const dig=(cx,cy,rx,ry)=>{for(let x=Math.floor(cx-rx-1);x<=cx+rx+1;x++)for(let y=Math.floor(cy-ry-1);y<=cy+ry+1;y++){const q=((x-cx)/rx)**2+((y-cy)/ry)**2;if(q<1&&x>0&&x<w-1&&y>WL&&y<h-2)set(x,y,0)}};
 const tunnel=(pts,rad)=>{for(let i=0;i<pts.length-1;i++){const[a,b]=[pts[i],pts[i+1]],n=Math.ceil(Math.hypot(b[0]-a[0],b[1]-a[1]));for(let k=0;k<=n;k++){const u=k/n,x=lerp(a[0],b[0],u),y=lerp(a[1],b[1],u);dig(x,y+Math.sin(x*.4+seed)*.8,rad+nz(x+y,.3,5)*.8,rad)}}};
 // khoang hang (tâm, bán kính) - độ sâu = y - WL
 const ch=[[78,45,24,6.5],[134,52,20,7],[96,72,36,7.5]];
 for(const[cx,cy,rx,ry]of ch){dig(cx,cy,rx,ry);for(let i=0;i<7;i++)dig(cx-rx+6+r()*(rx*2-12),cy+(r()-.5)*ry,3+r()*4,2+r()*2)}
 tunnel([[44,21],[45,30],[48,38],[56,43]],2.4);          // giếng đá từ thềm cạn
 tunnel([[100,46],[112,49],[122,50]],2.2);               // hầm nối khoang 1 - 2
 tunnel([[148,55],[152,62],[146,68],[128,72]],2.3);      // hầm xuống khoang sâu
 tunnel([[62,49],[60,58],[66,66],[72,70]],2);            // lối tắt hẹp khoang 1 - khoang sâu
 // túi khí: vòm nhỏ trên trần mỗi khoang
 const air=[];for(const[cx,cy,rx,ry]of ch){const ax=Math.round(cx+(r()-.5)*rx),top=Math.round(cy-ry-2);dig(ax,top+1,4.5,2.6);const wl=top+2;air.push({x0:(ax-4)*T,x1:(ax+5)*T,y:wl*T,top:(top-2)*T})}
 const floorTop=x=>{for(let y=WL;y<h;y++)if(SOLID[at(x,y)]&&!SOLID[at(x,y-1)]&&at(x,y-1)===0)return y;return-1};
 const floorsAt=x=>{const L=[];for(let y=WL+1;y<h;y++)if(SOLID[at(x,y)]&&at(x,y-1)===0)L.push(y);return L};
 const ceilsAt=x=>{const L=[];for(let y=WL+1;y<h-1;y++)if(SOLID[at(x,y)]&&at(x,y+1)===0)L.push(y);return L};
 const chests=[],deco=[],oys=[];let cid=0;
 for(const[cx,cy,rx]of[[60,0,0],[90,0,0],[134,0,0],[80,0,0],[115,0,0]].map((q,i)=>i<2?[q[0],45]:i===2?[134,52]:[q[0],72])){let best=null;for(let x=cx-6;x<=cx+6;x++)for(const y of floorsAt(x))if(Math.abs(y-cy)<10&&(!best||Math.abs(x-cx)<Math.abs(best[0]-cx)))best=[x,y];if(best)chests.push({id:'c'+(cid++),x:best[0],y:best[1]-1})}
 for(let x=12;x<w-4;x++){for(const y of floorsAt(x)){const v=r(),d=y-WL;if(d<18){if(v<.2)deco.push({k:'weed',x,y,v:2+Math.floor(r()*3),ph:r()*6});else if(v<.26)deco.push({k:'shell',x,y})}
   else if(v<.07)deco.push({k:'crys',x,y,c:Math.floor(r()*2)});else if(v<.12)deco.push({k:'shell',x,y});else if(v<.15&&oys.length<8&&!oys.some(o=>Math.abs(o.x-x)<4))oys.push({id:'co'+oys.length,x,y:y-1})}
  for(const y of ceilsAt(x))if(y-WL>16&&r()<.16)deco.push({k:'stal',x,y,v:1+Math.floor(r()*3)})}
 W={seed,zone:'cave',w,h,t,at,set,fl,deco,chests,oys,loose:[],floorTop,ent:[],cr:[],nextId:1,kelp:[],air,dark:20};return W}
// Tàu Đắm: bãi cát sâu, xác tàu gỗ lớn nằm trên đáy. 3 khoang + phòng thuyền trưởng, ngăn bằng cửa sập gỉ (giữ nút để cạy).
function genWreck(seed){const Z=ZONES.wreck,w=Z.w,h=Z.h,t=new Uint8Array(w*h),r=rng(seed);
 const at=(x,y)=>x<0||y<0||x>=w||y>=h?1:t[y*w+x],set=(x,y,v)=>{if(x>=0&&y>=0&&x<w&&y<h)t[y*w+x]=v};
 const nz=(x,f,s)=>noise1(x*f,seed+s),fl=new Int16Array(w),F=WL+52;
 for(let x=0;x<w;x++){let f;if(x<14)f=lerp(12,16,x/14);else if(x<34)f=lerp(16,WL+40,(x-14)/20);else if(x<60)f=lerp(WL+40,F,(x-34)/26)+nz(x,.2,1)*1.5;else if(x<150)f=F;else f=lerp(F,WL+62,Math.min(1,(x-150)/16))+nz(x,.2,3)*1.5;fl[x]=Math.round(f)}
 for(let x=0;x<w;x++)for(let y=0;y<h;y++){let v=y<WL?4:y<fl[x]?0:1;if(((x===0||x===w-1)&&y>=WL)||y>=h-2)v=1;t[y*w+x]=v}
 // thân tàu: mũi bên trái (cong), đuôi phẳng bên phải
 const x0=72,x1=142,yd=F-13,yb=F,yB=x=>yb-Math.max(0,Math.round((x0+10-x)*.6));
 for(let x=x0;x<=x1;x++){for(let y=yd;y<=yB(x);y++)set(x,y,0);set(x,yB(x),6);set(x,yB(x)+1,6);set(x,yd,6)}
 for(let y=yd;y<=yB(x0);y++)set(x0,y,6);for(let y=yd-7;y<=yb;y++)set(x1,y,6);
 for(let x=x0+1;x<x0+4;x++)set(x,yd-1,6);                    // mép mũi
 for(let y=yd+2;y<=yd+4;y++)set(x0,y,0);                      // lỗ thủng ở mũi
 for(let x=x0+18;x<=x0+21;x++)set(x,yd,0);                    // lỗ thủng trên boong
 const bh=[x0+28,x0+48];for(const bx of bh)for(let y=yd+1;y<yb;y++)set(bx,y,6);
 for(let y=yd-16;y<yd;y++)set(x0+36,y,6);                     // cột buồm gãy
 for(let x=x0+33;x<=x0+39;x++)set(x,yd-13,6);
 // phòng thuyền trưởng trên boong ở đuôi
 const cx0=x1-14;for(let x=cx0;x<=x1;x++){set(x,yd-7,6);for(let y=yd-6;y<yd;y++)set(x,y,x===cx0?6:0)}set(x1,yd-3,6);
 // cửa sập: tile 6 cho tới khi cạy xong
 const hatch=[{id:'h0',x:bh[0],y:yb-3,w:1,h:3},{id:'h1',x:bh[1],y:yd+1,w:1,h:3},{id:'h2',x:cx0,y:yd-3,w:1,h:3}];
 for(const q of hatch){for(let i=0;i<q.w;i++)for(let j=0;j<q.h;j++)set(q.x+i,q.y+j,6);q.cx=(q.x+q.w/2)*T;q.cy=(q.y+q.h/2)*T}
 const air=[{x0:(cx0+1)*T,x1:x1*T,y:(yd-4)*T,top:(yd-7)*T}];
 const floorTop=x=>{for(let y=WL;y<h;y++)if(SOLID[at(x,y)]&&!SOLID[at(x,y-1)]&&at(x,y-1)===0)return y;return-1};
 const chests=[{id:'c0',x:x0+12,y:yb-1},{id:'c1',x:x0+38,y:yb-1},{id:'c2',x:x0+60,y:yb-1},{id:'c3',x:164,y:fl[164]-1},{id:'c4',x:x1-4,y:yd-1,cap:1}];
 const deco=[],oys=[];
 for(let x=12;x<w-4;x++){const y=fl[x],d=y-WL,v=r();if(x>=x0-2&&x<=x1+2)continue;
  if(d<30){if(v<.2)deco.push({k:'weed',x,y,v:2+Math.floor(r()*3),ph:r()*6});else if(v<.28)deco.push({k:'shell',x,y})}
  else if(v<.06)deco.push({k:'barrel',x,y});else if(v<.1)deco.push({k:'star',x,y,c:Math.floor(r()*3)});else if(v<.16)deco.push({k:'shell',x,y});else if(v<.3&&oys.length<6&&!oys.some(o=>Math.abs(o.x-x)<5))oys.push({id:'wo'+oys.length,x,y:y-1})}
 deco.push({k:'cannon',x:x0-6,y:fl[x0-6]},{k:'anchor',x:x1+5,y:fl[x1+5]},{k:'barrel',x:x0+6,y:yb},{k:'barrel',x:x0+44,y:yb},{k:'barrel',x:x0+55,y:yb});
 W={seed,zone:'wreck',w,h,t,at,set,fl,deco,chests,oys,loose:[],floorTop,ent:[],cr:[],nextId:1,kelp:[],air,hatch,hull:{x0:x0*T,x1:(x1+1)*T,y0:(yd-7)*T,y1:(yb+1)*T},dark:20};return W}
// Rừng Sứa: dốc thẳm xuống vùng nước sâu, các cột đá cao mọc từ đáy (có gờ và hốc), đáy 70-78 m. Tối, sứa là nguồn sáng.
function genJelly(seed){const Z=ZONES.jelly,w=Z.w,h=Z.h,t=new Uint8Array(w*h),r=rng(seed);
 const at=(x,y)=>x<0||y<0||x>=w||y>=h?1:t[y*w+x],set=(x,y,v)=>{if(x>=0&&y>=0&&x<w&&y<h)t[y*w+x]=v};
 const nz=(x,f,s)=>noise1(x*f,seed+s),fl=new Int16Array(w);
 for(let x=0;x<w;x++){let f;if(x<14)f=lerp(12,16,x/14);else if(x<22)f=lerp(16,WL+20,(x-14)/8);else if(x<34)f=lerp(WL+20,WL+62,(x-22)/12)+nz(x,.3,1)*2;else f=WL+71+nz(x,.06,2)*3+nz(x,.25,3)*1.2;fl[x]=Math.round(Math.min(h-3,f))}
 for(let x=0;x<w;x++)for(let y=0;y<h;y++){let v=y<WL?4:y<fl[x]?0:1;if(((x===0||x===w-1)&&y>=WL)||y>=h-2)v=1;t[y*w+x]=v}
 // cột đá: thân lượn sóng, đỉnh ở 48-58 m, vài gờ nhô ngang
 const pil=[];for(const px0 of[52,80,106,132,158]){const px=px0+Math.round((r()-.5)*6),top=WL+46+Math.floor(r()*12),rad=2+r()*1.4;pil.push([px,top]);
  for(let y=top;y<h;y++){const rr=rad+Math.sin(y*.35+px)*.9+(y>fl[px]-6?(y-fl[px]+6)*.6:0);for(let x=Math.floor(px-rr);x<=Math.ceil(px+rr);x++)if(Math.abs(x-px)<=rr)set(x,y,1)}
  for(let k=0;k<2;k++){const ly=top+4+Math.floor(r()*10),dir=r()<.5?-1:1,ln=3+Math.floor(r()*4);for(let i=0;i<ln;i++){set(px+dir*(Math.ceil(rad)+i),ly,1);if(i<ln-2)set(px+dir*(Math.ceil(rad)+i),ly+1,1)}}
  // hốc trong thân cột
  const hy=top+8+Math.floor(r()*6);for(let x=px-1;x<=px+1;x++)for(let y=hy;y<hy+2;y++)set(x,y,0);set(px+(r()<.5?-2:2),hy,0)}
 const floorTop=x=>{for(let y=WL;y<h;y++)if(SOLID[at(x,y)]&&!SOLID[at(x,y-1)]&&at(x,y-1)===0)return y;return-1};
 const floorsAt=x=>{const L=[];for(let y=WL+1;y<h;y++)if(SOLID[at(x,y)]&&at(x,y-1)===0)L.push(y);return L};
 const chests=[],deco=[],oys=[];let cid=0;
 const cx=[[pil[0][0],pil[0][1]],[pil[2][0],pil[2][1]],[66,99],[120,99],[150,99]];
 for(const[x0,y0]of cx){let best=null;for(let x=x0-5;x<=x0+5;x++)for(const y of floorsAt(x))if(y0===99?y>WL+60:Math.abs(y-y0)<3)if(!best||Math.abs(x-x0)<Math.abs(best[0]-x0))best=[x,y];if(best)chests.push({id:'c'+(cid++),x:best[0],y:best[1]-1})}
 for(let x=12;x<w-4;x++)for(const y of floorsAt(x)){const v=r(),d=y-WL;if(d<30){if(v<.2)deco.push({k:'weed',x,y,v:2+Math.floor(r()*3),ph:r()*6});continue}
  if(v<.08)deco.push({k:'crys',x,y,c:1});else if(v<.16)deco.push({k:'anem',x,y,ph:r()*6});else if(v<.2&&oys.length<6&&!oys.some(o=>Math.abs(o.x-x)<5))oys.push({id:'jo'+oys.length,x,y:y-1})}
 W={seed,zone:'jelly',w,h,t,at,set,fl,deco,chests,oys,loose:[],floorTop,ent:[],cr:[],nextId:1,kelp:[],dark:20};return W}
// Vực Thẳm: thềm cạn 20 m rồi một khe vực uốn lượn thẳng xuống, gờ đá và hốc hai bên, đáy là bãi rộng có miệng phun nhiệt ở ~145 m.
function genAbyss(seed){const Z=ZONES.abyss,w=Z.w,h=Z.h,t=new Uint8Array(w*h),r=rng(seed);
 const at=(x,y)=>x<0||y<0||x>=w||y>=h?1:t[y*w+x],set=(x,y,v)=>{if(x>=0&&y>=0&&x<w&&y<h)t[y*w+x]=v};
 const nz=(x,f,s)=>noise1(x*f,seed+s),fl=new Int16Array(w);
 for(let x=0;x<w;x++){let f;if(x<14)f=lerp(12,16,x/14);else if(x<30)f=lerp(16,WL+20,(x-14)/16);else f=WL+21+nz(x,.15,1)*1.5;fl[x]=Math.round(f)}
 for(let x=0;x<w;x++)for(let y=0;y<h;y++){let v=y<WL?4:y<fl[x]?0:1;if(((x===0||x===w-1)&&y>=WL)||y>=h-2)v=1;t[y*w+x]=v}
 const dig=(cx,cy,rx,ry)=>{for(let x=Math.floor(cx-rx-1);x<=cx+rx+1;x++)for(let y=Math.floor(cy-ry-1);y<=cy+ry+1;y++){const q=((x-cx)/rx)**2+((y-cy)/ry)**2;if(q<1&&x>0&&x<w-1&&y>WL&&y<h-3)set(x,y,0)}};
 const ccx=y=>78+Math.sin(y*.045+seed%7)*16+Math.sin(y*.13)*4,chw=y=>8+Math.sin(y*.08+1)*2.5;
 for(let y=WL+19;y<WL+142;y++){const c=ccx(y),hw=chw(y);for(let x=Math.floor(c-hw);x<=Math.ceil(c+hw);x++)if(x>0&&x<w-1)set(x,y,0)}
 dig(76,WL+144,62,7);for(let i=0;i<9;i++)dig(20+r()*112,WL+143+r()*3,4+r()*6,2+r()*2);
 // gờ đá nhô ra trong khe
 for(let k=0;k<9;k++){const y=WL+32+k*12+Math.floor(r()*4),c=ccx(y),hw=chw(y),dir=k%2?1:-1,ln=3+Math.floor(r()*3);for(let i=0;i<ln;i++){const x=Math.round(c+dir*(hw-i));set(x,y,1);if(i<ln-1)set(x,y+1,1)}}
 // hốc hai bên vách: chỗ đặt rương và túi khí
 const alc=[];for(const[dy,side]of[[52,1],[82,-1],[108,1]]){const y=WL+dy,c=ccx(y),hw=chw(y),ax=Math.round(c+side*(hw+5));dig(ax,y,5.5,3.2);dig(Math.round(c+side*(hw+1)),y+1,3,2.2);alc.push([ax,y,side])}
 const floorsAt=x=>{const L=[];for(let y=WL+1;y<h;y++)if(SOLID[at(x,y)]&&at(x,y-1)===0)L.push(y);return L};
 const floorTop=x=>{for(let y=WL;y<h;y++)if(SOLID[at(x,y)]&&!SOLID[at(x,y-1)]&&at(x,y-1)===0)return y;return-1};
 const lowFloor=x=>{const L=floorsAt(x);return L.length?L[L.length-1]:-1};
 const chests=[],deco=[],oys=[];let cid=0;
 for(const[ax,ay]of alc){let y=ay;while(y<h-2&&!SOLID[at(ax,y+1)])y++;chests.push({id:'c'+(cid++),x:ax,y})}
 for(const x0 of[30,96,128]){const y=lowFloor(x0);if(y>WL+120)chests.push({id:'c'+(cid++),x:x0,y:y-1})}
 // túi khí trong hốc giữa
 const[mx,my]=alc[1];dig(mx,my-3,3.5,2);const air=[{x0:(mx-3)*T,x1:(mx+4)*T,y:(my-2)*T,top:(my-5)*T}];
 for(let x=12;x<w-4;x++)for(const y of floorsAt(x)){const v=r(),d=y-WL;if(d<30){if(v<.2)deco.push({k:'weed',x,y,v:2+Math.floor(r()*3),ph:r()*6});else if(v<.26)deco.push({k:'shell',x,y});continue}
  if(d>130){if(v<.07&&!deco.some(q=>q.k==='vent'&&Math.abs(q.x-x)<6))deco.push({k:'vent',x,y});else if(v<.13)deco.push({k:'crys',x,y,c:1});else if(v<.17&&oys.length<5&&!oys.some(o=>Math.abs(o.x-x)<6))oys.push({id:'ao'+oys.length,x,y:y-1})}
  else if(v<.05)deco.push({k:'crys',x,y,c:0})}
 W={seed,zone:'abyss',w,h,t,at,set,fl,deco,chests,oys,loose:[],floorTop:lowFloor,ent:[],cr:[],nextId:1,kelp:[],air,dark:20};return W}
function openHatch(id){const q=W.hatch&&W.hatch.find(z=>z.id===id);if(!q)return;G.sessSt.hatch[id]=1;for(let i=0;i<q.w;i++)for(let j=0;j<q.h;j++)W.set(q.x+i,q.y+j,0)}
const inAir=(px,py)=>W.air&&W.air.find(a=>px>a.x0&&px<a.x1&&py<a.y+12&&py>a.top);
// hải lưu: theo đồng hồ chung nên mọi máy trong phòng thấy giống nhau. Chu kỳ 18 s: 2.5 s báo trước, 4 s dòng chảy.
// hải lưu: Rừng Tảo mỗi 18 giây (mạnh), Tàu Đắm mỗi 30 giây (dài hơn, yếu hơn)
function current(){if(!W||(W.zone!=='kelp'&&W.zone!=='wreck'))return{s:0,v:0};const wk=W.zone==='wreck',P=wk?30:18,L=wk?6:4,V=wk?44:58;const tt=Date.now()/1000,n=Math.floor(tt/P),ph=tt-n*P,dir=hash2(n,7,W.seed)<.5?-1:1;
 if(ph<2.5)return{s:1,v:0,dir};if(ph<2.5+L){const k=Math.sin((ph-2.5)/L*Math.PI);return{s:2,v:dir*V*k,dir}}return{s:0,v:0,dir}}
// nước đục: Rạn San Hô, Rừng Tảo, Tàu Đắm, mỗi 4 phút một đợt 60 giây; -1 = sắp tới (báo trước 10 giây)
function murk(){if(!W||!['reef','kelp','wreck'].includes(W.zone))return 0;const P=240,ph=(Date.now()/1000+hash2(3,5,W.seed)*P)%P;
 if(ph<150)return ph>140?-1:0;const f=ph-150;return f<8?f/8:f>52?Math.max(0,(60-f)/8):1}

function solidAt(px,py){return SOLID[W.at(Math.floor(px/T),Math.floor(py/T))]}
const depthM=py=>Math.max(0,(py-WL*T)/T);
// đồ rơi trên đáy: mỗi chuyến lặn khác nhau
function genLoose(sess){const r=rng(sess*7+W.seed);W.loose=[];for(let i=0;i<10;i++){for(let k=0;k<20;k++){const x=20+Math.floor(r()*(W.w-35)),y=W.floorTop(x);if(y<0)continue;
 const d=y-WL,cand=TREK.filter(id=>TRES[id].src==='floor'&&(tzone(id)===W.zone||(id==='xuvang'&&r()<.3))&&d>=(TRES[id].d||0));if(!cand.length)continue;W.loose.push({id:'l'+i,k:cand[Math.floor(r()*cand.length)],x:x*T+8,y:y*T-3});break}}}
// điểm sinh sinh vật hợp lệ theo độ sâu
function spawnPoint(r,dmin,dmax,floor){for(let k=0;k<60;k++){const x=16+Math.floor(r()*(W.w-30)),y=WL+Math.max(2,dmin)+Math.floor(r()*(dmax-dmin+1));
 if(SOLID[W.at(x,y)]||W.at(x,y)!==0)continue;if(floor){let yy=y;while(yy<W.h-2&&!SOLID[W.at(x,yy+1)])yy++;if(yy-WL>dmax+4)continue;return[x*T+8,yy*T+12]}return[x*T+8,y*T+8]}return null}
// đường ngắn nhất lên mặt nước (BFS trên lưới nước)
function pathToSurface(px,py){const w=W.w,h=W.h,sx=Math.floor(px/T),sy=Math.floor(py/T),prev=new Int32Array(w*h).fill(-1),q=new Int32Array(w*h);let qh=0,qt=0;
 const st=sy*w+sx;prev[st]=st;q[qt++]=st;let end=-1;
 while(qh<qt){const c=q[qh++],x=c%w,y=(c/w)|0;if(y<=WL){end=c;break}
  for(const[dx,dy]of[[0,-1],[1,0],[-1,0],[0,1]]){const X=x+dx,Y=y+dy;if(X<0||Y<0||X>=w||Y>=h)continue;const n=Y*w+X;if(prev[n]>=0||SOLID[W.t[n]])continue;prev[n]=c;q[qt++]=n}}
 if(end<0)return null;const L=[];let c=end;while(c!==st){L.push([(c%w)*T+8,((c/w)|0)*T+8]);c=prev[c]}return L.reverse()}
