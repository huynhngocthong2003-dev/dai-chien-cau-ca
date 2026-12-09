# Cổng Hừng Đông

ARPG 2D chạy trên trình duyệt (HTML5 canvas), chơi đơn. Giai đoạn 2: Thành Thiên Môn, Rừng Tro Tàn, Hồ Dung Nham và boss Kỳ Nhông Dung Nham. Giai đoạn 3: Trấn Tuyết Ẩn, Băng Nguyên Gió Hú, Đỉnh Băng Vĩnh Cửu và boss Bạch Mao Vương. Giai đoạn 4: Đài Tinh Lạc, Thảo Nguyên Sao Rơi, Vực Thiên Thạch và boss Hộ Vệ Tinh Hà. Giai đoạn 5: Thánh Đường Bình Minh, Đồi Nhập Nhoạng, Ngai Đêm và boss Vua Bóng Đêm. Giai đoạn 6: Hải Thành San Hô, Rạn San Hô Phát Sáng, Vực Xoáy và boss Thủy Quái Vạn Xúc. Giai đoạn 7: Bản Rễ Thiêng, Rừng Nấm Phát Quang, Lõi Cội Nguồn và boss Cội Vương Mục Rữa. Giai đoạn 8: Thành Mây Thiên Khải, Đảo Mây Lơ Lửng, Đỉnh Thiên Khung và boss Thiên Sứ Sa Ngã. Giai đoạn 9: Ốc Đảo Kim Giờ, Sa Mạc Thời Gian, Tháp Đồng Hồ Ngưng và boss Đồng Hồ Vương Ngưng Đọng. Giai đoạn 10 (kết thúc cốt truyện): Trạm Cuối Hư Không, Bờ Vực Hư Không, Tâm Cổng và boss cuối Kẻ Nuốt Bình Minh.

Trên cảm ứng: giữ nút kỹ năng rồi kéo để chọn hướng, thả để tung chiêu; kéo vào ô ✕ Hủy để hủy.

Mở `index.html` bằng trình duyệt để chơi. Trên điện thoại có cần điều khiển và nút kỹ năng cảm ứng (thêm `?touch` vào URL để ép giao diện cảm ứng trên máy tính).

