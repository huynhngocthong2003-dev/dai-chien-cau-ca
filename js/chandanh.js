'use strict';
// ================= BẬC V · CHÂN DANH =================
// Ở Vô Cực Giới, Kẻ Xoá Tên có thể xoá mọi danh hiệu, mọi tên gọi. Người Chép Sử dạy người chơi tự viết
// Chân Danh của mình vào Sách Vô Cực: một chức Bậc V riêng cho từng nghề gốc, không ai xoá được.
// Mở khi: đã chọn Đạo Thiên Mệnh (Bậc IV), đã hạ trùm Vô Cực Giới I, đạt cấp CD_LV.
// Nghề ẩn (Kiếm Thánh, Phong Linh Xạ Thủ, Tử Linh Sư, Long Kỵ Sĩ) và chức huyền thoại Bậc III cũng có Chân Danh riêng.
// Danh Ấn: mỗi trùm Vô Cực Giới bị hạ cho 1 Ấn (tối đa 20). Mỗi Ấn +3% sát thương và máu tối đa,
// và mở dần các mốc sức mạnh riêng (Ấn 5, 10, 20).
const CD_LV=220,CD_MAX=20;
// m: kiểu sức mạnh cốt lõi · s5: chỉ số mở ở Ấn 5
const CDJ={
 // ---- nhánh Thăng Hoa: mỗi chức Bậc II một Chân Danh riêng ----
 kguard:{m:'shield',s5:{def:.08},n:'Thành Trì Bất Diệt',role:'Thủ · Tường thành sống',col:'#7fb2ff',ico:'⛨',
  d:'Hộ Vệ đã khắc tên mình lên từng viên đá thành. Cứ mỗi nhịp, một lớp thuẫn mới lại dựng lên, và tường thành ấy chưa từng sụp.',
  core:'Thành Thuẫn: cứ 10 giây nhận một lớp khiên bằng 20% máu tối đa',
  ms:[[5,'Đá Tảng','+8% giảm sát thương nhận vào'],[10,'Tường Dày','Khiên tăng lên 32% máu tối đa'],[20,'Bất Diệt','Dùng tối thượng: bất tử 3 giây và dựng khiên ngay']]},
 kcrus:{m:'wave',s5:{crit:.08},n:'Thánh Kiếm Thập Tự',role:'Xung phong · Kiếm thánh quang',col:'#ffd27a',ico:'✠',
  d:'Lời thề Thập Tự được viết thành Chân Danh. Mỗi chuỗi đòn kết thúc bằng một nhát thánh quang hình chữ thập quét ngang trận.',
  core:'Thập Tự Trảm: cứ nhát đánh thường thứ 3 phóng một vầng thánh quang phía trước (250% sát thương diện rộng)',
  ms:[[5,'Lời Thề','+8% tỉ lệ chí mạng'],[10,'Xung Phong','Thập Tự Trảm kích hoạt mỗi nhát thứ 2'],[20,'Thánh Chiến','Thập Tự Trảm gây 400% sát thương']]},
 ranger:{m:'shadow',s5:{crit:.08},n:'Chúa Tể Hoang Dã',role:'Cơ động · Đòn phục kích',col:'#7ad957',ico:'❦',
  d:'Rừng già nhớ tên người săn giỏi nhất. Lẩn vào bụi lá bằng một bước lướt, phát bắn kế tiếp luôn trúng chỗ hiểm.',
  core:'Phục Kích: sau mỗi lần lướt né, đòn kế tiếp chắc chắn chí mạng và gây thêm 80% sát thương',
  ms:[[5,'Mắt Thú','+8% tỉ lệ chí mạng'],[10,'Chân Gió','Hồi lướt né nhanh hơn 30%'],[20,'Bầy Săn','Phát Phục Kích nổ tung quanh mục tiêu (150% sát thương diện rộng)']]},
 sniper:{m:'star',s5:{crit:.1},n:'Tinh Tú Thần Xạ',role:'Tầm xa · Xuyên thấu',col:'#ffe14d',ico:'✶',
  d:'Mũi tên mang Chân Danh bay theo đường sao. Cứ vài phát bắn thường lại có một tia tinh tú xuyên thẳng qua mọi kẻ địch.',
  core:'Tinh Tiễn: cứ phát bắn thường thứ 4 bắn thêm một tia tinh tú xuyên thấu (300% sát thương)',
  ms:[[5,'Mắt Sao','+10% tỉ lệ chí mạng'],[10,'Chòm Sao','Tinh Tiễn kích hoạt mỗi phát thứ 3'],[20,'Mưa Sao Băng','Tinh Tiễn nổ tung khi trúng đích']]},
 berserk:{m:'rage',s5:{hp:.15},n:'Bạo Huyết Chiến Thần',role:'Cận chiến · Càng đau càng mạnh',col:'#ff2d4a',ico:'⚒',
  d:'Máu đổ càng nhiều, Chân Danh càng cháy rực. Khi đã bị dồn vào đường cùng, chiến thần mới thật sự thức tỉnh.',
  core:'Cuồng Huyết: dưới 50% máu, +30% sát thương và hút 6% sát thương gây ra thành máu',
  ms:[[5,'Da Đồng','+15% máu tối đa'],[10,'Không Lùi','Cuồng Huyết kích hoạt từ dưới 70% máu'],[20,'Uống Máu','Mỗi kẻ địch bị hạ hồi 5% máu tối đa']]},
 warlord:{m:'shield',s5:{hp:.12},n:'Đại Hãn Bất Khuất',role:'Bền bỉ · Đầu lĩnh',col:'#ffb13d',ico:'♜',
  d:'Tiếng hống của Đại Hãn được ghi vào Sách Vô Cực. Da thịt dày như giáp, cứ mỗi nhịp lại gồng lên một lớp khiên chiến ý.',
  core:'Chiến Ý: cứ 10 giây nhận một lớp khiên bằng 20% máu tối đa',
  ms:[[5,'Thân Gấu','+12% máu tối đa'],[10,'Hống Lớn','Khiên tăng lên 32% máu tối đa'],[20,'Bất Khuất','Dùng tối thượng: bất tử 3 giây và dựng khiên ngay']]},
 shadow:{m:'shadow',s5:{crit:.08},n:'Vô Ảnh Tuyệt Sát',role:'Cận chiến · Một đòn chí mạng',col:'#a0a0c8',ico:'☾',
  d:'Kẻ không còn bóng thì không thể bị xoá tên. Mỗi bước lướt là một lần biến mất, và lần xuất hiện sau là đòn kết liễu.',
  core:'Ảnh Sát: sau mỗi lần lướt né, đòn kế tiếp chắc chắn chí mạng và gây thêm 80% sát thương',
  ms:[[5,'Lưỡi Đen','+8% tỉ lệ chí mạng'],[10,'Bước Hư','Hồi lướt né nhanh hơn 30%'],[20,'Bóng Nổ','Đòn Ảnh Sát nổ bóng tối quanh mục tiêu (150% sát thương diện rộng)']]},
 poisoner:{m:'leech',s5:{crit:.06},n:'Vạn Độc Tông Sư',role:'Độc tố · Rút sinh khí',col:'#5dff7a',ico:'☣',
  d:'Độc trong tay Tông Sư không chỉ giết, mà còn trả sinh khí của kẻ trúng độc về cho chủ nhân.',
  core:'Độc Khế: mọi sát thương gây ra hút 5% thành máu',
  ms:[[5,'Nọc Sâu','+6% tỉ lệ chí mạng'],[10,'Vạn Độc','Độc Khế hút 8%'],[20,'Bất Tử Độc Thân','Gục ngã sẽ đứng dậy với 50% máu (hồi lại sau 120 giây)']]},
 tempest:{m:'meteor',col2:'#6fd0ff',s5:{mp:.12},n:'Lôi Đế Cửu Tiêu',role:'Sấm sét · Thiên lôi giáng',col:'#6fd0ff',ico:'ϟ',
  d:'Sấm chín tầng mây nhận Chân Danh làm hiệu lệnh. Mỗi câu thần chú gọi một cột thiên lôi giáng xuống kẻ địch gần nhất.',
  core:'Thiên Lôi: mỗi lần dùng kỹ năng gọi một cột sét giáng vào kẻ địch gần nhất (150% sát thương diện rộng)',
  ms:[[5,'Mây Điện','+12% năng lượng tối đa'],[10,'Lôi Nặng','Thiên Lôi gây 220% sát thương'],[20,'Song Lôi','Mỗi lần dùng kỹ năng gọi hai cột sét']]},
 arcanist:{m:'meteor',s5:{mp:.12},n:'Vạn Pháp Tinh Quân',role:'Bí thuật · Thiên thạch',col:'#c8a0ff',ico:'✺',
  d:'Viết Chân Danh bằng lửa sao. Mỗi câu thần chú ngân lên đều kéo theo một khối thiên thạch rơi xuống kẻ địch gần nhất.',
  core:'Tinh Vẫn: mỗi lần dùng kỹ năng gọi một thiên thạch rơi vào kẻ địch gần nhất (150% sát thương diện rộng)',
  ms:[[5,'Biển Linh Lực','+12% năng lượng tối đa'],[10,'Sao Nặng','Thiên thạch gây 220% sát thương'],[20,'Song Tinh','Mỗi lần dùng kỹ năng gọi hai thiên thạch']]},
 inquis:{m:'wave',s5:{crit:.08},n:'Thiên Phạt Phán Quan',role:'Thánh phạt · Tấn công',col:'#ffe48a',ico:'⚖',
  d:'Phán Quan tự viết bản án của mình vào sách trời. Mỗi chuỗi đòn kết bằng một vầng phán quyết thánh quang.',
  core:'Phán Quyết: cứ nhát đánh thường thứ 3 phóng một vầng thánh quang phía trước (250% sát thương diện rộng)',
  ms:[[5,'Án Sáng','+8% tỉ lệ chí mạng'],[10,'Xử Nhanh','Phán Quyết kích hoạt mỗi nhát thứ 2'],[20,'Thiên Phạt','Phán Quyết gây 400% sát thương']]},
 warden:{m:'holy',s5:{def:.05},n:'Thánh Vực Chủ Tể',role:'Hồi phục · Bất diệt',col:'#fff3c4',ico:'✚',
  d:'Ánh sáng đã ghi Chân Danh thì không tắt. Hộ Pháp đứng giữa trận như ngọn đèn, càng đánh lâu càng khó gục.',
  core:'Thánh Tuyền: hồi 1,5% máu tối đa mỗi giây, mỗi lần dùng kỹ năng hồi thêm 8% máu',
  ms:[[5,'Áo Sáng','+5% giảm sát thương nhận vào'],[10,'Thánh Giáp','Mỗi lần hồi máu bằng kỹ năng còn tạo khiên 10% máu tối đa'],[20,'Phục Sinh','Gục ngã sẽ đứng dậy với 50% máu (hồi lại sau 120 giây)']]},
 // ---- nghề ẩn và chức huyền thoại Bậc III: mỗi nghề một Chân Danh riêng ----
 saint:{m:'wave',s5:{crit:.08},n:'Kiếm Thánh Vô Danh',role:'Cận chiến · Kiếm khí ngàn dặm',col:'#dff4ff',ico:'⚔',
  d:'Một kiếm không tên chém đứt cả trang sách. Kiếm khí tích trong từng nhát thường, rồi bung ra thành một vầng trăng bạc quét ngang chiến trường.',
  core:'Nguyệt Trảm: cứ nhát đánh thường thứ 3 phóng một vầng kiếm khí phía trước (250% sát thương diện rộng)',
  ms:[[5,'Tâm Kiếm','+8% tỉ lệ chí mạng'],[10,'Liên Trảm','Nguyệt Trảm kích hoạt mỗi nhát thứ 2'],[20,'Vô Danh Nhất Kiếm','Nguyệt Trảm gây 400% sát thương']]},
 windsage:{m:'star',k:'gale',s5:{crit:.1},n:'Phong Thần Cửu Thiên',role:'Tầm xa · Bão gió',col:'#8fffe0',ico:'✧',
  d:'Gió chín tầng trời cuốn theo Chân Danh. Cứ vài phát bắn lại có một luồng cuồng phong xuyên thủng hàng địch.',
  core:'Cửu Phong Tiễn: cứ phát bắn thường thứ 4 bắn thêm một luồng cuồng phong xuyên thấu (300% sát thương)',
  ms:[[5,'Mắt Gió','+10% tỉ lệ chí mạng'],[10,'Gió Liền','Cửu Phong Tiễn kích hoạt mỗi phát thứ 3'],[20,'Lốc Thần','Cuồng phong nổ tung khi trúng đích']]},
 necro:{m:'leech',s5:{mp:.12},n:'Minh Vương Bất Tử',role:'Phép tử khí · Không thể chết',col:'#9cff7a',ico:'☠',
  d:'Kẻ đã tự viết tên mình vào sổ tử thì cái chết không còn đòi được nữa. Mỗi đòn đánh rút sinh khí kẻ địch về nuôi thân.',
  core:'Huyết Khế: mọi sát thương gây ra hút 5% thành máu',
  ms:[[5,'Mộ Khí','+12% năng lượng tối đa'],[10,'Đói Hồn','Huyết Khế hút 8%'],[20,'Bất Tử','Gục ngã sẽ đứng dậy với 50% máu (hồi lại sau 120 giây)']]},
 dragoon:{m:'meteor',col2:'#ff5a2a',s5:{hp:.12},n:'Long Hoàng Thiên Hỏa',role:'Cận chiến · Lửa rồng từ trời',col:'#ff8a3a',ico:'♆',
  d:'Rồng lửa nhận Chân Danh làm chủ. Mỗi chiêu thức tung ra, long hỏa từ trời lại giáng xuống kẻ địch gần nhất.',
  core:'Long Hỏa: mỗi lần dùng kỹ năng gọi một cột lửa rồng rơi vào kẻ địch gần nhất (150% sát thương diện rộng)',
  ms:[[5,'Vảy Rồng','+12% máu tối đa'],[10,'Hỏa Nộ','Long Hỏa gây 220% sát thương'],[20,'Song Long','Mỗi lần dùng kỹ năng gọi hai cột lửa']]},
 titan:{m:'rage',s5:{hp:.15},n:'Sơn Thần Diệt Thế',role:'Rìu khổng lồ · Núi lở',col:'#ff9a3a',ico:'⛰',
  d:'Núi không ngã thì tên không mất. Bị thương càng nặng, Sơn Thần càng nặng tay như núi lở.',
  core:'Núi Giận: dưới 50% máu, +30% sát thương và hút 6% sát thương gây ra thành máu',
  ms:[[5,'Thân Núi','+15% máu tối đa'],[10,'Không Đổ','Núi Giận kích hoạt từ dưới 70% máu'],[20,'Địa Mạch','Mỗi kẻ địch bị hạ hồi 5% máu tối đa']]},
 nightblade:{m:'shadow',s5:{crit:.08},n:'Vĩnh Dạ Đoạt Hồn',role:'Song dao · Đêm không tàn',col:'#9a6cff',ico:'✦',
  d:'Đêm vĩnh hằng giấu Chân Danh khỏi mọi ánh mắt. Lướt vào bóng tối, bước ra là một nhát đoạt hồn.',
  core:'Đoạt Hồn: sau mỗi lần lướt né, đòn kế tiếp chắc chắn chí mạng và gây thêm 80% sát thương',
  ms:[[5,'Dao Đêm','+8% tỉ lệ chí mạng'],[10,'Màn Đêm','Hồi lướt né nhanh hơn 30%'],[20,'Nhật Thực','Đòn Đoạt Hồn nổ bóng tối quanh mục tiêu (150% sát thương diện rộng)']]},
 hierarch:{m:'holy',s5:{def:.05},n:'Thiên Quang Thánh Tổ',role:'Thánh quang · Hồi sinh',col:'#fff0a8',ico:'☀',
  d:'Người đầu tiên viết Chân Danh bằng ánh sáng. Thánh quang tuôn không dứt, nâng người đứng dậy ngay cả khi đã ngã.',
  core:'Thánh Nguyên: hồi 1,5% máu tối đa mỗi giây, mỗi lần dùng kỹ năng hồi thêm 8% máu',
  ms:[[5,'Thánh Bào','+5% giảm sát thương nhận vào'],[10,'Quang Thuẫn','Mỗi lần hồi máu bằng kỹ năng còn tạo khiên 10% máu tối đa'],[20,'Tái Sinh','Gục ngã sẽ đứng dậy với 50% máu (hồi lại sau 120 giây)']]}};
