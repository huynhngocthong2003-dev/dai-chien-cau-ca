'use strict';
// ================= ĐỒ HỌA PIXEL: thợ lặn, sinh vật, ô đất, trang trí, kho báu =================
// Tất cả vẽ bằng mã theo bảng màu thống nhất, có viền tối, lưu đệm để vẽ nhanh.
const SPC={};
const cache=(id,f)=>SPC[id]||(SPC[id]=f());
function ell(x,cx,cy,rx,ry,c){x.fillStyle=c;for(let y=-ry;y<=ry;y++){const w=Math.round(rx*Math.sqrt(Math.max(0,1-(y*y)/(ry*ry||1))));x.fillRect(Math.round(cx-w),Math.round(cy+y),w*2+1,1)}}

// ---------- thợ lặn (nhìn ngang, quay mặt phải). col = màu bộ đồ ----------
const SUITC=['#e8742a','#2a9ad8','#d8c02a','#c83a8a'];
function diverSprite(col,fr,hurt){return cache('dv'+col+fr+(hurt?1:0),()=>{const[c,x]=mkCv(32,16);const p=(a,b,w,h,cl)=>P(x,a,b,w,h,cl);
 const s=hurt?'#f05050':col,s1=shade(s,-.3),s2=shade(s,.25),sk='#e8b896',dk='#1c2430';
 const k=[0,1,0,-1][fr];
 // chân vịt
 p(0,6+k,6,2,'#1a3a4a');p(0,5+k,3,1,'#2a5a6a');p(1,9-k,5,2,'#1a3a4a');
 // chân
 p(5,6+k,6,2,dk);p(5,9-k,6,2,dk);p(6,6+k,4,1,'#3a4658');
 // thân bộ đồ
 p(10,5,11,6,dk);p(11,5,9,2,'#3a4658');p(12,7,8,1,s);p(14,8,5,2,s1);
 // bình oxy trên lưng
 p(11,2,10,3,'#c8ccd4');p(11,2,10,1,'#f0f2f6');p(12,4,8,1,'#8a909a');p(21,2,2,2,'#5a606a');p(9,3,2,1,'#5a606a');
 // tay
 p(19,9,6,2,dk);p(24,9,2,2,sk);
 // đầu: mũ trùm, mặt nạ
 p(21,4,7,7,dk);p(22,4,5,2,'#3a4658');p(23,6,5,3,'#7ae0f8');p(24,6,3,1,'#d8f8ff');p(27,7,1,2,'#3a90a8');p(22,9,5,1,sk);
 // ống thở
 p(20,3,2,1,'#f0c040');p(21,3,1,3,'#f0c040');
 // dải màu nhận diện
 p(12,6,8,1,s2);p(11,10,9,1,s);
 return outline(c)})}

// ---------- công cụ cầm tay ----------
function toolSprite(k){return cache('tl'+k,()=>{const[c,x]=mkCv(14,8);const p=(a,b,w,h,cl)=>P(x,a,b,w,h,cl);
 if(k==='gun'){p(0,3,8,3,'#4a5260');p(1,3,6,1,'#7a8290');p(2,6,2,2,'#3a4250');p(8,4,6,1,'#d8dce4');p(13,3,1,3,'#f0f2f6')}
 else if(k==='net'){p(0,4,6,1,'#8a6a3a');x.strokeStyle='#5ac86a';x.lineWidth=1;x.strokeRect(6.5,.5,7,7);p(7,1,6,6,'rgba(90,200,106,.25)');for(let i=8;i<13;i+=2){p(i,1,1,6,'#3a9a4a');p(7,i-6,6,1,'#3a9a4a')}}
 else{p(0,2,7,5,'#3a4250');p(1,3,5,3,'#f0c040');p(2,4,3,1,'#fff0a0');p(7,3,2,3,'#7a8290')}
 return outline(c)})}

// ---------- sinh vật ----------
function fishBody(x,L,H,c,fr,opt={}){const cx=Math.round(L*.52),cy=Math.round(H/2);const t=fr?1:0;
 // đuôi
 x.fillStyle=shade(c[0],-.15);x.beginPath();x.moveTo(3,cy);x.lineTo(0,cy-3-t);x.lineTo(0,cy+3-t);x.fill();
 ell(x,cx,cy,Math.round(L*.42),Math.round(H*.42),c[0]);
 ell(x,cx+1,cy+Math.round(H*.18),Math.round(L*.3),Math.max(1,Math.round(H*.16)),c[1]);
 P(x,cx-2,1,Math.round(L*.25),1,shade(c[0],-.25));                       // vây lưng
 P(x,L-4,cy-2,2,2,'#ffffff');P(x,L-3,cy-2,1,1,'#101018')}                   // mắt
