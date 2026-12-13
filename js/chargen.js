'use strict';
// ================= XƯỞNG NHÂN VẬT =================
// Nhân vật được dựng từ dữ liệu, không vẽ lại từ đầu. Bốn lớp chồng lên nhau trên cùng một bộ khung:
//   1. Gốc (Base):       giới tính, dáng người, màu da, màu tóc, màu mắt (S.cg)
//   2. Chức nghiệp:      trang phục và vũ khí theo nghề, chức Bậc II (LOOK, JLOOK, WSHAPE)
//   3. Nguyên tố:        hào quang và viền áo theo nguyên tố đang có (mbElsOf)
//   4. Trang bị:         hình dạng, độ hiếm, cường hóa (eqVis, gear3)
// Đổi trang bị, lên cấp hay chuyển chức chỉ thay lớp 2–4; lớp gốc giữ nguyên nên nhân vật vẫn nhận ra được.
// Mọi thông số đều chọn từ bảng có sẵn, rồi được kiểm tra tương thích (cgCheck) trước khi vẽ.
const CG_SKIN=[null,'#fbe0c4','#f6cfa6','#e8b48a','#c98d5e','#9a6440','#6e4430'];
const CG_HAIR=[null,'#1c1820','#4a2c1a','#8a5a2a','#d0803e','#e9c46a','#eee8d8','#c8461f','#5a7ad8','#b07aff','#e86aa0','#4ac0a0'];
const CG_EYE=[null,'#3a2a22','#3f7fe0','#3fa65a','#8a5cff','#e0a02c','#d64040','#2ea8a0','#ff5aa0'];
const CG_BODY=[['Slim',.93],['Normal',1],['Broad',1.07]];
const cgS=()=>{const d={skin:0,hair:0,eye:0,body:1,aura:1};if(!S)return d;S.cg=Object.assign(d,S.cg||{});const q=S.cg;
 // tự sửa thông số ngoài bảng (bản lưu cũ hoặc bị sửa tay)
 if(!(q.skin in CG_SKIN))q.skin=0;if(!(q.hair in CG_HAIR))q.hair=0;if(!(q.eye in CG_EYE))q.eye=0;if(!CG_BODY[q.body])q.body=1;return q};

