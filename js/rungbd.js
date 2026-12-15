'use strict';
// ================= RỪNG BẠCH DƯƠNG: một vùng cố định trong Miền Hoang =================
// Rừng thân trắng ở phía Đông Bắc cổng. Giữa rừng có trảng cỏ, nhà gỗ để nấu mứt, tổ ong, xích đu và ao nhỏ.
// Đây là vùng tự thiết kế cho Vườn Quê, không dựa theo nhân vật hay bối cảnh của phim nào.
const RBD={x:WO+44,y:WO-36,r:20};
BIOME.push('Rừng Bạch Dương');BIOC.push('#e8e2cc');const RBDB=BIOME.length-1;
Object.assign(ITEMS,{mamxoi:{n:'Mâm xôi',t:'forage',price:35,e:14},mutxoi:{n:'Hũ mứt mâm xôi',t:'artisan',price:260,e:70}});
GOALS.push({k:'bachduong',n:'Tìm tới Rừng Bạch Dương',t:s=>s.rb&&s.rb.seen});
const rbIn=(x,y)=>{const dx=x-RBD.x,dy=y-RBD.y,e=Math.sqrt(dx*dx/(RBD.r*RBD.r)+dy*dy/(RBD.r*RBD.r*.64));return e+(vnoise(x/6,y/6,4241)-.5)*.3<1};
const rbClear=(x,y)=>Math.hypot(x-RBD.x,(y-RBD.y)*1.3)<7;
const RBDP=[RBD.x-11,RBD.y+5];// ao
// ---- địa hình
{const f=wInfo;wInfo=function(x,y){if(!rbIn(x,y))return f(x,y);
 if(Math.hypot(x-RBDP[0],(y-RBDP[1])*1.2)<2.9)return['W',RBDB];
 if(rbClear(x,y))return['G',RBDB];
 if((x===RBD.x||x===RBD.x+1)&&y>RBD.y+3)return['D',RBDB];
 return[hash2(x,y,4242)<.16?'Y':'G',RBDB]}}
{const f=solidAt;solidAt=function(m,x,y){if(m.wild&&m.get(x,y)==='Y')return true;return f(m,x,y)}}
// ---- đồ hái: mâm xôi, nấm mối; trảng cỏ và lối đi để trống
{const f=wObjs;wObjs=function(C){f(C);for(let j=0;j<16;j++)for(let i=0;i<16;i++){if(C.b[j*16+i]!==RBDB)continue;const x=C.cx*16+i,y=C.cy*16+j,k=x+','+y;delete C.o[k];
  if(C.t[j*16+i]!=='G'||rbClear(x,y))continue;const r=hash2(x,y,4243);if(r<.04)C.o[k]={k:'mamxoi',f:1};else if(r<.058)C.o[k]={k:'nammoi',f:1};else if(r<.08)C.o[k]={k:'branch',hp:1}}}}
{const f=wDeco;wDeco=function(C){f(C);for(let j=0;j<16;j++)for(let i=0;i<16;i++){if(C.b[j*16+i]!==RBDB)continue;const x=C.cx*16+i,y=C.cy*16+j,k=x+','+y;if(C.d[k]&&C.d[k].k==='bush'&&rbClear(x,y))delete C.d[k];
  if(C.t[j*16+i]==='G'&&!C.o[k]&&!C.d[k]&&!rbClear(x,y)&&hash2(x,y,4244)<.06)C.d[k]={k:'hoa',v:x+y}}}}
// ---- nhà gỗ, tổ ong, xích đu: cố định, không ai phá được
const RBDH=[[RBD.x+4,RBD.y-2],[RBD.x+5,RBD.y+1]];
{const f=mkWild;mkWild=function(){const m=f();for(let y=RBD.y-3;y<=RBD.y-1;y++)for(let x=RBD.x-2;x<=RBD.x+2;x++)m.solidB.add(key(x,y));
 m.spots.push({x:RBD.x,y:RBD.y-1,k:'rbnha'});RBDH.forEach(([a,b],i)=>{m.solidB.add(key(a,b));m.spots.push({x:a,y:b,k:'rbong',i})});
 m.solidB.add(key(RBD.x-5,RBD.y-2));m.solidB.add(key(RBD.x-3,RBD.y+2));return m}}
const rbS=()=>(S.rb=S.rb||{seen:0,ong:[-1,-1],nghi:-1});
{const f=useSpot;useSpot=function(sp){if(sp.k==='rbnha')return ui.open('rbnha');
 if(sp.k==='rbong'){const R=rbS();if(R.ong[sp.i]===S.days){toast('Ong đang nghỉ, mai quay lại nha.');return}if(!addItem('matong',1))return;R.ong[sp.i]=S.days;sfx('pick');pop(sp.x,sp.y,'#ffd23f');toast('Lấy được một hũ mật ong rừng.');return}
 return f(sp)}}
