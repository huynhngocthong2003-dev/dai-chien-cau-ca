'use strict';
// ================= TIỆM MAY CÔ THOA: trang phục kiểu hoạt hình =================
// Một sạp may ở làng (góc đông nam). Bộ đồ mua rồi thì mặc/cởi tùy ý; người chơi khác cũng thấy.
// Mọi bộ đồ đều vẽ tay bằng điểm ảnh, kiểu dáng chung chung (công chúa, phù thủy, phi hành gia...), không theo nhân vật có bản quyền nào.

const AO={
 congchua:{n:'Váy công chúa',p:1200,sh:'#f29ac4',pn:'#f29ac4'},
 phuthuy:{n:'Áo phù thủy',p:1500,sh:'#3c3a8e',pn:'#3c3a8e'},
 phihanh:{n:'Đồ phi hành gia',p:2400,sh:'#e6eaf0',pn:'#e6eaf0'},
 ninja:{n:'Đồ ninja',p:1600,sh:'#2a2a36',pn:'#2a2a36'},
 yem:{n:'Quần yếm',p:700,sh:'#f2d04a',pn:'#3a6ab8'},
 thuythu:{n:'Đồ thủy thủ',p:900,sh:'#f4f4f0',pn:'#24366e'},
 khunglong:{n:'Đồ khủng long',p:1800,sh:'#5ab04a',pn:'#5ab04a'},
 anhhung:{n:'Áo choàng anh hùng',p:2000,sh:'#2a5ac8',pn:'#2a5ac8'},
 aodai:{n:'Áo dài, nón lá',p:1000,sh:'#e0405a',pn:'#f6f2ea'},
 haitac:{n:'Đồ cướp biển',p:1300,sh:'#f4f0e6',pn:'#5a3a24'},
 gaubong:{n:'Đồ gấu bông',p:1400,sh:'#a8703e',pn:'#a8703e'}};
const AOK=Object.keys(AO);
const AO_NV={skin:'#f0c8a8',hair:'#2a1a1a',shirt:'#e0405a',pants:'#f6f2ea',long:1,out:'aodai'};