// ---- lớp 3: nguyên tố ----
const CG_ELC={hoa:'#ff7a2a',thuy:'#8fe0ff',moc:'#6ad060',tho:'#d0a060',kim:'#fff6c0',loi:'#6fd0ff',mk:'#c8a0ff',quang:'#fff0b0',sinh:'#9dff9a',am:'#9a60f0',thanhhoa:'#ffb040',phong:'#7af0c8',bang:'#bff0ff',huyet:'#ff2d4a',doc:'#5dff7a'};
function cgEls(){try{const J=typeof curJob==='function'?curJob():null;if(J&&J.core&&!S.fromCls&&typeof mbElsOf==='function')return mbElsOf(J).filter(e=>CG_ELC[e])}catch(e){}return[]}
const cgH=n=>{const s=Math.sin(n*127.1+311.7)*43758.5453;return s-Math.floor(s)};
// vẽ hào quang theo thời gian, không sinh hạt: dùng chung cho thế giới và khung xem trước
// side: -1 lớp sau lưng, 1 lớp trước mặt
function cgAura(c,x,y,els,t,s,side){if(!els.length)return;const W=[1,.6,.45];c.save();
 els.forEach((e,ei)=>{const k=W[ei]||.4,col=CG_ELC[e];c.globalCompositeOperation='lighter';
  if(side<0&&ei===0){c.save();c.translate(x,y);c.scale(1,.35);glow(c,0,0,46*s,col,.28*k);c.restore()}
  const rise=(n,sp,h,f)=>{for(let i=0;i<n;i++){const ph=(t*sp+i/n+ei*.13)%1,sd=cgH(i*7+ei*31),z=(i%2?1:-1);if(z!==side)continue;f(x+Math.sin(i*2.3+t*1.3)*(14+sd*12)*s,y-ph*h*s,ph,sd)}};
  const orbit=(n,sp,rx,ry,yy,f)=>{for(let i=0;i<n;i++){const a=t*sp+i/n*6.283;const z=Math.sin(a)>0?1:-1;if(z!==side)continue;f(x+Math.cos(a)*rx*s,y+yy*s+Math.sin(a)*ry*s,a)}};
  switch(e){
  case 'hoa':case 'thanhhoa':rise(Math.round(9*k),.7,95,(px,py,ph)=>{c.globalAlpha=(1-ph)*.9;glow(c,px,py,(5-3*ph)*s,ph<.4?'#ffe080':col,1)});
   if(e==='thanhhoa'&&side>0){c.globalAlpha=.55;c.strokeStyle='#ffe0a0';c.lineWidth=1.6*s;const cy=y-100*s+Math.sin(t*2)*2;c.beginPath();c.moveTo(x,cy-6*s);c.lineTo(x,cy+6*s);c.moveTo(x-4*s,cy-2*s);c.lineTo(x+4*s,cy-2*s);c.stroke()}break;
  case 'thuy':orbit(Math.round(12*k),1.6,30,10,-34,(px,py,a)=>{const yy=py+Math.sin(a*2+t*3)*6*s;c.globalAlpha=.75;c.fillStyle=col;c.beginPath();c.ellipse(px,yy,2.6*s,3.6*s,0,0,7);c.fill();glow(c,px,yy,6*s,col,.4)});break;
  case 'moc':case 'sinh':rise(Math.round(7*k),.35,100,(px,py,ph,sd)=>{c.globalAlpha=Math.sin(ph*3.14)*.85;c.save();c.translate(px,py);c.rotate(t*2+sd*6);c.fillStyle=col;c.beginPath();c.ellipse(0,0,4.2*s,1.8*s,0,0,7);c.fill();c.restore();
   if(e==='sinh'){c.strokeStyle='#e0ffd8';c.lineWidth=1.2*s;c.beginPath();c.moveTo(px-2.5*s,py);c.lineTo(px+2.5*s,py);c.moveTo(px,py-2.5*s);c.lineTo(px,py+2.5*s);c.stroke()}});break;
  case 'tho':c.globalCompositeOperation='source-over';orbit(Math.round(5*k)+1,.8,34,11,-8,(px,py,a)=>{const by=py-Math.abs(Math.sin(t*2+a))*6*s;c.globalAlpha=.9;c.fillStyle=col;c.strokeStyle=OL;c.lineWidth=1.2;c.beginPath();
    for(let j=0;j<6;j++){const b=j/6*6.283,r=(3.5+cgH(j+a*3)*1.8)*s;c.lineTo(px+Math.cos(b)*r,by+Math.sin(b)*r)}c.closePath();c.fill();c.stroke()});break;
  case 'kim':orbit(Math.round(5*k)+1,1.2,26,8,-62,(px,py,a)=>{c.globalAlpha=.85;c.save();c.translate(px,py);c.rotate(a+1.57);c.fillStyle=col;c.beginPath();c.moveTo(0,-7*s);c.lineTo(1.8*s,0);c.lineTo(0,7*s);c.lineTo(-1.8*s,0);c.closePath();c.fill();c.restore();
   if(Math.sin(t*9+a*4)>.9)glow(c,px,py,8*s,'#ffffff',.8)});break;
  case 'loi':if(side>0){const fr=Math.floor(t*14);for(let j=0;j<2;j++){if(cgH(fr*3+j+ei)<.45)continue;const a0=(j?.1:3.0)+cgH(fr+j*5)*1.2;c.globalAlpha=.9;c.strokeStyle=col;c.lineWidth=1.8*s;c.beginPath();
    for(let q=0;q<6;q++){const a=a0+q*.35,r=(34+cgH(fr*11+q+j)*12)*s;c.lineTo(x+Math.cos(a)*r,y-40*s+Math.sin(a)*r*1.2)}c.stroke();c.strokeStyle='#ffffff';c.lineWidth=.8*s;c.stroke()}}
   rise(Math.round(5*k),1.1,90,(px,py,ph)=>{c.globalAlpha=(1-ph);glow(c,px,py,3*s,col,1)});break;
  case 'phong':for(let i=0;i<Math.min(3,Math.round(2*k)+1);i++){const yy=y-(12+i*24)*s,a0=t*(3+i*.6)+i*2.1,rx=(32-i*4)*s,ry=7*s;c.globalAlpha=.55;c.strokeStyle=i%2?'#d8fff0':col;c.lineWidth=1.8*s;c.beginPath();
    if(side>0)c.ellipse(x,yy,rx,ry,0,a0%6.283,a0%6.283+1.6);else c.ellipse(x,yy,rx,ry,0,a0%6.283+3.1,a0%6.283+4.4);c.stroke()}
   rise(Math.round(4*k),.6,95,(px,py,ph,sd)=>{c.globalAlpha=Math.sin(ph*3.14)*.8;c.save();c.translate(px,py);c.rotate(t*4+sd*6);c.fillStyle=col;c.beginPath();c.ellipse(0,0,3.6*s,1.4*s,0,0,7);c.fill();c.restore()});break;
  case 'bang':for(let i=0;i<Math.round(8*k);i++){const ph=(t*.25+i/8+ei*.1)%1,sd=cgH(i*13+ei*7),z=i%2?1:-1;if(z!==side)continue;const px=x+(sd-.5)*70*s+Math.sin(t+i)*4*s,py=y-(1-ph)*110*s;
    c.globalAlpha=Math.sin(ph*3.14)*.9;c.strokeStyle=col;c.lineWidth=1.1*s;c.beginPath();for(let j=0;j<3;j++){const a=j/3*3.14+t;c.moveTo(px-Math.cos(a)*3*s,py-Math.sin(a)*3*s);c.lineTo(px+Math.cos(a)*3*s,py+Math.sin(a)*3*s)}c.stroke()}
   orbit(Math.round(3*k)+1,.9,30,9,-30,(px,py,a)=>{c.globalAlpha=.8;c.save();c.translate(px,py);c.rotate(a);c.fillStyle=col;c.beginPath();c.moveTo(0,-6*s);c.lineTo(2*s,0);c.lineTo(0,6*s);c.lineTo(-2*s,0);c.closePath();c.fill();c.restore();glow(c,px,py,6*s,'#ffffff',.3)});break;
  case 'huyet':rise(Math.round(8*k),.4,95,(px,py,ph,sd)=>{c.globalAlpha=Math.sin(ph*3.14)*.85;c.fillStyle=sd<.5?col:'#a01828';c.beginPath();c.moveTo(px,py-4*s);c.quadraticCurveTo(px+3*s,py,px,py+2.4*s);c.quadraticCurveTo(px-3*s,py,px,py-4*s);c.fill();glow(c,px,py,5*s,col,.35)});
   if(side<0){c.globalAlpha=.35*k;c.strokeStyle=col;c.lineWidth=1.6*s;c.beginPath();c.ellipse(x,y,32*s,8*s,0,t%6.283,t%6.283+3.6);c.stroke()}break;
  case 'doc':c.globalCompositeOperation='source-over';rise(Math.round(7*k),.32,80,(px,py,ph,sd)=>{c.globalAlpha=Math.sin(ph*3.14)*.4;c.fillStyle=sd<.5?'#3aa04a':'#5dff7a';c.beginPath();c.arc(px,py,(4+sd*4)*s*(1+ph*.6),0,7);c.fill()});
   rise(Math.round(4*k),.5,70,(px,py,ph)=>{c.globalCompositeOperation='lighter';c.globalAlpha=(1-ph)*.8;glow(c,px,py,3*s,col,1)});break;
  case 'quang':if(side>0){const hy=y-100*s+Math.sin(t*2)*2*s;c.globalAlpha=.7*k;c.strokeStyle=col;c.lineWidth=2*s;c.beginPath();c.ellipse(x+2*s,hy,13*s,4*s,0,0,7);c.stroke();glow(c,x+2*s,hy,16*s,col,.35)}
   rise(Math.round(7*k),.45,105,(px,py,ph)=>{c.globalAlpha=Math.sin(ph*3.14);glow(c,px,py,3.5*s,col,1)});break;
  case 'am':c.globalCompositeOperation='source-over';rise(Math.round(7*k),.3,85,(px,py,ph,sd)=>{c.globalAlpha=Math.sin(ph*3.14)*.45;c.fillStyle=ei?'#3a1a5a':'#24123a';c.beginPath();c.ellipse(px,py,(5+sd*4)*s*(1+ph),(3+sd*2)*s,0,0,7);c.fill()});
   if(side>0)rise(3,.5,80,(px,py,ph)=>{c.globalCompositeOperation='lighter';c.globalAlpha=(1-ph)*.8;glow(c,px,py,3*s,col,1)});break;
  case 'mk':if(side<0){c.save();c.translate(x,y);c.scale(1,.35);c.rotate(t*.8);c.globalAlpha=.55*k;c.strokeStyle=col;c.lineWidth=2*s;c.beginPath();c.arc(0,0,36*s,0,7);c.stroke();
    for(let j=0;j<6;j++){const a=j/6*6.283;c.beginPath();c.arc(Math.cos(a)*36*s,Math.sin(a)*36*s,3*s,0,7);c.stroke()}c.restore()}break}});
 c.restore()}

