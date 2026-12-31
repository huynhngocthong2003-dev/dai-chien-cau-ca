'use strict';
// ================= PHÉP: ĐŨA PHÉP, THẺ PHÉP VÀ HIỆU ỨNG RIÊNG TỪNG HỆ, TỪNG CHIÊU =================
// Hỏa: lửa, tàn than bay lên. Thủy: giọt nước, sóng. Mộc: lá, gai. Kim: lưỡi kiếm, tia sáng. Thổ: đá, bụi, vết nứt. Phong: vòng gió, lốc.
const PEL={hoa:{a:'#d8320f',b:'#ff8a1e',c:'#ffe45a'},thuy:{a:'#1a5ad0',b:'#3aa0ff',c:'#d4f2ff'},moc:{a:'#24802a',b:'#58c83a',c:'#cdf78e'},
 kim:{a:'#5c6478',b:'#b8c2d4',c:'#ffffff'},tho:{a:'#6a4620',b:'#b07e3a',c:'#e8cc90'},phong:{a:'#2aa898',b:'#86e6d6',c:'#f0fffa'}};
const PFX=[],PEM=[];
const pfx=o=>{if(PFX.length<520)PFX.push(Object.assign({t:0,vx:0,vy:0,g:0,dr:0,r:0,vr:0,s:2},o))};
const pRnd=(a,b)=>a+Math.random()*(b-a);

// ---------- đũa phép ----------
function drawWand(x,el,lv){const E=PEL[el]||{a:'#7a4ad8',b:'#b48aff',c:'#f0e4ff'},t=typeof G!=='undefined'?G.t||0:0;
 // quầng sáng quanh viên pha lê
 const g=x.createRadialGradient(12.2,3.6,0,12.2,3.6,5.2+lv*.25);g.addColorStop(0,E.c+'cc');g.addColorStop(.45,E.b+'66');g.addColorStop(1,E.b+'00');x.fillStyle=g;x.fillRect(5,-3,15,14);
 // cán gỗ: viền tối, thân nâu, sáng một bên, hai khấc vàng
 for(let i=0;i<9;i++){const a=2+i,b=14-i;P(x,a,b-1,2,2,'#2e1a0a')}
 for(let i=0;i<9;i++){const a=2+i,b=14-i;P(x,a,b-1,1,1,i%3===1?'#6e4420':'#7e5028');P(x,a+1,b-1,1,1,'#4a2c12')}
 for(let i=1;i<8;i+=2)P(x,2+i,13-i,1,1,'#a87444');
 P(x,2,14,2,1,'#c89a3a');P(x,2,13,1,1,'#f0d070');
 for(const i of[3,6]){P(x,2+i,13-i,2,1,'#c89a3a');P(x,2+i,12-i,1,1,'#f0d070')}
 // đầu đũa: móng giữ
 P(x,9,6,2,2,'#3e2410');P(x,10,7,1,1,'#8a5a2c');P(x,9,4,1,3,'#5e3818');P(x,13,6,2,1,'#5e3818');P(x,14,4,1,2,'#5e3818');P(x,10,1,1,2,'#5e3818');
 // viên pha lê nhiều mặt
 x.fillStyle=E.a;x.beginPath();x.moveTo(12.2,.4);x.lineTo(14.6,3.4);x.lineTo(12.2,6.6);x.lineTo(9.8,3.4);x.closePath();x.fill();
 x.fillStyle=E.b;x.beginPath();x.moveTo(12.2,.4);x.lineTo(14.6,3.4);x.lineTo(12.2,4.2);x.lineTo(10.6,2.4);x.closePath();x.fill();
 x.fillStyle=E.c;x.beginPath();x.moveTo(12.2,.9);x.lineTo(13.4,2.6);x.lineTo(12.2,3.3);x.closePath();x.fill();
 // lấp lánh
 const k=(Math.sin(t*4)+1)/2;x.globalAlpha=.5+.5*k;P(x,14.8,.6,1,1,'#ffffff');P(x,15.3,.1,.5,2,'#ffffff');P(x,14.6,.6,2,.5,'#ffffff');x.globalAlpha=1;
 // bậc nâng cấp: chấm sáng dọc cán
 for(let i=0;i<Math.min(5,lv|0);i++)P(x,3+i*1.4,14.2-i*1.4,.8,.8,E.c)}
