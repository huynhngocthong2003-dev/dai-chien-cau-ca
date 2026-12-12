'use strict';
// ================= RƯƠNG BÁU CỦA TRÙM =================
// Hạ trùm vùng không nhận đồ ngay: một rương báu rơi xuống chỗ trùm ngã. Đến gần bấm E để mở,
// rương bật nắp và hiện hình món đồ nhận được. Rương chưa mở được giữ lại (kể cả khi rời vùng hay tải lại game).
const bcList=()=>{if(!S.bch)S.bch=[];return S.bch};
function bcSync(){const L=bcList().filter(b=>b.r===REG.id).map(b=>({id:b.k,x:b.x,y:b.y,boss:1,hi:b.hi,r:+b.id[1]}));CHESTS=CHESTS.filter(c=>!c.boss).concat(L)}
function bcSpawn(x,y,id,hi,src){const b={k:'bc'+Date.now()+Math.floor(Math.random()*1e4),r:REG.id,x:Math.round(clamp(x,200,(GATE_X||9000)-160)),y:Math.round(clamp(y,250,760)),id,hi:hi?1:0,src};
 bcList().push(b);bcSync();save();fx('pillar',b.x,b.y,{col:hi?'rgba(255,220,120,1)':'rgba(180,220,255,1)',d:1.2,r:50});burst(b.x,b.y-20,30);sfx('ting');G.shake=Math.max(G.shake,6);
 callout(hi?'★ Rương báu rực sáng xuất hiện!':'Rương báu xuất hiện!',hi?'#ffd166':'#bfe8ff',b.x,b.y-140,1)}
const _setRegionBC=setRegion;setRegion=function(i){const r=_setRegionBC(i);try{if(S)bcSync()}catch(e){}return r};
const _chestReadyBC=chestReady;chestReady=function(ch){return ch.boss?true:_chestReadyBC(ch)};
const _openChestBC=openChest;openChest=function(ch){if(!ch.boss)return _openChestBC(ch);
 const L=bcList(),i=L.findIndex(b=>b.k===ch.id);CHESTS=CHESTS.filter(c=>c!==ch);if(i<0)return;const b=L.splice(i,1)[0];save();
 sfx('coin');burst(ch.x,ch.y-20,40);G.shake=Math.max(G.shake,8);bcShow(b)};
// lấp lánh quanh rương trùm
const _updBC=update;update=function(dt){_updBC(dt);if(mode!=='play')return;if(S&&S.bch&&S.bch.length){let n=0;for(const b of S.bch)if(b.r===REG.id)n++;let m=0;for(const c of CHESTS)if(c.boss)m++;if(n!==m)bcSync()}for(const ch of CHESTS)if(ch.boss&&Math.abs(ch.x-P.x)<1100&&Math.random()<(ch.hi?.5:.25))
 part({x:ch.x+rand(-26,26),y:ch.y,z:-rand(0,40),vz:-rand(40,90),d:1,s:rand(2,3.5),col:ch.hi?'#ffd166':'#bfe8ff',add:1})};
