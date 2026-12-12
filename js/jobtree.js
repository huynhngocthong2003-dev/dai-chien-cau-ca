'use strict';
// ================= CÂY CHUYỂN CHỨC =================
// Vẽ toàn bộ lộ trình thành một cây: gốc là nghề Bậc I, mỗi nhánh là một hướng phát triển riêng
// (mỗi chức Bậc II theo đường Thăng Hoa, mỗi nghề huyền thoại Bậc III) đi thẳng xuống tận Bậc V.
// Đã theo nhánh nào thì nhánh đó sáng lên, các nhánh khác mờ đi. Thêm nhánh mới chỉ cần thêm dữ liệu:
// một chức Bậc II trong JOBS, một nghề vào T3OF, và một Chân Danh trong CDJ — cây tự vẽ thêm cột.
const JT_ROWS=[['I','Bậc I'],['II','Bậc II · cấp 20'],['III','Cấp 50'],['TT','Cấp 100'],['IV','Bậc IV'],['V','Bậc V']];
function jtCols(){const base=jBase();const T2=Object.keys(JOBS).filter(k=>!JOBS[k].t3&&JOBS[k].base===base);
 const K3=t3L(base).slice();if(S.fromCls&&!K3.includes(S.cls))K3.push(S.cls);
 return[...T2.map(k=>({k,t:'t2'})),...K3.map(k=>({k,t:'t3'}))]}
// trạng thái nhánh: on = đang theo, open = vẫn có thể rẽ vào, off = nhánh khác
function jtColSt(c){const t=jTier(),t2c=jT2(),myT3=t===3?(S.fromCls?S.cls:S.job):null;
 if(c.t==='t2'){if(t2c&&t2c!==c.k)return'off';if(myT3)return'off2';if(t2c===c.k)return S.jobUp?'on':'part';return'open'}
 if(myT3)return myT3===c.k?'on':'off';if(S.jobUp)return'off';return'open'}
function jtNodes(){const cols=jtCols(),t2c=jT2(),N=[];const base=jBase(),cur=S.fromCls?S.cls:S.job||base;
 N.push({id:'root',row:0,col:0,span:cols.length,pic:base,n:CLASSES[base].n,st:'done',par:[]});
 cols.forEach((c,i)=>{const cs=jtColSt(c),on=cs==='on',off=cs==='off'||cs==='off2';
  const S2=(x,ok)=>x?'done':off?'off':ok?'ok':'lock';
  if(c.t==='t2'){N.push({id:'t2:'+c.k,row:1,col:i,pic:c.k,n:JOBS[c.k].n,st:S2(t2c===c.k,jCan(c.k)),par:['root'],off:cs==='off'});
   N.push({id:'up:'+c.k,row:2,col:i,pic:c.k,n:'Thăng Hoa',st:t2c===c.k&&S.jobUp?'done':cs==='off'||cs==='off2'?'off':t2c===c.k&&jCan('up')?'ok':'lock',par:['t2:'+c.k],off:cs==='off'||cs==='off2'})}
  else{N.push({id:'t3:'+c.k,row:2,col:i,pic:c.k,n:jName(c.k),st:S2(on,jCan(c.k)),par:cols.filter(x=>x.t==='t2').map(x=>'t2:'+x.k),off,leg:1})}
  const pr=c.t==='t2'?'up:'+c.k:'t3:'+c.k;
  N.push({id:'m:'+c.k,row:3,col:i,pic:on?cur:c.k,n:'Tinh Thông',st:on&&S.jobM?'done':off?'off':on&&jCan('m')?'ok':'lock',par:[pr],off});
  N.push({id:'tm:'+c.k,row:4,col:i,ico:on&&S.tm?TMD[S.tm].ico:'☯',col:on&&S.tm?TMD[S.tm].col:'#9fb0c4',n:on&&S.tm?TMD[S.tm].n:'Thiên Mệnh',st:on&&S.tm?'done':off?'off':on&&tmOk()?'ok':'lock',par:['m:'+c.k],off});
  const ch=S.cd5&&CDJ[S.cd5]&&CDJ[S.cd5].br===c.k?CDJ[S.cd5]:null,no=cdOpts(c.k).length;N.push({id:'cd:'+c.k,row:5,col:i,ico:ch?ch.ico:'✧',col:ch?ch.col:'#c8b6ff',n:ch?ch.n:'Chân Danh · '+no+' hướng',nOpt:ch?0:no,st:ch?'done':off?'off':on&&!S.cd5&&cdOk()?'ok':'lock',par:['tm:'+c.k],off})});
 return{cols,N}}