// ---------- biểu tượng từng hệ trên thẻ phép ----------
function drawRune(x,el,cx,cy,s){const E=PEL[el];x.save();x.translate(cx,cy);x.scale(s,s);
 if(el==='hoa'){x.fillStyle=E.a;x.beginPath();x.moveTo(0,-4);x.quadraticCurveTo(3.4,-.6,2.4,2);x.quadraticCurveTo(0,4.2,-2.4,2);x.quadraticCurveTo(-3.4,-.6,0,-4);x.fill();
  x.fillStyle=E.b;x.beginPath();x.moveTo(.3,-2.2);x.quadraticCurveTo(2,0,1.3,2);x.quadraticCurveTo(0,3,-1.3,2);x.quadraticCurveTo(-1.6,0,.3,-2.2);x.fill();x.fillStyle=E.c;x.fillRect(-.5,.6,1,1.4)}
 else if(el==='thuy'){x.fillStyle=E.a;x.beginPath();x.moveTo(0,-4);x.quadraticCurveTo(3.2,0,2.6,1.8);x.arc(0,1.6,2.6,0,Math.PI);x.quadraticCurveTo(-3.2,0,0,-4);x.fill();
  x.fillStyle=E.b;x.beginPath();x.arc(0,1.6,1.7,0,7);x.fill();x.fillStyle=E.c;x.fillRect(-1.3,.2,.9,1.3)}
 else if(el==='moc'){x.rotate(-.6);x.fillStyle=E.a;x.beginPath();x.ellipse(0,0,1.9,4,0,0,7);x.fill();x.fillStyle=E.b;x.beginPath();x.ellipse(.4,-.3,1.1,3,0,0,7);x.fill();
  x.strokeStyle=E.c;x.lineWidth=.45;x.beginPath();x.moveTo(0,-3.4);x.lineTo(0,4.4);x.stroke()}
 else if(el==='kim'){for(const r of[-.75,.75]){x.save();x.rotate(r);x.fillStyle=E.b;x.fillRect(-.55,-4.2,1.1,5.6);x.fillStyle=E.c;x.fillRect(-.55,-4.2,.5,5.6);x.fillStyle='#c89a3a';x.fillRect(-1.6,1.3,3.2,.8);x.fillRect(-.4,2.1,.8,1.6);x.restore()}}
 else if(el==='tho'){x.fillStyle=E.a;x.beginPath();x.moveTo(-4,3);x.lineTo(-1.6,-2.6);x.lineTo(0,-.6);x.lineTo(1.4,-3.6);x.lineTo(4,3);x.closePath();x.fill();
  x.fillStyle=E.b;x.beginPath();x.moveTo(-1.6,-2.6);x.lineTo(-.6,3);x.lineTo(-4,3);x.closePath();x.fill();x.fillStyle=E.c;x.beginPath();x.moveTo(1.4,-3.6);x.lineTo(2.2,-1.4);x.lineTo(.9,-1.8);x.closePath();x.fill()}
 else{x.strokeStyle=E.a;x.lineWidth=1.1;x.beginPath();for(let i=0;i<=24;i++){const a=i/24*Math.PI*3.2,r=.3+i*.15;i?x.lineTo(Math.cos(a)*r,Math.sin(a)*r):x.moveTo(Math.cos(a)*r,Math.sin(a)*r)}x.stroke();
  x.strokeStyle=E.c;x.lineWidth=.5;x.beginPath();x.moveTo(-3.6,-2.6);x.lineTo(-.6,-2.6);x.moveTo(-3.8,2.8);x.lineTo(-1,2.8);x.stroke()}
 x.restore()}
const TIERC=['#9a6a3a','#b8c0cc','#e8b830','#b070ff'];
{const f=drawIcon;drawIcon=function(x,k,X,Y,Sz){const sp=typeof spOf==='function'&&spOf(k);if(k!=='dua_phep'&&!sp)return f(x,k,X,Y,Sz);x.save();x.translate(X,Y);x.scale(Sz/16,Sz/16);
 try{if(k==='dua_phep')drawWand(x,S&&S.ng&&S.ng.el,S&&S.wup&&S.wup.dua_phep||0);
  else{const[el,t]=sp,E=PEL[el],bc=TIERC[t];
   P(x,1.5,.5,13,15,'#2a1c38');P(x,2,1,12,14,bc);P(x,3,2,10,12,'#1c1630');
   const g=x.createRadialGradient(8,8,0,8,8,6);g.addColorStop(0,E.b+'aa');g.addColorStop(1,E.b+'00');x.fillStyle=g;x.fillRect(3,2,10,12);
   drawRune(x,el,8,7.6,.95+t*.07);for(let i=0;i<=t;i++)P(x,8-t*1.1+i*2.2-.5,12.4,1,1,bc);if(t===3){P(x,3,2,1,1,'#ffffff');P(x,12,13,1,1,'#ffffff')}}}catch(e){}
 x.restore()}}

