'use strict';
// ================= ẨN VƯƠNG: TRÙM ẨN NGẪU NHIÊN =================
// Rất hiếm: vài phút mới có một lần cơ hội xuất hiện ngoài bãi săn (từ cấp 15). Mỗi con có bộ tuyệt kỹ riêng.
// Tuyệt kỹ gây sát thương theo % MÁU TỐI ĐA của người chơi, bỏ qua phòng thủ: không né là gục.
// Dưới 50% máu: Cuồng Bạo, ra chiêu dồn dập gấp đôi. Hạ được: rất nhiều vàng, kinh nghiệm, đồ Huyền thoại/Thần thoại.
const HBOSS={
 lang:{n:'Nguyệt Lang Vương',col:'#b45cff',rgb:'180,92,255',sk:['slashes','clone','howl','blackhole'],d:'Sói đầu đàn đã nuốt một mảnh trăng. Nhanh như bóng, không bao giờ săn một mình.'},
 huyet:{n:'Huyết Ma Tướng',col:'#ff3040',rgb:'255,48,64',sk:['slashes','meteor','blackhole','nova'],d:'Vị tướng chết trận trước Cổng, sống lại nhờ máu của những kẻ thua cuộc.'},
 bang:{n:'Băng Hồn Nữ Đế',col:'#8ad8ff',rgb:'138,216,255',sk:['prison','meteor','nova','laser'],d:'Nữ hoàng của một vương quốc bị đóng băng trọn vẹn trong một đêm.'},
 tinh:{n:'Tinh Thực Giả',col:'#ffd27a',rgb:'255,210,122',sk:['meteor','laser','blackhole','clone'],d:'Kẻ ăn sao. Nơi nó đi qua, bầu trời tối thêm một chút.'},
 vodanh:{n:'Kẻ Vô Danh',col:'#ffffff',rgb:'255,255,255',sk:['slashes','clone','meteor','blackhole','nova','prison','laser','howl'],d:'Không ai biết nó là gì. Chỉ xuất hiện trước những người đã hạ 3 Ẩn Vương.',req:s=>Object.keys(s.hb||{}).length>=3}};
const HB_SKN={slashes:'Tam Liên Trảm',clone:'Ảnh Sát',howl:'Bầy Đàn Triệu Hồi',blackhole:'Hố Đen Nuốt Hồn',meteor:'Thiên Thạch Diệt Thế',nova:'Tam Trùng Chấn Bạo',prison:'Băng Ngục',laser:'Quét Tinh Quang'};
Object.assign(TITLES,{hbhunter:{n:'Kẻ Săn Ẩn Vương',d:'+12% máu, +15% sát thương lên trùm',b:{hpP:.12,bossP:.15}}});

