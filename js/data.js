'use strict';
// ================= DỮ LIỆU: thiết bị, sinh vật, kho báu, nhiệm vụ, khu vực =================
// Thêm sinh vật / kho báu / khu vực mới chỉ cần thêm một dòng ở đây.

// Thiết bị: 5 cấp mỗi loại. p = giá nâng cấp lên cấp đó.
const EQUIP={
 tank:{n:'Bình oxy',u:'giây oxy',lv:[{v:90},{v:130,p:600},{v:180,p:3000},{v:240,p:10500},{v:320,p:28000},{v:420,p:60000}]},
 suit:{n:'Bộ đồ lặn',u:'m sâu tối đa',lv:[{v:22,hp:100,lamp:60},{v:36,hp:120,lamp:80,p:800},{v:50,hp:140,lamp:100,p:4000},{v:65,hp:170,lamp:120,p:13500},{v:85,hp:200,lamp:150,p:36000},{v:150,hp:240,lamp:180,p:90000}]},
 fins:{n:'Chân vịt',u:'tốc độ bơi',lv:[{v:72},{v:84,p:500},{v:96,p:2800},{v:108,p:9000},{v:122,p:24000}]},
 gun:{n:'Súng lao gây mê',u:'sức gây mê',lv:[{v:20,cd:.9},{v:30,cd:.8,p:700},{v:42,cd:.7,p:3600},{v:56,cd:.6,p:12000},{v:75,cd:.5,p:32000}]},
 net:{n:'Lưới và túi',u:'sức chứa',lv:[{v:12,sz:1},{v:18,sz:2,p:600},{v:26,sz:2,p:3200},{v:36,sz:3,p:11400},{v:50,sz:3,p:30000}]}};
const EQK=Object.keys(EQUIP);

