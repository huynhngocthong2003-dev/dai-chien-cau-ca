'use strict';
// ================= PIXEL ART CHI TIẾT =================
// Mọi hình đều vẽ bằng mã: đổ bóng nhiều tầng màu, viền tối theo màu kề bên,
// vẽ sẵn một lần vào canvas nhỏ rồi dán lại (nhẹ cho máy).

// ---- viền tối kiểu 16-bit: mỗi điểm trống sát hình được tô bằng màu kề bên làm tối
function outline(src,k=.68){const w=src.width,h=src.height;const[c,x]=mkCv(w+2,h+2);const s=src.getContext('2d').getImageData(0,0,w,h).data;const o=x.createImageData(w+2,h+2),d=o.data;
 const A=(X,Y)=>X>=0&&Y>=0&&X<w&&Y<h&&s[(Y*w+X)*4+3]>110;
 for(let Y=0;Y<h+2;Y++)for(let X=0;X<w+2;X++){const sx=X-1,sy=Y-1;if(A(sx,sy))continue;let n=-1;
  for(const[a,b]of[[0,1],[0,-1],[1,0],[-1,0]])if(A(sx+a,sy+b)){n=((sy+b)*w+sx+a)*4;break}if(n<0)continue;const i=(Y*(w+2)+X)*4;
  d[i]=s[n]*(1-k)*.7+28;d[i+1]=s[n+1]*(1-k)*.55+16;d[i+2]=s[n+2]*(1-k)*.55+14;d[i+3]=255}
 x.putImageData(o,0,0);x.drawImage(src,1,1);return c}
const px=(x,X,Y,c)=>{x.fillStyle=c;x.fillRect(X,Y,1,1)};
// khối cầu có ánh sáng từ trên-trái: cols = [tối, vừa, sáng, bóng]
function ball(x,cx,cy,rx,ry,cols,r){for(let y=-ry;y<=ry;y++)for(let X=-rx;X<=rx;X++){const nx=X/(rx+.5),ny=y/(ry+.5),dd=nx*nx+ny*ny;if(dd>1)continue;
 let l=-(nx*.62+ny*.78)+(1-dd)*.45;if(r)l+=(r()-.5)*.35;const ci=l>.85?3:l>.22?2:l>-.38?1:0;px(x,cx+X,cy+y,cols[ci])}}
const LEAF=[['#2a5e26','#3c8a32','#5fb33e','#9bdc5c'],['#245422','#327a2c','#4c9e36','#86cc4a'],['#7a2e16','#b8521c','#e48a2a','#f8c858'],['#1e3c36','#2c5848','#40765c','#5e9478']];
const GRASS=[['#57a63f','#468f34','#6fbf4c','#98d866','#3c7a2c'],['#4f9c3a','#3e842e','#66b446','#88ca58','#346e28'],['#bf8a3c','#a2702e','#d4a04c','#ecc266','#8a5c26'],['#e4ecf4','#c6d4e2','#f2f6fb','#ffffff','#aabace']];