function hbHit(x,y,r,pct,f,col){if(P.dead)return;if(Math.hypot(P.x-x,(P.y-y)*1.4)<r+10){G._nodm=1;try{hurtP(D.hp*pct*(f.hbM||1)/Math.max(.4,1-D.def),f)}finally{G._nodm=0}}}
function hbTele(x,y,r,dl,pct,f,col,fx2){tele(x,y,r,dl,()=>{if(f.dead)return;hbHit(x,y,r,pct,f,col);fx('boom',x,y,{r,col,d:.45});sparks(x,y-30,col,8);G.shake=Math.max(G.shake,8);sfx('boom');fx2&&fx2()},col)}
const HB_SK={
 slashes(f,H){const n=f.rage?5:3;for(let i=0;i<n;i++)later(i*.55,()=>{if(f.dead)return;const a=Math.atan2(P.y-f.y,P.x-f.x);for(let j=1;j<=6;j++){const x=f.x+Math.cos(a)*j*70,y=f.y+Math.sin(a)*j*48;hbTele(x,y,46,.6,.3/6*2.2,f,H.col)}})},
 clone(f,H){for(let i=0;i<(f.rage?2:1);i++)later(i*1.1,()=>{if(f.dead)return;sparkRise(f.x,f.y,H.col,16);f.x=clamp(P.x-P.face*120,VEND+60,ARENA[0]-60);f.y=clamp(P.y,TOP,BOT);sparkRise(f.x,f.y,H.col,16);f.face=Math.sign(P.x-f.x)||1;
  hbTele(P.x,P.y,130,.55,.35,f,H.col)})},
 howl(f,H){ring(f.x,f.y,260,H.col);G.shake=10;sfx('ult');const t=f.type;for(let i=0;i<(f.rage?5:3);i++){const m=mkFoe(t,f.x+rand(-200,200),clamp(f.y+rand(-90,90),TOP,BOT),f.x);m.elite=1;m.hp=m.max=Math.round(m.max*3);m.aggro=9;G.foes.push(m);sparkRise(m.x,m.y,H.col,10)}},
 blackhole(f,H){const x=P.x,y=P.y,R=210;G.hbHole={x,y,t:2.3,col:H.col};hbTele(x,y,R,2.3,.45,f,H.col,()=>{G.hbHole=null})},
 meteor(f,H){const n=f.rage?16:10;for(let i=0;i<n;i++){const x=P.x+rand(-300,300),y=clamp(P.y+rand(-150,150),TOP,BOT);hbTele(x,y,80,.9+i*.12,.25,f,H.col)}hbTele(P.x,P.y,90,1.2,.25,f,H.col)},
 nova(f,H){const x=f.x,y=f.y;[170,270,370].forEach((r,i)=>hbTele(x,y,r,.8+i*.55,.22,f,H.col))},
 prison(f,H){P.rootT=Math.max(P.rootT||0,1.1);ring(P.x,P.y,70,H.col);callout('BỊ GIAM!','#bfe8ff',P.x,P.y-120);hbTele(P.x,P.y,110,1.45,.4,f,H.col)},
 laser(f,H){const a0=Math.atan2(P.y-f.y,P.x-f.x)-.9;for(let i=0;i<10;i++){const a=a0+i*.2;for(let j=2;j<=7;j+=2){const x=f.x+Math.cos(a)*j*60,y=f.y+Math.sin(a)*j*40;hbTele(x,y,44,.7+i*.12,.12,f,H.col)}}}};

function hbS(){S.hb=S.hb||{};return S.hb}
function hbSpawn(id){const H=HBOSS[id],R=REG,sp=R.spawns||[],base=(sp[sp.length-1]&&sp[sp.length-1].t[0])||'goblin';const BF=FOES[R.boss]||FOES.boar;
 const x=clamp(P.x+(Math.random()<.5?-1:1)*rand(420,560),VEND+200,ARENA[0]-200),f=mkFoe(base,x,clamp(P.y+rand(-80,80),TOP,BOT),x);
 f.hb=id;f.elite=1;f.hbLv=(BF.lv||S.lv)+5;f.hp=f.max=Math.round(BF.hp*1.6);f.aggro=99;f.hbT=3;f.hbLife=300;G.foes.push(f);G.hbF=f;
 G.shake=16;sfx('ult');ring(f.x,f.y,300,H.col);sparkRise(f.x,f.y,H.col,40);G.slow=.6;
 ui.sys('<span class="enc">▓▓ Ẩn Vương xuất hiện ▓▓</span><br><b style="color:'+H.col+'">'+H.n+'</b>',H.d+' Tuyệt kỹ gây sát thương theo % máu tối đa. Hãy né!','secret')}
function hbU(dt){if(!G||!P)return;if(G.hbT==null)G.hbT=rand(180,300);
 const f=G.hbF;
 if(f){if(f.dead||!G.foes.includes(f)){G.hbF=null;G.hbHole=null}else{const H=HBOSS[f.hb];f.stun=Math.min(f.stun,.2);f.frz=Math.min(f.frz||0,.2);f.kb*=.2;f.aggro=99;f.hbLife-=dt;
   if(!f.rage&&f.hp<f.max*.5){f.rage=1;ring(f.x,f.y,280,'#ff3030');callout('CUỒNG BẠO!','#ff4040',f.x,f.y-200,1);G.shake=14;sfx('ult')}
   if(f.hbLife<=0&&Dd(f,P)>500){f.dead=1;f.deadT=0;G.hbF=null;ui.sys('<b>'+H.n+' đã biến mất</b>','Nó sẽ còn quay lại.','quest')}
   else if(!P.dead&&Dd(f,P)<760){f.hbT-=dt;if(f.hbT<=0){const k=H.sk[Math.floor(Math.random()*H.sk.length)];f.hbT=f.rage?rand(2.4,3.2):rand(4,5.2);callout(HB_SKN[k],H.col,f.x,f.y-160,1);HB_SK[k](f,H)}}}}
 if(G.hbHole){const h=G.hbHole;h.t-=dt;if(!P.dead&&P.inv<=0){const dx=h.x-P.x,dy=h.y-P.y,d=Math.hypot(dx,dy);if(d>12&&d<520){P.x+=dx/d*170*dt;P.y+=dy/d*120*dt}}if(Math.random()<.6)part({x:h.x+rand(-180,180),y:h.y+rand(-80,80),z:-rand(0,40),vx:0,d:.5,s:3,col:h.col,add:1})}
 // xuất hiện
 if(!G.hbF&&!G.arena&&mode==='play'&&S.lv>=15&&P.x>VEND+300&&P.x<ARENA[0]-300){G.hbT-=dt;if(G.hbT<=0){G.hbT=rand(240,420);if(Math.random()<.35){const L=Object.keys(HBOSS).filter(k=>!HBOSS[k].req||HBOSS[k].req(S));hbSpawn(L[Math.floor(Math.random()*L.length)])}}}}