// ---------- vẽ hạt hiệu ứng ----------
function pfxDraw(x){for(const p of PFX){const k=p.t/p.d,a=Math.max(0,1-k),X=p.x*16,Y=p.y*16;x.globalAlpha=a*(p.al==null?1:p.al);
 switch(p.k){
 case'sq':{let c=p.c;if(p.fire)c=k<.3?PEL.hoa.c:k<.65?PEL.hoa.b:PEL.hoa.a;x.fillStyle=c;const s=p.s*(p.shr?1-k*.6:1);x.fillRect(X-s/2,Y-s/2,s,s);break}
 case'leaf':{x.save();x.translate(X,Y);x.rotate(p.r);x.fillStyle=p.c;x.beginPath();x.ellipse(0,0,p.s*.5,p.s*1.1,0,0,7);x.fill();x.fillStyle=PEL.moc.c;x.fillRect(-.3,-p.s,.6,p.s*1.6);x.restore();break}
 case'streak':{const l=Math.hypot(p.vx,p.vy)||1,L=p.L||6;x.strokeStyle=p.c;x.lineWidth=p.w||1;x.beginPath();x.moveTo(X,Y);x.lineTo(X-p.vx/l*L,Y-p.vy/l*L);x.stroke();break}
 case'ring':{const r=(p.r0+(p.r1-p.r0)*Math.pow(k,.6))*16;x.strokeStyle=p.c;x.lineWidth=(p.w||2)*(1-k*.6);if(p.dash)x.setLineDash([3,3]);x.beginPath();x.ellipse(X,Y,r,r*(p.fl||.6),0,0,7);x.stroke();x.setLineDash([]);
  if(p.c2){x.strokeStyle=p.c2;x.lineWidth=1;x.beginPath();x.ellipse(X,Y,r*.82,r*.82*(p.fl||.6),0,0,7);x.stroke()}break}
 case'aura':{const r=(p.r0+(p.r1-p.r0)*k)*16,g=x.createRadialGradient(X,Y,0,X,Y,r);g.addColorStop(0,p.c+'aa');g.addColorStop(1,p.c+'00');x.fillStyle=g;x.beginPath();x.ellipse(X,Y,r,r*(p.fl||.7),0,0,7);x.fill();break}
 case'flame':{const h=p.h*16*Math.sin(Math.min(1,k*1.4)*Math.PI),w=p.w||3;const E=PEL.hoa;
  for(let i=0;i<5;i++){const yy=Y-h*i/5,ww=w*(1-i/6)+Math.sin(G.t*20+i+p.ph)*.6;x.fillStyle=i<2?E.a:i<4?E.b:E.c;x.beginPath();x.ellipse(X+Math.sin(G.t*14+i*1.3+p.ph)*.8,yy,ww,h/5*.9+1,0,0,7);x.fill()}break}
 case'spike':{const gr=Math.min(1,k*5),fall=k>.7?(k-.7)/.3:0,h=p.h*16*gr*(1-fall);x.fillStyle=p.c;x.beginPath();x.moveTo(X-p.w,Y);x.lineTo(X+(p.lean||0),Y-h);x.lineTo(X+p.w,Y);x.closePath();x.fill();
  x.fillStyle=p.c2;x.beginPath();x.moveTo(X-p.w*.2,Y);x.lineTo(X+(p.lean||0),Y-h);x.lineTo(X+p.w,Y);x.closePath();x.fill();break}
 case'blade':{x.save();x.translate(X,Y);x.rotate(p.r);const L=p.L||10;x.fillStyle=PEL.kim.b;x.beginPath();x.moveTo(L,0);x.lineTo(0,-1.6);x.lineTo(-2,0);x.lineTo(0,1.6);x.closePath();x.fill();
  x.fillStyle='#ffffff';x.fillRect(0,-.4,L-1,.8);x.fillStyle='#c89a3a';x.fillRect(-2.6,-2.6,1.2,5.2);x.fillRect(-5,-.6,2.6,1.2);x.restore();break}
 case'swirl':{const h=p.h*16,n=7;x.lineWidth=1.4;for(let i=0;i<n;i++){const yy=Y-h*i/n,rr=(p.rw*(.35+i/n*.9))*16*(k<.15?k/.15:1),ph=G.t*(9+i)+i;x.strokeStyle=i%2?p.c:p.c2;x.beginPath();x.ellipse(X+Math.sin(G.t*3+i*.6)*2,yy,rr,rr*.32,0,ph%6.28,ph%6.28+4.2);x.stroke()}break}
 case'crack':{x.strokeStyle='#2a1a0a';x.lineWidth=1.6;x.beginPath();x.moveTo(X,Y);for(const[a,b]of p.pts)x.lineTo(X+a*16*Math.min(1,k*4),Y+b*16*Math.min(1,k*4));x.stroke();
  x.strokeStyle=PEL.tho.c;x.lineWidth=.6;x.stroke();break}
 case'wing':{const sp=Math.min(1,k*3)*p.s*16,E=PEL.hoa;for(const sd of[-1,1]){for(let j=0;j<3;j++){x.strokeStyle=[E.a,E.b,E.c][j];x.lineWidth=3-j;x.beginPath();x.moveTo(X,Y-6);x.quadraticCurveTo(X+sd*sp*.5,Y-sp*.7-j*3,X+sd*sp,Y-sp*.2+j*2);x.stroke()}}
  x.fillStyle=E.c;x.beginPath();x.ellipse(X,Y-8,2.6,4,0,0,7);x.fill();break}
 case'tree':{const gr=Math.min(1,k*3),E=PEL.moc;x.fillStyle='#5a3a1c';x.fillRect(X-3,Y-26*gr,6,26*gr);for(const[a,b,r]of[[0,-34,13],[-11,-27,9],[11,-27,9],[-6,-40,8],[7,-41,8]]){x.fillStyle=E.a;x.beginPath();x.arc(X+a*gr,Y+b*gr,r*gr,0,7);x.fill();x.fillStyle=E.b;x.beginPath();x.arc(X+a*gr-2,Y+b*gr-2,r*gr*.6,0,7);x.fill()}break}
 case'crescent':{x.save();x.translate(X,Y);x.rotate(p.r);x.strokeStyle=p.c;x.lineWidth=2.2;x.beginPath();x.arc(0,0,p.s,-1.2,1.2);x.stroke();x.strokeStyle=PEL.phong.c;x.lineWidth=1;x.beginPath();x.arc(-1,0,p.s*.8,-1,1);x.stroke();x.restore();break}
 }}x.globalAlpha=1}

