'use strict';
// ================= LÁ THƯ THỨ HAI CỦA BÀ · BỘ SƯU TẬP · KẾT =================
Object.assign(ITEMS,{tuongsen:{n:'Tượng Sen Vàng',t:'place',price:0}});Object.assign(SOLID_OBJ,{tuongsen:1});
function endInit(){S.end=S.end||{told:0,nhang:0,last:-1,seen:0};S.got=S.got||{};S.earn=S.earn||0;
 for(const s of S.inv)if(s)S.got[s.id]=1;for(const k in S.fishSeen||{})S.got[k]=1}
for(const fn of['newGame','loadGame']){const f=window[fn];window[fn]=function(...a){const r=f.apply(this,a);if(S)endInit();return r}}
{const f=addItem;addItem=function(id,n){const r=f(id,n);if(r&&S&&S.got)S.got[id]=1;return r}}
{const f=sleep;sleep=function(...a){const r=f.apply(this,a);endInit();if(S.summary)S.earn+=S.summary.total||0;
 if(S.year>=3&&!S.end.told&&S.summary){S.end.told=1;S.summary.notes.push('Cụ Đồ nhắn: bà ngoại có gửi lão một lá thư, dặn đầu năm thứ ba mới trao cho cháu. Ghé Đình gặp lão nhé.')}return r}}

// chấm điểm theo những gì người chơi đã gây dựng
function evalFarm(){const L=[];let s=0;const add=(ok,n,t)=>{L.push([t,ok?n:0,n]);if(ok)s+=n};
 add(S.earn>=50000,1,'Bán được 50.000đ');add(S.earn>=200000,1,'Bán được 200.000đ');
 add(S.bund.done.length>=2,1,'Dâng 2 mâm lễ ở Đình');add(S.bund.done.length>=4,1,'Dâng đủ 4 mâm lễ');
 const h8=Object.keys(NPCS).filter(k=>hearts(k)>=8).length;add(h8>=3,1,'Thân 8 tim với 3 người');add(h8>=5,1,'Thân 8 tim với cả làng');
 add(S.soc&&S.soc.spouse,1,'Lập gia đình');add(Object.keys(S.fishSeen).length>=8,1,'Câu được 8 loài cá');
 add(S.mine&&S.mine.max>=40,1,'Xuống tới đáy Hang Đá');add(Object.keys(S.cooked||{}).length>=6,1,'Nấu 6 món khác nhau');
 const sk=Object.keys(S.skills).reduce((a,k)=>a+skLv(k),0);add(sk>=25,1,'Tổng cấp kỹ năng 25');add(sk>=35,1,'Tổng cấp kỹ năng 35');
 add(S.wild&&S.wild.found>=5,1,'Mở 5 rương cổ ở Miền Hoang');add(Object.keys(S.fest||{}).filter(k=>/^y\d+s\d$/.test(k)).length>=4,1,'Dự đủ 4 lễ hội');
 add(S.bld.filter(b=>b.st==='done').length>=3,1,'Dựng 3 công trình');
 return{s,L,nh:s>=12?4:s>=8?3:s>=4?2:1}}
