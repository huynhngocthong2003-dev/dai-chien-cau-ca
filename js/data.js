'use strict';
// ===== Thế giới =====
let W=960;const WMAX=1760,H=540,TOP=170,BOT=800,WORLD=7000;let VEND=1400;
let ARENA=[5900,6620],GATE_X=6790,BOSS_X=6400;
const DAY_LEN=360; // giây cho một ngày trong game

// ===== Chỉ số =====
const STATS=['str','agi','int','vit','per'];
const STAT_N={str:'Sức mạnh',agi:'Nhanh nhẹn',int:'Trí tuệ',vit:'Thể lực',per:'Tinh thần'};
const STAT_S={str:'STR',agi:'AGI',int:'INT',vit:'VIT',per:'PER'};
const STAT_D={
 str:'Sát thương vật lý: chỉ số tấn công của các chức cận chiến và cung. Pháp sư, Mục sư, Tử Linh Sư nhận rất ít.',
 agi:'Tốc đánh, tỉ lệ chí mạng, tốc chạy. Chỉ cộng rất ít sát thương.',
 int:'Sát thương phép: chỉ số tấn công của Pháp sư, Mục sư, Tử Linh Sư. Tăng năng lượng tối đa và hồi năng lượng cho mọi chức.',
 vit:'Máu tối đa và giảm sát thương nhận vào.',
 per:'Giảm hồi chiêu, tăng vàng rơi, giúp nhìn thấy những thứ bị ẩn giấu.'};

// ===== Nghề =====
const CLASSES={
 knight:{n:'Hiệp sĩ',role:'Đỡ đòn · Cận chiến',diff:1,base:{str:12,agi:6,int:4,vit:13,per:5},coef:{str:2,vit:.7},hpM:1.2,rng:70,kind:'melee',col:'#7fb2ff',slash:'#dcEAff',skills:['shock','aegis','judge'],
  d:'Kỵ sĩ giáp thép giữ biên làng. Trâu bò, đứng tuyến đầu, khống chế quái bằng khiên.'},
 archer:{n:'Cung thủ',role:'Tầm xa · Sát thương',diff:2,base:{str:6,agi:12,int:4,vit:7,per:11},coef:{agi:2,per:.8},hpM:.9,rng:620,kind:'bow',col:'#8fe388',slash:'#e9ffd9',skills:['rain','flip','storm'],
  d:'Thợ săn rừng mắt tinh. Bắn nhanh từ xa, nhảy lùi né đòn cực linh hoạt.'},
 barb:{n:'Chiến binh rìu',role:'Cận chiến · Diện rộng',diff:1,base:{str:15,agi:6,int:3,vit:11,per:5},coef:{str:2.4},hpM:1.1,rng:82,kind:'melee',col:'#ff9a5c',slash:'#ffd2a8',skills:['spin','slam','fury'],
  d:'Chiến binh phương bắc. Mỗi nhát rìu quét bay cả một đám quái.'},
 rogue:{n:'Sát thủ',role:'Cận chiến · Dồn sát thương',diff:3,base:{str:8,agi:15,int:4,vit:6,per:7},coef:{agi:2.1,str:.5},hpM:.85,rng:58,kind:'melee',col:'#c59bff',slash:'#eadcff',skills:['dash','venom','thousand'],
  d:'Bóng đêm không tiếng động. Ra đòn cực nhanh, chí mạng cao nhưng máu mỏng.'},
 mage:{n:'Pháp sư',role:'Phép thuật · Diện rộng',diff:2,base:{str:3,agi:7,int:15,vit:6,per:9},coef:{int:2.6},hpM:.8,rng:540,kind:'magic',col:'#7fd3ff',slash:'#bfe8ff',skills:['fireball','frost','meteor'],
  d:'Học giả tháp sao. Máu thấp nhưng phép nổ lan quét sạch cả bầy quái.'},
 cleric:{n:'Mục sư',role:'Hồi phục · Phép ánh sáng',diff:1,base:{str:8,agi:5,int:12,vit:11,per:5},coef:{int:1.6,str:.9,vit:.4},hpM:1.05,rng:480,kind:'holy',col:'#ffe08a',slash:'#fff3c4',skills:['holy','hammer','angel'],
  d:'Tu sĩ đền Hừng Đông. Vừa đánh vừa tự hồi máu, cực kỳ khó gục ngã.'},
 // ===== NGHỀ ẨN: phải mở khóa mới chọn được =====
 saint:{n:'Kiếm Thánh',role:'Cận chiến · Kiếm khí',diff:3,hidden:1,base:{str:12,agi:12,int:5,vit:8,per:8},coef:{str:1.4,agi:1.3},hpM:1,rng:80,kind:'melee',col:'#ff5c7a',slash:'#ffe1e8',skills:['iai','wave','heaven'],
  d:'Kiếm khách lang bạt mang một thanh trường kiếm. Rút kiếm nhanh hơn chớp, chém ra cả kiếm khí.',lock:'Chức nghiệp ẩn: chỉ Hiệp sĩ hoặc Sát thủ mới chuyển chức được, khi đạt cấp 10.',ul:s=>s.lv>=10},
 necro:{n:'Tử Linh Sư',role:'Phép tử khí · Hút máu',diff:2,hidden:1,base:{str:3,agi:6,int:15,vit:9,per:7},coef:{int:2.4},hpM:.92,rng:520,kind:'magic',col:'#8dff6a',slash:'#d6ffc8',skills:['bone','drain','reaper'],
  d:'Kẻ trò chuyện với người đã khuất. Phép tử khí vừa sát thương vừa rút máu kẻ địch về cho mình.',lock:'Chức nghiệp ẩn: chỉ Pháp sư hoặc Mục sư mới chuyển chức được, sau khi hạ 3 hồn ma lang thang ban đêm.',ul:s=>(s.ev&&s.ev.ghosts||0)>=3},
 dragoon:{n:'Long Kỵ Sĩ',role:'Cận chiến · Hỏa long',diff:2,hidden:1,base:{str:13,agi:9,int:4,vit:11,per:5},coef:{str:2.1,vit:.4},hpM:1.15,rng:150,kind:'melee',col:'#ff7a3d',slash:'#ffd8b8',skills:['leap','breath','dragon'],
  d:'Hậu duệ của người cưỡi rồng. Thương dài đâm xa, nhảy vọt từ trên trời và phun lửa rồng.',lock:'Chức nghiệp ẩn: chỉ Chiến binh rìu hoặc Hiệp sĩ mới chuyển chức được, sau khi hạ Lợn Rừng Gai Sắt.',ul:s=>!!s.boss},
 windsage:{n:'Phong Linh Xạ Thủ',role:'Tầm xa · Phong linh',diff:3,hidden:1,base:{str:5,agi:14,int:6,vit:7,per:12},coef:{agi:2.1,per:1},hpM:.92,rng:640,kind:'bow',col:'#5ff5c8',slash:'#d8fff2',skills:['gale','spirit','skyrain'],
  d:'Cung thủ được linh hồn gió chọn làm bạn. Mũi tên gió xuyên thấu, lốc xoáy cuốn quái lại một chỗ, phong linh tự bắn theo chủ.',lock:'Chức nghiệp ẩn: chỉ Cung thủ mới chuyển chức được, khi đạt cấp 12 và đã thuần phục một thú cưỡi hoang dã.',ul:s=>s.lv>=12&&!!(s.mounts&&s.mounts.length)}
};
const CK=Object.keys(CLASSES);

