'use strict';
// ================= CÀI ĐẶT & Ô LƯU =================
const SET=Object.assign({mus:.6,sfx:1,voice:1,low:0,npcv:0,vname:'',keys:{}},(()=>{try{return JSON.parse(localStorage.getItem('hd_set')||'{}')}catch(e){return{}}})());
function saveSet(){try{localStorage.setItem('hd_set',JSON.stringify(SET))}catch(e){}}
const KEYN={left:'Sang trái',right:'Sang phải',up:'Lên',down:'Xuống',atk:'Đánh thường',s0:'Kỹ năng 1',s1:'Kỹ năng 2',s2:'Tối thượng',dodge:'Lướt né',pot:'Bình máu',talk:'Nói chuyện / tương tác',sys:'Bảng Hệ Thống',pause:'Tạm dừng',mount:'Lên / xuống thú cưỡi'};
if(!KM.mount)KM.mount=['KeyR'];
const DEFK={};for(const a in KM)DEFK[a]=KM[a][0];
for(const a in SET.keys)if(KM[a])KM[a][0]=SET.keys[a];
const keyLabel=c=>!c?'—':c.startsWith('Key')?c.slice(3):c.startsWith('Digit')?c.slice(5):c.startsWith('Arrow')?{Left:'←',Right:'→',Up:'↑',Down:'↓'}[c.slice(5)]:c==='Space'?'Cách':c.startsWith('Shift')?'Shift':c==='Escape'?'Esc':c;
// giảm hiệu ứng: bớt hạt bụi/tia lửa cho máy yếu
const _partS=part;part=function(o){if(SET.low&&(G.parts.length>200||Math.random()<.55))return;_partS(o)};

// ---------- bảng cài đặt ----------
const setw=document.createElement('div');setw.id='setw';setw.className='ly ov';setw.hidden=true;document.querySelector('#title').parentNode.appendChild(setw);
let setKeyWait=null,setFrom=null;
function renderSet(){const sl=(k,n)=>`<label class="srow2"><span>${n}</span><input type="range" min="0" max="100" value="${Math.round(SET[k]*100)}" data-v="${k}"><b>${Math.round(SET[k]*100)}%</b></label>`;
 setw.innerHTML=`<div class="panel setp"><h2>Cài đặt</h2>
 <h4>ÂM THANH</h4>${sl('mus','Nhạc nền')}${sl('sfx','Hiệu ứng')}${sl('voice','Giọng đọc')}
 <label class="srow2"><span>Đọc lời NPC</span><input type="checkbox" data-c="npcv" ${SET.npcv?'checked':''}><b>${SET.npcv?'Bật':'Tắt'}</b></label>
 <label class="srow2"><span>Giọng máy</span><select data-s="vname" style="max-width:150px"><option value="">Tự động (nam/nữ theo vai)</option>${(typeof viVoices!=='undefined'?viVoices:[]).map(v=>`<option ${SET.vname===v.name?'selected':''}>${esc(v.name)}</option>`).join('')}</select><button class="kb" data-a="vtest">Nghe thử</button></label>
 <h4>HÌNH ẢNH</h4><label class="srow2"><span>Giảm hiệu ứng (máy yếu)</span><input type="checkbox" data-c="low" ${SET.low?'checked':''}><b>${SET.low?'Bật':'Tắt'}</b></label>
 <h4>PHÍM ĐIỀU KHIỂN</h4><div class="keyg">${Object.keys(KEYN).filter(a=>KM[a]).map(a=>`<span>${KEYN[a]}</span><button class="kb ${setKeyWait===a?'wait':''}" data-k="${a}">${setKeyWait===a?'Nhấn phím…':keyLabel(KM[a][0])}</button>`).join('')}</div>
 <div class="col" style="flex-direction:row;justify-content:center;gap:8px;margin-top:10px"><button class="gbtn alt" data-a="reset">Phím mặc định</button><button class="gbtn" data-a="close">Xong</button></div></div>`}
