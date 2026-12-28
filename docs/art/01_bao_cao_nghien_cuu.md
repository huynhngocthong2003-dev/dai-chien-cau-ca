# Deep Diver – Báo cáo nghiên cứu hình ảnh

Ngày: 28/12/2026. Người thực hiện: Claude (vai Art Director).

## 0. Đã thực sự xem và đọc gì

Báo cáo chỉ dựa trên nguồn đã mở được. Những gì không mở được ghi rõ ở cuối mục.

| Loại nguồn | Đã xem | Ghi chú |
|---|---|---|
| Ảnh chụp màn hình chính thức trên trang Steam | Dave the Diver (8 ảnh), Terraria (4), Stardew Valley (3), Eastward (6), Octopath Traveler (3) | Ảnh thu nhỏ 600×337 lấy từ API cửa hàng Steam. Chỉ xem để phân tích, **không lưu vào repo** vì có bản quyền. |
| Bài viết kỹ thuật | Unity case study Dave the Diver; Game Developer phỏng vấn đạo diễn Dave the Diver; Game Developer phỏng vấn Pixpil (Eastward); Wikipedia HD-2D; trang Unreal về Octopath Traveler; wiki Terraria (Ocean, Layers) | Liên kết ở `assets/references/game_references.md`. |
| Ảnh thật có giấy phép mở | 39 ảnh từ iNaturalist và Wikimedia Commons: 15 loài sinh vật trong game, cá nhám voi, rạn san hô, hải quỳ, rừng tảo, cỏ biển, con trai | Đã lưu vào `assets/references/`; tác giả và giấy phép từng ảnh ghi trong `_sources.json`. Còn thiếu ảnh thiết bị lặn, tàu đắm, hang, ánh sáng riêng vì Wikimedia và Openverse liên tục trả lỗi 429 từ máy chủ này. |

Không mở được:
- Bài devlog "4 things we did to add light and depth" trên itch.io (lỗi 403).
- Bài 80.lv về màn biển pixel trong GameMaker chỉ là bản tin ngắn; bản phân tích gốc nằm trên X/Twitter, chưa đọc được.
- Không tìm thấy bài nói GDC nào của Pixpil về ánh sáng Eastward, nên không khẳng định cách họ làm ánh sáng ngoài những gì bài phỏng vấn viết.
- Không có nguồn chính thức về kích thước sprite hay bảng màu của Stardew Valley; báo cáo không nêu con số nào cho game này.

## 1. Phân tích từng game

### Dave the Diver (ảnh Steam + phỏng vấn + Unity case study)
Thấy trên ảnh:
- **Nước nông** rất sáng: xanh lơ gần trắng ở phía xa, xanh dương bão hòa ở gần.
  - Vật càng xa càng nhạt và ngả về màu nước, như sương mù trong nước.
  - Đây là cách tạo chiều sâu mạnh nhất trong game.
- **Rạn san hô** là các bậc đá vuông xếp tầng. Trên mặt bậc là cụm san hô hồng, đỏ cam, tím và quạt biển xanh.
  - Đá có màu xám xanh lạnh, san hô màu nóng, nên hai lớp tách nhau rõ.
- **Nước sâu và hang** ngả xanh rêu, xanh lục tối, ít bão hòa.
  - Chỉ vài điểm sáng nổi lên: vật nhặt được màu đỏ, hồng; sứa phát sáng.
  - Thợ lặn rất nhỏ so với khung hình, khoảng 1/30 chiều ngang, làm cảnh rộng và đáng sợ hơn.
- **Cá lớn ở vùng sâu** (cá kiếm) có màu sáng hơn nền, nổi như bóng ma. Đàn cá nhỏ là các chấm sáng.
- **Mặt nước và bến**: bầu trời sáng, núi đá vôi có cây, thuyền chi tiết.

Thấy trong bài viết:
- Đội làm game trộn nhân vật pixel 2D với nền và sinh vật 3D để "có cảm giác không gian của 3D".
- Shader Graph cho phép họa sĩ tự chỉnh shader và thấy kết quả ngay.
- Cinemachine lo chuyển cảnh, rung và lấy nét máy quay.
- Đàn cá đẩy nhau bằng vật lý để tạo chiều sâu.

Bài học cho Deep Diver:
- Dùng phối cảnh trong nước: càng xa càng nhạt và ngả màu nước.
- Đá lạnh, sinh vật nóng.
- Vùng sâu tối và tiết chế, để vật thể phát sáng thành điểm dẫn đường.

Không học theo: phong cách nhân vật, thiết kế sinh vật, khối rạn san hô hình bậc vuông đặc trưng của họ.