- `js/data.js` – nghề, kỹ năng, trang bị, nhiệm vụ
- `js/art.js` – vẽ nhân vật, trang bị, biểu tượng
- `js/world.js` – bản đồ, cảnh vật
- `js/game.js` – chiến đấu, lưu game
- `js/render.js` – dựng hình mỗi khung
- `js/ui.js` – giao diện, túi đồ, hội thoại
- `js/story.js` – cốt truyện, hướng dẫn, giọng đọc
- `js/region.js` – vùng mới giai đoạn 2, dịch chuyển giữa các vùng
- `js/region3.js` – vùng băng tuyết giai đoạn 3
- `js/region4.js` – vùng sao rơi giai đoạn 4
- `js/region5.js` – vùng bình minh và bóng đêm giai đoạn 5
- `js/region6.js` – vùng biển san hô giai đoạn 6
- `js/region7.js` – vùng hang rễ và rừng nấm giai đoạn 7
- `js/region8.js` – vùng thiên giới trên mây giai đoạn 8
- `js/region9.js` – sa mạc thời gian giai đoạn 9
- `js/region10.js` – hư không và Tâm Cổng, trận cuối giai đoạn 10
- `js/hidden.js` – bí ẩn: 10 Ấn Ký Hừng Đông, chuỗi sự kiện ẩn Lữ Khách Không Tên, Linh Vũ (linh hồn vũ khí), Ẩn Đạo Bình Minh/Hoàng Hôn, Bóng Của Chính Ngươi
- `js/jobs.js` – chức nghiệp ẩn: chỉ nghề gốc phù hợp mới chuyển chức được (4 nghề ẩn trọn vẹn + 12 chức nghiệp ẩn theo nghề gốc, mỗi chức có kỹ năng riêng)
- `js/mounts.js` – thú cưỡi hoang dã: 10 loài (mỗi vùng một loài) thỉnh thoảng xuất hiện ngoài bãi săn; thuần phục bằng cách dừng vạch sáng đúng vùng 3 lần, phím R để cưỡi
- `js/windsage.js` – nghề ẩn trọn vẹn của Cung thủ: Phong Linh Xạ Thủ (cấp 12 + đã thuần phục 1 thú cưỡi)
- `js/codex.js` – Sổ Tay (52 loài quái theo vùng + 20 trang truyền thuyết), 25 thành tựu, ngoại hình trang trí (9 sắc phục, 8 hào quang)
- `js/hiddenboss.js` – Ẩn Vương: 5 trùm ẩn xuất hiện ngẫu nhiên, rất hiếm (từ cấp 15), tuyệt kỹ sát thương theo % máu tối đa, cuồng bạo dưới 50% máu
- `js/postgame.js` – Hậu phá đảo: Tháp Vô Tận (tầng vô hạn, Hộ Vệ mỗi 5 tầng), Hầm Ngục Hằng Ngày (biến thể theo ngày, chuỗi 7 ngày), Chu Kỳ I–VII (độ khó thế giới)
- `js/uifix.js` – Bố cục: sảnh chính 2 cột khi màn hình ngang, chữ cố định trong các bảng, thanh trượt riêng và nút ✕ đóng nhanh
- `js/perf.js` – Hiệu năng: trần 60 FPS (30 khi tiết kiệm pin), 3 mức chất lượng + tự hạ khi giật, ngừng vẽ lại khi mở bảng
- `js/backup.js` – Sao lưu: xuất/nhập mã nhân vật (nén gzip, có kiểm tra lỗi), tải/mở file .hdsave, nhắc sao lưu sau 3 ngày
- `js/lobby.js` – Sảnh kiểu MOBA: đội hình 3 nhân vật trên bệ, chọn nhân vật, nút Vào Trận, một khung cố định
- `js/cloud.js` – Tài khoản + lưu nhân vật lên mây (Supabase, bảng `hd_saves`, dùng chung tài khoản với game câu cá / Đấu Trường). Phát hiện xung đột giữa hai máy bằng số phiên bản. Cấu hình ở `js/online-config.js` (chỉ khóa anon công khai); máy chủ cần chạy `supabase/hd-setup.sql` rồi `supabase/hd-setup-2.sql` (lịch sử 12 bản/ô, mã khôi phục quên mật khẩu) một lần. Có đổi mật khẩu, tạo mã khôi phục mới, xóa dữ liệu trên mây. Bảng xếp hạng (Tháp / Chu Kỳ / Cấp) cần thêm `supabase/hd-setup-3.sql`.
- `js/online.js` – Chơi chung (Supabase Realtime, không cần SQL): thấy người chơi cùng vùng, tổ đội tối đa 4 (nút 👥 / phím P), chat nhanh soạn sẵn, máu trùm dùng chung trong tổ (+60% máu trùm mỗi đồng đội cùng vùng, +10% kinh nghiệm). Chỉ gửi vị trí khi có người khác cùng vùng để tiết kiệm hạn mức tin nhắn.
- `js/vendor-supabase.js` – thư viện supabase-js 2.119.0 (bản UMD), chỉ nạp khi có cấu hình máy chủ.
- `js/music.js` – nhạc nền tự tạo theo từng vùng, ngày/đêm và trận trùm
- `js/settings.js` – bảng cài đặt (âm lượng nhạc/hiệu ứng/giọng đọc, đọc lời NPC, chọn giọng máy, giảm hiệu ứng, đổi phím) và 3 ô lưu
- `assets/app_bg.jpg`, `manifest.webmanifest` – hình nền trang và biểu tượng khi cài lên màn hình chính
- `assets/` – ảnh nền, hiệu ứng
