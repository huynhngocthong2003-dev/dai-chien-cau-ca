'use strict';
// ================= CHỖ VƯỚNG CỦA NGƯỜI CHƠI =================
// 1) Mất dao rựa: Chú Ba rèn lại (lò rèn, thẻ Vũ khí).
// 2) Không biết nung quặng: túi đồ hiện cách dùng của món, lần đầu nhặt quặng có lời chỉ, thêm mục tiêu.
// 3) Màn hình bị đẩy lên khi máy giật hay sau khi gõ chữ: luôn kéo trang về chỗ cũ.

// ---- 1) dao rựa rèn lại
FORGE.unshift({id:'rua',need:{go:5,da:5},gold:150});
ITEMS.rua.d='Vũ khí đầu tiên. Mất thì nhờ Chú Ba rèn lại ở lò rèn (thẻ Vũ khí).';

// ---- 2) cách nung quặng
const HOW_ORE='Nung ra thỏi: làm Lò nung (Bảng thiết kế, Đồ đặt), cầm 5 quặng + 1 than đá chạm lò.';
for(const k of['quangdong','quangsat','quangvang','quangbac','quangbk'])ITEMS[k].d=HOW_ORE;
ITEMS.quangbac.d='Từ tầng 15 Hang Đá. '+HOW_ORE;ITEMS.quangbk.d='Chỉ có ở tầng 35 trở xuống, sâu càng nhiều. '+HOW_ORE;
ITEMS.than.d='Đốt lò nung: mỗi lần nung 5 quặng cần 1 than. Có trong đá quặng, thùng gỗ ở Hang Đá.';
for(const[k,u]of[['thoidong','nâng cấp đồ nghề, rèn Kiếm đồng'],['thoisat','nâng cấp đồ nghề, rèn Kiếm thép'],['thoivang','rèn Kiếm ngọc bích'],['thoibk','rèn Kiếm bạch kim (thêm 1 kim cương)']])if(ITEMS[k])ITEMS[k].d=ITEMS[k].d||'Đem tới lò rèn Chú Ba để '+u+'.';
ITEMS.thoibac.d='Kim loại quý, bán được giá. Ai trong làng cũng thích.';
ITEMS.lonung.d=ITEMS.lonung.d||'Đặt trong vườn. Cầm 5 quặng, có 1 than đá, chạm lò để nung ra thỏi. Lấy rìu để dời lò.';
// túi đồ: hiện thêm dòng cách dùng
{const f=PANELS.bag;PANELS.bag=()=>{const r=f();const it=PNsel>=0&&S.inv[PNsel],I=it&&ITEMS[it.id];
 if(I&&I.d)r[1]=r[1].replace(/(<div class="inf">[\s\S]*?<small>)([\s\S]*?)(<\/small>)/,(m,a,b,c)=>a+esc(I.d)+(b?' · '+b:'')+c);return r}}
{const st=document.createElement('style');st.textContent='#pn .inf small{display:-webkit-box;-webkit-line-clamp:3;-webkit-box-orient:vertical;overflow:hidden;line-height:1.25}';document.head.appendChild(st)}
// lần đầu nhặt quặng: chỉ cách
{const f=addItem;addItem=function(id,n){const r=f(id,n);if(r&&S&&S.st&&SMELT[id]&&!S.st.hintOre&&mode==='play'){S.st.hintOre=1;
  setTimeout(()=>{if(typeof NPCS!=='undefined'&&NPCS.chuba&&!G.dlgNext&&!PN)ui.say('chuba',['Quặng đó phải nung mới ra thỏi nghe con.','Về Bảng thiết kế, thẻ Đồ đặt, làm cái Lò nung quặng: 25 đá, 20 quặng đồng. Đặt ở vườn.','Cầm 5 quặng, trong túi có 1 than đá, chạm vô lò. Vài tiếng sau ra một thỏi.','Có thỏi rồi đem tới chú, chú rèn đồ cho.'],'happy',1);else toast(HOW_ORE)},600)}return r}}
GOALS.push({k:'nungthoi',n:'Làm Lò nung quặng, nung ra một thỏi đồng',t:s=>s.st&&s.st.smelt>=1});

// ---- 3) giữ màn hình đứng yên
{const st=document.createElement('style');st.textContent='html,body{position:fixed;inset:0;overscroll-behavior:none}';document.head.appendChild(st)}
const fixScroll=()=>{if(window.scrollX||window.scrollY)window.scrollTo(0,0);const d=document.documentElement,b=document.body;if(d.scrollTop)d.scrollTop=0;if(b.scrollTop)b.scrollTop=0};
window.addEventListener('scroll',fixScroll,{passive:true});
document.addEventListener('focusout',()=>setTimeout(fixScroll,60));
window.addEventListener('orientationchange',()=>setTimeout(fixScroll,300));
if(window.visualViewport){visualViewport.addEventListener('resize',()=>{if(!document.activeElement||!/INPUT|TEXTAREA/.test(document.activeElement.tagName))fixScroll()})}
setInterval(()=>{if(!document.activeElement||!/INPUT|TEXTAREA/.test(document.activeElement.tagName))fixScroll()},1000);
// ---- chặn lưu khi đang tải bản lưu từ mạng về (robust.js thay save nên khóa phải nằm sau nó)
{const f=save;save=function(...a){if(typeof CL_LOCK!=='undefined'&&CL_LOCK)return;return f.apply(this,a)}}
