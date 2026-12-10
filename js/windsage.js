'use strict';
// ================= NGHỀ ẨN TRỌN VẸN CỦA CUNG THỦ: PHONG LINH XẠ THỦ =================
// Chỉ Cung thủ chuyển chức được (HID_FROM.windsage). Điều kiện: cấp 12 + đã thuần phục 1 thú cưỡi (js/mounts.js).
// Ngoại hình dùng khung Cung thủ với bảng màu riêng; đòn thường là tên gió; 3 kỹ năng riêng.

// ----- bảng dữ liệu trang bị theo nghề -----
ITEMN.windsage={w:['Cung Gió Non','Cung Phong Linh']};
WSHAPE.windsage=['Cung Gió','Cung Lông Vũ','Trường Cung Phong'];
LEG.windsage=['Thanh Phong','#5ff5c8'];
MYTH.windsage=['Phong Linh Vương','#5ff5c8','#ffffff','leaf'];
PF.windsage={...PF.archer,hn:['Mũ Trùm Gió','Mũ Lông Phong Linh','Khăn Gió Ngàn'],bn:['Áo Lụa Gió','Áo Gió Đai Chéo','Giáp Lông Vũ'],fn:['Hài Gió','Hài Cánh Gió','Ủng Lông Mây'],cn:['Áo Choàng Gió','Khăn Gió','Áo Choàng Mây'],wn:['Cánh Bão','Cánh Phong Linh']};
UNQ.windsage={set:'Thiên Phong',c1:'#2fdcb0',c2:'#f0fffa',st:'aurora',w:['Cung Thiên Phong','Dây cung là một luồng gió chưa từng ngừng thổi.'],h:['Vòng Lông Phong Linh','Lông vũ của phong linh đầu tiên, nhẹ như không.'],b:['Áo Mây Thiên Phong','Mặc vào thì người nhẹ như mây.'],f:['Hài Đạp Gió','Mỗi bước chân là một cơn gió nhỏ.'],c:['Phong Linh Hộ Mệnh','Linh hồn gió cuộn quanh vai, thì thầm hướng tên bay.']};
if(typeof WSN!=='undefined')WSN.windsage='Cung Thiên Phong';
if(typeof PNAME!=='undefined')PNAME.windsage=['Phong Thần Xạ Thủ','Bão Tố Xạ Thủ'];

// ----- ngoại hình: khung Cung thủ, màu gió -----
LOOK.windsage={...LOOK.archer,hair:'#e8f6ff',hood:'#2fbfa0',pad:'#2a6a5a',glove:'#1f4a44',body:'#3fcfb0',body2:'#1f7a6a',trim:'#e8fff6',leg:'#20403c',boot:'#183230',knee:'#2a6a5a',cape:'#bff5ea'};
EYEC.windsage='#2fdcb0';FEMHAIR.windsage='#dff4ff';EPIC.windsage='#5ff5c8';
const WS_TB=[LOOK,EYEC,UNQ,MYTH,EPIC,FEMHAIR];
const _drawCharW=drawChar;
drawChar=function(c,k,o){if(k!=='windsage')return _drawCharW(c,k,o);const keep=WS_TB.map(T=>T.archer);WS_TB.forEach(T=>{T.archer=T.windsage});
 // vẽ bằng khung Cung thủ nhưng giữ phụ kiện riêng của Phong Linh (js/joblook.js)
 const j0=o&&o.job;if(o)o.job=j0||(typeof JOBV!=='undefined'&&JOBV)||'windsage';
 try{_drawCharW(c,'archer',o)}finally{if(o)o.job=j0;WS_TB.forEach((T,i)=>{T.archer=keep[i]})}};
const _drawIconW=drawIcon,WIC=document.createElement('canvas');
drawIcon=function(c,id,s){if(id!=='b_windsage')return _drawIconW(c,id,s);WIC.width=WIC.height=s;const o=WIC.getContext('2d');_drawIconW(o,'b_archer',s);
 o.save();o.globalCompositeOperation='source-atop';o.fillStyle='#2fdcb0';o.globalAlpha=.45;o.fillRect(0,0,s,s);o.restore();c.clearRect(0,0,s,s);c.drawImage(WIC,0,0)};

// ----- kỹ năng -----
Object.assign(SKILLS,{
 gale:{n:'Lốc Tiễn',mp:12,cd:5,ico:['storm','#5ff5c8'],d:'Bắn một mũi tên lốc xoáy bay chậm: cuốn quái xung quanh vào tâm lốc, mỗi 0,2 giây gây 45% sát thương.'},
 spirit:{n:'Gọi Phong Linh',mp:16,cd:14,ico:['flip','#bff5ea'],d:'Gọi phong linh bay quanh mình 10 giây: cứ 0,45 giây tự bắn một mũi tên gió đuổi theo kẻ địch gần nhất (55% sát thương). Tốc chạy +20%.'},
 skyrain:{n:'Thiên Phong Tiễn',ult:1,cd:2,ico:['rain','#5ff5c8'],d:'Tối thượng. Vút lên không trung, trút 30 mũi tên gió xuống mọi kẻ địch quanh mình trong 2,5 giây, mỗi mũi 75% sát thương và hất tung.'}});