// ô nên chọn sẵn: bước kế tiếp làm được trên nhánh đang theo, không thì ô cao nhất đã đạt
function jtAuto(N){return(N.find(n=>n.st==='ok')||[...N].reverse().find(n=>n.st==='done')||N[0]).id}
function jtNode(n){const sel=G.jtSel===n.id;const pic=n.pic?`<canvas width="200" height="200" data-jp="${n.pic}" data-lk="0"></canvas>`:`<span class="jti" style="color:${n.col}">${n.ico}</span>`;
 return`<button class="jtn ${n.st}${sel?' sel':''}${n.leg?' leg':''}" data-jt="${n.id}" data-par="${n.par.join(',')}" style="grid-row:${n.row+2};grid-column:${n.col+2}${n.span?' / span '+n.span:''};--jc:${n.pic?jCol(n.pic):n.col}">
 <span class="jtp">${pic}${n.st==='done'?'<i class="jtok">✓</i>':n.st==='ok'?'<i class="jtgo">!</i>':''}${n.nOpt?`<i class="jtfk">×${n.nOpt}</i>`:''}</span><b>${esc(n.n)}</b></button>`}
// chi tiết ô đang chọn: dùng lại thẻ chức của từng bậc
function jtDetail(id){const [kind,k]=id.split(':'),t=jTier(),t2c=jT2(),base=jBase();
 if(kind==='root')return jCard2(base,'base');
 if(kind==='t2'){const st=k===t2c?(t===2?'cur':'past'):t>=2?'other':jCan(k)?'ok':'lock';return jCard2(k,st)}
 if(kind==='t3'){const myT3=t===3?(S.fromCls?S.cls:S.job):null;return jCard2(k,k===myT3?'cur':t===3||S.jobUp?'other':jCan(k)?'ok':'lock')}
 if(kind==='up'){const J2=JOBS[k],mine=t2c===k;
  return jCard2('up',mine&&S.jobUp?'cur':!mine&&t2c||t===3?'other':mine&&jCan('up')?'ok':'lock',{act:'up',bt:'Thăng Hoa',tier:2,col:J2.col,pic:k,star:'★★✦',trn:'Thăng Hoa · Bậc II+',n:J2.n+' · Thăng Hoa',role:'Giữ chức Bậc II, thêm kỹ năng mới',
   d:'Không đổi nghề mà khai mở sức mạnh tiềm ẩn của '+J2.n+': nhận thêm một kỹ năng đặc trưng mới và nội tại mạnh hơn 50%. Nhánh này đi tiếp tới Chân Danh '+(CDJ[k]?CDJ[k].n:'')+'.',sd:'Nội tại ×1,5: '+J2.sd,sk:J2.up?[J2.up[1]]:[],req:jReq('up')})}
 if(kind==='m'){const cs=jtColSt(jtCols().find(c=>c.k===k)||{k,t:'t2'}),on=cs==='on',cur=S.fromCls?S.cls:S.job||base;
  return jCard2('m',on&&S.jobM?'cur':on&&jCan('m')?'ok':cs==='off'||cs==='off2'?'other':'lock',{act:'m',bt:'Tinh Thông',tier:3,col:'#ff7af0',pic:on?cur:k,star:'✦✦✦',trn:'Tinh Thông · Cấp 100',n:'Tinh Thông · '+jName(on?cur:k),role:'Nâng cấp kỹ năng của chức đang theo',curT:'Đã Tinh Thông',
   d:'Đỉnh cao của con đường đã chọn. Các kỹ năng của chức hồi chiêu nhanh hơn 30%, tốn ít hơn 30% năng lượng, mạnh hơn 30%, và nội tại của chức tăng thêm.',sd:'',sk:on&&t>=2?jSkSet():[],req:jReq('m')})}
 if(kind==='tm'){const n=tmN();return`<div class="jtdh"><b>Bậc IV · Thiên Mệnh</b><small>Chọn một Đạo · Thiên Ấn ${n}/${TM_MAX}</small></div><div class="jttm">${Object.keys(TMD).map(tmCard).join('')}</div>
  <p class="jnote">Mỗi trùm Thượng Giới, Hỗn Nguyên Giới và Vô Cực Giới bị hạ cho 1 Thiên Ấn. Ở ba giới này, mỗi Ấn tăng thêm ×${String(TM_STEP).replace('.',',')} máu và sát thương.</p>`}
 if(kind==='cd')return cdOptsBlock(k)+`<p class="jnote">Danh Ấn: <b>${cdN()}/${CD_MAX}</b>. Mỗi trùm Vô Cực Giới bị hạ khắc thêm 1 Ấn: +3% sát thương và máu tối đa, mở dần các mốc Ấn 5, 10, 20. Mỗi nhánh có nhiều hướng Chân Danh riêng; chỉ khắc được một hướng thuộc nhánh bạn đang theo.</p>`;
 return''}