const _secretsUH=secretsU;
secretsU=function(dt){_secretsUH(dt);hbU(dt)};
const _setRegionH=setRegion;
setRegion=function(i){_setRegionH(i);if(typeof G!=='undefined'&&G){G.hbF=null;G.hbHole=null}};

// phần thưởng
const _killFoeH=killFoe;
killFoe=function(f){_killFoeH(f);if(!f.hb)return;const H=HBOSS[f.hb],B=FOES[REG.boss]||FOES.boar,hb=hbS(),first=!hb[f.hb];hb[f.hb]=(hb[f.hb]||0)+1;G.hbF=null;G.hbHole=null;
 const g=Math.round((B.gold?B.gold[1]:100)*12);S.gold+=g;callout('+'+fmt(g)+' vàng','#ffd166',f.x,f.y-170,1);gainXP((B.xp||200)*3);gainMat('cry',6,f.x,f.y);gainMat('core',1,f.x,f.y-30);
 {const own=id=>S.bag.includes(id),pick=r=>{const L=SLOTS.map(sl=>sl+r+'b').filter(id=>!own(id));return L.length?L[Math.floor(Math.random()*L.length)]:null};
  let id=Math.random()<(first?.5:.3)?pick(5):null;id=id||pick(4)||pick(5);if(id)grantItem(id);else{const g2=Math.round(g*.5);S.gold+=g2;gainMat('core',2,f.x,f.y-30);later(.6,()=>callout('+'+fmt(g2)+' vàng · đã đủ đồ Ẩn Vương','#ffd166',f.x,f.y-200,1))}}
 G.slow=1.2;G.shake=20;for(let i=0;i<3;i++)later(i*.2,()=>ring(f.x,f.y,120+i*80,H.col));sparkRise(f.x,f.y,H.col,50);
 ui.sys('<span class="enc">▓▓ Đã hạ Ẩn Vương ▓▓</span><br><b style="color:'+H.col+'">'+H.n+'</b>',(first?'Lần đầu hạ! ':'')+'Đã hạ '+Object.keys(hb).length+'/'+Object.keys(HBOSS).length+' Ẩn Vương.','secret');
 if(Object.keys(hb).length>=3&&!S.titles.includes('hbhunter')){S.titles.push('hbhunter');later(1.5,()=>ui.sys('<b>Danh hiệu mới: Kẻ Săn Ẩn Vương</b>',TITLES.hbhunter.d,'new'))}save()};

