# Deep Diver – Art Style Guide

Phiên bản 1.0. Bảng màu, kích thước và quy tắc trong tài liệu này áp dụng cho **mọi** tài sản đồ họa của game. Tài sản nào không theo quy định thì không đưa vào bản hoàn thiện.

Ảnh mẫu bảng màu: `docs/art/palette.png` (tạo từ `docs/art/palette.json` bằng `docs/art/make_palette.py`).

---

## 1. Tinh thần chung

**"Biển miền Trung lúc nắng, và bóng tối dưới nó."**

- **Nước nông**: sáng, trong, rực rỡ. San hô màu nóng trên đá màu lạnh, nắng lấp lánh trên cát.
- **Nước sâu**: tiết chế, huyền bí. Màu rút dần về xanh than và tím. Chỉ còn ánh sáng sinh học, đèn lặn và ánh vàng của kho báu.
- **Bản sắc**: văn hóa biển Việt Nam, gồm thuyền thúng, chòi lưới, đèn lồng giấy, gốm men lam, đồng xu cổ. Thành Phố Cổ là một nền văn minh tháp gạch hư cấu đã chìm.
- **Không sao chép game nào**: không lấy nhân vật, sinh vật, bố cục màn hay giao diện riêng của các game tham khảo.

## 2. Quy tắc điểm ảnh ("HD Pixel Art")

Game có hai loại lớp: **lớp pixel** và **lớp ánh sáng**.

| Quy tắc | Lớp pixel (đá, sinh vật, nhân vật, đồ vật, chữ trên đồ vật) | Lớp ánh sáng (tia nắng, quầng sáng, sương, bóng tối) |
|---|---|---|
| Cạnh | Sắc, không khử răng cưa | Mềm, chuyển màu mượt |
| Độ trong suốt | Chỉ 0% hoặc 100% (trừ sứa, bong bóng: tối đa 3 mức 25/50/75%) | Tự do |
| Tỉ lệ | Phóng to nguyên lần (×2, ×3, ×4) | Tự do |
| Xoay | **Không xoay tự do.** Hướng khác thì vẽ khung riêng (8 hướng cho thợ lặn, 2 hướng lật ngang cho sinh vật) | Tự do |
| Kích thước điểm ảnh | Một cỡ duy nhất trong cả game, không trộn sprite vẽ ở độ phân giải khác | — |

- **Độ phân giải logic**: ô 16×16 = 1 m. Màn hình điện thoại ngang hiển thị khoảng 12–14 ô chiều cao.
- **Camera**: di chuyển theo số nguyên điểm ảnh logic, để sprite không rung.

## 3. Bảng màu chính

Màu viết dạng hex. Mỗi dải màu đi từ sáng nhất tới tối nhất.

**Quy tắc lệch sắc**:
- Vùng sáng ngả vàng ấm.
- Vùng tối ngả xanh tím.
- Không làm tối bằng cách trộn đen.

### 3.1 Nước theo độ sâu

| Độ sâu | Màu |
|---|---|
| Trời ngày | `#d8f3ff` `#9fdcff` `#62bdf0` |
| Trời đêm | `#2a3a6e` `#16204a` `#0a1030` |
| 0 m (dưới mặt nước) | `#5fd0f0` |
| 10 m | `#34a8dc` |
| 25 m | `#2380c0` |
| 40 m | `#1a5e9c` |
| 60 m | `#13407a` |
| 90 m | `#0c2652` |
| 140 m | `#071634` |
| Đáy vực | `#030a1a` |

### 3.2 Vật liệu

| Vật liệu | Dải màu (sáng → tối) |
|---|---|
| Đá vôi rạn | `#e4def0` `#b8b0d0` `#8a84aa` `#625e82` `#423f5e` `#29273e` |
| Cát | `#fff4d0` `#f4dca0` `#dcb878` `#b48e56` `#7e6038` |
| Gỗ tàu | `#d8a86a` `#a8743e` `#7a4e2a` `#4e3020` `#2c1a14` |
| Gỉ / đồng | `#f0b86a` `#c87a3a` `#8a4a26` `#4e2a1a` |
| Gạch cổ | `#e88a6a` `#b85a44` `#7e3a30` `#4a2224` |
| Ngọc bích | `#b8ffe0` `#5ae0b0` `#22a880` `#10604e` |

### 3.3 Sinh vật và san hô

| Nhóm | Dải màu |
|---|---|
| San hô hồng | `#ffc0d4` `#ff7aa4` `#e04a7e` `#9a2456` `#561236` |
| San hô cam | `#ffd09a` `#ff9a4a` `#e0622a` `#9a3a1a` |
| San hô tím | `#e0c8ff` `#b08af0` `#7a58c8` `#48308a` |
| Vàng | `#fff6a0` `#ffd84a` `#e0a422` `#9a6a14` |
| Rong, tảo | `#d0f08a` `#8ed05a` `#4aa04a` `#2a703e` `#16442e` |
| Phát sáng sinh học | `#e0ffff` `#7af4ff` `#2ad0f0` · `#ffb0f8` `#f070e0` · `#e0ff8a` |

