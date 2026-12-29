# Lộ trình "Làng Biển": nối Vườn Quê và Deep Diver (phương án A)

Hai game vẫn chạy riêng, nối với nhau bằng: **chung tài khoản, chung ví, chung kho, chung chợ** trên Supabase.
Hai artifact ở hai địa chỉ khác nhau nên không dùng chung bộ nhớ trình duyệt: mọi thứ đi qua máy chủ.

## Hiện có
- Chung tài khoản đăng nhập (cùng dự án Supabase).
- Vườn Quê: nhiều nghề (vườn, câu cá, Biển Lặng có cầu tàu, nấu ăn, mỏ, săn, chặt cây...), chợ người chơi `vq_market`.
  Điểm yếu: tiền nằm trên máy người chơi, người mua tự trừ tiền, người bán tự cộng tiền.
- Deep Diver: lặn, 20 sinh vật, bảng xếp hạng, lưu đám mây, nhiệm vụ nhóm.

## GĐ A0: Đồ họa chung
Hai game đã cùng là pixel art ô 16px, nhưng góc nhìn khác (Vườn Quê nhìn từ trên xuống, Deep Diver nhìn ngang dưới nước).
Góc nhìn giữ nguyên theo lối chơi; thống nhất mọi thứ còn lại:
- **Một bảng màu chung** (gộp palette Deep Diver và màu Vườn Quê), cùng quy tắc viền tối và đổ bóng.
- **Một bộ giao diện chung**: khung bảng, nút, tab, thanh máu/oxy, ô đồ, thông báo, cùng một kiểu chữ.
- **Một bộ icon chung** (tiền, đồ, nghề) vẽ cùng nét.
- **Cùng một nhân vật**: thợ lặn mang khuôn mặt, tóc, màu áo người chơi chọn ở Vườn Quê.
- **Cùng một màn tiêu đề và logo "Làng Biển"**, cảnh chuyển "lên thuyền / cập bến" giữa hai game.
- Tài liệu: docs/art cập nhật thành style guide chung cho cả hai game.

## GĐ A1: Ra khơi và về làng (XONG)
- Cầu tàu Biển Lặng (Vườn Quê) có **Thuyền ra khơi**: mở Deep Diver. Deep Diver có nút **Về làng**.
- Một hồ sơ chung `lb_profile`: tên, nghề chính, cấp từng nghề (vườn, câu, lặn...), hiện ở cả hai game.
- Cần quyết: chia sẻ artifact Deep Diver công khai như Vườn Quê (để người chơi Vườn Quê vào được).

## GĐ A2: Ví chung và kho chung (máy chủ giữ) (XONG)
- `lb_wallet` (đồng **Xu Làng**) và `lb_chest` (đồ gửi giữa hai game). Chỉ đổi qua hàm SQL, không ghi thẳng bảng.
- Gửi vàng của từng game vào ví theo tỉ giá, có **trần mỗi ngày** (giới hạn thiệt hại nếu ai sửa bản lưu).
- Đồ đi qua lại:
  - Cá, ngọc trai, kho báu Deep Diver → Vườn Quê: nấu món hải sản, làm trang sức, bán chợ.
  - Đồ ăn Vườn Quê → Deep Diver: món hồi oxy, trà gừng chống lạnh khi lặn sâu, đèn dầu.
- Đo vàng/phút của cả hai game trước khi chốt tỉ giá (Deep Diver hiện 450–1.100/phút).

## GĐ A3: Chợ chung an toàn và trao đổi
- Bày hàng: đồ chuyển vào kho máy chủ (ký gửi). Mua: máy chủ trừ Xu người mua, cộng Xu người bán, chuyển đồ, trong một giao dịch.
- Phí chợ 5% (rút bớt tiền khỏi nền kinh tế), tối đa 8 món đang bày, giá trần/sàn theo từng món.
- Trao đổi trực tiếp: gửi đề nghị đổi đồ, hai bên cùng xác nhận, máy chủ hoán đổi.
- Lịch sử giao dịch, chặn người gian (dùng lại danh sách chặn của Vườn Quê).

## GĐ A4: Nghề liên kết
- **Thợ đóng thuyền**: gỗ, thép Vườn Quê → thuyền nhanh hơn, mở điểm lặn mới ở Deep Diver.
- **Đầu bếp hải sản**: công thức từ cá Deep Diver.
- **Thợ kim hoàn**: ngọc trai, vàng cổ → trang sức, món hàng giá trị nhất ở chợ.
- Bảng xếp hạng nghề chung; nhiệm vụ làng hằng tuần cần nhiều nghề cùng góp.

## GĐ A5: Cân bằng và thử
- Bot chạy dài cả hai game, đo dòng tiền vào/ra, chỉnh tỉ giá và phí.
- Thử chợ với nhiều tài khoản thử cùng lúc (mua tranh một món).
- Thử tay trên iPhone, kiểm tra không cuộn bảng.

## Nguyên tắc
- Mỗi GĐ có một tệp SQL riêng, chỉ tạo bảng mới tiền tố `lb_`; người dùng tự chạy.
- Không sửa bảng `vq_`/`dd_` đang chạy; bản lưu cũ giữ nguyên.
- Chỉ dùng khóa công khai.


29/12/2026: A2 và B0 đã chạy trên máy chủ thật, lb_version() = 3. Thử vòng đầy đủ bằng tài khoản thử: gửi/rút Xu, gửi ngọc trai sang Vườn Quê, gửi trà gừng sang Deep Diver và ăn, đều đạt.