// Chân Danh theo con đường đã đi: chức Bậc III riêng > nghề ẩn > nghề gốc
// ---- nhiều hướng Bậc V cho mỗi nhánh ----
// Hướng thứ nhất là Chân Danh gốc ở trên. Mỗi nhánh có thêm các hướng khác, mỗi hướng một kiểu sức mạnh riêng.
// Thêm hướng mới: chỉ cần thêm một dòng [kiểu, tên, biểu tượng] vào CD_ALT của nhánh đó.
const CD_MT={
 shield:{role:'Thủ · Thuẫn tự hồi',col:'#8fc8ff',s5:{def:.08},d:'Hướng thủ: Chân Danh hoá thành lớp thuẫn tự dựng lại theo nhịp, đứng vững trước trùm lâu hơn bất kỳ ai.',
  core:'Kết Thuẫn: cứ 10 giây nhận một lớp khiên bằng 20% máu tối đa',ms:[[5,'Giáp Ấn','+8% giảm sát thương nhận vào'],[10,'Thuẫn Dày','Khiên tăng lên 32% máu tối đa'],[20,'Bất Hoại','Dùng tối thượng: bất tử 3 giây và dựng khiên ngay']]},
 star:{role:'Tầm xa · Tia xuyên thấu',col:'#c8ff9a',s5:{crit:.1},d:'Hướng xuyên phá: cứ vài đòn thường lại bắn ra một tia sáng xuyên thẳng qua cả hàng kẻ địch.',
  core:'Tinh Quang: cứ đòn thường thứ 4 bắn thêm một tia xuyên thấu (300% sát thương)',ms:[[5,'Mắt Sáng','+10% tỉ lệ chí mạng'],[10,'Nhịp Nhanh','Tia sáng kích hoạt mỗi đòn thứ 3'],[20,'Bùng Nổ','Tia sáng nổ tung khi trúng đích']]},
 rage:{role:'Cận chiến · Càng đau càng mạnh',col:'#ff7a4a',s5:{hp:.15},d:'Hướng cuồng nộ: máu càng cạn, đòn càng nặng, mỗi nhát còn hút lại sinh lực.',
  core:'Huyết Nộ: dưới 50% máu, +30% sát thương và hút 6% sát thương gây ra thành máu',ms:[[5,'Thân Lì','+15% máu tối đa'],[10,'Không Lùi','Huyết Nộ kích hoạt từ dưới 70% máu'],[20,'Uống Máu','Mỗi kẻ địch bị hạ hồi 5% máu tối đa']]},
 shadow:{role:'Cơ động · Đòn chí mạng',col:'#b48cff',s5:{crit:.08},d:'Hướng ám kích: mỗi bước lướt là một lần biến mất, lần xuất hiện sau là đòn chí mạng.',
  core:'Ảnh Kích: sau mỗi lần lướt né, đòn kế tiếp chắc chắn chí mạng và gây thêm 80% sát thương',ms:[[5,'Lưỡi Sắc','+8% tỉ lệ chí mạng'],[10,'Bước Hư','Hồi lướt né nhanh hơn 30%'],[20,'Nổ Bóng','Ảnh Kích nổ quanh mục tiêu (150% sát thương diện rộng)']]},
 meteor:{role:'Diện rộng · Giáng từ trời',col:'#ffb35a',s5:{mp:.12},d:'Hướng thiên giáng: mỗi kỹ năng tung ra đều kéo theo một đòn từ trời rơi xuống kẻ địch gần nhất.',
  core:'Thiên Giáng: mỗi lần dùng kỹ năng gọi một đòn từ trời rơi vào kẻ địch gần nhất (150% sát thương diện rộng)',ms:[[5,'Linh Lực','+12% năng lượng tối đa'],[10,'Giáng Nặng','Thiên Giáng gây 220% sát thương'],[20,'Song Giáng','Mỗi lần dùng kỹ năng gọi hai đòn']]},
 holy:{role:'Hồi phục · Bền bỉ',col:'#ffe48a',s5:{def:.05},d:'Hướng sinh tồn: sinh lực tự hồi không ngừng, mỗi kỹ năng lại rót thêm máu cho bản thân.',
  core:'Sinh Tuyền: hồi 1,5% máu tối đa mỗi giây, mỗi lần dùng kỹ năng hồi thêm 8% máu',ms:[[5,'Áo Sáng','+5% giảm sát thương nhận vào'],[10,'Giáp Sáng','Mỗi lần hồi bằng kỹ năng còn tạo khiên 10% máu tối đa'],[20,'Phục Sinh','Gục ngã sẽ đứng dậy với 50% máu (hồi lại sau 120 giây)']]},
 wave:{role:'Cận chiến · Sóng chém',col:'#dff4ff',s5:{crit:.08},d:'Hướng liên trảm: sức mạnh dồn vào chuỗi đòn thường, cứ vài nhát lại bung ra một vầng chém quét phía trước.',
  core:'Liên Trảm: cứ đòn thường thứ 3 phóng một vầng chém phía trước (250% sát thương diện rộng)',ms:[[5,'Tâm Tĩnh','+8% tỉ lệ chí mạng'],[10,'Chém Liền','Liên Trảm kích hoạt mỗi đòn thứ 2'],[20,'Nhất Trảm','Liên Trảm gây 400% sát thương']]},
 leech:{role:'Hút sinh lực · Dai dẳng',col:'#9cff7a',s5:{crit:.06},d:'Hướng hút hồn: mọi đòn đánh rút sinh khí kẻ địch về nuôi thân, đánh càng lâu càng khó chết.',
  core:'Hút Hồn: mọi sát thương gây ra hút 5% thành máu',ms:[[5,'Nanh Sắc','+6% tỉ lệ chí mạng'],[10,'Đói Hồn','Hút Hồn hút 8%'],[20,'Bất Tử','Gục ngã sẽ đứng dậy với 50% máu (hồi lại sau 120 giây)']]}};