const SKILLS={
 shock:{n:'Khiên Chấn',mp:14,cd:6,d:'Dậm khiên tạo sóng chấn quanh mình: 160% sát thương, choáng 1,5 giây.'},
 aegis:{n:'Thánh Giáp',mp:18,cd:12,d:'5 giây giảm 50% sát thương nhận vào, phản lại 40% cho kẻ tấn công.'},
 judge:{n:'Phán Quyết',ult:1,cd:2,d:'Tối thượng. Kiếm ánh sáng khổng lồ cắm xuống phía trước: 500% sát thương, choáng 2 giây.'},
 rain:{n:'Mưa Tên',mp:14,cd:5,d:'Bắn 7 mũi tên hình quạt, mỗi mũi 90% sát thương, xuyên 1 mục tiêu.'},
 flip:{n:'Lùi Bắn',mp:12,cd:5,d:'Nhảy lùi (bất tử khi nhảy) rồi bắn 3 mũi tên liên tiếp, mỗi mũi 110%.'},
 storm:{n:'Tiễn Bão',ult:1,cd:2,d:'Tối thượng. Mũi tên gió khổng lồ xuyên cả màn hình: 500% sát thương.'},
 spin:{n:'Lốc Xoáy',mp:16,cd:7,d:'Xoay rìu 1,6 giây, liên tục gây 55% sát thương xung quanh. Vẫn chạy được.'},
 slam:{n:'Đập Đất',mp:14,cd:6,d:'Bổ rìu xuống đất, đường nứt lan về phía trước: 140% sát thương mỗi đoạn.'},
 fury:{n:'Cuồng Nộ',ult:1,cd:2,d:'Tối thượng. 10 giây: +50% sát thương, +30% tốc đánh, hút 8% sát thương thành máu.'},
 dash:{n:'Lướt Bóng',mp:10,cd:4,d:'Lướt xuyên hàng địch, bất tử khi lướt. Mỗi kẻ bị lướt qua nhận 180% sát thương chí mạng.'},
 venom:{n:'Dao Độc',mp:12,cd:5,d:'Phóng 3 dao tẩm độc: 80% sát thương và gây độc 150% trong 4 giây.'},
 thousand:{n:'Ngàn Nhát Chém',ult:1,cd:2,d:'Tối thượng. Biến mất và chém 12 nhát vào kẻ địch xung quanh, mọi nhát đều chí mạng.'},
 fireball:{n:'Cầu Lửa',mp:16,cd:4,d:'Cầu lửa lớn bay thẳng, nổ tung khi chạm: 220% sát thương diện rộng.'},
 frost:{n:'Băng Trận',mp:20,cd:9,d:'Băng giá bùng quanh mình: 120% sát thương, đóng băng kẻ địch 2,2 giây.'},
 meteor:{n:'Mưa Thiên Thạch',ult:1,cd:2,d:'Tối thượng. 7 thiên thạch rơi xuống kẻ địch trong 2 giây, mỗi viên 240% sát thương.'},
 holy:{n:'Ánh Sáng Thánh',mp:20,cd:8,d:'Cột sáng hồi 30% máu tối đa và gây 130% sát thương xung quanh.'},
 hammer:{n:'Thánh Giá Phán Xét',mp:14,cd:5,d:'Phóng thánh giá ánh sáng bay ra rồi quay về, xuyên mọi kẻ địch: 140% mỗi lượt.'},
 angel:{n:'Thiên Thần Giáng',ult:1,cd:2,d:'Tối thượng. 8 giây: đôi cánh ánh sáng hồi 4% máu mỗi giây và đốt kẻ địch xung quanh.'},
 iai:{n:'Bạt Kiếm Trảm',mp:12,cd:5,d:'Rút kiếm lướt xuyên hàng địch, mọi kẻ trên đường nhận 200% sát thương chí mạng.'},
 wave:{n:'Kiếm Khí',mp:14,cd:5,d:'Vung kiếm phóng 3 luồng kiếm khí hình trăng khuyết, xuyên mọi kẻ địch: 150% mỗi luồng.'},
 heaven:{n:'Vạn Kiếm Quy Tông',ult:1,cd:2,d:'Tối thượng. 18 thanh kiếm từ trời cắm xuống kẻ địch xung quanh, mỗi thanh 160% sát thương.'},
 bone:{n:'Giáo Xương',mp:14,cd:4,d:'Phóng ngọn giáo xương xuyên mọi kẻ địch: 200% sát thương, làm chậm.'},
 drain:{n:'Hút Hồn',mp:18,cd:8,d:'Vòng tử khí quanh mình: 140% sát thương, hút máu kẻ địch hồi cho bản thân.'},
 reaper:{n:'Thần Chết Giáng',ult:1,cd:2,d:'Tối thượng. Lưỡi hái khổng lồ quét 2 vòng quanh mình, mỗi vòng 300% sát thương, hồi 15% máu.'},
 leap:{n:'Long Khiêu',mp:14,cd:6,d:'Nhảy vọt lên cao rồi lao xuống phía trước: 220% sát thương diện rộng, choáng 1 giây.'},
 breath:{n:'Long Viêm',mp:16,cd:6,d:'Phun lửa rồng hình nón phía trước trong 1 giây: 45% mỗi nhịp, thiêu đốt.'},
 dragon:{n:'Long Hồn',ult:1,cd:2,d:'Tối thượng. Hồn rồng lửa lao xuyên màn hình: 450% sát thương, thiêu đốt mọi kẻ trúng.'}
};
const BASIC={knight:'Chém Kiếm',archer:'Bắn Tên',barb:'Bổ Rìu',rogue:'Song Đao',mage:'Tia Phép',cleric:'Thánh Quang',saint:'Nhất Đao',necro:'Tử Khí',dragoon:'Long Thương',windsage:'Phong Tiễn'};

