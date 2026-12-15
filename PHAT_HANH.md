# Vườn Quê – hướng dẫn phát hành (bản 1.0)

## 1. Máy chủ Supabase (chỉ làm một lần)

Vào Supabase → SQL Editor → New query → dán từng file rồi bấm **Run**, theo thứ tự:

| File | Dùng cho | Trạng thái |
|---|---|---|
| `sql/vuonque_online.sql` | Thế giới chung: đất, nhà, cờ giữ đất | đã chạy |
| `sql/vuonque_cho.sql` | Chợ làng, bảng xếp hạng | đã chạy |
| `sql/vuonque_luu.sql` | Lưu game lên mạng theo tài khoản | **cần chạy** |

Các file chỉ tạo bảng mới có tiền tố `vq_`, chạy lại nhiều lần cũng không sao.

Game chỉ dùng **khóa công khai** (publishable). Không bao giờ đưa khóa `service_role` vào game.

## 2. Đăng nhập và email

Supabase → Authentication → URL Configuration:

- **Site URL**: địa chỉ trang chọn game (ví dụ `https://<tên>.github.io/dai-chien-cau-ca/`).
- **Redirect URLs**: thêm địa chỉ game, ví dụ `https://<tên>.github.io/dai-chien-cau-ca/vuon-que/`, và các game khác nếu cần.

Link xác nhận đăng ký và link **Quên mật khẩu** sẽ mở lại game ở địa chỉ này. Game tự hiện ô "Đặt mật khẩu mới".

Nếu muốn người chơi không phải xác nhận email: Authentication → Providers → Email → tắt *Confirm email*.

## 3. Đưa game lên mạng

Game được đăng tự động trên trang chọn game của repo (GitHub Pages), tại đường dẫn `/vuon-que/`:

- Workflow `Deploy web game` ở nhánh `main` lấy nhánh `vuon-que` đặt vào `/vuon-que/`, bỏ thư mục `sql/` và file này.
- Mỗi lần đẩy code lên nhánh `vuon-que`, workflow `.github/workflows/redeploy.yml` tự gọi đăng lại cả trang.
- Cần 1 lần: Settings → Pages → Source: **GitHub Actions** (đã bật cho Đấu Trường và Cổng Hừng Đông).

Khi mở qua https:

- Người chơi có thể **thêm vào màn hình chính** (biểu tượng mầm cây, mở toàn màn hình, xoay ngang).
- Game **chơi được khi mất mạng** nhờ `sw.js`. Phần chơi chung cần mạng.

## 4. Những gì đã kiểm tra trước khi phát hành

- Bản lưu từ 5 phiên bản cũ đều mở được trên bản mới, chơi tiếp không lỗi.
- Chạy tự động 120 ngày (2 năm game) qua mọi nơi: vườn, làng, nhà, cửa hàng, núi, Hang Đá, Miền Hoang. Không lỗi, khung hình khoảng 4 ms, bản lưu khoảng 110 KB.
- Một khung hình bị lỗi không làm đứng game. Lỗi được ghi vào `localStorage['vq_err']` để xem lại.
- Bản lưu hỏng thì tự mở bản dự phòng của hôm trước.
- Bấm "Ván mới" khi đã có ván cũ phải bấm hai lần; ván cũ vẫn được giữ làm bản dự phòng.
- Trò chuyện lọc từ tục cả khi gửi lẫn khi nhận. Bấm vào tên người khác để chặn họ.
- Mọi bảng hiển thị không bị cuộn trên iPhone 13, iPhone SE và Pixel 5 (màn hình ngang).

## 5. Giới hạn đã biết

- Tiền và túi đồ nằm trên máy người chơi. Người cố ý sửa dữ liệu trên máy mình vẫn có thể gian lận tiền. Chợ chỉ chống được hai người mua trùng một món và sửa hàng của người khác.
- Lọc từ tục là danh sách cơ bản, không bắt được mọi cách viết lách.