PANELS.rbnha=()=>{const R=rbS(),n=countItem('mamxoi'),rest=R.nghi===S.days;
 return['Nhà gỗ trong rừng',`<div class="sr">${img('mutxoi')}<div><b>Nấu mứt</b><small>5 Mâm xôi → 1 Hũ mứt (có ${n})</small></div><button class="sb" data-rbm${n<5?' disabled':''}>Nấu</button></div>
 <div class="sr">${img('matong')}<div><b>Nghỉ bên bếp lửa</b><small>Hồi 40 sức, mỗi ngày một lần</small></div><button class="sb" data-rbn${rest?' disabled':''}>${rest?'Đã nghỉ':'Nghỉ'}</button></div>`]};
$('#pn').addEventListener('click',e=>{if(PN!=='rbnha')return;const t=e.target.closest('[data-rbm],[data-rbn]');if(!t||t.disabled)return;const R=rbS();
 if('rbm' in t.dataset){if(countItem('mamxoi')<5)return;takeItem('mamxoi',5);addItem('mutxoi',1);sfx('coin');toast('Nấu xong một hũ mứt mâm xôi!')}
 else{if(R.nghi===S.days)return;R.nghi=S.days;S.energy=Math.min(S.emax,S.energy+40);sfx('pick');toast('Ấm áp quá... +40 sức')}ui.draw()});
// đánh dấu đã tìm thấy
{const f=update;update=function(dt){f(dt);if(mode!=='play'||!S||S.map!=='hoang')return;const R=rbS();if(!R.seen&&rbIn(Math.floor(S.px),Math.floor(S.py))){R.seen=1;toast('Khám phá: Rừng Bạch Dương','lv');sfx('lv')}}}
// dịch chuyển tới rừng khi đã tìm thấy
{const f=PANELS.wtravel;PANELS.wtravel=()=>{const r=f();if(rbS().seen)r[1]=r[1].replace('<button class="sb alt" data-wt="gate">','<button class="sb alt" data-wt="rb">Rừng Bạch Dương</button><button class="sb alt" data-wt="gate">');return r}}
$('#pn').addEventListener('click',e=>{const t=e.target.closest('[data-wt="rb"]');if(!t)return;wGo(RBD.x+.5,RBD.y+3.5,1);sfx('down')},true);
// bản đồ: chấm vùng rừng
{const f=drawWMap;drawWMap=function(){f();const c=document.getElementById('wmap');if(!c)return;const x=c.getContext('2d'),W=c.width,H=c.height,s=6;const ctr=S.map==='hoang'?[S.px,S.py]:[WO,WO];
 const X=W/2+(RBD.x/16-ctr[0]/16)*s,Y=H/2+(RBD.y/16-ctr[1]/16)*s;x.strokeStyle='#e8e2cc';x.lineWidth=1;x.setLineDash([2,2]);x.beginPath();x.ellipse(X,Y,RBD.r/16*s,RBD.r*.8/16*s,0,0,7);x.stroke();x.setLineDash([]);
 if(rbS().seen){x.fillStyle='#e8e2cc';x.font='bold 10px sans-serif';x.textAlign='center';x.fillText('Bạch Dương',X,Y-RBD.r*.8/16*s-3)}}}