// ===== Quái =====
const FOES={
 slime:{n:'Slime Sương',hp:62,dmg:8,spd:60,rng:40,cd:1.8,xp:12,gold:[1,3],r:17,lv:1},
 goblin:{n:'Quỷ Lùn',hp:115,dmg:12,spd:88,rng:48,cd:1.4,xp:18,gold:[2,5],r:16,lv:2},
 spear:{n:'Quỷ Lùn Giáo',hp:145,dmg:15,spd:76,rng:82,cd:1.7,xp:22,gold:[3,6],r:16,lv:3},
 wolf:{n:'Sói Xám',hp:130,dmg:15,spd:150,rng:170,cd:2.6,xp:26,gold:[2,5],r:22,lv:4},
 ghost:{n:'Bóng Ma Lang Thang',hp:95,dmg:0,spd:200,xp:45,gold:[10,20],r:16,lv:3},
 boar:{n:'Lợn Rừng Gai Sắt',hp:5600,dmg:30,spd:90,rng:110,cd:1.6,xp:650,gold:[160,220],r:64,lv:8,boss:1,stag:700},
 dummy:{n:'Hình Nộm Luyện Tập',hp:1e9,r:16,lv:0}
};
let SPAWNS=[
 {x:1640,t:['slime'],n:4,w:180},
 {x:2120,t:['slime','goblin'],n:3,w:200},
 {x:2600,t:['goblin'],n:4,w:220},
 {x:3150,t:['goblin','spear'],n:4,w:220},
 {x:3700,t:['wolf','goblin'],n:3,w:220},
 {x:4250,t:['spear','wolf','goblin'],n:5,w:240},
 {x:4850,t:['wolf','spear'],n:4,w:260},
 {x:5450,t:['spear','wolf','goblin'],n:6,w:260}
];

// ===== Nhiệm vụ =====
const MAINQ=[
 {id:'talk',n:'Lời chào của Già Lục',o:'Nói chuyện với Già Lục giữa làng (E)',need:1,xp:20},
 {id:'dummy',n:'Bài học đầu tiên',o:'Đánh hình nộm luyện tập (J)',need:15,xp:30},
 {id:'skill',n:'Sức mạnh thức tỉnh',o:'Dùng kỹ năng (U hoặc I)',need:3,xp:30},
 {id:'slime',n:'Bìa làng bị quấy nhiễu',o:'Hạ Slime Sương ở phía đông cổng làng',need:6,xp:60,gold:30,item:'w1a'},
 {id:'stat',n:'Lắng nghe Hệ Thống',o:'Mở bảng Hệ Thống (C) và cộng điểm chỉ số',need:1,xp:40},
 {id:'goblin',n:'Bóng xanh trên đồng',o:'Hạ Quỷ Lùn trên Đồng cỏ Lá Xanh',need:12,xp:160,gold:60,pot:2,item:'b1a'},
 {id:'wolf',n:'Tiếng hú trên đồi',o:'Hạ Sói Xám',need:4,xp:180,gold:60},
 {id:'boss',n:'Kẻ canh Cổng',o:'Hạ Lợn Rừng Gai Sắt ở cuối đồng cỏ',need:1,xp:300,gold:200},
 {id:'gate',n:'Cổng Lớn',o:'Bước qua Cổng Lớn đã mở để tới Thành Thiên Môn',need:1,xp:300}
];
const DAILY=[
 {id:'kill',n:'Hạ 40 quái vật',need:40},
 {id:'skill',n:'Dùng kỹ năng 25 lần',need:25},
 {id:'pdodge',n:'Né hoàn hảo 5 lần',need:5}
];
const TITLES={
 awaken:{n:'Người Thức Tỉnh',d:'+2 mọi chỉ số',b:{all:2}},
 keeper:{n:'Người Giữ Lời',d:'+6 Thể lực',b:{vit:6}},
 watcher:{n:'Kẻ Nhìn Thấu',d:'+8 Tinh thần',b:{per:8}},
 wished:{n:'Kẻ Được Giếng Chọn',d:'+8% máu tối đa',b:{hpP:.08}},
 soul:{n:'Thợ Săn Linh Hồn',d:'+7% sát thương',b:{dmgP:.07}},
 boarslayer:{n:'Kẻ Diệt Lợn Gai',d:'+12% sát thương lên trùm',b:{bossP:.12}},
 lone:{n:'Kẻ Độc Hành',d:'+5 Sức mạnh, +5 Nhanh nhẹn',b:{str:5,agi:5}}
};
const SECRETS=[
 {k:'well',n:'Giếng biết lắng nghe',h:'Một bí mật trong làng'},
 {k:'stone',n:'Phiến đá Hừng Đông',h:'Một bí mật giữa đồng cỏ'},
 {k:'ghosts',n:'Bóng ma lang thang',h:'Một bí mật thoắt ẩn thoắt hiện'},
 {k:'lone',n:'Kẻ độc hành',h:'Một bí mật trong trận chiến lớn'}
];
let WELL={x:790,y:470},STONE={x:3420,y:478};

