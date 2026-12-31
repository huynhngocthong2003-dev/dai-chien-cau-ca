'use strict';
// ================= QUẦY BÁN HÀNG + KHÁCH DẠO LÀNG + TRẢ GIÁ =================
// Xây Quầy bán hàng ở vườn (Bảng thiết kế › Trang trại). Mỗi quầy bày 4 món, người chơi tự đặt giá.
// Giá gợi ý = giá gốc × độ hiếm × nhu cầu hôm nay. Khách dạo quanh làng, ghé vườn xem quầy:
// giá rẻ thì mua ngay, đắt vừa thì đứng chờ trả giá (có người chơi ở vườn), đắt quá thì bỏ đi.
BP.quay={cat:1,n:'Quầy bán hàng',d:'Bày 4 món, tự đặt giá, khách trong làng ghé mua',w:2,h:1,need:{go:30,da:10},gold:300,days:1,obj:'quay',max:3};
SOLID_OBJ.quay=1;

// ---- nhóm hàng, độ hiếm, nhu cầu trong ngày
const QCAT={crop:'rau',fish:'ca',forage:'rung',animal:'trai',meat:'trai',food:'mon',artisan:'mon',heal:'mon',gem:'quy',trangsuc:'quy',loot:'khac',gear:'khac'};
const QCN={khoang:'Khoáng sản',duoc:'Dược liệu',qua:'Trái cây',nong:'Hạt giống, mồi',rau:'Rau củ',ca:'Cá tôm',rung:'Đồ rừng',trai:'Trứng sữa thịt',mon:'Món ngon',quy:'Đồ quý',khac:'Đồ khác'};
// mọi món có giá đều bày được; khoáng sản chỉ thợ rèn mua, thuốc quý chỉ thầy thuốc mua, trái cây thợ làm bánh thích
const QDUOC=/linhchi|sam|nhung|tramhuong|thatdiep|lanhai|namhuong|gunggio|caogung|thuoc|hoamua/,QQUA=/duahau|dautay|sim|mamxoi|hatde|chuoi|cam|xoai|dua|man|oi|nho|tao|le|buoi|chanh/;
const QCAT2={res:'khoang',tile:'khoang',use:'duoc',heal:'duoc',giong:'duoc',seed:'nong',bait:'nong',drink:'mon',place:'khac',junk:'khac',tool:'khac'};
const qCat=id=>{const I=ITEMS[id];if(!I||!(I.price>0))return null;if(QDUOC.test(id)&&I.t!=='seed'&&I.t!=='food')return'duoc';if((I.t==='crop'||I.t==='forage')&&QQUA.test(id))return'qua';return QCAT[I.t]||QCAT2[I.t]||'khac'};
const QSPEC=['khoang','duoc'];
const QRAR=[[0,'Thường',1,'#7a6a50'],[60,'Khá',1.1,'#2e8a2a'],[200,'Hiếm',1.25,'#2a6ac8'],[600,'Quý',1.4,'#a03ac8']];
function qRar(id){const I=ITEMS[id],p=I.price,c=qCat(id);let r=QRAR[0];for(const q of QRAR)if(p>=q[0])r=q;if(c==='quy'&&r[2]<1.25)r=QRAR[2];return r}
const qDay=()=>(S.year||1)*1000+S.season*100+S.day;
function qDem(){if(S.qd&&S.qd.d===qDay())return S.qd;const d=qDay(),cats=['rau','ca','rung','trai','mon','quy','khoang','duoc','qua'],m={};
 cats.forEach((c,i)=>m[c]=Math.round((.85+hash2(d,i,5)*.35)*100)/100);
 const hot=cats[hash2(d,9,1)*cats.length|0];let cold=cats[hash2(d,9,2)*cats.length|0];if(cold===hot)cold=cats[(cats.indexOf(hot)+4)%cats.length];m.nong=1;
 m[hot]=Math.round((1.35+hash2(d,9,3)*.25)*100)/100;m[cold]=Math.round((.65+hash2(d,9,4)*.1)*100)/100;m.khac=1;
 if(S.weather==='mua')m.ca=Math.max(.8,m.ca-.15);
 const pool=Object.keys(ITEMS).filter(k=>qCat(k)===hot&&ITEMS[k].price<1500);const star=pool.length?pool[hash2(d,11,7)*pool.length|0]:null;
 return S.qd={d,m,hot,cold,star}}
// bán ở quầy lời hơn bỏ thùng: giá gợi ý gấp 1,6 lần giá thùng (theo độ hiếm, nhu cầu), không bao giờ dưới 1,3 lần
const QPREM=1.6,QFLOOR=1.3;
function qFair(id){const D=qDem(),c=qCat(id);if(!c)return 0;const p=ITEMS[id].price;let v=p*QPREM*qRar(id)[2]*(D.m[c]||1);if(id===D.star)v*=1.5;return Math.max(1,Math.round(Math.max(v,p*QFLOOR)))}

// ---- dữ liệu quầy
const qInit=()=>{S.quay=S.quay||{};S.khq=S.khq||{};S.qsold=S.qsold||{d:0,n:0,g:0};S.qthue=S.qthue||{}};
// người bán thuê: làm 8:00–16:00, trả công mỗi ngày lúc 8 giờ
const QW=150,QW_H=[8,16],QNV={n:'Cô Út Thắm',look:{skin:'#e8b890',hair:'#2a1a12',shirt:'#3a8a6a',pants:'#2a2a3a',long:1}};
const qThue=id=>{qInit();return S.qthue[id]||(S.qthue[id]={on:0,d:0})};
const qSeller=id=>{const T=qThue(id),h=hour();return T.d===qDay()&&h>=QW_H[0]&&h<QW_H[1]};
const qSelfNear=b=>S.map==='farm'&&Math.hypot(S.px-(b.x+1),S.py-(b.y+1))<5;
function qPay(){const h=hour();if(h<QW_H[0]||h>=QW_H[1])return;for(const b of qStalls()){const T=qThue(b.id);if(!T.on||T.d===qDay())continue;
 if(S.gold<QW){T.on=0;toast('Không đủ tiền trả công, '+QNV.n+' nghỉ bán.');continue}S.gold-=QW;T.d=qDay();toast(QNV.n+' tới quầy bán hàng (công '+QW+'đ).')}}
