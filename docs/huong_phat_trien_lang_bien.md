# Hướng phát triển Làng Biển (Vườn Quê + Deep Diver)

Cập nhật: 29/12/2026. Tài liệu này thay cho phần "sau A2" của `lo_trinh_lang_bien.md`.

## 1. Hiện trạng

**Vườn Quê** (114 mô-đun): trồng trọt, câu cá, hái lượm, khai mỏ, nấu ăn, chăn nuôi, xây nhà, rừng hoang, săn bắn, thú cưng, lễ hội, chợ và lái buôn, chơi mạng (trò chuyện, phòng, đấu), an toàn trò chuyện, bản lưu dự phòng. Rất rộng.

**Deep Diver**: lặn 8 hướng, 3 vùng biển, khoảng 60 sinh vật và 30 kho báu, căn cứ, 5 thiết bị nâng cấp, nhiệm vụ ngày, nhật ký, chơi chung 4 người, lưu đám mây, bảng xếp hạng, nhiệm vụ tuần. Gọn nhưng ít nội dung dài hạn.

**Làng Biển**: đồ họa chung (A0), thuyền qua lại và hồ sơ chung (A1, đã chạy thật), ví Xu Làng, kho chung và Thẻ Làng Biển (A2, code xong, máy chủ thật chưa có SQL).

### Điểm mạnh
- Bản sắc rõ: làng chài Việt, chữ Việt, món Việt. Ít game làm được.
- Hai game bù nhau: Vườn Quê chậm và rộng, Deep Diver nhanh và có rủi ro.
- Nền máy chủ đã có: tài khoản chung, lưu đám mây, hàm SQL an toàn.

### Điểm yếu
- Vườn Quê quá nhiều tính năng mở cùng lúc, người mới dễ ngợp.
- Deep Diver chơi vài giờ là hết mục tiêu.
- Bản lưu nằm ở máy người chơi, sửa được. Tiền sinh ra không giới hạn.
- Chưa đo được gì: không biết người chơi bỏ ở đâu, tiền tăng nhanh cỡ nào.
- Chạy SQL bằng tay dễ nhầm chỗ (A2 mất 5 lần thử). Game không tự biết máy chủ thiếu gì.
- Mỗi game đăng nhập riêng vì hai artifact khác địa chỉ.

## 2. Rút ra từ tìm hiểu

1. **Game "ấm áp" giữ người bằng sự nhẹ nhõm, không bằng áp lực.** Người chơi quay lại vì game là "game thứ hai" trong tuần, không bắt họ xếp lịch theo game. Không hẹn giờ phạt, không mất đồ vì vắng mặt.
2. **Vòng "kiếm ban ngày, tiêu ban đêm" rất cuốn.** Lặn kiếm hàng rồi về bán ở quán, mỗi lần lặn làm quán mạnh hơn, quán có tiền thì lặn sâu hơn. Làng Biển có sẵn vòng này nhờ hai game: đây nên là bản sắc chính.
3. **Bản đồ cố định, tài nguyên đổi theo ngày** cho người chơi lý do quay lại chỗ quen mà vẫn thấy mới.
4. **Kinh tế cần "vòi" có giới hạn và "cống" thật sự.** Phí tính theo phần trăm vẫn có tác dụng khi người chơi giàu lên, phí cố định thì không. Chuyển tiền giữa người chơi không rút tiền ra, chỉ phí chợ, sửa đồ, đồ hao mòn mới rút. Lạm phát và giảm phát đều làm người chơi bỏ.
5. **Sự kiện mùa nên dùng lại khuôn**: thêm lớp áo theo mùa cho hoạt động có sẵn, lên lịch trước, tránh dồn dập.
6. **Thị trường game ấm áp năm 2026 rất đông** (gần 3.000 game trên Steam). Muốn được nhớ cần một thứ người khác không có: làng chài Việt, hai game nối nhau.

## 3. Tầm nhìn

> Một làng chài Việt. Sáng ra khơi lặn biển, chiều về làng nấu nướng và họp chợ, tối cả làng cùng góp sức xây bến cảng.

Bốn nguyên tắc cho mọi tính năng mới:
1. **Nối hai game**: tính năng nào cũng nên làm đồ của game này có ích ở game kia.
2. **Không ép**: không phạt vì vắng mặt, sự kiện lặp lại năm sau, đồ sự kiện chỉ để trang trí.
3. **Làm chung**: có mục tiêu cả làng cùng góp, không chỉ đua với nhau.
4. **Chất Việt**: món ăn, lễ hội, tên gọi, cảnh vật Việt.

## 4. Lộ trình