// ---- ô nền
let TILES={},TREES=[],ART_SEASON=-1;
function buildTiles(season){if(season===ART_SEASON)return;ART_SEASON=season;TILES={};const g=GRASS[season],sn=season===3;
 const tile=(k,fn,n=1)=>{TILES[k]=[];for(let v=0;v<n;v++){const[c,x]=mkCv(16,16);fn(x,rng(k.length*977+v*131+season*7+3),v);TILES[k].push(c)}};
 const tuft=(x,X,Y,h)=>{px(x,X,Y+h,g[4]);for(let i=0;i<h;i++)px(x,X,Y+i,i===0?g[3]:g[2]);px(x,X-1,Y+h-1,g[2]);px(x,X+1,Y+h-1,g[1])};
 tile('G',(x,r,v)=>{P(x,0,0,16,16,g[0]);for(let i=0;i<30;i++)px(x,r()*16|0,r()*16|0,r()<.6?g[1]:g[2]);
  const nt=sn?2:4+(v%3);for(let i=0;i<nt;i++)tuft(x,1+r()*14|0,1+r()*11|0,2+(r()*2|0));
  if(v===4&&season===0){for(const[a,b,c]of[[4,5,'#ffe066'],[11,10,'#ff9ac0'],[8,3,'#ffffff']]){px(x,a,b,c);px(x,a-1,b,c);px(x,a+1,b,c);px(x,a,b-1,c);px(x,a,b+1,c);px(x,a,b,'#ffd23f')}}
  if(v===5&&season===2){for(let i=0;i<4;i++){const a=r()*13|0,b=r()*13|0,c=['#e0582a','#c8401e','#f0a030'][i%3];P(x,a,b,2,2,c);px(x,a+2,b+1,c)}}
  if(v===5&&season===1){P(x,5,8,2,2,'#7ac8ff');px(x,6,8,'#fff');P(x,10,4,2,2,'#ffe066')}
  if(v===6){/* cỏ ba lá */for(const[a,b]of[[4,9],[10,4]]){P(x,a,b,2,2,g[2]);P(x,a+2,b,2,2,g[2]);P(x,a+1,b-2,2,2,g[3]);px(x,a+1,b+2,g[4])}}
  if(sn&&v>3){P(x,r()*12|0,r()*12|0,3,1,'#c6d4e2')}},7);
 const dirt=sn?['#d8d0c8','#c0b6ac','#ece6e0','#a89c90']:['#c49260','#a87848','#dcae7a','#8a5e36'];
 tile('D',(x,r)=>{P(x,0,0,16,16,dirt[0]);for(let i=0;i<26;i++)px(x,r()*16|0,r()*16|0,r()<.55?dirt[1]:dirt[2]);
  for(let i=0;i<3;i++){const a=1+r()*13|0,b=1+r()*13|0;P(x,a,b,2,1,dirt[2]);P(x,a,b+1,2,1,dirt[3])}},4);
 tile('P',(x,r)=>{P(x,0,0,16,16,'#6e6a62');const st=[[0,0,7,5],[8,0,8,5],[0,6,4,5],[5,6,6,5],[12,6,4,5],[0,12,8,4],[9,12,7,4]];
  for(const[a,b,w,h]of st){const c=shade('#a8a49a',(r()-.5)*.18);P(x,a,b,w,h,c);P(x,a,b,w,1,shade(c,.25));P(x,a,b+h-1,w,1,shade(c,-.25));px(x,a+1+(r()*(w-2)|0),b+1+(r()*(h-2)|0),shade(c,-.12))}
  if(sn)P(x,r()*10|0,r()*10|0,4,2,'#f4f8fc')},3);
 tile('S',(x,r)=>{P(x,0,0,16,16,'#e8d49a');for(let i=0;i<30;i++)px(x,r()*16|0,r()*16|0,r()<.5?'#d4bc80':'#f6e6b6');if(r()<.5){px(x,r()*14|0,r()*14|0,'#fff6e0');px(x,r()*14|0,r()*14|0,'#b89a60')}},3);
 tile('F',(x,r)=>{for(let i=0;i<4;i++){const X=i*4,c=['#a8703c','#b87e46','#9a6634','#b07840'][i];P(x,X,0,4,16,c);P(x,X,0,1,16,shade(c,.18));P(x,X+3,0,1,16,shade(c,-.35));px(x,X+1,3,'#5a3a1e');px(x,X+1,12,'#5a3a1e')}},1);
 const wb=sn?['#5e88b0','#7aa6c8','#a8c8e0','#dceaf6']:['#2e6cb4','#3a82c8','#68aee6','#bfe4ff'];
 for(let f=0;f<3;f++)tile('W'+f,(x)=>{P(x,0,0,16,16,wb[1]);const rr=rng(99+f*13);for(let i=0;i<10;i++)px(x,rr()*16|0,rr()*16|0,wb[0]);
  for(let i=0;i<3;i++){const X=rr()*12|0,Y=(rr()*13+f*3)%14|0;P(x,X,Y,4,1,wb[2]);px(x,X+1,Y,wb[3])}},1);
 // mép cỏ lấn sang đường đất/cát/đá (tự nối ô)
 for(let d=0;d<4;d++)tile('E'+d,(x,r)=>{for(let i=0;i<16;i++){const L=1+(r()*2|0)+(i%5===0?1:0);for(let j=0;j<L;j++){const a=d===0?[i,j]:d===1?[i,15-j]:d===2?[j,i]:[15-j,i];px(x,a[0],a[1],j===L-1?g[1]:g[0])}
  if(i%4===1){const a=d===0?[i,L]:d===1?[i,15-L]:d===2?[L,i]:[15-L,i];px(x,a[0],a[1],g[2])}}},1);
 // đất cuốc: viền bo tròn, luống, cục đất
 const soil=(x,r,c)=>{P(x,1,1,14,14,c[0]);P(x,2,0,12,16,c[0]);P(x,0,2,16,12,c[0]);P(x,2,1,12,1,c[2]);P(x,1,2,1,11,c[2]);P(x,2,14,12,1,c[3]);P(x,14,2,1,12,c[3]);
  for(let y=4;y<14;y+=4)P(x,2,y,12,1,c[1]);for(let i=0;i<6;i++){const a=2+r()*11|0,b=2+r()*11|0;px(x,a,b,c[2]);px(x,a,b+1,c[3])}};
 tile('till',(x,r)=>soil(x,r,['#9a6a40','#84562e','#b88a5a','#6e4424']),2);
 tile('wet',(x,r)=>soil(x,r,['#5e3c24','#4c2e1a','#7a5434','#3a2212']),2);
 tile('fert',(x,r)=>{for(let i=0;i<7;i++){const a=r()*12+2|0,b=r()*12+2|0;px(x,a,b,'#e8dcb4');px(x,a+1,b,'#c8b888')}},1);
 TREES=[0,1,2].map(v=>mkTree(v,season));TREES[3]=mkTree(2,season,1);OBJC={};CROPC={}}