Object.assign(SKMUL,{gale:.45,spirit:.55,skyrain:.75});
Object.assign(SK,{
 gale(){pose('thrust',.45,.18,()=>{shoot({k:'gale',mul:.6,pierce:99,spd:430,r:30,life:1.6});sfx('cast')})},
 spirit(){pose('raise',.4,.15,()=>{P.windT=10;P.windF=0;ring(P.x,P.y,120,'#5ff5c8');sparkRise(P.x,P.y,'#bff5ea',24);refresh();sfx('heal')})},
 skyrain(){P.inv=.9;pose('raise',.7,.2,()=>{G.shake=10;sfx('ult');ring(P.x,P.y,300,'#5ff5c8');
  const tg=()=>G.foes.filter(f=>!f.dead&&f.type!=='dummy'&&Math.abs(f.x-P.x)<620&&Math.abs(f.y-P.y)<400);
  for(let i=0;i<30;i++)later(.1+i*.08,()=>{const L=tg(),f=L.length?L[i%L.length]:null;const x=f?f.x+rand(-26,26):P.x+rand(-420,420),y=f?f.y+rand(-10,10):clamp(P.y+rand(-120,120),TOP,BOT);
   fx('pillar',x,y,{col:'rgba(140,255,220,1)',d:.25,r:10});aoe(x,y,56,.75,{kb:18,stun:.3});sparks(x,y-30,'#bff5ea',5);if(i%4===0)sfx('hit')})})}});

// tốc chạy khi có phong linh
const _deriveW=derive;
derive=function(){const d=_deriveW();if(typeof P!=='undefined'&&P&&P.windT>0)d.spd*=1.2;return d};

// cập nhật lốc xoáy, phong linh, tên đuổi
const _secretsUW=secretsU;
secretsU=function(dt){_secretsUW(dt);if(!G||!P)return;
 for(const p of G.proj){if(p.k==='gale'){p.tk=(p.tk||0)-dt;for(const f of G.foes){if(f.dead||f.type==='dummy'||FOES[f.type].boss)continue;const dx=p.x-f.x,dy=p.y-f.y;if(dx*dx+dy*dy<150*150){f.x+=dx*Math.min(1,dt*5);f.y+=dy*Math.min(1,dt*5)}}
   if(p.tk<=0){p.tk=.2;aoe(p.x,p.y,95,.45,{kb:0})}if(Math.random()<.8)part({x:p.x+rand(-30,30),y:p.y+rand(-12,12),z:p.z-rand(0,40),vz:-rand(40,90),d:.4,s:rand(3,5),col:Math.random()<.5?'#bff5ea':'#5ff5c8',add:1})}
  else if(p.k==='wind'){if(p.homeF){let b=null,bd=380*380;for(const f of G.foes){if(f.dead||f.type==='dummy'||p.hits.has(f))continue;const dx=f.x-p.x,dy=f.y-p.y,d2=dx*dx+dy*dy;if(d2<bd){bd=d2;b=f}}
    if(b){const sp=Math.hypot(p.vx,p.vy)||900,a=Math.atan2(b.y-p.y,b.x-p.x);p.vx+=(Math.cos(a)*sp-p.vx)*Math.min(1,dt*8);p.vy+=(Math.sin(a)*sp-p.vy)*Math.min(1,dt*8)}}
   if(Math.random()<.5)part({x:p.x,y:p.y,z:p.z,vx:-p.vx*.05,d:.25,s:2.5,col:'#9fffe0',add:1})}}
 if(P.windT>0){P.windT-=dt;P.windF-=dt;if(P.windT<=0){P.windT=0;refresh()}
  else if(P.windF<=0&&!P.dead&&mode==='play'){P.windF=.45;const L=G.foes.filter(f=>!f.dead&&f.type!=='dummy'&&Dd(f,P)<620);if(L.length){L.sort((a,b)=>Dd(a,P)-Dd(b,P));const f=L[0];const sx=P.x-P.face*18,sy=P.y-6,a=Math.atan2(f.y-sy,f.x-sx);
    G.proj.push({x:sx,y:sy,z:-70,vx:Math.cos(a)*900,vy:Math.sin(a)*900,k:'wind',mul:.55,pierce:0,life:1,max:1,hits:new Set(),r:10,a:0,homeF:1});sfx('swing')}}}};
// vẽ phong linh bay quanh người
const _drawGlowsW=drawGlows;
drawGlows=function(c){_drawGlowsW(c);if(P.hidden||!(P.windT>0))return;const a=G.t*3,x=P.x+Math.cos(a)*34,y=P.y-70+Math.sin(a*1.3)*10;c.save();c.globalCompositeOperation='lighter';glow(c,x,y,26,'rgba(120,255,220,.9)',.8);glow(c,x,y,10,'rgba(255,255,255,1)',.9);
 c.strokeStyle='rgba(190,255,235,.6)';c.lineWidth=2;c.beginPath();c.arc(x,y,14,a*2,a*2+2.2);c.stroke();c.restore();if(Math.random()<.4)part({x,y:P.y,z:y-P.y,vz:-20,d:.5,s:2.5,col:'#bff5ea',add:1})};
