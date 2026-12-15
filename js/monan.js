'use strict';
// ================= MÓN QUÊ: THÊM CÔNG THỨC + CÁCH NẤU =================
// Mỗi món mới có "nguyên liệu chính": vừa có nguyên liệu đó trong túi là Bà Tư chỉ cách nấu.
// Bếp: món chưa biết ghi rõ cách học; chạm vào món để xem nguyên liệu và các bước nấu.
const MONQ={
 mangxao:   {n:'Măng xào tỏi',need:{mang:1},e:70,hoc:'mang',sh:'dia',c:['#e8d8a0','#f4f0c8'],cach:['Luộc măng hai nước cho hết đắng.','Xắt lát mỏng, phi tỏi thơm.','Xào lửa lớn, nêm chút nước mắm.']},
 canhmang:  {n:'Canh măng chua',need:{mang:1,cachua:1},e:95,buff:'sp',hoc:'mang',sh:'to',c:['#f0a050','#e8d8a0'],cach:['Măng luộc sơ, xắt sợi.','Phi hành, xào cà chua cho ra màu.','Đổ nước, thả măng, nấu sôi nêm chua ngọt.']},
 gamang:    {n:'Gà rừng nấu măng',need:{thitga:1,mang:1},e:170,buff:'mine',hoc:'mang',sh:'noi',c:['#d8a050','#e8d8a0'],cach:['Gà chặt miếng, ướp hành tỏi.','Xào săn gà rồi đổ nước hầm.','Thả măng vào nấu thêm cho thấm.']},
 laumang:   {n:'Lẩu cá trê măng chua',need:{catre:1,mang:1,raumuong:1},e:210,buff:'fish',hoc:'mang',sh:'noi',c:['#e0702a','#e8d8a0'],cach:['Cá trê làm sạch nhớt, cắt khúc.','Nấu nước lẩu với măng chua.','Nhúng cá và rau muống, ăn nóng.']},
 raudonxao: {n:'Rau dớn xào tỏi',need:{raudon:1},e:60,hoc:'raudon',sh:'dia',c:['#3f8a3a','#9ad36a'],cach:['Nhặt lấy phần ngọn non.','Phi tỏi, xào nhanh tay cho giòn.']},
 goiraudon: {n:'Gỏi rau dớn tép',need:{raudon:1,tep:1},e:115,buff:'fish',hoc:'raudon',sh:'dia',c:['#5aa83c','#f08a5a'],cach:['Rau dớn trụng sơ, để ráo.','Tép rang vàng.','Trộn với nước mắm chua ngọt.']},
 ocluoc:    {n:'Ốc bươu luộc sả',need:{ocbuou:2},e:80,hoc:'ocbuou',sh:'to',c:['#6a5a4a','#c8e070'],cach:['Ngâm ốc nước vo gạo cho nhả bùn.','Luộc với sả đập dập và lá chanh.']},
 ocnhoi:    {n:'Ốc nhồi thịt hấp',need:{ocbuou:2,thitheo:1},e:190,buff:'mine',hoc:'ocbuou',sh:'dia',c:['#6a5a4a','#d89a6a'],cach:['Lể thịt ốc, băm chung với thịt heo.','Nhồi lại vào vỏ ốc.','Hấp cách thủy với lá gừng.']},
 canhdien:  {n:'Canh chua bông điên điển',need:{diendien:1,cachua:1,caloc:1},e:175,buff:'fish',hoc:'diendien',sh:'to',c:['#f4c030','#e88a3a'],cach:['Nấu nước chua với cà chua.','Thả cá lóc vào nấu chín.','Cho bông điên điển vào sau cùng.']},
 diendienxao:{n:'Bông điên điển xào trứng',need:{diendien:1,trung:1},e:95,buff:'sp',hoc:'diendien',sh:'dia',c:['#f4c030','#fff0a0'],cach:['Bông điên điển rửa sạch, để ráo.','Đập trứng vào xào chung tới khi trứng chín.']},
 cumaihap:  {n:'Củ mài hấp mật ong',need:{cumai:1,matong:1},e:140,buff:'mine',hoc:'cumai',sh:'dia',c:['#e8dcc0','#f0b030'],cach:['Gọt vỏ củ mài, cắt khúc.','Hấp chín mềm.','Rưới mật ong lên khi còn nóng.']},
 canhrauma: {n:'Canh rau má nấu tôm',need:{rauma:1,tomcang:1},e:100,buff:'sp',hoc:'rauma',sh:'to',c:['#4fa83a','#f08a5a'],cach:['Tôm bóc vỏ, giã sơ.','Nấu sôi nước với tôm.','Thả rau má, sôi lại là tắt bếp.']},
 nuocrauma: {n:'Nước rau má',need:{rauma:2},e:55,buff:'sp',hoc:'rauma',sh:'ly',c:['#5ab848','#b8e890'],cach:['Giã nhuyễn rau má với chút nước.','Lọc lấy nước, thêm đá.']},
 trasen:    {n:'Trà sen',need:{hoasen:1},e:40,buff:'sp',hoc:'hoasen',sh:'ly',c:['#f0a0b8','#f8e0a0'],cach:['Ủ trà trong bông sen một đêm.','Pha nước sôi, chờ chừng một khắc.']},
 xoibap:    {n:'Xôi bắp',need:{bap:1,luanep:1},e:110,hoc:'bap',sh:'dia',c:['#f2d04c','#f4f0e8'],cach:['Ngâm nếp qua đêm.','Bắp luộc, tách hạt.','Đồ xôi chung, rắc mè đường.']},
 chekhoai:  {n:'Chè khoai lang',need:{khoailang:1,luanep:1},e:105,hoc:'khoailang',sh:'to',c:['#f0b050','#8a5aa0'],cach:['Khoai gọt vỏ, cắt hạt lựu.','Nấu nếp tới khi nở.','Thả khoai, thêm đường, nước cốt.']},
 canhcai:   {n:'Canh cải nấu tôm',need:{caingot:1,tomcang:1},e:100,hoc:'caingot',sh:'to',c:['#5aa83c','#f08a5a'],cach:['Tôm bóc vỏ, xào sơ cho thơm.','Đổ nước, thả cải, sôi lại là được.']},
 dauquexao: {n:'Đậu que xào trứng',need:{dauque:1,trung:1},e:85,hoc:'dauque',sh:'dia',c:['#5aa83c','#fff0a0'],cach:['Đậu que tước xơ, cắt xéo.','Xào chín rồi đập trứng vào đảo đều.']},
 catimnuong:{n:'Cà tím nướng mỡ hành',need:{catim:1,hanhla:1},e:90,hoc:'catim',sh:'dia',c:['#6a3a8a','#7fd36a'],cach:['Nướng cà tím trên than tới mềm.','Lột vỏ, xé dọc.','Rưới mỡ hành, nước mắm.']},
 trungcachua:{n:'Trứng xào cà chua',need:{trung:1,cachua:1},e:85,hoc:'cachua',sh:'dia',c:['#e84a2a','#fff0a0'],cach:['Cà chua bổ múi cau, xào cho mềm.','Đổ trứng vào, đảo nhẹ tới khi chín.']},
 sinhtodau: {n:'Sinh tố dâu',need:{dautay:1,sua:1},e:100,buff:'sp',hoc:'dautay',sh:'ly',c:['#e83a5a','#f8d0d8'],cach:['Dâu rửa sạch, bỏ cuống.','Xay với sữa và đá.']},
 banhflan:  {n:'Bánh flan',need:{trung:2,sua:1},e:130,buff:'sp',hoc:'sua',sh:'banh',c:['#f4c040','#8a4a1a'],cach:['Thắng đường làm lớp caramel.','Đánh trứng với sữa, lọc mịn.','Hấp lửa nhỏ cho mặt láng.']},
 trungvitchien:{n:'Trứng vịt chiên hành',need:{trungvit:1,hanhla:1},e:80,hoc:'trungvit',sh:'dia',c:['#f8e8a0','#7fd36a'],cach:['Đánh trứng vịt với hành lá.','Chiên vàng hai mặt.']},
 cachepom:  {n:'Cá chép om dưa',need:{cachep:1,mu_caingot:1},e:160,buff:'fish',hoc:'cachep',sh:'noi',c:['#c88a3a','#c8d070'],cach:['Cá chép rán sơ cho săn.','Xào dưa cải muối với cà chua.','Om cá cùng dưa cho thấm.']},
 luonxao:   {n:'Lươn xào sả ớt',need:{luon:1,ot:1},e:150,buff:'mine',hoc:'luon',sh:'dia',c:['#6a4a2a','#e8402a'],cach:['Lươn làm sạch nhớt bằng tro.','Cắt khúc, ướp sả ớt.','Xào lửa lớn tới khi săn.']},
 canhcua:   {n:'Canh cua rau muống',need:{cuadong:1,raumuong:1},e:120,buff:'fish',hoc:'cuadong',sh:'to',c:['#c88a5a','#3f8a3a'],cach:['Giã cua, lọc lấy nước.','Đun nhỏ lửa cho riêu nổi.','Thả rau muống vào.']},
 cakeonuong:{n:'Cá kèo nướng muối ớt',need:{cakeo:2},e:110,hoc:'cakeo',sh:'xien',c:['#8a6a4a','#e8402a'],cach:['Cá kèo rửa sạch, xiên que.','Thoa muối ớt, nướng trên than.']},
 suachuaxoi:{n:'Sữa chua mâm xôi',need:{mamxoi:2,sua:1},e:115,buff:'sp',hoc:'mamxoi',sh:'ly',c:['#f4f0e8','#b81a3a'],cach:['Ủ sữa với men qua đêm.','Rắc mâm xôi tươi lên trên.']}};