const CD_ALT={
 kguard:[['holy','Thánh Bích Hộ Quốc','✚'],['rage','Thiết Bích Nộ Hống','⛊']],
 kcrus:[['holy','Thánh Kỵ Quang Minh','☀'],['meteor','Thiên Thập Tự Giáng','✝']],
 ranger:[['star','Xạ Thủ Rừng Thiêng','➶'],['leech','Thợ Săn Huyết Nguyệt','☽']],
 sniper:[['shadow','Ảnh Xạ Vô Thanh','◎'],['meteor','Lạc Tinh Xạ Thủ','☄']],
 berserk:[['leech','Huyết Ma Chiến Quỷ','♨'],['wave','Phong Bạo Cuồng Phủ','⚔']],
 warlord:[['rage','Hãn Vương Nộ Chiến','♛'],['holy','Tổ Linh Hộ Bộ','✺']],
 shadow:[['leech','Huyết Ảnh Thích Khách','♦'],['star','Phi Đao Vô Tung','✧']],
 poisoner:[['meteor','Độc Vụ Thiên Giáng','☁'],['shadow','Độc Ảnh Ám Sát','✤']],
 tempest:[['star','Lôi Tiễn Xuyên Không','↯'],['wave','Phong Lôi Trảm','≋']],
 arcanist:[['shadow','Huyễn Ảnh Pháp Sư','❖'],['shield','Bí Thuật Kết Giới','⬡']],
 inquis:[['meteor','Thánh Hỏa Thẩm Phán','♆'],['rage','Phán Quan Nộ Diện','⚡']],
 warden:[['shield','Thánh Vực Kết Giới','⛨'],['leech','Sinh Mệnh Chi Thụ','❀']],
 saint:[['shadow','Kiếm Ảnh Vô Tung','⟁'],['star','Kiếm Khí Phá Không','✦']],
 windsage:[['meteor','Cuồng Phong Thiên Kích','๑'],['shadow','Phong Ảnh Lướt Gió','≈']],
 necro:[['meteor','Minh Hỏa Tử Tinh','✹'],['shield','Cốt Giáp Vong Linh','☗']],
 dragoon:[['rage','Long Huyết Cuồng Nộ','♨'],['wave','Long Thương Liệt Không','➹']],
 titan:[['shield','Sơn Nhạc Bất Động','⛰'],['meteor','Địa Chấn Thiên Thạch','☄']],
 nightblade:[['leech','Huyết Dạ Ma Ảnh','☾'],['wave','Nguyệt Nhận Song Đao','☽']],
 hierarch:[['meteor','Thiên Quang Lưu Tinh','✷'],['shield','Thánh Thuẫn Giáo Đình','⛨']]};