// ---- áp lớp gốc + viền nguyên tố khi vẽ chính nhân vật của người chơi ----
let CG_ON=0;
function cgWith(k,fn){const q=cgS(),Lk=LOOK[k];if(!Lk)return fn();const sv={skin:Lk.skin,hair:Lk.hair,beard:Lk.beard,eye:EYEC[k],fh:FEMHAIR[k],had:k in FEMHAIR};
 try{if(CG_SKIN[q.skin])Lk.skin=CG_SKIN[q.skin];if(CG_HAIR[q.hair]){Lk.hair=CG_HAIR[q.hair];FEMHAIR[k]=CG_HAIR[q.hair];if(Lk.beard)Lk.beard=shade(CG_HAIR[q.hair],-.12)}if(CG_EYE[q.eye])EYEC[k]=CG_EYE[q.eye];
  CG_ON=1;return fn()}finally{CG_ON=0;Lk.skin=sv.skin;Lk.hair=sv.hair;Lk.beard=sv.beard;EYEC[k]=sv.eye;if(sv.had)FEMHAIR[k]=sv.fh;else delete FEMHAIR[k]}}
const _dcCG=drawChar;
drawChar=function(c,k,o){if(!CG_ON||!S||k!==S.cls)return _dcCG(c,k,o);const bx=CG_BODY[cgS().body][1];if(bx===1)return _dcCG(c,k,o);
 c.save();c.translate(o.x,o.y);c.scale(bx,1);c.translate(-o.x,-o.y);try{return _dcCG(c,k,o)}finally{c.restore()}};