const qSlots=id=>{qInit();return S.quay[id]||(S.quay[id]=[null,null,null,null])};
const qStalls=()=>(S.bld||[]).filter(b=>b.k==='quay'&&b.st==='done'&&!b.mv);
const qStock=()=>qStalls().reduce((a,b)=>a+qSlots(b.id).filter(Boolean).length,0);
function qSoldAdd(n,g){qInit();if(S.qsold.d!==qDay())S.qsold={d:qDay(),n:0,g:0};S.qsold.n+=n;S.qsold.g+=g;S.st.qban=(S.st.qban||0)+n;S.gold+=g;S.earn=(S.earn||0)+g}

// ---- quầy trên bản đồ: chiếm 2 ô, đứng trước ô nào cũng mở được
{const f=applyBuilt;applyBuilt=function(m){f(m);for(const b of qStalls()){m.solidB.add(key(b.x+1,b.y));
  for(const s of m.spots)if(s.k==='quay'&&s.x===b.x&&s.y===b.y+1)s.id=b.id;m.spots.push({x:b.x+1,y:b.y+1,k:'quay',id:b.id})}}}
{const f=useSpot;useSpot=function(sp){if(sp.k==='quay'){G.qId=sp.id;G.qSel=-1;return ui.open('quay')}return f(sp)}}
{const f=razeDone;razeDone=function(id){const b=S.bld.find(q=>q.id===id);if(b&&b.k==='quay'&&qSlots(id).some(Boolean)){toast('Dọn hàng trên quầy xuống trước đã.');sfx('no');return}return f(id)}}
{const f=objSprite;objSprite=function(k,v=0){if(k!=='quay')return f(k,v);const id='quay|'+ART_SEASON;if(OBJC[id])return OBJC[id];const[c,x]=mkCv(34,44);
 const wd=['#5e3a20','#8a5a32','#b07a46','#d8a468'],T=16;
 // cột
 for(const a of[2,29]){P(x,a,8,3,34,wd[1]);P(x,a,8,1,34,wd[3])}
 // mái vải sọc
 for(let i=0;i<8;i++){P(x,1+i*4,2,4,9,i%2?'#f4ead4':'#d8483a');P(x,1+i*4,2,4,1,i%2?'#ffffff':'#f07060')}
 for(let i=0;i<8;i++){x.fillStyle=i%2?'#f4ead4':'#d8483a';x.beginPath();x.moveTo(1+i*4,11);x.lineTo(3+i*4,14);x.lineTo(5+i*4,11);x.fill()}
 P(x,0,1,34,2,wd[0]);if(ART_SEASON===3)P(x,1,0,32,2,'#f4f8fc');
 // bảng hiệu nhỏ
 P(x,12,15,10,6,'#f4e4c0');P(x,12,15,10,1,wd[0]);P(x,14,17,2,2,'#e8b830');P(x,18,17,2,2,'#e8b830');
 // quầy
 P(x,0,T+10,34,6,wd[2]);P(x,0,T+10,34,1,wd[3]);P(x,0,T+15,34,1,wd[0]);
 P(x,1,T+16,32,11,wd[1]);for(let i=0;i<5;i++)P(x,3+i*7,T+17,1,10,wd[0]);P(x,1,T+26,32,1,wd[0]);
 // thúng tre trên mặt quầy
 for(const a of[2,10,18,26]){P(x,a,T+7,6,3,'#c8a058');P(x,a,T+7,6,1,'#e8c878');P(x,a+1,T+9,4,1,'#8a6a30')}
 return OBJC[id]={c:outline(c),ox:-1,oy:-29}}}
// hàng bày trên mặt quầy
function drawQuayGoods(x,b){const L=qSlots(b.id);L.forEach((s,i)=>{if(!s)return;const X=b.x*16+3+i*8,Y=b.y*16-12;drawIcon(x,s.id,X-1,Y-4,9);if(s.n>1){x.fillStyle='#2a1a10';x.fillRect(X+4,Y+3,4,4);x.fillStyle='#ffe066';x.fillRect(X+5,Y+4,2,2)}})}