Thứ tự theo giá trị trên công sức. Mỗi giai đoạn có thước đo để biết đã xong.

### GĐ B0: Nền móng (làm ngay, khoảng 1 tuần)
**Trạng thái 29/12/2026:** XONG trên máy chủ thật (phiên bản 3, A2 thử vòng đầy đủ đạt). Đã có `sql/langbien_b0.sql`, game tự dò phiên bản máy chủ và báo tên tệp còn thiếu, số liệu ẩn danh theo ngày (xem bằng `select * from lb_stat_day order by day desc, game;`). Đăng nhập một lần cho cả hai game **hoãn**: tạo phiên đăng nhập mới cần hàm chạy trên máy chủ với khóa bí mật, mà dự án chỉ dùng khóa công khai; còn chuyền mã đăng nhập qua đường dẫn thì có thể bị lộ.
- **Hoàn tất A2 trên máy chủ thật** và thử một vòng đủ.
- **Phiên bản máy chủ**: hàm `lb_version()` trả số phiên bản SQL. Game tự báo "Máy chủ cần chạy bản X" kèm tên tệp, thay vì lỗi khó hiểu. Gộp SQL thành các tệp đánh số (`001_...sql`, `002_...sql`), mỗi tệp tự kiểm tra đúng cơ sở dữ liệu.
- **Đo lường tối thiểu, ẩn danh**: bảng `lb_stats_day` đếm theo ngày: số người chơi, phiên, tiền sinh ra, tiền bị rút, món bán nhiều nhất. Không lưu email, không theo dõi cá nhân.
- **Đăng nhập một lần cho cả hai game**: khi đi thuyền sang game kia, mang theo mã đăng nhập dùng một lần, ngắn hạn, để khỏi gõ lại mật khẩu. Cần kiểm tra an toàn kỹ trước khi làm.
- Thước đo: có số liệu 7 ngày đầu; chạy SQL mới không cần hỏi lại lần nào.

### GĐ B1: Quán Hải Sản Làng (vòng cốt lõi, 2 tuần)
**Trạng thái 29/12/2026:** đã làm ở Vườn Quê (`js/quanhs.js`): quán cạnh cầu tàu, 10 món, 5 cấp quán, khách theo ngày (14 đến 22 giờ), món đầu mỗi ngày luôn nấu được bằng cá câu ở Biển Lặng, gợi ý món ngày mai. Món quán gửi ra khơi được: `sql/langbien_b1.sql` đã chạy trên máy chủ thật (phiên bản 4), thử thật nấu Tôm hùm nướng bơ ở Vườn Quê, gửi ra khơi, ăn ở Deep Diver đều đạt.
Gộp A4 "Đầu bếp hải sản" lên trước vì đây là vòng "kiếm và tiêu" ở mục 2.
- Ở Vườn Quê mở **Quán Hải Sản** cạnh bến: nấu món từ cá Deep Diver gửi về (Lẩu cá mú, Mực nướng, Bào ngư hấp).
- Mỗi chiều có **khách gọi món** theo ngày. Trả đủ món thì được thưởng và quán lên cấp. Không đủ cũng không bị phạt.
- Khách hôm sau gọi những món cần cá hiếm, tạo lý do để lặn chỗ đó.
- Món ăn của quán gửi ra khơi được, cho thợ lặn ăn để lặn lâu hơn (đã có ở A2).
- Thước đo: hơn 30% người chơi Vườn Quê có tài khoản dùng tới kho chung mỗi tuần.

### GĐ B2: Biển đổi theo ngày (Deep Diver, 2 tuần)
**Trạng thái 29/12/2026:** XONG phần Tin biển (`js/tinbien.js`, dùng chung hai game): mỗi ngày một tin trong 5 loại (cá di cư, chợ làng thu mua, sóng dạt kho báu, biển lặng, nước ấm), hiện ở tab Nhiệm vụ của Deep Diver và Bến thuyền của Vườn Quê. Ghi chú: Deep Diver đã có sẵn vùng Rừng Tảo, nên mục "vùng thứ 4" bỏ. XONG thợ đóng thuyền: tab Xưởng ở Bến thuyền Vườn Quê đóng Ghe gỗ, Thuyền máy, Tàu lưới (gỗ, đá, thỏi kim loại, tiền), gửi ra khơi; Deep Diver nhận thì khoang thêm 4/8/14, cá bán thêm 0/5/10% (`js/ghe.js`, `js/xuongghe.js`, `sql/langbien_b2.sql`). Đã chạy trên máy chủ thật (phiên bản 5), thử thật đóng Ghe gỗ, gửi ra khơi, Deep Diver nhận, túi 12 lên 16, đạt. XONG cài lên màn hình chính: manifest, biểu tượng, chơi khi mất mạng (sw.js), giới hạn 60 khung hình (mở bảng 30), nút Tiết kiệm pin (30 khung hình). Còn chờ: chủ game thử tay trên iPhone.
- Bản đồ giữ nguyên, nhưng mỗi ngày có **"tin biển"**: luồng cá di cư, xác tàu mới lộ, vùng nước đục. Bảng tin ở căn cứ và ở Bến thuyền.
- **Vùng thứ 4: Rừng tảo bẹ**, sinh vật mới phục vụ món của quán.
- **Thợ đóng thuyền** (A4): gỗ và thép Vườn Quê đóng thuyền tốt hơn, mở điểm lặn xa hơn.
- Hoàn tất Phase 4 Deep Diver: cài lên màn hình chính (PWA), giảm nóng máy, thử tay trên iPhone.
- Thước đo: người chơi Deep Diver quay lại ngày thứ 7 nhiều hơn trước.