// Sinh vật. sz: cỡ (lưới cấp sz trở lên mới bắt được). hp: sức chịu gây mê (0 = bắt ngay bằng lưới).
// ai: school (đàn) patrol (tuần tra) hide (vùi cát) burrow (chui hang) walker (bò đáy) drift (trôi) puff (phồng gai)
//     ambush (rình trong hốc) predator (săn mồi) apex (cá lớn) shy (chỉ quét, không bắt)
// d: độ sâu [từ,đến] m. night: chỉ ra đêm. dmg: sát thương khi chạm/cắn.
const CREA={
 cahe:   {n:'Cá hề cam',sz:1,hp:0,w:1,price:40,d:[3,18],ai:'school',sp:34,cnt:5,len:9,c:['#f07a1a','#ffffff','#1a1410'],tip:'Sống quanh hải quỳ, thấy người là lẩn vào xúc tu.'},
 cabuom: {n:'Cá bướm vàng',sz:1,hp:0,w:1,price:55,d:[4,22],ai:'patrol',sp:30,cnt:3,len:10,c:['#f8d030','#ffffff','#1a1410'],tip:'Bơi thành cặp dọc rạn san hô.'},
 cathia: {n:'Cá thia xanh',sz:1,hp:0,w:1,price:30,d:[3,25],ai:'school',sp:40,cnt:8,len:7,c:['#3aa8f0','#a8e0ff','#103050'],tip:'Đi thành đàn lớn, đổi hướng rất nhanh.'},
 cadUoi: {n:'Cá đuối cát',sz:2,hp:25,w:3,price:180,d:[8,40],ai:'hide',sp:46,cnt:1,len:18,c:['#c8a878','#e8d0a0','#5a4028'],tip:'Vùi mình dưới cát, chỉ lộ đôi mắt.'},
 cuada:  {n:'Cua đá đỏ',sz:1,hp:10,w:1,price:70,d:[5,45],ai:'walker',sp:18,cnt:2,len:10,c:['#c8402a','#f08060','#3a1010'],tip:'Bò ngang dưới đáy, kẹp đau nếu chạm.',dmg:4},
 tomtit: {n:'Tôm tít bảy màu',sz:1,hp:12,w:1,price:140,d:[10,40],ai:'burrow',sp:70,cnt:1,len:10,c:['#3ac87a','#f04a8a','#f8d030'],tip:'Nấp trong hang nhỏ, phóng ra cực nhanh.'},
 mucong: {n:'Mực ống đêm',sz:2,hp:20,w:2,price:210,d:[8,45],ai:'patrol',sp:52,cnt:2,len:14,night:1,ink:1,c:['#e8b8c8','#fff0f4','#7a3a5a'],tip:'Chỉ ra kiếm ăn ban đêm, phun mực khi bị đuổi.'},
 bachtuoc:{n:'Bạch tuộc đá',sz:2,hp:35,w:3,price:320,d:[15,55],ai:'ambush',sp:40,cnt:1,len:14,c:['#a85a3a','#d8885a','#4a2010'],tip:'Đổi màu giống đá, rất khó nhìn ra.'},
 ruabien:{n:'Rùa biển xanh',sz:2,hp:50,w:6,price:900,d:[3,30],ai:'shy',sp:20,cnt:1,len:26,c:['#4a8a5a','#a8c870','#2a4a2a'],tip:'Bơi chậm rãi gần mặt nước. Bắn lao cho ngất rồi quăng lưới, đẹp nhất khi thả vào hồ trưng bày.'},
 canoc:  {n:'Cá nóc gai',sz:1,hp:15,w:2,price:160,d:[8,40],ai:'puff',sp:24,cnt:1,len:11,c:['#d8c870','#f8f0c0','#5a5020'],tip:'Phồng tròn đầy gai khi sợ. Chạm vào là bị đâm.',dmg:8},
 luonvan:{n:'Lươn biển vằn',sz:2,hp:30,w:3,price:280,d:[12,55],ai:'ambush',sp:60,cnt:1,len:24,c:['#d8c040','#3a3020','#f8f0a0'],tip:'Rình trong hốc đá, lao ra cắn khi lại gần.',dmg:12},
 camu:   {n:'Cá mú nghệ',sz:2,hp:40,w:4,price:260,d:[12,50],ai:'patrol',sp:34,cnt:1,len:18,c:['#c87a3a','#f0b070','#5a3010'],tip:'Cá to chậm chạp, thích nằm cạnh tàu đắm.'},
 suatrang:{n:'Sứa trăng',sz:1,hp:0,w:1,price:90,d:[15,70],ai:'drift',sp:10,cnt:2,len:12,glow:1,c:['#b8d8ff','#f0f8ff','#6a8ac8'],tip:'Phát sáng trong bóng tối. Chạm xúc tu là bị chích.',dmg:6},
 canhong:{n:'Cá nhồng bạc',sz:2,hp:45,w:4,price:380,d:[20,65],ai:'predator',sp:76,cnt:1,len:22,c:['#b8c8d8','#f0f8ff','#3a4a5a'],tip:'Kẻ săn mồi nhanh nhẹn, sẽ lao vào người lặn.',dmg:14},
 camap:  {n:'Cá mập rạn đầu trắng',sz:3,hp:220,w:10,price:2200,d:[30,75],ai:'apex',sp:58,cnt:1,len:40,c:['#7a8a9a','#e8eef4','#2a3440'],tip:'Sinh vật khổng lồ của rạn. Nên đi nhóm để bắt.',dmg:22,big:1},
 // ---- Rừng Tảo (z:'kelp'). ai mới: cling (bám thân tảo, lẩn khi bị lao tới nhanh) camo (ngụy trang) static (nằm yên) guard (xua đuổi). zap: chích điện khi vùi cát
 cadia:  {n:'Cá dìa',z:'kelp',sz:1,hp:0,w:1,price:35,d:[20,40],ai:'school',sp:36,cnt:6,len:10,c:['#c8a040','#f0d880','#4a3a18'],tip:'Đi thành đàn gặm tảo. Gai vây có độc nhẹ, cầm cẩn thận.'},
 cangua: {n:'Cá ngựa',z:'kelp',sz:1,hp:0,w:1,price:260,d:[20,40],ai:'cling',sp:8,cnt:1,len:8,c:['#f0a030','#ffd890','#6a3a10'],tip:'Quấn đuôi vào thân tảo. Bơi chậm lại gần, lao nhanh là nó lẩn mất.'},
 mucnang:{n:'Mực nang',z:'kelp',sz:2,hp:22,w:2,price:240,d:[22,45],ai:'camo',sp:44,cnt:1,len:14,ink:1,c:['#c89a70','#f4e0c0','#5a3a28'],tip:'Đổi màu lẫn vào nền. Bị đuổi thì phun mực rồi chạy.'},
 cachivoi:{n:'Cá chìa vôi',z:'kelp',sz:1,hp:0,w:1,price:150,d:[20,42],ai:'cling',sp:10,cnt:1,len:14,c:['#a8802a','#e0b040','#3a2e10'],tip:'Thân dài như que, đứng thẳng giữa các lá tảo.'},
 nhimbien:{n:'Nhím biển',z:'kelp',sz:1,hp:0,w:1,price:80,d:[20,50],ai:'static',sp:0,cnt:1,len:10,c:['#48308a','#b08af0','#18203a'],tip:'Bám đá, gặm tảo. Chạm vào là bị gai đâm.',dmg:5},
 camaotien:{n:'Cá mao tiên',z:'kelp',sz:2,hp:28,w:2,price:300,d:[24,48],ai:'guard',sp:22,cnt:1,len:16,c:['#b85a44','#fff4d0','#4a2224'],tip:'Gai có độc. Không chạy trốn mà dang vây xua người lại gần. Nên bắn lao.',dmg:10},
 caduoidien:{n:'Cá đuối điện',z:'kelp',sz:2,hp:30,w:3,price:420,d:[36,50],ai:'hide',zap:1,sp:40,cnt:1,len:18,c:['#a8743e','#d8a86a','#2c1a14'],tip:'Vùi dưới cát ở đáy rừng. Lại quá gần sẽ bị chích điện.',dmg:12},
 baongu: {n:'Bào ngư',z:'kelp',sz:1,hp:0,w:1,price:520,d:[36,50],ai:'static',sp:0,cnt:1,len:12,c:['#8a84aa','#5ae0b0','#29273e'],tip:'Bám chặt vào đá ở đáy rừng. Vỏ óng ánh như cầu vồng.'},
 camukl: {n:'Cá mú khổng lồ',z:'kelp',sz:3,hp:260,w:10,price:3200,d:[38,50],ai:'giant',tag:1,sp:16,cnt:1,len:56,big:1,c:['#7a4e2a','#d8a86a','#2c1a14'],tip:'To gần bằng ba người, lượn chậm giữa các thân tảo. Bắn lao cho ngất rồi quăng lưới lớn để bắt, hoặc giữ nút Quét để gắn thẻ rồi thả.'}};
