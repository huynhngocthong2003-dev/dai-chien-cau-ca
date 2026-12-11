'use strict';
// ================= VÔ CỰC GIỚI: VÙNG 31–50 (id 30–49) =================
// Sau Hỗn Độn Nguyên Sơ, Cổng Nguyên Sơ mở ra 20 vùng mới. Cơ chế như Hỗn Nguyên: trùm mỗi vùng mạnh gấp 10 lần vùng trước,
// ấn vùng nhân máu & sát thương người chơi, mỗi trùm cho 1 Thiên Ấn. Ảnh nền mới cho từng vùng, kiểu nhà/cây/tường dùng lại bộ vẽ Hỗn Nguyên
// với bảng màu riêng.
//
// CỐT TRUYỆN: Sách Vô Cực ghi tên của mọi thế giới. Có kẻ đang xoá từng trang một: Kẻ Xoá Tên. Thế giới nào mất tên thì phai dần,
// người ở đó quên mình là ai, và vị thần giữ trang ấy hoá điên thành trùm. Người Chép Sử đi theo người chơi, viết lại từng cái tên
// khi trùm bị hạ. Cuối đường là Lò Sao Vô Cực, nơi Kẻ Xoá Tên đang nung lại mọi thứ để rèn một thế giới không có ai.

const VC_STORY={
 prologue:'Hỗn Độn Nguyên Sơ tan đi, để lại một cuốn sách to bằng cả bầu trời: Sách Vô Cực. Mỗi trang là tên một thế giới. Hai mươi trang cuối đang trắng dần, như có ai lấy tẩy chà lên. Một bà lão cầm bút lông bước ra từ trang sách: “Ta là Người Chép Sử. Kẻ Xoá Tên đã tới. Đi với ta, và giữ lấy những cái tên còn sót lại.”',
 end:'Kẻ Xoá Tên ngã xuống bên Lò Sao. Hắn từng là người thợ rèn ra mọi cánh cổng, và hắn chỉ muốn rèn lại một thế giới không ai phải chịu đau. Người Chép Sử viết tên hắn lên trang cuối cùng, cạnh tên của ngươi. Sách Vô Cực khép lại, và lần đầu tiên, không còn trang nào trắng.'
};
const VC=[
 {k:21,mb:6,v:['Quy Bối Thôn','Làng trên lưng rùa biển'],f:'Rừng Mai Rùa',a:'Mắt Rùa Cổ',g:'Cổng Sóng Ngàn',st:'Trang I · Lưng Rùa Biển',
  m:[['Khỉ Rêu Mai Rùa','goblin'],['Cua Đá Lưng Rùa','crab'],['Bọ Rêu Biển','beetle'],['Thụ Tinh Rong Già','treant']],
  boss:['Huyền Quy Vạn Niên','warden','Sóng Mai Đè Biển'],gd:['Người Chép Sử','sage'],bg:['bg_turtletown','bg_turtlegrove','bg_turtleeye'],tint:'#5affb0',
  intro:'Hòn đảo này đang bơi. Nó là lưng một con rùa già hơn cả biển, và tên của nó đã bị xoá: con rùa quên mất đường về, cứ lặn dần xuống đáy.',
  t:['Ta là Người Chép Sử. Mỗi trùm ở đây từng là vị thần giữ một trang sách. Khi tên trang bị xoá, thần hoá điên.','Huyền Quy Vạn Niên đã quên tên mình. Nếu nó lặn hẳn, cả làng này chìm theo.','Hạ nó, ta sẽ viết lại tên nó. Mỗi cái tên được viết lại là một bước tới gần Kẻ Xoá Tên.']},
 {k:22,mb:1,v:['Nguyệt Sa Thôn','Làng đá trắng dưới trăng to'],f:'Đồi Cát Bạc',a:'Đàn Tế Lưỡi Liềm',g:'Cổng Trăng Khuyết',st:'Trang II · Sa Mạc Trăng',
  m:[['Bọ Hung Bạc','scarab'],['Oan Hồn Cát Trăng','sandwraith'],['Sói Trăng Khuyết','swolf'],['Nhân Sư Bạc','sphinx']],
  boss:['Nguyệt Thần Lưỡi Liềm','nightking','Trăng Rơi'],gd:['Người Chép Sử','sage'],bg:['bg_moontown','bg_moondune','bg_moonaltar'],tint:'#c8e0ff',
  intro:'Ở đây trăng không bao giờ lặn. Từ khi trang này bị xoá, mặt trăng mỗi đêm lại rơi xuống gần hơn một chút.',
  t:['Ngươi thấy vết tẩy trên trời không? Chỗ trăng bị mờ một nửa.','Kẻ Xoá Tên đi qua đây trước ta ba đêm. Nguyệt Thần đã quên rằng mình phải giữ trăng ở trên cao.','Nếu không ai ngăn, trăng sẽ rơi xuống đàn tế. Nhanh lên.']},
 {k:23,mb:3,v:['Mặc Họa Trấn','Làng vẽ bằng mực tàu'],f:'Núi Thủy Mặc',a:'Cuộn Tranh Rồng Mực',g:'Cổng Ấn Son',st:'Trang III · Bức Tranh Thủy Mặc',
  m:[['Hạc Mực','harpy'],['Lính Nét Bút','spear'],['Đá Mực Biết Đi','golem'],['Hồn Mực Loang','ghost']],
  boss:['Mặc Long Họa Thánh','rootlord','Nét Bút Diệt Thế'],gd:['Người Chép Sử','sage'],bg:['bg_inktown','bg_inkmount','bg_inkscroll'],tint:'#e84a3a',
  intro:'Cả thế giới này là một bức tranh. Người ở đây được vẽ ra, và khi mực bị tẩy, họ nhoè đi từng nét.',
  t:['Ta quen người vẽ ra nơi này. Bà ấy là học trò đầu tiên của ta.','Mặc Long thoát khỏi cuộn tranh khi tên nó bị xoá. Giờ nó đang vẽ đè lên mọi thứ bằng mực đen.','Đánh vào chỗ mực còn ướt. Mực khô rồi thì không xoá được nữa.']},
 {k:24,mb:8,v:['Lưu Ly Trấn','Làng mái vòm kính màu'],f:'Biển Cát Pha Lê',a:'Lò Nung Lưu Ly',g:'Cổng Kính Bảy Màu',st:'Trang IV · Sa Mạc Thủy Tinh',
  m:[['Bọ Kính Màu','scarab'],['Ảo Ảnh Lưu Ly','mirror'],['Thạch Nhân Pha Lê','golem'],['Rắn Cát Thủy Tinh','sandwraith']],
  boss:['Lưu Ly Hỏa Vương','salam','Thủy Tinh Nóng Chảy'],gd:['Người Chép Sử','sage'],bg:['bg_glasstown','bg_glassdune','bg_glassforge'],tint:'#ffb84a',
  intro:'Cát ở đây là thủy tinh vụn của một thế giới từng bị nung chảy. Kẻ Xoá Tên đã thử lửa của hắn ở chính nơi này.',
  t:['Đây là nơi đầu tiên Kẻ Xoá Tên dùng lửa thay vì tẩy. Ta không hiểu vì sao.','Lưu Ly Hỏa Vương giữ lò nung. Hắn đang nung chảy cả trang sách thành kính.','Có vẻ Kẻ Xoá Tên không chỉ muốn xoá. Hắn đang muốn rèn lại một thứ gì đó.']},
 {k:25,mb:5,v:['Hoa Đăng Thôn','Làng nhà sàn bên sông đèn'],f:'Sông Đèn Trôi',a:'Đền Đèn Lơ Lửng',g:'Cổng Đèn Lồng',st:'Trang V · Dòng Sông Hoa Đăng',
  m:[['Đom Đóm Lửa Giấy','wisp'],['Hồn Đèn Lạc','ghost'],['Ngư Nhân Sông Đêm','merman'],['Bướm Đèn Lồng','moth']],
  boss:['Đăng Hồn Nữ Vương','seraph','Vạn Đèn Tắt Lửa'],gd:['Người Chép Sử','sage'],bg:['bg_lanterntown','bg_lanternriver','bg_lanternshrine'],tint:'#ff9a4a',
  intro:'Mỗi chiếc đèn thả trôi trên sông là một lời ước. Từ khi trang này bị xoá, người ta thả đèn mà không nhớ mình đã ước gì.',
  t:['Đèn ở đây là trí nhớ của làng. Khi đèn tắt, người ta quên.','Đăng Hồn Nữ Vương đang thu hết đèn vào đền của bà ấy, và tắt từng chiếc một.','Ta tìm thấy một dòng chữ còn sót: “Ta làm vậy để họ khỏi đau.” Đó không phải nét chữ của bà ấy.']},
 {k:26,mb:8,v:['Đồng Lò Trấn','Thị trấn ống khói đồng'],f:'Sườn Núi Hơi Nước',a:'Đe Núi Lửa',g:'Cổng Búa Đồng',st:'Trang VI · Lò Rèn Núi Lửa',
  m:[['Lính Bánh Răng Đồng','gearling'],['Kỳ Nhông Dung Nham','salam'],['Thạch Nhân Xỉ Sắt','golem'],['Thợ Mỏ Bóng Ma','shade']],
  boss:['Đồng Hỏa Cự Tượng','warden','Búa Rèn Thiên Địa'],gd:['Người Chép Sử','sage'],bg:['bg_brasstown','bg_brassvent','bg_brassanvil'],tint:'#ff8a2a',
  intro:'Thợ rèn ở đây làm ra những cánh cổng đầu tiên nối các thế giới. Giờ lò đã nguội, và bức tượng giữ đe đã tự đứng dậy.',
  t:['Cổng Hừng Đông mà ngươi bước qua lúc đầu, nó được rèn ở chính cái đe này.','Người thợ rèn ra nó đã biến mất từ nghìn năm trước. Không ai nhớ tên ông ta. Tên ông ta là trang đầu tiên bị xoá.','Đồng Hỏa Cự Tượng là thứ ông ta để lại canh lò. Nó vẫn chờ chủ quay về.']},
 {k:27,mb:2,v:['Băng Cảng Thôn','Bến cảng tàu bị đóng băng'],f:'Biển Băng Đắm Tàu',a:'Ngai Băng Thân Tàu',g:'Cổng Mũi Băng',st:'Trang VII · Bến Cảng Đóng Băng',
  m:[['Sói Băng Cảng','swolf'],['Thủy Thủ Đông Cứng','skel'],['Pháp Sư Bão Tuyết','frostm'],['Sứa Băng Trôi','jelly']],
  boss:['Thuyền Trưởng Vĩnh Đông','yeti','Băng Phong Vạn Lý'],gd:['Người Chép Sử','sage'],bg:['bg_frosthaven','bg_frostwreck','bg_frostthrone'],tint:'#9adcff',
  intro:'Cả hạm đội bị đóng băng giữa lúc ra khơi. Họ đang đi tìm người thợ rèn mất tích thì biển đông cứng lại.',
  t:['Họ là những người cuối cùng còn nhớ người thợ rèn. Kẻ Xoá Tên đóng băng họ để xoá luôn trí nhớ đó.','Thuyền Trưởng Vĩnh Đông vẫn đứng ở mũi tàu, tay chỉ về phía đông. Về phía Lò Sao.','Hạ ông ta, rồi xem nhật ký hải trình. Ta muốn biết họ đã thấy gì.']},
 {k:28,mb:6,v:['Ti Huyền Trại','Nhà treo trên tơ nhện'],f:'Hẻm Núi Tơ',a:'Tổ Kén Khổng Lồ',g:'Cổng Tơ Bạc',st:'Trang VIII · Hẻm Núi Tơ Nhện',
  m:[['Nhện Tơ Tím','spider'],['Bướm Kén Đêm','moth'],['Kẻ Dệt Bóng','hexer'],['Nhện Giáp Tơ','beetle']],
  boss:['Chức Nữ Vạn Tơ','abyss','Lưới Trói Số Mệnh'],gd:['Người Chép Sử','sage'],bg:['bg_silktown','bg_silkcanyon','bg_silknest'],tint:'#c89aff',
  intro:'Người ở đây dệt sợi số mệnh cho mọi thế giới. Nhật ký thuyền trưởng ghi: “Hắn tới hỏi mượn một sợi tơ, sợi không có đầu cuối.”',
  t:['Chức Nữ dệt ra số mệnh. Kẻ Xoá Tên đã lấy của bà ấy sợi tơ Vô Cực.','Có sợi tơ đó, hắn có thể trói cả Sách Vô Cực lại và nung chảy trong một lần.','Bà ấy đã quấn mình vào kén để giấu những sợi còn lại. Bà sẽ không nhận ra ngươi là bạn.']},
 {k:29,mb:7,v:['Bách Hoa Thôn','Làng nhà hoa khổng lồ'],f:'Đồng Hoa Cao Hơn Cây',a:'Tim Hồng Ngàn Gai',g:'Cổng Phấn Hoa',st:'Trang IX · Thế Giới Ngàn Hoa',
  m:[['Ong Phấn Vàng','wisp'],['Nấm Hoa Độc','shroom'],['Dây Leo Biết Cắn','treant'],['Bướm Cầu Vồng','moth']],
  boss:['Hồng Hậu Ngàn Gai','rootlord','Mùa Xuân Đâm Chồi'],gd:['Người Chép Sử','sage'],bg:['bg_bloomtown','bg_bloomfield','bg_bloomheart'],tint:'#ff7ab8',
  intro:'Nơi này đẹp tới mức ngươi muốn quên hết mọi thứ khác. Đó là phép của Hồng Hậu: ai ngửi hương hoa lâu sẽ quên tên mình.',
  t:['Đừng thở sâu. Hương ở đây làm người ta quên.','Hồng Hậu không bị điên. Bà ấy tự nguyện theo Kẻ Xoá Tên. Bà ấy tin quên là một món quà.','Ta không trách bà ấy. Nhưng một thế giới không ai nhớ gì thì cũng chẳng còn ai để vui.']},
 {k:30,mb:5,v:['Thành Chuông Đáy Biển','Thành đồng trong bong bóng khí'],f:'Rừng Tảo Khổng Lồ',a:'Vực Chuông Chìm',g:'Cổng Mười Hồi Chuông',st:'Trang X · Thành Chuông Đáy Biển',
  m:[['Sứa Chuông Đồng','jelly'],['Ca Nữ Vực Sâu','siren'],['Ngư Nhân Gác Chuông','merman'],['Cua Vỏ Chuông','crab']],
  boss:['Hải Thần Chuông Chìm','abyss','Hồi Chuông Tận Thế'],gd:['Người Chép Sử','sage'],bg:['bg_bellcity','bg_kelpforest','bg_bellabyss'],tint:'#4ac8ff',
  intro:'Mỗi hồi chuông ở đây báo một thế giới bị xoá. Mười hồi đã vang. Còn mười trang nữa là Sách Vô Cực trắng xoá.',
  t:['Ngươi đã đi được nửa đường. Ta đếm được mười hồi chuông, và cũng mười cái tên ngươi đã giúp ta viết lại.','Hải Thần giữ chiếc chuông cuối. Khi nó ngân lần thứ hai mươi, Kẻ Xoá Tên sẽ bắt đầu nung.','Sau trận này ta sẽ kể ngươi nghe tên thật của hắn. Ta vừa đọc được nó dưới vết tẩy.']},
 {k:31,mb:6,v:['Kim Nhật Thôn','Làng đền vàng giữa rừng'],f:'Rừng Phế Tích Vàng',a:'Kim Tự Tháp Mặt Trời',g:'Cổng Đĩa Mặt Trời',st:'Trang XI · Rừng Mặt Trời',
  m:[['Bọ Hung Mặt Trời','scarab'],['Lính Giáo Vàng','spear'],['Báo Đốm Nắng','wolf'],['Tượng Thần Rừng','sphinx']],
  boss:['Nhật Thần Kim Tháp','seraph','Chính Ngọ Thiêu Đốt'],gd:['Người Chép Sử','sage'],bg:['bg_suntown','bg_sunjungle','bg_sunpyramid'],tint:'#ffd24a',
  intro:'Tên thật của Kẻ Xoá Tên là Lữ Hằng, người thợ rèn ra mọi cánh cổng. Hắn đã đi qua tất cả các thế giới hắn nối lại, và thấy ở đâu cũng có chiến tranh.',
  t:['Lữ Hằng rèn cổng để các thế giới gặp nhau. Hắn không ngờ chúng gặp nhau để đánh nhau.','Hắn quyết định xoá hết, rồi rèn lại một thế giới duy nhất, không ai, không đau.','Nhật Thần ở đây là người đầu tiên hắn thuyết phục. Mặt trời của bà ấy đang thiêu rụi mọi cái tên.']},
 {k:32,mb:7,v:['Tàng Thư Trấn','Thị trấn xây bằng sách'],f:'Phế Tích Thư Viện',a:'Hầm Cấm Thư',g:'Cổng Trang Sách',st:'Trang XII · Thư Viện Vô Tận',
  m:[['Sách Bay Cắn Người','moth'],['Hiền Giả Mất Chữ','seer'],['Lính Gác Kệ Sách','golem'],['Hồn Mực Cũ','ghost']],
  boss:['Thư Thần Trang Trắng','chronos','Cuốn Sách Đóng Lại'],gd:['Người Chép Sử','sage'],bg:['bg_tometown','bg_tomeruins','bg_tomevault'],tint:'#ffe8a8',
  intro:'Đây là nơi Sách Vô Cực được chép tay lần đầu. Người Chép Sử lớn lên ở đây. Giờ mọi kệ sách đều trắng trơn.',
  t:['Đây là nhà ta. Ta đã chép từng trang sách ở cái bàn kia, trước khi ngươi ra đời rất lâu.','Thư Thần là thầy của ta. Thầy giữ bản gốc của Sách Vô Cực trong hầm cấm.','Nếu thầy đã theo Lữ Hằng, thì bản gốc cũng không còn an toàn. Ta... không muốn đánh thầy. Ngươi làm thay ta nhé.']},
 {k:33,mb:9,v:['Lôi Đài Trại','Pháo đài cột thu lôi'],f:'Cao Nguyên Sấm Sét',a:'Mắt Bão Tố',g:'Cổng Thiên Lôi',st:'Trang XIII · Cao Nguyên Sấm',
  m:[['Điểu Nhân Sấm','harpy'],['Linh Hồn Bão','storm'],['Nữ Kỵ Sĩ Sét','valkyr'],['Thiên Thạch Điện','meteor']],
  boss:['Lôi Thần Mắt Bão','storm','Vạn Lôi Giáng Thế'],gd:['Người Chép Sử','sage'],bg:['bg_stormtown','bg_stormmesa','bg_stormeye'],tint:'#8ad8ff',
  intro:'Sấm ở đây không bao giờ dứt. Lôi Thần đang gom sét để nhóm Lò Sao Vô Cực.',
  t:['Lò Sao cần một tia lửa đủ lớn để nung chảy cả Sách Vô Cực. Sét của Lôi Thần là tia lửa đó.','Thư Thần trước khi gục đã nói với ta: Lữ Hằng còn thiếu ba thứ. Sét, mây, và trái tim của Cây Thế Giới.','Hạ Lôi Thần là hắn mất thứ thứ nhất.']},
 {k:34,mb:7,v:['Cảng Phi Thuyền','Bến tàu bay trên vách mây'],f:'Bãi Tàu Bay Vỡ',a:'Pháo Đài Bay',g:'Cổng Buồm Gió',st:'Trang XIV · Bến Cảng Trên Mây',
  m:[['Mây Hải Tặc','cloudling'],['Cướp Trời Cánh Buồm','raider'],['Lính Bánh Răng Bay','gearling'],['Điểu Nhân Cột Buồm','harpy']],
  boss:['Đô Đốc Pháo Đài Bay','dknight','Pháo Kích Vạn Mây'],gd:['Người Chép Sử','sage'],bg:['bg_skyharbor','bg_skywreck','bg_skyforge'],tint:'#ffc87a',
  intro:'Pháo Đài Bay đang chở mây về phía Lò Sao. Mây là thứ duy nhất đủ mát để làm nguội một thế giới mới rèn.',
  t:['Đây là thứ thứ hai: mây. Đô Đốc là bạn cũ của Lữ Hằng, từng cùng hắn đi khắp các cổng.','Ông ta nói với ta qua bộ đàm: “Bà già, bà chưa thấy những gì chúng tôi thấy.”','Có lẽ ông ta đúng. Nhưng ta đã thấy ngươi đi qua ba mươi tư thế giới mà vẫn chọn cứu chúng. Thế là đủ.']},
 {k:35,mb:4,v:['Ôn Tuyền Thôn','Làng suối nóng trong tuyết'],f:'Thung Lũng Suối Ngọc',a:'Miệng Suối Rồng',g:'Cổng Hơi Ấm',st:'Trang XV · Thung Lũng Suối Nóng',
  m:[['Khỉ Tuyết Suối Nóng','goblin'],['Sứa Hơi Nước','jelly'],['Rùa Đá Ôn Tuyền','beetle'],['Hồn Sương Mù','wisp']],
  boss:['Ôn Long Suối Ngọc','salam','Hơi Thở Sôi Trào'],gd:['Người Chép Sử','sage'],bg:['bg_springtown','bg_springvalley','bg_springdragon'],tint:'#5affe8',
  intro:'Một nơi để nghỉ chân. Người Chép Sử ngồi bên suối, lần đầu tiên kể về những trang sách bà đã không cứu được.',
  t:['Ngồi xuống đi. Ta muốn kể ngươi nghe một chuyện. Ta đã từng xoá một trang sách.','Đó là thế giới của chính Lữ Hằng. Nó cháy trong chiến tranh, và ta xoá nó để hắn khỏi phải nhớ.','Ta tưởng ta làm điều tốt. Hắn học cách xoá từ ta. Ôn Long ở dưới suối kia là người giữ trang đó. Nó còn nhớ ta.']},
 {k:36,mb:5,v:['Hồng Diệp Sơn Thôn','Làng chùa giữa rừng phong'],f:'Đèo Lá Đỏ',a:'Tháp Năm Tầng Bão Lá',g:'Cổng Lá Phong',st:'Trang XVI · Núi Phong Đỏ',
  m:[['Cáo Lá Phong','wolf'],['Võ Tăng Lá Đỏ','cult'],['Quạ Mùa Thu','harpy'],['Thụ Tinh Phong Cổ','treant']],
  boss:['Phong Diệp Kiếm Thánh','nightking','Thu Phong Trảm'],gd:['Người Chép Sử','sage'],bg:['bg_mapletown','bg_maplepass','bg_maplepagoda'],tint:'#ff6a3a',
  intro:'Lá ở đây rụng mãi không hết. Kiếm Thánh trên tháp đã chém đứt mọi cánh cổng dẫn tới Lò Sao, chỉ chừa một lối.',
  t:['Kiếm Thánh không theo ai cả. Ông ấy chỉ muốn đứng giữa ngươi và Lữ Hằng, để xem ai xứng đáng đi tiếp.','Ông ấy sẽ đánh hết sức. Đừng nương tay.','Đi qua tháp này, chỉ còn bốn trang nữa thôi.']},
 {k:37,mb:6,v:['Huỳnh Quang Động Thôn','Làng trong hang nấm sáng'],f:'Hang Sáng Ngàn Màu',a:'Hồ Ngọc Ngầm',g:'Cổng Thạch Nhũ Sáng',st:'Trang XVII · Hang Huỳnh Quang',
  m:[['Nấm Sáng Lam','shroom'],['Bùn Huỳnh Quang','slime'],['Mắt Hang Sâu','voideye'],['Thạch Linh Pha Lê','golem']],
  boss:['Long Ngư Hồ Ngầm','abyss','Ánh Sáng Đáy Hồ'],gd:['Người Chép Sử','sage'],bg:['bg_glowtown','bg_glowcave','bg_glowlake'],tint:'#5ae8ff',
  intro:'Rễ của Cây Thế Giới mọc xuyên qua hang này. Chúng phát sáng vì đang bị hút dần sinh lực về phía Lò Sao.',
  t:['Ngươi thấy những rễ sáng kia không? Lữ Hằng đang hút trái tim của Cây Thế Giới qua chúng.','Long Ngư ở đáy hồ là người canh rễ. Nó đã bị rút cạn tới mức chỉ còn biết cắn.','Cắt được nguồn hút ở đây, cây sẽ còn sức chống lại hắn.']},
 {k:38,mb:7,v:['Cội Thế Giới Thôn','Làng dưới rễ Cây Thế Giới'],f:'Rễ Cây Phát Sáng',a:'Ngọn Cây Thế Giới',g:'Cổng Lá Vàng',st:'Trang XVIII · Cây Thế Giới',
  m:[['Đom Đóm Hạt Giống','wisp'],['Hộ Vệ Rễ Cây','treant'],['Hươu Lá Vàng','wolf'],['Linh Hồn Lá Rụng','ghost']],
  boss:['Thụ Mẫu Cây Thế Giới','rootlord','Vạn Thế Khai Hoa'],gd:['Người Chép Sử','sage'],bg:['bg_worldtown','bg_worldroots','bg_worldcrown'],tint:'#ffe14a',
  intro:'Mọi thế giới đều mọc ra từ cây này, như lá trên cành. Thụ Mẫu đang hấp hối, và trong cơn đau, bà ấy đánh mọi kẻ lại gần.',
  t:['Đây là nơi mọi thứ bắt đầu. Sách Vô Cực được làm từ vỏ của cây này.','Thụ Mẫu không còn phân biệt được bạn và thù. Hạ bà ấy là cách duy nhất để bà ấy được nghỉ, và để Lữ Hằng không lấy được trái tim.','Khi bà ấy ngủ, ta sẽ giữ trái tim cây. Ngươi đi tiếp.']},
 {k:39,mb:8,v:['Mộng Giới Trấn','Làng nhà lộn ngược'],f:'Thác Chảy Ngược',a:'Cổng Mộng Xoắn Ốc',g:'Cổng Tỉnh Mộng',st:'Trang XIX · Cõi Mộng',
  m:[['Mây Mộng','cloudling'],['Bóng Trong Gương','mirror'],['Bóng Chưa Tỉnh','echo'],['Nhãn Thần Mộng','seer']],
  boss:['Mộng Vương Không Mặt','chronos','Giấc Mơ Không Lối Ra'],gd:['Người Chép Sử','sage'],bg:['bg_dreamtown','bg_dreamfall','bg_dreamgate'],tint:'#d8a8ff',
  intro:'Lữ Hằng biết ngươi sẽ tới. Hắn giam ngươi vào giấc mơ đẹp nhất: một thế giới không có Kẻ Xoá Tên, không có chiến tranh, nơi ngươi chưa từng phải cầm vũ khí.',
  t:['Ngươi đang mơ. Ta biết vì ở đây ta trẻ lại. Ta không trẻ lại được ở đâu khác.','Mộng Vương là chính giấc mơ của Lữ Hằng. Thế giới mà hắn muốn rèn ra trông như thế này đây: đẹp, yên, và không có ai thật.','Tỉnh dậy đi. Hạ Mộng Vương, rồi bước qua Cổng Tỉnh Mộng. Lò Sao ở ngay sau.']},
 {k:40,mb:9,v:['Trại Lò Sao','Xóm thợ rèn trên tiểu hành tinh'],f:'Vành Đai Thiên Thạch',a:'Lò Sao Vô Cực',g:'Trang Cuối',st:'Trang XX · Lò Sao Vô Cực',
  m:[['Hỗn Linh Lò Sao','voidling'],['Thú Rèn Hư Không','riftbeast'],['Thiên Thạch Nóng Chảy','meteor'],['Bóng Thợ Rèn','shade']],
  boss:['Lữ Hằng · Kẻ Xoá Tên','devourer','Rèn Lại Vô Cực'],gd:['Người Chép Sử','sage'],bg:['bg_forgetown','bg_forgebelt','bg_forgecore'],tint:'#ff5ad8',
  intro:'Một mặt trời nhỏ đang bị nện trên đe. Lữ Hằng đứng đó, búa trong tay, và hắn chỉ nói: “Ngươi đã đi qua tất cả các cổng ta rèn. Ngươi phải hiểu ta hơn ai hết.”',
  t:['Đây rồi. Lữ Hằng ở trong lò. Hắn đã không còn sét, không còn mây, không còn trái tim cây. Nhưng hắn vẫn còn búa.','Ta không xin ngươi tha cho hắn. Ta chỉ xin ngươi nhớ tên hắn sau khi trận này kết thúc.','Đi đi. Ta sẽ cầm bút chờ ở đây. Trang cuối cùng là của ngươi.']}
];
// bảng màu từng vùng (kiểu vẽ theo thứ tự 0–9 của Hỗn Nguyên, màu riêng)
const vcPal=(band,g,p,gc,fl,leaf,t1,t2,a,b,c,d,l,dot)=>{const L=s=>s.split(' ');return{band:L(band),g,p,gc:L(gc),fl:L(fl),patch:['rgba(0,0,0,.22)','rgba(255,255,255,.12)'],dot:dot||L(fl)[0],leaf:L(leaf),tcol:[L(t1),L(t2)],bcol:L(gc)[2],a,b,c,d,l}};
const VCP=[
 vcPal('#2a6a5a #1e5a4a #0e3a3a #041414','#4a8a5a','#a89a7a','#6ab86a #4a9a5a #2e7a4a #c8ffd8','#ffd86a #8affc8 #ffffff #ff9a6a','#7ad88a #b8f0a8 #ffe86a','#1e5a3a #3e8a5a #8ae8a0','#1e4a4a #2e7a6a #8affd8','#2ea88a','#c86a2a','#ffd24a','#14322a','#c8ffe8'),
 vcPal('#2a3a6a #1e2a5a #14183a #04060e','#c8ccd8','#e8e4d8','#e8ecf4 #c8d0e0 #a8b0c8 #c8e0ff','#c8e0ff #ffffff #a8c8ff #ffe8a8','#e8f0ff #c8d8f8 #ffffff','#4a5a8a #8a9ac8 #e8f0ff','#3a4a7a #6a7ab8 #c8e0ff','#6a8ad8','#8a4ad8','#e8f0ff','#1a2040','#e8f4ff','#c8e0ff'),
 vcPal('#d8d4c8 #b8b4a8 #6a6a64 #1a1a1a','#d8d4c4','#f0ece0','#9a9a8a #6a6a64 #3a3a38 #e84a3a','#e84a3a #2a2a2a #ffffff #f0c8a8','#3a3a38 #6a6a64 #e84a3a','#2a2a2a #5a5a58 #9a9a8a','#1a1a1a #3a3a38 #e84a3a','#3a3a3a','#e84a3a','#e84a3a','#1a1a1a','#f8f4ea','#e84a3a'),
 vcPal('#e88a3a #c86a2a #8a3a3a #2a0e1a','#e8c08a','#f8d8a8','#ffd08a #e8a85a #c8803a #8affff','#ff8ae8 #8affff #ffe86a #ffffff','#8affff #ff8ae8 #ffe86a','#c8803a #e8a85a #ffe8a8','#8a5a3a #c88a5a #8affff','#3ac8c8','#e84a8a','#ffe86a','#3a1a0a','#fff0d8'),
 vcPal('#1a1a4a #14143a #0a0a2a #020208','#2a3a4a','#6a4a3a','#3a5a4a #2a4a3a #1e3a2e #ffb84a','#ffb84a #ff6a4a #ffe86a #ffffff','#ffb84a #ff8a4a #ffe86a','#1e3a2e #3a5a4a #ffb84a','#2a2a4a #4a4a6a #ff8a4a','#c83a2a','#ffb84a','#ffe14a','#10101e','#ffe8c8','#ffb84a'),
 vcPal('#5a2a1a #4a1e10 #2a0e06 #0a0202','#6a4a3a','#a8784a','#8a5a3a #6a4a2a #4a3a2a #ff8a2a','#ff8a2a #ffd24a #c8a878 #ffffff','#c8803a #ffb84a #ff6a2a','#4a3a2a #8a5a3a #ff8a2a','#3a2a1e #6a4a2a #ffd24a','#c8803a','#5a8a8a','#ffd24a','#2a1408','#ffe0b8'),
 vcPal('#3a5a8a #2a4a7a #1a2a4a #060a14','#e8f0f8','#c8d8e8','#ffffff #d8e8f8 #b8c8e0 #9adcff','#9adcff #ffffff #c8e8ff #8affd8','#ffffff #d8ecff #9adcff','#4a5a6a #8a9aaa #e8f0ff','#3a4a5a #6a7a8a #9adcff','#5a8ac8','#c83a3a','#9adcff','#14202e','#f0f8ff','#9adcff'),
 vcPal('#2a1a3a #1e122e #120a1e #040208','#3a2a4a','#5a4a6a','#4a3a5a #3a2a4a #2a1e3a #e8c8ff','#e8c8ff #c89aff #ffffff #8affd8','#e8c8ff #c89aff #ffffff','#2a1e3a #4a3a5a #c89aff','#1e1428 #3a2a4a #e8c8ff','#8a5ac8','#c8ff8a','#e8c8ff','#140a1e','#f4e8ff','#c89aff'),
 vcPal('#8ad8ff #a8e8ff #ffc8e8 #6a4a8a','#7ad86a','#f0e0a8','#8ae87a #6ac85a #4aa84a #ffe86a','#ff7ab8 #ffe86a #8ad8ff #ffffff','#ff7ab8 #ffb8d8 #ffe86a','#4a8a3a #6ac85a #ff9ad8','#3a7a3a #5ab84a #ffe86a','#ff7ab8','#5ac85a','#ffe86a','#2a4a1a','#fff4f8'),
 vcPal('#0a3a5a #082a4a #041a2e #00060e','#1e4a5a','#8a7a5a','#2e6a7a #1e5a6a #144a5a #4ac8ff','#4ac8ff #ffd24a #8affd8 #ffffff','#4ac8ff #8affd8 #ffd24a','#144a5a #2e6a7a #4ac8ff','#0e3a4a #1e5a6a #ffd24a','#c8903a','#4ac8ff','#ffd24a','#061a24','#c8f0ff','#4ac8ff'),
 vcPal('#3a7a3a #2a6a2a #1a4a1a #061206','#4a8a3a','#d8b85a','#6ab84a #4a9a3a #2e7a2a #ffd24a','#ffd24a #ff8a3a #ffffff #c8ff8a','#6ac84a #a8e86a #ffd24a','#1e5a1e #3e8a3e #a8e86a','#2a4a1a #4a7a2a #ffd24a','#d8a82a','#c83a2a','#ffd24a','#1a2a0e','#fff8d8'),
 vcPal('#4a3a2a #3a2a1e #2a1e14 #0a0604','#e8dcc0','#f4ecd8','#f4ecd8 #d8c8a8 #b8a888 #ffe8a8','#ffe8a8 #ffffff #c8a878 #8ab8ff','#ffe8a8 #f4ecd8 #c8a878','#6a4a2a #a8784a #ffe8a8','#4a3a2a #8a6a4a #f4ecd8','#8a5a2a','#3a6aa8','#ffd24a','#2a1e14','#fff8e8'),
 vcPal('#2a2a4a #1e1e3a #14142a #04040a','#5a6a7a','#8a8a8a','#6a7a8a #4a5a6a #3a4a5a #8ad8ff','#8ad8ff #ffffff #ffe86a #c8e8ff','#8ad8ff #c8e8ff #ffffff','#3a4a5a #6a7a8a #8ad8ff','#2a3a4a #4a5a6a #ffe86a','#4a6a9a','#ffe86a','#8ad8ff','#14182a','#e8f4ff','#8ad8ff'),
 vcPal('#5a8ad8 #8ab8f0 #ffc88a #4a3a6a','#c8a878','#e8d0a8','#d8b888 #b8986a #8a6a4a #ffc87a','#ffc87a #ffffff #8ab8f0 #ff8a6a','#ffc87a #ffe8c8 #8ab8f0','#6a4a2a #a8784a #ffc87a','#4a3a2a #8a6a4a #ffffff','#c8803a','#3a6ac8','#ffc87a','#2a1e14','#fff4e8'),
 vcPal('#3a5a7a #2a4a6a #1a2a4a #04080e','#e8f0f0','#c8d0d0','#ffffff #d8e8e8 #a8c8c8 #5affe8','#5affe8 #ff6a4a #ffffff #ffe86a','#ffffff #c8f0e8 #5affe8','#3a4a4a #6a8a8a #c8f0e8','#2a3a3a #5a7a7a #5affe8','#3ab8a8','#c83a2a','#5affe8','#142424','#f0fffc','#5affe8'),
 vcPal('#6a2a1a #5a1e10 #3a1208 #0e0402','#a85a2a','#c8a878','#d8683a #b84e2a #8a361a #ffd8a8','#ff6a3a #ffb84a #ffd8a8 #ffffff','#ff6a3a #ff9a4a #ffd24a','#5a1e10 #b84e2a #ff6a3a','#4a1a0a #8a3a1a #ffb84a','#b84e2a','#3a6a4a','#ffd24a','#2a0e06','#fff0e0'),
 vcPal('#0a2a3a #082030 #041420 #000408','#1e3a4a','#3a4a5a','#2e5a6a #1e4a5a #143a4a #5ae8ff','#5ae8ff #ff5ad8 #ffffff #8affa8','#5ae8ff #ff5ad8 #8affa8','#143a4a #2e5a6a #5ae8ff','#0e2a3a #1e4a5a #ff5ad8','#2a8aa8','#ff5ad8','#5ae8ff','#06141e','#c8f8ff','#5ae8ff'),
 vcPal('#e8d8a8 #d8c88a #8a7a4a #2a2010','#8aa85a','#d8c898','#a8c86a #8aa84a #6a8a3a #ffe14a','#ffe14a #ffffff #ffb84a #c8ff8a','#ffe14a #ffd24a #c8e87a','#5a4a2a #8a7a4a #ffe14a','#4a3a1e #7a6a3a #c8e87a','#c8a82a','#5a8a3a','#ffe14a','#2a2010','#fffce8'),
 vcPal('#ffc8e8 #e8c8ff #c8d8ff #6a5a9a','#e8d8f8','#f8f0ff','#f8e8ff #e0d0f8 #c8b8e8 #ffd8a8','#ff9ad8 #9ad8ff #ffe86a #d8a8ff','#ffffff #ffd8f0 #d8a8ff','#8a7ab8 #c8b8e8 #ffd8f0','#7a6aa8 #b8a8d8 #9ad8ff','#a87ad8','#ff9ad8','#ffe86a','#3a2a5a','#fff8ff'),
 vcPal('#2a0e3a #1e0a2e #12061e #040008','#2a1e3a','#4a3a5a','#3a2a5a #2a1e4a #1e1438 #ff5ad8','#ff5ad8 #ffb84a #5ae8ff #ffffff','#ff5ad8 #ffb84a #5ae8ff','#1e1438 #3a2a5a #ffb84a','#14102a #2a1e4a #ff5ad8','#c8803a','#ff5ad8','#ffb84a','#0a0614','#ffe8f8','#ffb84a')
];
// gắn vào hệ Hỗn Nguyên rồi dựng 20 vùng
ASC_ROM.push('XXI','XXII','XXIII','XXIV','XXV','XXVI','XXVII','XXVIII','XXIX','XXX','XXXI','XXXII','XXXIII','XXXIV','XXXV','XXXVI','XXXVII','XXXVIII','XXXIX','XL');
VC.forEach((A,j)=>{const i=HN.length;HN.push(A);HNP.push(VCP[j]);hnBuild(A,i);const R=REGIONS[REGIONS.length-1];R.vc=1;
 R.zones.village[1]=ascTier(A.k)+' · '+A.st;R.zones.arena[1]=R.zones.arena[1].replace(/^Trùm [^·]*/,'Trùm '+ascTier(A.k)+' ');});
