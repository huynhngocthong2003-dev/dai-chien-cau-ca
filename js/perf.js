'use strict';
// ================= HIỆU NĂNG: giới hạn khung hình, tự giảm chất lượng, ngừng vẽ khi mở bảng =================
// Mức: 0 Cao · 1 Cân bằng (viền nhân vật độ phân giải 1x) · 2 Tiết kiệm (+ màn hình 1x, ít hạt hiệu ứng)
if(SET.perf==null)SET.perf='auto';if(SET.eco==null)SET.eco=0;
// điện thoại: mặc định 30 khung/giây (một lần, người chơi tắt lại được trong Cài đặt) – giảm nóng máy nhiều nhất
if(!SET.eco2){SET.eco2=1;if(MOB)SET.eco=1;try{saveSet()}catch(e){}}
const PERF_N={auto:'Tự động',high:'Cao',mid:'Cân bằng',low:'Tiết kiệm'};
let PQ=SET.perf==='high'?0:SET.perf==='mid'?1:SET.perf==='low'?2:(SET.pq!=null?SET.pq:(MOB?1:0));
const DPR0=dpr;
function applyQ(){OLQ=PQ>=1?1:0;const nd=PQ>=2?1:PQ>=1&&MOB?Math.min(DPR0,1):DPR0;if(nd!==dpr){dpr=nd;cv.width=Math.round(W*dpr);cv.height=Math.round(H*dpr)}}
applyQ();
// ít hạt hiệu ứng hơn ở mức thấp, luôn có trần
const _partP=part;
part=function(o){const n=G&&G.parts?G.parts.length:0;if(n>(PQ>=2?160:PQ>=1?300:450))return;if(PQ>=2&&Math.random()<.45)return;_partP(o)};
// vòng lặp: trần 60 khung/giây (máy 90–120Hz cũng không chạy quá), 30 khi tiết kiệm pin, chậm hơn ở menu
// đứng yên, không có quái nào trên màn hình: hạ xuống 30 khung/giây (cảnh gần như không đổi, đỡ nóng máy)
let pIdT=0,pIdV=0;function pIdle(){try{if(mode!=='play'||!P||!G)return 0;const t=performance.now();if(t-pIdT<250)return pIdV;pIdT=t;
 const busy=P.mv||P.atk||P.cast||P.dodge||(G.fx&&G.fx.length)||(G.proj&&G.proj.length)||(G.uf&&G.uf.length)||G.foes.some(f=>!f.dead&&f.type!=='dummy'&&f.x>G.cam-80&&f.x<G.cam+W+80);return pIdV=busy?0:1}catch(e){return 0}}
const _loopP=loop;let pLast=0,pAcc=0,pN=0,pBad=0,pWin=0;
loop=function(now){const m=typeof mode!=='undefined'?mode:'';
 const fps=(m==='sys'||m==='pause')?20:m==='title'?30:SET.eco||pIdle()?30:60;
 if(now-pLast<1000/fps-3){requestAnimationFrame(loop);return}
 const dt=now-pLast;pLast=now;
 // đo độ mượt khi đang chơi để tự hạ chất lượng
 if(SET.perf==='auto'&&m==='play'&&dt<250&&!document.hidden){pAcc+=dt;pN++;if(pAcc>3000){const avg=pAcc/pN,lim=SET.eco?(MOB?1000/27:1000/24):1000/45;
   if(avg>lim&&PQ<2){pBad++;if(pBad>=2){PQ++;SET.pq=PQ;saveSet();applyQ();pBad=0;try{callout(PQ>=2?'Đã chuyển sang chế độ Tiết kiệm để mượt hơn':'Đã giảm chất lượng viền để mượt hơn','#9be7ff')}catch(e){}}}else pBad=0;pAcc=0;pN=0}}
 return _loopP(now)};
// đang mở bảng Hệ Thống / tạm dừng: cảnh đứng yên, chỉ vẽ lại 1 lần
const _renderP=render;let pFroze=null;
render=function(){const m=mode;if(m==='sys'||m==='pause'){if(pFroze===m)return;pFroze=m}else pFroze=null;return _renderP()};
// bảng cài đặt: chất lượng + tiết kiệm pin
const _renderSetP=renderSet;
renderSet=function(){_renderSetP();const low=setw.querySelector('[data-c="low"]');const row=low&&low.closest('label');if(!row)return;
 const h=`<label class="srow2"><span>Chất lượng</span><select data-s="perf">${Object.keys(PERF_N).map(k=>`<option value="${k}" ${SET.perf===k?'selected':''}>${PERF_N[k]}${k==='auto'?' (đang: '+['Cao','Cân bằng','Tiết kiệm'][PQ]+')':''}</option>`).join('')}</select><b></b></label>
 <label class="srow2"><span>Tiết kiệm pin</span><input type="checkbox" data-c="eco" ${SET.eco?'checked':''}><b>${SET.eco?'30 FPS':'60 FPS'}</b></label>
 <p class="pnote">Máy nóng hoặc giật: chọn "Tiết kiệm" và bật Tiết kiệm pin. Chế độ Tự động sẽ tự hạ chất lượng khi khung hình tụt.</p>`;
 row.insertAdjacentHTML('afterend',h)};
setw.addEventListener('change',e=>{if(e.target.dataset.s!=='perf')return;SET.perf=e.target.value;PQ=SET.perf==='high'?0:SET.perf==='mid'?1:SET.perf==='low'?2:(MOB?1:0);SET.pq=PQ;saveSet();applyQ();renderSet()});
{const st=document.createElement('style');st.textContent=`.pnote{font-size:12px!important;color:#9fb3c9!important;margin:2px 0 6px!important;text-align:left}`;document.head.appendChild(st)}

// ===== điện thoại: bớt việc nặng khi đánh trùm (nhiều hiệu ứng cùng lúc) =====
if(MOB){
 // bóng mờ (shadowBlur) rất tốn trên điện thoại: tắt ở mức Cân bằng/Tiết kiệm
 const SBd=Object.getOwnPropertyDescriptor(CanvasRenderingContext2D.prototype,'shadowBlur');
 if(SBd&&SBd.set)Object.defineProperty(CanvasRenderingContext2D.prototype,'shadowBlur',{get:SBd.get,set(v){SBd.set.call(this,PQ>=1?0:v)},configurable:true});
 // hạt bay lên (uống máu, né hoàn hảo...): một nửa số hạt
 const _srP=sparkRise;sparkRise=function(x,y,col,n){return _srP(x,y,col,Math.ceil(n*(PQ>=1?.5:.75)))};
 // trần số hiệu ứng và số chữ sát thương bay lên
 const _fxP=fx;fx=function(k,x,y,o){if(G&&G.fx&&G.fx.length>(PQ>=2?40:70))G.fx.shift();return _fxP(k,x,y,o)};
 const _numP=num;num=function(...a){const r=_numP(...a);if(G&&G.nums&&G.nums.length>(PQ>=2?18:28))G.nums.splice(0,G.nums.length-(PQ>=2?18:28));return r};
}