const LETTER2={1:['Cháu thương,','Nếu cháu đọc được thư này, nghĩa là cháu đã ở lại vườn hai năm. Vậy là bà vui rồi.','Đất không vội. Cứ từ từ nha cháu.','Thương cháu, Bà ngoại.'],
 2:['Cháu thương,','Hai năm rồi. Bà nghe gió kể khu vườn đã xanh lại một góc.','Còn nhiều việc lắm, nhưng cháu đã bắt đầu, vậy là đủ.','Thương cháu, Bà ngoại.'],
 3:['Cháu thương,','Hai năm rồi. Bà đoán vườn mình giờ đã xanh, làng mình đã quen mặt cháu.','Cháu làm được nhiều hơn bà nghĩ. Bà tự hào lắm.','Thương cháu, Bà ngoại.'],
 4:['Cháu thương,','Hai năm rồi. Bà biết mà: vườn xanh, Đình sáng đèn, làng mình có thêm một người thương.','Cháu đã làm điều bà chưa làm kịp. Từ nay khu vườn là nhà, không phải chỗ trốn nữa.','Bà để lại cho cháu bức tượng sen vàng của ông ngoại. Đặt ở chỗ nào cháu thấy đẹp nhất nhé.','Thương cháu thật nhiều, Bà ngoại.']};
{const f=talkNpc;talkNpc=function(n){endInit();if(n.k==='cudo'&&S.end.told&&S.end.nhang<4&&S.end.last!==S.days){const E=evalFarm();S.end.last=S.days;const first=!S.end.nhang;
 const intro=first?['Lão giữ lá thư này hai năm rồi. Bà ngoại cháu dặn: đầu năm thứ ba mới được đưa.','Đọc đi cháu. Lão sẽ thắp nhang lên bàn thờ Đình thay lời của bả.']:['Cháu muốn lão xem lại vườn tược hả? Để lão thắp nhang lần nữa.'];
 G.dlgAfter=()=>{if(E.nh<=S.end.nhang&&!first){ui.say('cudo',['Lão thấy vẫn như lần trước. Cháu cứ làm tiếp, năm sau lão xem lại.']);return}
  S.end.nhang=Math.max(S.end.nhang,E.nh);ui.letter(LETTER2[E.nh],()=>{if(E.nh>=4&&!S.end.statue){S.end.statue=1;addItem('tuongsen',1);toast('Nhận Tượng Sen Vàng!','lv')}sfx('lv');ui.open('ket')})};return ui.say('cudo',intro,'happy',1)}
 return f(n)}}
// gọi tiếp sau khi hộp thoại đóng
{const f=ui.say;ui.say=function(...a){f.apply(this,a);const box=$('#dlg'),nx=G.dlgNext;if(!nx)return;const after=G.dlgAfter;G.dlgAfter=null;if(!after)return;
 const wrap=()=>{nx();if(box.hidden){after()}};box.onclick=wrap;G.dlgNext=wrap}}
PANELS.ket=()=>{const E=evalFarm();const nh=Array.from({length:4},(_,i)=>`<i class="nh${i<S.end.nhang?' on':''}"></i>`).join('');
 return['Bàn thờ Đình',`<div class="nhr">${nh}</div><p class="c"><b>${S.end.nhang} nén nhang sáng</b></p><div class="cols ev2">${E.L.map(([t,a,b])=>`<div class="gl${a?'':' no'}">${img(a?'star':'lock','sm')}${esc(t)}</div>`).join('')}</div><p class="dim hint">${S.end.nhang>=4?'Vườn Quê trọn vẹn. Cảm ơn bạn đã về làng. Khu vườn vẫn ở đây, chơi tiếp bao lâu cũng được.':'Làm thêm rồi gặp Cụ Đồ ở Đình để thắp thêm nhang (mỗi ngày một lần).'}</p>`,1]};
// lư hương trước Đình
{const f=extraDraw;extraDraw=function(D,m){f(D,m);if(m.id!=='lang'||!S.end||!S.end.nhang)return;const X=LX(27)*16+4,Y=8*16+8;D.push([8.9,9,x=>{P(x,X,Y,8,6,'#8a6a2a');P(x,X-1,Y,10,2,'#c8a040');P(x,X+1,Y+6,2,2,'#5a4a1a');P(x,X+5,Y+6,2,2,'#5a4a1a');
 for(let i=0;i<S.end.nhang;i++){const sx=X+1+i*2;P(x,sx,Y-7,1,7,'#a8302a');P(x,sx,Y-8,1,1,'#ff8a3a');const t=(G.t*.5+i*.27)%1;x.globalAlpha=.5*(1-t);P(x,sx+Math.round(Math.sin(t*6+i)*2),Y-10-t*14|0,1,2,'#e8e8e8');x.globalAlpha=1}}])}}