### GĐ B3: Chợ chung (A3, 2 tuần)
- Bày hàng ký gửi, máy chủ giữ đồ và Xu, mua bán trong một giao dịch.
- **Phí chợ 5% theo giá bán**, giá sàn và giá trần theo món.
- Trao đổi trực tiếp hai bên cùng xác nhận. Dùng lại danh sách chặn của Vườn Quê.
- Thước đo: tiền rút qua phí và cống lớn hơn hoặc bằng 70% tiền sinh ra mỗi tuần (đo bằng số liệu B0).
- XONG (sql/langbien_b3.sql, js/cho.js chung hai game): nút Chợ ở Về làng (DD) và Bến thuyền (VQ). Mua / Bán / Của tôi; giá 1/2 đến 3 lần giá gốc; tối đa 10 món, quá 3 ngày tự về kho; phí 5% rút khỏi game. Trao đổi trực tiếp làm bằng mã bán riêng 6 ký tự (chỉ người có mã mua được) thay cho hai bên cùng xác nhận, đơn giản và không lừa được. Đã chạy trên máy chủ thật (bản 6), thử thật: bày bán riêng, tìm mã, chặn tự mua, thu về đều đúng. Chưa thử mua giữa hai tài khoản thật.

### GĐ B4: Làng cùng xây (cộng đồng, 3 tuần)
- **Công trình làng**: bến cảng, hải đăng, chợ đêm. Mọi người chơi góp đồ và Xu. Xong thì cả làng được lợi chung, ví dụ hải đăng giúp nhìn xa hơn khi lặn đêm.
- Mở rộng **nhiệm vụ tuần** của Deep Diver thành nhiệm vụ làng cần nhiều nghề cùng góp.
- **Bảng nghề chung**: người giỏi nhất mỗi nghề, theo tuần.
- Thước đo: hơn 40% người chơi tuần có góp vào công trình.
- XONG phần công trình (sql/langbien_b4.sql, js/langxay.js chung hai game): nút Làng. Ba công trình xây lần lượt cho cả máy chủ: Hải Đăng (lặn đêm sáng hơn, quán mở đến 23 giờ), Bến Cảng (cá bán +5%, khách quán +10%), Chợ Đêm (phí chợ 3%). Góp Xu, đồ biển (dd:), đồ làng (vq:) từ kho chung; bảng góp nhiều nhất tuần. Đã chạy trên máy chủ thật (bản 7), thử góp thật đạt. XONG phần việc tuần (sql/langbien_b4b.sql, máy chủ bản 8; js/langviec.js chung hai game): mục Làng có ba thẻ con Công trình, Việc tuần, Bảng nghề. Mỗi tuần cả máy chủ làm một việc làng gồm bốn nghề: Lặn biển (đồ dd:), Thủy sản (vq:nc_), Săn bắn (vq:n_), Nấu ăn (món vq: khác); góp đồ từ kho chung theo giá gốc. Đủ bốn phần thì xong; ai góp từ 100 điểm nhận 10 Xu cộng 10 Xu mỗi nghề đã góp (tối đa 50), nhận được trong tuần đó và tuần sau. Bảng nghề: ba người góp nhiều nhất mỗi nghề trong tuần.