function creaSprite(k,fr,st){return cache('cr'+k+fr+(st||''),()=>{const C=CREA[k],c=C.c;let cv,x;const mk=(w,h)=>{[cv,x]=mkCv(w,h)};const p=(a,b,w,h,cl)=>P(x,a,b,w,h,cl);
 if(k==='cahe'){mk(12,8);fishBody(x,12,8,c,fr);for(const b of[3,6,9]){p(b,1,1,6,c[1]);p(b+1,1,1,6,c[2])}}
 else if(k==='cabuom'){mk(12,11);fishBody(x,12,11,c,fr);p(8,2,1,7,'#1a1410');p(11,5,1,1,'#1a1410');p(5,0,4,1,c[0]);p(5,10,4,1,c[0])}
 else if(k==='cathia'){mk(9,6);fishBody(x,9,6,c,fr);p(2,2,5,1,shade(c[0],.3))}
 else if(k==='cadUoi'){mk(20,7);const w=fr?1:0;ell(x,9,4,8,2,c[0]);p(2,3-w,4,1,c[0]);p(13,3+w,5,1,c[0]);p(0,4,4,1,c[2]);ell(x,9,5,6,1,c[1]);p(12,2,1,1,'#101018');p(14,2,1,1,'#101018');for(const a of[6,9,12])p(a,3,1,1,shade(c[0],-.25))}
 else if(k==='cuada'){mk(12,8);const w=fr?1:0;ell(x,6,4,4,2,c[0]);p(3,3,6,1,c[1]);for(const a of[2,4,7,9])p(a,6,1,2-((a+fr)%2),c[2]);p(0,2-w,2,2,c[0]);p(10,2+w-1,2,2,c[0]);p(4,1,1,1,'#101018');p(7,1,1,1,'#101018')}
 else if(k==='tomtit'){mk(12,6);for(let i=0;i<5;i++)p(1+i*2,2,2,3,i%2?c[0]:c[1]);p(10,1,2,3,c[2]);p(11,1,1,1,'#101018');p(0,3+(fr?1:0),2,1,c[1]);p(9,5,2,1,c[2])}
 else if(k==='mucong'){mk(15,8);ell(x,9,3,5,2,c[0]);p(6,2,6,1,c[1]);for(let i=0;i<4;i++)p(0,1+i*2-(fr&&i%2?1:0),5,1,shade(c[0],-.15));p(12,2,1,1,'#101018');p(10,0,3,1,c[2])}
 else if(k==='bachtuoc'){mk(15,12);const cam=st==='hide';const b=cam?'#6a6a72':c[0];ell(x,7,4,4,4,b);p(5,3,1,1,'#101018');p(9,3,1,1,'#101018');for(let i=0;i<5;i++){const xx=2+i*2.5|0;p(xx,8,2,2,b);p(xx+((i+fr)%2?1:-1),10,2,2,shade(b,-.2))}if(!cam)p(5,1,4,1,c[1])}
 else if(k==='ruabien'){mk(26,12);ell(x,12,6,8,4,c[2]);ell(x,12,5,7,3,c[0]);for(const[a,b]of[[8,4],[12,3],[16,4],[10,6],[14,6]])p(a,b,2,1,c[1]);ell(x,22,6,3,2,c[1]);p(23,5,1,1,'#101018');const w=fr?2:0;p(15,9+w,6,2,c[1]);p(5,9-w,5,2,c[1]);p(16,1+w,5,2,c[1])}
 else if(k==='canoc'){if(st==='puff'){mk(14,14);ell(x,7,7,5,5,c[0]);ell(x,7,9,4,2,c[1]);for(let i=0;i<10;i++){const a=i/10*6.283;p(7+Math.round(Math.cos(a)*6),7+Math.round(Math.sin(a)*6),1,1,c[2])}p(10,5,2,2,'#fff');p(11,5,1,1,'#101018')}
  else{mk(11,8);fishBody(x,11,8,c,fr);for(const[a,b]of[[3,3],[5,2],[6,4]])p(a,b,1,1,c[2])}}
 else if(k==='luonvan'){mk(24,8);for(let i=0;i<22;i++){const y=3+Math.round(Math.sin(i*.5+fr*1.5)*1.5);p(i,y,2,3,i%4<2?c[0]:c[1])}p(21,2,3,4,c[0]);p(22,3,1,1,'#101018');p(23,5,1,1,'#f8f0f0')}
 else if(k==='camu'){mk(18,11);fishBody(x,18,11,c,fr);for(const[a,b]of[[5,3],[8,5],[11,3],[7,7],[12,6]])p(a,b,2,1,c[2]);p(15,6,3,2,shade(c[0],-.2))}
 else if(k==='suatrang'){mk(12,16);x.globalAlpha=.85;ell(x,6,4,5,3,c[0]);p(1,6,11,1,c[2]);ell(x,6,3,3,1,c[1]);for(let i=0;i<5;i++){const xx=2+i*2;for(let j=0;j<8;j++)p(xx+Math.round(Math.sin(j*.6+i+fr*2)*.8),7+j,1,1,j%2?c[0]:c[2])}x.globalAlpha=1}
 else if(k==='canhong'){mk(22,7);fishBody(x,22,7,c,fr);for(const a of[5,8,11,14])p(a,2,1,2,c[2]);p(19,4,3,1,'#f0f8ff');p(20,5,2,1,c[2])}
 else if(k==='camap'){mk(40,16);const t=fr?2:0;x.fillStyle=c[0];x.beginPath();x.moveTo(5,8);x.lineTo(0,1+t);x.lineTo(2,8);x.lineTo(0,14-t);x.fill();ell(x,20,8,16,5,c[0]);ell(x,21,10,13,2,c[1]);
  x.beginPath();x.moveTo(16,3);x.lineTo(21,-1);x.lineTo(24,3);x.fill();p(20,0,3,1,'#f0f4f8');x.beginPath();x.moveTo(20,12);x.lineTo(16,16);x.lineTo(24,12);x.fill();for(const a of[27,29,31])p(a,7,1,3,c[2]);p(33,6,2,1,'#101018');p(32,10,5,1,'#f0f4f8')}
 else{mk(10,6);fishBody(x,10,6,c,fr)}
 return outline(cv)})}