// tượng sen vàng
{const f=objSprite;objSprite=function(k,v=0){if(k!=='tuongsen')return f(k,v);if(OBJC.tuongsen)return OBJC.tuongsen;const[c,x]=mkCv(16,26);
 P(x,2,21,12,5,'#7a7a82');P(x,3,21,10,1,'#a8a8b0');P(x,4,18,8,3,'#c8a040');for(const[a,b,w,h]of[[2,10,4,8],[10,10,4,8],[5,6,6,12],[6,3,4,5]]){P(x,a,b,w,h,'#e8c040');P(x,a,b,1,h,'#fff0a0')}P(x,7,1,2,3,'#fff0a0');P(x,7,12,2,6,'#c89020');
 return OBJC.tuongsen={c:outline(c),ox:-1,oy:-11}}}
{const f=drawIcon;drawIcon=function(x,k,X,Y,Sz){if(k==='trau'){x.save();x.translate(X,Y);x.scale(Sz/16,Sz/16);const p=(a,b,w,h,c)=>P(x,a,b,w,h,c);
  p(1,10,14,4,'#c8202a');p(2,10,12,1,'#e85a4a');p(2,14,12,1,'#8a1a1a');p(3,4,4,6,'#3a8a2a');p(4,5,2,4,'#6ac04a');p(9,5,5,5,'#5aa83c');p(10,4,3,2,'#a8d870');p(7,6,2,4,'#e8c040');p(7,5,2,1,'#fff0a0');x.restore();return}
 if(k==='tuongsen'){const s=objSprite('tuongsen');x.save();x.translate(X,Y);const sc=Sz/26;x.scale(sc,sc);x.drawImage(s.c,4,-1);x.restore();return}return f(x,k,X,Y,Sz)}}

// ---- tab Sưu tập trong Sổ tay
const COLL=[['Nông sản',()=>Object.keys(CROPS)],['Cá',()=>Object.keys(FISH)],['Khoáng',()=>['quangdong','quangsat','quangvang','than','thachanh','ngoclam','hongngoc','kimcuong'].filter(k=>ITEMS[k])],['Món ăn',()=>Object.keys(DISH)]];
{const f=PANELS.book;PANELS.book=()=>{if(PNtab!==5){const r=f();r[1]=r[1].replace('</div>','<button data-tab="5">Sưu tập</button></div>');return r}
 const save=PNtab;PNtab=0;const r=f();PNtab=save;endInit();const bar=r[1].slice(0,r[1].indexOf('</div>')).replace(' class="on"',' class=""');
 let tot=0,got=0;const body=COLL.map(([t,fn])=>{const L=fn();tot+=L.length;return`<div class="clr"><b>${t}</b><div>${L.map(k=>{const ok=S.got[k];if(ok)got++;return`<span class="ci${ok?'':' no'}" title="${ok?esc(ITEMS[k].n):'???'}">${img(k,'sm')}</span>`}).join('')}</div></div>`}).join('');
 r[1]=bar+'<button class="on" data-tab="5">Sưu tập</button></div>'+body+`<p class="dim">Đã có ${got}/${tot}.</p>`;return r}}
GOALS.push({k:'bep',n:'Làm Bếp củi và nấu một món',t:s=>s.cooked&&Object.keys(s.cooked).length>=1},{k:'req',n:'Giúp 3 việc trên Bảng tin làng',t:s=>s.soc&&s.soc.reqDone>=3},
 {k:'muoi',n:'Muối dưa hoặc sên mứt',t:s=>s.got&&Object.keys(s.got).some(k=>/^m[ut]_/.test(k))},{k:'h10',n:'Thân 10 tim với một người',t:s=>Object.values(s.rel).some(r=>r.pts>=2500)},
 {k:'cuoi',n:'Lập gia đình (Mâm trầu cau)',t:s=>s.soc&&s.soc.spouse},{k:'thu2',n:'Đọc lá thư thứ hai của bà (năm 3)',t:s=>s.end&&s.end.nhang>0},{k:'nhang4',n:'Thắp đủ 4 nén nhang ở Đình',t:s=>s.end&&s.end.nhang>=4});