### GĐ B5: Lễ hội theo lịch Việt (lặp mỗi năm)
Dùng chung một khuôn sự kiện (2 tuần, nhiệm vụ riêng, đồ trang trí, không ảnh hưởng sức mạnh):
- **Tết**: gói bánh chưng, đua ghe ở Biển Lặng.
- **Lễ hội cầu ngư**, lễ truyền thống của làng chài: rước thuyền, lặn tìm vật phẩm lễ.
- **Trung thu**: lồng đèn, lặn đêm có đèn.
- Thước đo: số người chơi trong tuần lễ hội cao hơn tuần thường.
- XONG (js/lehoi.js, chung hai game, không cần SQL): lịch âm có sẵn 2026-2035. Tết (23 Chạp đến mùng 7), Cầu Ngư (khoảng 8 đến 22 tháng Hai âm), Trung Thu (mùng 8 đến 22 tháng Tám). Nút hội nằm cạnh các thẻ ở bảng Làng Biển; mỗi game 3 việc, một việc là gửi đồ sang game kia. Quà: Deep Diver treo dây đèn lồng, cờ hội hay đèn ông sao ở bến căn cứ (sáng ban đêm); Vườn Quê nhận chậu mai, lồng đèn, bánh. Chỉ trang trí, không thêm sức mạnh. Hội làng trong năm game của Vườn Quê (fest.js) vẫn giữ nguyên.

### Song song: Vườn Quê gọn lại
- **7 ngày đầu mở dần tính năng**: ngày 1 trồng và câu, ngày 2 nấu ăn, ngày 3 ra biển và gặp bến thuyền... Tính năng chưa mở thì ẩn khỏi menu. XONG (js/modan.js): ngày 1 Vườn và Làng; ngày 2 Núi, bếp; ngày 3 Miền Hoang, bến thuyền, biển; ngày 4 Xóm Mới, bảng thiết kế; ngày 5 Phố, xe buýt, chơi mạng. Vùng chưa mở bị chặn ở lối vào, ẩn khỏi bản đồ; Sổ tay báo mai mở gì; Cài đặt có nút Mở hết tính năng; bản lưu cũ mở hết.
- Gom các menu trùng nhau, giảm tệp nhỏ lẻ, đo thời gian tải trên iPhone SE. ĐÃ GOM MENU (js/dandg.js): bỏ Túi đồ (đã có nút túi ở thanh công cụ) và Bạn bè (đã có trong Chơi mạng) khỏi menu Thêm; Chơi mạng ra hàng nút chính; nút Thêm tự ẩn khi không còn gì. Còn: Chợ làng (cũ) và Chợ chung (Làng Biển) trùng nhau, chờ chủ game chọn; giảm tệp, đo thời gian tải. CẢNG PHÚ AN (js/denben.js): khu bản đồ riêng 70x46 nối mép đông Phố (đường y21-23), ba cầu tàu, chợ cá, thương hội, quán ăn, tàu Ra khơi mở bảng Bến thuyền; thẻ Cảng trong Bản đồ; thẻ Miền Hoang có nút dẫn đường tới Bến thuyền Biển Lặng, Quán Hải Sản, Hang Đá. Cảng có 14 người qua lại (phu vác thùng, ngư dân, thuyền trưởng...) và 4 người ngồi câu ở cầu tàu, bấm để nói chuyện; đêm vắng bớt. CHỢ CÁ (cửa nhà Chợ cá ở Cảng): bán cá biển +25%, cá đồng +10% so với tạp hóa; mỗi ngày 3 loại đang cần +50%; mua mồi câu x10 40đ và hải sản giá gấp đôi gốc (cao hơn giá thu x1.875, không mua đi bán lại được). Chợ cá có bên trong (map choca_in 16x9): đi thẳng vào cửa là vào, bước ra mép dưới là ra; hai quầy cá ướp đá, Cô Sáu và Chú Bảy đứng bán, bấm quầy hoặc người bán để mua bán. QUÁN ĂN BẾN có bên trong (quan_in 14x9): bếp, quầy, bà chủ, 3 khách ngồi bàn; 8 món hải sản và nước; Ăn tại quán x1.1 giá gốc (hồi sức ngay), Mua mang về x1.3. THƯƠNG HỘI CẢNG có bên trong (th_in 14x9): thư ký Anh Tư, bảng đơn; 3 hợp đồng chở hàng ra đảo mỗi ngày (nông sản, hàng chế biến, đồ hái, cá giá 15-300), trả x1.5 giá bán, uy tín +1 mỗi đơn, cứ 5 uy tín thêm 5% (tối đa 30%). Lưu ở S.thc. 7 NHÀ PHỐ Ở CẢNG vào được (nh_0..nh_6, 9x7): Nhà ông lão (tặng 10 mồi câu lần đầu, kể chuyện), Tiệm đồ câu (mồi x10 40đ, x30 110đ, nước lọc), Nhà trọ Hải Âu (60đ nghỉ 2 tiếng hồi đầy sức, tới 20h), Nhà thuyền trưởng, Xưởng vá lưới, Nhà ngư dân, Nhà cô bán cá (người ở nói chuyện). Sửa lỗi cửa Chợ cá/Quán/Thương hội bắt cả cột x. NHIỀU DÁNG NGƯỜI (js/dangnguoi.js): thêm mũ lưỡi trai, kính, ria, hói, đuôi ngựa, tạp dề, áo sọc, váy, khăn rằn, túi đeo chéo, khăn vắt vai; phối theo nghề (dnStyle) cho người đi Phố, Cảng, người trong nhà; thêm 4 trẻ con ở Cảng. Làng: 12 dân làng đi lại (nông dân, bán chè, xe ôm, bán xôi, thầy giáo, bưu tá, hái rau, câu cá, thợ hồ, thợ may, 2 trẻ con), bấm để nói chuyện, tối về nhà; nhân vật chính thêm chi tiết (Bà Tư tạp dề, Chú Ba tạp dề da + khăn, Út Mây túi vẽ, Cụ Đồ kính). GỘP HAI CHỢ (Vườn Quê, js/chogop.js): một bảng Chợ, hai mục: Trong làng (đồ trong túi, trả bằng đồng, vq_market) và Liên game (kho chung với Deep Diver, trả bằng Xu, lb_mk_*). Nút Mạng, sàn Chợ Lớn, nhà trong xóm và tab Chợ ở Bến thuyền đều mở bảng này. Không đổi máy chủ. Đã thử thật bằng hai tài khoản (Thử Nghiệm, Thử Nghiệm 2): Trong làng mua bán bằng đồng và Liên game mua bán bằng Xu đều đúng. HÀNG RÀO VIỀN (js/hangrao.js): Nông trại, Làng, Xóm, Phố, Cảng thay hàng cây viền bằng hàng rào gỗ cho thoáng tầm nhìn, vẫn chắn đường; Núi và Miền Hoang giữ cây. Phố và Cảng dùng tường thành đá (có răng cưa) thay hàng rào gỗ; Nông trại, Làng, Xóm giữ rào gỗ. RA KHƠI NGAY TRONG VƯỜN QUÊ (js/rakhoi.js): bản Vườn Quê trên web có kèm Deep Diver ở thư mục dd/ (đóng gói từ repo deep-diver khi cập nhật, phần game, không gồm ảnh tham khảo). Bấm Ra khơi ở Bến thuyền thì Deep Diver mở phủ toàn màn hình ngay trong trang, Vườn Quê tạm dừng; Lên thuyền về làng đóng lớp phủ, về đúng chỗ cũ. Deep Diver dùng chung phiên đăng nhập của Vườn Quê (cùng một client Supabase, không sinh phiên thứ hai). Deep Diver mở riêng vẫn như cũ.