Object.assign(CREA,{
 camuhang:{n:'Cá mù hang',z:'cave',sz:1,hp:0,w:1,price:90,d:[30,70],ai:'school',sp:30,cnt:5,len:9,c:['#e8b8b8','#fff0f0','#8a5a6a'],tip:'Không có mắt, bơi theo đàn bằng cảm giác dòng nước.'},
 tomhum:{n:'Tôm hùm gai',z:'cave',sz:2,hp:30,w:3,price:700,d:[35,70],ai:'walker',sp:16,cnt:1,len:18,c:['#a8502a','#e8a050','#3a1408'],tip:'Bò dọc đáy hang. Gai cứng, bắn lao cho ngất rồi mới bắt.',dmg:5},
 cuanhen:{n:'Cua nhện',z:'cave',sz:2,hp:20,w:2,price:490,d:[40,70],ai:'walker',sp:12,cnt:1,len:20,c:['#c8784a','#f4c890','#4a2010'],tip:'Chân dài lêu nghêu, bò chậm trên đá.'},
 giunlua:{n:'Giun lửa',z:'cave',sz:1,hp:0,w:1,price:160,d:[35,70],ai:'static',sp:0,cnt:2,len:10,glow:1,c:['#f0803a','#ffd890','#5a2010'],tip:'Phát sáng cam trên vách hang. Lông gai làm rát da khi chạm.',dmg:6},
 mucdom:{n:'Mực đom đóm',z:'cave',sz:1,hp:0,w:1,price:220,d:[45,70],ai:'school',sp:34,cnt:4,len:10,glow:1,c:['#6ac8ff','#d8f4ff','#1a4a8a'],tip:'Đàn mực nhỏ nhấp nháy ánh xanh trong bóng tối.'},
 cacoc:{n:'Cá cóc hang',z:'cave',sz:2,hp:26,w:2,price:590,d:[38,70],ai:'ambush',sp:50,cnt:1,len:14,c:['#8a6a4a','#c8a070','#2a1a10'],tip:'Nằm im như hòn đá, đong đưa mồi câu trên đầu.'},
 bachtuockl:{n:'Bạch tuộc khổng lồ',z:'cave',sz:3,hp:240,w:9,price:4590,d:[56,72],ai:'giant',tag:1,sp:14,cnt:1,len:50,big:1,c:['#b85a44','#f0a080','#4a1a14'],tip:'Ẩn trong khoang sâu nhất, vươn tua dài chộp cá nhỏ. Bắn lao cho ngất rồi quăng lưới lớn, hoặc giữ nút Quét để gắn thẻ rồi thả.'},
 // ---- Tàu Đắm (z:'wreck')
 casonda:{n:'Cá sơn đá',z:'wreck',sz:1,hp:0,w:1,price:90,d:[38,62],ai:'school',sp:30,cnt:4,len:11,c:['#d8402a','#ffb0a0','#5a1410'],tip:'Mắt to, đỏ rực, đi thành đàn nhỏ quanh mạn tàu.'},
 cachimden:{n:'Cá chim đen',z:'wreck',sz:1,hp:0,w:1,price:140,d:[38,60],ai:'school',sp:28,cnt:3,len:12,c:['#3a3a4a','#8a8aa0','#12121a'],tip:'Thân dẹt cao, lượn chậm trên boong tàu.'},
 cabop:{n:'Cá bớp',z:'wreck',sz:2,hp:40,w:4,price:420,d:[40,62],ai:'patrol',sp:40,cnt:1,len:24,c:['#4a3a2a','#c8b090','#1a120a'],tip:'Thân dài sọc sẫm, tuần tra quanh xác tàu. Bắn ngất rồi bắt.'},
 cabohom:{n:'Cá bò hòm',z:'wreck',sz:2,hp:14,w:2,price:300,d:[40,60],ai:'shy',sp:18,cnt:1,len:12,c:['#e8c030','#fff4b0','#3a3010'],tip:'Mình vuông như hộp, chấm đen. Bơi vụng về, hay trốn vào khoang.'},
 camatquy:{n:'Cá mặt quỷ',z:'wreck',sz:2,hp:24,w:2,price:520,d:[44,62],ai:'camo',sp:46,cnt:1,len:14,dmg:6,c:['#7a6a5a','#b8a080','#2a2018'],tip:'Nằm im giả làm đá trên sàn tàu. Gai lưng có độc, chớ chạm vào.'},
 saobien:{n:'Sao biển gai',z:'wreck',sz:1,hp:0,w:1,price:110,d:[40,64],ai:'static',sp:0,cnt:2,len:10,c:['#e85a3a','#ffb080','#5a1a10'],tip:'Bám trên ván tàu mục, nhặt bằng lưới.'},
 cuaanso:{n:'Cua ẩn sĩ',z:'wreck',sz:1,hp:8,w:1,price:150,d:[40,64],ai:'walker',sp:10,cnt:2,len:10,c:['#d86a3a','#f8c090','#4a2010'],tip:'Mượn vỏ ốc làm nhà, bò lổm ngổm dưới đáy cát.'},
 nhamvoi:{n:'Cá nhám voi',z:'wreck',sz:3,hp:300,w:12,price:3800,d:[42,60],ai:'giant',tag:1,sp:14,cnt:1,len:64,big:1,c:['#3a5a78','#e8eef4','#16243a'],tip:'Cá lớn nhất biển, hiền lành, há miệng lọc nước quanh xác tàu. Giữ nút Quét để gắn thẻ, hoặc bắn ngất rồi quăng lưới lớn.'},
 // ---- Rừng Sứa (z:'jelly')
 sualua:{n:'Sứa lửa',z:'jelly',sz:1,hp:0,w:1,price:160,d:[48,76],ai:'drift',sp:10,cnt:3,len:12,glow:1,dmg:10,c:['#f06a3a','#ffd0a0','#7a1a10'],tip:'Đỏ rực như than hồng. Chạm xúc tu là bỏng rát, mất nhiều máu.'},
 suahop:{n:'Sứa hộp',z:'jelly',sz:1,hp:0,w:1,price:480,d:[55,76],ai:'drift',sp:18,cnt:1,len:12,dmg:16,c:['#d8f0ff','#ffffff','#6a8aa8'],tip:'Gần như trong suốt, trôi nhanh. Nọc cực mạnh, quét từ xa rồi tránh ra.'},
 suadia:{n:'Sứa đĩa xanh',z:'jelly',sz:1,hp:0,w:1,price:120,d:[48,72],ai:'drift',sp:8,cnt:3,len:14,glow:1,c:['#6aa8ff','#d0e8ff','#1a3a8a'],tip:'Hiền lành, tán dày như cái đĩa. Bắt bằng lưới.'},
 sualuoc:{n:'Sứa lược',z:'jelly',sz:1,hp:0,w:1,price:220,d:[50,76],ai:'drift',sp:12,cnt:2,len:10,glow:1,c:['#f0d8ff','#ffffff','#8a5ac8'],tip:'Không có nọc. Các hàng lông bơi nhấp nháy bảy màu.'},
 caden:{n:'Cá đèn lồng',z:'jelly',sz:1,hp:0,w:1,price:90,d:[50,78],ai:'school',sp:32,cnt:5,len:8,glow:1,c:['#4a5a7a','#9ae4ff','#141c2a'],tip:'Đàn cá nhỏ có đốm sáng hai bên thân.'},
 camattrang:{n:'Cá mặt trăng',z:'jelly',sz:2,hp:50,w:6,price:1100,d:[50,72],ai:'patrol',sp:16,cnt:1,len:26,c:['#9aa8b8','#e8eef4','#3a4450'],tip:'Thân tròn dẹt khổng lồ, chuyên ăn sứa. Bắn ngất rồi bắt.'},
 carangnanh:{n:'Cá răng nanh',z:'jelly',sz:2,hp:20,w:2,price:460,d:[58,78],ai:'ambush',sp:58,cnt:1,len:14,dmg:6,c:['#3a2a3a','#7a5a6a','#100810'],tip:'Răng dài quá cỡ, rình trong hốc cột đá rồi lao ra cắn.'},
 suabom:{n:'Sứa bờm sư tử',z:'jelly',sz:3,hp:280,w:10,price:4200,d:[60,74],ai:'giant',tag:1,sp:10,cnt:1,len:44,big:1,glow:1,dmg:6,c:['#f0a040','#ffe0a0','#7a3a10'],tip:'Tán to như cái dù, xúc tu dài hàng chục mét. Giữ nút Quét để gắn thẻ nhưng chớ lại quá gần; hoặc bắn ngất rồi quăng lưới lớn.'},
 // ---- Vực Thẳm (z:'abyss')
 carIU:{n:'Cá rìu bạc',z:'abyss',sz:1,hp:0,w:1,price:120,d:[70,150],ai:'school',sp:30,cnt:5,len:8,glow:1,c:['#c8d8e8','#ffffff','#4a5a6a'],tip:'Thân mỏng như lưỡi rìu, bụng phát sáng xanh để ẩn mình.'},
 carongden:{n:'Cá rồng đen',z:'abyss',sz:2,hp:22,w:2,price:540,d:[80,150],ai:'patrol',sp:40,cnt:1,len:22,glow:1,dmg:5,c:['#1a1a24','#4a4a6a','#08080c'],tip:'Đen tuyền, râu cằm có đèn đỏ. Răng như kim.'},
 caanko:{n:'Cá cần câu',z:'abyss',sz:2,hp:26,w:3,price:640,d:[90,150],ai:'ambush',sp:50,cnt:1,len:16,glow:1,dmg:7,c:['#3a2a2a','#7a5a4a','#140c0c'],tip:'Treo ngọn đèn trước miệng để dụ mồi. Thấy ánh sáng lơ lửng giữa bóng tối thì coi chừng.'},
 chinhnuot:{n:'Cá chình miệng túi',z:'abyss',sz:2,hp:24,w:3,price:580,d:[100,150],ai:'ambush',sp:44,cnt:1,len:30,c:['#2a2030','#5a4a6a','#0c0810'],tip:'Miệng to quá cỡ như cái túi, đuôi có đốm sáng hồng.'},
 bachtuoctai:{n:'Bạch tuộc tai voi',z:'abyss',sz:1,hp:0,w:1,price:720,d:[100,150],ai:'drift',sp:10,cnt:1,len:14,c:['#f0a8b0','#ffe0e4','#8a4a5a'],tip:'Vẫy hai vây như đôi tai để bay chầm chậm. Bắt bằng lưới.'},
 giunong:{n:'Giun ống khổng lồ',z:'abyss',sz:1,hp:0,w:2,price:340,d:[130,150],ai:'static',sp:0,cnt:2,len:12,c:['#e8e0d0','#e83a3a','#5a1010'],tip:'Mọc thành bụi quanh miệng phun nhiệt dưới đáy vực.'},
 cuayeti:{n:'Cua lông trắng',z:'abyss',sz:2,hp:16,w:2,price:680,d:[130,150],ai:'walker',sp:10,cnt:2,len:14,c:['#f0ece4','#ffffff','#8a8478'],tip:'Càng phủ lông trắng, sống quanh miệng phun nhiệt.'},
 mucthan:{n:'Mực khổng lồ',z:'abyss',sz:3,hp:340,w:14,price:5200,d:[110,145],ai:'giant',tag:1,sp:16,cnt:1,len:66,big:1,dmg:8,c:['#c84a3a','#f0a080','#4a1410'],tip:'Mắt to bằng cái đĩa, hai xúc tu dài chộp mồi. Giữ nút Quét để gắn thẻ từ xa, hoặc bắn ngất rồi quăng lưới lớn.'},
 chinhhang:{n:'Cá chình hang',z:'cave',sz:2,hp:34,w:3,price:650,d:[40,70],ai:'ambush',sp:64,cnt:1,len:30,c:['#5a6a7a','#a8b8c8','#1a2028'],tip:'Thò đầu khỏi hốc đá rồi lao ra rất nhanh.'}});