for(const br in CDJ)CDJ[br].br=br;
for(const br in CD_ALT)CD_ALT[br].forEach(([m,n,ico],i)=>{const T=CD_MT[m];if(!T||!CDJ[br])return;
 CDJ[br+'#'+(i+2)]={br,m,n,ico,role:T.role,col:T.col,col2:m==='meteor'?T.col:undefined,s5:T.s5,d:T.d,core:T.core,ms:T.ms}});
// các hướng Bậc V của một nhánh, hướng gốc đứng đầu
const cdOpts=br=>Object.keys(CDJ).filter(k=>CDJ[k].br===br).sort((a,b)=>(a.split('#')[1]||1)-(b.split('#')[1]||1));
// mỗi nhánh của cây chuyển chức (chức Bậc II theo Thăng Hoa, hoặc nghề huyền thoại Bậc III) có Chân Danh riêng
const cdB=()=>{if(!S)return null;if(S.job&&JOBS[S.job]&&JOBS[S.job].t3&&CDJ[S.job])return S.job;if(CLASSES[S.cls]&&CLASSES[S.cls].hidden&&CDJ[S.cls])return S.cls;const j=jT2();return j&&CDJ[j]?j:null};
// bản cũ lưu Chân Danh theo nghề gốc: chuyển sang nhánh đang theo
const CD_OLD={knight:1,archer:1,barb:1,rogue:1,mage:1,cleric:1};
function cdMig(){if(S&&S.cd5&&CD_OLD[S.cd5]){const b=cdB();if(b)S.cd5=b;else delete S.cd5}}
const cdJ=()=>{if(S&&S.cd5&&CD_OLD[S.cd5])cdMig();return S&&S.cd5&&CDJ[S.cd5]?CDJ[S.cd5]:null};
const cdM=()=>{const J=cdJ();return J?J.m:null};
const cdN=()=>{if(!S)return 0;let n=0;for(let r=30;r<=49;r++)if(S['boss'+(r+1)])n++;return Math.min(CD_MAX,n)};
const cdHas=m=>!!cdJ()&&cdN()>=m;
function cdReq(){return[['Đã chọn Đạo Thiên Mệnh (Bậc IV)',!!S.tm],['Hạ trùm Vô Cực Giới I',!!S.boss31],['Đạt cấp '+CD_LV,S.lv>=CD_LV]]}
const cdOk=()=>cdReq().every(r=>r[1]);

