'use strict';
// ================= TU LUYỆN: CẢNH GIỚI & LỰC CHIẾN =================
// Thay cho việc tự cộng điểm: điểm nhận được là Linh Khí. Dùng Linh Khí để tu luyện từng tầng.
// Mỗi tầng tự phân bổ chỉ số theo chức nghiệp (chỉ số chính nhận nhiều nhất, có thêm Thể lực để trụ vững).
// 9 cảnh giới × 9 tầng. Đủ 9 tầng thì phải Đột Phá lên cảnh giới mới: mỗi cảnh giới đã vượt +6% máu, +6% sát thương, +1% giảm sát thương.
// Vượt hết 9 cảnh giới là Chân Tiên, tu luyện tiếp không giới hạn.
const TL_R=[
 {n:'Luyện Khí',c:'#9fd8ff'},{n:'Trúc Cơ',c:'#8fe3b0'},{n:'Kết Đan',c:'#ffd27a'},{n:'Nguyên Anh',c:'#ffa36b'},{n:'Hoá Thần',c:'#ff7a9c'},
 {n:'Luyện Hư',c:'#c792ff'},{n:'Hợp Thể',c:'#8fa8ff'},{n:'Đại Thừa',c:'#ffe9a8'},{n:'Độ Kiếp',c:'#7ff5ff'},{n:'Chân Tiên',c:'#ffffff'}];
const TL_LV=9,TL_MAX=TL_R.length-1; // 9 cảnh giới có tầng; Chân Tiên tu luyện mãi
const TL_P=.06; // thưởng mỗi cảnh giới đã vượt
const tlCost=i=>i<TL_MAX*TL_LV?4+2*Math.floor(i/TL_LV):24;
function tlS(){if(!S.tl){// chuyển từ cách cộng điểm cũ: gom hết điểm đã cộng + chưa cộng thành Linh Khí rồi tu luyện lại
  let pool=(S.pts||0)+STATS.reduce((a,k)=>a+((S.alloc&&S.alloc[k])||0),0),n=0,sp=0;
  while(pool>=tlCost(n)&&n<TL_MAX*TL_LV){pool-=tlCost(n);sp+=tlCost(n);n++}
  S.tl={n,sp,auto:1,mig:1};S.pts=pool}return S.tl}
// Đột Phá: đứng ở tầng 9 (đã đủ 9 tầng của cảnh giới) thì bước kế tiếp là Đột Phá
const tlNeedBreak=()=>{const n=tlS().n;return n>0&&n<=TL_MAX*TL_LV&&n%TL_LV===0};
function tlW(){const C=CLASSES[S.cls],w={};for(const k of STATS)w[k]=.06+(C.coef[k]||0);w.vit+=.35;const s=STATS.reduce((a,k)=>a+w[k],0);for(const k of STATS)w[k]/=s;return w}
let tlAC={k:''};
function tlAlloc(sp){const key=sp+'|'+S.cls;if(tlAC.k===key)return tlAC.v;const w=tlW(),o={},fr=[];let used=0;
 for(const k of STATS){const v=sp*w[k];o[k]=Math.floor(v);used+=o[k];fr.push([v-o[k],k])}
 fr.sort((a,b)=>b[0]-a[0]);for(let i=0;i<sp-used;i++)o[fr[i%fr.length][1]]++;tlAC={k:key,v:o};return o}
// Lực Chiến: một con số gom sát thương, chí mạng, tốc đánh, máu và phòng thủ
function tlLC(d){d=d||D;if(!d)return 0;return Math.round(d.atk*(1+d.crit*.5)*(d.aspd||1)*3+d.hp*.45*(1+(d.def||0)*2)+d.mp*.3)}
// ---- áp vào chỉ số ----
const _drvTL=derive;derive=function(){if(!S)return _drvTL.apply(this,arguments);const T=tlS(),a=tlAlloc(T.sp);for(const k of STATS)S.alloc[k]=a[k];
 const d=_drvTL.apply(this,arguments),p=tlPos().pass;if(p){d.hp=Math.round(d.hp*(1+TL_P*p));d.atk=Math.round(d.atk*(1+TL_P*p));d.def=Math.min(Math.max(d.def||0,.6),(d.def||0)+.01*p)}return d};