// ---------- ô địa hình ----------
const TILEC={1:['#3a3448','#4a4258','#2a2638','#5a5068'],2:['#c8a878','#d8bc8a','#a88a5a','#e8d4a8'],3:['#e0c890','#ecd8a8','#c8a870','#f4e8c8'],6:['#6a4a30','#7a5a3a','#4a3020','#8a6a48']};
function tileSprite(v,vr){return cache('t'+v+'_'+vr,()=>{const[c,x]=mkCv(T,T);const C=TILEC[v],r=rng(v*97+vr*13+5);P(x,0,0,T,T,C[0]);
 if(v===6){for(let y=0;y<T;y+=4){P(x,0,y,T,1,C[2]);P(x,0,y+1,T,1,C[1])}P(x,(vr*5)%12,0,1,T,C[2])}
 else for(let i=0;i<14;i++){const a=r()*T|0,b=r()*T|0,s=1+(r()*3|0);P(x,a,b,s,s,C[1+(i%3)])}
 return c})}

// ---------- trang trí đáy ----------
const CORALC=['#f05a7a','#f0a03a','#a86af0','#3ad8c8','#f0e05a'];
function coralSprite(v,ci){return cache('co'+v+ci,()=>{const col=CORALC[ci],d=shade(col,-.3),l=shade(col,.35);let c,x;
 if(v===0){[c,x]=mkCv(14,16);const br=(a,b,h)=>{P(x,a,b,2,h,col);P(x,a,b,1,h,l)};br(6,4,12);br(3,7,6);br(9,6,7);br(2,4,3);br(11,3,4);P(x,3,10,4,2,col);P(x,8,11,3,2,col);for(const[a,b]of[[6,4],[2,4],[11,3]])P(x,a,b,2,1,l)}
 else if(v===1){[c,x]=mkCv(14,10);ell(x,7,6,6,4,col);for(let i=0;i<4;i++)P(x,2+i*3,3+(i%2),2,5,d);P(x,4,3,6,1,l)}
 else if(v===2){[c,x]=mkCv(16,16);x.strokeStyle=col;x.lineWidth=1;for(let i=0;i<7;i++){x.beginPath();x.moveTo(8,16);x.lineTo(8+Math.cos(-.4-i*.38)*8,16+Math.sin(-.4-i*.38)*14);x.stroke()}P(x,7,13,2,3,d)}
 else{[c,x]=mkCv(12,14);for(const[a,h]of[[1,8],[4,12],[7,10],[10,6]]){P(x,a,14-h,2,h,col);P(x,a,14-h,2,1,l);P(x,a+1,14-h+1,1,h-1,d)}}
 return outline(c,'#141828')})}
