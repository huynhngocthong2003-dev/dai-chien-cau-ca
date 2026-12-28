# Deep Diver – Danh sách tài sản đồ họa

Kích thước theo Style Guide mục 5. Cột "Khung" là tổng số khung hoạt họa.

**Ưu tiên**:
- **P1** = cần cho bản mẫu 0.1 (Rạn San Hô).
- **P2** = vùng tiếp theo.
- **P3** = về sau.

**Trạng thái**:
- **Có tạm** = bản 0.1 đang vẽ bằng mã, sẽ thay theo Style Guide.
- **Chưa có** = chưa làm.

## 1. Nhân vật thợ lặn (P1)

| Mã | Tài sản | Kích thước | Khung | Trạng thái |
|---|---|---|---|---|
| D01 | Lơ lửng, 8 hướng | 32×20 / 20×32 / 28×28 | 4 × 8 | Có tạm (1 hướng) |
| D02 | Bơi, 8 hướng | như trên | 6 × 8 | Có tạm (4 khung, xoay tự do) |
| D03 | Bơi nhanh | 32×20 | 6 × 8 | Chưa có |
| D04 | Rẽ hướng | 32×20 | 2 | Chưa có |
| D05 | Bắn lao | 32×20 | 3 × 3 hướng | Chưa có |
| D06 | Tung lưới | 40×24 | 5 × 3 hướng | Chưa có |
| D07 | Quét | 32×20 | 4 | Chưa có |
| D08 | Mở rương, cạy trai | 32×24 | 6 | Chưa có |
| D09 | Bị thương | 32×20 | 2 | Có tạm (nháy) |
| D10 | Ngất, nổi lên | 32×20 | 4 | Có tạm (xoay) |
| D11 | Cứu đồng đội | 40×24 | 4 | Chưa có |
| D12 | Đi bộ trên bến (không đồ lặn) | 16×32 | 6 | Chưa có |
| D13 | Lớp màu người chơi (4 màu + 4 ký hiệu) | — | — | Có tạm (màu) |
| D14 | 5 cấp bình oxy, 5 cấp chân vịt hiển thị trên người | — | — | Chưa có |

## 2. Dụng cụ (P1)

| Mã | Tài sản | Kích thước | Số lượng |
|---|---|---|---|
| T01 | Súng lao, 5 cấp | 20×8 | 5 |
| T02 | Lưới tay, 5 cấp | 16×16 | 5 |
| T03 | Máy quét | 12×10 | 1 + tia quét |
| T04 | Đạn lao + vệt | 10×3 | 1 |
| T05 | Lưới bung (hiệu ứng) | 32×32 | 5 khung |

## 3. Sinh vật Rạn San Hô (P1)

Mỗi loài cần các khung: bơi, bỏ chạy, bị mê, ảnh trong sổ tay (32×32).

| Mã | Loài | Kích thước | Khung riêng | Ảnh tham khảo |
|---|---|---|---|---|
| C01 | Cá hề cam | 12×8 | Chui vào hải quỳ | `creatures/cahe_clownfish_*` |
| C02 | Cá bướm vàng | 14×12 | | `cabuom_butterflyfish_*` |
| C03 | Cá thia xanh | 8×6 | Bơi đàn | `cathia_damselfish_*` |
| C04 | Cá đuối cát | 28×16 | Vùi cát, cánh vẫy | `caduoi_stingray_*` |
| C05 | Cua đá đỏ | 16×10 | Đi ngang, giơ càng | `cuada_crab_*` |
| C06 | Tôm tít bảy màu | 14×8 | Thụt hang, đấm | `tomtit_mantis_shrimp_*` |
| C07 | Mực ống đêm | 20×8 | Phun mực | `mucong_squid_*` |
| C08 | Bạch tuộc đá | 24×20 | Ngụy trang, phun mực, bò | `bachtuoc_octopus_*` |
| C09 | Rùa biển xanh | 40×24 | Vỗ chân chèo chậm | `ruabien_green_turtle_*` |
| C10 | Cá nóc gai | 16×12 / 24×24 khi phồng | Phồng gai (4 khung) | `canoc_porcupinefish_*` |
| C11 | Lươn biển vằn | 40×8 | Thò ra thụt vào hang | `luonvan_moray_*` |
| C12 | Cá mú nghệ | 28×14 | | `camu_grouper_*` |
| C13 | Sứa trăng | 20×24 | Co bóp 6 khung, phát sáng | `suatrang_moon_jelly_*` |
| C14 | Cá nhồng bạc | 36×8 | Lao vồ | `canhong_barracuda_*` |
| C15 | Cá mập rạn đầu trắng | 64×20 | Lượn, lao cắn | `camap_whitetip_2` |