### 3.4 Thợ lặn

| Phần | Màu |
|---|---|
| Thân đồ lặn | `#3a4a6a` `#263450` `#18203a` |
| Da | `#ffdcbc` `#f0b08a` `#c87a5a` `#8a4a36` |
| Kính mặt nạ | `#e8fcff` `#9ae4ff` `#4a9ad0` |
| Bình oxy | `#f0f4f8` `#b8c4d0` `#7a8898` |
| Màu người chơi 1 – Cam | `#ffb86a` `#ff8a2a` `#c85a14` |
| Màu người chơi 2 – Ngọc | `#8af0d8` `#2ad0b0` `#14907a` |
| Màu người chơi 3 – Hồng | `#ffa8d8` `#e85ab0` `#a82e7a` |
| Màu người chơi 4 – Vàng | `#fff08a` `#f0d040` `#b0901a` |

### 3.5 Giao diện

| Phần | Màu |
|---|---|
| Nền khung | `#0e2238` `#163454` `#1e4670` |
| Viền đồng thau | `#f4d488` `#d8a850` `#a8762a` `#6a4618` |
| Chữ | `#f4f0e0` (chính) `#a8c4dc` (phụ) |
| Oxy | `#5ad8ff` |
| Cảnh báo | `#ffb43a` |
| Nguy hiểm | `#ff5a4a` |
| Vàng (tiền) | `#ffd860` |
| Đồng ý | `#4ac070` |

## 4. Bảng màu từng vùng biển

Mỗi vùng có một **màu chủ đạo** chiếm khoảng 60% khung hình và một **màu nhấn** khoảng 10%.

| Vùng | Độ sâu | Nước (trên → dưới) | Màu chủ đạo | Màu nhấn | Không khí |
|---|---|---|---|---|---|
| Rạn San Hô | 0–35 m | `#5fd0f0` → `#2380c0` | Xanh lơ + đá vôi tím nhạt | San hô hồng, cam | Nắng, tia sáng, vân sáng đáy |
| Rừng Tảo | 20–50 m | `#4ab8a8` → `#1a5a60` | Xanh lục vàng | Lá tảo vàng hổ phách `#e0b04a` | Tia nắng xiên qua tán tảo |
| Vực Đá Ngầm | 35–70 m | `#2a6a9a` → `#12304e` | Xanh xám, đá bazan `#3a3a52` | Mạch khoáng hổ phách `#f0a040` | Hang tối, khe sáng trên trần |
| Tàu Đắm | 30–60 m | `#3a7a78` → `#16343a` | Xanh rêu đục | Gỉ đồng `#c87a3a`, ánh vàng kho báu | Nước đục, bụi lơ lửng dày |
| Rừng Sứa | 50–90 m | `#3a2e8a` → `#140c3a` | Tím chàm | Hồng và xanh phát sáng | Tối, sứa là nguồn sáng chính |
| Vực Thẳm | 90–200 m | `#0c1a34` → `#020408` | Gần đen | Xanh phát quang, mắt sinh vật | Chỉ đèn lặn và phát sáng sinh học |
| Thành Phố Cổ | 120 m + | `#141c48` → `#080c24` | Chàm sâu | Gạch đỏ `#b85a44`, ngọc bích `#5ae0b0` | Đèn ngọc cổ phát sáng dọc phố |

## 5. Kích thước sprite

| Loại | Khung (rộng × cao, điểm ảnh) | Ghi chú |
|---|---|---|
| Ô bản đồ | 16 × 16 | Bộ 47 ô ghép cho mỗi vật liệu đặc |
| Thợ lặn khi bơi ngang | 32 × 20 | Điểm neo ở giữa thân |
| Thợ lặn khi đứng hoặc bơi dọc | 20 × 32 | Lên, xuống |
| Thợ lặn khi bơi chéo | 28 × 28 | Bốn hướng chéo |
| Sinh vật nhỏ (cá hề, tôm) | 10–16 dài | Đọc được bằng 2–3 mảng màu |
| Sinh vật vừa (cá mú, bạch tuộc) | 20–32 | |
| Sinh vật lớn (cá mập, rùa) | 40–64 | |
| Sinh vật khổng lồ (vùng sau) | 96–256 | Vẽ theo bộ phận, ghép khớp để hoạt họa |
| Kho báu khi nằm dưới biển | 12 × 12 | Có 1 điểm lóe sáng |
| Biểu tượng trong túi, cửa hàng | 16 × 16, hiển thị ×2 = 32 | |
| Ảnh thiết bị trong cửa hàng | 32 × 32, hiển thị ×2 | |
| Rương | 16 × 14 | Đóng, mở, rỗng |
| Công trình căn cứ | Theo bội số 16 | |

