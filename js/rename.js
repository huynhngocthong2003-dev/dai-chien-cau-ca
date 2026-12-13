'use strict';
// ================= ĐỔI TÊN NHÂN VẬT =================
// Lần đầu miễn phí; lần 2: 1.000 vàng; mỗi lần sau gấp đôi lần trước (2.000, 4.000, 8.000…).
const rnCost=()=>{const n=(S&&S.rn)||0;return n<1?0:1000*Math.pow(2,n-1)};
const RN={open:0,msg:''};
function rnClean(v){return String(v||'').replace(/[<>"'`\\]/g,'').replace(/\s+/g,' ').trim().slice(0,14)}
function rnCheck(n){if(n.length<2)return'Tên cần ít nhất 2 ký tự';if(n===S.name)return'Tên mới trùng tên cũ';
 if(typeof AV!=='undefined'&&AV.some(a=>a.n.toLowerCase()===n.toLowerCase()))return'Tên này đã có người dùng';
 const c=rnCost();if(S.gold<c)return'Chưa đủ vàng (cần '+fmt(c)+')';return''}
function rnDo(){const inp=document.getElementById('rnin');if(!inp)return;const n=rnClean(inp.value),bad=rnCheck(n);if(bad){RN.msg=bad;sfx('nope');renderSys();return}
 const c=rnCost(),old=S.name;S.gold-=c;S.rn=(S.rn||0)+1;S.name=n;RN.open=0;RN.msg='';
 try{if(typeof GD!=='undefined')GD.sync=0}catch(e){}
 save();refresh();sfx('coin');callout('Đổi tên: '+old+' → '+n,'#ffd166',P.x,P.y-140,1);renderSys()}
function rnHtml(){const c=rnCost();
 return`<div class="rnbox"><input id="rnin" maxlength="14" value="${esc(S.name)}" autocomplete="off" enterkeyhint="done" aria-label="Tên mới">
 <div class="rnr"><button class="ibtn gold" data-rn="ok" ${S.gold<c?'disabled':''}>${c?'Đổi · '+fmt(c)+' vàng':'Đổi · miễn phí'}</button><button class="ibtn" data-rn="x">Huỷ</button></div>
 ${RN.msg?`<em class="rnm">${esc(RN.msg)}</em>`:`<em class="rnm rnn">Lần sau: ${fmt(c?c*2:1000)} vàng</em>`}</div>`}
{const _r=renderSys;renderSys=function(){const r=_r.apply(this,arguments);try{if(sysTab!=='status'){RN.open=0;RN.msg='';return r}
  const h=document.querySelector('#sysc .me h3');if(!h)return r;
  if(RN.open){h.outerHTML=rnHtml();const i=document.getElementById('rnin');if(i&&!coarse)setTimeout(()=>{i.focus({preventScroll:true});i.select()},30)}
  else{const b=document.createElement('button');b.className='rnb';b.dataset.rn='open';b.title='Đổi tên ('+(rnCost()?fmt(rnCost())+' vàng':'miễn phí')+')';b.setAttribute('aria-label','Đổi tên');b.textContent='✎';h.appendChild(b)}}catch(e){console.error(e)}return r}}
$('#sysc').addEventListener('click',e=>{const b=e.target.closest('[data-rn]');if(!b)return;e.stopPropagation();const a=b.dataset.rn;
 if(a==='open'){RN.open=1;RN.msg='';sfx('ui')}else if(a==='x'){RN.open=0;RN.msg='';sfx('ui')}else if(a==='ok'){rnDo();return}renderSys()});
$('#sysc').addEventListener('keydown',e=>{if(e.target&&e.target.id==='rnin'){e.stopPropagation();if(e.key==='Enter'){e.preventDefault();rnDo()}else if(e.key==='Escape'){RN.open=0;renderSys()}}});
$('#sysc').addEventListener('keyup',e=>{if(e.target&&e.target.id==='rnin')e.stopPropagation()});
{const st=document.createElement('style');st.textContent=`
.rnb{margin-left:6px;width:26px;height:26px;padding:0;border-radius:8px;border:1px solid #ffd16688;background:#ffd16618;color:#ffe08a;font:700 14px/1 sans-serif;cursor:pointer;vertical-align:middle}
.rnb:hover{background:#ffd16640}
.rnbox{display:flex;flex-direction:column;gap:4px;align-items:stretch;margin:4px 0;min-width:0}
.rnbox input{font:700 15px 'Baloo 2',sans-serif;padding:4px 8px;border-radius:8px;border:1px solid #5fe3ff88;background:#0a1424;color:#fff;min-width:0;width:100%;box-sizing:border-box;touch-action:manipulation}
.rnr{display:flex;gap:6px;justify-content:center;flex-wrap:wrap}.rnr .ibtn{padding:3px 10px;font-size:12px}
.rnm{font-size:11px;color:#ff8a8a;font-style:normal;text-align:center}.rnm.rnn{color:#8fb3c9}`;document.head.appendChild(st)}