- Tuyến thuyền hai chiều: Deep Diver đã công khai (30/12/2026), nút Ra khơi ở Bến thuyền Vườn Quê đã bật (LB_DD_OPEN=1).

## 5. Kinh tế: vòi và cống

| Vòi (sinh tiền) | Giới hạn | Cống (rút tiền) |
|---|---|---|
| Bán nông sản, cá, kho báu cho NPC | giá cố định, cá hiếm có hạn theo ngày | Phí chợ 5% (B3) |
| Nhiệm vụ ngày, tuần | số lượng cố định | Rút Xu chỉ được 90% |
| Quán hải sản (B1) | khách có hạn mỗi ngày | Sửa và nâng thiết bị |
| Gửi vàng vào ví | 200 Xu mỗi ngày | Góp công trình làng (B4) |
| | | Món ăn tiêu hao, đồ trang trí lễ hội |

Kiểm tra bằng bot chạy dài cả hai game (đã có bot60 ở Deep Diver) trước mỗi lần chỉnh giá.

## 6. Không làm lúc này
- **Nạp tiền thật, quảng cáo**: chưa cần, lại kéo theo quy định thanh toán và làm mất cảm giác nhẹ nhõm.
- **Game thứ ba**: làm sâu hai game đang có trước.
- **Hẹn giờ phạt, cây chết khi vắng mặt, mất chuỗi đăng nhập**: trái nguyên tắc "không ép".
- **Đấu xếp hạng ăn tiền**: dễ gây mâu thuẫn, gian lận.