const _refTL=refresh;refresh=function(){const r=_refTL.apply(this,arguments);try{tlHud()}catch(e){}return r};
// ---- hành động ----
function tlStep(silent){const T=tlS();if(tlNeedBreak())return 0;const c=tlCost(T.n);if(S.pts<c)return 0;S.pts-=c;T.sp+=c;T.n++;if(!silent)tlFxUp();return 1}
function tlCultivate(max){let k=0;while(tlStep(1)){k++;if(!max)break}if(!k)return 0;refresh();tlFxUp(k);try{questProg('stat',1)}catch(e){}save();return k}
// Đột Phá: bước vào cảnh giới mới, tầng 1 của cảnh giới mới có ngay (không tốn Linh Khí), thưởng cảnh giới có hiệu lực
function tlBreak(){const T=tlS();if(!tlNeedBreak())return 0;T.n++;refresh();tlFxBreak();try{questProg('stat',1)}catch(e){}save();return 1}
// vị trí: cảnh giới r, tầng t (1..9) trong cảnh giới, số cảnh giới đã vượt (chỉ tính khi đã Đột Phá)
function tlPos(n){const N=n==null?tlS().n:n;if(N>0&&N<=TL_MAX*TL_LV&&N%TL_LV===0){const r=N/TL_LV-1;return{r,t:TL_LV,pass:r}}
 if(N>TL_MAX*TL_LV)return{r:TL_MAX,t:N-TL_MAX*TL_LV,pass:TL_MAX};const r=Math.floor((N-1)/TL_LV);return N?{r,t:(N-1)%TL_LV+1,pass:r}:{r:0,t:0,pass:0}}
// ---- hiệu ứng ----
function tlFxUp(k){if(!P||!G||mode==='title')return;const R=TL_R[tlPos().r];try{sparkRise(P.x,P.y,R.c,18);ring(P.x,P.y,110,R.c);sfx('lvl');
 callout((k>1?'+'+k+' tầng · ':'')+R.n+' tầng '+tlPos().t,R.c,P.x,P.y-140)}catch(e){}}
function tlFxBreak(){const p=tlPos(),R=TL_R[p.r];try{if(P&&G){fx('pillar',P.x,P.y,{col:R.c,d:1.4,r:70});ring(P.x,P.y,220,R.c);later(.25,()=>ring(P.x,P.y,320,'#fff'));sparkRise(P.x,P.y,R.c,40);G.shake=Math.max(G.shake||0,16);sfx('ult');
  callout('ĐỘT PHÁ · '+R.n.toUpperCase(),R.c,P.x,P.y-170,1)}}catch(e){}
 ui.sys('<b style="color:'+R.c+'">ĐỘT PHÁ THÀNH CÔNG · '+R.n.toUpperCase()+'</b>','Bước vào cảnh giới <b>'+R.n+'</b>. Từ nay: +'+Math.round(TL_P*p.pass*100)+'% máu, +'+Math.round(TL_P*p.pass*100)+'% sát thương, +'+p.pass+'% giảm sát thương.','secret')}