// ---------- viên phép bay: hình riêng từng hệ ----------
{const f0=ngDrawP;ngDrawP=function(x,p){if(p.k!=='phep')return f0(x,p);const el=p.el,E=PEL[el],X=p.x*16,Y=p.y*16,ang=Math.atan2(p.vy,p.vx),t=G.t;
 const glow=(r,c)=>{const g=x.createRadialGradient(X,Y,0,X,Y,r);g.addColorStop(0,c+'aa');g.addColorStop(1,c+'00');x.fillStyle=g;x.beginPath();x.arc(X,Y,r,0,7);x.fill()};
 if(p.tr)p.tr.forEach(([a,b],i)=>{const k=1-i/p.tr.length;x.globalAlpha=.45*k;x.fillStyle=i%2?E.c:E.b;x.beginPath();x.arc(a*16,b*16,1+3.5*k,0,7);x.fill()});x.globalAlpha=1;
 x.save();
 if(el==='hoa'){glow(12,E.b);for(let i=0;i<4;i++){const ox=-Math.cos(ang)*i*2.4+Math.sin(t*30+i)*.8,oy=-Math.sin(ang)*i*2.4+Math.cos(t*27+i)*.8;x.fillStyle=[E.c,E.b,E.a,E.a][i];x.beginPath();x.arc(X+ox,Y+oy,4.6-i,0,7);x.fill()}x.fillStyle='#fff';x.beginPath();x.arc(X,Y,1.6,0,7);x.fill()}
 else if(el==='thuy'){glow(10,E.b);x.translate(X,Y);x.rotate(ang);x.fillStyle=E.a;x.beginPath();x.moveTo(6,0);x.quadraticCurveTo(0,-4.4,-5,0);x.quadraticCurveTo(0,4.4,6,0);x.fill();x.fillStyle=E.b;x.beginPath();x.ellipse(1,0,3.4,2.4,0,0,7);x.fill();x.fillStyle=E.c;x.fillRect(1,-1.6,2,1)}
 else if(el==='moc'){glow(9,E.b);x.translate(X,Y);x.rotate(t*18);x.fillStyle=E.a;x.beginPath();x.ellipse(0,0,2.6,5.4,0,0,7);x.fill();x.fillStyle=E.b;x.beginPath();x.ellipse(.6,-.4,1.5,4,0,0,7);x.fill();x.fillStyle=E.c;x.fillRect(-.3,-4.6,.6,9.2)}
 else if(el==='kim'){glow(9,E.c);x.translate(X,Y);x.rotate(ang);x.fillStyle=E.b;x.beginPath();x.moveTo(8,0);x.lineTo(-1,-2);x.lineTo(-3,0);x.lineTo(-1,2);x.closePath();x.fill();x.fillStyle='#fff';x.fillRect(-1,-.4,8,.8);x.fillStyle='#c89a3a';x.fillRect(-4,-2.6,1.2,5.2);x.fillRect(-6.4,-.6,2.6,1.2)}
 else if(el==='tho'){glow(8,E.b);x.translate(X,Y);x.rotate(t*10);x.fillStyle=E.a;x.beginPath();x.moveTo(-4,-2);x.lineTo(-1,-4.4);x.lineTo(3.6,-3);x.lineTo(4.4,1.6);x.lineTo(1,4.2);x.lineTo(-3.6,2.6);x.closePath();x.fill();x.fillStyle=E.b;x.beginPath();x.moveTo(-1,-4.4);x.lineTo(3.6,-3);x.lineTo(1.4,.4);x.lineTo(-2.4,-.6);x.closePath();x.fill();x.fillStyle=E.c;x.fillRect(0,-3,1.6,1)}
 else{glow(10,E.b);x.translate(X,Y);x.rotate(ang);for(let i=0;i<3;i++){x.globalAlpha=1-i*.28;x.strokeStyle=i?E.b:E.c;x.lineWidth=2.4-i*.6;x.beginPath();x.arc(-i*3,0,6-i,-1.25,1.25);x.stroke()}x.globalAlpha=1}
 x.restore()}}