// ---- tên nghề hiển thị ----
const _clsNCD=clsN;clsN=function(){const J=cdJ();return J?J.n:_clsNCD()};

// ---- chỉ số ----
const _deriveCD=derive;
derive=function(){const d=_deriveCD();const J=cdJ();if(!J)return d;const n=cdN();
 d.atk=Math.round(d.atk*(1+.03*n));d.hp=Math.round(d.hp*(1+.03*n));
 const q=J.s5||{};if(n>=5){if(q.def)d.def=Math.min(.78,d.def+q.def);if(q.crit)d.crit=Math.min(.85,d.crit+q.crit);if(q.hp)d.hp=Math.round(d.hp*(1+q.hp));if(q.mp)d.mp=Math.round(d.mp*(1+q.mp))}
 d.cdN=n;return d};

// ---- sát thương: Cuồng Huyết, Ảnh Sát ----
const _dmgFoeCD=dmgFoe;
dmgFoe=function(f,mul,o={}){const k=cdM();if(!k||!P||f.dead)return _dmgFoeCD(f,mul,o);
 const dot=o&&o.dot;let amb=0;
 if(k==='shadow'&&G.cdAmb&&!dot){G.cdAmb=0;amb=1;o={...o,crit:1};if(o.raw!=null)o.raw*=1.8;else mul*=1.8}
 let rage=0;if(k==='rage'&&P.hp<D.hp*(cdHas(10)?.7:.5)){rage=1;if(o.raw!=null&&!dot)o={...o,raw:o.raw*1.3};else if(o.raw==null)mul*=1.3}
 const h0=f.hp;const r=_dmgFoeCD(f,mul,o);const dealt=Math.max(0,h0-Math.max(0,f.hp));
 if(rage&&dealt&&f.type!=='dummy'){P.hp=Math.min(D.hp,P.hp+dealt*.06)}
 if(k==='leech'&&dealt&&f.type!=='dummy'){P.hp=Math.min(D.hp,P.hp+dealt*(cdHas(10)?.08:.05))}
 if(amb){const J=cdJ();callout(J.core.split(':')[0].toUpperCase(),J.col,f.x,f.y-110);ring(f.x,f.y,60,J.col);
  if(cdHas(20)){const a=D.atk*1.5;fx('boom',f.x,f.y,{r:120,col:'#8a5cff'});for(const g of G.foes)if(g!==f&&!g.dead&&Dd(g,f)<130+g.r*.5)_dmgFoeCD(g,0,{raw:a,dot:1})}}
 return r};