// Trùm Hỗn Nguyên X giờ dẫn sang Vô Cực
{const q=MAINQ.find(q=>q.id==='gate30');if(q){q.n='Bước qua Cổng Nguyên Sơ';q.o='Bước qua Cổng Nguyên Sơ sau Lõi Hỗn Độn'}}
// lời dẫn của Hừng Đông ở Lõi Hỗn Độn nhắc tới Sách Vô Cực
{const A=HN[9];if(A&&A.t)A.t[2]=A.t[2]+' Và sau nó, có một cuốn sách đang bị xoá dần.'}

// ---- cốt truyện: lời mở đầu + chương khi lần đầu đặt chân tới mỗi vùng ----
function vcChap(R){if(!S||!R||!R.vc)return;S.vcs=S.vcs||{};if(S.vcs[R.id])return;S.vcs[R.id]=1;const A=VC[R.asc-21];if(!A)return;
 const first=R.asc===21;
 setTimeout(()=>ui.sys('<span class="enc">▓▓ Sách Vô Cực ▓▓</span><br><b>'+A.st+'</b>',(first?VC_STORY.prologue+'<br><br>':'')+A.intro,'secret'),first?3200:3600);save()}
const _setRegionVC=setRegion;setRegion=function(i){const r=_setRegionVC(i);try{if(REGIONS[i]&&REGIONS[i].vc&&mode!=='title')vcChap(REGIONS[i])}catch(e){}return r};
// kết truyện khi hạ Lữ Hằng
const _bossKilledVC=bossKilled;bossKilled=function(f){const r=_bossKilledVC.apply(this,arguments);try{const V=FOES[f&&f.type];if(V&&V.asc===40&&S&&!S.vcEnd){S.vcEnd=1;save();later(7.5,()=>ui.sys('<span class="enc">▓▓ Trang Cuối ▓▓</span><br><b>Sách Vô Cực khép lại</b>',VC_STORY.end,'secret'));if(typeof grantTitle==='function')try{grantTitle('vocuc')}catch(e){}}}catch(e){}return r};
if(typeof TITLES!=='undefined'&&!TITLES.vocuc)TITLES.vocuc={n:'Người Viết Lại Vô Cực',d:'Hạ Lữ Hằng, Kẻ Xoá Tên, ở Lò Sao Vô Cực'};
