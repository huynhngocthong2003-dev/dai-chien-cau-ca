# Chạy thử tự động 60 lượt lặn

Công cụ: `tools/bot60.js` (Playwright). Bot tự chơi từ hồ sơ mới: bơi, quét, bắn lao, bắt lưới, mở rương,
lên khi oxy dưới 38% hoặc túi đầy, về căn cứ bán, nhận thưởng nhiệm vụ, nâng cấp món rẻ nhất, sang vùng mới nhất đã mở.
Chạy: `node tools/bot60.js 60` (ghi từng lượt vào bot60.jsonl).

## Kết quả (29/12/2026)

| Vùng | Lượt | Thời gian TB | Vàng/lượt | Vàng/phút | Bắt/lượt | Sâu nhất |
|---|---|---|---|---|---|---|
| Rạn San Hô | 7 | 43 s | 390 | 544 | 8,4 | 14 m |
| Rừng Tảo | 6 | 79 s | 983 | 747 | 5,8 | 34 m |
| Vực Đá Ngầm | 23 | 63 s | 470 | 446 | 1,8 | 51 m |
| Tàu Đắm | 24 | 110 s | 2043 | 1110 | 11,7 | 52 m |

- 81 phút chơi, không lỗi JavaScript, không NaN, không lượt nào hết giờ, số sinh vật tối đa 89 (không rò rỉ).
- Thiết bị cuối: bình 3, đồ lặn 2, chân vịt 3, súng 3, lưới 3. Chưa mở Rừng Sứa (cần đồ lặn cấp 3).

## Lỗi tìm thấy và đã sửa
- Đứng trên cầu tàu không nhảy xuống nước được (bot kẹt 420 giây). Đã sửa: kéo xuống khi đứng trên cầu là nhảy xuống.

## Cần cân nhắc
- Vực Đá Ngầm kiếm ít hơn Rừng Tảo (446 so với 747 vàng/phút): sinh vật trốn/phục kích, khó bắt. Người chơi có thể thấy đi lùi.
- Đề xuất: tăng giá sinh vật hang 30–40% hoặc thêm rương/đồ rơi trong hang.
