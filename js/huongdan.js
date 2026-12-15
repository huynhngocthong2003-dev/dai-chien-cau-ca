'use strict';
// ================= HƯỚNG DẪN CHƠI CHO NGƯỜI MỚI =================
// Thẻ nhiệm vụ nhỏ góc trái, từng bước tự xong khi làm đúng; mũi tên chỉ chỗ cần tới; ô đồ cần chọn nhấp nháy.
// Xem lại: Sổ tay › Cài đặt › Cách chơi.
const HD_TOUCH=matchMedia('(pointer:coarse)').matches;
const hdSp=(m,k)=>m&&m.spots&&m.spots.find(s=>s.k===k);
const HD=[
 {t:HD_TOUCH?'Kéo vòng tròn ở góc trái để đi lại.':'Đi lại bằng phím mũi tên hoặc W A S D.',ok:b=>b.walk>=3},
 {t:'Chọn Cuốc, quay mặt vào bãi cỏ trống rồi bấm '+(HD_TOUCH?'nút tay':'phím Space')+' để cuốc đất.',it:'cuoc',act:1,ok:b=>S.st.till>b.till},
 {t:'Chọn Hạt rau muống, quay mặt vào ô vừa cuốc để gieo.',it:'h_raumuong',act:1,ok:b=>S.st.plant>b.plant},
 {t:'Chọn Bình tưới, tưới ô vừa gieo. Cây cần nước mỗi ngày, trời mưa thì khỏi.',it:'binh',act:1,ok:b=>S.st.water>b.water},
 {t:'Bình hết nước thì cầm bình, đứng trước giếng mà múc.',it:'binh',act:1,go:()=>S.map==='farm'&&hdSp(curMap(),'well'),ok:b=>S.water>b.w0,skip:1},
 {t:'Mở Sổ tay ở góc trên: việc nên làm, lịch mùa, người trong làng.',hb:'book',ok:b=>b.book},
 {t:'Muốn bán, bỏ đồ vào Thùng gỗ cạnh nhà. Tiền về vào sáng hôm sau.',go:()=>S.map==='farm'&&hdSp(curMap(),'crate'),ok:b=>b.crate,skip:1},
 {t:'Theo đường đất sang phải vào Làng Sen Hạ, chào Bà Tư ở tiệm tạp hóa (mở 8 giờ).',go:()=>{const m=curMap();if(S.map==='farm')return{x:m.exits[0].x0,y:14.5,edge:1};const n=G.npc.batu;if(!n)return null;const nm=n.map||'lang';if(S.map===nm)return n.hid?null:{x:n.x-.5,y:n.y-1.3};if(S.map==='lang')return hdSp(m,'shop');return null},ok:()=>S.rel.batu&&S.rel.batu.met},
 {t:'Từ 18:00 về nhà lên giường ngủ để sang ngày mới, game tự lưu. Ban đêm coi chừng kẻ trộm.',go:()=>{const m=curMap();if(S.map==='lang')return{x:0,y:14.5,edge:1};if(S.map==='farm'){const d=typeof homeDoor==='function'&&homeDoor();return d||hdSp(m,'bed')}if(m&&m.home)return hdSp(m,'bed')||null;return null},ok:b=>S.days>b.days}];