// đặt vào DISH + ITEMS (giá theo nguyên liệu)
for(const k in MONQ){const M=MONQ[k];if(!Object.keys(M.need).every(i=>ITEMS[i]))continue;DISH[k]={n:M.n,need:M.need,e:M.e,buff:M.buff,c:M.c};
 ITEMS[k]={n:M.n,t:'food',price:Math.round(Object.entries(M.need).reduce((a,[i,n])=>a+(ITEMS[i]?ITEMS[i].price:5)*n,0)*1.6+20),e:M.e,buff:M.buff}}
// cách nấu cho các món đã có
const CACH_CU={rauxao:['Nhặt rau, rửa sạch.','Phi tỏi, xào lửa lớn cho xanh giòn.'],khoainuong:['Vùi khoai vào than hồng.','Trở đều tới khi vỏ cháy xém, ruột mềm.'],
 trungchien:['Đánh trứng với hành lá xắt nhỏ.','Chiên vàng hai mặt.'],canhchua:['Cà chua xào cho ra màu.','Đổ nước, thả cá bống, nêm chua ngọt.'],
 cakho:['Ướp cá lóc với nước màu, ớt.','Kho lửa liu riu trong nồi đất tới khi sệt.'],chebap:['Bắp tách hạt, nấu nhừ.','Thêm sữa, đường, khuấy đều.'],
 goicuon:['Tôm luộc, trứng chiên thái sợi.','Cuốn bánh tráng với rau má.'],xoinep:['Ngâm nếp than qua đêm.','Đồ xôi tới khi dẻo thơm.'],
 canhbi:['Bí đỏ gọt vỏ, cắt miếng.','Nấu với tôm tới khi bí mềm.'],lauca:['Nấu nước lẩu chua cay.','Nhúng cá rô, cá lóc, cà tím, rau muống.'],
 suhaoxao:['Su hào thái sợi.','Xào nhanh, đập trứng vào đảo đều.'],namkho:['Nấm mối rửa sạch.','Kho tiêu với nước mắm tới khi thấm.'],
 thonuong:['Ướp thịt thỏ với sả.','Nướng trên than củi.'],ganuong:['Bọc gà trong lá chuối với hành.','Nướng than tới khi chín thơm.'],
 vitmang:['Vịt chặt miếng, xào săn.','Hầm với măng tới khi mềm.'],nainuong:['Thịt nai thái mỏng, ướp ớt.','Nướng nhanh trên lửa lớn.'],
 heoxao:['Thịt heo rừng thái mỏng.','Xào lăn với ớt, hành.'],lauthu:['Hầm xương lấy nước.','Nhúng thịt heo, nai, nấm mối và rau.'],
 mucnuong:['Mực khứa vảy rồng.','Phết sa tế ớt, nướng than.'],ghehap:['Ghẹ rửa sạch.','Hấp với sả đập dập.'],chaca:['Cá thu lọc thịt, quết nhuyễn với hành.','Nặn miếng, chiên vàng.'],
 catrakho:['Cá tra cắt khúc, ướp tiêu ớt.','Kho tới khi nước sệt.'],lauhaisan:['Nấu nước lẩu chua cay.','Nhúng cá nục, mực, ghẹ và rau muống.'],tomhumnuong:['Tôm hùm chẻ đôi.','Phết bơ sữa, nướng tới khi đỏ.']};
