'use strict';
// ================= SẢNH KIỂU MOBA: đội hình 3 nhân vật trên bệ, một khung cố định =================
const lob=document.createElement('div');lob.id='lobby';$('#title').appendChild(lob);
let lbDel=-1,lbRaf=0,lbLast=0;
const lbStage=s=>typeof stageOf==='function'?stageOf(s):1;
function lbRender(){const saves=[...Array(SLOTS_N)].map((_,i)=>slotData(i));
 if(!saves[SLOT]){const f=saves.findIndex(Boolean);if(f>=0)useSlot(f)}
 const cur=saves[SLOT];
 lob.innerHTML=`<div class="lb-top"><div class="lb-brand"><b>Cổng Hừng Đông</b><small>Thức tỉnh · Săn quái · Vượt cổng</small></div>
 <div class="lb-tools"><button data-l="bg" title="Đổi nền"><i>🖼</i><span>Nền</span></button><button data-l="bk" title="Sao lưu"><i>💾</i><span>Sao lưu</span></button><button data-l="set" title="Cài đặt"><i>⚙</i><span>Cài đặt</span></button><button data-l="keys" title="Điều khiển"><i>🎮</i><span>Điều khiển</span></button></div></div>
 <div class="lb-team"><div class="lb-tag">ĐỘI HÌNH · ${saves.filter(Boolean).length}/${SLOTS_N}</div>${saves.map((s,i)=>{const sel=i===SLOT&&s;
  if(!s)return`<div class="lb-mem empty" data-n="${i}"><div class="lb-plus">+</div><div class="lb-plate"><b>Ô ${i+1}</b><small>Tạo nhân vật mới</small></div></div>`;
  const J=s.job&&typeof JOBS!=='undefined'?JOBS[s.job]:null,C=CLASSES[s.cls];
  return`<div class="lb-mem ${sel?'sel':''}" data-p="${i}" style="--cc:${C.col}"><canvas width="260" height="330" data-lc="${i}"></canvas>
  <div class="lb-plate"><span class="lb-cls">${esc(J?J.n:C.n)}</span><b>${esc(s.name)}</b><small>Cấp ${s.lv} · Giai đoạn ${lbStage(s)}</small></div></div>`}).join('')}</div>
 <div class="lb-bot"><div class="lb-info">${cur?`Ô ${SLOT+1} · <b>${esc(cur.name)}</b>`:'Chưa có nhân vật'}</div>
  ${cur?`<button class="gbtn lb-go" data-l="go">VÀO TRẬN</button>`:`<button class="gbtn lb-go" data-l="new">TẠO NHÂN VẬT</button>`}
  <div class="lb-info r">${cur?`<button class="lb-del" data-l="del">${lbDel===SLOT?'Bấm lần nữa để xóa':'Xóa nhân vật'}</button>`:''}</div></div>`;
 lbDraw(performance.now(),1)}
function lbDraw(now,force){if(!force&&now-lbLast<33)return;lbLast=now;const t=now/1000;
 for(const cv of lob.querySelectorAll('canvas[data-lc]')){const i=+cv.dataset.lc,s=cv._s||(cv._s=slotData(i));if(!s)continue;const c=cv.getContext('2d'),sel=i===SLOT;
  c.setTransform(1,0,0,1,0,0);c.clearRect(0,0,260,330);const col=CLASSES[s.cls].col;
  // bệ đứng
  c.save();c.translate(130,300);c.scale(1,.32);c.globalCompositeOperation='lighter';glow(c,0,0,sel?120:95,col,sel?.55:.3);c.restore();
  c.save();c.translate(130,300);c.scale(1,.3);c.strokeStyle=col;c.globalAlpha=sel?.95:.5;c.lineWidth=4;c.beginPath();c.arc(0,0,86,0,7);c.stroke();c.lineWidth=2;c.setLineDash([10,8]);c.rotate(t*.6);c.beginPath();c.arc(0,0,70,0,7);c.stroke();c.restore();
  if(sel){c.save();c.globalCompositeOperation='lighter';for(let k=0;k<5;k++){const a=(t*.5+k/5)%1;c.globalAlpha=(1-a)*.7;c.fillStyle=col;c.fillRect(130+Math.sin(k*2.1+t)*60,292-a*200,2.5,8)}c.restore()}
  c.save();try{drawChar(c,s.cls,{x:130,y:300,face:1,t:t+i*1.3,walk:0,mv:0,fem:s.sex==="f",eq:s.eq,sc:2.45})}catch(e){}c.restore()}}