function hdBase(){const H=S.hd;H.base={walk:0,till:S.st.till||0,plant:S.st.plant||0,water:S.st.water||0,w0:S.water,days:S.days,book:0,crate:0};H.lp=[S.px,S.py,S.map]}
function hdStart(){S.hd={b:0};hdBase()}
['newGame','loadGame'].forEach(fn=>{const f=window[fn];window[fn]=function(...a){const r=f.apply(this,a);if(S&&r!==false){if(fn==='newGame')hdStart();else if(!S.hd)S.hd={done:1};else if(!S.hd.done&&!S.hd.base)hdBase()}return r}});
const hdOn=()=>S&&S.hd&&!S.hd.done&&mode==='play';
function hdNext(){const H=S.hd;H.b++;sfx('lv');if(H.b>=HD.length){H.done=1;toast('Xong phần hướng dẫn! Xem lại ở Sổ tay › Cài đặt › Cách chơi.','lv');save()}else hdBase();hdCard()}
function hdStop(){S.hd.done=1;hdCard();toast('Đã tắt hướng dẫn. Bật lại ở Sổ tay › Cài đặt.')}
// thẻ
const hdEl=document.createElement('div');hdEl.id='hdq';hdEl.className='wood';hdEl.hidden=true;document.body.appendChild(hdEl);
{const st=document.createElement('style');st.textContent=`
#hdq{position:fixed;top:8px;padding:5px 9px 6px;z-index:6;font-size:13px;line-height:1.28;color:#3a1e0c}
#hdq .h{display:flex;align-items:center;gap:6px;font-weight:700;color:#8a4e22;font-size:11px;margin-bottom:1px}
#hdq .h span{flex:1}#hdq .h i{display:block;width:44px;height:4px;background:#c89a5a}#hdq .h i b{display:block;height:100%;background:#5a9a3a}
#hdq button{padding:0 7px;font-size:11px;line-height:17px;min-height:0}
.hs.hdl,.wb.hdl,#actb.hdl{animation:hdp 1s infinite}
@keyframes hdp{0%,100%{box-shadow:0 0 0 2px #ffcc33}50%{box-shadow:0 0 0 5px #ffe680,0 0 12px #fff2a0}}
@media (max-height:430px){#hdq{font-size:12px;top:6px}}
body.hdon #toasts{top:84px}`;document.head.appendChild(st)}
function hdCard(){if(!hdOn()){hdEl.hidden=true;hdHl(null);return}const H=S.hd,s=HD[H.b];
 hdEl.innerHTML=`<div class="h"><span>Hướng dẫn ${H.b+1}/${HD.length}</span><i><b style="width:${H.b/HD.length*100}%"></b></i>${s.skip?'<button class="sb" data-hdn>Tiếp</button>':''}<button class="sb alt" data-hdx>Bỏ qua</button></div>${esc(s.t)}`;hdPos()}
// đặt thẻ vào khoảng trống giữa nút góc trái và đồng hồ
function hdPos(){const a=$('#hbtn'),c=$('#clock');if(!a||!c)return;const L=a.getBoundingClientRect().right+8,R=c.getBoundingClientRect().left-8,w=Math.min(380,R-L);hdEl.style.width=w+'px';hdEl.style.left=(L+(R-L-w)/2)+'px'}
addEventListener('resize',()=>{if(!hdEl.hidden)hdPos()});
hdEl.addEventListener('click',e=>{const t=e.target.closest('button');if(!t||!hdOn())return;sfx('ui');if('hdn' in t.dataset)hdNext();else if('hdx' in t.dataset)ui.confirm('Tắt phần hướng dẫn?',hdStop)});
// làm nổi ô đồ / nút cần bấm
let HDL='';function hdHl(s){const k=s?[s.it||'',s.hb||'',s.act?1:0,S.inv.map(x=>x&&x.id).join()].join('|'):'';if(k===HDL)return;HDL=k;
 document.querySelectorAll('.hdl').forEach(e=>e.classList.remove('hdl'));if(!s)return;
 if(s.it){const i=S.inv.findIndex(x=>x&&x.id===s.it);const el=document.querySelector(`#hot .hs[data-i="${i}"]`);if(el&&i<10)el.classList.add('hdl')}
 if(s.hb){const el=document.querySelector(`#hbtn [data-o="${s.hb}"]`);if(el)el.classList.add('hdl')}
 if(s.act&&HD_TOUCH){const el=$('#actb');if(el)el.classList.add('hdl')}}