// váy loe: từ y0 tới y1, rộng thêm dần mỗi bên tới m điểm
function aoSkirt(x,y0,y1,m,c,side){const C=[shade(c,-.28),c,shade(c,.2)];for(let y=y0;y<=y1;y++){const e=Math.round((y-y0)/(y1-y0||1)*m),a=(side?3:4)-e,w=(side?11:10)+e*2;P(x,a,y,w,1,C[1]);px(x,a,y,C[2]);px(x,a+w-1,y,C[0])}}
const AOD={
 congchua(x,d,ph){if(!ph)return;const s=d>=2;aoSkirt(x,19,27,3,'#f29ac4',s);for(const y of[23,27]){P(x,1,y,16,1,'#fff0f6')}
  P(x,1,14,4,3,'#ffc4e0');P(x,13,14,4,3,'#ffc4e0');P(x,1,16,4,1,'#e07aa8');P(x,13,16,4,1,'#e07aa8');
  P(x,5,1,8,1,'#ffd23f');for(const a of[5,8,11])P(x,a,0,2,1,'#ffd23f');if(d!==1){px(x,8,1,'#ff5a9a');px(x,9,1,'#ff5a9a')}if(d===0){P(x,7,17,4,2,'#ffc4e0');px(x,8,17,'#ff5a9a')}},
 phuthuy(x,d,ph){if(!ph)return;const s=d>=2;aoSkirt(x,20,27,2,'#3c3a8e',s);for(const[a,b]of[[5,22],[11,25],[8,18],[6,26],[12,21]])px(x,a,b,'#ffd23f');
  if(d===0)P(x,8,14,2,13,'#2a2866');P(x,4,20,10,1,'#c89a2a');
  P(x,0,4,18,2,'#4a3a9a');P(x,0,5,18,1,'#2a2266');P(x,3,2,12,2,'#4a3a9a');P(x,5,0,8,2,'#5a4aae');P(x,3,3,12,1,'#ffd23f');P(x,12,0,4,1,'#5a4aae');px(x,16,1,'#ffd23f');px(x,7,1,'#ffe88a')},
 phihanh(x,d,ph){if(!ph){if(d!==1){P(x,2,14,2,7,'#a8b0bc');P(x,14,14,2,7,'#a8b0bc')}return}
  P(x,4,20,10,2,'#e8782a');P(x,4,26,10,2,'#a8b0bc');
  if(d===0){P(x,6,15,6,4,'#c8ced8');px(x,7,16,'#ff4a4a');px(x,9,16,'#4aff8a');px(x,10,17,'#4ab0ff');P(x,4,14,1,6,'#3a7ac8')}
  if(d===1){P(x,4,14,10,7,'#bcc4ce');P(x,5,15,8,5,'#d8dee6');P(x,6,16,2,3,'#3a7ac8')}
  x.strokeStyle='rgba(220,236,255,.95)';x.lineWidth=1;x.beginPath();x.ellipse(9,7.5,7.5,7,0,0,7);x.stroke();
  x.fillStyle='rgba(180,220,255,.22)';x.beginPath();x.ellipse(9,7.5,7,6.5,0,0,7);x.fill();P(x,3,2,2,2,'rgba(255,255,255,.85)');px(x,5,1,'rgba(255,255,255,.85)');P(x,3,13,12,2,'#a8b0bc')},
 ninja(x,d,ph){if(!ph)return;P(x,2,0,14,6,'#2a2a36');P(x,2,1,14,1,'#3e3e50');P(x,2,5,14,1,'#a8202a');
  if(d===0){P(x,3,10,12,4,'#2a2a36');P(x,3,10,12,1,'#3e3e50');P(x,2,5,2,5,'#2a2a36');P(x,14,5,2,5,'#2a2a36')}
  else if(d===1){P(x,2,0,14,13,'#2a2a36');P(x,7,4,4,2,'#a8202a');px(x,7,6,'#a8202a');px(x,10,6,'#a8202a')}
  else{P(x,2,10,9,4,'#2a2a36');P(x,8,1,8,10,'#2a2a36');P(x,15,5,2,1,'#a8202a');P(x,16,6,2,2,'#a8202a')}
  P(x,4,20,10,1,'#a8202a');if(d===0){px(x,12,21,'#a8202a');px(x,12,22,'#a8202a')}},
 yem(x,d,ph){if(!ph)return;if(d===0){P(x,6,16,6,6,'#3a6ab8');P(x,6,16,6,1,'#5a8ad8');P(x,5,14,1,3,'#3a6ab8');P(x,12,14,1,3,'#3a6ab8');px(x,6,17,'#ffd23f');px(x,11,17,'#ffd23f');P(x,8,18,2,2,'#2a4a8a')}
  else if(d===1){P(x,5,14,1,6,'#3a6ab8');P(x,12,14,1,6,'#3a6ab8');P(x,5,19,8,3,'#3a6ab8')}else{P(x,5,16,6,6,'#3a6ab8');P(x,7,14,1,3,'#3a6ab8')}
  P(x,2,0,14,4,'#d83a3a');P(x,3,0,8,1,'#f05a5a');px(x,9,0,'#ffffff');if(d===0)P(x,3,4,12,1,'#a82424');else if(d>=2)P(x,-1,3,6,2,'#a82424');else P(x,4,4,10,1,'#a82424')},
 thuythu(x,d,ph){if(!ph)return;if(d===0){P(x,4,14,10,2,'#24366e');P(x,4,15,10,1,'#f4f4f0');P(x,6,16,2,2,'#e8384a');P(x,10,16,2,2,'#e8384a');P(x,8,16,2,1,'#c8202a')}
  else if(d===1){P(x,4,14,10,5,'#24366e');P(x,4,18,10,1,'#f4f4f0')}else P(x,8,14,6,3,'#24366e');
  P(x,4,0,10,3,'#f8f8f4');P(x,3,2,12,1,'#24366e');P(x,4,0,10,1,'#ffffff');if(d!==0){px(x,13,3,'#24366e');px(x,14,4,'#24366e')}},
 khunglong(x,d,ph){if(!ph){if(d===0){P(x,14,23,3,3,'#4a9a3a');P(x,16,22,2,2,'#4a9a3a')}return}
  if(d===1){P(x,2,0,14,13,'#5ab04a');P(x,4,2,10,1,'#7ad06a');P(x,7,22,4,4,'#5ab04a');P(x,8,25,3,3,'#4a9a3a');for(const y of[1,5,9])P(x,8,y,2,2,'#f2d04a')}
  else if(d===0){P(x,2,0,14,6,'#5ab04a');P(x,2,5,2,8,'#5ab04a');P(x,14,5,2,8,'#5ab04a');P(x,6,16,6,5,'#c8e89a');P(x,4,0,10,1,'#7ad06a');for(const a of[5,8,11])P(x,a,-1,2,2,'#f2d04a');px(x,4,3,'#ffffff');px(x,13,3,'#ffffff')}
  else{P(x,2,0,14,5,'#5ab04a');P(x,9,0,7,11,'#5ab04a');P(x,13,21,4,3,'#5ab04a');P(x,16,20,2,2,'#4a9a3a');for(const[a,b]of[[6,-1],[10,0],[14,3]])P(x,a,b,2,2,'#f2d04a');px(x,3,2,'#ffffff')}},
 anhhung(x,d,ph){if(!ph){if(d!==1){P(x,2,14,14,14,'#d8303a');P(x,2,14,2,14,'#a82028');P(x,14,14,2,14,'#a82028')}return}
  if(d===1){P(x,3,14,12,14,'#d8303a');P(x,3,14,2,14,'#ff5a5a');P(x,12,14,3,14,'#a82028');P(x,3,27,12,1,'#a82028')}
  else{P(x,4,20,10,1,'#ffd23f');if(d===0){P(x,7,16,4,3,'#ffd23f');px(x,8,15,'#ffd23f');px(x,9,15,'#ffd23f');P(x,8,17,2,1,'#d8303a')}else P(x,4,14,2,4,'#d8303a')}
  P(x,4,26,10,2,'#d8303a');if(d===0){P(x,4,7,10,3,'#1a2a6a');P(x,5,8,2,1,'#ffffff');P(x,11,8,2,1,'#ffffff')}else if(d>=2){P(x,2,7,8,3,'#1a2a6a');px(x,4,8,'#ffffff')}},
 aodai(x,d,ph){if(!ph)return;const c='#e0405a',l='#ff6a7a',k='#a82a3e';
  if(d===0){P(x,5,21,8,7,c);P(x,5,21,2,7,l);P(x,12,21,1,7,k);P(x,7,14,4,2,c);px(x,8,14,'#ffd23f');px(x,9,14,'#ffd23f');P(x,4,15,1,6,'#ffd23f')}
  else if(d===1){P(x,5,21,8,7,c);P(x,5,21,1,7,l);P(x,12,21,1,7,k)}else{P(x,4,21,5,7,c);P(x,9,21,5,6,k);P(x,4,21,1,7,l);P(x,3,14,3,2,c)}
  const hc=['#a8823a','#d4ae5a','#ecd088','#fff0b8'];for(let i=0;i<6;i++)P(x,9-i*1.6-1|0,-1+i,(i*1.6|0)*2+2+(i>3?2:0),1,hc[i<2?3:i<4?2:1]);P(x,0,5,18,1,hc[0]);P(x,0,4,18,1,hc[1])},
 haitac(x,d,ph){if(!ph)return;for(const y of[15,17,19])P(x,4,y,10,1,'#c8303a');if(d===0){P(x,7,14,4,3,'#f4f0e6');P(x,8,15,2,3,'#e8b896')}
  P(x,4,20,10,1,'#2a1a10');px(x,9,20,'#ffd23f');P(x,4,25,10,3,'#1a1414');
  P(x,2,0,14,5,'#c8303a');P(x,2,1,14,1,'#e85a5a');for(const[a,b]of[[5,2],[10,3],[13,1]])px(x,a,b,'#f4f0e6');
  if(d===0){P(x,5,7,3,4,'#1a1414');P(x,3,6,13,1,'#1a1414');P(x,14,4,3,2,'#c8303a')}else if(d===1){P(x,7,4,4,3,'#c8303a');P(x,8,7,2,3,'#c8303a')}else{P(x,13,3,4,3,'#c8303a');P(x,15,6,2,2,'#c8303a')}},
 gaubong(x,d,ph){if(!ph)return;const c='#a8703e',l='#c89060',dk='#7a4a24';
  P(x,2,1,14,5,c);P(x,4,1,10,1,l);ball(x,2,-1,2,2,[dk,c,l]);ball(x,13,-1,2,2,[dk,c,l]);px(x,3,0,'#f0c0a0');px(x,14,0,'#f0c0a0');
  if(d===0){P(x,2,5,2,8,c);P(x,14,5,2,8,c);P(x,6,16,6,6,'#e8c8a0')}else if(d===1){P(x,2,1,14,12,c);P(x,7,24,4,3,l)}else{P(x,9,1,7,10,c);P(x,13,22,3,3,l)}
  P(x,4,27,4,2,dk);P(x,10,27,4,2,dk)}};