// ===== NPC =====
let NPCS=[
 {id:'elder',n:'Già Lục',look:'elder',x:640,y:352,face:1},
 {id:'merchant',n:'Cô Mận',look:'merchant',x:1012,y:232,face:-1},
 {id:'smith',n:'Lão rèn Đồng',look:'smith',x:250,y:330,face:1},
 {id:'kid',n:'Bé Tí',look:'kid',x:430,y:440,face:1,wander:[330,560],sc:.78}
];

// ===== Trang bị =====
// 5 ô riêng: vũ khí (w, đúng nghề), mũ (h), giáp (b), giày (f), sau lưng (c). Mã món: ô + độ hiếm + chữ biến thể.
// Mũ/giáp có "loại" (giáp sắt, áo choàng phép, đồ da...) - chỉ những nghề hợp loại mới mặc được. Giày & đồ sau lưng: mọi nghề.
const SLOTS=['w','h','b','f','c'],SLOT_N={w:'Vũ khí',h:'Mũ',b:'Giáp',f:'Giày',c:'Sau lưng'};
const RAR=[{n:'Tân thủ',c:'#b7a68e'},{n:'Thường',c:'#9fd0e8'},{n:'Hiếm',c:'#4f9dff'},{n:'Sử thi',c:'#c46bff'},{n:'Huyền thoại',c:'#ffb13d'},{n:'Thần thoại',c:'#ff5a7a'},{n:'Độc nhất',c:'#ff7af0'}];
const ITEMN={
 knight:{w:['Kiếm Gỗ Tập Luyện','Kiếm Thép Hiệp Sĩ']},archer:{w:['Cung Gỗ Ngắn','Cung Săn Lá Xanh']},barb:{w:['Rìu Chẻ Củi','Rìu Chiến Phương Bắc']},
 rogue:{w:['Dao Găm Cũ','Song Đao Bóng Đêm']},mage:{w:['Gậy Gỗ Học Việc','Trượng Tháp Sao']},cleric:{w:['Sách Kinh Mỏng','Thánh Thư Hừng Đông']},
 saint:{w:['Mộc Kiếm Lãng Khách','Trường Kiếm Lãng Khách']},necro:{w:['Gậy Xương Cũ','Trượng Đầu Lâu']},dragoon:{w:['Thương Gỗ Tập','Long Thương Đỏ']}};