// ---- khách
const KH={
 hailai:{n:'Cô Hai Lài',look:{skin:'#e8b088',hair:'#2a1a14',shirt:'#e0884a',pants:'#3a3a5a',bun:1},like:['rau','mon'],gen:1,keo:.6,q:3,
  hi:['Chào con, hôm nay có rau gì tươi không?','Cô đi chợ sớm, ghé coi chút.'],ok:['Ngon nè, cô lấy.','Rau này mà nấu bún thì hết sảy.'],
  dat:['Trời đất, giá gì mắc dữ vậy con?','Thôi, ngoài chợ còn rẻ hơn.'],tra:['Bớt cho cô chút đi con, cô mua hoài mà.','Giá này cao quá, cô trả nhiêu đây nha.'],
  up:['Thôi được, cô thêm chút nữa.','Con khéo nói ghê, cô thêm cho.'],bo:['Thôi cô đi chỗ khác.','Để bữa khác vậy con.'],
  chat:['Quán bún của cô sáng nào cũng đông, rau hết nhanh lắm.','Con trồng rau sạch hông? Khách cô kỹ tính lắm.']},
 tamxe:{n:'Chú Tám Xe Ôm',look:{skin:'#b88058',hair:'#1a1a1a',shirt:'#3a6a9a',pants:'#2a2a2a',hat:1},like:['ca','trai'],gen:1.05,keo:.2,q:2,
  hi:['Lẹ lẹ nghe, chú còn chạy cuốc.','Có gì nhậu được hông?'],ok:['Được, gói lại chú.','Lấy luôn, khỏi nói nhiều.'],
  dat:['Mắc quá, chú chạy cả buổi mới đủ.','Thôi thôi, đắt vậy ai mua.'],tra:['Bớt chút đi, chú vội lắm.','Nhiêu đây được hông, lẹ lên.'],
  up:['Ờ thì thêm chút, lẹ nha.','Rồi rồi, thêm cho.'],bo:['Thôi trễ rồi, chú đi.','Hông kịp, đi đây.'],
  chat:['Chú chở khách lên huyện hoài, nghe nói trên đó đang khan cá.','Đường làng mới tráng nhựa đó, chạy êm re.']},
 bena:{n:'Bé Na',look:{skin:'#f0c8a0',hair:'#3a2418',shirt:'#f0a0c0',pants:'#5a8ac8',long:1},like:['rung','trai'],gen:.9,keo:.1,q:1,
  hi:['Dạ con chào cô chú ạ!','Mẹ cho con tiền đi mua đồ nè.'],ok:['Dạ con mua cái này!','Hihi, mẹ con khen cho coi.'],
  dat:['Dạ... con không đủ tiền ạ.','Mắc quá, mẹ con la.'],tra:['Dạ con chỉ có nhiêu đây thôi...','Bớt cho con xíu được hông ạ?'],
  up:['Dạ con đếm lại còn chút xíu nè.','Con thêm tiền ăn quà vô nè.'],bo:['Dạ thôi con về ạ.','Con về hỏi mẹ đã.'],
  chat:['Con thích hái hoa sim trên đồi lắm.','Ngoại con nói hồi xưa bà của cô trồng dưa hấu ngọt nhất làng đó.']},
 ongsau:{n:'Ông Sáu Râu',look:{skin:'#d8a880',hair:'#e8e8e4',shirt:'#6a4a8a',pants:'#3a3028',beard:1},like:['quy','mon'],gen:1.25,keo:.4,q:2,
  hi:['Ông đi dạo, ghé xem cháu bày gì.','Hàng đẹp thì ông không tiếc tiền.'],ok:['Được, đáng đồng tiền.','Ông lấy, cháu gói cẩn thận nhé.'],
  dat:['Cái giá này... cháu tham quá rồi.','Ông đi chợ cả đời, giá này không được.'],tra:['Ông trả thế này là phải chăng rồi.','Cháu bớt cho ông chút, ông còn quay lại.'],
  up:['Thôi, ông thêm cho cháu vui.','Ừ, coi như ông mừng cháu mở hàng.'],bo:['Thôi, để ông nghĩ thêm.','Không được thì thôi cháu ạ.'],
  chat:['Hồi trẻ ông buôn ngọc dưới phố, đồ thật đồ giả nhìn là biết.','Đình làng sáng đèn lại, ông mừng lắm.']},
 chinam:{n:'Chị Năm Tiệm May',look:{skin:'#eab896',hair:'#5a2a1a',shirt:'#4aa88a',pants:'#6a3a5a',long:1},like:['quy','rung'],gen:1.1,keo:.5,q:2,
  hi:['Chị ghé coi có gì đẹp không nè.','Bày hàng khéo ghê ta.'],ok:['Đẹp quá, chị lấy.','Cái này đúng ý chị luôn.'],
  dat:['Ủa, sao mắc vậy em?','Giá này chị may được cái áo rồi.'],tra:['Bớt cho chị chút, chị giới thiệu khách cho.','Chị trả vầy nha em.'],
  up:['Thôi chị thêm, tại thích quá.','Ờ thì nhích chút cho em.'],bo:['Thôi chị về đây.','Không được thì thôi nha.'],
  chat:['Mùa cưới tới rồi, ai cũng đặt may áo dài.','Tiệm chị cần hoa tươi chưng, em có trồng hông?']},
 anhtu:{n:'Anh Tư Thợ Hồ',look:{skin:'#a8744a',hair:'#2a2420',shirt:'#c8a040',pants:'#4a4a3a',hat:1},like:['mon','trai'],gen:1,keo:.3,q:3,
  hi:['Đói bụng quá, có gì ăn liền không?','Nghỉ trưa ghé chút nè.'],ok:['Được, lấy.','Vậy là có sức xây tiếp rồi.'],
  dat:['Mắc quá, lương thợ hồ có nhiêu đâu.','Thôi, về ăn cơm nhà.'],tra:['Bớt chút cho anh em lao động đi.','Nhiêu đây nha, anh mua thêm sau.'],
  up:['Rồi, thêm cho.','Ờ, thêm chút chút.'],bo:['Thôi để anh đi làm.','Không được thì thôi.'],
  chat:['Anh đang xây nhà cho người ta bên kia sông.','Gạch dạo này lên giá quá trời.']},
 babay:{n:'Bà Bảy Trầu',look:{skin:'#d8a078',hair:'#bcb8b0',shirt:'#3a5a3a',pants:'#2a2a2a',khan:1},like:['rau','rung'],gen:.95,keo:.85,q:2,
  hi:['Bà coi thử, ăn được thì mua.','Có gì rẻ rẻ không cháu?'],ok:['Được, bà lấy.','Ừ, giá vầy là được.'],
  dat:['Ối giời, cắt cổ người ta à?','Hồi xưa có nhiêu đâu mà giờ mắc vậy.'],tra:['Bà trả nhiêu đây thôi, bán thì bán.','Bớt cho bà, bà già rồi.'],
  up:['Thôi, bà thêm tí, lần này thôi đó.','Cháu nói vậy thì bà nhích lên chút.'],bo:['Thôi, bà đi chỗ khác.','Không bán thì thôi.'],
  chat:['Bà nhai trầu sáu chục năm, răng vẫn chắc.','Mưa thì rau rẻ, nắng thì rau mắc, nhớ nghe cháu.']},
 thangti:{n:'Thằng Tí',look:{skin:'#c89068',hair:'#1a1410',shirt:'#e8e040',pants:'#3a5a8a'},like:['ca','trai'],gen:.85,keo:.5,q:1,
  hi:['Ê, bán gì đó?','Má sai con đi mua đồ.'],ok:['Lấy cái này!','Được, đưa đây.'],
  dat:['Mắc thấy mồ!','Hổng mua đâu.'],tra:['Bớt đi mà, bớt đi!','Nhiêu đây nè, bán hông?'],
  up:['Thôi được, thêm nè.','Ờ, thêm chút xíu.'],bo:['Thôi hổng mua nữa.','Đi đá banh đây.'],
  chat:['Con câu được con cá lóc bự lắm, mà nó sổng mất.','Đêm trung thu con đi rước đèn nè.']},
 anhhung:{n:'Anh Hùng Lò Rèn',look:{skin:'#a87048',hair:'#1a1410',shirt:'#5a4a3a',pants:'#2a2420',beard:1},like:['khoang','quy'],gen:1.15,keo:.35,q:4,
  hi:['Lò rèn đang cần quặng, có hông em?','Chú Ba sai anh đi gom sắt.'],ok:['Quặng tốt, anh lấy hết.','Được, đem về nung liền.'],
  dat:['Giá này anh lên mỏ tự đào còn hơn.','Mắc quá, lò rèn lỗ mất.'],tra:['Anh lấy nhiều, bớt chút nha.','Anh trả nhiêu đây, sòng phẳng.'],
  up:['Thôi được, anh thêm.','Em giữ giá ghê, anh chịu.'],bo:['Thôi anh qua mỏ đào.','Để bữa khác.'],
  chat:['Thỏi vàng mà rèn nhẫn thì đẹp lắm.','Than đá cháy lâu hơn than củi nhiều.']},
 colan:{n:'Cô Lan Thuốc Bắc',look:{skin:'#eec4a0',hair:'#2a1a14',shirt:'#8a5a9a',pants:'#3a2a3a',bun:1},like:['duoc','rung'],gen:1.2,keo:.45,q:3,
  hi:['Có sâm hay linh chi không con?','Cô tìm vị thuốc quý.'],ok:['Thuốc tốt, cô lấy.','Vị này bốc thuốc hay lắm.'],
  dat:['Giá này thuốc bắc phố còn rẻ hơn.','Cao quá con ơi.'],tra:['Cô mua làm thuốc cứu người, bớt chút.','Cô trả nhiêu đây nha.'],
  up:['Ừ, cô thêm cho.','Thôi được, của quý mà.'],bo:['Cô đi tìm chỗ khác.','Để cô lên rừng tự hái.'],
  chat:['Sâm ngọc linh phải mấy năm mới lớn.','Gừng gió nấu nước uống trị cảm hay lắm.']},
 chimai:{n:'Chị Mai Tiệm Bánh',look:{skin:'#f0c8a0',hair:'#6a3a1a',shirt:'#f0d8a8',pants:'#a05a3a',long:1},like:['qua','trai'],gen:1.1,keo:.4,q:5,
  hi:['Có trái cây ngọt không em?','Chị cần trứng sữa làm bánh.'],ok:['Thơm quá, chị lấy.','Làm bánh dâu là hết sảy.'],
  dat:['Giá này bánh chị bán lỗ mất.','Mắc quá em ơi.'],tra:['Chị lấy nhiều, bớt chút nha.','Chị trả nhiêu đây được hông?'],
  up:['Thôi chị thêm.','Ừ, trái ngon thì chịu.'],bo:['Chị qua chợ vậy.','Để mai chị ghé.'],
  chat:['Bánh dưa hấu tiệm chị bán chạy lắm.','Sáng nào chị cũng nướng hai mẻ bánh.']}};