## 6. Tỉ lệ nhân vật

- Thợ lặn cao 2 ô (32 điểm ảnh) khi đứng.
- Tỉ lệ cơ thể:
  - đầu và mặt nạ: 1/4
  - thân và bình: 1/3
  - chân: 1/4
  - chân vịt: 1/6
- Mặt nạ luôn có **một vệt sáng kính** 2 điểm ảnh, để người chơi biết thợ lặn đang nhìn hướng nào.
- Bình oxy nhô cao hơn vai 2 điểm ảnh, để thấy được ngay cả khi nhìn ngang.
- Bốn người chơi chỉ khác **màu sọc**, giữ dáng và kích thước giống hệt nhau. Màu sọc phải phân biệt được cả với người mù màu đỏ–lục. Bốn màu cam, ngọc, hồng, vàng đã chọn theo tiêu chí này. Mỗi màu còn đi kèm một ký hiệu nhỏ trên bình: chấm, vạch, tam giác, vuông.

## 7. Mật độ chi tiết

- **Lớp chơi**: mỗi ô 16×16 có 3–5 mức sáng và tối đa 2 điểm chi tiết nhỏ (lỗ đá, vỏ ốc).
  - Ô giữa khối có 4 biến thể để không lặp lại.
- **Sinh vật và thợ lặn**: có nhiều chi tiết nhất màn hình, để mắt người chơi luôn tìm thấy chúng trước.
- **Nền xa**: chỉ dùng hình bóng và 2–3 màu, không vẽ chi tiết nhỏ.
- **Quy tắc tương phản**: thứ người chơi tương tác được (sinh vật, rương, ngọc trai) phải có độ tương phản cao nhất với vùng xung quanh. Trang trí không được sáng hơn chúng.

## 8. Ánh sáng

Thứ tự lớp vẽ, từ dưới lên:

1. **Nền nước**: dải màu theo độ sâu của camera (bảng 3.1).
2. **Lớp xa**: núi đá, san hô xa thành hình bóng, trộn 70% màu nước.
3. **Lớp giữa**: trộn 40% màu nước.
4. **Lớp chơi**: không trộn màu.
5. **Tiền cảnh**: rong và đá gần camera, rất tối, không che thợ lặn quá 1 giây.
6. **Lớp ánh sáng** (cộng sáng):
   - tia nắng 6–12%, chỉ ở 0–35 m
   - vân sáng đáy trên mặt trên của đá và cát, chỉ ở 0–25 m
   - quầng phát sáng sinh học
7. **Lớp tối** (nhân):
   - độ tối tăng theo độ sâu và theo việc có trần đá che
   - đèn lặn khoét một hình nón theo hướng nhìn, cộng một quầng tròn nhỏ quanh người
8. **Hậu kỳ**:
   - viền tối 15% ở bốn góc khung hình
   - bloom nhẹ cho nguồn sáng
   - không làm mờ lớp chơi

**Hướng sáng chính**: luôn từ **trên xuống**, vì nắng đi xuyên mặt nước.
- Mặt trên vật thể sáng nhất, mặt dưới tối nhất.
- Trong hang không có nắng, nên nguồn sáng là đèn lặn: vật thể có **viền sáng** ở phía đối diện thợ lặn.

## 9. Bóng

- **Bóng có màu**:
  - vùng nông: bóng ngả xanh tím `#423f5e`
  - vùng tảo: bóng ngả xanh lục
  - vùng sâu: bóng hòa vào màu nước
- **Không dùng màu đen tuyền `#000000`** ở bất kỳ đâu, kể cả viền.
- **Viền ngoài sprite**: màu tối nhất trong dải màu của chính vật thể.
  - Ở vùng tối, viền phía có ánh sáng được thay bằng điểm sáng (viền sáng).
- **Bóng đổ trên đáy**: hình bầu dục mờ dưới sinh vật đáy và rương, chỉ trong vùng có nắng.

## 10. Quy chuẩn hoạt họa

Đơn vị: số khung / số khung mỗi giây (hình/giây).