if(typeof jobLookHook==='function'){const _jlCG=jobLookHook;jobLookHook=function(L,K){_jlCG(L,K);if(CG_ON){const E=cgEls();if(E.length&&L.trim)L.trim=lerpC(L.trim,CG_ELC[E[0]],.45)}}}
const _dpCG=drawPlayer;
drawPlayer=function(c){if(!S||!P||P.hidden)return _dpCG(c);const q=cgS(),E=q.aura&&!P.dead?cgEls():[],s=(typeof CSC!=='undefined'?CSC:1);
 if(E.length)cgAura(c,P.x,P.y,E,G.t,s,-1);cgWith(S.cls,()=>_dpCG(c));if(E.length)cgAura(c,P.x,P.y,E,G.t,s,1)};
if(typeof drawPortrait==='function'){const _dprCG=drawPortrait;drawPortrait=function(c,look,size,t,sex,eq){if(S&&look===S.cls&&typeof mode!=='undefined'&&mode!=='title')return cgWith(look,()=>_dprCG(c,look,size,t,sex,eq));return _dprCG(c,look,size,t,sex,eq)}}

// ---- dữ liệu nhân vật (đầu vào của bộ dựng hình) ----
function cgSpec(){const q=cgS(),k=S.cls,Lk=LOOK[k]||{},eq=visEq(),I=sl=>itemInfo(k,eq[sl]||sl+'0'),w=I('w'),E=cgEls();
 const rar=Math.max(...['w','h','b','f','c'].map(sl=>I(sl).r||0)),J=typeof curJob==='function'?curJob():null;
 const fx=[];if(E.length&&q.aura)E.forEach(e=>fx.push('Hào quang '+EL_N[e].n));if(typeof eqSet==='function'&&eqSet())fx.push('Vòng bộ đồ');if(rar>=3)fx.push('Lấp lánh '+RAR[rar].n);if(w.r>=5)fx.push('Vũ khí cấp cao');
 return{character:{class:k,class_name:CLASSES[k].n,job:S.job||null,job_name:typeof clsN==='function'?clsN():CLASSES[k].n,base:J&&J.base||k,
  gender:S.sex==='f'?'Female':'Male',body_type:CG_BODY[q.body][0],skin:CG_SKIN[q.skin]||Lk.skin,hair:CG_HAIR[q.hair]||(S.sex==='f'&&FEMHAIR[k])||Lk.hair,eyes:CG_EYE[q.eye]||EYEC[k],
  outfit:{head:I('h').n,body:I('b').n,feet:I('f').n,back:I('c').n},weapon:{name:w.n,kind:(WSHAPE[k]||[])[w.shape||0]||null,rarity:RAR[w.r].n},
  elements:E,rarity:RAR[rar].n,effects:fx,pixel_style:{view:'side',outline:OL,shading:'cel',proportions:'chibi',scale:typeof CSC!=='undefined'?CSC:1}}}}