// hình dáng vũ khí theo nghề: 0/1/2
const WSHAPE={knight:['Kiếm','Đại Kiếm','Loan Đao'],barb:['Rìu','Rìu Song Lưỡi','Chùy Chiến'],rogue:['Song Đao','Song Loan Đao','Song Thích'],mage:['Trượng Pha Lê','Trượng Cầu','Trượng Trăng'],cleric:['Thánh Thư','Kinh Bạc','Kinh Thiên Dực'],archer:['Cung','Cung Phản Khúc','Trường Cung'],saint:['Trường Kiếm','Thái Đao','Tế Kiếm'],necro:['Trượng Đầu Lâu','Lưỡi Hái','Trượng Xương'],dragoon:['Long Thương','Kích Rồng','Thương Móc']};
const THEME={a:['Sương Bạc','#cfe8ff'],b:['Lá Ngọc','#3fe08a'],c:['Hổ Phách','#ffa53a'],d:['Huyết Nguyệt','#ff2d4a'],e:['Thiên Lôi','#4fd0ff']};
const LEG={knight:['Rạng Đông','#ffcf4a'],archer:['Gió Ngàn','#46f0b8'],barb:['Phá Sơn','#ff7a2e'],rogue:['Nguyệt Thực','#b45cff'],mage:['Tinh Hà','#3d7dff'],cleric:['Thiên Sứ','#eef3ff'],saint:['Hoa Anh Kiếm','#ff7a9a'],necro:['U Minh','#6dff8a'],dragoon:['Long Viêm','#ff6a2a']};
const MYTH={knight:['Thiên Quang','#ffe066','#fff6d0','feather'],archer:['Phong Thần','#5ff5c8','#d8fff2','leaf'],barb:['Hỏa Long','#ff5a2a','#ffd06a','dragon'],rogue:['Hư Ảnh','#9a4dff','#ff4d8d','shadow'],mage:['Thái Hư','#3fe6ff','#f0c8ff','crystal'],cleric:['Thánh Linh','#f6f2ff','#ffd6ee','angel'],saint:['Kiếm Tiên','#ff4d6d','#fff0f3','feather'],necro:['Minh Vương','#5dff7a','#c8a0ff','shadow'],dragoon:['Long Thần','#ff5a2a','#ffd06a','dragon']};
// Mọi ô dùng chung bộ mã: [mã, kiểu dáng 0/1/2, chủ đề]. Mỗi nghề có hình dáng & tên riêng cho từng kiểu.
const VCAT=[['0',0,null],['1a',0,null],['1b',1,['Sắt','#c9d3df']],['2a',1,THEME.a],['2b',2,THEME.b],['2c',0,THEME.c],['3a',2,THEME.d],['3b',1,THEME.e],['4a',0,'L'],['4b',2,['Hoàng Hôn','#ff8a3d']],['5a',1,'M'],['5b',2,['Tinh Tú','#c8a0ff']],['6',0,'U']];
// kiểu mũ (hình dạng), giáp (lớp ngoài), giày, đồ sau lưng của từng nghề
const PF={
 knight:{h:['knight','crown','circlet'],hn:['Mũ Giáp','Vương Miện Kỵ Sĩ','Vòng Kỵ Sĩ'],bn:['Giáp Thép','Giáp Huy Hiệu','Giáp Trụ Nặng'],f:['plate','spiked','winged'],fn:['Giày Sắt','Giày Gai Kỵ Sĩ','Giày Cánh Kỵ Sĩ'],c:['cape','longcape','banner'],cn:['Áo Choàng Kỵ Sĩ','Áo Choàng Dài','Cờ Hiệu Kỵ Sĩ'],w:['feather','angel'],wn:['Cánh Kỵ Sĩ','Cánh Thánh Kỵ']},
 barb:{h:['barb','bandana','crown'],hn:['Mũ Sừng','Khăn Chiến Binh','Vương Miện Tù Trưởng'],bn:['Giáp Lông','Giáp Da Thú Kết','Giáp Xương Thú'],f:['fur','spiked','leather'],fn:['Ủng Lông','Ủng Gai','Ủng Da Dã Nhân'],c:['furcape','tattered','banner'],cn:['Áo Lông Thú','Áo Choàng Rách','Cờ Bộ Lạc'],w:['shadow','dragon'],wn:['Cánh Dơi Chiến','Cánh Rồng']},
 rogue:{h:['rogue','bandana','circlet'],hn:['Mũ Trùm','Khăn Bịt Đầu','Vòng Ảnh'],bn:['Áo Bó','Áo Bó Đai Chéo','Giáp Da Ám Sát'],f:['leather','cloth','winged'],fn:['Giày Da Mềm','Giày Vải Lặng','Giày Cánh Ảnh'],c:['scarf','tattered','cape'],cn:['Khăn Quàng','Áo Choàng Rách','Áo Choàng Ngắn'],w:['leaf','shadow'],wn:['Cánh Gió','Cánh Hư Ảnh']},
 mage:{h:['mage','circlet','crown'],hn:['Mũ Phù Thủy','Vòng Pháp Sư','Vương Miện Pháp Sư'],bn:['Áo Choàng Phép','Áo Choàng Huy Hiệu','Pháp Bào Giáp'],f:['cloth','winged','leather'],fn:['Hài Vải','Hài Cánh','Ủng Pháp Sư'],c:['longcape','cape','scarf'],cn:['Áo Choàng Sao','Áo Choàng Ngắn','Khăn Choàng Phép'],w:['feather','crystal'],wn:['Cánh Sao','Cánh Pha Lê']},
 cleric:{h:['cleric','circlet','crown'],hn:['Khăn Trùm Tu Sĩ','Vòng Thánh','Thánh Miện'],bn:['Thánh Bào','Thánh Bào Huy Hiệu','Thánh Giáp'],f:['cloth','plate','winged'],fn:['Hài Tu Sĩ','Giày Thánh Giáp','Hài Thiên Sứ'],c:['longcape','cape','banner'],cn:['Áo Choàng Thánh','Áo Choàng Ngắn','Cờ Thánh'],w:['feather','angel'],wn:['Cánh Thánh','Cánh Thiên Sứ']},
 saint:{h:['saint','bandana','circlet'],hn:['Búi Tóc Kiếm Khách','Khăn Kiếm Khách','Vòng Kiếm Tiên'],bn:['Áo Lãng Khách','Áo Đai Kiếm','Giáp Kiếm Thánh'],f:['cloth','leather','winged'],fn:['Dép Rơm','Giày Lãng Khách','Hài Kiếm Tiên'],c:['scarf','longcape','tattered'],cn:['Khăn Quàng Đỏ','Áo Choàng Lãng Du','Áo Choàng Bạc Màu'],w:['feather','shadow'],wn:['Cánh Kiếm Khí','Cánh Kiếm Ảnh']},
 necro:{h:['necro','crown','circlet'],hn:['Mũ Trùm Tử Linh','Vương Miện Xương','Vòng U Minh'],bn:['Áo Choàng Tử Linh','Pháp Bào Xương','Áo Choàng U Minh'],f:['cloth','leather','winged'],fn:['Hài Mộ Địa','Ủng Xương','Hài U Linh'],c:['tattered','longcape','scarf'],cn:['Áo Choàng Rách Nát','Áo Choàng Mộ Địa','Khăn Liệm'],w:['shadow','crystal'],wn:['Cánh Dơi Đêm','Cánh Hồn Ma']},
 dragoon:{h:['dragoon','crown','bandana'],hn:['Mũ Rồng','Vương Miện Long Tộc','Khăn Kỵ Sĩ Rồng'],bn:['Giáp Vảy Rồng','Giáp Vảy Huy Hiệu','Giáp Long Kỵ Nặng'],f:['plate','spiked','winged'],fn:['Ủng Vảy Rồng','Ủng Gai Rồng','Ủng Cánh Rồng'],c:['cape','banner','longcape'],cn:['Áo Choàng Long Kỵ','Cờ Long Tộc','Áo Choàng Lửa'],w:['dragon','shadow'],wn:['Cánh Rồng Lửa','Cánh Rồng Đen']},
 archer:{h:['archer','feather','bandana'],hn:['Mũ Trùm Thợ Săn','Mũ Lông Vũ','Khăn Thợ Săn'],bn:['Áo Da','Áo Da Đai Chéo','Giáp Lá Rừng'],f:['leather','winged','fur'],fn:['Ủng Da','Ủng Cánh Gió','Ủng Lông'],c:['cape','scarf','longcape'],cn:['Áo Choàng Lá','Khăn Quàng','Áo Choàng Dài'],w:['shadow','leaf'],wn:['Cánh Đêm','Cánh Lá']}};