// vẽ nhân vật kèm trang phục: lớp sau lưng, thân (đổi màu áo/quần, bỏ mũ cũ), lớp trước
{const f=personRaw;personRaw=function(L,dir,fr,act){const O=L&&AO[L.out];if(!O)return f(L,dir,fr,act);
 const B=Object.assign({},L,{shirt:O.sh,pants:O.pn,hat:0,khan:0,bun:0,out:0});if(L.out!=='aodai'&&L.out!=='congchua')B.long=0;
 const dr=AOD[L.out],[c,x]=mkCv(18,30);const side=dir>=2;
 dr(x,dir,0);x.drawImage(f(B,dir,fr,act),0,0);dr(x,dir,1);return c}}

// ---- sạp may ở làng
const AO_ST=[[34,18],[35,18],[36,18]].map(LP);
{const f=genLang;genLang=function(){const m=f();for(const[a,b]of AO_ST){m.solidB.add(key(a,b));m.spots.push({x:a,y:b,k:'aoquan'})}return m}}
const aoOpen=()=>hour()>=7&&hour()<20;
{const f=useSpot;useSpot=function(sp){if(sp.k==='aoquan'){if(!aoOpen()){toast('Tiệm may mở 7:00–20:00.');return}return ui.open('aoquan')}return f(sp)}}
function drawAoStall(x){const X=LX(34)*16,Y=LY(18)*16;
 // cô thợ may đứng sau quầy
 if(aoOpen())drawPerson(x,X+24,Y+1,AO_NV,0,0,Math.sin(G.t*1.3)>.85?4:0);
 // giá treo đồ hai bên
 for(const[a,cs]of[[-9,['#f29ac4','#3c3a8e','#5ab04a']],[47,['#d8303a','#f2d04a','#24366e']]]){P(x,X+a,Y-14,2,30,'#6e4628');P(x,X+a-3,Y-14,8,1,'#8a5a32');cs.forEach((c,i)=>{P(x,X+a-3+i*3,Y-13,3,9,c);P(x,X+a-3+i*3,Y-13,3,1,shade(c,.25));px(x,X+a-2+i*3,Y-4,shade(c,-.3))})}
 // quầy gỗ
 P(x,X+1,Y+2,46,14,'#8a5a32');P(x,X+1,Y+2,46,2,'#c08a52');P(x,X+1,Y+15,46,1,'#3a2414');for(let i=0;i<4;i++)P(x,X+4+i*11,Y+6,8,7,'#7a4a28');
 // xấp vải, kéo, cuộn chỉ trên quầy
 for(const[a,c]of[[4,'#e0405a'],[10,'#3a82c8'],[16,'#f2d04a']]){P(x,X+a,Y-1,6,4,c);P(x,X+a,Y-1,6,1,shade(c,.3));P(x,X+a,Y+2,6,1,shade(c,-.3))}
 P(x,X+30,Y,2,2,'#c8ced8');P(x,X+33,Y,2,2,'#c8ced8');px(x,X+32,Y-1,'#c8ced8');px(x,X+32,Y+2,'#c8ced8');
 P(x,X+38,Y-1,4,3,'#ffffff');P(x,X+38,Y,4,1,'#e8384a');
 // mái che sọc
 for(const a of[1,44])P(x,X+a,Y-22,3,24,'#6e4628');
 for(let i=0;i<8;i++){P(x,X-1+i*6.25|0,Y-26,7,7,i%2?'#fff4dc':'#c8509a');P(x,X-1+i*6.25|0,Y-26,7,1,'#ffffff55')}
 for(let i=0;i<8;i++){x.fillStyle=i%2?'#fff4dc':'#c8509a';x.beginPath();x.moveTo(X-1+i*6.25,Y-19);x.lineTo(X+2.5+i*6.25,Y-15);x.lineTo(X+6+i*6.25,Y-19);x.fill()}
 // bảng hiệu: cái áo
 P(x,X+18,Y-34,12,9,'#f4e4c0');P(x,X+18,Y-34,12,1,'#6e4628');P(x,X+18,Y-26,12,1,'#6e4628');P(x,X+21,Y-32,6,5,'#e0405a');P(x,X+19,Y-32,2,2,'#e0405a');P(x,X+27,Y-32,2,2,'#e0405a');P(x,X+23,Y-32,2,1,'#f4e4c0')}
{const f=extraDraw;extraDraw=function(D,m){f(D,m);if(m.id==='lang')D.push([LY(18)+.95,9,drawAoStall])}}