// tự tu luyện khi đủ Linh Khí (không tự đột phá)
setInterval(()=>{try{if(!S||!G||!P||typeof mode==='undefined'||mode!=='play')return;const T=tlS();if(T.auto&&!tlNeedBreak()&&S.pts>=tlCost(T.n))tlCultivate(1)}catch(e){}},1500);
// ---- HUD: Lực Chiến + cảnh giới ----
let tlHudV='';
function tlHud(){const el=$('#tlhud');if(!el||!S||!D)return;const p=tlPos(),R=TL_R[p.r],v=`<i style="color:${R.c}">${R.n}${p.r<TL_MAX?' '+p.t+'/9':' '+p.t}</i><b>⚔ ${fmt(tlLC())}</b>${tlNeedBreak()?'<em class="tlbkh">⚡ Đột Phá</em>':''}`;if(v!==tlHudV){tlHudV=v;el.innerHTML=v}}
// chạm vào dòng cảnh giới trên HUD để mở bảng Tu Luyện
document.addEventListener('pointerdown',e=>{if(e.target.closest&&e.target.closest('#tlhud')&&typeof mode!=='undefined'&&mode==='play'){e.preventDefault();e.stopPropagation();openSys('status')}},true);
{const g=$('#gold');const res=g&&g.parentElement;if(res&&!$('#tlhud')){const s=document.createElement('span');s.id='tlhud';res.parentElement.insertBefore(s,res.nextSibling)}}
// nhắc trên HUD chỉ khi tu luyện hoặc Đột Phá được
function tlReady(){if(!S)return 0;return tlNeedBreak()||S.pts>=tlCost(tlS().n)?1:0}
// ---- bảng Tu Luyện (thay khối cộng điểm trong Trạng Thái) ----
function tlPanel(){const T=tlS(),p=tlPos(),R=TL_R[p.r],br=tlNeedBreak(),c=tlCost(T.n),have=S.pts,nx=TL_R[Math.min(TL_MAX,p.r+1)];
 const dots=p.r<TL_MAX?Array.from({length:TL_LV},(_,i)=>`<i class="${i<p.t?'on':''}" style="--c:${R.c}"></i>`).join(''):'';
 const a0=tlAlloc(T.sp),a1=tlAlloc(T.sp+c),gain=STATS.filter(k=>a1[k]>a0[k]).map(k=>`+${a1[k]-a0[k]} ${STAT_N[k]}`).join(', ');
 let maxN=0,pool=have,n=T.n;if(!br)while(pool>=tlCost(n)&&!(n>0&&n%TL_LV===0&&n<=TL_MAX*TL_LV&&n!==T.n)){pool-=tlCost(n);n++;maxN++}
 const ladder=TL_R.map((x,i)=>`<li class="${i<p.r?'ok':i===p.r?'cur':''}" style="--c:${x.c}"><b>${x.n}</b><span>${i?'+'+Math.round(TL_P*i*100)+'%':'khởi đầu'}</span></li>`).join('');
 return `<h4>TU LUYỆN</h4>
 <div class="tlc" style="--c:${R.c}"><div class="tlr"><small>Cảnh giới</small><b>${R.n}</b><em>${p.r<TL_MAX?'Tầng '+p.t+' / 9':'Tầng '+p.t}</em></div>
  <div class="tll"><small>Lực Chiến</small><b>${fmt(tlLC())}</b></div></div>
 ${dots?`<div class="tld">${dots}</div>`:''}
 <div class="tlq"><span>Linh Khí</span><div class="tlb"><u style="width:${br?100:Math.min(100,have/c*100)}%"></u></div><b>${fmt(have)}${br?'':' / '+c}</b></div>
 ${br?`<div class="tlg brk">Đã viên mãn ${R.n}. Đột Phá để bước vào <b style="color:${nx.c}">${nx.n}</b>: +${Math.round(TL_P*100)}% máu và sát thương, +1% giảm sát thương.</div>
   <div class="acts"><button class="sbtn tlbk" data-tl="break" style="--c:${nx.c}">⚡ Đột Phá · ${nx.n}</button></div>`
 :`<div class="tlg">Tầng kế tiếp: ${gain||'tăng chỉ số'}</div>
   <div class="acts"><button class="sbtn" data-tl="one" ${have>=c?'':'disabled'}>Tu luyện 1 tầng</button><button class="sbtn alt" data-tl="max" ${maxN>1?'':'disabled'}>Tu luyện tối đa${maxN>1?' · '+maxN+' tầng':''}</button></div>`}
 <label class="tlauto"><input type="checkbox" data-tl="auto" ${T.auto?'checked':''}> Tự tu luyện khi đủ Linh Khí (Đột Phá vẫn tự bấm)</label>
 <ol class="tlx">${ladder}</ol>
 <p class="tln">Chỉ số tự phân bổ theo ${esc(CLASSES[S.cls].n)}: ưu tiên ${Object.keys(CLASSES[S.cls].coef).map(k=>STAT_N[k]).join(', ')} và Thể lực. Mỗi cấp nhận 5 Linh Khí.</p>`}