// ---- cây lớn (48×64): 0 tán tròn, 1 cây thông, 2 cây ăn trái
function mkTree(v,season,nf){const[c,x]=mkCv(46,62);const r=rng(900+v*31+season*7);const L=LEAF[season],sn=season===3;
 const bark=['#3e2414','#5e3a20','#7e5230','#a06c40'];
 for(let y=34;y<60;y++){const w=y>55?6+(y-55)*2:6;for(let i=0;i<w;i++){const t=i/w;px(x,23-(w>>1)+i,y,bark[t<.2?0:t<.5?1:t<.75?2:(y%5?2:3)])}}
 for(let i=0;i<5;i++){const y=38+r()*16|0;px(x,22+(r()*3|0),y,bark[0])}
 if(v===1){// thông nhiều tầng
  const pc=sn?['#1e3c36','#2c5848','#40765c','#f4f8fc']:season===2?['#26462a','#36603a','#4a7e48','#6a9a5a']:['#1c4a2c','#28663a','#3a864a','#5aa65a'];
  for(let t=0;t<5;t++){const top=4+t*9,hw=6+t*3.4;for(let y=0;y<12;y++){const w=Math.round(hw*(y+2)/13);for(let i=-w;i<=w;i++){const s=(i+w)/(2*w+1);let ci=s<.25?2:s<.6?1:0;if(y<2&&s<.5)ci=3;if(sn&&y<3)ci=3;if(r()<.08)ci=Math.min(3,ci+1);px(x,23+i,top+y,pc[ci])}}
   for(let i=-hw;i<=hw;i+=3)px(x,23+i|0,top+12,pc[0])}
  return outline(c)}
 if(sn&&v!==1){// cây trụi lá mùa đông, tuyết đọng
  const br=(X,Y,a,len,w)=>{for(let i=0;i<len;i++){const X2=X+Math.cos(a)*i,Y2=Y+Math.sin(a)*i;P(x,X2|0,Y2|0,w,w,bark[1]);if(i%3===0)px(x,X2|0,(Y2|0)-1,'#f4f8fc')}if(len>6){br(X+Math.cos(a)*len|0,Y+Math.sin(a)*len|0,a-.5,len*.6|0,1);br(X+Math.cos(a)*len|0,Y+Math.sin(a)*len|0,a+.45,len*.55|0,1)}};
  br(23,36,-1.57,12,2);br(23,30,-2.3,12,2);br(23,28,-.8,13,2);return outline(c)}
 // tán lá: nhiều chùm cầu nhỏ, chùm sau tối hơn, chùm trước sáng hơn
 const cl=[];for(let i=0;i<16;i++){const a=r()*6.283,d=Math.sqrt(r());cl.push([23+Math.cos(a)*d*13|0,21+Math.sin(a)*d*12|0,6+(r()*3|0)])}
 cl.sort((a,b)=>a[1]-b[1]);ball(x,23,24,19,17,[L[0],L[0],L[0],L[1]]);
 for(const[cx,cy,rad]of cl){ball(x,cx,cy+1,rad+1,rad,[L[0],L[0],L[0],L[0]]);ball(x,cx,cy,rad,rad-1,L)}
 for(let i=0;i<40;i++){const X=4+r()*38|0,Y=4+r()*36|0;const d=x.getImageData(X,Y,1,1).data;if(d[3]&&d[1]>60&&r()<.5)px(x,X,Y,L[3])}
 if(v===2&&season<3&&!nf){// trái chín đỏ (xuân: hoa trắng, thu: cam vàng)
  for(let i=0;i<9;i++){const a=r()*6.283,d=.35+r()*.55,X=23+Math.cos(a)*d*16|0,Y=24+Math.sin(a)*d*13|0;
   if(season===0){P(x,X,Y,2,2,'#fff4f8');px(x,X+1,Y+1,'#ff9ac0')}else if(season===2){ball(x,X,Y,3,3,['#3a1a04','#e8a010','#ffd830','#fff8c0']);px(x,X,Y-4,'#2e6a1e');px(x,X+1,Y-4,'#4a9a2a')}else{ball(x,X,Y,2,2,['#8a1414','#c8281e','#f0483a','#ffc0a8']);px(x,X,Y-3,'#5a3a1e')}}}
 if(v===0&&season===1)for(let i=0;i<4;i++){const X=10+r()*26|0,Y=10+r()*22|0;P(x,X,Y,2,2,'#ffe066')}
 return outline(c)}