// ---- kiểm tra tương thích: nghề ↔ vũ khí, nguyên tố, trang phục, bảng màu ----
const CG_RULE={knight:/Kiếm|Đao/,archer:/Cung/,barb:/Rìu|Chùy/,rogue:/Đao|Thích/,mage:/Trượng/,cleric:/Thư|Kinh/,saint:/Kiếm|Đao/,necro:/Trượng|Hái/,dragoon:/Thương|Kích/};
function cgCheck(sp){const C=(sp||cgSpec()).character,R=[];const hex=v=>typeof v==='string'&&/^#[0-9a-f]{6}$/i.test(v);
 const wr=CG_RULE[C.class],wk=C.weapon.kind||C.weapon.name;R.push(['Vũ khí',!wr||wr.test(wk||'')]);
 const pool=(typeof EL_POOL!=='undefined'&&EL_POOL[C.base])||[];R.push(['Nguyên tố',C.elements.every(e=>pool.includes(e)||e==='mk')&&C.elements.length<=3&&(C.elements.length<2||!!MB_PAIR[mbPK(C.elements[0],C.elements[1])])]);
 R.push(['Trang phục',Object.values(C.outfit).every(n=>typeof n==='string'&&n.length>0)]);
 R.push(['Bảng màu',[C.skin,C.hair,C.eyes].every(hex)]);
 R.push(['Hiệu ứng',C.effects.length<=6]);return R}

// ---- động tác: cùng một khung xương cho mọi nghề ----
const CG_AN=[['Đứng',()=>({})],['Chạy',t=>({mv:1,walk:t*1.1})],['Đánh',t=>{const q=t*1.5;return{atk:{p:q%1,step:Math.floor(q)%3}}}],
 ['Kỹ năng',t=>({cast:{p:(t*1.1)%1,type:['raise','slam','thrust'][Math.floor(t*1.1)%3]}})],['Trúng đòn',t=>{const q=(t*1.4)%1;return{hurt:Math.max(0,1-q*2.2),flash:q<.08}}],['Ngã',t=>({dead:Math.min(1,((t*.6)%1.5))})]];