function openSet(){setFrom=mode;setKeyWait=null;renderSet();setw.hidden=false;sfx('ui')}
function closeSet(){setw.hidden=true;setKeyWait=null;saveSet()}
setw.addEventListener('input',e=>{const k=e.target.dataset.v;if(k){SET[k]=e.target.value/100;e.target.nextElementSibling.textContent=e.target.value+'%';saveSet();if(k==='sfx')sfx('ting')}});
setw.addEventListener('change',e=>{if(e.target.dataset.s==='vname'){SET.vname=e.target.value;saveSet();pickVoice();return}const k=e.target.dataset.c;if(k){SET[k]=e.target.checked?1:0;renderSet();saveSet()}});
setw.addEventListener('click',e=>{const b=e.target.closest('button');if(!b)return;if(b.dataset.k){setKeyWait=b.dataset.k;renderSet();return}
 if(b.dataset.a==='reset'){for(const a in DEFK)KM[a][0]=DEFK[a];SET.keys={};saveSet();renderSet()}if(b.dataset.a==='close')closeSet();if(b.dataset.a==='vtest')say('Giữa cột sáng bình minh, một linh hồn được chọn đã mở mắt.','nar')});
window.addEventListener('keydown',e=>{if(!setKeyWait)return;e.preventDefault();e.stopImmediatePropagation();if(e.code!=='Escape'){for(const a in KM)if(a!==setKeyWait&&KM[a][0]===e.code){KM[a][0]=KM[setKeyWait][0];SET.keys[a]=KM[a][0]}KM[setKeyWait][0]=e.code;SET.keys[setKeyWait]=e.code;saveSet()}setKeyWait=null;renderSet()},true);
// nút Cài đặt ở màn hình chính & menu tạm dừng
{const b=document.createElement('button');b.className='gbtn alt';b.id='bset';b.textContent='Cài đặt';$('#bkeys').before(b);b.onclick=openSet;
 const m=document.createElement('button');m.className='gbtn alt';m.dataset.a='set';m.textContent='Cài đặt';$('#mmute').before(m);$('#menu').addEventListener('click',e=>{if(e.target.dataset.a==='set')openSet()})}

// ---------- 3 ô lưu ----------
const SLOTS_N=3;
function slotData(i){const o=SLOT;SLOT=i;let s=null;try{s=loadSave()}catch(e){}SLOT=o;return s}
function useSlot(i){SLOT=i;try{localStorage.setItem('hd_slot',String(i))}catch(e){}}
const slw=document.createElement('div');slw.id='slotw';slw.className='ly ov';slw.hidden=true;document.querySelector('#title').parentNode.appendChild(slw);let slotDel=-1;
function stageOf(s){let n=1;for(let i=2;i<=10;i++)if(s['gate'+(i-1)]||(i===2&&s.gate))n=i;return n}
function renderSlots(){slw.innerHTML=`<div class="panel setp"><h2>Chọn ô lưu</h2><div class="slots">${[...Array(SLOTS_N)].map((_,i)=>{const s=slotData(i);
 if(!s)return`<div class="slot empty"><b>Ô ${i+1}</b><small>Trống</small><button class="gbtn" data-new="${i}">Hành trình mới</button></div>`;
 const J=s.job&&typeof JOBS!=='undefined'?JOBS[s.job]:null,cn=J?J.n:CLASSES[s.cls].n;
 return`<div class="slot ${i===SLOT?'cur':''}"><canvas width="96" height="96" data-sl="${i}"></canvas><b>Ô ${i+1} · ${esc(s.name)}</b><small>${esc(cn)} · Cấp ${s.lv}${s.ng?' · Chu Kỳ '+(s.ng+1):''}<br>Giai đoạn ${stageOf(s)} · ${fmt(s.kills||0)} quái</small>
  <div class="row"><button class="gbtn" data-play="${i}">Chơi</button><button class="gbtn alt" data-del="${i}">${slotDel===i?'Bấm lần nữa để xóa':'Xóa'}</button></div></div>`}).join('')}</div>
 <div class="col" style="margin-top:10px"><button class="gbtn alt" data-a="close">Quay lại</button></div></div>`;
 slw.querySelectorAll('canvas[data-sl]').forEach(c=>{const s=slotData(+c.dataset.sl);try{drawPortrait(c.getContext('2d'),s.cls,96,0,s.sex,s.eq)}catch(e){}})}