// ---- vật thể (vẽ sẵn, có viền): trả về {c,ox,oy} để dán tại ô
let OBJC={};
function objSprite(k,v=0){const id=k+'|'+v;if(OBJC[id])return OBJC[id];const s=ART_SEASON,sn=s===3,L=LEAF[s];let H=16,c,x;const mk=h=>{H=h;[c,x]=mkCv(16,h)};const B=y=>H-16+y;// B(y) = toạ độ y trong ô đáy
 const r=rng(k.length*71+v*13+s);
 switch(k){
 case 'weed':{mk(16);const col=s===2?['#7a4a1a','#a8702a','#d0a040','#f0cc60']:sn?['#6a7a80','#8a9aa0','#b8c8cc','#e8f0f4']:['#245a20','#347a2a','#52a03a','#86cc4a'];
  for(let i=0;i<7;i++){const X=3+i*1.6|0,h=5+(r()*5|0);for(let j=0;j<h;j++)px(x,X+(j>h-3?(i%2?1:-1):0),15-j,col[j>h-2?3:j>h/2?2:1])}P(x,3,14,11,2,col[0]);break}
 case 'stone':{mk(16);ball(x,8,10,6,4,['#4e4c48','#76736c','#a09c94','#d0ccc4'],r);px(x,6,11,'#4e4c48');px(x,7,12,'#4e4c48');if(sn)P(x,4,6,7,2,'#f4f8fc');break}
 case 'branch':{mk(16);for(let i=0;i<12;i++){P(x,2+i,10+(i>7?1:0),1,3,['#5e3a20','#7e5230','#a06c40'][1]);px(x,2+i,10+(i>7?1:0),'#a06c40');px(x,2+i,12+(i>7?1:0),'#4a2c18')}P(x,9,6,2,4,'#7e5230');px(x,9,6,'#a06c40');P(x,4,8,2,2,L[2]);break}
 case 'stump':{mk(16);for(let y=5;y<15;y++)for(let i=1;i<15;i++){const t=i/14;px(x,i,y,t<.2?'#4a2c18':t<.6?'#6e4628':t<.85?'#8a5a32':'#5e3a20')}
  P(x,1,15,14,1,'#3e2414');ball(x,8,5,6,2,['#a87240','#c89058','#ddb078','#f0cc98']);x.strokeStyle='#a87240';x.lineWidth=1;x.beginPath();x.ellipse(8.5,5.5,3,1,0,0,7);x.stroke();if(sn)P(x,3,3,10,2,'#f4f8fc');break}
 case 'crate':{mk(18);const w=['#7e4c24','#a06434','#c0844a','#dca46a'];P(x,1,5,14,12,w[1]);for(let i=0;i<4;i++){P(x,1,7+i*3,14,1,w[0]);P(x,1,6+i*3,14,1,w[2])}P(x,1,5,1,12,w[2]);P(x,14,5,1,12,w[0]);
  P(x,0,2,16,4,w[2]);P(x,0,2,16,1,w[3]);P(x,0,5,16,1,w[0]);P(x,6,1,4,3,'#c89a3a');P(x,7,1,2,1,'#ffe066');break}
 case 'well':{mk(34);const st=['#5e5c58','#86837c','#aca8a0','#d4d0c8'];P(x,1,B(4),14,12,st[1]);for(let yy=0;yy<3;yy++)for(let i=0;i<4;i++){const X=1+i*4-(yy%2?2:0),Y=B(5)+yy*4;P(x,X,Y,4,4,st[2]);P(x,X,Y,4,1,st[3]);P(x,X+3,Y,1,4,st[0]);P(x,X,Y+3,4,1,st[0])}
  P(x,1,B(2),14,3,st[2]);P(x,3,B(2),10,2,'#1e3a5a');P(x,4,B(2),5,1,'#3a82c8');
  P(x,1,4,2,B(2)-4,'#6e4628');P(x,13,4,2,B(2)-4,'#6e4628');px(x,1,4,'#8a5a32');P(x,3,10,10,1,'#5e3a20');P(x,7,10,1,6,'#c8b888');P(x,6,15,3,3,'#8a5a32');
  for(let i=0;i<9;i++){P(x,i-1,4-(i>>1),18-2*i,1,i<2?'#8a2e1e':'#b8442a');}P(x,-1,4,18,1,'#6a2014');if(sn)P(x,2,1,12,2,'#f4f8fc');break}
 case 'voi':{mk(16);ball(x,8,11,4,3,['#5a5a58','#8a8a86','#b4b4ae','#e0e0da']);P(x,7,5,2,5,'#8a8a86');P(x,6,4,4,2,'#3a82c8');px(x,7,4,'#bfe4ff');break}
 case 'bunhin':{mk(28);P(x,7,6,2,22,'#6e4628');P(x,1,11,14,2,'#6e4628');P(x,4,10,8,9,'#c84a3a');P(x,4,10,2,9,'#e06a50');P(x,4,13,8,1,'#8a2a1e');for(let i=0;i<3;i++)px(x,5+i*3,18,'#e8c860');
  ball(x,8,5,4,4,['#b8943a','#d8b45a','#ecd080','#fff0b0']);px(x,6,5,'#2a1a10');px(x,10,5,'#2a1a10');P(x,7,7,3,1,'#8a5a32');for(let i=0;i<5;i++)P(x,1+i*3,1-(i===2?1:0),3,2,'#c89a40');P(x,3,0,10,2,'#d8b050');break}
 case 'egg':{mk(16);ball(x,8,11,3,4,['#c8bca8','#e8e0d0','#faf6ee','#ffffff']);break}
 case 'eggbig':{mk(16);ball(x,8,10,4,5,['#b08858','#d4aa78','#ecc898','#fff0d8']);break}
 case 'bush':{mk(22);const cols=s===2?LEAF[2]:L;ball(x,8,B(7),7,6,[cols[0],cols[0],cols[1],cols[1]],r);for(let i=0;i<7;i++)ball(x,3+r()*10|0,B(3)+r()*7|0,3+(r()*2|0),3,cols,r);
  if(s===1&&v%2)for(let i=0;i<5;i++){r();r()}/* quả dâu rừng vẽ riêng ở daurung.js */if(sn)for(let i=0;i<5;i++)P(x,2+r()*11|0,B(1)+r()*4|0,3,1,'#f4f8fc');break}
 case 'hoa':{mk(16);if(sn){P(x,4,13,8,2,'#c6d4e2');break}const pal=[['#ff5a6a','#ffb0b8'],['#ffd23f','#fff4b0'],['#9a6ae8','#d8c0ff'],['#ffffff','#ffe8f0'],['#ff8a3a','#ffd0a0']];
  for(let i=0;i<4;i++){const X=2+i*3+(r()*2|0),Y=5+(r()*6|0),[a,b]=pal[(v+i)%5];P(x,X,Y+2,1,15-Y-2,'#3c8a32');if(i%2)px(x,X+1,Y+5,'#5fb33e');if(s===2){px(x,X,Y+1,'#c8401e');continue}px(x,X,Y,a);px(x,X-1,Y+1,a);px(x,X+1,Y+1,a);px(x,X,Y+2,a);px(x,X,Y+1,'#ffe066');px(x,X-1,Y,b)}break}
 case 'huongduong':{mk(32);if(sn){P(x,7,20,2,12,'#8a7a5a');break}P(x,7,10,2,22,'#3c8a32');P(x,7,10,1,22,'#5fb33e');P(x,2,20,5,3,'#4c9e36');P(x,9,16,5,3,'#4c9e36');px(x,2,20,'#86cc4a');
  const pc=s===2?'#d89a2a':'#ffd23f';for(let i=0;i<10;i++){const a=i/10*6.283;P(x,8+Math.cos(a)*5-1|0,7+Math.sin(a)*5-1|0,2,2,i%2?pc:'#f0a020')}ball(x,8,7,3,3,['#3a2210','#5e3a1e','#7e5230','#a06c40']);break}
 case 'tuong':{mk(20);const st=['#5a5850','#827e74','#a8a49a','#cecac0'];for(let yy=0;yy<3;yy++)for(let i=0;i<3;i++){const X=i*6-(yy%2?3:0),Y=B(2)+yy*5-2;P(x,X,Y,6,5,st[1+(r()*2|0)]);P(x,X,Y,6,1,st[3]);P(x,X+5,Y,1,5,st[0]);P(x,X,Y+4,6,1,st[0])}
  P(x,0,2,16,3,st[2]);P(x,0,2,16,1,st[3]);if(sn)P(x,0,1,16,2,'#f4f8fc');break}
 case 'den':{mk(32);P(x,7,8,2,24,'#3a3a40');P(x,7,8,1,24,'#5a5a64');P(x,5,30,6,2,'#3a3a40');P(x,4,2,8,7,'#3a3a40');P(x,5,3,6,5,'#ffe08a');px(x,6,4,'#fff8d0');P(x,3,1,10,2,'#2a2a30');break}
 case 'namtrang':{mk(16);ball(x,6,10,3,2,['#a89070','#d8c8a8','#f0e8d4','#ffffff']);P(x,5,11,2,4,'#e8e0d0');ball(x,11,12,2,1,['#c8401e','#e0582a','#f08a4a','#ffd0b0']);P(x,10,13,2,2,'#f0e8d4');break}
 default:{mk(16);if(ITEMS[k])drawIcon(x,k,0,0,16)}}
 const o=outline(c);return OBJC[id]={c:o,ox:-1,oy:-(H-16)-1}}