// theo dõi mỗi khung
let HDK='';
{const f=update;update=function(dt){f(dt);if(!S)return;const vis=hdOn()&&!PN&&!G.pause&&$('#dlg').hidden;
 document.body.classList.toggle('hdon',vis);if(!vis){if(!hdEl.hidden){hdEl.hidden=true;hdHl(null)}if(hdOn()&&PN){const b=S.hd.base;if(b){if(PN==='book')b.book=1;if(PN==='crate')b.crate=1}}return}
 const H=S.hd,s=HD[H.b],b=H.base;if(!b)hdBase();
 if(H.lp[2]===S.map){b.walk+=Math.hypot(S.px-H.lp[0],S.py-H.lp[1])}H.lp=[S.px,S.py,S.map];
 const k=H.b+'|'+H.done;if(hdEl.hidden||k!==HDK){HDK=k;hdCard();hdEl.hidden=false}hdHl(s);if(((G.t*4)|0)!==hdPos.k){hdPos.k=(G.t*4)|0;hdPos()}
 if(s.ok(H.base))hdNext()}}
// mũi tên chỉ chỗ
{const f=extraDraw;extraDraw=function(D,m){f(D,m);if(!hdOn()||G.pause)return;const s=HD[S.hd.b];if(!s.go)return;const T=s.go();if(!T)return;
 const tx=T.x+.5,ty=T.y+.5;D.push([999,9,x=>{const bob=Math.sin(G.t*5)*2,d=Math.hypot(tx-S.px,ty-S.py);
  const arrow=(X,Y,a)=>{x.save();x.translate(X,Y);x.rotate(a);x.fillStyle='#3a1e0c';x.beginPath();x.moveTo(7,0);x.lineTo(-5,-7);x.lineTo(-2,0);x.lineTo(-5,7);x.closePath();x.fill();
   x.fillStyle='#ffd84a';x.beginPath();x.moveTo(5,0);x.lineTo(-3,-5);x.lineTo(-.5,0);x.lineTo(-3,5);x.closePath();x.fill();x.restore()};
  if(!T.edge||d<4)arrow(tx*16,(T.y-.4)*16+bob,Math.PI/2);
  if(d>2.5){const a=Math.atan2(ty-S.py,tx-S.px);arrow(S.px*16+Math.cos(a)*(20+bob),(S.py-.6)*16+Math.sin(a)*(20+bob),a)}}])}}
// Sổ tay › Cài đặt: Cách chơi
{const f=PANELS.book;PANELS.book=()=>{const r=f();if(PNtab===4)r[1]=r[1].replace('<button class="sb" data-savenow>','<button class="sb" data-o2="cachchoi">Cách chơi</button><button class="sb" data-savenow>');return r}}
const HOW=[['hand',HD_TOUCH?'Nút tay: dùng đồ đang cầm, nói chuyện, mở cửa.':'Space / E: dùng đồ, nói chuyện. I: túi. N: sổ tay. B: xây.'],
 ['cuoc','Cuốc đất, gieo hạt, tưới mỗi ngày. Chín thì bấm để hái.'],['binh','Hết nước: đứng trước giếng, sông, ao mà múc.'],
 ['bolt','Làm gì cũng mất sức. Ăn để hồi, ngủ để đầy lại.'],['coin','Bán: bỏ vào thùng gỗ. Tiền về sáng hôm sau.'],
 ['cau','Câu cá: giữ để lấy đà, thả để quăng, cá cắn thì bấm nhanh.'],['book','Sổ tay: việc nên làm, lịch mùa, mức thân với dân làng.'],
 ['star','Mỗi mùa '+DAYS_PER_SEASON+' ngày. Cây trái mùa sẽ héo khi sang mùa.']];
PANELS.cachchoi=()=>['Cách chơi',`<div class="cols">${HOW.map(([i,t])=>`<div class="sr">${img(i)}<div><small style="font-size:12.5px">${esc(t)}</small></div></div>`).join('')}</div><div class="row c"><button class="sb" data-hdre>Chơi lại hướng dẫn</button></div>`,1];
$('#pn').addEventListener('click',e=>{const t=e.target.closest('button');if(!t)return;
 if(t.dataset.o2){ui.open(t.dataset.o2);return}
 if('hdre' in t.dataset){ui.close();hdStart();HDK='';toast('Bắt đầu lại phần hướng dẫn.')}});