slw.addEventListener('click',e=>{const b=e.target.closest('button');if(!b)return;sfx('ui');
 if(b.dataset.a==='close'){slw.hidden=true;slotDel=-1;showTitle();return}
 if(b.dataset.play!=null){const i=+b.dataset.play;useSlot(i);const s=loadSave();if(!s)return;audioOn();slw.hidden=true;S=s;checkDaily();$('#title').hidden=true;beginPlay(false);return}
 if(b.dataset.new!=null){useSlot(+b.dataset.new);slw.hidden=true;audioOn();openCreate();return}
 if(b.dataset.del!=null){const i=+b.dataset.del;if(slotDel===i){const o=SLOT;SLOT=i;wipeSave();SLOT=o;slotDel=-1}else slotDel=i;renderSlots()}});
const _showTitle=showTitle;
showTitle=function(){_showTitle();$('#bnew').textContent='Chọn ô lưu';const n=[...Array(SLOTS_N)].filter((_,i)=>slotData(i)).length;if(!$('#bcont').hidden)$('#bcont').textContent+=` · Ô ${SLOT+1}`;$('#bnew').title=n+'/'+SLOTS_N+' ô đã dùng'};
$('#bnew').onclick=()=>{audioOn();slotDel=-1;renderSlots();slw.hidden=false};
$('#cback').onclick=()=>{$('#create').hidden=true;showTitle()};
// CSS cho các bảng mới
{const st=document.createElement('style');st.textContent=`
#setw,#slotw{z-index:90}
.setp{max-width:min(92vw,calc(62*var(--u)));max-height:88%;overflow:auto;text-align:left}
.setp h2{text-align:center}.setp h4{margin:calc(1.2*var(--u)) 0 calc(.5*var(--u));color:#8fdcff;letter-spacing:.12em;font-size:max(11px,calc(1.05*var(--u)))}
.srow2{display:grid;grid-template-columns:1fr 2fr 4em;gap:10px;align-items:center;padding:4px 0;color:#e8eef8}.srow2 b{text-align:right;color:#ffd27a}.srow2 input[type=range]{width:100%;accent-color:#ffb13d}
.keyg{display:grid;grid-template-columns:1fr auto 1fr auto;gap:6px 12px;align-items:center;color:#cfe0f0}
.kb{min-width:5.5em;padding:5px 10px;border-radius:8px;border:1px solid #5a6b8a;background:#1a2236;color:#fff;font:700 max(12px,calc(1.1*var(--u))) inherit;cursor:pointer}.kb.wait{background:#ffb13d;color:#1a1020;border-color:#ffd27a}
.slots{display:grid;grid-template-columns:repeat(3,1fr);gap:10px}.slot{display:flex;flex-direction:column;align-items:center;gap:6px;padding:12px;border-radius:14px;background:#141b2c;border:1px solid #33405e;text-align:center;color:#e8eef8}
.slot.cur{border-color:#ffb13d;box-shadow:0 0 0 1px #ffb13d inset}.slot.empty{justify-content:center;opacity:.9}.slot small{color:#8fb3c9}.slot .row{display:flex;gap:6px}.slot .gbtn{padding:6px 12px;min-width:0}
@media (max-width:700px){.slots{grid-template-columns:1fr}.keyg{grid-template-columns:1fr auto}}`;document.head.appendChild(st)}
// nhãn phím trên thanh kỹ năng theo phím đã đổi
const _slotDefsS=slotDefs;slotDefs=function(){return _slotDefsS().map(s=>s.id&&KM[s.id]?{...s,key:keyLabel(KM[s.id][0])}:s)};
const _closeSetS=closeSet;closeSet=function(){_closeSetS();if(G&&P&&mode!=='title'&&mode!=='create')buildSkills()};