// vẽ: hào quang, tên, thanh máu lớn
const _drawFoeH=drawFoe;
drawFoe=function(c,f){if(!f.hb&&!f.hbH)return _drawFoeH(c,f);const H=f.hbH||HBOSS[f.hb];
 if(!f.dead){c.save();c.globalCompositeOperation='lighter';glow(c,f.x,f.y-45,95+Math.sin(G.t*5)*10,`rgba(${f.rage?'255,40,40':H.rgb},1)`,.45);c.restore();
  c.save();c.translate(f.x,f.y);c.scale(1,.4);c.strokeStyle=H.col;c.lineWidth=3;c.globalAlpha=.8;c.rotate(G.t*1.5);c.setLineDash([16,10]);c.beginPath();c.arc(0,0,60,0,7);c.stroke();c.restore();
  if(Math.random()<.5)part({x:f.x+rand(-40,40),y:f.y,z:-rand(0,80),vz:-rand(40,100),d:.8,s:rand(2.5,4.5),col:H.col,add:1})}
 c.save();c.filter=f.hbH?f.hbH.flt:f.hb==='vodanh'?'grayscale(1) brightness(1.7) contrast(1.25)':'grayscale(1) sepia(1) '+({huyet:'hue-rotate(-38deg) saturate(5) brightness(.85)',bang:'hue-rotate(160deg) saturate(2.6) brightness(1.15)',lang:'hue-rotate(225deg) saturate(3) brightness(.9)',tinh:'hue-rotate(5deg) saturate(3.2) brightness(1.1)'}[f.hb]||'');
 const SC=f.hbH?f.hbH.sc||1.15:1;c.translate(f.x,f.y);c.scale(SC,SC);c.translate(-f.x,-f.y);try{_drawFoeH(c,f)}finally{c.restore()}
 if(f.dead)return;const top=f.y-(f.hbH?150:132),w=150,x=f.x-w/2;c.save();c.font='900 17px "Baloo 2",sans-serif';c.textAlign='center';c.lineWidth=4;c.strokeStyle='#100818';c.fillStyle=f.rage?'#ff6060':H.col;
 const nm='☠ '+H.n+(f.hbLv?' · Lv'+f.hbLv:'')+(f.rage?' · CUỒNG BẠO':'');c.strokeText(nm,f.x,top-10);c.fillText(nm,f.x,top-10);
 c.fillStyle='rgba(16,8,24,.85)';rr(c,x-2,top-2,w+4,12,5);c.fill();c.fillStyle=f.rage?'#ff3030':H.col;rr(c,x,top,w*Math.max(0,f.hp/f.max),8,4);c.fill();c.restore()};
// ẩn nhãn "Tinh anh" & thanh máu nhỏ cho Ẩn Vương (vẽ riêng ở trên)
// hố đen
const _drawTeleH=drawTele;
drawTele=function(c){_drawTeleH(c);const h=G.hbHole;if(!h)return;c.save();c.translate(h.x,h.y);c.scale(1,.55);c.globalCompositeOperation='lighter';glow(c,0,0,120,'rgba(120,40,200,1)',.5);c.globalCompositeOperation='source-over';
 const g=c.createRadialGradient(0,0,0,0,0,60);g.addColorStop(0,'#000');g.addColorStop(1,'rgba(0,0,0,0)');c.fillStyle=g;c.beginPath();c.arc(0,0,60,0,7);c.fill();
 c.strokeStyle=h.col;c.lineWidth=2;for(let i=0;i<3;i++){c.beginPath();c.arc(0,0,40+i*30,G.t*(4+i)+i,G.t*(4+i)+i+3.5);c.stroke()}c.restore()};

// Sổ Tay & Thành Tựu
if(typeof ACH!=='undefined'){ACH.push({id:'hb1',n:'Đối Mặt Ẩn Vương',d:'Hạ 1 Ẩn Vương.',v:()=>Object.keys(S.hb||{}).length,g:1,r:{gold:3000,aura:'void'}},
 {id:'hb5',n:'Diệt Ẩn Vương',d:'Hạ cả 5 Ẩn Vương.',v:()=>Object.keys(S.hb||{}).length,g:5,r:{gold:20000,skin:'shadow'}});for(const a of ACH)ACHM[a.id]=a}
if(typeof EXTRA_P!=='undefined'){const _cp=EXTRA_P.cdx;EXTRA_P.cdx=function(){let h=_cp();if(cxTab!=='foe')return h;const hb=S.hb||{};
 h+='<h4>ẨN VƯƠNG · '+Object.keys(hb).length+'/'+Object.keys(HBOSS).length+'</h4><div class="ql">'+Object.keys(HBOSS).map(k=>{const H=HBOSS[k],n=hb[k];return`<div class="qi ${n?'done':'lock'}"><span class="mk" style="color:${H.col}">${n?'☠':'?'}</span><div><b>${n?esc(H.n):'???'}</b><small>${n?esc(H.d)+' Tuyệt kỹ: '+H.sk.map(s=>HB_SKN[s]).join(', ')+'.':'Rất hiếm khi xuất hiện ngoài bãi săn (từ cấp 15).'}</small></div><small>${n?'Đã hạ: '+n:''}</small></div>`}).join('')+'</div>';return h}}