const KHK=Object.keys(KH);
const khLoy=k=>(S.khq&&S.khq[k])||0;
const khPick=L=>L[Math.random()*L.length|0];
const r5=v=>Math.max(1,Math.round(v/5)*5||Math.round(v));
G.kh=[];

// lịch khách trong ngày: số khách tăng theo số quầy, mưa thì ít
function khPlan(){qInit();const n=qStalls().length,rain=S.weather==='mua'||S.weather==='tuyet',want=Math.max(2,Math.round(Math.min(18,7+n*4)*(rain?.7:1)));
 if(!S.khd||S.khd.d!==qDay()){G.kh=[];S.khd={d:qDay(),L:[]}}const L=S.khd.L;
 // thêm khách khi vừa xây thêm quầy (giờ tới còn lại trong ngày)
 if(L.length<want){const h0=Math.max(7,hour()),span=Math.max(1,17.5-h0),add=want-L.length,ks=[...KHK].sort(()=>Math.random()-.5);
  for(let i=0;i<add;i++)L.push({k:ks[i%ks.length],h:h0+(i+Math.random()*.8)*span/add,on:0});L.sort((a,b)=>a.h-b.h)}
 return S.khd}
const LANG_HOME=['nhaBaTu','nhaChuBa','nhaUtMay','nhaAnhKhoa','trongDinh'];
const LANG_WALK=['quay','loRen','quan','bauSong','sanDinh','benSong'];
function khSpawn(e){const m=G.maps.lang,p=m.places[khPick(LANG_HOME)];
 const k={k:e.k,map:'lang',x:p[0]+.5,y:p[1]+.8,dir:0,walk:0,path:null,st:'dao',todo:Math.random()*2|0,t:0,visit:qStock()>0,say:'',sayT:0};
 G.kh.push(k);khNext(k)}
function khGo(k,tx,ty){const m=G.maps[k.map];k.path=bfs(m,Math.floor(k.x),Math.floor(k.y),tx,ty)||null;return !!k.path}
function khNext(k){const m=G.maps.lang;
 if(k.st==='dao'){if(k.todo>0){k.todo--;const p=m.places[khPick(LANG_WALK)];khGo(k,p[0],p[1]+1);k.t=1.5+Math.random()*3;return}
  if(k.visit&&qStock()>0){k.st='di';khGo(k,0,14+(Math.random()<.5?1:0));return}k.st='nha';const p=m.places[khPick(LANG_HOME)];khGo(k,p[0],p[1]);return}
 if(k.st==='toi'){k.st='xem';k.t=1.6;return}
 if(k.st==='ve'){k.map='lang';k.x=.6;k.st='dao';k.todo=Math.random()<.5?1:0;k.visit=0;khNext(k);return}
 if(k.st==='nha'){k.gone=1}}