// ---- Ảnh Sát: lướt né xong đòn kế tiếp chí mạng; Bước Hư ----
const _dodgeCD=startDodge;
startDodge=function(mx,my){const p=P,had=p&&p.dodge;_dodgeCD(mx,my);if(!p||had||!p.dodge||cdM()!=='shadow')return;
 G.cdAmb=1;if(cdHas(10))p.dodgeCd*=.7;afterimage&&afterimage(p.x,p.y)};

// ---- Tinh Tiễn ----
const _resAtkCD=resolveAtk;
resolveAtk=function(step){_resAtkCD(step);const k=cdM();if(!P||(k!=='star'&&k!=='wave'))return;const J=cdJ();G.cdShot=(G.cdShot||0)+1;
 if(k==='star'){const every=cdHas(10)?3:4;if(G.cdShot%every===0){shoot({k:J.k||'dawn',mul:3,spd:1300,pierce:99,r:30,life:.8,explode:cdHas(20)?1:0});sparks(P.x+P.face*30,P.y-50,J.col,8);sfx('cast')}}
 else{const every=cdHas(10)?2:3;if(G.cdShot%every===0){const x=P.x+P.face*130,y=P.y;fx('slash',P.x+P.face*60,P.y-34,{d:.3,face:P.face,step:2,col:J.col,sz:2.4});
  later(.06,()=>{aoe(x,y,130,cdHas(20)?4:2.5,{kb:30});ring(x,y,130,J.col);sparks(x,y-40,'#ffffff',10)});sfx('cast')}}};

// ---- Tinh Vẫn, Thánh Tuyền, Thiên Thuẫn ----
function cdMeteor(dl){later(dl,()=>{if(!P)return;let tg=null,bd=1e9;for(const f of G.foes){if(f.dead||f.type==='dummy')continue;const d=Dd(f,P);if(d<bd&&d<900){bd=d;tg=f}}
 const x=tg?tg.x:P.x+P.face*240,y=tg?tg.y:P.y,J=cdJ(),c2=J&&J.col2||'#ffb35a';fx('pillar',x,y,{col:c2,d:.4,r:40});
 later(.25,()=>{aoe(x,y,110,cdHas(10)?2.2:1.5,{kb:18});fx('boom',x,y,{r:110,col:c2});ring(x,y,110,c2);G.shake=Math.max(G.shake,5);sfx('boom')})})}