const ACC0={bandana:'#d23c3c',circlet:'#cfe8ff',crown:'#ffcf4a',feather:'#3f8f48'};
const CATM={};for(const e of VCAT)for(const sl of ['w','h','b','f','c'])CATM[sl+e[0]]=e;
const ALLID=sl=>VCAT.map(e=>sl+e[0]);
// ĐỘC NHẤT: mỗi nghề một bộ riêng, mỗi món chỉ tồn tại 1 chiếc.
const UNQS={w:{st:{dmg:1.4,crit:.12,aspd:.1},sp:'Đòn thứ ba của chuỗi đánh phóng thêm một luồng sức mạnh xuyên mọi kẻ địch.',how:'Hạ trùm Cuồng Bạo trong vòng 90 giây mà không uống bình máu nào.'},
 h:{st:{main:30,per:20,cdr:.1},sp:'Nhìn thấu mọi bí mật bị che giấu (+20 Tinh thần).',how:'Khám phá đủ 4 bí mật và mở cả 2 Rương Ấn cổ.'},
 b:{st:{hp:.6,def:.16,night:.3},sp:'Ban đêm: +30% sát thương.',how:'Hạ 150 quái vật vào ban đêm.'},
 f:{st:{spd:.25,dmg:.2,crit:.06},sp:'Mỗi bước chân để lại vệt sáng, tốc chạy +25%.',how:'Hạ 30 quái Tinh anh.'},
 c:{st:{hp:.3,crit:.12,cdr:.15},sp:'Món cuối cùng của bộ Độc nhất.',how:'Sở hữu đủ 4 món Độc nhất còn lại.'}};
const UNQ={
 knight:{set:'Vạn Kiếm',c1:'#d8203e',c2:'#e9eef5',st:'swords',w:['Kiếm Vương Vạn Kiếm','Thanh kiếm đứng đầu một vạn thanh kiếm.'],h:['Vương Miện Gai Kiếm','Mỗi chiếc gai là lưỡi kiếm của một kẻ bại trận.'],b:['Giáp Vạn Kiếm','Lớp giáp rèn từ một vạn thanh kiếm gãy.'],f:['Chiến Hài Vạn Kiếm','Mỗi bước đi vang tiếng kiếm ngân.'],c:['Vòng Vạn Kiếm','Sáu thanh kiếm hộ chủ không bao giờ rời lưng người mặc.']},
 barb:{set:'Thú Thần',c1:'#1fbf74',c2:'#b8ffd8',st:'spirit',w:['Rìu Hồn Sói','Tiếng hú của Thú Thần còn vang trong lưỡi rìu.'],h:['Gạc Thú Thần','Cặp gạc của con hươu canh rừng nghìn năm.'],b:['Giáp Hồn Thú','Da của Thú Thần, ấm như lửa trại.'],f:['Móng Vuốt Thú Thần','Chạy nhanh như sói đầu đàn.'],c:['Hồn Sói Thú Thần','Linh hồn sói khổng lồ đứng sau lưng chủ nhân.']},
 rogue:{set:'Cửu Vĩ',c1:'#e8f4ff',c2:'#38c8ff',st:'tails',w:['Song Đao Hồ Hỏa','Lửa hồ ly xanh không bao giờ tắt.'],h:['Mặt Nạ Cửu Vĩ','Đeo vào, bóng của ngươi có chín cái đuôi.'],b:['Áo Bạch Hồ','Dệt từ lông của hồ ly chín đuôi cuối cùng.'],f:['Hài Hồ Ly','Không để lại dấu chân nào.'],c:['Cửu Vĩ Hồ','Chín chiếc đuôi lửa xanh phe phẩy sau lưng.']},
 mage:{set:'Nhật Thực',c1:'#241c34',c2:'#ffc53d',st:'eclipse',w:['Trượng Hắc Nhật','Một mặt trời đen thu nhỏ bị nhốt trong pha lê.'],h:['Vương Miện Trăng Khuyết','Vầng trăng nuốt mặt trời đậu trên đầu người đội.'],b:['Áo Choàng Nhật Thực','Vải dệt từ bóng tối giữa trưa.'],f:['Hài Nhật Thực','Bước trên vầng sáng của mặt trời bị che.'],c:['Hắc Nhật','Sau lưng chủ nhân, mặt trời mãi mãi bị che khuất.']},
 cleric:{set:'Anh Đào Thánh',c1:'#ff8fc8',c2:'#fff0f7',st:'sakura',w:['Thánh Thư Hoa Anh Đào','Mỗi trang sách là một cánh hoa không bao giờ héo.'],h:['Vòng Hoa Thánh','Kết từ cây anh đào mọc trên mộ vị thánh đầu tiên.'],b:['Thánh Bào Anh Đào','Ai mặc nó, mùa xuân đi theo mọi bước chân.'],f:['Hài Hoa Anh Đào','Hoa nở nơi bàn chân chạm đất.'],c:['Vầng Anh Đào','Bánh xe hoa xoay mãi sau lưng thánh nữ.']},
 saint:{set:'Anh Hoa Kiếm',c1:'#ff5c8a',c2:'#ffe6ee',st:'sakura',w:['Thánh Kiếm Anh Hoa','Mỗi lần rút kiếm, một cơn mưa cánh hoa rơi.'],h:['Búi Tóc Anh Hoa','Cành anh đào nghìn năm cài trên mái tóc.'],b:['Áo Anh Hoa Kiếm','Thêu bằng chỉ đỏ của kiếm thánh đầu tiên.'],f:['Hài Anh Hoa','Bước chân rơi như cánh hoa.'],c:['Vòng Anh Hoa','Bánh xe hoa anh đào xoay sau lưng kiếm khách.']},
 necro:{set:'Minh Phủ',c1:'#1e2a22',c2:'#7dff8a',st:'eclipse',w:['Lưỡi Hái Minh Phủ','Lưỡi hái của chính vị thần gác cửa cõi chết.'],h:['Vương Miện Minh Phủ','Ai đội nó sẽ nghe thấy tiếng người đã khuất.'],b:['Áo Liệm Minh Phủ','Dệt từ sương mù trên mộ địa.'],f:['Hài Minh Phủ','Không có bóng, không có tiếng.'],c:['Mặt Trời Minh Phủ','Một vầng sáng xanh lạnh lẽo treo sau lưng.']},
 dragoon:{set:'Hỏa Long',c1:'#ff4a1a',c2:'#ffd06a',st:'spirit',w:['Long Thương Hỏa Thần','Ngọn thương rèn từ nanh của rồng lửa cổ đại.'],h:['Mũ Long Thần','Đôi sừng rồng vẫn còn ấm.'],b:['Giáp Vảy Long Thần','Vảy rồng không lửa nào đốt nổi.'],f:['Ủng Long Trảo','Móng rồng bám chặt mọi mặt đất.'],c:['Hồn Rồng Lửa','Hồn rồng cuộn quanh vai chủ nhân.']},
 archer:{set:'Cực Quang',c1:'#5a4dff',c2:'#3dffcf',st:'aurora',w:['Cung Cực Quang','Dây cung kéo từ dải sáng nơi tận cùng phương bắc.'],h:['Vương Miện Sao Bắc','Bảy ngôi sao Bắc Đẩu chỉ đường cho mũi tên.'],b:['Áo Lụa Cực Quang','Ánh cực quang dệt thành áo.'],f:['Hài Cực Quang','Bước chân lướt như gió phương bắc.'],c:['Dải Lụa Cực Quang','Dải cực quang tự quấn quanh người được chọn.']}};