// chọn món muốn mua trên các quầy
function khChoose(k){const K=KH[k.k];let best=null,bs=-1;for(const b of qStalls())qSlots(b.id).forEach((s,i)=>{if(!s)return;const c=qCat(s.id),f=qFair(s.id);if(QSPEC.includes(c)&&!K.like.includes(c))return;
 const sc=(K.like.includes(c)?1.6:1)*(f/Math.max(1,s.p))*(.8+Math.random()*.4);if(sc>bs){bs=sc;best={b,i}}});return best}
function khWill(k,id){const K=KH[k.k];return Math.max(ITEMS[id].price*QFLOOR,qFair(id)*K.gen*(1+khLoy(k.k)/400)*(K.like.includes(qCat(id))?1.15:1)*k.rnd)}
function khArrive(k){const m=G.maps.farm,ch=khChoose(k);if(!ch){k.st='ve';khGo(k,39,14);return}
 k.tg=ch;const sx=ch.b.x+(ch.i>>1);k.st='toi';if(!khGo(k,sx,ch.b.y+1)){k.st='ve';khGo(k,39,14)}}
const khBubble=(k,s,t=2.6)=>{k.say=s;k.sayT=t};
function khSell(k,s,p,n,happy){const K=KH[k.k],tot=p*n;s.n-=n;if(s.n<=0){const L=qSlots(k.tg.b.id);L[L.indexOf(s)]=null}qSoldAdd(n,tot);
 S.khq[k.k]=Math.min(100,khLoy(k.k)+(happy?5:2));if(S.map==='farm'){sfx('coin');G.fx.push({k:'item',id:s.id,x:k.x,y:k.y-1.4,t:0,d:1});if(happy)G.fx.push({k:'heart',x:k.x,y:k.y-2,t:0,d:1})}
 toast(K.n+' mua '+n+' '+ITEMS[s.id].n.toLowerCase()+': +'+fmt(tot)+'đ');khBubble(k,khPick(K.ok));k.st='ve';khGo(k,39,14)}
function khLeave(k,line){const K=KH[k.k];S.khq[k.k]=Math.max(0,khLoy(k.k)-4);khBubble(k,line||khPick(K.dat));k.st='ve';khGo(k,39,14)}
// quyết định khi đứng trước quầy
function khDecide(k){const K=KH[k.k],b=k.tg&&k.tg.b,s=b&&qSlots(b.id)[k.tg.i];if(!s){k.st='ve';khGo(k,39,14);return}
 const w=khWill(k,s.id),n=Math.max(1,Math.min(s.n,1+(Math.random()*(K.q*2+1)|0)));k.n=n;k.w=w;
 // không ai đứng quầy: khách về
 if(!qSelfNear(b)&&!qSeller(b.id)){khBubble(k,'Quầy không có ai bán, thôi về.');k.st='ve';khGo(k,39,14);return}
 if(s.p<=w*.85)return khSell(k,s,s.p,n,1);
 if(s.p<=w)return khSell(k,s,s.p,n,0);
 if(qSelfNear(b)){if(s.p<=w*1.6){k.st='cho';k.t=35;k.offer=r5(Math.min(s.p-1,Math.max(w*(.9+Math.random()*.07),ITEMS[s.id].price*QFLOOR)));k.round=0;khBubble(k,khPick(K.tra),3.5);return}return khLeave(k)}
 khSellerDeal(k,s)}
// người bán thuê tự trả giá: bớt tối đa 10% giá bạn đặt
function khSellerDeal(k,s){const K=KH[k.k];if(k.w>=s.p*.9){const p=Math.min(s.p,r5(Math.max(k.w,s.p*.9)));if(S.map==='farm'&&p<s.p)toast(QNV.n+' bớt cho '+K.n+' còn '+fmt(p)+'đ.');return khSell(k,s,p,Math.min(k.n,s.n),0)}khLeave(k)}

// ---- cập nhật mỗi khung hình
function khU(dt){if(!S||!G.maps.lang||!G.maps.farm)return;const P=khPlan(),h=hour();qPay();
 for(const e of P.L)if(!e.on&&h>=e.h&&h<18.5){if(G.kh.some(k=>k.k===e.k)){e.h+=.7;continue}e.on=1;khSpawn(e)}
 for(const k of G.kh){if(k.sayT>0)k.sayT-=dt;if(!k.rnd)k.rnd=.9+Math.random()*.25;
  if(k.st==='xem'){k.t-=dt;k.dir=1;if(k.t<=0)khDecide(k);continue}
  if(k.st==='cho'){k.dir=1;k.t-=dt;const b=k.tg.b,s=qSlots(b.id)[k.tg.i];if(!s){k.st='ve';khGo(k,39,14);continue}
   if(!qSelfNear(b)||k.t<=0){if(qSeller(b.id))khSellerDeal(k,s);else khLeave(k,khPick(KH[k.k].bo))}continue}
  if(k.path&&k.path.length){const[tx,ty]=k.path[0],gx=tx+.5,gy=ty+.8,dx=gx-k.x,dy=gy-k.y,l=Math.hypot(dx,dy),sp=2*dt;
   if(l<=sp){k.x=gx;k.y=gy;k.path.shift();if(k.path.length){const[ux,uy]=k.path[0],ex=ux+.5-k.x,ey=uy+.8-k.y,el=Math.hypot(ex,ey)||1,r=Math.min(sp-l,el);k.x+=ex/el*r;k.y+=ey/el*r;k.walk+=dt;k.dir=Math.abs(ex)>Math.abs(ey)?(ex<0?2:3):(ey<0?1:0)}}else{k.x+=dx/l*sp;k.y+=dy/l*sp;k.walk+=dt;k.dir=Math.abs(dx)>Math.abs(dy)?(dx<0?2:3):(dy<0?1:0)}continue}
  k.walk=0;
  // tới cổng: đổi bản đồ
  if(k.st==='di'&&k.map==='lang'){k.map='farm';k.x=38.5;khArrive(k);continue}
  if(k.st==='ve'&&k.map==='farm'){khNext(k);continue}
  if(k.path&&!k.path.length&&k.t>0){k.t-=dt;continue}
  if(k.st==='toi'&&k.map==='farm'){khNext(k);continue}
  if(k.path===null&&k.st==='ve'){k.map='lang';k.x=.6;k.st='nha';const p=G.maps.lang.places[khPick(LANG_HOME)];khGo(k,p[0],p[1]);continue}
  khNext(k)}
 G.kh=G.kh.filter(k=>!k.gone)}
{const f=update;update=function(dt){f(dt);if(mode==='play'&&!G.pause&&S)try{khU(dt)}catch(e){console.warn('khach',e)}}}
// sang ngày mới: khách về hết, tổng kết bán quầy
{const f=sleep;sleep=function(...a){const sold=S.qsold&&S.qsold.d===qDay()?S.qsold:null;const r=f.apply(this,a);G.kh=[];
 if(sold&&sold.n&&S.summary)S.summary.notes.push('Quầy hàng bán được '+sold.n+' món, thu '+fmt(sold.g)+'đ.');return r}}