| Đối tượng | Hành động | Khung | Hình/giây | Ghi chú |
|---|---|---|---|---|
| Thợ lặn | Lơ lửng | 4 | 6 | Tay chèo nhẹ, bong bóng thở mỗi 2 giây |
| | Bơi | 6 | 10 | Chân đạp xen kẽ, chân vịt uốn cong ở khung 2 và 5 |
| | Bơi nhanh | 6 | 14 | Thân nghiêng thêm, vệt bong bóng |
| | Rẽ hướng | 2 | 12 | Khung chuyển tiếp trước khi lật hình |
| | Bắn lao | 3 | 12 | Giương, bắn (giật lùi 1 điểm ảnh), hạ |
| | Tung lưới | 5 | 12 | Lưới bung ra, chụp, thu về |
| | Quét | 4 (lặp) | 8 | Máy quét phát tia |
| | Mở rương / cạy trai | 6 | 10 | Nắp bật, ánh vàng tỏa |
| | Bị thương | 2 | 12 | Nháy trắng 1 khung, giật lùi |
| | Ngất | 4 | 6 | Buông thõng, nổi chậm |
| | Cứu đồng đội | 4 (lặp) | 8 | Đưa ống thở phụ |
| Cá | Bơi | 4 | 8–12 | Đuôi và vây lệch pha với thân |
| | Bỏ chạy | 4 | 16 | Đuôi quẫy mạnh, vệt nước |
| | Bị mê | 2 | 4 | Lật nghiêng, sao quay quanh đầu |
| Sứa | Co bóp | 6 | 6 | Chuông co lại thì vọt lên |
| Bạch tuộc | Bò / bơi | 6 | 8 | Xúc tu uốn sóng lệch pha |
| Cua | Đi ngang | 4 | 10 | |
| Môi trường | Rong, tảo | Theo công thức | — | Đung đưa sin, biên độ tăng theo chiều cao |
| | Bong bóng | 3 cỡ | — | Lắc ngang khi nổi, vỡ 2 khung ở mặt nước |

Nguyên tắc chung:
- Bộ phận phụ (vây, xúc tu, dây thở) **trễ pha** 1–2 khung so với thân.
- Khung chạm (bắn, chụp lưới) giữ lâu hơn 1 khung để người chơi cảm được lực.

## 11. Thiết kế bản đồ ô (tilemap)

- **Ô 16×16.** Mỗi vật liệu đặc có bộ 47 ô ghép (kiểu blob), gồm cạnh, góc trong, góc ngoài, đầu mút.
- **Mặt trên** của khối luôn có 2 điểm ảnh sáng (nắng) và chỗ mọc rêu, san hô nhỏ. **Mặt dưới** có 2 điểm ảnh tối.
- **Tường nền** (sau lớp chơi): cùng vật liệu nhưng tối hơn 40% và nhạt màu hơn, để người chơi không nhầm với chỗ va chạm.
- **Trang trí** đặt trên mặt trên của khối theo quy tắc. Ví dụ:
  - san hô: chỉ ở 0–35 m
  - rong: ở mọi độ sâu có cát
  - ống phun nhiệt: chỉ dưới 40 m
- **Chuyển vùng**: dùng ô chuyển tiếp trộn 2 vật liệu, không cắt thẳng.

## 12. Giao diện

- **Chất liệu "đồ nghề lặn"**: khung đồng thau có đinh tán ở góc, nền kính xanh than, chữ kem.
- **Thanh oxy**: hình bình oxy nằm ngang, có vạch 50/25/10%.
  - Dưới 25% đổi sang màu cảnh báo, dưới 10% nhấp nháy.
- **Độ sâu**: đồng hồ số kiểu áp kế, kèm vạch giới hạn của bộ đồ lặn.
- **Nút cảm ứng**:
  - đường kính tối thiểu 48 điểm ảnh màn hình
  - nút chính (Bắt) 80
  - mỗi nút có hình biểu tượng riêng, chữ chỉ là phụ
- **Chữ**:
  - phải có đủ dấu tiếng Việt
  - chữ nội dung dùng phông hệ thống, cỡ ≥ 11 px, để dễ đọc trên điện thoại
  - tiêu đề dùng phông pixel có dấu tiếng Việt, cần kiểm tra giấy phép và độ phủ dấu trước khi dùng
- **Bảng**: không cuộn trên iPhone SE (667×375) khi để ngang; nội dung dài thì chia thẻ hoặc trang.
- **Không dùng emoji hay ký tự Unicode làm biểu tượng**: mọi biểu tượng là sprite vẽ theo bảng màu này.

## 13. Kiểm tra trước khi đưa tài sản vào game

- [ ] Chỉ dùng màu trong bảng (công cụ kiểm tra: `docs/art/make_palette.py --check <ảnh>`).
- [ ] Không có điểm ảnh bán trong suốt ngoài các trường hợp cho phép.
- [ ] Không có `#000000`.
- [ ] Đúng kích thước khung, điểm neo đúng chỗ.
- [ ] Hướng sáng từ trên xuống, bóng có màu.
- [ ] Đọc được ở ×2 trên điện thoại (thử trên ảnh chụp 844×390).
- [ ] Đặt cạnh 3 tài sản cùng vùng mà vẫn thống nhất phong cách.