function drawObj(x,k,X,Y,t,v){const S=objSprite(k,v||0);x.drawImage(S.c,X+S.ox,Y+S.oy);
 if(k==='voi'&&(t*4|0)%2){x.fillStyle='rgba(150,210,255,.75)';for(let i=0;i<6;i++){const a=i/6*6.283+t;x.fillRect(X+8+Math.cos(a)*7|0,Y+7+Math.sin(a)*3|0,1,1)}}
 if(k==='den'&&ART_SEASON>=0&&typeof hour==='function'&&(hour()>=18||hour()<6)){x.fillStyle='rgba(255,220,120,.18)';x.beginPath();x.arc(X+8,Y-11,12,0,7);x.fill()}}
// hàng rào gỗ tự nối với hàng rào kế bên (mask: 1 trái, 2 phải, 4 trên, 8 dưới)
function fenceSprite(mask){const id='f'+mask;if(OBJC[id])return OBJC[id];const[c,x]=mkCv(16,22);const w=['#5e3a20','#8a5a32','#b07a46','#d8a468'];
 const rail=(X,Y,len)=>{P(x,X,Y,len,2,w[2]);P(x,X,Y,len,1,w[3]);P(x,X,Y+2,len,1,w[0])};
 if(mask&1)rail(0,11,7),rail(0,16,7);if(mask&2)rail(9,11,7),rail(9,16,7);
 if(mask&4){P(x,6,0,4,8,w[1]);P(x,6,0,1,8,w[2])}
 P(x,5,6,6,16,w[1]);P(x,5,6,2,16,w[2]);P(x,10,6,1,16,w[0]);P(x,5,5,6,2,w[3]);px(x,7,10,w[0]);if(ART_SEASON===3)P(x,5,4,6,2,'#f4f8fc');
 return OBJC[id]={c:outline(c),ox:-1,oy:-7}}

// ---- cây trồng: vẽ sẵn theo (loại, giai đoạn, nhịp lay)
let CROPC={};
function cropSprite(k,st,ripe,sw){const id=k+st+ripe+sw;if(CROPC[id])return CROPC[id];const C=CROPS[k],f=C.fruit,sh=C.shape;const[c,x]=mkCv(16,26);const r=rng(k.length*17+st*5);
 const G=['#24581e','#347a2a','#52a03a','#86cc4a'],B=y=>10+y,s=sw?1:0;const F=[shade(f,-.45),shade(f,-.2),f,shade(f,.5)];
 const leaf=(X,Y,w,h)=>{ball(x,X,Y,w,h,G)};
 if(st===0){P(x,7,B(10),2,4,G[1]);leaf(6,B(9),2,1);leaf(10,B(8),2,1);px(x,5,B(14),'#6e4424');px(x,10,B(14),'#6e4424');return CROPC[id]=outline(c)}
 if(st===1){P(x,7+s,B(5),2,9,G[1]);leaf(4+s,B(6),3,2);leaf(11+s,B(5),3,2);leaf(5,B(10),3,2);leaf(11,B(9),2,2);return CROPC[id]=outline(c)}
 if(['dauque','cachua','bido','duahau'].includes(k)&&sh!=='big'){P(x,3,B(-6),1,20,'#8a5a32');P(x,12,B(-6),1,20,'#8a5a32');P(x,2,B(-2),12,1,'#a87040');P(x,2,B(4),12,1,'#a87040')}
 if(sh==='leaf'){for(let i=0;i<6;i++){const X=3+i*2+s,h=7+(i%3)*2;for(let j=0;j<h;j++)P(x,X+(j>h-3?(i%2?1:-1):0),B(14)-j,2,1,G[j>h-3?3:j>h/2?2:1])}
  if(st===3){for(let i=0;i<4;i++){const X=3+i*3+s;P(x,X,B(1),2,7,F[2]);px(x,X,B(1),F[3]);px(x,X+1,B(7),F[1])}}}
 else if(sh==='big'){for(let i=0;i<5;i++)leaf(2+i*3+(i%2?s:0),B(9)+(i%2)*2,3,2);P(x,1,B(12),14,1,G[1]);
  if(st===3){ball(x,8,B(9),6,5,F,null);if(C.c2)for(let i=0;i<3;i++)P(x,4+i*4,B(5),1,9,F[0]);else for(let i=-1;i<=1;i++)P(x,8+i*3,B(5),1,9,F[1]);P(x,7,B(3),2,2,'#5e3a20');leaf(10,B(4),2,1)}
  else if(st===2){ball(x,8,B(10),3,2,[G[1],G[2],G[2],G[3]])}}
 else if(sh==='root'){for(let i=0;i<5;i++){const X=3+i*2.5+s|0,h=6+(i%2)*3;for(let j=0;j<h;j++)px(x,X,B(12)-j,G[1]);leaf(X,B(12)-h,2,2)}if(st===3){ball(x,8,B(13),5,2,F);px(x,5,B(12),F[3])}}
 else if(sh==='grain'){for(let i=0;i<6;i++){const X=2+i*2+s;for(let j=0;j<12;j++)px(x,X,B(14)-j,st===3?(j<4?'#a8902a':'#c8b048'):G[j<4?1:2]);if(st===3){P(x,X+1,B(1),2,4,F[2]);px(x,X+1,B(1),F[3]);px(x,X+2,B(4),F[0])}}}
 else if(sh==='cob'){P(x,7,B(-8),2,22,G[1]);px(x,7,B(-8),G[3]);for(let i=0;i<4;i++){const y=B(-4)+i*4,d=i%2?1:-1;for(let j=0;j<5;j++)px(x,8+d*(j+1)+s,y+(j>2?1:0),G[j<2?2:1])}
  if(st===3){P(x,9,B(-3),3,8,F[2]);P(x,9,B(-3),1,8,F[3]);P(x,11,B(-3),1,8,F[1]);P(x,9,B(4),3,2,G[2]);px(x,10,B(-4),'#8a6a2a')}}
 else{// cây bụi ra trái: ớt, cà chua, cà tím, đậu que, sú hào...
  P(x,7,B(0),2,14,G[0]);for(const[a,b,w]of[[4,2,3],[11,3,3],[5,7,3],[11,8,3],[8,-1,3],[4,11,2],[12,12,2]])leaf(a+s,B(b),w,2);
  if(st===3){const pts=sh==='long'?[[4,4],[11,6],[7,9]]:[[4,5],[11,6],[7,10],[10,1]];for(const[a,b]of pts){if(sh==='long'){P(x,a,B(b),2,6,F[2]);px(x,a,B(b),F[3]);P(x,a+1,B(b+1),1,5,F[1])}else{ball(x,a,B(b),2,2,F);px(x,a,B(b)-3,G[0])}}}}
 if(ripe){}
 return CROPC[id]=outline(c)}