function decoSprite(k,v){return cache('dc'+k+v,()=>{let c,x;
 if(k==='star'){[c,x]=mkCv(9,5);const col=['#f07a3a','#f05a8a','#f0c03a'][v];P(x,4,0,1,5,col);P(x,0,2,9,1,col);P(x,1,1,7,3,col);P(x,4,2,1,1,shade(col,.4))}
 else if(k==='shell'){[c,x]=mkCv(7,5);ell(x,3,3,3,2,'#f0d8c8');for(const a of[1,3,5])P(x,a,1,1,4,'#c8a090')}
 else if(k==='chest'){[c,x]=mkCv(14,11);P(x,0,3,14,8,'#7a4a22');P(x,0,3,14,1,'#a8703a');P(x,0,0,14,4,'#8a5a2a');P(x,1,0,12,1,'#b8803a');P(x,6,3,2,3,'#f0c040');P(x,0,6,14,1,'#5a3418');P(x,2,0,1,11,'#c8a040');P(x,11,0,1,11,'#c8a040')}
 else if(k==='chesto'){[c,x]=mkCv(14,14);P(x,0,6,14,8,'#7a4a22');P(x,0,0,14,3,'#8a5a2a');P(x,1,3,12,3,'#3a2010');P(x,2,4,10,2,'#f0c040');P(x,4,3,2,1,'#fff0a0');P(x,2,6,1,8,'#c8a040');P(x,11,6,1,8,'#c8a040')}
 else if(k==='oys'){[c,x]=mkCv(12,7);ell(x,6,4,5,2,'#6a6a7a');P(x,1,3,10,1,'#4a4a5a');P(x,3,2,5,1,'#8a8a9a')}
 else if(k==='oyso'){[c,x]=mkCv(12,9);ell(x,6,6,5,2,'#6a6a7a');ell(x,6,2,5,1,'#5a5a6a');ell(x,6,5,4,1,'#e8c8d8');P(x,5,4,2,2,'#ffffff')}
 return outline(c,'#141828')})}

// ---------- biểu tượng vật phẩm (16x16) ----------
function iconSprite(id){return cache('ic'+id,()=>{const[c,x]=mkCv(16,16);const p=(a,b,w,h,cl)=>P(x,a,b,w,h,cl);
 if(CREA[id]){const s=creaSprite(id,0);const k=Math.min(15/s.width,15/s.height);x.drawImage(s,(16-s.width*k)/2,(16-s.height*k)/2,s.width*k,s.height*k);return c}
 if(id==='ngoctrai'){ell(x,8,8,4,4,'#f4f0f8');p(6,5,2,2,'#fff')}
 else if(id==='ngocden'){ell(x,8,8,4,4,'#3a3050');ell(x,7,7,2,2,'#6a5a8a');p(6,5,1,1,'#c8b8e8')}
 else if(id==='xuvang'){ell(x,8,8,5,5,'#c8901a');ell(x,8,8,4,4,'#f0c040');p(7,5,2,6,'#c8901a');p(6,6,1,1,'#fff0a0')}
 else if(id==='nhanbac'){ell(x,8,9,5,4,'#c8ccd8');ell(x,8,9,3,2,'rgba(0,0,0,0)');x.clearRect(6,8,5,3);p(6,3,4,3,'#5ac8f0');p(7,3,1,1,'#fff')}
 else if(id==='labandong'){ell(x,8,8,6,6,'#a86a2a');ell(x,8,8,5,5,'#f0e8c8');p(8,4,1,4,'#c83a2a');p(8,8,1,4,'#3a3a4a');p(7,7,3,3,'#a86a2a')}
 else if(id==='binhgom'){p(6,2,4,2,'#a85a3a');ell(x,8,9,5,5,'#c87a4a');p(3,8,10,1,'#3a6a8a');p(4,11,8,1,'#3a6a8a');p(6,6,2,2,'#e8a070')}
 else if(id==='hopnhac'){p(2,6,12,8,'#7a5a3a');p(2,4,12,3,'#9a7a4a');p(3,7,10,1,'#c8a040');p(6,9,4,3,'#4a3420');p(12,9,3,1,'#a8a8b0');p(14,8,1,3,'#a8a8b0')}
 else if(id==='mienbando'){p(2,3,12,10,'#e8d8a8');p(2,3,12,1,'#c8b080');p(13,3,1,10,'#c8b080');x.strokeStyle='#a83a2a';x.beginPath();x.moveTo(4,11);x.lineTo(7,7);x.lineTo(10,9);x.stroke();p(10,5,2,2,'#a83a2a')}
 else if(id==='tuongrua'){ell(x,8,9,5,3,'#3aa87a');ell(x,8,8,4,2,'#6ad8a8');p(12,8,3,2,'#3aa87a');p(3,11,3,2,'#2a8a5a');p(10,11,3,2,'#2a8a5a');p(13,8,1,1,'#101018')}
 else if(id==='vuongmien'){p(2,7,12,6,'#f0a03a');for(const a of[2,6,10])p(a,3,4,5,'#f0a03a');p(4,9,2,2,'#f05a7a');p(8,9,2,2,'#3ad8c8');p(11,9,2,2,'#f05a7a');p(2,12,12,1,'#c86a1a')}
 else p(4,4,8,8,'#888');
 return outline(c,'#141828')})}
const iconURL=id=>cache('u'+id,()=>iconSprite(id).toDataURL());