function cgDraw(c,ai,t,sc,aura){const W=c.canvas.width,H=c.canvas.height,x=W/2,y=H-14;c.setTransform(1,0,0,1,0,0);c.clearRect(0,0,W,H);
 c.save();c.fillStyle='rgba(0,0,0,.25)';c.beginPath();c.ellipse(x,y,26*sc,7*sc,0,0,7);c.fill();c.restore();
 const E=aura&&cgS().aura?cgEls():[];if(E.length)cgAura(c,x,y,E,t,sc,-1);
 const o={x,y,face:1,t,sc,fem:S.sex==='f',eq:visEq(),...CG_AN[ai][1](t)};cgWith(S.cls,()=>drawChar(c,S.cls,o));if(E.length)cgAura(c,x,y,E,t,sc,1)}
function cgSheet(){const N=8,cw=120,ch=150,lw=0,cv=document.createElement('canvas');cv.width=N*cw;cv.height=CG_AN.length*ch;const c=cv.getContext('2d'),t1=document.createElement('canvas');t1.width=cw;t1.height=ch;const c1=t1.getContext('2d');
 CG_AN.forEach((a,ai)=>{for(let f=0;f<N;f++){cgDraw(c1,ai,f/N*(ai===5?2.4:ai===4?.7:1),1,1);c.drawImage(t1,lw+f*cw,ai*ch)}});return cv}
function cgDownload(){const cv=cgSheet();try{cv.toBlob(b=>{if(!b)return;const a=document.createElement('a');a.href=URL.createObjectURL(b);a.download='nhan-vat-'+S.cls+'.png';document.body.appendChild(a);a.click();setTimeout(()=>{URL.revokeObjectURL(a.href);a.remove()},500)})}catch(e){}
 callout('Sprite sheet 6 × 8','#ffd166',P.x,P.y-140);sfx('ting')}

// ---- bảng Ngoại Hình ----
let cgAi=0,cgJs=0;
function cgPanel(){const q=cgS(),sp=cgSpec(),ck=cgCheck(sp);
 const sw=(key,L)=>L.map((v,i)=>`<button class="cgsw${q[key]===i?' on':''}" data-cgk="${key}:${i}" style="--c:${v||'transparent'}">${v?'':'↺'}</button>`).join('');
 const row=(ic,h)=>`<div class="cgrow"><b>${ic}</b><div>${h}</div></div>`;
 return`<div class="cgw"><div class="cgl"><canvas width="230" height="270" data-cg="big"></canvas>
  <div class="cgan">${CG_AN.map((a,i)=>`<button class="cga${i===cgAi?' on':''}" data-cga="${i}"><canvas width="72" height="88" data-cg="${i}"></canvas><small>${a[0]}</small></button>`).join('')}</div></div>
 <div class="cgr">${row('Da',sw('skin',CG_SKIN))}${row('Tóc',sw('hair',CG_HAIR))}${row('Mắt',sw('eye',CG_EYE))}
  ${row('Dáng',CG_BODY.map((b,i)=>`<button class="sbtn cgb${q.body===i?' on':''}" data-cgk="body:${i}">${['Gầy','Vừa','Vạm vỡ'][i]}</button>`).join(''))}
  ${row('✦',`<button class="sbtn cgb${q.aura?' on':''}" data-cgk="aura:${q.aura?0:1}">Hào quang ${sp.character.elements.map(e=>`<span class="elc" style="--ec:${EL_N[e].col}">${EL_N[e].n}</span>`).join('')||'—'}</button>`)}
  <div class="cgck">${ck.map(([n,ok])=>`<span class="${ok?'ok':'bad'}">${ok?'✓':'✗'} ${n}</span>`).join('')}</div>
  <div class="cgbt"><button class="sbtn" data-cgdl="1">⬇ Sprite sheet</button><button class="sbtn" data-cgjs="1">{ } Dữ liệu</button></div>
  ${cgJs?`<pre class="cgjs">${esc(JSON.stringify(sp,null,1))}</pre>`:''}</div></div>`}