// cá hiếm theo mùa (theo tháng thật): mỗi mùa một loài ánh màu, chỉ 1 con mỗi lượt lặn, giá cao
const SEASONS=['Xuân','Hạ','Thu','Đông'];
for(const [k,base,n,price,tint,season,tip] of [
 ['cahekim','cahe','Cá hề ánh kim',900,'#ffd040',0,'Chỉ gặp vào mùa Xuân. Vảy ánh vàng như đồng xu mới.'],
 ['canguangoc','cangua','Cá ngựa ngọc',2600,'#7af0c8',1,'Chỉ gặp vào mùa Hạ. Thân trong như ngọc bích.'],
 ['caboploa','cabop','Cá bớp vảy lửa',3400,'#ff7a3a',2,'Chỉ gặp vào mùa Thu. Sọc cam rực như than hồng.'],
 ['mucdomtim','mucdom','Mực đom đóm tím',2200,'#c070ff',3,'Chỉ gặp vào mùa Đông. Nhấp nháy ánh tím giữa hang tối.']])
 CREA[k]=Object.assign({},CREA[base],{n,price,cnt:1,base,tint,season,rare:1,tip});
const seasonNow=()=>Math.floor(new Date().getMonth()/3);
const CREK=Object.keys(CREA);
const zoneOf=k=>CREA[k].z||'reef';

