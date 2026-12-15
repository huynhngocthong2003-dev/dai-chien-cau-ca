'use strict';
// ================= GỢI Ý NUÔI GÀ, BÒ, DÊ CHO NGƯỜI MỚI =================
// Bà Tư kể chuyện chuồng gà của bà ngoại; tới gần chuồng cũ thì có lời nhắc; tạp hóa ghi rõ cần gì mới bán con giống.
const hintOn=()=>{S.hint=S.hint||{};return S.hint};
{const f=talkNpc;talkNpc=function(n){if(n.k!=='batu'||!S)return f(n);const H=hintOn(),R=S.rel.batu,it=selItem();
 const gift=it&&ITEMS[it.id]&&!['tool','place','special','chick'].includes(ITEMS[it.id].t);if(gift&&R.met)return f(n);
 let L=null;
 if(!S.coop.ok&&!H.coop1){H.coop1=1;L=['À, chuồng gà sau vườn là của bà ngoại con đó. Mục hết rồi.','Con kiếm 30 gỗ với 300đ sửa lại đi. Gỗ thì lấy rìu chặt cành khô, gốc cây.','Sửa xong ghé đây, bà bán gà con cho. Gà lớn đẻ trứng mỗi sáng, bán cũng được giá.']}
 else if(S.coop.ok&&!S.coop.ch.length&&!H.coop2){H.coop2=1;L=['Chuồng gà sửa rồi hả? Giỏi quá!','Gà con bà bán 300đ một con, coi ở mục Chăn nuôi nha.','Nhớ để cỏ trong máng, gà no mới đẻ.']}
 else if(S.coop.ok&&S.coop.ch.length&&!barnB()&&!H.barn&&S.days>=7){H.barn=1;L=['Nuôi gà quen tay rồi thì xây thêm chuồng bò dê.','Mở Bảng thiết kế trong vườn mà xây. Có chuồng rồi bà bán bê con, dê con cho.']}
 if(!L)return f(n);n.dir=Math.abs(S.px-n.x)>Math.abs(S.py-n.y)?(S.px<n.x?2:3):(S.py<n.y?1:0);
 if(!R.met){R.met=1;R.pts+=20;R.talk=S.days;L=['Ồ, con là người mới về ở khu vườn cũ phải không? Bà là Bà Tư, bán tạp hóa trong làng.',...L]}
 return ui.say('batu',L,'happy')}}
// tới gần chuồng gà cũ lần đầu
{const f=update;update=function(dt){f(dt);if(mode!=='play'||G.pause||!S||S.map!=='farm'||S.coop.ok)return;const H=hintOn();if(H.near)return;
 const sp=G.maps.farm.spots.find(s=>s.k==='coop');if(sp&&Math.hypot(sp.x+.5-S.px,sp.y+.5-S.py)<2.6){H.near=1;toast('Chuồng gà cũ của bà ngoại. Đứng ở cửa bấm nút tay để sửa lại.')}}}
// tạp hóa, mục Chăn nuôi: ghi rõ cần gì thì mới có con giống
{const f=PANELS.shop;PANELS.shop=()=>{const r=f();if(PNtab!==2||S.coop.ok)return r;const old='<p class="dim">Xây Chuồng bò dê thì có thể mua bê, dê con.</p>';
 r[1]=r[1].includes(old)?r[1].replace(old,'<p class="dim">Sửa chuồng gà cũ trong vườn (30 gỗ, 300đ) thì có gà con. Xây Chuồng bò dê thì có bê, dê con.</p>'):r[1].replace('<div class="cols">','<p class="dim">Sửa chuồng gà cũ trong vườn (30 gỗ, 300đ) thì có gà con.</p><div class="cols">');return r}}
