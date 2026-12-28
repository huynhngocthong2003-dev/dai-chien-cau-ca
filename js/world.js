'use strict';
// ================= THẾ GIỚI: sinh bản đồ Rạn San Hô theo hạt giống =================
// Ô: 0 nước, 1 đá, 2 cát, 3 bãi cát trên bờ, 4 không khí, 6 gỗ tàu đắm
const WL=5;                                   // hàng mặt nước
const SOLID=new Uint8Array([0,1,1,1,0,0,1]);
let W=null;                                   // thế giới hiện tại

function genWorld(seed,zone='reef'){const Z=ZONES[zone],w=Z.w,h=Z.h,t=new Uint8Array(w*h),r=rng(seed);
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
 W={seed,zone,w,h,t,at,set,fl,deco,chests,oys,loose:[],floorTop,ent:[],cr:[],nextId:1};return W}

function solidAt(px,py){return SOLID[W.at(Math.floor(px/T),Math.floor(py/T))]}
const depthM=py=>Math.max(0,(py-WL*T)/T);
// đồ rơi trên đáy: mỗi chuyến lặn khác nhau
function genLoose(sess){const r=rng(sess*7+W.seed);W.loose=[];for(let i=0;i<10;i++){for(let k=0;k<20;k++){const x=20+Math.floor(r()*(W.w-35)),y=W.floorTop(x);if(y<0)continue;
 const d=y-WL,cand=TREK.filter(id=>TRES[id].src==='floor'&&d>=(TRES[id].d||0));if(!cand.length)continue;W.loose.push({id:'l'+i,k:cand[Math.floor(r()*cand.length)],x:x*T+8,y:y*T-3});break}}}
// điểm sinh sinh vật hợp lệ theo độ sâu
function spawnPoint(r,dmin,dmax,floor){for(let k=0;k<60;k++){const x=16+Math.floor(r()*(W.w-30)),y=WL+Math.max(2,dmin)+Math.floor(r()*(dmax-dmin+1));
 if(SOLID[W.at(x,y)]||W.at(x,y)!==0)continue;if(floor){let yy=y;while(yy<W.h-2&&!SOLID[W.at(x,yy+1)])yy++;if(yy-WL>dmax+4)continue;return[x*T+8,yy*T+12]}return[x*T+8,y*T+8]}return null}
// đường ngắn nhất lên mặt nước (BFS trên lưới nước)
function pathToSurface(px,py){const w=W.w,h=W.h,sx=Math.floor(px/T),sy=Math.floor(py/T),prev=new Int32Array(w*h).fill(-1),q=new Int32Array(w*h);let qh=0,qt=0;
 const st=sy*w+sx;prev[st]=st;q[qt++]=st;let end=-1;
 while(qh<qt){const c=q[qh++],x=c%w,y=(c/w)|0;if(y<=WL){end=c;break}
  for(const[dx,dy]of[[0,-1],[1,0],[-1,0],[0,1]]){const X=x+dx,Y=y+dy;if(X<0||Y<0||X>=w||Y>=h)continue;const n=Y*w+X;if(prev[n]>=0||SOLID[W.t[n]])continue;prev[n]=c;q[qt++]=n}}
 if(end<0)return null;const L=[];let c=end;while(c!==st){L.push([(c%w)*T+8,((c/w)|0)*T+8]);c=prev[c]}return L.reverse()}