// ---- vẽ khách và hàng bày
const KH_BB={f:-1,r:[]};
function khDraw(x,k){const K=KH[k.k];drawPerson(x,k.x*16,k.y*16,K.look,k.dir,k.walk,0);
 const near=Math.hypot(k.x-S.px,k.y-S.py)<2.2&&!G.pause;
 if(k.st==='cho'){const b=Math.sin(G.t*6)>0?1:0;x.fillStyle='#2a1a10';x.fillRect(k.x*16-5,k.y*16-45-b,11,10);x.fillStyle='#fff8e0';x.fillRect(k.x*16-4,k.y*16-44-b,9,8);
  x.fillStyle='#c8381a';x.fillRect(k.x*16-1,k.y*16-43-b,3,1);x.fillRect(k.x*16+1,k.y*16-42-b,1,2);x.fillRect(k.x*16,k.y*16-40-b,1,1);x.fillRect(k.x*16,k.y*16-38-b,1,1)}
 else if(near){x.fillStyle='#8fd0ff';x.fillRect(k.x*16-1,k.y*16-34,3,3)}
 if(k.sayT>0&&k.say){x.save();x.font='bold 5px sans-serif';const t=k.say.length>34?k.say.slice(0,33)+'…':k.say,w=Math.ceil(x.measureText(t).width)+6,X=Math.round(k.x*16-w/2),Y=Math.round(k.y*16-(k.st==='cho'?58:46));
  // tránh chồng bong bóng: bỏ qua nếu đè lên bong bóng đã vẽ trong khung này
  if(KH_BB.f!==G.t){KH_BB.f=G.t;KH_BB.r=[]}if(KH_BB.r.some(r=>X<r[0]+r[2]&&X+w>r[0]&&Y<r[1]+10&&Y+10>r[1])){x.restore();return}KH_BB.r.push([X,Y,w]);
  x.globalAlpha=Math.min(1,k.sayT*2);x.fillStyle='#2a1a10';x.fillRect(X-1,Y-1,w+2,10);x.fillStyle='#fff8e8';x.fillRect(X,Y,w,8);x.fillRect(Math.round(k.x*16)-1,Y+8,3,2);
  x.fillStyle='#3a2414';x.textBaseline='top';x.textAlign='left';x.fillText(t,X+3,Y+1.5);x.restore()}}
{const f=extraDraw;extraDraw=function(D,m){f(D,m);if(!S)return;
 if(m.id==='farm')for(const b of qStalls()){D.push([b.y+.95,9,x=>drawQuayGoods(x,b)]);if(qSeller(b.id))D.push([b.y+.97,9,x=>drawPerson(x,(b.x+2)*16+3,b.y*16+13,QNV.look,2,0,Math.sin(G.t*1.2+b.id)>.93?4:0)])}
 for(const k of G.kh)if(k.map===m.id)D.push([k.y,9,x=>khDraw(x,k)])}}

// ---- nói chuyện với khách
const khNear=()=>{const[tx,ty]=frontTile();let best=null,bd=1.1;for(const k of G.kh){if(k.map!==S.map)continue;const d=Math.min(Math.hypot(k.x-(tx+.5),k.y-(ty+.6)),Math.hypot(k.x-S.px,k.y-S.py)+.35);if(d<bd){bd=d;best=k}}return best};
{const f=act;act=function(){if(G.fish||G.pause||G.place)return f();const k=khNear();if(k)return khTalk(k);return f()}}
function khTalk(k){const K=KH[k.k];k.dir=Math.abs(S.px-k.x)>Math.abs(S.py-k.y)?(S.px<k.x?2:3):(S.py<k.y?1:0);
 if(k.st==='cho'){G.kq=k;G.kqRes=null;G.kqLine=khPick(K.tra);return ui.open('tragia')}
 const D=qDem(),tip=[`Nghe nói hôm nay ai cũng kiếm ${QCN[D.hot].toLowerCase()}, giá lên dữ lắm.`,`Bữa nay ${QCN[D.cold].toLowerCase()} ế lắm, bán không ai mua.`];
 if(D.star)tip.push(`Người ta đang săn ${ITEMS[D.star].n.toLowerCase()}, ai có là bán được giá.`);
 const loy=khLoy(k.k),L=[khPick(K.hi),Math.random()<.55?khPick(tip):khPick(K.chat)];if(loy>=40)L.push('Hàng nhà con/em lúc nào cũng được, tui mua quen rồi.');
 khBubble(k,L[1],3);qSay(K,L)}
// hộp thoại kiểu dân làng nhưng cho khách
function qSay(K,lines){const box=$('#dlg');let i=0;G.pause=1;box.hidden=false;box.classList.remove('ev');
 box.innerHTML=`<canvas width="96" height="96"></canvas><div><b>${esc(K.n)}</b><span class="hv"></span><p></p><small>Bấm để tiếp</small></div>`;drawPortrait(box.querySelector('canvas'),K.look,'');
 const next=()=>{if(i>=lines.length){box.hidden=true;box.onclick=null;G.dlgNext=null;G.pause=PN?1:0;return}box.querySelector('p').textContent=lines[i++]};box.onclick=next;G.dlgNext=next;next()}