const BASEST={w:r=>({dmg:[0,.2,.4,.7,1.1,1.7,2.2][r]}),h:r=>({main:[0,4,9,16,26,40,48][r]}),b:r=>({hp:[0,.12,.24,.38,.56,.8,.9][r],def:[0,.04,.07,.1,.14,.18,.2][r]}),
 f:r=>({spd:[0,.03,.05,.08,.12,.17][r],def:[0,.01,.02,.03,.05,.07][r]}),c:r=>({crit:[0,.01,.02,.04,.07,.1][r],cdr:[0,0,.02,.04,.07,.1][r],dmg:[0,0,.03,.06,.1,.16][r]})};
const EXP=[{crit:.04},{aspd:.08},{gold:.2},{per:5},{mp:30},{cdr:.05},{def:.03},{spd:.05},{hp:.06},{dmg:.06}];
const STN={dmg:'sát thương',hp:'máu tối đa',def:'giảm sát thương',crit:'chí mạng',aspd:'tốc đánh',spd:'tốc chạy',gold:'vàng rơi',cdr:'giảm hồi chiêu',main:'chỉ số chính',per:'Tinh thần',mp:'năng lượng',night:'sát thương ban đêm'};
const SETB={4:{n:'Bộ Huyền thoại',st:{dmg:.15,hp:.1}},5:{n:'Bộ Thần thoại',st:{dmg:.3,hp:.2,crit:.05}},6:{n:'Bộ Độc nhất',st:{dmg:.5,hp:.3,crit:.08}}};
const SRC={1:'Lò rèn · nhiệm vụ · quái thường',2:'Rương báu · Tinh anh · chợ đêm',3:'Trùm · rèn bằng Tinh thể · bí mật',4:'Rèn bằng Mảnh Ấn · trùm (cực hiếm)',5:'Thức tỉnh đồ Huyền thoại ở Giếng làng lúc trăng lên',6:'Chỉ có 1 chiếc trên toàn thế giới'};
const MAT_N={cry:'Tinh thể Cổng',seal:'Mảnh Ấn Hừng Đông',core:'Lõi Thần Thoại'};
const MAT_D={cry:'Quái Tinh anh, trùm, rương báu',seal:'Hạ trùm không uống bình máu, rương Ấn ẩn (cần Tinh thần cao), Tinh anh ban đêm',core:'Hạ trùm Cuồng Bạo (đánh trùm vào ban đêm)'};
// thức tỉnh: món Huyền thoại -> món Thần thoại
const AWK={};for(const sl of ['w','h','b','f','c']){AWK[sl+'4a']=sl+'5a';AWK[sl+'4b']=sl+'5b'}
function canWear(cls,id){return !!CATM[id]}
function itemInfo(cls,id){const sl=id[0],r=+id[1];const e=CATM[id];if(!e)return itemInfo(cls,sl+'0');const P=PF[cls]||PF.knight;
 if(r===6){const U=UNQ[cls],X=UNQS[sl];return{id,sl,r,n:U[sl][0],tint:U.c1,c2:U.c2,shape:0,s:sl==='h'?cls:sl==='b'?cls:sl==='f'?'winged':'uq',st:X.st,u:{sp:X.sp,how:X.how,lore:U[sl][1],set:U.set}}}
 let st={...BASEST[sl](r)};const li=Math.max(0,(id.charCodeAt(2)||97)-97);
 if(r>=2){const ex=EXP[(r*3+li*4+SLOTS.indexOf(sl)*7)%EXP.length],m=1+(r-2)*.45;for(const k in ex)st[k]=(st[k]||0)+(k==='per'||k==='mp'?Math.round(ex[k]*m):+(ex[k]*m).toFixed(3))}
 const [,shape,th]=e;let tint=null,c2=null,tn='';
 if(th==='L'){tn=LEG[cls][0];tint=LEG[cls][1]}else if(th==='M'){tn=MYTH[cls][0];tint=MYTH[cls][1];c2=MYTH[cls][2]}else if(th){tn=th[0];if(r>=2)tint=th[1]}
 const o={id,sl,r,shape,tint,c2,st};
 if(sl==='w'){o.n=r===0||id==='w1a'?ITEMN[cls].w[r]:WSHAPE[cls][shape]+' '+tn;if(o.n.split(' ').length>4)o.n=o.n.replace(WSHAPE[cls][shape],WSHAPE[cls][shape].split(' ')[0]);return o}
 if(r===0){o.s={h:'novice',b:'novice',f:'cloth',c:'none'}[sl];o.n={h:'Đầu Trần',b:'Áo Vải Tân Thủ',f:'Giày Vải',c:'Không'}[sl];o.shape=0;return o}
 if(sl==='h'){o.s=P.h[shape];o.n=P.hn[shape];if(!tint&&ACC0[o.s])o.tint=ACC0[o.s]}
 else if(sl==='b'){o.s=cls;o.n=P.bn[shape]}
 else if(sl==='f'){o.s=P.f[shape];o.n=P.fn[shape]}
 else{if(r>=4){const wi=r===5?1:0;o.s=P.w[wi];o.n=P.wn[wi];if(!o.c2)o.c2=r===5?MYTH[cls][2]:'#fff6d0'}else{o.s=P.c[shape];o.n=P.cn[shape];if(!tint)o.tint=['#2f5fb3','#7a2a3a','#2e6a3a'][shape]}}
 if(tn&&id.slice(1)!=='1b'&&!o.n.includes(tn))o.n+=' '+tn;return o}