const _rsTL=renderSys;renderSys=function(){const r=_rsTL.apply(this,arguments);if(typeof sysTab!=='undefined'&&sysTab==='status'){const el=document.querySelector('#sysc .alloc');if(el){el.classList.add('tlp');el.innerHTML=tlPanel()}}return r};
document.addEventListener('click',e=>{const b=e.target.closest&&e.target.closest('#sysc [data-tl]');if(!b)return;const k=b.dataset.tl;
 if(k==='auto'){tlS().auto=b.checked?1:0;save();return}
 e.stopPropagation();if(k==='one')tlCultivate(0);else if(k==='max')tlCultivate(1);else if(k==='break')tlBreak();renderSys()},true);
{const st=document.createElement('style');st.textContent=`
.res>span{white-space:nowrap;flex:none}#tlhud{pointer-events:auto;cursor:pointer}#tlhud .tlbkh{font:800 calc(1.15*var(--u)) 'Baloo 2';font-style:normal;color:#140a20;background:linear-gradient(90deg,#7ff5ff,#fff);border-radius:9px;padding:0 calc(.5*var(--u));animation:pulse 1s infinite}#tlhud{display:inline-flex;gap:calc(.5*var(--u));align-items:baseline;white-space:nowrap;flex:none}#tlhud i{font:700 calc(1.1*var(--u)) 'Be Vietnam Pro';font-style:normal}#tlhud b{font:800 calc(1.2*var(--u)) 'Baloo 2';color:#ffe08a}
.alloc.tlp .tlc{display:flex;justify-content:space-between;align-items:flex-end;padding:calc(1*var(--u)) calc(1.2*var(--u));border-radius:calc(1*var(--u));background:linear-gradient(135deg,color-mix(in srgb,var(--c) 22%,#0000),#0000 70%);box-shadow:inset 0 0 0 calc(.12*var(--u)) color-mix(in srgb,var(--c) 55%,#0000)}
.tlc small{display:block;font:600 calc(1.1*var(--u)) 'Be Vietnam Pro';color:#8fb3c9}.tlr b{display:block;font:800 calc(3*var(--u))/1.05 'Baloo 2';color:var(--c);text-shadow:0 0 calc(1.4*var(--u)) var(--c)}.tlr em{font:700 calc(1.4*var(--u)) 'Be Vietnam Pro';font-style:normal;color:#e8f4ff}
.tll{text-align:right}.tll b{font:800 calc(2.4*var(--u))/1 'Baloo 2';color:#ffe08a}
.tld{display:flex;gap:calc(.5*var(--u));margin:calc(.9*var(--u)) 0}.tld i{flex:1;height:calc(.9*var(--u));border-radius:9px;background:#ffffff14}.tld i.on{background:var(--c);box-shadow:0 0 calc(.8*var(--u)) var(--c)}
.tlq{display:grid;grid-template-columns:auto 1fr auto;gap:calc(.8*var(--u));align-items:center;font:600 calc(1.3*var(--u)) 'Be Vietnam Pro';color:#9fefff}.tlq b{font:800 calc(1.6*var(--u)) 'Baloo 2';color:#fff}
.tlb{height:calc(1*var(--u));border-radius:9px;background:#ffffff14;overflow:hidden}.tlb u{display:block;height:100%;background:linear-gradient(90deg,#5fe3ff,#c792ff)}
.tlg{margin:calc(.8*var(--u)) 0;font:500 calc(1.25*var(--u))/1.4 'Be Vietnam Pro';color:#cfe3f3}.tlg.brk{color:#ffe9a8}
.sbtn.tlbk{flex:1;background:linear-gradient(90deg,var(--c),#fff);color:#140a20;box-shadow:0 0 calc(1.6*var(--u)) var(--c)}
.tlauto{display:flex;gap:calc(.6*var(--u));align-items:center;margin:calc(.8*var(--u)) 0;font:500 calc(1.15*var(--u)) 'Be Vietnam Pro';color:#9fb0c4}
.tlx{list-style:none;margin:calc(.6*var(--u)) 0 0;padding:0;display:grid;grid-template-columns:1fr 1fr;gap:calc(.35*var(--u)) calc(.8*var(--u))}
.tlx li{display:flex;justify-content:space-between;padding:calc(.3*var(--u)) calc(.7*var(--u));border-radius:calc(.6*var(--u));font:600 calc(1.15*var(--u)) 'Be Vietnam Pro';color:#5f6f84;background:#ffffff06}
.tlx li.ok{color:var(--c)}.tlx li.cur{color:#140a20;background:var(--c)}.tlx li span{opacity:.8}
.tln{margin-top:calc(.8*var(--u));font:500 calc(1.1*var(--u))/1.4 'Be Vietnam Pro';color:#8fb3c9}`;document.head.appendChild(st)}
