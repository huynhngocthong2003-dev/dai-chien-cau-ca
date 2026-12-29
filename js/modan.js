'use strict';
// ================= MỞ DẦN TÍNH NĂNG 5 NGÀY ĐẦU (người chơi mới) =================
// Ngày 1 vườn và làng; mỗi sáng mở thêm một phần. Bản lưu cũ (chưa có S.ul) mở hết ngay. Sổ tay › Cài đặt có nút mở hết.
const UL={nui:[2,'Núi và hầm mỏ'],bep:[2,'Bếp nấu ăn'],hoang:[3,'Miền Hoang, bến thuyền và biển'],xom:[4,'Xóm Mới'],build:[4,'Bảng thiết kế nhà'],pho:[5,'Phố Phú An, xe buýt'],net:[5,'Chơi mạng, bạn bè']};
const ulDay=()=>(S&&S.days|0)+1;
const ulOn=k=>!S||S.ul==='all'||!UL[k]||ulDay()>=UL[k][0];
const ulMsg=k=>UL[k][1]+' mở từ ngày '+UL[k][0]+'. Hôm nay là ngày '+ulDay()+'.';
const ulNew=d=>Object.keys(UL).filter(k=>UL[k][0]===d).map(k=>UL[k][1]);
const ulAllOpen=()=>S.ul==='all'||ulDay()>=5;
['newGame','loadGame'].forEach(fn=>{const f=window[fn];window[fn]=function(...a){const r=f.apply(this,a);if(S&&r!==false){if(fn==='newGame')S.ul=0;else if(S.ul===undefined)S.ul='all'}return r}});
// chặn đi vào vùng chưa mở: lùi lại một bước
function ulBack(){const d=S.dir|0;if(d===0)S.py-=.7;else if(d===1)S.py+=.7;else if(d===2)S.px+=.7;else S.px-=.7}
{const f=goMap;goMap=function(id,x,y){if(!ulOn(id)&&S.map!==id){ulBack();toast(ulMsg(id));sfx('no');return}return f.apply(this,arguments)}}
{const f=movePlayer;movePlayer=function(dt){const m0=S.map,x0=S.px,y0=S.py;f(dt);if(S.map!==m0&&!ulOn(S.map)){const k=S.map;S.map=m0;S.px=x0;S.py=y0;ulBack();initNpcs();toast(ulMsg(k))}}}
// bảng chưa mở
for(const[p,k]of[['bep','bep'],['build','build'],['site','build'],['benxe','pho'],['net','net'],['bb','net']]){const f=PANELS[p];if(!f)continue;
 PANELS[p]=(...a)=>ulOn(k)?f(...a):['Chưa mở',`<p class="dim">${ulMsg(k)}</p><p class="dim">Muốn mở hết ngay: Sổ tay › Cài đặt › Mở hết tính năng.</p>`]}
// bản đồ: ẩn vùng chưa mở
{const f=ddTabs;ddTabs=function(){return f().filter(a=>ulOn(a[0]))}}
// nút góc trái chưa mở thì ẩn
{const f=hudU;hudU=function(){f();for(const[o,k]of[['build','build'],['net','net'],['bb','net']]){const b=document.querySelector(`#hbtn [data-o="${o}"]`);if(b){const h=!ulOn(k);if(b.hidden!==h)b.hidden=h}}}}
// Sổ tay: báo hôm nay mở gì, mai mở gì; nút mở hết
{const f=PANELS.book;PANELS.book=()=>{const r=f();if(!S||ulAllOpen())return r;
 if(PNtab===0){const t=ulNew(ulDay()+1);if(t.length)r[1]=r[1].replace('</p>',` · Mai mở: <b>${t.join(', ')}</b>.</p>`)}
 if(PNtab===4)r[1]=r[1].replace('<button class="sb" data-savenow>','<button class="sb" data-ulall>Mở hết tính năng</button><button class="sb" data-savenow>');return r}}
$('#pn').addEventListener('click',e=>{if(!e.target.closest('[data-ulall]'))return;e.stopPropagation();S.ul='all';save();toast('Đã mở hết tính năng.','lv');sfx('lv');ui.draw()},true);
// sáng ra báo phần mới mở
{const f=sleep;sleep=function(...a){const d0=ulDay(),r=f.apply(this,a);try{if(S.ul!=='all'&&ulDay()>d0){const t=ulNew(ulDay());if(t.length)setTimeout(()=>toast('Hôm nay mở: '+t.join(', ')+'.','lv'),1500)}}catch(e){}return r}}