// ---- bảng trả giá
PANELS.tragia=()=>{const k=G.kq;if(!k)return['Trả giá','<p class="dim">Khách đi rồi.</p>'];const K=KH[k.k],s=k.tg&&qSlots(k.tg.b.id)[k.tg.i];
 if(!s&&!G.kqRes)return['Trả giá · '+K.n,'<p class="dim">Món này không còn trên quầy.</p>'];
 const id=s?s.id:G.kqRes.id,n=s?Math.min(k.n,s.n):G.kqRes.n,mid=s?r5((k.offer+s.p)/2):0;
 const head=`<div class="kq"><canvas width="64" height="64" data-kqp></canvas><div><b>${esc(K.n)}</b><p>${esc(G.kqLine)}</p></div></div>`;
 const item=`<div class="kqi">${img(id)}<div><b>${esc(ITEMS[id].n)} ×${n}</b><small>Giá gợi ý ${fmt(qFair(id))}đ · ${qRar(id)[1]}</small></div>${s?`<span>Bạn: <b>${fmt(s.p)}đ</b></span><span>Khách: <b class="g">${fmt(k.offer)}đ</b></span>`:''}</div>`;
 if(G.kqRes)return['Trả giá · '+K.n,head+item+`<p class="kqr">${esc(G.kqRes.msg)}</p><div class="row c"><button class="sb" data-x>Xong</button></div>`];
 return['Trả giá · '+K.n,head+item+`<div class="row c kqb"><button class="sb" data-kq="ok">Bán ${fmt(k.offer)}đ</button>${mid>k.offer&&mid<s.p?`<button class="sb" data-kq="mid">Xin ${fmt(mid)}đ</button>`:''}<button class="sb" data-kq="keep">Giữ ${fmt(s.p)}đ</button><button class="sb alt" data-kq="no">Không bán</button></div><p class="dim">Lần trả ${k.round+1}/3 · mỗi món tính theo giá một cái</p>`]};
{const f=ui.draw;ui.draw=function(){f.call(this);if(PN==='tragia'&&G.kq){const c=$('#pn canvas[data-kqp]');if(c)drawPortrait(c,KH[G.kq.k].look,G.kqMood||'')}}}
$('#pn').addEventListener('click',e=>{if(PN!=='tragia')return;const t=e.target.closest('[data-kq]');if(!t)return;const k=G.kq;if(!k||k.st!=='cho')return;const K=KH[k.k],s=qSlots(k.tg.b.id)[k.tg.i];if(!s){ui.close();return}
 const a=t.dataset.kq,n=Math.min(k.n,s.n),done=(p,msg,happy)=>{G.kqRes={id:s.id,n,msg};G.kqMood=happy?'happy':'';khSell(k,s,p,n,happy);ui.draw()};
 if(a==='ok')return done(k.offer,'Bán '+n+' món giá '+fmt(k.offer)+'đ. '+khPick(K.ok),1);
 if(a==='no'){G.kqRes={id:s.id,n,msg:khPick(K.bo)};G.kqMood='sad';khLeave(k,G.kqRes.msg);sfx('no');return ui.draw()}
 k.round++;const ask=a==='mid'?r5((k.offer+s.p)/2):s.p;
 // khách chịu giá nếu nằm trong mức sẵn lòng; giữ giá thì có thể chịu nếu không quá lố
 if(ask<=k.w||(a==='keep'&&ask<=k.w*1.08&&Math.random()>K.keo))return done(ask,'Khách chịu giá '+fmt(ask)+'đ. '+khPick(K.ok),ask<=k.w*.95);
 if(k.round>=3||(a==='keep'&&Math.random()<K.keo*.6)){G.kqRes={id:s.id,n,msg:khPick(K.bo)};G.kqMood='sad';khLeave(k,G.kqRes.msg);sfx('no');return ui.draw()}
 k.offer=r5(Math.min(ask-1,k.offer+(k.w-k.offer)*(.45+Math.random()*.3)));k.t=Math.max(k.t,20);G.kqLine=khPick(K.up)+' '+fmt(k.offer)+'đ nha.';sfx('ui');ui.draw()});
{const f=ui.close;ui.close=function(){if(PN==='tragia'){G.kq=null;G.kqRes=null;G.kqMood=''}return f.call(this)}}

// ---- bảng quầy: bày hàng, đặt giá
PANELS.quay=()=>{const id=G.qId,L=qSlots(id),D=qDem();
 const inv=S.inv.map((s,i)=>{const ok=s&&qCat(s.id);return slotHTML(s,i,ok?'':'off')}).join('');
 const rows=L.map((s,i)=>{if(!s)return`<div class="qs e${G.qSel===i?' on':''}" data-qsl="${i}"><span class="dim">Ô trống · chạm món trong túi để bày</span></div>`;const f=qFair(s.id),r=qRar(s.id),ratio=s.p/f;
  const tag=ratio<=.9?['Rẻ','#2e8a2a']:ratio<=1.1?['Vừa','#8a6a10']:ratio<=1.4?['Hơi đắt','#c86a10']:['Đắt','#c8281a'];
  return`<div class="qs" data-qsl="${i}">${img(s.id)}<div class="qn"><b>${esc(ITEMS[s.id].n)} ×${s.n}</b><small><i style="color:${r[3]}">${r[1]}</i> · gợi ý ${fmt(f)}đ</small></div>
  <button class="sb alt qm" data-qp="${i}" data-d="-1">−</button><span class="qp"><b>${fmt(s.p)}đ</b><i style="color:${tag[1]}">${tag[0]}</i></span><button class="sb alt qm" data-qp="${i}" data-d="1">+</button><button class="sb alt" data-qf="${i}">Gợi ý</button><button class="sb alt" data-qb="${i}">Lấy</button></div>`}).join('');
 const sold=S.qsold&&S.qsold.d===qDay()?S.qsold:{n:0,g:0};
 const dem=`<div class="qd"><span>Hôm nay khách tìm <b class="g">${QCN[D.hot]}</b>, ít mua <b class="r">${QCN[D.cold]}</b>${D.star?` · đang săn ${img(D.star,'xs')}<b>${esc(ITEMS[D.star].n)}</b>`:''}</span><span>Đã bán ${sold.n} món · ${fmt(sold.g)}đ</span></div>`;
const T=qThue(id),on=T.on,act=qSeller(id),h=hour();
 const thue=`<div class="qt">${img('heart','xs')}<span>${on?(act?`<b>${QNV.n}</b> đang bán thay bạn tới 16:00`:`Đã thuê ${QNV.n}: bán 8:00–16:00`):`Tự đứng quầy để bán và trả giá, hoặc thuê người bán 8:00–16:00`}</span><button class="sb${on?' alt':''}" data-qth>${on?'Thôi thuê':'Thuê '+QW+'đ/ngày'}</button></div>`;
 return['Quầy bán hàng',`${dem}${thue}<div class="qw"><div class="qg">${inv}</div><div class="qr">${rows}</div></div>`,1]};