function statText(st){const o=[];for(const k in st){const v=st[k];if(!v)continue;o.push('+'+(['main','per','mp'].includes(k)?v:Math.round(v*100)+'%')+' '+STN[k])}return o.join(', ')||'Không cộng thêm'}
const EQ_PRICE={w:140,h:80,b:120,f:70,c:90};
let CHESTS=[{id:'c1',x:2380,y:300},{id:'c2',x:3020,y:730},{id:'c3',x:3880,y:260},{id:'c4',x:4580,y:700},{id:'c5',x:5320,y:330},{id:'s1',x:2760,y:760,per:22,seal:1},{id:'s2',x:5060,y:240,per:32,seal:1}];
const CLSL={knight:'a',barb:'b',rogue:'c',mage:'d',cleric:'e',archer:'f',saint:'g',necro:'h',dragoon:'i',windsage:'j'};
// nghề ẩn đã mở (lưu chung cho cả trình duyệt, không theo từng nhân vật)
function unlocks(){try{return JSON.parse(localStorage.getItem('hd_unlock')||'{}')}catch(e){return{}}}
// Nghề ẩn không chọn được khi tạo nhân vật: chỉ chuyển chức từ nghề gốc phù hợp (xem js/hidden.js)
const HID_FROM={windsage:['archer'],saint:['knight','rogue'],necro:['mage','cleric'],dragoon:['barb','knight']};
function isOpen(k){return !CLASSES[k].hidden}
// bộ kỹ năng & tên nghề hiện tại (tính cả chức nghiệp ẩn, xem js/jobs.js)
function curJob(){return S&&S.job&&typeof JOBS!=='undefined'?JOBS[S.job]:null}
function skl(){const J=curJob();return J?J.skills:CLASSES[S.cls].skills}
function clsN(){const J=curJob();return J?J.n:CLASSES[S.cls].n}
const CLSH=k=>'h1a',CLSB=k=>'b1a';
// ===== KỸ NĂNG RIÊNG CỦA TRANG BỊ: mỗi món (từ Hiếm trở lên) có 1 kỹ năng bị động, bậc càng cao càng mạnh =====
const PC=v=>Math.round(v*100)+'%';
const ISK={bleed:{n:'Xé Thịt',b:.3,d:v=>`Đòn đánh gây chảy máu thêm ${PC(v)} sát thương`},
 chain:{n:'Sét Lan',b:.1,d:v=>`${PC(Math.min(v,.7))} cơ hội phóng sét sang kẻ địch gần`},
 nova:{n:'Bộc Phá',b:.45,d:v=>`Đòn chí mạng nổ tung, gây ${PC(v)} sát thương xung quanh`},
 execute:{n:'Kết Liễu',b:.3,d:v=>`+${PC(v)} sát thương lên kẻ địch dưới 30% máu`},
 critdmg:{n:'Đòn Hiểm',b:.25,d:v=>`+${PC(v)} sát thương chí mạng`},
 leech:{n:'Hút Máu',b:.025,d:v=>`Hồi ${PC(v)} sát thương gây ra thành máu`},
 mana:{n:'Tụ Linh',b:1.5,d:v=>`Mỗi đòn trúng hồi ${Math.round(v)} năng lượng`},
 regen:{n:'Tái Sinh',b:.004,d:v=>`Hồi ${(v*100).toFixed(1).replace('.',',')}% máu mỗi giây`},
 thorns:{n:'Gai Phản',b:.3,d:v=>`Phản lại ${PC(v)} sát thương nhận vào`},
 shield:{n:'Khiên Sáng',b:.07,d:v=>`Mỗi 12 giây tạo khiên chặn ${PC(v)} máu tối đa`},
 stand:{n:'Bất Khuất',b:.12,d:v=>`Dưới 30% máu: giảm thêm ${PC(Math.min(v,.6))} sát thương nhận`},
 swift:{n:'Gió Cuốn',b:.2,d:v=>`Sau khi lướt: +${PC(v)} tốc chạy trong 2 giây`},
 evade:{n:'Ảo Ảnh',b:.04,d:v=>`${PC(Math.min(v,.4))} cơ hội né hoàn toàn đòn đánh`},
 burst:{n:'Lướt Bão',b:.5,d:v=>`Lướt né gây ${PC(v)} sát thương xung quanh`},
 fortune:{n:'Phúc Lộc',b:.12,d:v=>`+${PC(v)} vàng và kinh nghiệm`}};
const ISKP={w:['bleed','chain','nova','execute','critdmg'],h:['mana','critdmg','fortune','regen','execute'],b:['thorns','shield','regen','leech','stand'],f:['swift','evade','burst','regen','fortune'],c:['shield','leech','evade','chain','stand']};
const ISKM=[0,0,1,1.6,2.4,3.4,4.6];const BAC=['I','II','III','IV','V','VI','VII'];
function itemSkill(id,enh=0){const r=+id[1];if(r<2)return null;const sl=id[0];const i=VCAT.findIndex(e=>sl+e[0]===id);const k=r===6?ISKP[sl][(SLOTS.indexOf(sl)*2+3)%5]:ISKP[sl][(i*3+SLOTS.indexOf(sl))%5];
 const v=ISK[k].b*ISKM[r]*(1+enh*.06);return{k,v,n:ISK[k].n,d:ISK[k].d(v)}}