// ---------- hạt bay theo viên phép ----------
function trailFx(p,dt){const el=p.el,E=PEL[el];if(Math.random()>dt*40)return;const b={x:p.x+pRnd(-.12,.12),y:p.y+pRnd(-.12,.12)};
 if(el==='hoa')pfx(Object.assign(b,{k:'sq',fire:1,s:2,vx:pRnd(-.6,.6),vy:pRnd(-2.6,-1),d:.45,shr:1}));
 else if(el==='thuy')pfx(Object.assign(b,{k:'sq',c:Math.random()<.5?E.c:E.b,s:1.5,vx:pRnd(-.5,.5),vy:pRnd(-.4,.4),g:6,d:.4}));
 else if(el==='moc')pfx(Object.assign(b,{k:'leaf',c:E.b,s:1.6,vx:pRnd(-.8,.8),vy:pRnd(-.4,.6),vr:pRnd(-8,8),r:pRnd(0,6),d:.6}));
 else if(el==='kim')pfx(Object.assign(b,{k:'streak',c:'#ffffff',vx:p.vx*.3,vy:p.vy*.3,L:5,d:.15}));
 else if(el==='tho')pfx(Object.assign(b,{k:'sq',c:Math.random()<.5?E.c:E.b,s:2,vx:pRnd(-.6,.6),vy:pRnd(-.2,.4),g:4,d:.5,shr:1}));
 else pfx(Object.assign(b,{k:'streak',c:E.c,vx:p.vx,vy:p.vy,L:7,w:.8,d:.18}))}

// ---------- nổ khi trúng / chạm tường ----------
function impactFx(el,x,y,big){const E=PEL[el],n=big?16:9;
 pfx({k:'aura',x,y,c:E.b,r0:.2,r1:big?.9:.6,d:.25});
 if(el==='hoa'){for(let i=0;i<n;i++)pfx({k:'sq',fire:1,x,y,s:pRnd(1.5,3),vx:pRnd(-3,3),vy:pRnd(-4.5,-.5),dr:2,d:pRnd(.4,.7),shr:1});pfx({k:'ring',x,y,c:E.b,c2:E.c,r0:.1,r1:big?1:.7,d:.3})}
 else if(el==='thuy'){for(let i=0;i<n;i++){const a=pRnd(0,6.28),v=pRnd(1.5,4);pfx({k:'sq',x,y,c:i%2?E.c:E.b,s:1.6,vx:Math.cos(a)*v,vy:Math.sin(a)*v-2,g:14,d:.5})}pfx({k:'ring',x,y:y+.3,c:E.b,r0:.1,r1:.8,d:.35});pfx({k:'ring',x,y:y+.3,c:E.c,r0:.05,r1:.5,d:.45})}
 else if(el==='moc'){for(let i=0;i<n;i++)pfx({k:'leaf',x,y,c:i%2?E.a:E.b,s:pRnd(1.4,2.2),vx:pRnd(-2.4,2.4),vy:pRnd(-2.8,.4),g:2.2,dr:2,vr:pRnd(-10,10),d:pRnd(.6,1)});pfx({k:'ring',x,y,c:E.b,r0:.1,r1:.7,d:.3,dash:1})}
 else if(el==='kim'){for(let i=0;i<n;i++){const a=i/n*6.28+pRnd(-.2,.2),v=pRnd(4,7);pfx({k:'streak',x,y,c:i%3?'#ffffff':E.b,vx:Math.cos(a)*v,vy:Math.sin(a)*v,L:6,w:1,dr:4,d:.25})}pfx({k:'aura',x,y,c:'#ffffff',r0:.1,r1:.5,d:.15})}
 else if(el==='tho'){for(let i=0;i<n;i++)pfx({k:'sq',x,y,c:[E.a,E.b,E.c][i%3],s:pRnd(1.6,3.2),vx:pRnd(-2.6,2.6),vy:pRnd(-4,-1),g:16,d:pRnd(.5,.8)});for(let i=0;i<5;i++)pfx({k:'aura',x:x+pRnd(-.4,.4),y:y+pRnd(-.1,.3),c:E.c,r0:.15,r1:.5,d:.6,vy:-.4})}
 else{for(let i=0;i<3;i++)pfx({k:'crescent',x,y,c:E.b,s:4+i*3,r:pRnd(0,6.28),vr:12,d:.35});for(let i=0;i<n;i++){const a=pRnd(0,6.28);pfx({k:'streak',x,y,c:E.c,vx:Math.cos(a)*5,vy:Math.sin(a)*5,L:5,w:.8,d:.2})}}}
{const f0=ngPop;ngPop=function(p,big){try{impactFx(p.el,p.x,p.y,big)}catch(e){}}}