function qPut(i){const s=S.inv[i];if(!s||!qCat(s.id))return;const L=qSlots(G.qId);let j=L.findIndex(q=>q&&q.id===s.id);if(j<0)j=G.qSel>=0&&!L[G.qSel]?G.qSel:L.indexOf(null);
 if(j<0){toast('Quầy đầy 4 món rồi.');sfx('no');return}if(L[j])L[j].n+=s.n;else L[j]={id:s.id,n:s.n,p:qFair(s.id)};S.inv[i]=null;G.qSel=-1;sfx('pick');ui.draw()}
$('#pn').addEventListener('click',e=>{if(PN!=='quay')return;const t=e.target.closest('[data-s],[data-qp],[data-qf],[data-qb],[data-qsl],[data-qth]');if(!t)return;const d=t.dataset,L=qSlots(G.qId);
 if('qth' in d){const T=qThue(G.qId);T.on=T.on?0:1;if(T.on){const h=hour();if(h>=QW_H[0]&&h<QW_H[1]&&T.d!==qDay()){if(S.gold<QW){T.on=0;toast('Không đủ tiền trả công.');sfx('no');return ui.draw()}S.gold-=QW;T.d=qDay()}
  toast(h<QW_H[1]?'Đã thuê '+QNV.n+', bán tới 16:00.':'Đã thuê '+QNV.n+', mai 8:00 bắt đầu bán.')}else toast(QNV.n+' sẽ nghỉ từ mai.');sfx('coin');return ui.draw()}
 if(d.s!=null){e.stopImmediatePropagation();return qPut(+d.s)}
 if(d.qp!=null){const s=L[+d.qp];if(!s)return;const f=qFair(s.id),st=Math.max(1,Math.round(f*.05));s.p=Math.max(1,Math.min(f*5,s.p+st*(+d.d)));sfx('ui');return ui.draw()}
 if(d.qf!=null){const s=L[+d.qf];if(s){s.p=qFair(s.id);sfx('ui');ui.draw()}return}
 if(d.qb!=null){const s=L[+d.qb];if(s&&addItem(s.id,s.n)){L[+d.qb]=null;sfx('pick')}else if(s)toast('Túi đầy rồi.');return ui.draw()}
 if(d.qsl!=null&&!L[+d.qsl]){G.qSel=+d.qsl;ui.draw()}},true);
document.head.insertAdjacentHTML('beforeend',`<style>
#pn .qd{display:flex;justify-content:space-between;gap:8px;font-size:12px;margin:0 0 6px;flex-wrap:wrap}#pn .qd .g,#pn .kqi .g{color:#7ae08a}#pn .qd .r{color:#ff8a7a}#pn .qd .pi.xs{width:14px;height:14px;vertical-align:-3px}
#pn .qw{display:grid;grid-template-columns:auto minmax(0,1fr);gap:8px;align-items:start}#pn .qg{display:grid;grid-template-columns:repeat(10,26px);gap:2px}#pn .qg .sl{height:26px;width:26px;aspect-ratio:auto;border-width:1px}#pn .qg .sl .pi{width:20px;height:20px}#pn .qg .sl b{font-size:9px}
#pn .qr{display:flex;flex-direction:column;gap:3px}#pn .qs{display:grid;grid-template-columns:22px minmax(0,1fr) 22px 50px 22px auto auto;align-items:center;gap:3px;padding:2px 4px;border:1px solid #6a4618;border-radius:4px;background:rgba(120,70,30,.12);min-height:32px}
#pn .qs .pi{width:22px;height:22px}#pn .qs.e{display:flex;justify-content:center;border-style:dashed;cursor:pointer;font-size:11px}#pn .qs.e.on{border-color:#d8483a;background:rgba(216,72,58,.12)}
#pn .qs .qn{min-width:0;line-height:1.15}#pn .qs .qn b{display:block;font-size:12px;white-space:nowrap;overflow:hidden;text-overflow:ellipsis}#pn .qs small{display:block;font-size:10px;white-space:nowrap;overflow:hidden;text-overflow:ellipsis}#pn .qs i{font-style:normal;font-weight:700}
#pn .qs .sb{margin:0;padding:2px 5px;font-size:11px;min-width:0;flex:none}#pn .qs .qm{width:22px;padding:2px 0;text-align:center}#pn .qp{display:flex;flex-direction:column;align-items:center;line-height:1.1;font-size:12px}#pn .qp i{font-size:10px}
#pn .qd{margin:0 0 3px}#pn .qt{display:flex;align-items:center;gap:6px;font-size:11px;margin:0 0 4px}#pn .qt span{flex:1}#pn .qt .sb{margin:0;padding:2px 8px;font-size:11px}#pn .qt .pi.xs{width:12px;height:12px}
#pn .kq{display:flex;gap:8px;align-items:center}#pn .kq canvas{width:56px;height:56px;image-rendering:pixelated;border:1px solid #6a4618;border-radius:4px;background:#0e2238}#pn .kq p{margin:2px 0 0}
#pn .kqi{display:flex;align-items:center;gap:8px;margin:8px 0;padding:5px 8px;border:1px solid #6a4618;border-radius:4px;background:rgba(0,0,0,.18)}#pn .kqi>div{flex:1}#pn .kqi small{display:block}
#pn .kqb{flex-wrap:wrap;gap:6px}#pn .kqr{text-align:center;margin:6px 0}
</style>`);