## 4. Môi trường Rạn San Hô (P1)

| Mã | Tài sản | Ghi chú |
|---|---|---|
| E01 | Bộ ô đá vôi rạn | 47 ô + 4 biến thể ô giữa |
| E02 | Bộ ô cát | 47 ô + vân gợn cát |
| E03 | Bộ ô bãi biển, cát khô | 16 ô |
| E04 | Ô chuyển tiếp đá–cát | 16 ô |
| E05 | Tường nền đá (lớp sau) | 47 ô, tối 40% |
| E06 | San hô cứng: cành (Acropora), bàn, não, nấm | 4 loại × 3 cỡ × 3 màu |
| E07 | San hô mềm, quạt biển | 3 loại × 2 cỡ, đung đưa 4 khung |
| E08 | Hải quỳ | 2 cỡ, xúc tu đung đưa 6 khung |
| E09 | Rong, cỏ biển | 3 loại, đung đưa bằng mã |
| E10 | Sao biển, ốc, vỏ sò, nhím biển | 8 vật nhỏ |
| E11 | Hang đá, lỗ trên vách | 6 mảnh |
| E12 | Vòm đá tự nhiên | 2 mảnh lớn 64×48 |
| E13 | Xác tàu gỗ nhỏ (rạn) | 6 mảnh ghép |
| E14 | Lớp xa: dáng rạn xa, núi đá ngầm | 3 dải lặp ngang 512 rộng |
| E15 | Lớp giữa: cụm san hô bóng, đàn cá xa | 2 dải |
| E16 | Tiền cảnh: rong và đá tối | 6 mảnh |
| E17 | Mặt nước nhìn từ dưới, sóng | dải lặp 4 khung |
| E18 | Bầu trời ngày, chiều, đêm; mây; núi ven biển | 3 dải |

## 5. Căn cứ ven biển (P1)

| Mã | Tài sản | Kích thước |
|---|---|---|
| B01 | Nhà căn cứ (gỗ, mái tôn đỏ, biển hiệu) | 96×64 |
| B02 | Cầu tàu, cọc gỗ | ô 16×16 |
| B03 | Thuyền máy của đội | 80×40, dập dềnh |
| B04 | Thuyền thúng (trang trí) | 24×12 |
| B05 | Bể sinh vật, thùng hàng, lưới phơi, đèn lồng | 6 vật |
| B06 | Bàn bán hàng, quầy nâng cấp | 2 vật |
| B07 | Cây dừa, đá bãi, cỏ cát | 6 vật |

## 6. Kho báu (P1)

| Mã | Vật | Kích thước | Ghi chú |
|---|---|---|---|
| K01 | Ngọc trai trắng | 12×12 | Lóe sáng |
| K02 | Ngọc trai đen | 12×12 | Ánh tím xanh |
| K03 | Đồng xu vàng cổ | 12×12 | Lỗ vuông giữa |
| K04 | Nhẫn bạc khắc sóng | 12×12 | |
| K05 | La bàn đồng | 12×12 | |
| K06 | Bình gốm cổ (men lam) | 12×12 | Hoa văn lam trên nền trắng ngà |
| K07 | Hộp nhạc gỉ | 12×12 | |
| K08 | Mảnh bản đồ cổ | 12×12 | |
| K09 | Tượng rùa ngọc bích | 12×12 | Phát sáng nhẹ |
| K10 | Vương miện san hô | 12×12 | |
| K11 | Rương: đóng, mở, rỗng, rương tàu đắm | 16×14 | 4 trạng thái + 6 khung mở |
| K12 | Con trai: đóng, mở, rỗng | 16×10 | |
| K13 | Biểu tượng túi đồ cho tất cả kho báu và sinh vật | 16×16 | 25 biểu tượng |