function cdHeal(pc){const h=Math.round(D.hp*pc);P.hp=Math.min(D.hp,P.hp+h);num(P.x,P.y-90,'+'+h,'heal');if(cdHas(10))P.shield=Math.max(P.shield||0,Math.round(D.hp*.1))}
const _castCD=cast;
cast=function(i){const id=skl()[i],sk=SKILLS[id],c0=P&&P.cd?P.cd[i]:0;_castCD(i);if(!S||!S.cd5||!P||!sk||P.cd[i]<=c0)return;const k=cdM();
 if(k==='meteor'){cdMeteor(.5);if(cdHas(20))cdMeteor(.85)}
 else if(k==='holy'){cdHeal(.08);sparkRise(P.x,P.y,'#fff3c4',10)}
 else if(k==='shield'&&sk.ult&&cdHas(20)){P.inv=Math.max(P.inv,3);P.shield=Math.max(P.shield||0,Math.round(D.hp*.32));callout('THIÊN THUẪN','#9fd0ff',P.x,P.y-130);ring(P.x,P.y,140,'#9fd0ff')}};

// ---- nhịp mỗi khung: Thánh Thuẫn, Thánh Tuyền ----
const _updCD=update;
update=function(rdt){_updCD(rdt);if(!S||!S.cd5||!P||P.dead||!G||mode!=='play')return;const k=cdM();
 if(k==='shield'){if(!(G.cdSh>G.t)){G.cdSh=G.t+10;const v=Math.round(D.hp*(cdHas(10)?.32:.2));if((P.shield||0)<v){P.shield=v;ring(P.x,P.y,70,'#9fd0ff')}}}
 else if(k==='holy'&&P.hp<D.hp){P.hp=Math.min(D.hp,P.hp+D.hp*.015*Math.min(.1,rdt))}};

// ---- Uống Máu ----
const _killCD=killFoe;killFoe=function(f){const r=_killCD(f);if(cdM()==='rage'&&cdHas(20)&&P&&!P.dead&&f.type!=='dummy')P.hp=Math.min(D.hp,P.hp+D.hp*.05);return r};

// ---- Phục Sinh ----
const _hurtCD=hurtP;
hurtP=function(dmg,src){const p=P;
 if(p&&!p.dead&&p.inv<=0&&(cdM()==='holy'||cdM()==='leech')&&cdHas(20)&&!(G.cdRev>G.t)){let m=1;if(src&&src.type&&FOES[src.type])m=FOES[src.type].boss?bossDmgMul(src.type):FOE_DMM;
  const est=dmg*m*(1-D.def)*(p.buffs&&p.buffs.aegis?.5:1)*1.12-(p.shield||0);
  if(est>=p.hp){G.cdRev=G.t+120;p.hp=Math.max(p.hp,Math.round(D.hp*.5));p.inv=2;callout(cdJ().ms[2][1].toUpperCase(),cdJ().col,p.x,p.y-120);
   fx('pillar',p.x,p.y,{col:'rgba(255,228,138,1)',d:1,r:50});ring(p.x,p.y,140,'#ffe48a');sparkRise(p.x,p.y,'#fff3c4',20);sfx('ult');return}}
 return _hurtCD(dmg,src)};

// ---- hào quang Chân Danh dưới chân ----
const _dpCD=drawPlayer;
drawPlayer=function(c){const J=cdJ();if(J&&P&&!P.hidden){const t=G.t;c.save();c.translate(P.x,P.y);c.scale(1,.32);c.globalCompositeOperation='lighter';
 c.strokeStyle=J.col;c.globalAlpha=.55;c.lineWidth=3;c.beginPath();c.arc(0,0,58,0,7);c.stroke();
 c.globalAlpha=.35;c.lineWidth=2;c.setLineDash([10,8]);c.lineDashOffset=-t*30;c.beginPath();c.arc(0,0,70,0,7);c.stroke();c.setLineDash([]);
 c.globalAlpha=.7;c.fillStyle=J.col;for(let i=0;i<6;i++){const a=t*.9+i*Math.PI/3;c.beginPath();c.arc(Math.cos(a)*64,Math.sin(a)*64,3.4,0,7);c.fill()}
 c.restore()}
 _dpCD(c)};

// ---- thông báo ----
const _cuCD=checkUnlocks;
checkUnlocks=function(){_cuCD();if(!S||S.cd5||!cdOk())return;S.jn=S.jn||{};if(S.jn.cd5)return;S.jn.cd5=1;
 if(typeof mode!=='undefined'&&mode!=='title'&&G)later(1.4,()=>{ui.sys('<span class="enc">▓▓ Bậc V · Chân Danh ▓▓</span>','<b>Người Chép Sử:</b> "Kẻ Xoá Tên xoá được mọi danh hiệu, nhưng không xoá được cái tên chính tay ngươi viết." Mở Hệ Thống (C) → Chuyển Chức.','secret');sfx('ting')})};
const _bkCD=bossKilled;
bossKilled=function(f){const had=cdN();const r=_bkCD(f);
 if(S&&S.cd5&&cdN()>had){const n=cdN(),J=cdJ(),m=J.ms.find(x=>x[0]===n);later(5.5,()=>ui.sys('<b>+1 Danh Ấn · '+n+'/'+CD_MAX+'</b>',J.n+' khắc thêm một nét vào Sách Vô Cực.'+(m?' Mở khoá: <b>'+m[1]+'</b>.':''),'secret'))}
 return r};