// ---- bảng tiệm may
const aoOwn=()=>(S.ao=S.ao||[]);
PANELS.aoquan=()=>{const own=aoOwn(),cur=S.look.out||'';
 const card=(k,nm,btn)=>`<div class="aoc${cur===k?' on':''}"><canvas width="36" height="60" data-aopv="${k}"></canvas><b>${esc(nm)}</b>${btn}</div>`;
 return['Tiệm may Cô Thoa',`<div class="aog">${card('','Đồ thường',cur?'<button class="sb" data-aow="">Mặc</button>':'<button class="sb" disabled>Đang mặc</button>')}${AOK.map(k=>{const O=AO[k];
  const b=!own.includes(k)?`<button class="sb" data-aob="${k}"${S.gold<O.p?' disabled':''}>${img('coin','sm')}${fmt(O.p)}</button>`:cur===k?'<button class="sb" disabled>Đang mặc</button>':`<button class="sb" data-aow="${k}">Mặc</button>`;
  return card(k,O.n,b)}).join('')}</div>`,1]};
{const f=ui.draw;ui.draw=function(){f.apply(this,arguments);if(PN!=='aoquan')return;
 document.querySelectorAll('#pn canvas[data-aopv]').forEach(c=>{const x=c.getContext('2d');x.imageSmoothingEnabled=false;x.clearRect(0,0,36,60);x.scale(2,2);drawPerson(x,9.5,29.5,Object.assign({},S.look,{out:c.dataset.aopv||0}),0,0,0)})}}