function lbTick(now){lbRaf=0;if($('#title').hidden||document.hidden||mode!=='title')return;lbDraw(now);lbRaf=requestAnimationFrame(lbTick)}
function lbStart(){if(!lbRaf)lbRaf=requestAnimationFrame(lbTick)}
function lbPlay(i){useSlot(i);const s=loadSave();if(!s)return;audioOn();S=s;checkDaily();$('#title').hidden=true;beginPlay(false)}
lob.addEventListener('click',e=>{const el=e.target.closest('[data-l],[data-p],[data-n]');if(!el)return;sfx('ui');
 if(el.dataset.p!=null){const i=+el.dataset.p;if(i===SLOT){lbPlay(i);return}useSlot(i);lbDel=-1;lbRender();try{showTitle()}catch(e){}return}
 if(el.dataset.n!=null){useSlot(+el.dataset.n);audioOn();openCreate();return}
 const a=el.dataset.l;if(a==='go')lbPlay(SLOT);else if(a==='new'){audioOn();openCreate()}
 else if(a==='bg'){lbBgIdx=(lbBgIdx+1)%LB_BG.length;SET.lbg=LB_BG[lbBgIdx][0];saveSet();lbBg(1)}
 else if(a==='set')openSet();else if(a==='keys')$('#keys').hidden=false;else if(a==='bk')openBk();
 else if(a==='del'){if(lbDel===SLOT){wipeSave();lbDel=-1;lbRender()}else{lbDel=SLOT;lbRender()}}});
// ----- nền sảnh: đổi vòng qua các phong cảnh -----
const LB_BG=[['bg_lobby','Quảng Trường Hừng Đông'],['bg_title','Cổng Hừng Đông'],['bg_city','Thành Thiên Môn'],['bg_snowtown','Trấn Tuyết Ẩn'],['bg_starfield','Thảo Nguyên Sao Rơi'],['bg_sanctum','Thánh Đường Bình Minh'],['bg_coralcity','Hải Thành San Hô'],['bg_mushwood','Rừng Nấm Phát Quang'],['bg_cloudcity','Thành Mây Thiên Khải'],['bg_oasis','Ốc Đảo Kim Giờ'],['bg_voidedge','Bờ Vực Hư Không']];
let lbBgIdx=Math.max(0,LB_BG.findIndex(b=>b[0]===(SET.lbg||'bg_lobby')));
function lbBg(show){const k=LB_BG[lbBgIdx][0],im=new Image();im.onload=()=>{const T=$('#title');T.style.setProperty('--tbg',`url(${im.src})`);T.style.backgroundPosition=k==='bg_lobby'?'center 82%':'center'};im.onerror=()=>{if(lbBgIdx){lbBgIdx=0;lbBg(show)}};im.src='assets/'+k+'.jpg';
 if(show){let t=lob.querySelector('.lb-toast');if(!t){t=document.createElement('div');t.className='lb-toast';lob.appendChild(t)}t.textContent='Nền: '+LB_BG[lbBgIdx][1]+' ('+(lbBgIdx+1)+'/'+LB_BG.length+')';t.classList.remove('on');void t.offsetWidth;t.classList.add('on')}}