### Terraria (ảnh Steam + wiki)
Thấy trên ảnh:
- **Hang tối hẳn.** Chỉ có vùng quanh người chơi và quanh nguồn sáng (đuốc, nấm, quặng) được thấy rõ.
- **Tường nền** phía sau tối hơn khối đất đá phía trước, nên người chơi luôn phân biệt được chỗ đi được và chỗ là nền.
- **Mỗi biome có một màu chủ đạo rất mạnh.** Ví dụ hang nấm phát sáng xanh lam, cả vùng gần như một màu.
- Khung bản đồ nhỏ góc phải; thanh vật phẩm phía trên.

Thấy trong wiki: thế giới chia lớp theo độ sâu (mặt đất, lòng đất, hang, ...); hang biển là đường hầm ngập nước.

Bài học:
- Khối đặc và nền phải khác nhau rõ về độ sáng.
- Mỗi vùng biển có một màu chủ đạo dễ nhận ra.
- Bóng tối là một phần lối chơi, không chỉ để trang trí.

### Stardew Valley (ảnh Steam)
Thấy trên ảnh:
- Màu ấm và bão hòa.
- Viền vật thể là màu tối cùng sắc độ, không dùng đen tuyền.
- Đồ vật to, khối rõ, đọc được ngay ở cỡ nhỏ. Lưới ô vuông đều.
- Hộp hội thoại có khung gỗ và chân dung nhân vật lớn.

Bài học:
- Viền màu theo sắc vật thể.
- Đồ vật đọc được ở cỡ nhỏ.
- Giao diện có chất liệu riêng (gỗ, đồng) thay vì khung phẳng.

### Eastward (ảnh Steam + phỏng vấn Game Developer)
Thấy trên ảnh:
- Chi tiết dày, nhiều đồ vật lặt vặt.
- Ban ngày màu dịu, hơi vàng. Ban đêm cả cảnh ngả xanh tím, đèn đường tạo quầng cam ấm rất mạnh.
- Bóng đổ có màu (tím, xanh), không phải đen.

Thấy trong phỏng vấn:
- Họa sĩ vẽ bằng Aseprite.
- Mỗi tài sản được tách thành phần theo cấu trúc (mái, tường).
- Các phần được dựng lại trong không gian 3D, vẽ tay bump map để phản ứng với ánh sáng.
- Có lớp sương và tia nắng xuyên qua lúc bình minh và hoàng hôn.
- Dùng độ cao, cầu thang để tiền cảnh không che người chơi.

Bài học:
- Bóng có màu.
- Một nguồn sáng ấm duy nhất giữa nền lạnh tạo điểm nhấn mạnh.
- Tách vật thể thành nhiều phần để chiếu sáng riêng.
- Tiền cảnh không được che nhân vật.

### Octopath Traveler, phong cách HD-2D (ảnh Steam + Wikipedia + Unreal)
Thấy trên ảnh:
- Tiền cảnh và hậu cảnh bị làm mờ (tilt-shift), chỉ dải giữa nét, giống mô hình thu nhỏ.
- Đèn đuốc có bloom và quầng sáng mềm. Viền tối quanh khung hình.

Thấy trong nguồn: sprite pixel đặt trong môi trường 3D, dùng ánh sáng điểm để nhân vật đổ bóng, kèm bloom, sương thể tích và hạt.

Bài học:
- Ảnh pixel giữ nguyên các ô điểm ảnh sắc nét.
- Lớp ánh sáng thì được phép mềm, mờ và có độ trong suốt mượt.
- Hai lớp này tách nhau. Đây là cốt lõi của "HD Pixel Art".

## 2. Kết luận định hướng

Deep Diver lấy mỗi game một nguyên tắc, không lấy hình dạng hay nhân vật của game nào:

1. Chiều sâu bằng phối cảnh trong nước (Dave the Diver).
2. Bóng tối là lối chơi, mỗi vùng một màu chủ đạo (Terraria).
3. Viền màu, đồ vật đọc rõ, giao diện có chất liệu (Stardew Valley).
4. Bóng có màu, điểm sáng ấm giữa nền lạnh (Eastward).
5. Pixel sắc nét cộng ánh sáng mềm tách lớp (HD-2D).

Bản sắc riêng: **biển miền Trung Việt Nam**.
- Thuyền thúng, chòi canh, lưới, đèn lồng.
- Kho báu: gốm men lam, đồng xu cổ, ngọc trai.
- Thành Phố Cổ dưới đáy biển lấy cảm hứng kiến trúc tháp gạch đỏ ven biển, vẽ thành một nền văn minh hư cấu đã chìm.