function drawCrop(x,c,X,Y,t){const C=CROPS[c.k];const st=c.ripe?3:Math.min(2,Math.floor(c.d/C.days*3));const sw=(Math.sin(t*1.6+X*.37)>.55)?1:0;
 x.drawImage(cropSprite(c.k,st,c.ripe?1:0,sw),X-1,Y-11);if(c.ripe&&(t*2|0)%2){x.fillStyle='rgba(255,255,210,.95)';x.fillRect(X+13,Y-6,2,2);x.fillRect(X+12,Y-5,1,1)}}

// ---- người: 18×30, viền tối, đổ bóng; vẽ sẵn theo (ngoại hình, hướng, nhịp bước, động tác)
const PERC={};
function personSprite(L,dir,fr,act){const id=JSON.stringify(L)+dir+fr+act;if(PERC[id])return PERC[id];const[c,x]=mkCv(18,30);
 if(dir===3){const[c2,x2]=mkCv(18,30);x2.translate(18,0);x2.scale(-1,1);x2.drawImage(personRaw(L,2,fr,act),0,0);return PERC[id]=outline(c2)}
 return PERC[id]=outline(personRaw(L,dir,fr,act))}
function personRaw(L,dir,fr,act){const[c,x]=mkCv(18,30);const sk=[shade(L.skin,-.22),L.skin,shade(L.skin,.18)],hr=[shade(L.hair,-.35),L.hair,shade(L.hair,.28)],sh=[shade(L.shirt,-.3),L.shirt,shade(L.shirt,.22)],pn=[shade(L.pants,-.3),L.pants,shade(L.pants,.18)];
 const step=fr===1?1:fr===3?-1:0,side=dir>=2;
 // chân + giày
 if(side){const a=step,b=-step;P(x,7+a,23,3,5,pn[1]);P(x,7+a,23,1,5,pn[2]);P(x,7+a,27,4,2,'#3a2418');P(x,8+b,23,3,5,pn[0]);P(x,8+b,27,4,2,'#2a1810')}
 else{P(x,5,22,3,6-(step>0?1:0),pn[1]);P(x,5,22,1,6,pn[2]);P(x,10,22,3,6-(step<0?1:0),pn[1]);P(x,12,22,1,6,pn[0]);P(x,5,27-(step>0?1:0),3,2,'#3a2418');P(x,10,27-(step<0?1:0),3,2,'#3a2418')}
 // thân áo
 P(x,4,14,10,9,sh[1]);P(x,4,14,2,9,sh[2]);P(x,12,14,2,9,sh[0]);P(x,4,21,10,2,pn[1]);P(x,4,21,10,1,shade(L.pants,-.45));
 if(dir===0){P(x,7,14,4,2,sk[1]);px(x,8,16,sk[0]);P(x,8,17,1,3,sh[0])}
 // tay
 const sw=act?0:step;
 if(side){const ay=act?14:15+sw;P(x,8,ay,3,6,sh[0]);P(x,8,ay,1,6,sh[1]);if(act){P(x,11,16,4,2,sh[1]);P(x,14,16,2,2,sk[1])}else P(x,8,ay+6,3,2,sk[1])}
 else{P(x,2,15+sw,2,6,sh[2]);P(x,2,21+sw,2,2,sk[1]);P(x,14,15-sw-(act?3:0),2,6,sh[0]);P(x,14,21-sw-(act?3:0),2,2,sk[0])}
 // đầu
 P(x,3,3,12,11,sk[1]);P(x,3,3,1,11,sk[2]);P(x,14,3,1,11,sk[0]);P(x,4,13,10,1,sk[0]);
 if(L.long&&dir!==1){P(x,2,5,2,12,hr[1]);P(x,14,5,2,12,hr[0])}if(L.long&&dir===1)P(x,3,12,12,6,hr[1]);
 // tóc
 P(x,2,1,14,5,hr[1]);P(x,4,0,10,1,hr[1]);P(x,4,1,6,1,hr[2]);P(x,3,2,3,1,hr[2]);P(x,2,5,14,1,hr[0]);
 if(dir===1){P(x,2,1,14,12,hr[1]);P(x,4,3,3,6,hr[2]);P(x,13,3,2,9,hr[0])}
 else if(dir===0){P(x,2,5,2,5,hr[1]);P(x,14,5,2,5,hr[0]);P(x,5,5,4,1,hr[1]);px(x,5,6,hr[1])}
 else{P(x,10,1,6,10,hr[1]);P(x,13,3,3,8,hr[0]);P(x,2,5,2,2,hr[1])}
 if(L.bun){ball(x,9,0,3,2,hr);}
 // mặt
 const E='#2a1a14';
 if(dir===0){P(x,5,8,2,3,E);P(x,11,8,2,3,E);px(x,5,8,'#fff');px(x,11,8,'#fff');P(x,4,11,2,1,'#f09a8a');P(x,12,11,2,1,'#f09a8a');P(x,8,11,2,1,shade(L.skin,-.4));
  if(L.beard){P(x,5,11,8,3,hr[1]);P(x,5,11,8,1,hr[2]);P(x,8,12,2,1,'#8a4a3a')}}
 else if(dir===2){P(x,4,8,2,3,E);px(x,4,8,'#fff');px(x,2,10,sk[1]);P(x,3,11,2,1,'#f09a8a');if(L.beard)P(x,3,11,6,3,hr[1])}
 // nón lá / khăn đóng
 if(L.hat){const hc=['#a8823a','#d4ae5a','#ecd088','#fff0b8'];for(let i=0;i<6;i++){P(x,9-i*1.6-1|0,-1+i,(i*1.6|0)*2+2+(i>3?2:0),1,hc[i<2?3:i<4?2:1])}P(x,0,5,18,1,hc[0]);P(x,0,4,18,1,hc[1])}
 if(L.khan){P(x,2,0,14,4,'#2a2a4a');P(x,2,1,14,1,'#4a4a7a');P(x,2,3,14,1,'#1a1a30')}
 return c}