// màn mở rương
function bcShow(b){const it=itemInfo(S.cls,b.id),R=RAR[it.r],own=S.bag.includes(b.id);let el=$('#bcov');if(!el){el=document.createElement('div');el.id='bcov';document.body.appendChild(el)}
 el.innerHTML=`<div class="bcbox" style="--rc:${R.c}"><div class="bcrays"></div><div class="bcchest"><i class="lid"></i><i class="body"></i></div>
 <div class="bcitem"><img src="${itemIcon(b.id)}" alt=""></div><div class="bcr">${it.r>=4?'★ ':''}${esc(R.n)}</div><div class="bcn">${esc(it.n)}</div>
 <div class="bcs">${esc(statText(it.st))}</div>${own?'<div class="bcd">Bạn đã có món này: đổi thành vàng.</div>':''}<div class="bcsrc">${esc(b.src||'')}</div><button class="bcok">Nhận</button></div>`;
 el.hidden=false;el.className='';void el.offsetWidth;el.className='go';sfx('ult');
 const done=()=>{if(el.dataset.g)return;el.dataset.g=1;el.hidden=true;grantItem(b.id,b.src)};el.dataset.g='';
 el.querySelector('.bcok').onclick=done;setTimeout(()=>{if(!el.hidden&&el.querySelector('.bcok'))el.querySelector('.bcok').focus()},900)}
{const st=document.createElement('style');st.textContent=`
#bcov{position:fixed;inset:0;z-index:60;display:flex;align-items:center;justify-content:center;background:rgba(6,8,20,.72)}
#bcov[hidden]{display:none}
#bcov .bcbox{position:relative;width:340px;padding:26px 22px 20px;text-align:center;border-radius:18px;background:linear-gradient(#1c2240,#10142a);border:2px solid var(--rc);box-shadow:0 0 40px color-mix(in srgb,var(--rc) 55%,transparent);color:#eef;font-family:inherit;overflow:hidden}
#bcov .bcrays{position:absolute;left:50%;top:120px;width:520px;height:520px;margin:-260px 0 0 -260px;background:repeating-conic-gradient(color-mix(in srgb,var(--rc) 35%,transparent) 0 10deg,transparent 10deg 20deg);border-radius:50%;opacity:0;pointer-events:none}
#bcov .bcchest{position:relative;width:120px;height:90px;margin:20px auto 0}
#bcov .bcchest .body{position:absolute;left:0;right:0;bottom:0;height:56px;border-radius:6px;background:linear-gradient(#a8662a,#6a3a14);border:3px solid #2a1606;box-shadow:inset 0 0 0 6px rgba(255,210,90,.45)}
#bcov .bcchest .lid{position:absolute;left:-4px;right:-4px;top:0;height:40px;border-radius:30px 30px 6px 6px;background:linear-gradient(#c8803a,#8a4e1e);border:3px solid #2a1606;transform-origin:50% 100%;z-index:2}
#bcov .bcitem{position:relative;height:0;opacity:0;transform:scale(.3)}
#bcov .bcitem img{width:112px;height:112px;image-rendering:auto;filter:drop-shadow(0 0 14px var(--rc))}
#bcov .bcr{font-weight:800;color:var(--rc);letter-spacing:.06em;margin-top:6px;opacity:0}
#bcov .bcn{font-size:20px;font-weight:800;margin:4px 0;opacity:0}
#bcov .bcs,#bcov .bcd,#bcov .bcsrc{font-size:13px;opacity:0;color:#c8d0f0}
#bcov .bcd{color:#ffd166}
#bcov .bcok{margin-top:14px;padding:9px 34px;border-radius:10px;border:0;font-weight:800;font-size:15px;background:var(--rc);color:#10142a;cursor:pointer;opacity:0}
#bcov.go .bcchest{animation:bcShake .9s ease-in-out}
#bcov.go .bcchest .lid{animation:bcLid .5s .9s forwards}
#bcov.go .bcchest{animation:bcShake .9s ease-in-out,bcHide .4s 1.3s forwards}
#bcov.go .bcitem{animation:bcPop .6s 1.25s forwards}
#bcov.go .bcrays{animation:bcRay .6s 1.2s forwards,bcSpin 9s 1.2s linear infinite}
#bcov.go .bcr,#bcov.go .bcn,#bcov.go .bcs,#bcov.go .bcd,#bcov.go .bcsrc,#bcov.go .bcok{animation:bcIn .4s 1.6s forwards}
@keyframes bcShake{0%,100%{transform:none}20%{transform:rotate(-6deg)}40%{transform:rotate(6deg)}60%{transform:rotate(-4deg)}80%{transform:rotate(4deg)}}
@keyframes bcLid{to{transform:translateY(-18px) rotate(-28deg);opacity:0}}
@keyframes bcHide{to{height:0;margin:0;opacity:0}}
@keyframes bcPop{0%{height:0;opacity:0;transform:scale(.3)}70%{height:120px;opacity:1;transform:scale(1.15)}100%{height:120px;opacity:1;transform:scale(1)}}
@keyframes bcRay{to{opacity:1}}
@keyframes bcSpin{to{transform:rotate(360deg)}}
@keyframes bcIn{to{opacity:1}}`;document.head.appendChild(st)}