// ---------- hiệu ứng khi niệm từng chiêu ----------
function castFx(el,tr){const E=PEL[el],X=S.px,Y=S.py-.4,[dx,dy]=DIRV[S.dir],[tx,ty]=frontTile(),cx=tx+.5,cy=ty+.5;
 pfx({k:'aura',x:X,y:Y,c:E.b,r0:.3,r1:.9,d:.3});
 if(tr===0){for(let i=0;i<6;i++){const a=pRnd(0,6.28);pfx({k:'sq',x:X+dx*.5,y:Y-.1+dy*.4,c:i%2?E.c:E.b,s:1.4,vx:Math.cos(a)*2,vy:Math.sin(a)*2,d:.25})}return}
 if(tr===1){
  if(el==='hoa'){pfx({k:'ring',x:X,y:S.py,c:E.b,c2:E.c,r0:.2,r1:1.1,d:.5});PEM.push({t:0,d:1.2,fn:()=>{const a=pRnd(0,6.28);pfx({k:'sq',fire:1,x:S.px+Math.cos(a)*.5,y:S.py-.2+Math.sin(a)*.25,s:2,vx:0,vy:pRnd(-2.6,-1.4),d:.6,shr:1})}})}
  else if(el==='thuy'){PEM.push({t:0,d:.9,fn:()=>{for(let i=0;i<2;i++)pfx({k:'streak',x:cx+dx*1.5+pRnd(-2.4,2.4),y:cy+dy*1.5+pRnd(-3.6,1.4),c:E.c,vx:-1,vy:9,L:5,w:1,d:.3})}});pfx({k:'ring',x:cx+dx*2,y:cy+dy*2,c:E.b,r0:.4,r1:2.4,d:.6,fl:.55})}
  else if(el==='moc'){for(let i=0;i<14;i++)pfx({k:'leaf',x:cx+pRnd(-1.3,1.3),y:cy+pRnd(-1,1),c:i%2?E.a:E.b,s:1.6,vx:pRnd(-.5,.5),vy:pRnd(-2,-.8),vr:pRnd(-6,6),d:pRnd(.7,1.1)});pfx({k:'aura',x:cx,y:cy,c:E.c,r0:.4,r1:1.6,d:.7})}
  else if(el==='kim'){for(let i=0;i<4;i++){const a=Math.atan2(cy-Y,cx-X)+pRnd(-.5,.5);pfx({k:'blade',x:X,y:Y,r:a,vx:Math.cos(a)*9,vy:Math.sin(a)*9,L:8,d:.18})}setTimeout(()=>impactFx('kim',cx,cy,1),160)}
  else if(el==='tho'){for(let i=0;i<9;i++){const a=pRnd(0,6.28),r=pRnd(0,1.4);pfx({k:'aura',x:cx+Math.cos(a)*r,y:cy+Math.sin(a)*r*.6,c:E.c,r0:.2,r1:.7,d:.8,vy:-.3})}impactFx('tho',cx,cy,0)}
  else{pfx({k:'swirl',x:S.px,y:S.py,c:E.b,c2:E.c,h:.8,rw:.9,d:.7});PEM.push({t:0,d:2,fn:()=>{if(Math.random()<.5)pfx({k:'streak',x:S.px+pRnd(-.4,.4),y:S.py-pRnd(0,.6),c:E.c,vx:-DIRV[S.dir][0]*4||pRnd(-2,2),vy:-DIRV[S.dir][1]*4,L:5,w:.8,d:.25})}})}
  return}
 const big=tr===3,R=big?4.2:2.6;
 if(el==='hoa'){pfx({k:'ring',x:X,y:S.py,c:E.a,c2:E.c,r0:.3,r1:R,d:.6,w:3,fl:.6});pfx({k:'aura',x:X,y:S.py,c:E.b,r0:.5,r1:R,d:.6});
  const n=big?14:8;for(let i=0;i<n;i++){const a=i/n*6.28;setTimeout(()=>pfx({k:'flame',x:X+Math.cos(a)*R*.75,y:S.py+Math.sin(a)*R*.45,h:pRnd(1.2,big?2.6:1.8),w:3,ph:i,d:.7}),i*25)}
  for(let i=0;i<(big?40:20);i++){const a=pRnd(0,6.28),r=pRnd(0,R);pfx({k:'sq',fire:1,x:X+Math.cos(a)*r,y:S.py+Math.sin(a)*r*.6,s:pRnd(1.5,3),vx:pRnd(-.6,.6),vy:pRnd(-4,-1.5),d:pRnd(.5,1),shr:1})}
  if(big)pfx({k:'wing',x:X,y:S.py-.6,s:3.4,d:1})}
 else if(el==='thuy'){if(tr===2){for(let j=0;j<3;j++)setTimeout(()=>pfx({k:'ring',x:X,y:S.py,c:j%2?E.c:E.b,c2:E.a,r0:.3,r1:R+.4,d:.6,w:3}),j*120);
   for(let i=0;i<26;i++){const a=pRnd(0,6.28),v=pRnd(3,6);pfx({k:'sq',x:X+Math.cos(a)*.6,y:S.py+Math.sin(a)*.4,c:i%2?E.c:E.b,s:2,vx:Math.cos(a)*v,vy:Math.sin(a)*v*.6-2,g:10,d:.7})}}
  else{PEM.push({t:0,d:2.2,fn:()=>{for(let i=0;i<4;i++)pfx({k:'streak',x:G.cam[0]/16+pRnd(-2,ctx.canvas.width/K/16+2),y:G.cam[1]/16+pRnd(-1,ctx.canvas.height/K/16-2),c:E.c,vx:-1.2,vy:12,L:6,w:1,d:.35,al:.8})}});
   pfx({k:'aura',x:X,y:S.py-.4,c:'#7affb0',r0:.4,r1:1.6,d:1.2});for(let i=0;i<12;i++)pfx({k:'sq',x:X+pRnd(-.6,.6),y:S.py+pRnd(-.2,.1),c:'#c8ffd8',s:1.6,vy:pRnd(-1.6,-.6),d:1})}}
 else if(el==='moc'){if(tr===2){const n=12;for(let i=0;i<n;i++){const a=i/n*6.28;setTimeout(()=>pfx({k:'spike',x:X+Math.cos(a)*R*.7,y:S.py+Math.sin(a)*R*.42,h:pRnd(.8,1.3),w:2.2,lean:pRnd(-1,1),c:E.a,c2:E.b,d:.8}),i*30)}
   pfx({k:'ring',x:X,y:S.py,c:E.b,r0:.3,r1:R,d:.6,dash:1,w:2});for(let i=0;i<16;i++)pfx({k:'leaf',x:X+pRnd(-R,R)*.7,y:S.py+pRnd(-1,1),c:i%2?E.a:E.b,s:1.8,vx:pRnd(-1,1),vy:pRnd(-2.4,-.6),g:1.5,vr:pRnd(-8,8),d:1})}
  else{pfx({k:'tree',x:X,y:S.py-.1,d:1.6,al:.75});PEM.push({t:0,d:1.6,fn:()=>pfx({k:'leaf',x:X+pRnd(-1,1),y:S.py-pRnd(1.6,2.8),c:Math.random()<.5?E.a:E.b,s:1.6,vx:pRnd(-.6,.6),vy:pRnd(.4,1.2),vr:pRnd(-5,5),d:1.2})});pfx({k:'aura',x:X,y:S.py-1,c:E.c,r0:.6,r1:2.2,d:1.4})}}
 else if(el==='kim'){if(tr===2){const n=8;for(let i=0;i<n;i++){const a0=i/n*6.28;PEM.push({t:0,d:.55,a0,fn(){const a=this.a0+this.t*9,r=.6+this.t*R*1.6;pfx({k:'blade',x:X+Math.cos(a)*r,y:Y+Math.sin(a)*r*.6,r:a+1.57,L:9,d:.06})}})}
   setTimeout(()=>{for(let i=0;i<8;i++){const a=i/8*6.28;impactFx('kim',X+Math.cos(a)*R*.8,Y+Math.sin(a)*R*.5,0)}},450)}
  else{PEM.push({t:0,d:1,fn:()=>{const tx2=X+pRnd(-R,R),ty2=S.py+pRnd(-R,R)*.6;pfx({k:'blade',x:tx2,y:ty2-3,r:1.57,vy:16,L:9,d:.19});setTimeout(()=>impactFx('kim',tx2,ty2,0),190)}});pfx({k:'aura',x:X,y:Y,c:'#ffffff',r0:.4,r1:R,d:.4})}}
 else if(el==='tho'){G.shake=Math.max(G.shake||0,big?.45:.2);for(let j=0;j<(big?2:1);j++)setTimeout(()=>pfx({k:'ring',x:X,y:S.py,c:E.a,c2:E.c,r0:.3,r1:R,d:.55,w:4,fl:.5}),j*200);
  const n=big?10:6;for(let i=0;i<n;i++){const a=i/n*6.28+pRnd(-.2,.2),pts=[];let px=0,py=0;for(let s=0;s<4;s++){px+=Math.cos(a+pRnd(-.5,.5))*R*.22;py+=Math.sin(a+pRnd(-.5,.5))*R*.13;pts.push([px,py])}pfx({k:'crack',x:X,y:S.py,pts,d:1.1})}
  for(let i=0;i<(big?30:16);i++){const a=pRnd(0,6.28),r=pRnd(.3,R);pfx({k:'sq',x:X+Math.cos(a)*r,y:S.py+Math.sin(a)*r*.6,c:[E.a,E.b,E.c][i%3],s:pRnd(2,3.5),vx:pRnd(-1,1),vy:pRnd(-5,-2),g:16,d:pRnd(.6,.9)})}
  if(big){for(let i=0;i<10;i++){const a=i/10*6.28;setTimeout(()=>pfx({k:'spike',x:X+Math.cos(a)*R*.6,y:S.py+Math.sin(a)*R*.36,h:pRnd(1,1.6),w:3,c:E.a,c2:E.b,d:.9}),120+i*20)}}}
 else{pfx({k:'swirl',x:X,y:S.py,c:E.b,c2:E.c,h:big?2.6:1.8,rw:big?2.2:1.5,d:big?1.2:.9});
  PEM.push({t:0,d:big?1.2:.9,fn:()=>{const a=G.t*10+pRnd(0,1),r=pRnd(.4,R);pfx({k:'streak',x:X+Math.cos(a)*r,y:S.py+Math.sin(a)*r*.5,c:PEL.phong.c,vx:-Math.sin(a)*6,vy:Math.cos(a)*3,L:6,w:.9,d:.25})}});
  for(let i=0;i<4;i++)pfx({k:'ring',x:X,y:S.py,c:E.b,r0:.2+i*.2,r1:R,d:.5+i*.1,dash:1,w:1.5})}}
{const f0=ngCast;ngCast=function(el,tr){const mp0=ngS().mp,r=f0.apply(this,arguments);try{if(ngS().mp<mp0)castFx(el,tr)}catch(e){}return r}}