const dishCach=k=>(MONQ[k]&&MONQ[k].cach)||CACH_CU[k]||['Sơ chế nguyên liệu.','Nấu chín, nêm vừa ăn.'];
// học món: có nguyên liệu chính trong túi là biết
const MONQ_BY={};for(const k in MONQ)if(DISH[k])(MONQ_BY[MONQ[k].hoc]=MONQ_BY[MONQ[k].hoc]||[]).push(k);
function monLearn(id,quiet){const L=MONQ_BY[id];if(!L||!S||typeof learnDish!=='function')return;const got=L.filter(k=>learnDish(k));
 if(got.length&&!quiet)setTimeout(()=>toast('Bà Tư chỉ cách nấu: '+got.map(k=>DISH[k].n).join(', ')+'!','lv'),600);return got.length}
{const f=addItem;addItem=function(id,n){const r=f(id,n);if(r&&S&&MONQ_BY[id])monLearn(id);return r}}
['newGame','loadGame'].forEach(fn=>{const f=window[fn];window[fn]=function(...a){const r=f.apply(this,a);if(S&&r!==false){try{cookInit();let n=0;
 for(const id in MONQ_BY)if(countItem(id)||(S.fishSeen&&S.fishSeen[id]))n+=monLearn(id,1)||0;if(n&&fn==='loadGame')setTimeout(()=>toast('Học được '+n+' món quê mới. Xem ở bếp củi.','lv'),2000)}catch(e){console.warn(e)}}return r}});