// ---------- vẽ ----------
const BIRCH={};
function birchSprite(v){const id=v+'|'+S.season;if(BIRCH[id])return BIRCH[id];const[c,x]=mkCv(48,64);const r=rng(v*53+11),se=S.season;
 const lf=[['#8ad04a','#b4e86a','#5aa03a','#d8f49a'],['#6ac040','#9ad85a','#3e8a2e','#c4ec7a'],['#e8b830','#f4d050','#c88a20','#fff08a'],null][se];
 const tx=22+(v%2?-2:1);
 if(lf){for(let i=0;i<26;i++){const a=r()*6.283,d=r()*13,X=24+Math.cos(a)*d*.9,Y=22+Math.sin(a)*d*1.15-(v%2?3:0);ball(x,X|0,Y|0,4+(r()*3|0),3+(r()*2|0),lf)}}
 P(x,tx,14,5,48,'#eeeae0');P(x,tx,14,1,48,'#ffffff');P(x,tx+4,14,1,48,'#b8b2a4');
 for(let y=18;y<60;y+=4+(r()*4|0)){const w=2+(r()*2|0),a=r()<.5?tx:tx+5-w;P(x,a,y,w,1,'#2a2622');if(r()<.4)px(x,a+(a===tx?w:-1),y+1,'#4a4640')}
 if(!lf){x.strokeStyle='#d8d2c4';x.lineWidth=1;x.beginPath();for(const[a,b,cX,cY]of[[tx+2,30,10,14],[tx+2,24,38,10],[tx+2,36,36,26],[tx+2,20,16,6]]){x.moveTo(a,b);x.lineTo(cX,cY)}x.stroke();for(let i=0;i<10;i++)px(x,8+r()*32|0,6+r()*22|0,'#ffffff')}
 else for(let i=0;i<5;i++){const a=r()*6.283,d=r()*8;ball(x,24+Math.cos(a)*d|0,18+Math.sin(a)*d|0,3,2,lf)}
 P(x,tx-2,61,9,2,'#4a6a2a');return BIRCH[id]=outline(c)}
{const f=objSprite;objSprite=function(k,v=0){if(k!=='mamxoi')return f(k,v);const id=k+'|'+v;if(OBJC[id])return OBJC[id];const[c,x]=mkCv(16,16);
 ball(x,7,9,6,5,['#2e6a2a','#4a8a3a','#6aaa4a']);for(const[a,b]of[[4,7],[9,6],[11,10],[6,11],[8,9]]){P(x,a,b,2,2,'#d82a4a');px(x,a,b,'#ff6a8a')}return OBJC[id]={c:outline(c),ox:-1,oy:-1}}}
{const f=drawIcon;drawIcon=function(x,k,X,Y,Sz){const D={mamxoi:p=>{for(const[a,b]of[[5,4],[8,4],[3,7],[6,7],[9,7],[12,7],[5,10],[8,10],[10,10],[7,13]]){p(a-1,b-1,3,3,'#b81a3a');p(a-1,b-1,1,1,'#ff7a9a')}p(6,1,4,2,'#4a8a3a')},
  mutxoi:p=>{p(3,5,10,10,'#c8e0f0');p(4,7,8,7,'#a8183a');p(4,7,8,1,'#e04a6a');p(3,3,10,3,'#e8384a');for(const a of[4,8,11])p(a,3,1,1,'#fff4dc');p(5,9,6,3,'#f4ead0');p(6,10,4,1,'#a8183a')}};
 if(D[k]){x.save();x.translate(X,Y);x.scale(Sz/16,Sz/16);D[k]((a,b,w,h,c)=>P(x,a,b,w,h,c));x.restore();return}return f(x,k,X,Y,Sz)}}
function rbCabin(x){const X=(RBD.x-2)*16,Y=(RBD.y-3)*16,W=80;
 // tường gỗ tròn xếp chồng
 for(let i=0;i<6;i++){const yy=Y+8+i*7;P(x,X+2,yy,W-4,7,i%2?'#8a5430':'#9a6038');P(x,X+2,yy,W-4,2,'#b8804c');P(x,X+2,yy+6,W-4,1,'#5a3418');for(const e of[X,X+W-6]){ball(x,e+3,yy+3,3,3,['#6a3e20','#c89060','#e8b880'])}}
 // mái
 for(let i=0;i<18;i++){P(x,X-6+i*.2|0,Y-12+i,W+12-i*.4|0,1,i<2?'#4a8a3a':'#3a6a2a')}for(let i=0;i<5;i++)P(x,X-4,Y-8+i*4,W+8,1,'#2e5a22');P(x,X-6,Y+5,W+12,2,'#24461a');
 for(const[a,b]of[[10,-9],[30,-6],[52,-10],[64,-4]])ball(x,X+a,Y+b,3,2,['#2e5a22','#4a8a3a','#6aaa4a']);
 // ống khói, khói
 P(x,X+58,Y-22,8,14,'#7a6a5a');P(x,X+58,Y-22,8,2,'#9a8a7a');for(let i=0;i<3;i++){const t=(G.t*.5+i/3)%1;x.globalAlpha=.5*(1-t);x.fillStyle='#e8e4dc';x.beginPath();x.arc(X+62+Math.sin(t*6+i)*3,Y-26-t*22,3+t*4,0,7);x.fill()}x.globalAlpha=1;
 // cửa, cửa sổ, bậc
 P(x,X+32,Y+20,16,28,'#5a3418');P(x,X+34,Y+22,12,26,'#7a4a24');px(x,X+43,Y+35,'#ffd23f');P(x,X+30,Y+47,20,3,'#8a8478');
 const lit=hour()>=17.5||hour()<6;for(const a of[X+10,X+56]){P(x,a,Y+22,14,12,'#5a3418');P(x,a+2,Y+24,10,8,lit?'#ffd88a':'#9ac8e8');P(x,a+6,Y+24,1,8,'#5a3418');P(x,a+2,Y+27,10,1,'#5a3418');P(x,a-1,Y+34,16,2,'#7a4a24');for(const q of[a+1,a+5,a+9])ball(x,q+1,Y+33,1,1,['#b81a3a','#e8384a','#ff8aa0'])}
 // biển tên
 P(x,X+28,Y+11,24,7,'#e8d8b0');P(x,X+28,Y+11,24,1,'#6e4628');x.font='bold 4px sans-serif';x.textAlign='center';x.fillStyle='#5a2a14';x.fillText('NHÀ GỖ',X+40,Y+17)}