// Kho báu: nơi có (chest = trong rương, floor = rơi trên đáy, oyster = trong con trai), độ sâu tối thiểu
const TRES={
 ngoctrai:{n:'Ngọc trai trắng',price:120,w:1,src:'oyster'},
 ngocden: {n:'Ngọc trai đen',price:480,w:1,src:'oyster'},
 xuvang:  {n:'Đồng xu vàng cổ',price:90,w:1,src:'floor',d:0},
 nhanbac: {n:'Nhẫn bạc khắc sóng',price:260,w:1,src:'floor',d:12},
 labandong:{n:'La bàn đồng',price:420,w:2,src:'chest',d:0},
 binhgom: {n:'Bình gốm cổ',price:520,w:3,src:'chest',d:10},
 hopnhac: {n:'Hộp nhạc gỉ',price:680,w:2,src:'chest',d:18},
 mienbando:{n:'Mảnh bản đồ cổ',price:750,w:1,src:'chest',d:25},
 tuongrua:{n:'Tượng rùa ngọc bích',price:1200,w:3,src:'chest',d:35},
 vuongmien:{n:'Vương miện san hô',price:2400,w:3,src:'chest',d:50},
 // Rừng Tảo (z:'kelp'); d tính theo độ sâu của rương
 xautien: {n:'Xâu tiền đồng',z:'kelp',price:140,w:1,src:'floor',d:0},
 chuongdong:{n:'Chuông đồng ghe cổ',z:'kelp',price:360,w:2,src:'chest',d:0},
 denbao:  {n:'Đèn bão thợ lặn xưa',z:'kelp',price:520,w:2,src:'chest',d:20},
 hophophach:{n:'Hộp hổ phách',z:'kelp',price:1400,w:2,src:'chest',d:36},
 tuongcamu:{n:'Tượng cá mú bằng đồng',z:'kelp',price:2600,w:3,src:'chest',d:40},
 manhgom:{n:'Mảnh gốm men lam',z:'cave',price:220,w:1,src:'floor',d:0},
 amdong:{n:'Ấm đồng cổ',z:'cave',price:570,w:2,src:'chest',d:0},
 kiemgi:{n:'Thanh kiếm gỉ sét',z:'cave',price:1050,w:2,src:'chest',d:30},
 chuoiluuly:{n:'Chuỗi ngọc lưu ly',z:'cave',price:2160,w:1,src:'chest',d:45},
 tuongbt:{n:'Tượng bạch tuộc vàng',z:'cave',price:4050,w:3,src:'chest',d:55},
 xubac:{n:'Đồng xu bạc',z:'wreck',price:180,w:1,src:'floor',d:0},
 ongnhom:{n:'Ống nhòm đồng',z:'wreck',price:480,w:2,src:'chest',d:0},
 kinhlucphan:{n:'Kính lục phân',z:'wreck',price:900,w:2,src:'chest',d:44},
 antrien:{n:'Ấn triện ngọc bích',z:'wreck',price:1700,w:1,src:'chest',d:50},
 hopchau:{n:'Hộp châu báu thuyền trưởng',z:'wreck',price:3200,w:3,src:'cap',d:0},
 ngocsang:{n:'Ngọc phát quang',z:'jelly',price:200,w:1,src:'floor',d:0},
 hopnhac:{n:'Hộp nhạc đồng',z:'jelly',price:520,w:2,src:'chest',d:0},
 labanbac:{n:'La bàn bạc',z:'jelly',price:950,w:2,src:'chest',d:60},
 vongngoc:{n:'Vòng ngọc trai đen',z:'jelly',price:1800,w:1,src:'chest',d:68},
 tuongsua:{n:'Tượng sứa pha lê',z:'jelly',price:3300,w:3,src:'chest',d:73},
 thienthach:{n:'Mảnh thiên thạch',z:'abyss',price:260,w:1,src:'floor',d:0},
 dongho:{n:'Đồng hồ bỏ túi vàng',z:'abyss',price:650,w:1,src:'chest',d:0},
 matna:{n:'Mặt nạ đồng cổ',z:'abyss',price:1200,w:2,src:'chest',d:100},
 ngoclam:{n:'Ngọc lam đáy vực',z:'abyss',price:2400,w:1,src:'chest',d:130},
 vuongmien2:{n:'Vương miện Thủy Thần',z:'abyss',price:5000,w:3,src:'chest',d:140}};