// cách học (cho món chưa biết)
function dishHint(k){const nm=id=>ITEMS[id]?ITEMS[id].n:id;
 if(MONQ[k])return'Có '+nm(MONQ[k].hoc)+' là học';
 if(typeof MEAT_LEARN!=='undefined'){for(const id in MEAT_LEARN)if(MEAT_LEARN[id]===k)return'Săn được '+nm(id).toLowerCase()}
 if(k==='lauthu')return'Săn heo rừng và nai';
 if(typeof DISH_BY!=='undefined'){for(const id in DISH_BY)if(DISH_BY[id]===k)return'Câu được '+nm(id).toLowerCase()}
 if(typeof MAIL!=='undefined'){const m=MAIL.find(x=>x[2]===k);if(m)return'Thư '+NPCS[m[0]].n+' ('+m[1]+' tim)'}
 if(k==='suhaoxao')return'Thân Bà Tư 8 tim';if(k==='canhbi')return'Thân Cụ Đồ 8 tim';return'Thư của dân làng'}
// bếp: món khóa ghi cách học; chạm món để xem cách nấu
{const f=PANELS.bep;PANELS.bep=()=>{const r=f();r[1]=r[1].replace(/<div class="rc([^"]*)">((?:(?!<div class="rc).)*?)data-cook="(\w+)"/g,(all,cl,mid,k)=>`<div class="rc${cl}" data-mct="${k}" style="cursor:pointer">`+mid.replace('Chưa biết cách nấu',esc(dishHint(k))).replace('<b>???</b>',`<b style="font-weight:600;font-size:11.5px;color:#8a6a4a">${esc(dishHint(k))}</b>`)+`data-cook="${k}"`);r[1]=r[1].replace('công thức mới đến qua thư và khi câu được hải sản','chạm món để xem cách nấu');return r}}
PANELS.monct=()=>{const k=G.mct,D=DISH[k];if(!D)return['Món ăn','',0];const ok=S.rec.includes(k),can=ok&&Object.entries(D.need).every(([i,n])=>countItem(i)>=n);
 return[D.n,`<div class="row" style="gap:12px;align-items:flex-start"><div style="text-align:center">${img(ok?k:'lock')}<div class="dim" style="font-size:12px">+${D.e} sức${D.buff?'<br>'+BUFFN[D.buff]:''}</div></div>
 <div style="flex:1"><b>Nguyên liệu</b><div>${needHTML(D.need)}</div>${ok?`<b>Cách nấu</b><ol style="margin:2px 0 0 18px;padding:0;font-size:13px;line-height:1.35">${dishCach(k).map(s=>`<li>${esc(s)}</li>`).join('')}</ol>`:`<p class="dim">Chưa biết món này. ${esc(dishHint(k))}.</p>`}</div></div>
 <div class="row c" style="margin-top:6px"><button class="sb alt" data-o2="bep">Quay lại</button><button class="sb" data-cook="${k}" ${can?'':'disabled'}>Nấu</button></div>`,0]};