const _showTitleL=showTitle;
showTitle=function(){_showTitleL();lbDel=-1;lbRender();lbBg();lbStart()};
document.addEventListener('visibilitychange',()=>{if(!document.hidden&&mode==='title')lbStart()});
// cập nhật đội hình sau khi nhập mã sao lưu
const _closeBkL=()=>{if(mode==='title')lbRender()};
new MutationObserver(()=>{if(bkw.hidden)_closeBkL()}).observe(bkw,{attributes:true,attributeFilter:['hidden']});
{const st=document.createElement('style');st.textContent=`
#title .logo,#title .menu{display:none!important}#title.loading #lobby{visibility:hidden}
#lobby{position:absolute;inset:0;z-index:3;display:grid;grid-template-rows:auto minmax(0,1fr) auto;padding:1.8cqh 2.4cqw 2.2cqh;gap:1cqh;background:linear-gradient(#0a061299,#0000 22%,#0000 62%,#0a0612ee)}
.lb-top{display:flex;align-items:center;justify-content:space-between;gap:10px}
.lb-brand b{display:block;font:800 clamp(20px,3.6cqw,44px)/1 'Baloo 2',sans-serif;background:linear-gradient(#fffbe6,#ffd166 50%,#ff8a3d);-webkit-background-clip:text;background-clip:text;-webkit-text-fill-color:transparent;filter:drop-shadow(0 2px 0 #2a1020) drop-shadow(0 0 10px #ff8a3d66)}
.lb-brand small{font:700 clamp(8px,1cqw,12px) 'Be Vietnam Pro';letter-spacing:.3em;color:#e6dcf2;text-transform:uppercase}
.lb-tools{display:flex;gap:8px}.lb-tools button{display:flex;align-items:center;gap:6px;height:38px;padding:0 12px;border-radius:12px;border:1px solid #ffd16655;background:#0a0612b8;color:#fff;font:700 13px 'Be Vietnam Pro';cursor:pointer;backdrop-filter:blur(3px)}
.lb-tools button i{font-style:normal;font-size:16px}.lb-tools button:hover{border-color:#ffd166}
@container (max-width:720px){.lb-tools span{display:none}.lb-tools button{width:40px;justify-content:center;padding:0}}
.lb-team{position:relative;display:grid;grid-template-columns:repeat(3,1fr);gap:2cqw;align-items:end;min-height:0;padding:0 4cqw}
.lb-tag{position:absolute;left:50%;top:0;transform:translateX(-50%);font:800 clamp(10px,1.2cqw,14px) 'Be Vietnam Pro';letter-spacing:.3em;color:#ffd27a;text-shadow:0 1px 4px #000}
.lb-mem{position:relative;height:100%;min-height:0;display:flex;flex-direction:column;align-items:center;justify-content:flex-end;cursor:pointer;transition:transform .25s,filter .25s;filter:brightness(.8) saturate(.85)}
.lb-mem:hover{filter:none}.lb-mem.sel{filter:none;transform:translateY(-1cqh) scale(1.06);z-index:2}
.lb-mem canvas{flex:1 1 auto;min-height:0;max-height:100%;width:auto;max-width:100%;aspect-ratio:260/330;object-fit:contain}
.lb-plate{flex:none;display:flex;flex-direction:column;align-items:center;gap:1px;padding:4px 14px 5px;border-radius:12px;background:#0a0612cc;box-shadow:0 0 0 1px #ffffff22;min-width:min(150px,26cqw);margin-top:-6px}
.lb-mem.sel .lb-plate{box-shadow:0 0 0 2px var(--cc),0 0 16px var(--cc)}
.lb-plate b{font:800 15px 'Baloo 2';color:#fff;white-space:nowrap;max-width:24cqw;overflow:hidden;text-overflow:ellipsis}.lb-plate small{font:600 11px 'Be Vietnam Pro';color:#c9d6e6;white-space:nowrap}
.lb-cls{font:800 10px 'Be Vietnam Pro';letter-spacing:.12em;text-transform:uppercase;color:var(--cc)}
.lb-mem.empty{filter:none;opacity:.85}.lb-plus{flex:1 1 auto;min-height:0;aspect-ratio:1;max-height:min(100%,24cqh);display:grid;place-items:center;margin-bottom:12px;border-radius:50%;border:2px dashed #ffd16699;color:#ffd166;font:800 clamp(28px,5cqw,56px)/1 'Baloo 2';background:#0a061288}
.lb-mem.empty:hover .lb-plus{background:#ffd16622}
.lb-bot{display:grid;grid-template-columns:1fr auto 1fr;align-items:center;gap:12px}
.lb-info{font:600 13px 'Be Vietnam Pro';color:#e6dcf2;text-shadow:0 1px 3px #000;white-space:nowrap;overflow:hidden;text-overflow:ellipsis}.lb-info.r{text-align:right}
.lb-go{min-width:min(260px,40cqw);font-size:20px!important;letter-spacing:.12em;min-height:46px}
.lb-del{background:none;border:1px solid #ff8a8a66;color:#ffb0b0;border-radius:10px;padding:6px 10px;font:600 12px 'Be Vietnam Pro';cursor:pointer}
.lb-toast{position:absolute;left:50%;top:13cqh;transform:translateX(-50%);padding:6px 14px;border-radius:12px;background:#0a0612d9;color:#ffd27a;font:700 13px 'Be Vietnam Pro';opacity:0;pointer-events:none;white-space:nowrap;box-shadow:0 0 0 1px #ffd16655}
.lb-toast.on{animation:lbt 1.8s ease}@keyframes lbt{0%{opacity:0;transform:translate(-50%,-6px)}12%,75%{opacity:1;transform:translate(-50%,0)}100%{opacity:0}}
@container (max-height:340px){.lb-plate small{display:none}.lb-go{min-height:40px;font-size:17px!important}.lb-brand small{display:none}}`;document.head.appendChild(st)}