function jobTreePanel3(){const {cols,N}=jtNodes();const sig=[S.job,S.job2,S.cls,S.jobUp,S.jobM,S.tm,S.cd5].join('|');
 if(G.jtSig!==sig){G.jtSig=sig;G.jtSel=null}if(!G.jtSel||!N.some(n=>n.id===G.jtSel))G.jtSel=jtAuto(N);
 const lab=JT_ROWS.map((r,i)=>`<div class="jtl" style="grid-row:${i+2}"><b>${r[0]}</b><small>${r[1]}</small></div>`).join('');
 const head=cols.map((c,i)=>{const cs=jtColSt(c);return`<div class="jth ${cs}" style="grid-column:${i+2}">${c.t==='t3'?'Huyền thoại':'Nhánh '+(i+1)}</div>`}).join('');
 return`<div class="jt3"><div class="jtwrap"><div class="jthd"><b>CÂY CHUYỂN CHỨC · ${esc(CLASSES[jBase()].n.toUpperCase())}</b><span class="jtlg"><i class="d"></i>Đã đạt <i class="o"></i>Có thể chọn <i class="l"></i>Chưa mở <i class="f"></i>Nhánh khác</span></div>
 <div class="jtg" style="--nc:${cols.length}"><svg class="jtsvg"></svg><div class="jtl jth0" style="grid-row:1"></div>${head}${lab}${N.map(jtNode).join('')}</div>
 <p class="jnote">Mỗi mốc chỉ chọn <b>một</b> hướng và không hoàn tác. Đã theo nhánh nào thì đi tiếp nhánh đó tới Bậc V. Nghề huyền thoại rẽ ra từ bất kỳ chức Bậc II nào.</p></div>
 <div class="jtd">${jtDetail(G.jtSel)}</div></div>`}
// đường nối cha → con
function jtLines(){const g=$('#sysc .jtg'),sv=g&&g.querySelector('.jtsvg');if(!sv)return;const R=g.getBoundingClientRect();sv.setAttribute('width',g.scrollWidth);sv.setAttribute('height',g.scrollHeight);
 const pos={};g.querySelectorAll('.jtn').forEach(b=>{const r=b.querySelector('.jtp').getBoundingClientRect();pos[b.dataset.jt]={x:r.left+r.width/2-R.left,t:r.top-R.top,b:b.getBoundingClientRect().bottom-R.top,el:b}});
 let h='';for(const id in pos){const c=pos[id];for(const pid of (c.el.dataset.par||'').split(',').filter(Boolean)){const p=pos[pid];if(!p)continue;const ps=p.el.classList,cs=c.el.classList;
  const cls=cs.contains('done')&&ps.contains('done')?'d':cs.contains('off')?'f':cs.contains('ok')?'o':'l';const my=(p.b+c.t)/2;
  h+=`<path class="${cls}" d="M${p.x},${p.b+2} C${p.x},${my} ${c.x},${my} ${c.x},${c.t-2}"/>`}}
 sv.innerHTML=h}