if(typeof EXTRA_P!=='undefined'){EXTRA_P.cg=cgPanel;const _xtCG=extraTabs;extraTabs=function(){return[..._xtCG(),['cg','Ngoại Hình']]}}
if(typeof SG!=='undefined'&&SG[0]&&!SG[0].tabs.includes('cg'))SG[0].tabs.splice(1,0,'cg');
$('#sysc').addEventListener('click',e=>{const b=e.target.closest('[data-cgk],[data-cga],[data-cgdl],[data-cgjs]');if(!b)return;e.stopPropagation();
 if(b.dataset.cga){cgAi=+b.dataset.cga;sfx('ui');renderSys();return}
 if(b.dataset.cgdl){cgDownload();return}
 if(b.dataset.cgjs){cgJs=!cgJs;sfx('ui');renderSys();return}
 const [k,v]=b.dataset.cgk.split(':');const q=cgS();q[k]=+v;cgS();save();sfx('ting');renderSys()});
// khung xem trước chuyển động (chỉ chạy khi bảng đang mở)
(function cgLoop(){requestAnimationFrame(cgLoop);if(typeof mode!=='undefined'&&mode!=='sys')return;const box=document.getElementById('sysc');if(!box||!S||box.offsetParent===null)return;const L=box.querySelectorAll('canvas[data-cg]');if(!L.length)return;
 const t=performance.now()/1000;L.forEach(cv=>{const k=cv.dataset.cg,c=cv.getContext('2d');try{if(k==='big')cgDraw(c,cgAi,t,1.55,1);else cgDraw(c,+k,t,.62,0)}catch(e){}})})();
{const st=document.createElement('style');st.textContent=`.cgw{display:flex;gap:14px;align-items:flex-start;flex-wrap:wrap}.cgl{display:flex;flex-direction:column;gap:8px;align-items:center}
.cgl>canvas{background:radial-gradient(ellipse at 50% 85%,#ffffff14,#0000 70%),#0b1220;border:1px solid #ffffff18;border-radius:12px}
.cgan{display:grid;grid-template-columns:repeat(3,auto);gap:5px}
@media (max-height:420px){.cgl{flex-direction:row;align-items:flex-start}.cgan{grid-template-columns:repeat(2,auto)}}.cga{display:flex;flex-direction:column;align-items:center;padding:2px;border-radius:8px;background:#ffffff08;border:1px solid #ffffff14;color:#cfd8ee;cursor:pointer}
.cga.on{border-color:#ffd27a;background:#ffd27a18}.cga small{font:700 10px 'Be Vietnam Pro'}.cgr{flex:1;min-width:240px;display:flex;flex-direction:column;gap:8px}
.cgrow{display:flex;gap:8px;align-items:center}.cgrow>b{width:42px;color:#ffe08a;font:800 12px 'Be Vietnam Pro'}.cgrow>div{display:flex;flex-wrap:wrap;gap:4px}
.cgsw{width:24px;height:24px;border-radius:50%;background:var(--c);border:2px solid #ffffff30;cursor:pointer;color:#cfd8ee;font-size:12px;padding:0}.cgsw.on{border-color:#ffd27a;box-shadow:0 0 0 2px #ffd27a55}
.cgb.on{border-color:#ffd27a;color:#fff2c8}.cgck{display:flex;flex-wrap:wrap;gap:6px}.cgck span{font:700 11px 'Be Vietnam Pro';padding:2px 8px;border-radius:99px}.cgck .ok{background:#3fa65a22;color:#8fe8a8}.cgck .bad{background:#d6404022;color:#ff9a9a}
.cgbt{display:flex;gap:6px}.cgjs{margin:0;padding:8px;border-radius:8px;background:#0008;color:#bfe0ff;font:11px/1.35 monospace;white-space:pre-wrap;max-height:none}`;document.head.appendChild(st)}
