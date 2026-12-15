'use strict';
// ================= THANH CÔNG CỤ: NÚT TÚI ĐỒ, NHẤN GIỮ ĐỂ THẢ ĐỒ, RƯƠNG GỖ TRONG MỤC CHẾ TẠO =================
// 1) Rương gỗ có ngay trong mục "Chế tạo" của Túi đồ (vẫn làm được ở Bảng thiết kế > Khối xây).
//    Cầm rương, chạm ô trống để đặt ra ngoài; chạm vào rương để cất / lấy đồ.
if(!RECIPES.some(r=>r.id==='ruonggo'))RECIPES.unshift({id:'ruonggo',n:'Rương gỗ',out:['ruonggo',1],need:{go:12},lv:['farm',0],
 d:'Cầm rương, chạm ô trống để đặt ra ngoài. Chạm rương để cất / lấy đồ.'});
// rương chứa được 18 ô (rương cũ 9 ô tự nới thêm, đồ bên trong giữ nguyên)
{const f=PANELS.rg;PANELS.rg=()=>{const R=G.rg,o=R&&R.m.obj[R.k];if(o){o.it=o.it||[];while(o.it.length<18)o.it.push(null)}return f()}}

// 2) Nút Túi đồ nằm ngay trên thanh công cụ (cuối dãy ô)
{const css=document.createElement('style');css.textContent=`
#hot .hbg{position:relative;width:46px;height:46px;margin-left:5px;background:#f2d9a4;border:2px solid #3a1e0c;display:grid;place-items:center;
 box-shadow:inset 0 0 0 2px #c4823e,inset 0 -5px 0 #d8b070;cursor:pointer}
#hot .hbg:active{transform:translateY(1px)}
#hot .hs{-webkit-touch-callout:none;-webkit-user-select:none;user-select:none}
#hot .hs.hold{border-color:#e83a1a;box-shadow:0 0 0 2px #e83a1a;animation:hbHold .55s linear}
@keyframes hbHold{from{box-shadow:0 0 0 0 #e83a1a}to{box-shadow:0 0 0 3px #e83a1a}}
#pn .bagrc .rc small{display:none}
#pn .bagrc .rc{padding:2px 4px;min-height:0;gap:6px}#pn .bagrc .rc>div{display:flex;align-items:center;gap:8px;flex-wrap:wrap}#pn .bagrc .rc b{white-space:nowrap}#pn .bagrc .rc .pi{width:22px;height:22px}#pn .bagrc .sb{padding:3px 10px}
@media (pointer:coarse) and (max-width:900px){#hot .hbg{width:38px;height:38px;margin-left:3px}#hot .hbg .pi{width:26px;height:26px}}`;
 document.head.appendChild(css)}
function hotBagBtn(){const h=document.getElementById('hot');if(h&&!h.querySelector('.hbg'))h.insertAdjacentHTML('beforeend',`<button class="hbg" data-o="bag" title="Túi đồ (I)">${img('bag')}</button>`)}
{const f=buildHud;buildHud=function(...a){const r=f.apply(this,a);try{hotBagBtn()}catch(e){}return r}}
try{hotBagBtn()}catch(e){}
// danh sách chế tạo trong túi gọn lại (ẩn dòng mô tả) để bảng không phải cuộn
{const f=PANELS.bag;PANELS.bag=()=>{const r=f();r[1]=r[1].replace('<div><h4>Chế tạo</h4>','<div class="bagrc"><h4>Chế tạo</h4>');return r}}

// 3) Nhấn giữ một ô trên thanh công cụ ~0,5 giây để thả món đó xuống đất (không mất, đi ngang qua nhặt lại; công cụ thì không thả)
{let T=null,x0=0,y0=0;
 const stop=()=>{if(T){clearTimeout(T);T=null}document.querySelectorAll('#hot .hs.hold').forEach(el=>el.classList.remove('hold'))};
 document.addEventListener('pointerdown',e=>{const h=e.target&&e.target.closest&&e.target.closest('#hot .hs');if(!h)return;
  if(typeof mode!=='undefined'&&mode!=='play')return;if(PN||!S)return;
  const i=+h.dataset.i;if(!S.inv[i])return;stop();x0=e.clientX;y0=e.clientY;h.classList.add('hold');
  T=setTimeout(()=>{T=null;h.classList.remove('hold');const s=S.inv[i];if(!s)return;const it=ITEMS[s.id]||{};
   if(it.t==='tool'){toast('Không thả được công cụ.');sfx('no');return}
   if(navigator.vibrate)try{navigator.vibrate(30)}catch(_){}
   const nm=it.n||s.id;S.inv[i]=null;dropItem(s.id,s.n);toast('Đã thả '+nm.toLowerCase()+(s.n>1?' ×'+s.n:'')+' xuống đất. Đi ngang qua là nhặt lại.')},550)},true);
 document.addEventListener('pointermove',e=>{if(T&&Math.hypot(e.clientX-x0,e.clientY-y0)>12)stop()},true);
 ['pointerup','pointercancel'].forEach(ev=>document.addEventListener(ev,stop,true));
 document.addEventListener('contextmenu',e=>{if(e.target&&e.target.closest&&e.target.closest('#hot'))e.preventDefault()},true)}