// ---- giao diện trong bảng Chuyển Chức ----
function cdCard(key=cdB()){const J=CDJ[key];if(!J)return'';const br=J.br,mine=cdB()===br,cur=S.cd5===key,taken=S.cd5&&!cur,ok=mine&&!S.cd5&&cdOk(),n=cdN(),ask=G.jobAsk==='cd5:'+key;
 const st=cur?'cur':ok?'ok':taken||!mine&&jTier()>=2&&cdB()?'other':'lock';
 const btn=ok?`<button class="sbtn jbtn" data-cd5="${key}">${ask?'Bấm lần nữa để khắc Chân Danh':'Khắc Chân Danh này'}</button>`:cur?'<span class="jtag on">Đang theo</span>':taken&&mine?'<span class="jtag off">Đã chọn hướng khác</span>':st==='other'?'<span class="jtag off">Thuộc nhánh khác</span>':'';
 const ms=J.ms.map(m=>{const on=cur&&n>=m[0];return`<li class="${on?'y':''}">${on?'✓':'◇'} <b>Ấn ${m[0]} · ${esc(m[1])}</b>: ${esc(m[2])}</li>`}).join('');
 return`<div class="jc t3 ${st} tmc cdc" style="--jc:${J.col}"><div class="jpic tmi cdi"><span>${J.ico}</span><span class="jst">✦✦✦✦✦</span></div>
 <div class="jtx"><small class="jtr">Bậc V · Chân Danh</small><b>${esc(J.n)}</b><small class="jrole">${esc(J.role)}</small><p>${esc(J.d)}</p><p class="jp">✦ ${esc(J.core)}</p>
 <ul class="tmms">${ms}</ul>${btn}</div></div>`}
// tất cả hướng Bậc V của một nhánh, kèm điều kiện mở chung
function cdOptsBlock(br){const L=cdOpts(br),mine=cdB()===br;
 const rq=!S.cd5&&mine?`<ul class="jrq">${cdReq().map(r=>`<li class="${r[1]?'y':''}">${r[1]?'✓':'✗'} ${esc(r[0])}</li>`).join('')}</ul>`:'';
 return`<div class="jtdh"><b>Bậc V · Chân Danh</b><small>${L.length} hướng phát triển · chỉ chọn một, không hoàn tác</small></div>${rq}<div class="jttm">${L.map(k=>cdCard(k)).join('')}</div>`}
function cdBlock(){const n=cdN();
 return`<div class="jarr">▼ Vô Cực Giới · khắc Chân Danh</div><div class="jrow"><div class="jlab l3">Bậc V</div><div class="jcs">${cdB()?cdOptsBlock(cdB()):''}</div></div>
 <p class="jnote tmnote">Danh Ấn: <b>${n}/${CD_MAX}</b>. Mỗi trùm Vô Cực Giới bị hạ khắc thêm 1 Ấn: +3% sát thương và máu tối đa, và mở dần các mốc Ấn 5, 10, 20.${S.cd5?'':' Ấn đã nhận vẫn được tính khi bạn khắc Chân Danh sau này.'} Mỗi nghề gốc, nghề ẩn và chức huyền thoại Bậc III có một Chân Danh riêng, giữ nguyên bộ kỹ năng đang dùng.</p>`}
if(typeof EXTRA_P!=='undefined'&&EXTRA_P.job){const _tp=EXTRA_P.job;EXTRA_P.job=function(){const h=_tp();
 return h.replace('Thượng Giới · Bậc IV</span>','Thượng Giới · Bậc IV</span><i>›</i><span class="'+(S.cd5?'on':'')+'">Vô Cực · Bậc V</span>').replace(/<\/div>\s*$/,cdBlock()+'</div>')}}
function cdDo(key){const J=CDJ[key];if(!S||!P||P.dead||S.cd5||!J||J.br!==cdB()||!cdOk())return;S.cd5=key;refresh();P.hp=D.hp;P.mp=D.mp;ui.cache={};G.jobAsk=null;closeSys();save();
 G.shake=18;fx('pillar',P.x,P.y,{col:J.col,d:1.8,r:60});ring(P.x,P.y,180,J.col);ring(P.x,P.y,120,'#fff');sparkRise(P.x,P.y,J.col,40);sfx('ult');
 later(.5,()=>ui.sys('<span class="enc">▓▓ Bậc V · Chân Danh ▓▓</span><br><b>'+J.n+'</b>','Danh Ấn hiện có: '+cdN()+'/'+CD_MAX+'. '+J.core+'.','secret'));
 later(4.2,()=>ui.sys('<b>Người Chép Sử</b>','"Tên ngươi đã nằm trong Sách Vô Cực. Từ giờ, Kẻ Xoá Tên phải đối mặt với một người không thể bị quên."','secret'))}
$('#sysc').addEventListener('click',e=>{const b=e.target.closest('[data-cd5]');if(!b)return;e.stopPropagation();const k=b.dataset.cd5;if(G.jobAsk==='cd5:'+k)cdDo(k);else{G.jobAsk='cd5:'+k;sfx('ui');renderSys()}});
{const st=document.createElement('style');st.textContent=`.cdc{box-shadow:0 0 0 1px var(--jc),0 0 22px color-mix(in srgb,var(--jc) 35%,transparent)}
.cdi{background:radial-gradient(circle,color-mix(in srgb,var(--jc) 55%,transparent),#0000 72%),conic-gradient(from 0deg,#0000,color-mix(in srgb,var(--jc) 25%,transparent),#0000 40%)}
.cdi>span:first-child{animation:cdspin 9s linear infinite}@keyframes cdspin{0%{transform:scale(1)}50%{transform:scale(1.08)}100%{transform:scale(1)}}`;document.head.appendChild(st)}