const tzone=k=>TRES[k].z||'reef';
const TREK=Object.keys(TRES);
const itemInfo=id=>CREA[id]||TRES[id];
const itemW=id=>(itemInfo(id)||{}).w||1;

// Nhiệm vụ: t = loại (catch|treasure|scan|depth|sell|coop), k = mục tiêu, n = số lượng
const MISS=[
 {id:'m1',t:'catch',k:'cahe',n:5,r:100,n0:'Bắt 5 cá hề cam'},
 {id:'m2',t:'treasure',k:['ngoctrai','ngocden'],n:3,r:250,n0:'Tìm 3 viên ngọc trai'},
 {id:'m3',t:'scan',k:'ruabien',n:1,r:350,n0:'Quét rùa biển xanh'},
 {id:'m4',t:'depth',n:45,r:500,n0:'Lặn xuống tới 45 m'},
 {id:'m5',t:'treasure',k:'chest',n:3,r:400,n0:'Mở 3 rương kho báu'},
 {id:'m6',t:'sell',n:2000,r:300,n0:'Bán hàng được 2.000 vàng'},
 {id:'m7',t:'scan',k:'all',n:8,r:600,n0:'Quét 8 loài khác nhau'},
 {id:'m8',t:'catch',k:'camap',n:1,r:2000,n0:'Bắt cá mập rạn đầu trắng (nên đi nhóm)'},
 {id:'k1',z:'kelp',t:'catch',k:'cadia',n:5,r:300,n0:'Bắt 5 cá dìa'},
 {id:'k2',z:'kelp',t:'catch',k:'cangua',n:1,r:450,n0:'Tìm và bắt 1 cá ngựa'},
 {id:'k3',z:'kelp',t:'depth',n:45,r:700,n0:'Lặn tới 45 m ở Rừng Tảo'},
 {id:'k4',z:'kelp',t:'tag',k:'camukl',n:1,r:1200,n0:'Gắn thẻ cá mú khổng lồ'},
 {id:'v1',z:'cave',t:'catch',k:'tomhum',n:2,r:400,n0:'Bắt 2 tôm hùm gai'},
 {id:'v2',z:'cave',t:'scan',k:'mucdom',n:1,r:350,n0:'Quét mực đom đóm'},
 {id:'v3',z:'cave',t:'depth',n:65,r:900,n0:'Lặn tới 65 m ở Vực Đá Ngầm'},
 {id:'v4',z:'cave',t:'tag',k:'bachtuockl',n:1,r:1400,n0:'Gắn thẻ bạch tuộc khổng lồ'},
 {id:'w1',z:'wreck',t:'catch',k:'cabop',n:2,r:450,n0:'Bắt 2 cá bớp'},
 {id:'w2',z:'wreck',t:'hatch',n:3,r:600,n0:'Cạy mở 3 cửa sập'},
 {id:'w3',z:'wreck',t:'treasure',k:'hopchau',n:1,r:1000,n0:'Tìm hộp châu báu thuyền trưởng'},
 {id:'w4',z:'wreck',t:'tag',k:'nhamvoi',n:1,r:1500,n0:'Gắn thẻ cá nhám voi'},
 {id:'j1',z:'jelly',t:'catch',k:'sualuoc',n:3,r:450,n0:'Bắt 3 sứa lược'},
 {id:'j2',z:'jelly',t:'scan',k:'suahop',n:1,r:450,n0:'Quét sứa hộp'},
 {id:'j3',z:'jelly',t:'depth',n:75,r:1100,n0:'Lặn tới 75 m ở Rừng Sứa'},
 {id:'j4',z:'jelly',t:'tag',k:'suabom',n:1,r:1700,n0:'Gắn thẻ sứa bờm sư tử'},
 {id:'a1',z:'abyss',t:'catch',k:'cuayeti',n:2,r:700,n0:'Bắt 2 cua lông trắng'},
 {id:'a2',z:'abyss',t:'scan',k:'caanko',n:1,r:600,n0:'Quét cá cần câu'},
 {id:'a3',z:'abyss',t:'depth',n:140,r:1800,n0:'Chạm đáy vực 140 m'},
 {id:'a4',z:'abyss',t:'tag',k:'mucthan',n:1,r:2500,n0:'Gắn thẻ mực khổng lồ'}];

// Khu vực (Prototype 0.1 mới có Rạn San Hô; các vùng khác đã khai báo điều kiện để mở sau)
const ZONES={
 reef:{n:'Rạn San Hô',w:230,h:84,need:null,d:'0–60 m'},
 kelp:{n:'Rừng Tảo',w:200,h:62,need:{suit:1},d:'20–50 m'},
 cave:{n:'Vực Đá Ngầm',w:170,h:86,need:{tank:2},d:'15–70 m'},
 wreck:{n:'Tàu Đắm',w:190,h:74,need:{suit:2},d:'40–65 m'},
 jelly:{n:'Rừng Sứa',w:180,h:86,need:{suit:3},d:'50–78 m'},
 abyss:{n:'Vực Thẳm',w:150,h:156,need:{suit:5},d:'20–148 m'}};
const ZONEK=Object.keys(ZONES);
const DAY_LEN=600,NIGHT_FROM=.72;   // một ngày dưới biển = 10 phút; 28% cuối là đêm