## 7. Ánh sáng và hiệu ứng (P1)

| Mã | Tài sản |
|---|---|
| L01 | Tia nắng (3 dải mềm, lắc chậm) |
| L02 | Vân sáng đáy (vân lưới 64×64 lặp, 8 khung) |
| L03 | Quầng đèn lặn: hình nón + quầng tròn |
| L04 | Quầng phát sáng sinh học: 3 cỡ |
| L05 | Bong bóng: 3 cỡ + vỡ 2 khung |
| L06 | Bụi nước: 3 lớp hạt |
| L07 | Mực: đám mực tỏa 6 khung |
| L08 | Tia lấp lánh khi bắt được, khi mở rương |
| L09 | Sao quay khi sinh vật bị mê |
| L10 | Vệt dòng chảy |
| L11 | Viền đỏ cảnh báo oxy, áp suất |

## 8. Giao diện (P1)

| Mã | Tài sản |
|---|---|
| U01 | Khung bảng đồng thau (9 mảnh co giãn) |
| U02 | Nút tròn: Bắt, Dụng cụ, Quét, Túi, Đường về / Căn cứ, kèm biểu tượng |
| U03 | Thanh oxy dạng bình, đồng hồ độ sâu |
| U04 | Thanh máu |
| U05 | Ô túi đồ 32×32 |
| U06 | Thẻ thiết bị trong cửa hàng (5 thiết bị × 5 cấp: 25 hình 32×32) |
| U07 | Thẻ nhiệm vụ, dấu hoàn thành |
| U08 | Sổ tay sinh vật: khung ảnh, bóng đen khi chưa gặp |
| U09 | Bản đồ hải đồ giấy (P2) |
| U10 | Thẻ người chơi trong phòng, biểu tượng chủ phòng, sẵn sàng |
| U11 | Cần điều khiển ảo |
| U12 | Biểu tượng vàng, cấp, ngày/đêm |
| U13 | Phông chữ tiêu đề pixel có dấu tiếng Việt (chọn và kiểm tra giấy phép) |

## 9. Vùng sau (P2–P3)

Mỗi vùng cần: bộ ô vật liệu, lớp xa và lớp giữa, trang trí, 8–12 sinh vật, kho báu riêng.

| Vùng | Thứ tự | Điểm nhấn hình ảnh |
|---|---|---|
| Rừng Tảo | P2 | Thân tảo cao 6–12 ô (tham khảo `environments/kelp_forest_1`), tán lá chắn nắng |
| Vực Đá Ngầm | P2 | Bazan, mạch khoáng, khe sáng trên trần |
| Tàu Đắm | P2 | Thân tàu gỗ cỡ lớn, hà, lưới rách, khoang tối |
| Rừng Sứa | P3 | Sứa lớn làm nguồn sáng, nền tím chàm |
| Vực Thẳm | P3 | Sinh vật phát sáng, sinh vật khổng lồ (tham khảo `creatures/khonglo_whale_shark_1`) |
| Thành Phố Cổ | P3 | Tháp gạch hư cấu, phù điêu rùa và sóng, đèn ngọc |

## 10. Tổng số (P1)

| Nhóm | Số lượng ước tính |
|---|---|
| Thợ lặn | khoảng 220 khung |
| Dụng cụ | 17 hình |
| Sinh vật | 15 loài, khoảng 160 khung + 15 ảnh sổ tay |
| Bộ ô bản đồ | khoảng 250 ô |
| Trang trí môi trường | khoảng 60 vật |
| Căn cứ | 20 vật |
| Kho báu | 13 nhóm, 25 biểu tượng |
| Hiệu ứng | 11 nhóm |
| Giao diện | 13 nhóm, 25 hình thiết bị |