function drawPerson(x,X,Y,L,dir,walk,act){const fr=walk?((walk*7|0)%4):0;const bob=fr%2?1:0;
 x.fillStyle='rgba(0,0,0,.25)';x.beginPath();x.ellipse(X,Y,6.5,2.4,0,0,7);x.fill();
 const q=typeof K!=='undefined'&&K>0?K:1;x.drawImage(personSprite(L,dir,fr,act?1:0),Math.round(X*q)/q-10,Math.round(Y*q)/q-31-bob)}

// ---- gà
const CHKC={};
function chickenSprite(big,fr){const id=big+''+fr;if(CHKC[id])return CHKC[id];const[c,x]=mkCv(16,16);const w=big?['#c8bca8','#e8e0d0','#faf6ee','#ffffff']:['#d8a820','#f0c830','#ffe066','#fff4b0'];
 ball(x,7,10,6,4,w);ball(x,12,5,3,3,w);P(x,15,5,2,1,'#f08c2e');px(x,13,4,'#2a1a10');if(big){P(x,11,1,3,2,'#e03a2a');px(x,14,7,'#e03a2a')}P(x,1,6,3,3,w[1]);px(x,1,6,w[3]);
 P(x,4,9,4,2,w[0]);P(x,5,14,1,2,'#f08c2e');P(x,9,14-fr,1,2+fr,'#f08c2e');return CHKC[id]=outline(c)}
function drawChicken(x,X,Y,face,walk,big){const fr=walk?((walk*10|0)%2):0,s=big?1:.75;x.save();x.translate(X|0,Y|0);x.scale(face*s,s);
 x.fillStyle='rgba(0,0,0,.2)';x.beginPath();x.ellipse(0,0,6,2,0,0,7);x.fill();x.drawImage(chickenSprite(big?1:0,fr),-9,-17-fr);x.restore()}