$('#pn').addEventListener('click',e=>{if(e.target.closest('button'))return;const c=e.target.closest('[data-mct]');if(!c||PN!=='bep')return;sfx('ui');G.mct=c.dataset.mct;ui.open('monct')});
// túi: chọn nguyên liệu thì thấy nấu được món gì
{const f=PANELS.bag;PANELS.bag=()=>{const r=f();const it=PNsel>=0&&S.inv[PNsel];if(!it||!S.rec)return r;
 const L=Object.keys(DISH).filter(k=>DISH[k].need[it.id]&&S.rec.includes(k)).map(k=>DISH[k].n);if(!L.length)return r;
 const t=' · Nấu: '+L.slice(0,3).join(', ')+(L.length>3?'…':'');r[1]=r[1].replace(/(<div class="inf">(?:(?!<\/small>).)*)<\/small>/,(a,b)=>b+esc(t)+'</small>');return r}}
// hình món: đĩa, tô, nồi, ly, bánh, xiên
{const f=drawIcon;drawIcon=function(x,k,X,Y,Sz){const M=MONQ[k];if(!M||!DISH[k])return f(x,k,X,Y,Sz);const[a,b]=M.c;x.save();x.translate(X,Y);x.scale(Sz/16,Sz/16);const p=(q,w,W,H,c)=>P(x,q,w,W,H,c);
 if(M.sh==='dia'){p(1,10,14,3,'#e8e4dc');p(2,12,12,1,'#b8b4ac');p(3,7,10,4,a);p(4,6,8,2,a);p(5,7,2,1,b);p(9,8,2,1,b);p(7,6,1,1,b)}
 else if(M.sh==='to'){p(2,7,12,6,'#e8e4dc');p(3,12,10,2,'#b8b4ac');p(5,14,6,1,'#9a968e');p(3,7,10,2,a);p(5,7,2,1,b);p(9,7,3,1,b);p(5,2,1,3,'#fff8');p(9,1,1,4,'#fff8')}
 else if(M.sh==='noi'){p(2,6,12,8,'#5a5a62');p(1,7,1,3,'#5a5a62');p(14,7,1,3,'#5a5a62');p(3,6,10,3,a);p(5,6,3,1,b);p(9,7,2,1,b);p(3,13,10,1,'#3a3a42');p(4,14,8,1,'#e8602a')}
 else if(M.sh==='ly'){p(5,3,6,12,'#d8eef4');p(6,5,4,9,a);p(6,5,4,1,b);p(5,14,6,1,'#a8c8d0');p(9,1,1,4,'#e84a5a')}
 else if(M.sh==='banh'){p(2,11,12,2,'#e8e4dc');p(4,6,8,5,a);p(4,6,8,2,b);p(5,8,2,2,'#fff6')}
 else{p(1,8,14,1,'#a87040');for(const o of[2,6,10]){p(o,6,4,4,a);p(o+1,7,1,1,b)}}
 x.restore()}}
// Sưu tập có thêm nhiều món: thu nhỏ ô hình trên màn thấp để không phải cuộn
{const st=document.createElement('style');st.textContent='@media (max-height:430px){.clr .pi.sm{width:17px;height:17px}.clr{padding:1px 0}}';document.head.appendChild(st)}