function rbHive(x,a,b,i){const X=a*16,Y=b*16;P(x,X+7,Y-2,2,18,'#6e4628');P(x,X+1,Y-6,14,3,'#8a5a32');
 for(let j=0;j<4;j++)P(x,X+3-(j===1||j===2?1:0),Y-3+j*3,10+(j===1||j===2?2:0),3,j%2?'#e0a030':'#f0c050');P(x,X+7,Y+5,2,2,'#3a2414');
 const R=S.rb&&S.rb.ong[i]===S.days;if(!R)for(let k=0;k<3;k++){const t=G.t*2+k*2.1+i;px(x,X+8+Math.cos(t)*7|0,Y+Math.sin(t*1.3)*5|0,'#2a2414');px(x,X+9+Math.cos(t)*7|0,Y+Math.sin(t*1.3)*5|0,'#ffd23f')}}
function rbSwing(x){const X=(RBD.x-5)*16,Y=(RBD.y-2)*16;x.drawImage(birchSprite(1),X-16,Y-48);const s=Math.sin(G.t*1.4)*3;
 x.strokeStyle='#8a6a3a';x.lineWidth=1;x.beginPath();x.moveTo(X+14,Y-26);x.lineTo(X+18+s,Y+8);x.moveTo(X+26,Y-26);x.lineTo(X+30+s,Y+8);x.stroke();P(x,X+16+s|0,Y+8,16,3,'#8a5430');P(x,X+16+s|0,Y+8,16,1,'#b8804c')}
function rbPicnic(x){const X=(RBD.x-3)*16,Y=(RBD.y+2)*16;P(x,X-6,Y+2,28,14,'#e8384a');for(let i=0;i<4;i++)for(let j=0;j<2;j++)if((i+j)%2)P(x,X-6+i*7,Y+2+j*7,7,7,'#fff4dc');
 P(x,X-1,Y+3,6,7,'#c8e0f0');P(x,X,Y+5,4,5,'#a8183a');P(x,X-1,Y+2,6,2,'#e8384a');P(x,X+9,Y+6,10,6,'#c89060');P(x,X+9,Y+6,10,2,'#e8b880');for(const a of[10,13,16])px(x,X+a,Y+9,'#d82a4a')}
{const f=extraDraw;extraDraw=function(D,m){f(D,m);if(!m.wild||Math.abs(S.px-RBD.x)>RBD.r+30||Math.abs(S.py-RBD.y)>RBD.r+24)return;
 const[cx,cy]=G.cam,vw=cv.width/K,vh=cv.height/K,x0=Math.floor(cx/16)-2,x1=Math.ceil((cx+vw)/16)+2,y0=Math.floor(cy/16)-1,y1=Math.ceil((cy+vh)/16)+4;
 for(let y=y0;y<=y1;y++)for(let x=x0;x<=x1;x++)if(m.get(x,y)==='Y')D.push([y+1,9,c=>c.drawImage(birchSprite(hash2(x,y,7)*4|0),x*16-16,y*16-48)]);
 D.push([RBD.y-.05,9,rbCabin]);RBDH.forEach(([a,b],i)=>D.push([b+.95,9,c=>rbHive(c,a,b,i)]));D.push([RBD.y-1.05,9,rbSwing]);D.push([RBD.y+2.4,9,rbPicnic])}}
// đèn trong nhà gỗ sáng ban đêm
{const f=lightList;lightList=function(m){const L=f(m);if(m&&m.wild&&Math.abs(S.px-RBD.x)<40&&Math.abs(S.py-RBD.y)<30)L.push({x:RBD.x*16+8,y:(RBD.y-1.5)*16,r:3.4*16});return L}}
// nhà gỗ, tổ ong được ưu tiên trước khi dùng công cụ
{const f=act;act=function(){if(G.fish||G.pause||G.place||S.map!=='hoang')return f();const[tx,ty]=frontTile();const sp=curMap().spots.find(s=>(s.k==='rbnha'||s.k==='rbong')&&s.x===tx&&s.y===ty);if(sp)return useSpot(sp);return f()}}
