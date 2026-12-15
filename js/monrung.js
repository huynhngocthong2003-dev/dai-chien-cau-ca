'use strict';
// ================= MÓN NẤU TỪ CÂY RỪNG =================
// Có cây rừng trong túi là Bà Tư chỉ cách nấu (như các món quê khác). Xem cách nấu ở bếp củi.
const MONR={
 chalalot:  {n:'Chả lá lốt',need:{lalot:1,thitheo:1},e:170,buff:'mine',hoc:'lalot',sh:'dia',c:['#2e6a2a','#a8683a'],cach:['Thịt heo rừng băm nhuyễn, ướp hành tiêu.','Cuộn thịt trong lá lốt, mặt bóng ra ngoài.','Chiên vàng hai mặt, ăn với bún.']},
 oclalot:   {n:'Ốc xào lá lốt',need:{ocbuou:2,lalot:1},e:130,buff:'fish',hoc:'lalot',sh:'dia',c:['#6a5a4a','#2e7a32'],cach:['Luộc ốc, lể lấy thịt.','Phi sả tỏi, xào ốc cho săn.','Thả lá lốt thái chỉ, đảo nhanh.']},
 trunglalot:{n:'Trứng chiên lá lốt',need:{trung:1,lalot:1},e:85,hoc:'lalot',sh:'dia',c:['#f4d040','#2e7a32'],cach:['Lá lốt thái nhỏ.','Đánh trứng với lá lốt, nêm chút mắm.','Chiên vàng đều hai mặt.']},
 nuocsim:   {n:'Nước trái sim',need:{sim:2},e:60,buff:'sp',hoc:'sim',sh:'ly',c:['#6a2a7a','#b878d8'],cach:['Sim chín rửa sạch, bóp nhẹ cho dập.','Ngâm với đường phèn một đêm.','Lọc lấy nước, thêm đá.']},
 mutsim:    {n:'Mứt sim',need:{sim:3},e:95,hoc:'sim',sh:'banh',c:['#4a1a5a','#9a5ac8'],cach:['Sim chín bỏ cuống.','Sên với đường nhỏ lửa.','Khuấy tới khi sệt, để nguội.']},
 tragung:   {n:'Trà gừng gió',need:{gunggio:1},e:55,buff:'sp',hoc:'gunggio',sh:'ly',c:['#d8b060','#f4e0a0'],cach:['Củ gừng gió rửa sạch, thái lát.','Nấu với nước sôi lăn tăn.','Thêm chút mật ong cho dịu.']},
 gahapgung: {n:'Gà rừng hấp gừng',need:{thitga:1,gunggio:1},e:185,buff:'mine',hoc:'gunggio',sh:'dia',c:['#e8c890','#d8b060'],cach:['Gà rừng làm sạch, xát muối.','Nhét gừng gió đập dập vào bụng gà.','Hấp cách thủy tới khi chín thơm.']},
 rausangxao:{n:'Rau sắng xào tỏi',need:{rausang:1},e:65,hoc:'rausang',sh:'dia',c:['#3a8a2a','#9ad06a'],cach:['Nhặt lá non, rửa sạch.','Phi tỏi, xào nhanh tay.']},
 canhsang:  {n:'Canh rau sắng thịt bằm',need:{rausang:1,thitheo:1},e:175,buff:'sp',hoc:'rausang',sh:'to',c:['#4aa83a','#c8805a'],cach:['Thịt băm nhỏ, xào sơ.','Đổ nước, nấu sôi.','Thả rau sắng, sôi lại là tắt bếp. Nước ngọt như canh mì chính.']},
 namhuongxao:{n:'Nấm hương xào cải',need:{namhuong:1,caingot:1},e:125,hoc:'namhuong',sh:'dia',c:['#7a4a22','#9be07a'],cach:['Nấm hương ngâm nước ấm, cắt chân.','Xào cải ngọt với tỏi.','Thả nấm vào đảo đều, nêm vừa ăn.']},
 gahamnam:  {n:'Gà hầm nấm hương',need:{thitga:1,namhuong:1},e:210,buff:'mine',hoc:'namhuong',sh:'noi',c:['#d8a050','#7a4a22'],cach:['Gà chặt miếng, xào săn.','Thêm nấm hương và nước.','Hầm nhỏ lửa một giờ.']},
 trahoamua: {n:'Trà hoa mua',need:{hoamua:2},e:45,buff:'sp',hoc:'hoamua',sh:'ly',c:['#c84ab8','#f0b0e8'],cach:['Hoa mua phơi khô.','Hãm với nước sôi như hãm trà.']},
 tralinhchi:{n:'Trà linh chi',need:{linhchi:1},e:180,buff:'mine',hoc:'linhchi',sh:'ly',c:['#8a2a1a','#e07a40'],cach:['Linh chi thái lát mỏng.','Đun nhỏ lửa với nước tới khi ra màu đỏ nâu.','Uống ấm, thêm mật ong nếu thích.']},
 gahamlc:   {n:'Gà hầm linh chi',need:{thitga:1,linhchi:1,gunggio:1},e:330,buff:'mine',hoc:'linhchi',sh:'noi',c:['#8a2a1a','#e8c890'],cach:['Gà rừng chặt miếng.','Cho linh chi và gừng gió vào nồi.','Hầm lửa nhỏ thật lâu cho ngọt nước.']},
 gahamsam:  {n:'Gà hầm sâm núi',need:{thitga:1,samnl:1},e:460,buff:'mine',hoc:'samnl',sh:'noi',c:['#e8d8b0','#c82a2a'],cach:['Sâm rửa sạch, để nguyên củ.','Nhồi sâm vào bụng gà rừng.','Hầm cách thủy tới khi thịt mềm rục.']},
 trasam:    {n:'Trà sâm mật ong',need:{samnl:1,matong:1},e:390,buff:'sp',hoc:'samnl',sh:'ly',c:['#e8d8b0','#f0b030'],cach:['Sâm thái lát mỏng.','Ngâm trong mật ong ba ngày.','Pha với nước ấm mà uống.']}};
for(const k in MONR){const M=MONR[k];if(!Object.keys(M.need).every(i=>ITEMS[i]))continue;MONQ[k]=M;DISH[k]={n:M.n,need:M.need,e:M.e,buff:M.buff,c:M.c};
 ITEMS[k]={n:M.n,t:'food',price:Math.round(Object.entries(M.need).reduce((a,[i,n])=>a+(ITEMS[i]?ITEMS[i].price:5)*n,0)*1.6+20),e:M.e,buff:M.buff};
 (MONQ_BY[M.hoc]=MONQ_BY[M.hoc]||[]).push(k)}
GOALS.push({k:'monrung',n:'Nấu một món từ cây rừng',t:s=>s.cooked&&Object.keys(MONR).some(k=>s.cooked[k])});