## 7. Rủi ro
| Rủi ro | Cách giảm |
|---|---|
| Sửa bản lưu để in tiền | Trần mỗi ngày ở máy chủ (đã có), đo tiền sinh ra (B0), dần chuyển đồ giá trị lên máy chủ giữ |
| Chạy SQL nhầm | Phiên bản máy chủ và tệp tự kiểm tra (B0) |
| Vườn Quê nặng, nóng máy | Mở dần tính năng, đo hiệu năng mỗi bản |
| Ít người chơi, chợ vắng | Chợ có NPC mua dự phòng; công trình làng vẫn tiến dù ít người |
| Deep Diver chưa công khai | Công khai trước B1, vì quán hải sản cần người chơi qua lại hai game |

## Nguồn tham khảo
- [The Second Game Strategy: Designing F2P Economies That Don't Burn Players Out](https://adriancrook.com/?p=8248)
- [The calm and charm of cosy games in a chaotic world](https://uxdesign.cc/the-calm-and-charm-of-cosy-games-in-a-chaotic-world-7f29dbd8f4d9)
- [2026 was an abysmal year for cozy gaming (Kotaku)](https://kotaku.com/2026-was-an-abysmal-year-for-cozy-gaming-2001012324)
- [Cozy Games Are Starting To Repeat Live Service's Mistake](https://recognizingpatterns.substack.com/p/cozy-games-are-starting-to-repeat)
- [Games like Dave the Diver: vòng ngày và đêm](https://gamegeeker.com/games-like/games-like-dave-the-diver?market=US)
- [Dive or Die: Children of Rain review](https://bloody-disgusting.com/video-games/3960186/dive-or-die-children-of-rain-review-the-punishing-difficulty-overshadows-the-addictive-qualities/)
- [The F-Words Of MMOs: Faucets (Game Developer)](https://gamedeveloper.com/design/the-f-words-of-mmos-faucets)
- [Gold sink (Wikipedia)](https://en.wikipedia.org/wiki/Gold_sink)
- [How virtual economies handle inflation in modern sandbox MMOs](https://www.tentonhammer.com/articles/how-virtual-economies-handle-inflation-in-modern-sandbox-mmos)
- [How Seasonal Events Boost Player Retention](https://adriancrook.com/?p=7998)
- [How to drive up your revenues with seasonal events (GameRefinery)](https://gamerefinery.com/drive-up-your-revenues-with-seasonal-events)

**Sửa lỗi trên bờ (Deep Diver):** bàn chân luôn chạm đất (kê theo điểm ảnh thấp nhất), bước đi gọn hơn; trên bờ bắn lao/vung lưới ở tư thế đứng, chĩa ngang ra trước; bấm xuống ở đầu cầu tàu (chỗ dưới là cát) thì tự dời ra chỗ nước gần nhất, lỡ kẹt trong đá/cát thì được đẩy ra; phím I/B bấm lần nữa đóng túi, Esc đóng mọi bảng.

**Đũa phép đánh được (Vườn Quê):** cầm Đũa phép bấm đánh là bắn phép tấn công bậc 1 của hệ mình (trước đây phải cầm đúng ô phép mới bắn); viên phép to hơn, có quầng sáng nhấp nháy, vệt đuôi và tia lửa; lúc phóng chớp vòng sáng ở đầu đũa; trúng đích hay chạm tường thì nổ vòng sáng. Chưa theo nghề hoặc chưa qua thí luyện thì báo rõ lý do.

**Đũa phép tự ghim quái (Vườn Quê):** cầm Đũa phép bấm nút là quả phép tự bay tới con quái/thú gần nhất trong khoảng 9 ô (mọi hướng, có vòng ngắm đỏ), giữ nút thì bắn liên tục; không cần kéo ngắm.

**Kéo nút Bắn để ngắm súng lao (Deep Diver, điện thoại):** cầm súng lao, giữ nút Bắn rồi kéo về hướng muốn bắn: hiện vệt chấm vàng chỉ hướng, thợ lặn quay mặt theo, hình súng trong nút dịch theo tay; thả tay là bắn theo hướng đó (mọi góc). Chạm nhanh không kéo vẫn bắn thẳng như cũ. Đứng cạnh rương/con trai/cửa thì nút vẫn giữ để mở như trước.

**Vẽ lại đũa phép và hiệu ứng phép (Vườn Quê):** đũa phép mới: cán gỗ có khấc vàng, viên pha lê nhiều mặt đổi màu theo hệ, có quầng sáng và lấp lánh, chấm sáng dọc cán theo bậc nâng cấp; cầm đũa có đốm sáng lượn quanh tay. Thẻ phép: khung màu theo bậc (đồng, bạc, vàng, tím), biểu tượng riêng từng hệ (ngọn lửa, giọt nước, lá, kiếm chéo, núi đá, xoáy gió). Viên phép bay có hình riêng: Hỏa quả cầu lửa tóe tàn, Thủy mũi nước, Mộc lá xoay, Kim phi đao, Thổ hòn đá lăn, Phong lưỡi gió hình trăng. Nổ khi trúng theo hệ. Chiêu bậc 2 và 4: Hỏa vòng cột lửa (Phượng hỏa có đôi cánh lửa), Thủy sóng vỗ ba vòng / mưa lành rơi khắp màn hình, Mộc gai lá mọc vòng quanh / cây đại thụ hiện lên, Kim kiếm trận xoay / vạn kiếm rơi, Thổ đất nứt, đá bắn, gai đá trồi lên, rung màn hình, Phong lốc xoáy, bão. Chiêu bậc 1 (tiện ích) cũng có hiệu ứng riêng (js/phepve.js).

**Túi phụ và đổi nhiệm vụ (Deep Diver):** Xưởng thiết bị có thêm thẻ Túi phụ, mua 4 bậc: +8, +16, +28, +40 chỗ chứa (1.500 / 6.000 / 18.000 / 45.000 vàng), cộng thêm ngoài cấp Lưới và túi. Bảng nhiệm vụ trong nhà: 3 nhiệm vụ hằng ngày tự làm mới lúc 0 giờ (hiện giờ còn lại), có nút Đổi nhiệm vụ để lấy bộ khác: lần đầu mỗi ngày miễn phí, sau đó tốn 150 vàng × số vùng đã mở × số lần đã đổi; nhiệm vụ đã xong giữ nguyên (js/tuimo.js).

**Quầy bán hàng lời hơn thùng (Vườn Quê):** giá gợi ý ở quầy = giá thùng × 1,6 × độ hiếm × nhu cầu hôm nay, không bao giờ dưới 1,3 lần giá thùng; khách luôn sẵn lòng trả ít nhất 1,3 lần giá thùng; khách trả giá lần đầu chỉ bớt 3–10% (trước là 16–28%), không bao giờ dưới 1,3 lần giá thùng. Khách đông hơn (7 + 4 người mỗi quầy, tối đa 18/ngày), ghé quầy ngay, mỗi người mua nhiều món hơn. Thử 1 quầy có người bán thuê: một ngày bán 40 món, thu 5.785đ (bỏ thùng khoảng 3.000đ).

**Quầy bán mọi thứ, khách theo nghề (Vườn Quê):** quầy bày được mọi món có giá (khoáng sản, thỏi, đá, gỗ, dược liệu, hạt giống, đồ trang trí...). Nhóm mới: Khoáng sản, Dược liệu, Trái cây, Hạt giống. Ba khách mới: Anh Hùng Lò Rèn (mua khoáng sản, đồ quý, mua nhiều), Cô Lan Thuốc Bắc (dược liệu như linh chi, sâm, đồ rừng), Chị Mai Tiệm Bánh (trái cây, trứng sữa). Khoáng sản và dược liệu chỉ thợ rèn và thầy thuốc mua; trái cây ai cũng mua nhưng tiệm bánh thích hơn.

**Người đi mượt (Vườn Quê):** hình người vẽ theo điểm ảnh màn hình thay vì làm tròn theo điểm ảnh thế giới (trước nhảy 4 điểm ảnh mỗi bước trên điện thoại, lệch với bóng và nền), và đi qua từng ô không còn khựng (dùng hết quãng đường trong khung hình). Áp dụng cho dân làng, khách quầy, người ở phố, người đưa hàng.

**Chơi chung mọi khu, vào là chung (Vườn Quê):** đã đăng nhập thì vào game tự vào thế giới chung, không còn nút Vào/Rời Thế giới chung (chỉ còn Đăng xuất). Gặp người chơi khác ở mọi khu chung: làng, phố, xóm, núi, cảng, chợ cá, quán, thương hội, nhà hàng xóm, lầu, Miền Hoang. Chỗ riêng từng người không thấy nhau: vườn, nhà mình (trong, trên lầu), phòng trong vườn, hầm mỏ (sinh ngẫu nhiên). Chưa đăng nhập thì chơi một mình.

**Ra khơi chỉ ở Cảng (Vườn Quê):** phải tự đi tới tàu ở Cảng Phú An, bấm nút hành động là ra khơi luôn (không qua bảng). Bến thuyền Miền Hoang không còn nút Ra khơi, chỉ chỉ đường ra Cảng.

**Sửa nhịp bước đám đông (Vườn Quê):** dân làng đi dạo, người ở phố, cảng, kẻ xấu trước đây tăng nhịp bước 8 lần nhanh hơn (hình bước đổi gần như mỗi khung hình, nhún lên xuống liên tục nên trông giật); giờ khoảng 8 hình/giây, khớp tốc độ đi.

**Xẻng bứng cây (Vườn Quê):** cầm Xẻng chạm vào cây trồng (vườn, nhà kính, Miền Hoang) để bứng cả bầu đất lên tay (2 sức), giữ nguyên ngày tuổi, độ chín, phân bón; bầu cây hiện trên đầu nhân vật. Chạm Xẻng vào ô đất đã cuốc còn trống để trồng lại (1 sức). Mỗi lần cầm một cây; đi ngủ mà chưa trồng thì cây héo. Cây ở ruộng thuê (Xóm) không bứng được (js/xengcay.js).

**Người dân đồng bộ giữa các người chơi (Vườn Quê):** đám đông ở Làng, Phố, Cảng không đi ngẫu nhiên riêng từng máy nữa: lộ trình tính từ đồng hồ thật và hạt giống cố định (chu kỳ 240 giây mỗi người, đầu/cuối chu kỳ về điểm neo, lệch pha theo từng người để không tính cùng lúc). Hai máy ở cùng khu thấy cùng một người dân ở cùng chỗ, không tốn dữ liệu mạng. Bị bắt chuyện thì đứng lại, sau đó đi nhanh bắt kịp lộ trình. Số người ra đường theo giờ trong game (giờ chung khi chơi chung). Khách tới sạp vẫn riêng từng người vì sạp là của riêng từng người (js/npcsync.js).

**Sửa Rìu gỡ lều trại, cột mốc (Vườn Quê):** trước đây bấm hành động vào lều luôn hỏi ngủ, vào cột mốc luôn mở bảng dịch chuyển, kể cả khi đang cầm Rìu, nên không gỡ được. Giờ cầm Rìu thì gỡ lều/cột mốc về túi (nút cảm ứng hiện hình Rìu); cầm thứ khác thì vẫn ngủ/dịch chuyển như cũ.

**Lãi ngân hàng theo số dư thấp nhất (Vườn Quê):** trước đây lãi tính trên số dư lúc đi ngủ, nên rút ra rồi gửi lại trong ngày vẫn được lãi tối đa. Giờ lãi 1%/đêm (tối đa 500đ) tính trên số dư thấp nhất kể từ lần trả lãi trước (S.bank.lo): rút ra thì đêm đó chỉ được lãi theo phần còn lại; tiền gửi thêm trong ngày tính lãi từ đêm sau. Bảng ngân hàng ghi rõ cách tính. Bản lưu cũ lấy số dư hiện tại làm mốc.

**Bỏ trần lãi ngân hàng (Vườn Quê):** theo yêu cầu, lãi 1%/đêm không còn giới hạn 500đ (vẫn tính trên số dư thấp nhất trong ngày để không lách bằng cách gửi ngay trước khi ngủ). Lưu ý cân bằng: lãi kép 1%/đêm làm tiền gửi gấp đôi sau khoảng 70 ngày.

**Trồng trái mùa (Vườn Quê):** bỏ cấm gieo hạt trái mùa ngoài vườn và Miền Hoang; sang mùa cây không còn héo. Cây trái mùa (ngoài nhà kính) cứ 2 đêm tưới mới lớn 1 ngày tuổi (lâu gấp đôi) và dễ bị sâu (30% mỗi đêm so với 6%, giới hạn sâu tăng theo số cây trái mùa); sâu bám thì cây không lớn, phải bắt. Tạp hóa luôn bán hạt trái mùa (giá 1,5 lần), không cần nhà kính. Nhà kính vẫn trồng trái mùa bình thường.

**Mua đất để xây (Vườn Quê):** sửa lỗi đất mua thêm chỉ trồng được mà không xây được (kiểm tra chỗ xây chặn cứng ở hàng 27); giờ xây công trình được trên mọi lô đã mua, chừa lối đi 2 ô ra cổng Miền Hoang. Biển "Bán đất" có 5 đợt thay vì 2: 5.000đ, 15.000đ, 35.000đ, 70.000đ, 120.000đ, mỗi đợt thêm 36×8 ô về phía nam; cổng Miền Hoang tự dời xuống mép nam mới.

**Ngân hàng: ô tự nhập số tiền (Vườn Quê):** bảng Ngân hàng Phú An có ô nhập số tiền với nút Gửi / Rút (kiểm không vượt tiền mặt hoặc tiền gửi, báo lỗi nếu trống), giữ nút nhanh Gửi 1.000, Gửi hết, Rút 1.000, Rút hết. Ô nhập cỡ chữ 16px để iPhone không tự phóng to.