// ---- hình rương trùm ----
const _drawChestBC=drawChest;drawChest=function(c,x,y,t,open,seal){for(const ch of CHESTS)if(ch.boss&&ch.x===x&&ch.y===y)return bcDraw(c,x,y,t,ch);return _drawChestBC(c,x,y,t,open,seal)};
function bcDraw(c,x,y,t,ch){const col=(RAR[ch.r]||RAR[3]).c,hi=ch.hi,bob=Math.sin(t*2.2)*2.5,pulse=.5+.5*Math.sin(t*3.2);
 c.save();c.translate(x,y);c.lineJoin='round';c.lineCap='round';
 // bóng + vòng phù văn dưới đất
 c.fillStyle='rgba(0,0,0,.35)';c.beginPath();c.ellipse(0,4,62,15,0,0,7);c.fill();
 c.save();c.scale(1,.3);c.rotate(t*.6);c.strokeStyle=col;c.globalAlpha=.55+.3*pulse;c.lineWidth=3;c.beginPath();c.arc(0,0,74,0,7);c.stroke();
 c.lineWidth=2;c.setLineDash([10,8]);c.beginPath();c.arc(0,0,60,0,7);c.stroke();c.setLineDash([]);
 for(let i=0;i<8;i++){const a=i/8*6.283;c.save();c.rotate(a);c.translate(67,0);c.rotate(-t*1.2);c.beginPath();c.moveTo(-5,0);c.lineTo(0,-6);c.lineTo(5,0);c.lineTo(0,6);c.closePath();c.fillStyle=col;c.fill();c.restore()}c.restore();
 // cột sáng
 c.save();c.globalCompositeOperation='lighter';const g=c.createLinearGradient(0,-260,0,0);g.addColorStop(0,'rgba(255,255,255,0)');g.addColorStop(1,col);c.globalAlpha=(hi?.32:.18)*(.7+.3*pulse);c.fillStyle=g;
 c.beginPath();c.moveTo(-30,-10);c.lineTo(-14,-260);c.lineTo(14,-260);c.lineTo(30,-10);c.closePath();c.fill();glow(c,0,-34,hi?90:66,col,.35+.15*pulse);c.restore();
 c.translate(0,bob*.3);const W=46,H=30,OLc='#1a0e06';c.lineWidth=3;c.strokeStyle=OLc;
 // thân rương
 let gr=c.createLinearGradient(0,-H*2,0,0);gr.addColorStop(0,'#5a2e18');gr.addColorStop(1,'#2e140a');c.fillStyle=gr;
 c.beginPath();c.moveTo(-W,-H*1.25);c.lineTo(W,-H*1.25);c.lineTo(W-3,0);c.lineTo(-W+3,0);c.closePath();c.fill();c.stroke();
 c.strokeStyle='rgba(0,0,0,.35)';c.lineWidth=1.5;for(let i=-1;i<=1;i++){c.beginPath();c.moveTo(-W+4,-H*1.25+12+i*0+(i+1)*10);c.lineTo(W-4,-H*1.25+12+(i+1)*10);c.stroke()}
 // nắp vòm
 c.strokeStyle=OLc;c.lineWidth=3;gr=c.createLinearGradient(0,-H*2.6,0,-H*1.25);gr.addColorStop(0,'#7a3e20');gr.addColorStop(1,'#4a2210');c.fillStyle=gr;
 c.beginPath();c.moveTo(-W-4,-H*1.25);c.lineTo(-W-4,-H*1.9);c.quadraticCurveTo(0,-H*2.95,W+4,-H*1.9);c.lineTo(W+4,-H*1.25);c.closePath();c.fill();c.stroke();
 // viền vàng
 const gold=c.createLinearGradient(0,-H*3,0,0);gold.addColorStop(0,'#fff2a8');gold.addColorStop(.5,'#ffc23a');gold.addColorStop(1,'#a8661a');c.fillStyle=gold;
 const band=(x0)=>{c.beginPath();c.moveTo(x0-6,0);c.lineTo(x0-6,-H*1.25);c.lineTo(x0-7,-H*1.95);c.quadraticCurveTo(x0,-H*2.05-(Math.abs(x0)<20?14:4),x0+7,-H*1.95);c.lineTo(x0+6,-H*1.25);c.lineTo(x0+6,0);c.closePath();c.fill();c.stroke()};
 band(-W+8);band(W-8);
 c.beginPath();c.rect(-W-5,-H*1.25-5,W*2+10,9);c.fill();c.stroke();
 c.beginPath();c.rect(-W+1,-6,W*2-2,7);c.fill();c.stroke();
 // góc bọc kim loại
 for(const sx of [-1,1]){c.beginPath();c.moveTo(sx*(W-3),0);c.lineTo(sx*(W-3),-14);c.lineTo(sx*(W-17),0);c.closePath();c.fill();c.stroke()}
 // đinh tán
 c.fillStyle='#fff6c8';for(const sx of [-1,1])for(const yy of [-10,-24]){c.beginPath();c.arc(sx*(W-8),yy,2.2,0,7);c.fill()}
 // khoá ngọc
 c.fillStyle=gold;c.beginPath();c.moveTo(-13,-H*1.25-8);c.lineTo(13,-H*1.25-8);c.lineTo(15,-H*1.25+14);c.quadraticCurveTo(0,-H*1.25+26,-15,-H*1.25+14);c.closePath();c.fill();c.stroke();
 c.save();c.globalCompositeOperation='lighter';glow(c,0,-H*1.25+5,26+pulse*8,col,.75);c.restore();
 c.fillStyle=col;c.beginPath();c.moveTo(0,-H*1.25-4);c.lineTo(8,-H*1.25+5);c.lineTo(0,-H*1.25+15);c.lineTo(-8,-H*1.25+5);c.closePath();c.fill();c.lineWidth=2;c.stroke();
 c.fillStyle='rgba(255,255,255,.8)';c.beginPath();c.moveTo(-2,-H*1.25);c.lineTo(3,-H*1.25+3);c.lineTo(-3,-H*1.25+6);c.closePath();c.fill();
 // phù hiệu trên nắp
 c.fillStyle=gold;c.lineWidth=2.5;c.beginPath();c.moveTo(-14,-H*2.25);c.lineTo(-9,-H*2.75);c.lineTo(-4,-H*2.45);c.lineTo(0,-H*2.95);c.lineTo(4,-H*2.45);c.lineTo(9,-H*2.75);c.lineTo(14,-H*2.25);c.closePath();c.fill();c.stroke();
 c.fillStyle=col;c.beginPath();c.arc(0,-H*2.62,3,0,7);c.fill();
 // ánh sáng rỉ qua khe nắp
 c.save();c.globalCompositeOperation='lighter';c.strokeStyle=col;c.globalAlpha=.55+.4*pulse;c.lineWidth=2.5;c.beginPath();c.moveTo(-W+14,-H*1.25-1);c.lineTo(-18,-H*1.25-1);c.moveTo(18,-H*1.25-1);c.lineTo(W-14,-H*1.25-1);c.stroke();c.restore();
 // lấp lánh xoay quanh
 c.save();c.globalCompositeOperation='lighter';for(let i=0;i<(hi?6:4);i++){const a=t*1.6+i/(hi?6:4)*6.283,rx=Math.cos(a)*60,ry=-40+Math.sin(a)*16-Math.sin(t*3+i)*8,s=3+2*Math.sin(t*5+i);
  c.fillStyle=i%2?'#ffffff':col;c.globalAlpha=.85;c.beginPath();c.moveTo(rx,ry-s*1.8);c.lineTo(rx+s*.5,ry);c.lineTo(rx,ry+s*1.8);c.lineTo(rx-s*.5,ry);c.closePath();c.fill();c.beginPath();c.moveTo(rx-s*1.8,ry);c.lineTo(rx,ry+s*.5);c.lineTo(rx+s*1.8,ry);c.lineTo(rx,ry-s*.5);c.closePath();c.fill()}c.restore();
 // nhãn
 if(hi){c.font='bold 14px sans-serif';c.textAlign='center';c.fillStyle=col;c.strokeStyle='rgba(0,0,0,.7)';c.lineWidth=4;const ty=-H*3.4+Math.sin(t*2)*3;c.strokeText('★ ĐỒ XỊN ★',0,ty);c.fillText('★ ĐỒ XỊN ★',0,ty)}
 c.restore()}