// ---------- cập nhật, vẽ ----------
{const f=update;update=function(dt){f(dt);if(mode!=='play'||!S||G.pause)return;try{
 for(let i=PEM.length-1;i>=0;i--){const e=PEM[i];e.t+=dt;if(e.t>e.d){PEM.splice(i,1);continue}e.fn.call(e)}
 for(const p of NGP)if(p.k==='phep'&&p.m===S.map)trailFx(p,dt);
 for(let i=PFX.length-1;i>=0;i--){const p=PFX[i];p.t+=dt;if(p.t>=p.d){PFX.splice(i,1);continue}p.vy+=p.g*dt;if(p.dr){p.vx*=1-Math.min(1,p.dr*dt);p.vy*=1-Math.min(1,p.dr*dt)}p.x+=p.vx*dt;p.y+=p.vy*dt;p.r+=p.vr*dt}
 // cầm đũa / phép: đốm sáng lượn quanh tay
 const it=selItem();if(it&&(it.id==='dua_phep'||spOf(it.id))&&S.ng&&S.ng.el&&Math.random()<dt*5){const E=PEL[S.ng.el],[dx]=DIRV[S.dir];pfx({k:'sq',x:S.px+(dx||.3)*.45+pRnd(-.15,.15),y:S.py-.85+pRnd(-.1,.1),c:Math.random()<.5?E.c:E.b,s:1.2,vy:pRnd(-.8,-.3),d:.7,al:.9})}
}catch(e){}}}
{const f=render;render=function(){f();try{if(mode!=='play'||!S||!PFX.length)return;ctx.save();ctx.setTransform(K,0,0,K,-G.cam[0]*K,-G.cam[1]*K);pfxDraw(ctx);ctx.restore()}catch(e){ctx.restore()}}}
{const f=goMap;goMap=function(...a){PFX.length=0;PEM.length=0;return f.apply(this,a)}}
