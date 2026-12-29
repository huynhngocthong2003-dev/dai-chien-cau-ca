# Làng Biển: hướng dẫn đồ họa chung cho Vườn Quê và Deep Diver

Hai game dùng **một bộ giao diện**, theo kiểu Deep Diver. Góc nhìn giữ riêng theo lối chơi:
Vườn Quê nhìn từ trên xuống, Deep Diver nhìn ngang dưới nước. Cả hai là pixel art ô 16px.

## 1. Màu giao diện (dùng đúng các mã này)
| Vai trò | Mã |
|---|---|
| Nền bảng (đậm, vừa, sáng) | `#0e2238` `#163454` `#1e4670` |
| Viền đồng thau (tối đến sáng) | `#4a2e10` `#6a4618` `#a8762a` `#d8a850` `#f4d488` |
| Chữ chính / chữ phụ | `#f4f0e0` / `#a8c4dc` |
| Tiêu đề, tiền | `#f4d488` / `#ffd860` |
| Tốt / xấu | `#4ac070` `#7ae08a` / `#ff5a4a` `#ff8a7a` |
| Nước, oxy | `#5ad8ff` `#2ad0f0` |
Chữ trên nút vàng: `#2c1a14`. Không dùng nền kem hay nâu gỗ cho giao diện nữa.

## 2. Bộ giao diện
- **Khung bảng**: nền kính xanh than, viền đồng 3 lớp, đinh tán ở 4 góc. Deep Diver vẽ bằng ảnh 9 mảnh (`--frm`); Vườn Quê dựng lại bằng CSS (`.wood` trong `css/langbien.css`).
- **Nút chính**: vàng đồng `#d8a850`, gờ sáng trên `#f4d488`, gờ tối dưới `#a8762a`, viền `#6a4618`. **Nút phụ**: xanh `#1e4670`, gờ `#34a8dc`.
- **Tab**: tấm đồng có 2 đinh tán; tab đang chọn màu `#f4d488`, chữ tối.
- **Ô đồ**: `#163454`, viền `#0e2238`; ô đang chọn viền `#ffd860` kèm quầng `#d8a850`.
- **Thông báo**: nền `#0e2238`, viền `#a8762a`; thông báo vui viền `#f4d488`, chữ `#ffd860`.
- **Ô nhập**: nền `#0e2238`, viền `#6a4618`, chữ kem.
- **Nút cảm ứng**: tròn, đồng thau; cần điều khiển viền đứt nét đồng.

## 3. Chữ
Một kiểu chữ: `system-ui, -apple-system, "Segoe UI", Roboto, sans-serif`. Đậm 800 cho tiêu đề và nút, 600 cho nội dung.
Không dùng phông pixel (khó đọc trên điện thoại).

## 4. Biển hiệu và logo
- **Biển hiệu "Làng Biển"** (`.lbb`): tấm đồng có 2 đinh tán, đặt trên tên game ở cả hai màn tiêu đề và trong cảnh chuyển.
- **Logo game**: chữ vàng `#f4d488`, bóng đồng nhiều lớp. Dòng phụ: Deep Diver màu xanh biển `#5fd0f0`, Vườn Quê màu xanh lá `#d0f08a`.

## 5. Nhân vật chung
4 ngoại hình giống nhau ở hai game (`LOOKS`): da, tóc, màu áo, tóc dài.
- Vườn Quê: vẽ người đầy đủ.
- Deep Diver: mặt sau kính lặn mang màu da, tóc thò ra sau gáy (tóc dài có đuôi tóc), viền đồ lặn mang màu áo khi lặn một mình.
  Khi chơi nhiều người, viền theo màu người chơi (cam, ngọc, hồng, vàng) để nhận ra nhau.
- Từ GĐ A1: ngoại hình lưu trong hồ sơ tài khoản chung, hai game tự đồng bộ.

## 6. Cảnh chuyển
`boatScene('go'|'home', xong)` (`js/thuyen.js`): thuyền gỗ viền đồng chạy trên sóng 2,5 giây, người chơi đứng trên thuyền theo ngoại hình,
trời sáng khi ra khơi, chiều tà khi về làng, chạm để bỏ qua.

## 7. Công cụ
- `vuon-que/tools/langbien_theme.py`: đổi mã màu giao diện cũ sang bộ màu chung; chỉ đụng khai báo CSS, không đụng màu vẽ hình. Chạy lại nhiều lần không sao.
- Mọi giao diện mới: lấy màu ở mục 1, không tự đặt màu mới.