// ---- công trình: tường gỗ/gạch/vữa, mái ngói từng hàng, cửa sổ có bậu hoa, ống khói
const BLD={};
function bldSprite(k,season){const key=k+season;if(BLD[key])return BLD[key];const D=BLDDEF[k],w=D.w*16,rh=D.roof*16,h=D.h*16+rh;const[c,x]=mkCv(w+8,h+12);const r=rng(k.length*31+7);const O=4;// lề cho mái chìa
 const sn=season===3,wl=D.wall,W=[shade(wl,-.3),shade(wl,-.12),wl,shade(wl,.2)],top=rh;
 x.save();x.translate(O,10);
 // tường
 P(x,0,top,w,h-top,W[2]);
 if(D.wt==='log'){for(let y=top;y<h;y+=5){P(x,0,y,w,5,W[2]);P(x,0,y,w,1,W[3]);P(x,0,y+4,w,1,W[0]);for(let i=0;i<w;i+=11)px(x,i+(y%7),y+2,W[1])}P(x,0,top,2,h-top,W[1]);P(x,w-2,top,2,h-top,W[0])}
 else if(D.wt==='plank'){for(let i=0;i<w;i+=4){P(x,i,top,4,h-top,i%8?W[2]:W[1]);P(x,i,top,1,h-top,W[3]);P(x,i+3,top,1,h-top,W[0])}}
 else if(D.wt==='brick'){for(let y=top;y<h;y+=4)for(let i=-(y/4%2)*4;i<w;i+=8){P(x,i,y,8,4,shade(wl,(r()-.5)*.14));P(x,i,y,8,1,W[3]);P(x,i+7,y,1,4,W[0]);P(x,i,y+3,8,1,W[0])}}
 else{for(let i=0;i<w*(h-top)/14;i++)px(x,r()*w|0,top+r()*(h-top)|0,r()<.5?W[1]:W[3]);P(x,0,top,w,3,W[1]);
  if(D.tim){P(x,0,top+3,w,2,'#6e4628');P(x,0,h-3,w,3,'#6e4628');for(let i=0;i<w;i+=16)P(x,i===0?0:i-1,top,3,h-top,'#6e4628')}}
 // chân tường đá
 for(let i=0;i<w;i+=5){const c2=shade('#8a867c',(r()-.5)*.2);P(x,i,h-4,5,4,c2);P(x,i,h-4,5,1,shade(c2,.3));P(x,i+4,h-4,1,4,shade(c2,-.3))}
 // mái ngói: các hàng vảy, đỉnh có nóc
 const R=D.roofc,RC=[shade(R,-.42),shade(R,-.2),R,shade(R,.25)],ov=4;
 for(let y=2;y<top+5;y++){const t=(y-2)/(top+3),ins=Math.round((1-t)*Math.min(w*.22,22)),X0=-ov+ins,X1=w+ov-ins;
  const row=(y-2)/4|0,yy=(y-2)%4,off=row%2?3:0;for(let X=X0;X<X1;X++){const sx=(X-X0+off)%6;let ci=yy===0?3:yy===3?0:sx===5?1:2;if(sx===0&&yy<3)ci=Math.max(1,ci-1);if(D.thatch){ci=((X*5+(y>>1)*3)%7<2)?1:((X*3+y)%5===0)?3:2;if((y-2)%6===5)ci=0}if(sn&&yy<2)ci=-1;px(x,X,y,ci<0?'#f2f6fb':RC[ci])}}
 const rx0=Math.round(Math.min(w*.22,22))-ov;P(x,rx0,0,w-2*rx0,3,RC[0]);P(x,rx0,0,w-2*rx0,1,RC[3]);
 P(x,-ov,top+4,w+ov*2,1,RC[0]);
 if(D.curl){for(const s of[-1,1]){const X=s<0?-ov-2:w+ov-2;P(x,X,top,4,4,RC[2]);P(x,X+(s<0?0:2),top-3,2,3,RC[3])}P(x,w/2-7,-1,14,3,'#d8a83a');ball(x,w/2,-1,2,2,['#a87020','#e8b83a','#ffd860','#fff4b0'])}
 if(D.chim){const X=w-24;P(x,X,-6,8,top-4,'#7a7670');for(let y=-6;y<top-10;y+=3){P(x,X,y,8,1,'#5a5650');P(x,X+(y%2?0:4),y,1,3,'#5a5650')}P(x,X-1,-8,10,3,'#4a4640');if(sn)P(x,X-1,-9,10,1,'#f4f8fc')}
 // cửa ra vào
 const dx=D.door*16,dc=D.doorc||'#7a4a24';P(x,dx+1,h-21,14,21,'#4a2c18');P(x,dx+1,h-21,14,2,shade(dc,.3));P(x,dx+3,h-19,10,19,dc);for(let i=0;i<3;i++)P(x,dx+5+i*3,h-18,1,17,shade(dc,-.3));P(x,dx+3,h-19,10,1,shade(dc,.3));
 ball(x,dx+11,h-9,1,1,['#8a6a10','#c89a20','#ffd23f','#fff4b0']);P(x,dx,h-1,16,2,'#a8a49a');P(x,dx,h-1,16,1,'#cecac0');
 // cửa sổ: khung, kính phản chiếu, cánh cửa sổ, bậu hoa
 if(D.floors)P(x,0,top+28,w,3,'#6e4628'),P(x,0,top+28,w,1,'#8a5a32');
 for(const[wx,Y]of(D.win||[]).map(v=>[v,top+10]).concat((D.win2||[]).map(v=>[v,h-27]))){const X=wx*16+2;P(x,X-2,Y-1,16,14,'#5e3a20');P(x,X,Y,12,11,'#f0e0c0');P(x,X+1,Y+1,10,9,'#5a8ac0');P(x,X+1,Y+1,10,3,'#8ab8e8');P(x,X+2,Y+2,2,1,'#e8f6ff');P(x,X+6,Y,1,11,'#f0e0c0');P(x,X,Y+5,12,1,'#f0e0c0');
  if(D.shut){P(x,X-4,Y-1,3,13,D.shut);P(x,X+13,Y-1,3,13,D.shut);P(x,X-4,Y+3,3,1,shade(D.shut,-.3));P(x,X+13,Y+3,3,1,shade(D.shut,-.3))}
  if(!sn){P(x,X-1,Y+11,14,3,'#8a5a32');P(x,X-1,Y+11,14,1,'#b07a46');for(let i=0;i<5;i++){const fc=['#ff5a6a','#ffd23f','#ffffff','#ff9ac0','#ff8a3a'][(i+wx)%5];px(x,X+1+i*2.4|0,Y+10,fc);px(x,X+1+i*2.4|0,Y+9,'#4c9e36')}}}
 if(D.awning){for(let i=-2;i<w+2;i+=6){P(x,i,top+6,6,7,(i/6|0)%2?'#f4f0e0':'#d84a3a');P(x,i,top+12,6,1,(i/6|0)%2?'#c8c0a8':'#a02a1e')}P(x,-2,top+5,w+4,1,'#5e3a20')}
 if(D.sign){P(x,w/2-16,top+15,32,9,'#5e3a20');P(x,w/2-15,top+16,30,7,'#c89a5a');P(x,w/2-15,top+16,30,1,'#e0b87a');for(let i=0;i<5;i++)P(x,w/2-11+i*5,top+18,3,3,['#56c25a','#e8384a','#ffd23f','#d8822a','#9a6ae8'][i])}
 if(D.lantern)for(const lx of[-1,1]){const X=w/2+lx*(w/2-10);P(x,X-2,top+8,4,6,'#c8281e');P(x,X-2,top+8,4,1,'#ffd23f');P(x,X-1,top+14,2,2,'#ffd23f')}
 x.restore();
 const o=outline(c);BLD[key]=o;return o}