if(typeof EXTRA_P!=='undefined')EXTRA_P.job=jobTreePanel3;
{const _rs=renderSys;renderSys=function(){const r=_rs();if(typeof sysTab!=='undefined'&&sysTab==='job'){requestAnimationFrame(jtLines);setTimeout(jtLines,120)}return r}}
window.addEventListener('resize',()=>{if(typeof mode!=='undefined'&&mode==='sys'&&sysTab==='job')jtLines()});
$('#sysc').addEventListener('click',e=>{const b=e.target.closest('[data-jt]');if(!b||sysTab!=='job')return;e.stopPropagation();G.jtSel=b.dataset.jt;G.jobAsk=null;sfx('ui');renderSys()});
{const st=document.createElement('style');st.textContent=`
.jt3{display:grid;grid-template-columns:minmax(0,1.25fr) minmax(260px,1fr);gap:14px;align-items:start}
.jtwrap{min-width:0}.jthd{display:flex;justify-content:space-between;align-items:center;flex-wrap:wrap;gap:6px;margin-bottom:6px}.jthd>b{font:800 13px 'Baloo 2';letter-spacing:.12em;color:#ffe08a}
.jtlg{display:flex;align-items:center;gap:5px;font-size:11px;color:#9fb0c4}.jtlg i{width:10px;height:10px;border-radius:50%;display:inline-block;margin-left:6px}.jtlg .d{background:#ffd166}.jtlg .o{background:#5fe3ff}.jtlg .l{background:#3b4766}.jtlg .f{background:#22283a;outline:1px dashed #556}
.jtg{position:relative;display:grid;grid-template-columns:66px repeat(var(--nc),minmax(74px,1fr));grid-template-rows:auto repeat(6,auto);gap:6px 8px;padding:4px 4px 8px;border-radius:12px;background:radial-gradient(ellipse at 50% 0%,#5fe3ff14,#0000 70%)}
.jtg>*{position:relative;z-index:1}.jtg .jtsvg{position:absolute;inset:0;z-index:0;pointer-events:none;overflow:visible}
.jtsvg path{fill:none;stroke:#3b4766;stroke-width:2}.jtsvg path.d{stroke:#ffd166;stroke-width:3;filter:drop-shadow(0 0 4px #ffb13d)}.jtsvg path.o{stroke:#5fe3ff;stroke-dasharray:6 5;animation:jtflow 1s linear infinite}.jtsvg path.f{stroke:#2a3146;stroke-dasharray:3 5}
@keyframes jtflow{to{stroke-dashoffset:-11}}
.jtl{grid-column:1;display:flex;flex-direction:column;justify-content:center;align-items:flex-start;border-right:1px solid #ffffff14;padding-right:6px}.jtl b{font:800 15px 'Baloo 2';color:#cfe3ff}.jtl small{font-size:10px;color:#7d8aa8;line-height:1.15}
.jth{grid-row:1;text-align:center;font:700 11px 'Be Vietnam Pro';color:#7d8aa8;letter-spacing:.06em;text-transform:uppercase;padding-bottom:2px;border-bottom:2px solid #ffffff10}.jth.on,.jth.part{color:#ffd166;border-color:#ffd166}.jth.off,.jth.off2{opacity:.5}
.jtl{grid-row-start:auto}.jtg .jtl:not(.jth0){margin-top:0}
.jtn{display:flex;flex-direction:column;align-items:center;gap:3px;background:none;border:0;color:#cfd8ee;cursor:pointer;padding:2px;font:inherit;min-width:0;justify-self:center;width:100%}
.jtn b{font:700 11px/1.15 'Be Vietnam Pro';text-align:center;max-width:100%;overflow:hidden;text-overflow:ellipsis;display:-webkit-box;-webkit-line-clamp:2;-webkit-box-orient:vertical}
.jtp{position:relative;width:44px;height:44px;border-radius:50%;display:grid;place-items:center;background:radial-gradient(circle at 50% 40%,color-mix(in srgb,var(--jc) 30%,#0b1226),#0b1226);box-shadow:0 0 0 2px #3b4766;transition:transform .15s}
.jtp canvas{width:44px;height:44px;border-radius:50%}.jti{font-size:21px;line-height:1;text-shadow:0 0 10px currentColor}
.jtn.done .jtp{box-shadow:0 0 0 3px #ffd166,0 0 14px #ffb13d88}.jtn.done b{color:#ffe08a}
.jtn.ok .jtp{box-shadow:0 0 0 3px #5fe3ff,0 0 16px #5fe3ff88;animation:jtpulse 1.6s ease-in-out infinite}.jtn.ok b{color:#bff3ff}
@keyframes jtpulse{50%{box-shadow:0 0 0 3px #5fe3ff,0 0 26px #5fe3ffcc}}
.jtn.lock .jtp{filter:saturate(.25) brightness(.65)}.jtn.lock b{color:#8a96b4}
.jtn.off{opacity:.32}.jtn.off .jtp{filter:grayscale(1)}
.jtn.sel .jtp{transform:scale(1.14);outline:2px solid #fff;outline-offset:3px}.jtn:hover .jtp{transform:scale(1.08)}
.jtn.leg .jtp{border-radius:14px}.jtn.leg .jtp canvas{border-radius:14px}
.jtfk{position:absolute;left:-6px;top:-4px;font:800 10px/1 'Baloo 2';font-style:normal;background:#c8b6ff;color:#1a1030;border-radius:8px;padding:2px 4px}
.jtok,.jtgo{position:absolute;right:-4px;bottom:-2px;width:18px;height:18px;border-radius:50%;display:grid;place-items:center;font:800 11px/1 'Baloo 2';font-style:normal}.jtok{background:#ffd166;color:#2a1600}.jtgo{background:#5fe3ff;color:#02121f}
.jtd{position:sticky;top:0;max-height:100%;display:flex;flex-direction:column;gap:8px}.jtd .jc{margin:0;width:auto}
.jtdh{display:flex;flex-direction:column}.jtdh b{font:800 15px 'Baloo 2';color:#ffe08a}.jtdh small{color:#9fb0c4}
.jttm{display:flex;flex-direction:column;gap:8px}.jttm .jc{flex-direction:row}
@media (max-width:640px){.jt3{grid-template-columns:1fr}.jtd{position:static}}
@media (max-height:500px){.jtg{grid-template-columns:52px repeat(var(--nc),minmax(64px,1fr))}.jtn b{font-size:10px}.jtl small{display:none}.jtd .jc p{font-size:11px}}`;document.head.appendChild(st)}