$('#pn').addEventListener('click',e=>{if(PN!=='aoquan')return;const t=e.target.closest('[data-aob],[data-aow]');if(!t||t.disabled)return;
 if(t.dataset.aob!=null){const k=t.dataset.aob,O=AO[k];if(!O||aoOwn().includes(k))return;if(S.gold<O.p){toast('Chưa đủ tiền.');return}S.gold-=O.p;aoOwn().push(k);S.look.out=k;sfx('coin');toast('Đã mua '+O.n+'!')}
 else{const k=t.dataset.aow;if(k&&!aoOwn().includes(k))return;if(k)S.look.out=k;else delete S.look.out;sfx('pick')}
 if(typeof save==='function')save();ui.draw()});
{const st=document.createElement('style');st.textContent=`.aog{display:grid;grid-template-columns:repeat(7,minmax(0,1fr));gap:4px}.aoc{display:flex;flex-direction:column;align-items:center;gap:1px;padding:3px 2px;border:2px solid #d8b070;border-radius:3px;background:#fff6e0}.aoc.on{border-color:#5aa83c;background:#eaf6d8}.aoc canvas{width:36px;height:60px;image-rendering:pixelated}.aoc b{font-size:11px;text-align:center;line-height:1.1;height:2.2em;overflow:hidden}.aoc .sb{padding:2px 5px;font-size:11px;white-space:nowrap;display:inline-flex;align-items:center;gap:2px}.aoc .sb .pi{width:12px;height:12px;vertical-align:-2px}@media (max-height:430px){.aog{gap:3px}.aoc{padding:1px 2px}.aoc canvas{width:30px;height:50px}.aoc b{font-size:10px}}`;document.head.appendChild(st)}
// người chơi khác gửi mã trang phục lạ thì bỏ qua
{const f=personSprite;personSprite=function(L,dir,fr,act){if(L&&L.out&&!AO[L.out])L=Object.assign({},L,{out:0});return f(L,dir,fr,act)}}
