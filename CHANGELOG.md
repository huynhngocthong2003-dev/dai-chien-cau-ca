# Changelog

## Thêm Vườn Quê vào trang chọn game (/vuon-que/)
- Trang gốc có thêm thẻ **Vườn Quê** bên cạnh Đấu Trường và Cổng Hừng Đông.
- Workflow `Deploy web game` lấy nhánh `vuon-que` (game tĩnh, không cần build) đặt vào `/vuon-que/`, bỏ thư mục `sql/` và tài liệu nội bộ khỏi bản đăng.
- Nhánh `vuon-que` có workflow gọi lại `Deploy web game` mỗi khi được cập nhật (giống Cổng Hừng Đông).
- Test trang gốc kiểm tra thêm link `/vuon-que/`.

## Trang gốc chọn game: Đấu Trường + Cổng Hừng Đông cùng một trang GitHub Pages
- Trước đó trang Pages bị chuyển sang đăng thẳng nhánh `cong-hung-dong` nên `/dau-truong/` báo 404.
- Workflow `Deploy web game` giờ build cả hai: Đấu Trường ở `/dau-truong/`, Cổng Hừng Đông (lấy từ nhánh `cong-hung-dong`, không cần build) ở `/cong-hung-dong/`.
- Trang gốc thành trang chọn 2 game (trước chỉ tự chuyển tới `/dau-truong/`). Test cập nhật theo.
- Nhánh `cong-hung-dong` có workflow gọi lại `Deploy web game` mỗi khi được cập nhật.
- Cần 1 lần: Settings → Pages → Source: “GitHub Actions”.

## v1.0.0 – Gỡ game câu cá, repo chỉ còn Đấu Trường Quả Cầu Anime
- Xoá toàn bộ game “Đại Chiến Câu Cá”: code Phaser (`apps/game-client/src`), dữ liệu & logic (`packages/*`), test, trang quản trị nạp, Edge Functions (`battle`, `death-match`, `pvp`, `world-boss`), kế hoạch server/mobile, tài liệu & ảnh của game câu cá.
- Giữ nguyên game bóng: `apps/game-client/public/dau-truong/` (game, app quản trị, biểu tượng), các file `supabase/dau-truong-*.sql`, và toàn bộ `supabase/migrations` (lịch sử database; Đấu Trường dùng bảng `admins` tạo ở đó). Không xoá bảng hay dữ liệu nào trên Supabase.
- Trang gốc của GitHub Pages giờ tự chuyển tới `/dau-truong/` (link cũ vẫn dùng được).
- Build gọn: chép thẳng thư mục public (không còn Vite/Phaser); `pnpm dev` chạy máy chủ thử tại máy; thêm test kiểm tra trang game.

## Đại Chiến Pha Lê (đấu với bạn): sửa lỗi người vào phòng bị mua trùng bóng
- Lỗi: người vào phòng bằng mã bấm gọi bóng thì vàng chưa trừ ngay mà phải đợi máy chủ phòng báo lại. Mạng chậm thì tưởng chưa bấm được, bấm thêm → bị gọi 2–3 bóng, hụt vàng so với chủ phòng ngay từ đầu trận.
- Sửa: vàng, hàng chờ và súng gác cập nhật ngay khi bấm trên máy người vào phòng; các lệnh chưa được chủ phòng xác nhận được giữ lại khi đồng bộ nên số vàng không còn nhảy lên xuống. Máy chủ phòng vẫn là bên quyết định cuối cùng.

## Đấu Trường: giảm giật lag và nóng máy trên điện thoại
- Điện thoại ở chế độ đồ hoạ Tự động chuyển sang tiết kiệm pin: vẽ 30 khung/giây đều đặn, giới hạn độ nét, tắt bóng mờ tốn sức; tự hạ chất lượng thêm khi máy không theo kịp và chỉ nâng lại sau 30 giây mượt (không lên xuống liên tục gây giật).
- Đại Chiến Pha Lê: trời và cảnh nền xa được vẽ sẵn thành 1 ảnh, chỉ vẽ lại ~10 lần/giây thay vì mỗi khung; độ nét trên điện thoại giới hạn 1,25.
- Đo trên máy thử (CPU khi đang đánh): Đấu Trường 35,7% → 18,3%; Đại Chiến Pha Lê 27,8% → 18,3% (tạm dừng 12,7% → 9,9%).
- Chế độ đồ hoạ “Cao” vẫn giữ đầy đủ hiệu ứng, 60 khung/giây cho ai muốn đẹp nhất.

## Đấu Trường – Đại Chiến Pha Lê: máy khôn hơn ở mức Khó, thêm mức Ác Mộng
- Sửa lỗi: mức Khó chưa bật chế độ “máy khôn” (chỉ có thêm vàng) nên chơi y như mức Thường.
- Máy khôn mới (Khó, Ác Mộng) đọc thế trận: chỉ tung tuyệt chiêu khi có cụm địch đáng giá trong vùng chiêu hoặc để cứu thành; lắp súng gác khi bị dồn mà quân yếu hơn; địch áp sát thì gọi ngay bóng mạnh nhất đủ tiền; quân yếu hơn thì bù ngay; ngang sức thì để dành gọi bóng bậc cao; mạnh hơn hẳn thì dồn quân phá thành; phản ứng nhanh hơn.
- Thử với cùng mức vàng: người chơi mẫu thắng 13% trước máy cũ, còn 7% trước máy khôn; ở mức Khó mới máy phá thành nhanh hơn hẳn.
- Thêm mức Ác Mộng: máy khôn, bóng máy tối thiểu 3★, vàng ×1,6, ra quân nhanh hơn, thêm 15% kinh nghiệm. Đấu với bạn không bị ảnh hưởng.

## Đấu Trường – Đại Chiến Pha Lê: tuyệt chiêu đổi theo thời kỳ
- Nút ☄ (trước là Mưa Sao Băng) đổi chiêu mỗi lần tiến hoá, sức mạnh vẫn tăng theo bậc, hồi chiêu 75 giây như cũ:
  - 🌋 Sơ Khai – Mưa Thiên Thạch: 9 tảng đá lửa rơi, để lại vệt cháy.
  - 🦣 Tiền Sử – Voi Ma Mút Càn Quét: voi ma mút lao dọc đường, húc mỗi bóng địch 1 lần và hất văng xa.
  - 🏰 Trung Đại – Mưa Tên: 18 mũi tên trút xuống, làm chậm địch 2,5 giây.
  - 🏙 Hiện Đại – Không Kích: máy bay ném bom bay ngang, 7 quả bom nổ lớn để lại hố.
  - 🚀 Tương Lai – Laser Vệ Tinh: báo trước rồi tia laser quét dọc đường, choáng ngắn mỗi lần trúng.
- Đấu với bạn: chiêu và hình ảnh đồng bộ 2 máy, thông báo “X tung …!” theo đúng chiêu của đối thủ. Luật chơi ghi danh sách chiêu.

## Đấu Trường – Đại Chiến Pha Lê: 5 thời kỳ theo bậc tiến hoá
- Mỗi bậc là một thời kỳ: 🌋 Sơ Khai (D) → 🦣 Tiền Sử (C) → 🏰 Trung Đại (B) → 🏙 Hiện Đại (A) → 🚀 Tương Lai (S). Nửa sân của mỗi bên (trời, núi/nhà xa, cảnh giữa, mặt đường, đèn, tiền cảnh) và thành đổi theo thời kỳ của bên đó ngay khi tiến hoá.
- Sơ Khai: núi lửa phun khói, cột bazan, dương xỉ khổng lồ, đường đá nứt dung nham, tro bụi bay; thành là hang đá núi lửa.
- Tiền Sử: núi tuyết, voi ma mút, cây cổ thụ, vòng đá cổ, lều da thú, lửa trại, thằn lằn bay; thành là trại gỗ có chòi canh.
- Trung Đại: lâu đài, cầu dẫn nước, đường đá cuội, đèn lồng (cảnh cũ); thành là lâu đài đá.
- Hiện Đại: cao ốc, tháp phát sóng, cột điện, đường nhựa có vạch kẻ, đèn đường, máy bay; thành là căn cứ bê tông có radar.
- Tương Lai: thành phố neon, cực quang, đèn pha (cảnh cũ); thành là pháo đài năng lượng.
- Giữa sân có khe thời gian pha lê ngăn 2 thời kỳ; trời chuyển dần giữa 2 thời kỳ khi kéo camera. Thành và súng gác tô màu đội (xanh = bạn, đỏ = đối thủ). Thanh trạng thái và chữ tiến hoá hiện tên thời kỳ.

## Đấu Trường – Đại Chiến Pha Lê: giá bóng S 420, súng gác mạnh hơn
- Mọi bóng bậc S giá 420 vàng (trước 460).
- Súng gác: sát thương mỗi cấp ≈ sức 1 bóng bậc B (cấp 1 ~15/giây, cấp 2 ~30, cấp 3 ~45, tăng thêm 30% mỗi bậc thành), bắn nhanh hơn (0,8 giây/phát) và xa hơn (560). Trước đây cấp 1 chỉ ~8/giây nên mua xong lại bất lợi.

## Đấu Trường – Đại Chiến Pha Lê: mời bạn bè 1 chạm, lợi thế sân nhà
- Chủ phòng thấy danh sách bạn bè (đang online / ngoại tuyến) ngay trong phòng chờ, bấm 📨 Mời → bạn nhận thông báo “⚔ … mời bạn đấu Đại Chiến Pha Lê” với nút ⚔ Vào trận ngay, vào thẳng phòng không cần nhập mã. Lời mời tự huỷ khi bạn đã vào, trận bắt đầu, rời phòng hoặc sau 90 giây.
- Nút 📤 Gửi link mời: trên điện thoại mở bảng chia sẻ (Zalo, Messenger…), máy tính thì sao chép link; bấm link là tự vào phòng.
- Sửa: “Đà tiến quân” bị ngược (bóng càng tiến sát thành địch càng mạnh). Giờ là Lợi thế sân nhà: bóng đứng gần thành mình đánh mạnh hơn, tối đa +35% ngay cổng thành, giảm dần về 0 ở giữa đường. Ghi vào luật chơi.

## Đấu Trường – Đại Chiến Pha Lê: cân bằng bậc S lấy Lục Nhãn (Gojo) làm chuẩn
- Mỗi bóng S có hệ số máu & công riêng (0,96–1,10), tự dò bằng đấu vòng tròn bậc S qua 6 vòng sao cho độ chênh máu trung bình của từng bóng bằng Lục Nhãn (Lục Nhãn giữ nguyên = 1). Sau cân bằng: chênh lệch so với Lục Nhãn trong ±1,4% máu; khoảng tỉ lệ thắng cao–thấp giảm từ 69 xuống ~30 điểm, đa số bóng 46–55%.
- Vì sức mạnh đã ngang nhau, mọi bóng S cùng giá với Lục Nhãn: 460 vàng (trước 420–480).

## Đấu Trường – Đại Chiến Pha Lê: sửa Trạm Năng Lượng, tăng sức Hắc Ảnh / Ký Sinh / Móc Câu
- Trạm Năng Lượng (bậc A): bỏ vùng hồi máu cả nhóm (gần như hồi liên tục). Giờ: hồi 15% máu cho bản thân + dựng 1 trạm (trạm mới thay trạm cũ) – đồng minh đứng gần trạm đánh nhanh hơn 40% (dấu ⚡).
- Kiếm Sĩ Hắc Ảnh: mỗi nhát trong 10 nhát chém lan thêm 1 địch gần đó (60%).
- Ký Sinh Trùng: bắn 1 con ký sinh bay vòng cung bám lên bóng địch; con ký sinh tự nhảy sang bóng địch lân cận (trong tầm 140) – bóng nhiễm đầu lan 2 lần, đời sau lan 1 lần (tối đa 5 bóng, đời sau hút 80%). Bóng nhiễm bị làm chậm, hút máu về cho Ký Sinh Trùng, có ký sinh bò trên người & phủ xanh.
- Móc Câu Nảy Tường: Móc Câu Phản Xạ nảy qua lại giữa các địch và mặt đất 4 lần, mỗi lần trúng gây choáng (trúng lại cùng địch 45%), nhát cuối giật mục tiêu và nện hố; xích sắt zigzag, tia lửa, mỏ neo.
- Kiểm tra cân bằng: sát thương nhóm (6 bóng) Hắc Ảnh 1061→1696, Ký Sinh 398→1597, Móc Câu ≈ trung vị bậc S; tỉ lệ thắng tay đôi Móc Câu 41%→76%, Hắc Ảnh 73%, Ký Sinh 72%.

## Đấu Trường – Sửa lỗi đứng game ở Đại Chiến Pha Lê
- Sửa: Ma Vương Slime triệu hồi lính làm đứng cả trận (hiệu ứng cổng nước vẽ vòng tròn bán kính âm ở khung hình đầu).
- Bảo vệ vòng lặp: lỗi trong một khung hình chỉ bị bỏ qua, trận vẫn chạy tiếp. Đã chạy thử trực tiếp cả 25 tuyệt kỹ bậc S.

## Đấu Trường – Giảm nóng máy
- Đại Chiến Pha Lê giới hạn khung hình: Tự động trên điện thoại 30 khung/giây (độ nét tối đa 1,5x), Cao 60, Thấp 30. Màn chờ / tạm dừng / hết trận chỉ vẽ 12 khung/giây. Đo trên giả lập điện thoại: CPU bận ~97% → ~33% (Tự động), ~18% (Thấp).
- Khi mở Đại Chiến Pha Lê, vòng lặp game chính và hoạt ảnh Sảnh phía sau tạm nghỉ.
- Game chính: màn 90–144Hz chỉ vẽ tối đa ~60 khung/giây; chọn Đồ hoạ Thấp thì 30 khung/giây.
- Đã kiểm tra: chơi với bạn, vàng và kinh nghiệm hai bên tăng như nhau (độ khó không ảnh hưởng).

## Đấu Trường – Đại Chiến Pha Lê: hiệu ứng hoành tráng cho mọi bóng S + chế độ máy yếu
- Mọi bóng S có lớp hiệu ứng riêng (chỉ hình ảnh, sát thương giữ nguyên): Lãnh Địa hiện miếu thờ đỏ + chém xuyên màn hình; Siêu Tân Tinh có mặt trời nhỏ trên đầu & vũng nham thạch; Phượng Hoàng dang cánh lửa, tái sinh có cột lửa; Cuồng Phong mây đen mưa & sét đánh tạo hố; Tường Băng phủ băng nhọn, tường vỡ vụn khi tan; Xoáy Tinh Vân hút đá vụn; Đảo Trọng Trường nghiêng màn hình, đá bay lên rồi nện hố rộng; Gậy Như Ý dài vàng óng xé rãnh, phân thân hiện từ mây; Lửa Thanh Tẩy cột sáng & vòng phù văn; Lãnh Địa Khép Kín vòng tím co lại; Cửu Vĩ Hồ xoè 9 đuôi; Kiếm Sĩ Hắc Ảnh tối màn hình + chém chéo xanh–đỏ; Ma Vương Slime cổng nước; Túi Bảo Bối vẽ riêng từng món (cửa, đèn pin, chong chóng, súng hơi); Tia Nghịch Đảo gương vỡ; Đảo Nghịch đảo màu màn hình + dấu “?”; Ký Sinh/Slime vũng nhầy; Móc Câu xích sắt & mỏ neo nện hố.
- Nút 🎨 Đồ hoạ: Tự động / Cao / Thấp (lưu lại). Tự động: nếu máy chạy dưới ~38 khung hình/giây trong 3 giây thì tự chuyển Thấp. Thấp: độ phân giải 1x, bỏ mây/chim/ánh đèn/tiền cảnh, hạt còn 1/3, vết đất đơn giản, bỏ hiệu ứng trang trí nặng. Dùng được cả khi chơi với bạn.

## Đấu Trường – Đại Chiến Pha Lê: chiêu bậc S hoành tráng hơn, phá mặt đường
- Lục Nhãn (Gojo): tụ Hách 🔵 × Thương 🔴 hợp nhất thành quả cầu tím Hư Thức khổng lồ (vòng xanh–đỏ quay quanh), phóng thẳng xuyên qua mọi bóng địch, xé mặt đường thành rãnh nứt tím phát sáng; chớp tím & rung màn hình.
- Mặt đường bị phá rồi tự liền sau vài giây (đốm sáng xanh chạy dọc vết): Kamehameha để lại vệt cháy (tia dày hơn, có quả cầu tụ khí), Titan dậm đất thành hố, thiên thạch Nhật Thực/Thiên Thạch tạo miệng hố, Nữ Kiếm Hồng Quang lướt để lại vết chém, Lãnh Địa để lại vết chém dưới đất.
- Mọi chiêu bậc S: chớp màn hình theo màu chiêu + 2 vòng sóng lớn + nhiều hạt hơn.

## Đấu Trường – Đại Chiến Pha Lê: bóng S mạnh tốn thêm vàng
- Giá gọi bóng S (mặc định 420): Hoá Thân Khổng Lồ 480 · Lục Nhãn, Nữ Kiếm Hồng Quang, Nghịch Đảo Nhân Quả 460 · Ma Vương Slime, Tề Thiên 450 · Kiếm Sĩ Hắc Ảnh, Ký Sinh Trùng, Phượng Hoàng, Cửu Vĩ Hồ 440 (theo tỉ lệ thắng tay đôi). Áp dụng cả máy & chơi với bạn; giá hiện đúng trên thẻ.

## Đấu Trường – Đại Chiến Pha Lê: thành mới, hoạt ảnh bóng, cân bằng mọi bậc
- Thành ta: lâu đài đá 2 tháp mái nhọn (màu mái theo bậc), cờ bay, cổng song sắt, đuốc lập loè, vòng phù văn (bậc A+), mái vàng (bậc S), súng gác trên tháp. Thành địch: pháo đài công nghệ bệ lục giác, 2 trụ năng lượng có vòng sáng, lò phản ứng, khiên năng lượng, đèn ăng-ten, bảng hologram. Hư hại: nứt dưới 50% máu, khói dưới 25%.
- Bóng to hơn ~15%, nảy khi lăn, bẹp khi va chạm, chớp trắng khi trúng đòn, vỡ mảnh + chớp sáng khi bị hạ. Tiền cảnh khu neon: thùng hàng kim loại có thanh chéo/đinh tán, ống dẫn có vòng đèn phát sáng.
- Cân bằng trong từng bậc: D/C/B dùng chỉ số trung bình của bậc (đấu vòng tròn chênh lệch máu còn ±2%). A/S: chỉ số gốc & hồi chiêu theo bậc, hệ số chiêu riêng chỉnh theo cả đấu tay đôi lẫn đánh đông (bóng đánh lan yếu tay đôi nhưng mạnh khi đông). Hoá Thân Khổng Lồ giảm (×1,25 sát thương, 4 giây, hồi 10%), Phượng Hoàng tái sinh 30%.

## Đấu Trường – Đại Chiến Pha Lê: tiến hoá đều 2 bên, giữ đúng đội hình đã chọn
- Sửa lỗi chơi với bạn: hệ số độ khó (chỉ dành cho máy) bị áp nhầm cho người vào phòng → vàng & kinh nghiệm 2 bên lệch. Nay khi chơi với bạn 2 bên luôn bằng nhau.
- Đấu máy: kinh nghiệm 2 bên luôn như nhau (tiến hoá đều); độ khó chỉ ảnh hưởng vàng & tốc độ ra quân của máy. Mô phỏng: Dễ ~83% · Thường ~44% · Khó ~17%.
- Sửa lỗi bấm "Chơi với bạn" hoặc "Đấu lại" thì đội hình đã chọn bị bốc lại ngẫu nhiên.
- Độ khó chỉ hiện khi bấm "⚔ Đấu máy" (bảng Dễ/Thường/Khó có mô tả); chơi với bạn không còn thấy độ khó. Sửa ô "Đội 1 ✓" hiện như đang dùng khi chưa lưu đội nào.

## Đấu Trường – Đại Chiến Pha Lê: cân bằng bậc D & C
- Trước: bóng D/C dùng chỉ số gốc của Đấu Trường (nơi kỹ năng riêng bù chỉ số) nên chênh lệch lớn trong minigame (D: Tân Binh 100% – Học Viên Pháp Sư 0%; C: Tia Sét Vàng 100% – Thợ Săn Sấm Sét 11%).
- Nay mọi bóng cùng bậc D/C dùng chỉ số trung bình của bậc (máu, sát thương, tốc độ, hồi chiêu 7 giây). Đấu vòng tròn 1v1: chênh lệch máu còn lại trong ±2% ở mọi cặp.

## Đấu Trường – Đại Chiến Pha Lê: 💾 lưu đội hình
- Màn chọn đội hình có 3 ô "Đội 1/2/3": 💾 lưu đội hình đang chọn, bấm đội đã lưu để dùng (đánh dấu ✓, lần sau mở tự nạp đội đó). 🎲 Bốc lại quay về bốc ngẫu nhiên mỗi trận.
- Bóng trong đội đã lưu mà không còn sở hữu thì ô đó tự thay bằng bóng ngẫu nhiên cùng bậc. Đội hình lưu trên máy.

## Đấu Trường – Đại Chiến Pha Lê: nền nhiều lớp có chiều sâu
- Nền chia 5 lớp trôi theo camera (parallax): trời · xa (0,25) · giữa (0,55) · mặt đất · tiền cảnh (1,2).
- Trời đổi dần từ hoàng hôn (mặt trời, tia nắng, mây trôi, đàn chim) sang đêm (sao lấp lánh, cực quang, đèn pha quét trời) theo vị trí camera.
- Phía thành ta: núi tuyết, lâu đài xa có cửa sổ sáng, cầu dẫn nước có dây leo & hoa, tượng đổ, cây bách, đèn lồng lập loè, đom đóm, hoa trên cỏ. Giữa sân: đảo đá bay có pha lê, hố xoáy, mảnh pha lê cắm đất. Phía thành địch: thành phố neon nhiều tầng, tháp đèn hiệu, cầu treo, cột đèn neon, biển hiệu nhấp nháy, vũng nước phản chiếu.
- Tiền cảnh: bụi cỏ, đá, ống neon, thùng hàng trôi nhanh hơn ở mép dưới.

## Đấu Trường – Đại Chiến Pha Lê: đội hình ngẫu nhiên mỗi trận, cân sát thương bóng S
- Mỗi trận đội hình của bạn được bốc ngẫu nhiên trong bóng đã sở hữu (vẫn bấm ô để đổi, 🎲 Bốc lại); máy cũng bốc ngẫu nhiên 5 bóng và giữ nguyên cả trận. Đội hình máy chạy ngầm, không hiển thị.
- Bậc S đánh mạnh hơn 12%. Sát thương chiêu của 25 bóng S được cân lại theo phép đo cùng tình huống (đa số trong khoảng 930–1.800, trung vị ~1.360; trước: 18–5.600). Tường Băng gây thêm sát thương khi dựng; slime con của Vua Slime mạnh hơn.

## Đấu Trường – Đại Chiến Pha Lê: chiêu riêng cho từng bóng bậc A & S
- 43 bóng A/S mỗi bóng một chiêu riêng dựa trên tuyệt kỹ gốc: tia Kamehameha, Lãnh Địa chém, Getsuga (sóng kiếm khí), Tường Băng chặn đường, Xoáy Tinh Vân/Lỗ Đen hút địch, Hoá Thân Khổng Lồ (hiện hình Titan như Đấu Trường, to ×1,9) dậm đất, Phân Thân (Tề Thiên, Hư Ảnh), Slime tách đôi, Ma Vương triệu hồi, Phượng Hoàng tái sinh 1 lần, Nhật Thực tối trời + thiên thạch, Bumerang quay về, Hồ Hoả tự đuổi, Xúc tu Kraken, Cổng dịch chuyển, Rối dây (đi lùi), Đảo trọng trường (nhấc rồi dập), Trạm hồi máu, Mèo Máy rút bảo bối ngẫu nhiên…
- Trạng thái mới trên bóng: choáng/đóng băng, chậm, bỏng, giảm sát thương, rối loạn, khổng lồ; tên chiêu hiện ✦ trên đầu bóng (không chồng nhau).
- Chơi với bạn: ảnh chụp trận gửi kèm trạng thái & phân thân để 2 máy thấy giống nhau.

## Đấu Trường – Đại Chiến Pha Lê: Mưa Sao Băng hồi chậm hơn
- Hồi chiêu Mưa Sao Băng 40 → 75 giây; lần dùng đầu tiên từ giây 30 (trước: giây 12). Áp dụng cho cả người chơi và máy.

## Đấu Trường – Đại Chiến Pha Lê: màn chọn đội hình, lên bậc S kịp, bão nhẹ
- Màn mở đầu thay bằng "⚔ Chọn đội hình": 5 ô D/C/B/A/S, bấm ô để chọn bóng đã sở hữu cho từng bậc (lưu lại cho trận sau); độ khó, Đấu máy / Chơi với bạn / Về Sảnh; luật chơi gọn trong nút ❓.
- Tiến hoá nhanh hơn (kinh nghiệm 280/650/1.150/1.800, +4/giây) → bậc S khoảng phút 2,5.
- Bão Pha Lê từ phút 9 (trước: phút 5), rút nhẹ 3 máu/giây tăng chậm – chỉ là chốt chặn trận quá dài.
- "Đà tiến quân": bóng càng tiến xa khỏi thành mình đánh càng mạnh (tối đa +35% sát thành địch) để trận ngã ngũ bằng giao tranh, không phải bằng bão.
- Máu Pha Lê tăng ít theo bậc (1.100 → 1.700). Độ khó chỉnh lại: Dễ ~85% · Thường ~70% · Khó ~15–25% (mô phỏng người chơi khá).

## Đấu Trường – Đại Chiến Pha Lê: cân bằng độ khó
- Máy chọn quân hợp lý: ưu tiên bóng bậc cao nhất, chưa đủ tiền thì để dành, chỉ gọi bóng rẻ khi bị ép; tiến hoá ngay khi đủ.
- Độ khó = vàng/kinh nghiệm × tốc độ ra quân của máy: Dễ 0,92 × chậm 10% · Thường 1,1 × nhanh 10% · Khó 1,5 × nhanh 30%.
- Súng gác giảm sát thương (cấp 3 bậc S từ ~84 xuống ~37/giây) để bên thủ không bất khả xâm phạm.
- Mô phỏng 20–40 trận/mức với người chơi khá: Dễ ~80% thắng · Thường ~67% · Khó ~20%.

## Đấu Trường – Đại Chiến Pha Lê: Pha Lê chỉ mất máu khi thật sự bị đánh
- Sửa lỗi tuyệt kỹ của bóng cận chiến trừ máu thành khi còn cách 90px: giờ phải chạm thành; bóng đánh xa bắn viên đạn lớn bay tới Pha Lê.
- Bão Pha Lê (từ phút 5) có báo trước 20 giây, sét đánh xuống 2 Pha Lê mỗi 1,2 giây kèm số máu mất.
- Đạn to và sáng hơn để thấy rõ bóng đánh xa đang bắn.

## Đấu Trường – Đại Chiến Pha Lê: sửa bóng đứng yên, chat luôn hiện
- Sửa lỗi bóng xếp hàng một rồi đứng yên (chỉ bóng đầu đánh thành): bóng chỉ dàn hàng khi có địch ngay phía trước, đường trống thì đi xuyên qua đồng đội và cùng đánh thành.
- Nút 💬 chat luôn hiện; khi đấu máy, máy trả lời lại bằng câu ngẫu nhiên. Enter để gửi.

## Đấu Trường – Đại Chiến Pha Lê: 👥 Chơi với bạn (1v1) + chat trong trận
- Màn giới thiệu có "👥 Chơi với bạn": Tạo phòng (mã PL-xxx, sao chép lời mời kèm link ?pl=xxx mở thẳng phòng) hoặc nhập mã để vào phòng. Chủ phòng bên trái, bạn bên phải; mỗi người dùng bộ bóng của chính mình.
- Chủ phòng chạy trận và gửi ảnh chụp ~6 lần/giây; người vào phòng gửi lệnh (gọi bóng, tiến hoá, sao băng, súng gác) có số thứ tự, tự mô phỏng giữa các ảnh chụp cho mượt.
- 💬 Chat nhanh trong trận: 6 câu mẫu + ô gõ (60 ký tự), hiện bong bóng tên người gửi.
- Đối thủ rời trận → bạn thắng; "Đấu lại" mở ván mới cùng người bạn. Khi chơi với bạn không có tạm dừng/×2. Thưởng dùng chung lượt thưởng ngày.

## Đấu Trường – Đại Chiến Pha Lê: sửa không bấm được Bắt đầu trên điện thoại cầm dọc
- Khung giới thiệu quá cao khi game xoay ngang nên nút Bắt đầu/Về Sảnh bị đẩy ra ngoài màn hình. Khung gọn lại, cuộn được, nút đặt ngay dưới độ khó (luật chơi xuống cuối).

## Đấu Trường – Minigame mới ⚔ Đại Chiến Pha Lê (bản đấu máy)
- Nút "⚔ ĐẠI CHIẾN PHA LÊ" ở Sảnh. Hai Pha Lê Thành Trì đối đầu trên đường dài gấp 3 màn hình (camera vuốt ngang, bản đồ thu nhỏ, mũi tên chỉ thành ngoài màn hình).
- Gọi quả cầu thật trong game (bậc D→S, mỗi bậc lấy bóng đã sở hữu nhiều sao nhất, chưa có thì mượn tạm), xếp hàng ra quân tối đa 5; bóng tự lăn, va chạm nảy lùi, tung tuyệt kỹ; bóng pháp sư/xạ thủ đứng sau bắn xa.
- Hạ bóng địch được vàng & kinh nghiệm → Tiến hoá D→S (Pha Lê đổi hình, mở bóng bậc cao). Mưa Sao Băng (hồi 40s), Súng gác 3 cấp. Độ khó Dễ/Thường/Khó, tạm dừng, tốc độ ×2; Bão Pha Lê từ phút 5 để trận luôn kết thúc.
- Điện thoại cầm dọc: tự xoay ngang. Thưởng: thắng 120+ Vàng, thua 20 Vàng, tối đa 10 lượt thưởng/ngày.
- Mô phỏng được viết tách riêng (mọi hành động qua dcAct) để bước sau nối 1v1 người thật; nút chat hiện trong minigame khi đang ở phòng trực tuyến.

## Đấu Trường – Binh Trưởng Dây Móc: bền hơn khi đánh đông người
- Đang móc dây kẹp tường: nhận ít hơn 50% sát thương; đang đu dây di chuyển: nhận ít hơn 15% sát thương.
- Sát thương ép tường 32 → 28 để 1v1 không quá mạnh.
- Mô phỏng: 1v1 bậc S 58% · 2v2 55% · 4v4 47% (trước: 38%).

## Đấu Trường – Binh Trưởng Dây Móc: chiêu mới Móc Câu Ép Tường
- Bỏ "Song Móc Xoáy Lưng" (3 nhát chém chí mạng sau lưng, sát thương quá cao). Chiêu mới: móc dây ghim vào bức tường phía sau đối thủ rồi kéo dây lao tới kẹp đối thủ vào tường – chỉ gây sát thương khi đập tường (32 + choáng 0,6 giây); tuột móc sau 0,9 giây thì không gây sát thương.
- Mô phỏng 1v1 bậc S: Binh Trưởng 68–74% → 57%.

## Đấu Trường – Chiến Binh Hoá Khổng Lồ & Ma Vương Slime Lam
- Khổng Lồ: hoá thân từ giây 10 (trước: 15), chiêu được giữ tới mốc này thay vì phí vào cú Đấm Liều; 2 giây trước khi hoá thân bóng rung lắc, nhá sáng, vòng sét quay + đếm ngược "Hoá thân sau …s" và vùng khổng lồ sẽ chiếm; lúc hoá thân có cột sét, sóng xung kích, đá vụn, chữ "HOÁ THÂN!".
- Ma Vương Slime Lam: nuốt sức mạnh bóng triệu hồi bị hạ → kỹ năng ×2 (trước: ×1,2).
- Mô phỏng 1v1 bậc S: Khổng Lồ 62% → 72%, Ma Vương 68% → 82%.

## Đấu Trường – nút ⚔ Ghép tiếp thay cho "Chơi Lại" trùng
- Bỏ nút "↺ Chơi Lại" trùng với "↺ Đấu Lại"; thay bằng "⚔ Ghép tiếp": ghép trận mới hoàn toàn (máy mới, loạt 3 ván mới) – giống "Tiếp tục ghép" ở Xếp Hạng.
- Màn hình kết quả Xếp Hạng bỏ nút "Tiếp tục ghép" lặp ở hàng dưới.

## Đấu Trường – Phòng Chờ: chế độ Ngẫu nhiên hiện 🎲, bấm Chọn bóng mở ngay danh sách
- Chế độ 🎲 Ngẫu nhiên · 3 ván: mọi ô cả 2 đội hiện "🎲 Bóng ngẫu nhiên" (bóng được bốc mỗi ván).
- Chế độ 🎯 Chọn bóng: bấm nút là mở ngay danh sách bóng của bạn; bấm ô máy để chọn bóng cho máy.

## Đấu Trường – Phòng Chờ gọn, nút Sẵn sàng / Bắt đầu luôn trong tầm mắt (2026-12-02)
- Nút ✅ Sẵn sàng và ⚔ Bắt đầu trận (cỡ vừa) được ghim ở cuối màn hình (ngay trên thanh menu), kèm 1 dòng nhắc ngắn – không cần lướt.
- Bớt chữ:
  - bỏ đoạn hướng dẫn dài;
  - nút chế độ chỉ còn "🎲 Ngẫu nhiên · 3 ván" / "🎯 Chọn bóng";
  - ô Bổ trợ ở Phòng Chờ gọn (ẩn mô tả);
  - ô máy bỏ "luôn sẵn sàng", ô của bạn bỏ dòng "Đã chọn …";
  - bỏ thông báo thừa khi vào Phòng Chờ.
- Thông báo nổi trong Phòng Chờ hiện phía trên thanh nút, không che nút.

## Đấu Trường – chọn bóng bằng cách bấm ô (2026-12-02)
- Phòng Chờ đấu máy, chế độ 🎯 Chọn bóng: bỏ dòng "Bóng của bạn / Đổi bóng". Giờ bấm vào **ô bóng của bạn** để mở danh sách đổi bóng; bấm vào **ô máy** để chọn bóng cho máy (máy dùng được mọi bóng).
- Bóng đã chọn cho máy được giữ nguyên khi bạn đổi bóng của mình; đổi chế độ 1v1/2v2… hoặc vào lại Chơi Ngay thì máy chọn lại ngẫu nhiên.
- Chế độ 🎲 Bóng ngẫu nhiên: bấm ô thì nhắc chuyển sang 🎯 Chọn bóng nếu muốn tự chọn.

## Đấu Trường – mua Mảnh Vạn Năng bằng Tinh Tú (2026-12-02)
- Cửa Hàng › Chợ Mảnh: mục 🌟 Mảnh Vạn Năng ở đầu, gói ×5 = 300 ⭐ và ×25 = 1.500 ⭐ (60 ⭐/mảnh), mua không giới hạn.

## Đấu Trường – chat dùng được cả khi đang đấu (2026-12-02)
- Nút 💬 chat nằm trên các màn quay bậc, chọn bóng, VS và kết quả, nên chat được suốt trận ở mọi phòng trực tuyến: phòng bạn bè, Hỗn Chiến, Xếp Hạng 1v1, Xếp Hạng Đôi (trước bị các màn này che mất).

## Đấu Trường – Phòng Chờ đấu máy 2 chế độ, Chơi Ngay vào Phòng Chờ, Bổ trợ 3 ô (2026-12-02)
- **Chơi Ngay** vào Phòng Chờ trước (chọn chế độ, bổ trợ, rồi ✅ Sẵn sàng → Bắt đầu).
- Phòng Chờ đấu máy có 2 chế độ (game nhớ lựa chọn):
  - 🎲 **Bóng ngẫu nhiên:** loạt 3 ván, mỗi ván bốc 1 bậc và chọn 1 trong 4 bóng;
  - 🎯 **Chọn bóng:** dòng "Bóng của bạn" kèm nút **Đổi bóng** (chuyển sang chế độ này thì bảng chọn tự mở), đấu 1 trận với máy cùng bậc.
- **🎒 Bổ trợ cho trận** làm lại thành 3 ô đều nhau (Thẻ Bùa · Bình Hồi Sinh · Đá Đổi Hệ): biểu tượng, số lượng, công dụng, công tắc bật/tắt hoặc nút "Đổi ngay". Hiện ở Phòng Chờ đấu máy và màn chọn bóng (bản gọn).
- Màn chọn bóng cho phép cuộn khi màn hình thấp.

## Đấu Trường – thanh 🎒 Bổ trợ ở màn chọn bóng (2026-12-02)
- Màn chọn bóng mỗi ván đấu với máy có thanh **🎒 Bổ trợ**:
  - tick Thẻ Bùa / Bình Hồi Sinh (hiện số đang có) để dùng cho ván đó;
  - nút 🔮 Đá Đổi Hệ "Đổi 4 lựa chọn".
- Đá Đổi Hệ dùng được ở mọi loạt đấu máy (trước chỉ Xếp Hạng với máy).
- Sửa lỗi: sau khi chơi Xếp Hạng với máy, các ván đấu máy thường không dùng Thẻ Bùa / Bình Hồi Sinh.
- Cửa Hàng › Bổ Trợ Chiến Thuật: phần bật/tắt gọn gàng, kèm hướng dẫn "Dùng ở đâu?".

## Đấu Trường – chấm đỏ nhắc nâng sao (2026-12-02)
- Bóng đủ điều kiện nâng sao ngay (đủ mảnh riêng + Mảnh Vạn Năng, Lõi, Đá, Vàng) được nhắc ở 3 chỗ:
  - nút **Kho Bóng** ở thanh dưới: chấm đỏ kèm số bóng nâng được;
  - thẻ bóng trong Kho Bóng: chấm đỏ ⬆ nhấp nháy, và các bóng này được xếp lên đầu danh sách;
  - nút "Nâng sao" trong thẻ chi tiết bóng.
- Nâng sao xong, hoặc hết tài nguyên, thì chấm tự tắt.

## Đấu Trường – giá mảnh bóng A (2026-12-02)
- Chợ Mảnh: gói 5 mảnh bóng A 400 → **560 Vàng** (giữ tỉ lệ ⅔ giá bóng S; 6 gói = 30 mảnh ≈ 3.360 Vàng mở khoá 1 bóng A).

## Đấu Trường – hình mảnh của từng bóng, giá mảnh S (2026-12-02)
- **Hình mảnh riêng cho từng bóng:** viên pha lê vỡ chứa chân dung bóng, viền theo màu bậc, huy hiệu bậc ở góc. Mảnh Vạn Năng là viên pha lê cầu vồng. Hiện ở Chợ Mảnh, Túi Đồ › Mảnh bóng và thẻ bóng (Nâng sao).
- **Chợ Mảnh:** gói 5 mảnh bóng S 600 → **840 Vàng** (6 gói = 30 mảnh ≈ 5.040 Vàng là mở khoá 1 bóng S).

## Đấu Trường – Mảnh Vạn Năng, Chợ Mảnh không giới hạn (2026-12-02)
- **🌟 Mảnh Vạn Năng:** quay trùng bóng đã có (kể cả bóng 5★) → nhận Mảnh Vạn Năng (S 20 · A 16 · B 12 · C 10 · D 8), dùng nâng sao cho **bóng nào cũng được**.
- Nâng sao dùng mảnh riêng của bóng trước, thiếu bao nhiêu thì bù bằng Mảnh Vạn Năng. Thẻ bóng ghi rõ "🧩 riêng + 🌟 vạn năng".
- **Chợ Mảnh** vẫn bán mảnh riêng của đúng bóng đó (để mở khoá hoặc nâng sao bóng đó); **mua không giới hạn lượt**.
- Mở khoá bóng bậc S bằng mảnh: 40 → **30 mảnh**.
- Túi Đồ › Mảnh: thêm dòng 🌟 Mảnh Vạn Năng ở đầu danh sách.

## Đấu Trường – mảnh nâng sao từ bóng trùng gấp đôi (2026-12-02)
- Quay trúng bóng đã có: S 10 → **20** · A 8 → **16** · B 6 → **12** · C 5 → **10** · D 4 → **8** mảnh (bù cho Vòng Quay ít ra trùng hơn).

## Đấu Trường – Rùa Huyền Vũ mọc giáp mỗi 7 giây (2026-12-02)
- Rùa Huyền Vũ: mai mọc thêm 1 tấm giáp mỗi **7 giây** (trước 10 giây); vẫn bắt đầu 2 tấm, tối đa 3.
- Mô phỏng 1v1 với bậc D: tỉ lệ thắng trung bình ≈ 42%.

## Đấu Trường – Vòng Quay ít ra trùng hơn (2026-12-02)
- Tỉ lệ ra từng bậc giữ nguyên (S 5% · A 10% · B 20% · C 30% · D 35%, quay 10 riêng), nhưng trong cùng bậc **bóng chưa có dễ ra gấp 3 lần** bóng đã có. Áp dụng cho cả Bảo Hiểm bậc S và lượt bảo đảm bậc A khi quay 10.
- Quay 10: bóng vừa ra trong lượt đó coi như đã có → ít ra trùng ngay trong cùng một lần quay.
- Mô phỏng tỉ lệ ra trùng (trước → sau):
  - Đã có 25% số bóng: 26% → 10%
  - Đã có 50%: 51% → 26%
  - Đã có 80%: 82% → 60%

## Đấu Trường – cân bằng theo đấu vòng tròn trong bậc (2026-12-01)
- Phượng Hoàng Bất Diệt: sức mạnh sau tái sinh ×3 → ×2,2.
- Binh Trưởng Dây Móc: mỗi nhát móc 26 → 21 sát thương.
- Nhật Thực Thiên Thạch: máu 335 → 370, va chạm 14 → 15.
- Vua Nguyền Hồn: hồi chiêu 10,5 → 9 giây.
- Thu Hẹp Lãnh Địa: máu 330 → 360, hồi chiêu 8 → 7 giây.
- Tân Binh Khiên Chắn: máu 315 → 340.
- Rùa Huyền Vũ: máu 240 → 265.
- Nữ Kiếm Khăn Đỏ: máu 330 → 370.
- Đấu vòng tròn 10 trận/cặp, tỉ lệ thắng trung bình trong bậc (trước → sau):
  - Nhật Thực 32% → 56%
  - Vua Nguyền Hồn 34% → 58%
  - Thu Hẹp Lãnh Địa 35% → 63%
  - Nữ Kiếm Khăn Đỏ 32% → 56%
  - Binh Trưởng Dây Móc 85% → 72%
  - Phượng Hoàng Bất Diệt 92% → 89%
  - Tân Binh Khiên Chắn 30% → 35%
  - Rùa Huyền Vũ 31% → 36%

## Đấu Trường – cân bằng Ma Vương Slime Lam (2026-12-01)
- Máu 380 → 330 · nhát chém Kiếm Linh Khí 10 → 8 · nuốt sức mạnh bóng triệu hồi ×1,5 → ×1,2.
- Bóng triệu hồi có **80 máu cố định** (trước 35% máu gốc).
- Khắc chế Vua Slime: lửa Phượng Hoàng +35% (trước +45%) · Ban Phước Thánh Quang ×2,4 (trước ×2,2).
- Mô phỏng 1v1:
  - Ma Vương Slime Lam thắng trung bình bậc S 86% → 63%, bậc A 99% → 96%.
  - Đấu Vua Slime theo bóng triệu hồi: Phượng Hoàng 55% · Bóng Tối 42% · Thánh Quang 63% (≈ 50/50 trong sai số).

## Đấu Trường – Ma Vương Slime Lam: mọi bóng triệu hồi đều ≈ 50/50 với Vua Slime (2026-12-01)
- **Ma Vương Bóng Tối (đen):** hút 15% sát thương với mọi đối thủ; khi đánh Vua Slime hút tới 70%.
- **Hộ Vệ Thánh Quang (trắng):** hồi 6 máu và lá chắn 6, thêm **Giáp Thánh** (mỗi đòn nhận giảm thẳng 3 sát thương, 6,5 giây) cho mình và chủ nhân. Được ban phước thì đánh Vua Slime mạnh gấp 2,2.
- Mô phỏng 120 trận Ma Vương Slime Lam vs Vua Slime theo bóng triệu hồi: Phượng Hoàng 53% · Bóng Tối 48% · Thánh Quang 57%.

## Đấu Trường – vai mới cho 3 bóng triệu hồi của Ma Vương Slime Lam (2026-12-01)
- **Rồng Phượng Hoàng Lửa** là bóng duy nhất khắc chế Vua Slime: đòn của rồng gây thêm 45% sát thương lên slime, và slime trúng đòn không tách được.
  - Mô phỏng 160 trận: Ma Vương (khi gọi ra Phượng Hoàng) đấu Vua Slime ≈ 50/50.
- **Ma Vương Bóng Tối (đen):** bỏ khắc chế slime, thêm Siêu Hút Máu – hồi 15% sát thương gây ra; là bóng triệu hồi thì chủ nhân cũng được hồi thêm một nửa lượng đó. Lãnh Địa Hắc Ám hút lại toàn bộ lượng máu rút được.
- **Hộ Vệ Thánh Quang (trắng):** bỏ khắc chế slime; mỗi 6 giây hồi 6 máu và tạo lá chắn giáp 6 cho mình và đồng minh trong 240px (chủ nhân).
- Hút máu không còn bị nhân thêm ×1,5 khi Ma Vương Slime Lam nuốt sức mạnh bóng triệu hồi.

## Đấu Trường – Vua Slime lớn lại nhanh hơn (2026-12-01)
- Slime con lớn lại sau **4 giây** (trước 5 giây).
- Mô phỏng 1v1 với bậc S: tỉ lệ thắng trung bình của Vua Slime 73% → 86%. Đổi Trọng Lực 0% → 70%, Ma Vương Slime Lam 40% → 95%; Thánh Hỏa Thanh Tẩy và Thu Hẹp Lãnh Địa vẫn 0%.

## Đấu Trường – Vua Slime: Thân Phân Tán (2026-12-01)
- Vua Slime thêm **Thân Phân Tán**: slime con nhận sát thương kỹ năng và thiêu đốt theo kích thước của nó (½ thân → ½ sát thương, tối thiểu 30%). Đòn diện rộng trúng cả đàn không còn nhân lên theo số slime; va chạm giữ nguyên.
- Mô phỏng 1v1 với bậc S, tỉ lệ thắng của Vua Slime (trước → sau):
  - Kiếm Sĩ Hắc Ảnh 20% → 70%
  - Tinh Vân 5% → 60%
  - Ma Vương Slime Lam 15% → 40%
  - Trung bình 62% → 73%
- Còn 3 kèo khắc cứng vẫn rất khó: Thánh Hỏa Thanh Tẩy, Thu Hẹp Lãnh Địa, Đổi Trọng Lực.

## Đấu Trường – Rùa Huyền Vũ mọc giáp chậm hơn (2026-12-01)
- Rùa Huyền Vũ: mai mọc thêm 1 tấm giáp mỗi **10 giây** (trước 4 giây); vẫn bắt đầu với 2 tấm, tối đa 3.
- Mô phỏng 1v1 với các bóng bậc D: tỉ lệ thắng trung bình 52% → 33%. Các kèo trước đây không đánh nổi (100%) giảm còn: Ironclad 95%, Lee 85%, Rubber 80%, Naofumi 70%, Scarab 30%.

## Đấu Trường – loạt 3 ván mọi chế độ, cuộn Nhiệm vụ, cân bằng Slime, mời lại bạn bè (2026-12-01)
- **Loạt 3 ván ở mọi chế độ.** Chơi Ngay với máy, Phòng Chờ đấu máy (1v1 / 2v2 / 4v4 / Hỗn Chiến) và Hỗn Chiến phòng bạn bè: bốc 3 bậc, mỗi ván chọn 1 trong 4 bóng cùng bậc.
  - Đấu đội: thắng 2 ván là thắng loạt.
  - Hỗn Chiến: đấu tối đa 3 ván, ai thắng nhiều ván nhất thắng loạt. Bằng số ván thắng thì người thắng ván gần nhất trong số đó thắng.
  - Đấu với máy: mỗi ván đều nhận Vàng như một trận thường.
- **Màn VS nhiều bóng** (4v4, Hỗn Chiến): xếp lưới 2 cột để vừa màn hình điện thoại.
- **Nhiệm vụ:** danh sách cuộn dọc có thanh cuộn và gợi ý "⬇ Lướt xuống". Vị trí cuộn được giữ nguyên sau khi nhận thưởng; mỗi dòng nhiệm vụ gọn hơn.
- **Cân bằng Slime.**
  - Vua Slime: máu 180 → 170, sát thương 11 → 10, slime con lớn lại sau 5 giây (trước 4 giây).
  - Khắc chế của bóng triệu hồi của Ma Vương Slime Lam lên Vua Slime:
    - Lửa: sát thương ×1,5 → ×1,1, chỉ chặn tách đôi 30% số đòn (trước chặn mọi đòn).
    - Bóng tối: ×2,3 → ×1,4, Nuốt Hồn từ slime đời 5 (trước đời 3).
    - Thánh quang: ×2 → ×1,25, chặn lớn lại 1,5 giây, tia lan chỉ trúng 2 slime gần nhất với 4 sát thương.
  - Mô phỏng 1v1: Ma Vương thắng Vua Slime 85% → 70%; Vua Slime thắng các bóng S khác trung bình 75% → 61%.
- **Mời bạn bè:** sau 10 giây bạn bè chưa vào phòng thì lời mời tự huỷ và nút đổi thành "📨 Mời lại". Mời lại thì bạn bè nhận thông báo lần nữa.

## Đấu Trường – chủ phòng thoát vẫn đấu tiếp, vào lại phòng, sửa lỗi ghép lại ra trận cũ (2026-12-01)
- Sửa lỗi: đấu xong loạt (Xếp Hạng Đôi / phòng bạn bè), về Phòng Chờ rồi ghép lại thì bị tiếp tục loạt cũ (vào thẳng "Ván 2/3"). Giờ về Phòng Chờ luôn bắt đầu loạt mới từ ván 1.
- Chủ phòng thoát giữa chừng: sau khoảng 3 giây, người chơi còn lại có mã nhỏ nhất tự lên làm chủ phòng mới. Trận và loạt đấu tiếp tục bình thường; nếu đang chọn bóng thì mọi người chọn lại.
- Ai thoát khi đang đấu thì ô của người đó được giữ, bóng vẫn đấu tiếp. Trong 15 phút có thể vào lại: Phòng Đấu → Phòng Bạn Bè → "↩ Vào lại phòng", sẽ nhận lại đúng ô và bóng của mình.
- Màn quay bậc của Xếp Hạng Đôi ghi đúng "Loạt Bo3 Xếp Hạng Đôi".

## Đấu Trường – tối ưu đỡ giật (2026-12-01)
- Đồ hoạ **Tự động**: khi đang đấu mà máy chạy dưới 42 khung/giây, game tự hạ độ phân giải khung đấu (2 → 1,5 → 1,25 → 1) rồi tắt bóng mờ và bớt hạt hiệu ứng. Mượt trở lại lâu thì nâng chất lượng lên dần. Mức đã học được ghi nhớ cho lần sau.
- Cài đặt → 🎨 Đồ hoạ: Tự động / Đẹp (máy mạnh) / Mượt (máy yếu).
- Thanh máu (HUD) chỉ cập nhật khi số liệu thay đổi, giúp trình duyệt bớt tính lại bố cục 12 lần mỗi giây. Khung đấu không bị tạo lại khi kích thước không đổi.
- Đo trên máy giả lập yếu (CPU chậm 4 lần): 4v4 tăng từ 9,5 lên 15 khung/giây, Hỗn Chiến tăng từ 9,8 lên 32,5 khung/giây.

## Đấu Trường – rà lỗi & bỏ phần trùng (2026-12-01)
- Phòng Chờ: bỏ nút "📋 Sao chép lời mời" ở đầu phòng (trùng với nút trong bảng ＋ Mời người chơi).
- Kho Bóng: bộ lọc thứ hai đổi "Tất cả" → "🎴 Mọi bóng" để không trùng với bộ lọc cấp.
- Xếp Hạng Đôi: phòng đội bạn biến mất trước khi vào được ô → tự về lại phòng đôi; phòng đôi không hiện nút đổi/chuyển ô.
- Đã bấm thử mọi nút ở mọi trang (khung điện thoại): không có lỗi.

## Đấu Trường – Xếp Hạng Đôi ghép người thật, đổi chỗ trong phòng, sửa lỗi quay lại trận trước (2026-12-01)
- Sửa lỗi phòng bạn bè (loạt 3 ván): sang ván mới không còn bị nhảy lại cảnh của trận trước (ảnh chụp trận được gắn mã ván, trạng thái phòng xoá dữ liệu ván cũ).
- Xếp Hạng Đôi cùng bạn bè: phòng chỉ hiện bạn + đồng đội; nút **🔎 Ghép trận** tìm đội đôi khác là người thật cùng trình độ (đội có mã phòng lớn hơn chuyển sang phòng kia). Sau 20 giây không có đội người thật → đấu đội máy cùng hạng. Trận nào cũng tính điểm Xếp Hạng Đôi; đấu xong cả đội tự về lại phòng đôi của mình.
- Hệ số sức mạnh của máy chỉ áp cho ô máy (không áp cho đối thủ người thật).
- Phòng bạn bè: nút **🔄 Xin đổi chỗ** trên ô có người – người được xin thấy Đồng ý / Từ chối; từ chối thì người xin nhận thông báo. Ô trống: chuyển sang ngay (chủ phòng cũng chuyển được).

## Đấu Trường – Đấu bạn bè đủ mọi bậc, chat phòng, trận không kéo dài
- Đấu bạn bè: mỗi loạt bốc 3 bậc khác nhau trong S/A/B/C/D; ai chưa có bóng bậc đó thì ván ấy dùng tạm bóng ngẫu nhiên của bậc (không thêm vào tài khoản). Phòng Chờ hiện dòng "Mỗi loạt bốc 3 bậc…" và ai dùng tạm bậc nào. Xếp Hạng giữ luật cũ.
- Khung chat trong phòng: nút 💬 nổi ở góc (kéo di chuyển được, nhớ vị trí), bấm mở / thu gọn, chấm báo tin chưa đọc, biểu cảm nhanh; gửi qua trạng thái phòng.
- Trận không kéo dài: Đột Tử từ giây 60 (trước 90), sát thương +8%/giây (trước 5%); Vòng Độc từ giây 90 – mọi bóng mất 2% máu tối đa/giây, +1,5% mỗi 10 giây, xuyên khiên (vd 2 Mai Giáp Huyền Vũ trước đấu mãi không xong, nay kết thúc ~giây 119); độc hạ cùng lúc thì bóng nhiều máu hơn trụ lại – không hoà.

## Đấu Trường – Cấp mật khẩu tạm theo email
- Trang admin › Người chơi: ô "🔑 Quên mật khẩu – cấp mật khẩu tạm theo email", dùng được cho tài khoản chung với game Câu Cá (kể cả người chưa từng vào Đấu Trường). Máy chủ: hàm `orb_admin_reset_password_email` trong `supabase/dau-truong-mat-khau.sql`.

## Đấu Trường – Số lượng bóng ngẫu nhiên khi tặng quà
- Trang admin: ô "Số lượng" (1–20) cho quà bóng ngẫu nhiên theo bậc; khi nhận, máy chủ bốc đủ số quả khác nhau người chơi chưa có, thiếu thì mỗi quả đổi 190 Tinh Tú. Hòm thư hiện "🎲 N quả cầu bậc … ngẫu nhiên".

## Đấu Trường – Admin gửi quà hàng loạt, xoá thư đã đọc
- Trang admin: bảng Người chơi có ô tích + "Chọn tất cả" + "🎁 Gửi quà cho người đã chọn"; tab Gửi quà có danh sách ô tích: vật phẩm (kèm số lượng), quả cầu cụ thể (lọc bậc, tìm tên), 1 bóng ngẫu nhiên theo bậc, ngoại trang (số ngày / vĩnh viễn), Tinh Tú; tóm tắt quà mỗi người nhận; lịch sử gửi ghi rõ quà.
- Máy chủ: `supabase/dau-truong-admin-gui-qua.sql` – thư kèm Tinh Tú, vật phẩm, bóng cụ thể (đã có → 10 mảnh), ngoại trang vĩnh viễn; hàm `orb_admin_send_gift`, `orb_admin_mail_log2`.
- Hòm thư trong game hiển thị & cộng đúng các quà mới; thêm nút "🗑 Xoá thư đã đọc & đã nhận" (bấm 2 lần để xác nhận).

## Đấu Trường – Quà sau cập nhật
- `supabase/dau-truong-qua-cap-nhat.sql`: gửi Hòm thư toàn server "1 quả cầu bậc S ngẫu nhiên chưa có + 5.000 Vàng" (đủ S → 190 Tinh Tú), kèm nội dung bản cập nhật; tài khoản mới tới 31/01/2027 cũng nhận; chạy lại không gửi trùng.

## Đấu Trường – Biểu tượng game mới
- Biểu tượng game (icon tab trình duyệt, icon màn hình chính, PWA 192/512) và ảnh xem trước khi chia sẻ link dùng ảnh slime vương miện do chủ game cung cấp.

## Đấu Trường – Không rời trận Xếp Hạng giữa chừng
- Trong lúc đấu Xếp Hạng (đếm ngược / đang đấu) ẩn nút "🏟 Về Phòng Chờ" và "↺ Chơi Lại"; gọi về phòng chờ lúc này chỉ báo "không thể rời trận".

## Đấu Trường – Nút ĐẤU HẠNG không tự ghép trận
- Bấm ĐẤU HẠNG ở Sảnh mở tab Xếp Hạng trong Phòng Đấu để chọn Đơn 1v1 / Đội 2v2 rồi mới tìm trận.

## Đấu Trường – Sửa ảnh đại diện trong Hồ sơ quá to
- Ảnh đại diện (kèm khung) ở Hồ sơ vừa đúng ô 84px (điện thoại 64px), không còn tràn che tên và chỉ số.

## Đấu Trường – Sửa nút Sự kiện, thêm ✕ cho Vòng Quay
- Chấm đỏ ở nút Sự kiện chỉ hiện khi có phần thưởng sự kiện chờ nhận (trước luôn hiện "!").
- Bảng Sự kiện/Nhiệm vụ: tên + tiến độ một hàng, nút nhận bên dưới (không vỡ chữ); khung chia trang không ẩn nội dung khi chưa đo được chiều cao.
- Vòng Quay: thêm nút ✕ ở góc phải trên để thoát nhanh.

## Đấu Trường – Chiến Binh Hoá Khổng Lồ mạnh hơn khi hoá thân
- Dạng người yếu ngang bậc B (máu 270, công 12); hoá thân mới mạnh: thời gian 5 giây, mọi đòn mạnh hơn 40%, va chạm ×1,8, hồi 20% máu, Dậm Đất mỗi 0,9 giây (12 sát thương + hất văng). Chỉ hoá thân sau giây 15 của trận, tối đa 3 lần/trận (gồm cả lần tự hoá thân); hết lượt chiêu thành Đấm Liều.

## Đấu Trường – 5 bóng mới: trinh sát diệt khổng lồ (thiết kế nguyên bản)
- S **Binh Trưởng Dây Móc**: không lăn như bóng thường – cứ ~1 giây móc 2 dây vào một bức tường bất kỳ rồi đu theo dây. Chiêu *Song Móc Xoáy Lưng*: móc tường sau đối thủ, đu ra sau lưng, xoáy chém 3 nhát chí mạng (26 mỗi nhát). *Móc Dây Né Chiêu* (bị động): trúng sát thương kỹ năng thì đu dây sang tường né trọn đòn (hồi 5 giây).
- S **Chiến Binh Hoá Khổng Lồ**: *Hoá Thân Khổng Lồ* – sét giáng, to gần nửa sân (×3,5), nhận ít hơn 60% sát thương trong 5 giây; *Ý Chí Bất Khuất*: máu dưới 30% tự hoá thân 1 lần/trận.
- A **Nữ Kiếm Khăn Đỏ** (song đao lốc xoáy, hộ vệ đồng đội), A **Khổng Lồ Thiết Giáp** (húc giáp, da thép), B **Thiếu Niên Mưu Lược** (pháo hiệu đón đầu, làm chậm).
- Cân bằng bằng mô phỏng: Dây Móc ~66% / Khổng Lồ ~72% trước bóng S, các bóng phụ ở mức bậc của mình.

## Đấu Trường – Sảnh mới, gọn 1 màn hình, icon riêng, khung BXH tuần
- Sảnh chính mới: trời sao + thiên hà, 2 quả cầu bay quanh vòng ấn ký sét, bệ pha lê (bấm vào → Bảng Xếp Hạng), nút CHƠI NGAY / ĐẤU HẠNG, cột Nhiệm vụ · Hòm thư · Túi đồ · Sự kiện · Câu cá · Cài đặt.
- Thanh trên: ảnh đại diện + Lv (bấm → Hồ sơ / Bạn bè / Hòm thư / Đổi ảnh), thẻ Vàng · Tinh Tú · Vé Quay. Thanh dưới: Sảnh · Kho Bóng · Triệu Hồi · Cửa Hàng · Phòng Đấu.
- Mọi mục vừa 1 màn hình: nội dung dài chia trang ‹ › (vuốt ngang); Cửa Hàng có cột mục dọc + thanh trượt; Phòng Đấu, Hồ sơ, thẻ bóng chia tab; Nhiệm vụ & Sự kiện thành bảng bật lên; Vòng Quay thu gọn.
- Giao diện đồng bộ concept: đêm sao xanh thẫm, khung viền vàng, nút xanh/đỏ viền vàng; bộ icon SVG riêng thay emoji ở các nút chính.
- Ngoại trang: thêm 4 khung viền và 7 nền ảnh đại diện. Khung BXH tuần (không bán): Top 1 vương miện + viền xoay phát sáng, Top 2, Top 3, Top 4–10 – máy chủ gửi qua Hòm thư mỗi Chủ nhật 23:59, dùng 7 ngày (supabase/dau-truong-khung-bxh-tuan.sql).
- Bỏ nút "Quay ngay" dưới phần mua vé, bỏ phần "Chọn bóng ngẫu nhiên" của Vòng Quay, bỏ CSS/hàm thừa của sảnh cũ.

## Đấu Trường – Sân phản ứng theo trận
- Bóng tung kỹ năng chủ động → tâm sân sáng bừng theo màu bóng + sóng năng lượng lan ra (bóng S sáng mạnh hơn).
- Hạ gục → sóng lớn lan tới tường, viền sân loé sáng; đòn cộng hưởng của cặp kiếm sĩ → 2 sóng xanh – hồng.
- Chỉ là hình ảnh, nhận biết qua số liệu bóng nên mọi máy trong phòng thấy giống nhau.

## Đấu Trường – Bản đồ mới & tối ưu
- Xoá 7 bản đồ cũ. Thêm **🍃 Sân Bốn Mùa** (Xuân → Hạ → Thu → Đông, mỗi mùa 15 giây, chuyển mờ dần, có biểu ngữ báo mùa) và **🔮 Sân Ấn Ký** (nền tối lưới mờ, vòng ấn ký cyan–tím, tia lửa ở rìa). Mặc định ngẫu nhiên 1 trong 2 sân mỗi trận; phòng trực tuyến đồng bộ sân.
- Bỏ các vòng thừa quanh bóng: vòng nét đứt xoay của bóng S, vòng máu (đã có số máu trên thân), vòng vàng của bóng mình trong trận (chỉ còn lúc đếm ngược + mũi tên "Bạn").
- Tối ưu vẽ: thân bóng tĩnh và các lớp sáng/bóng quanh quả cầu được vẽ sẵn thành ảnh; không vẽ khung đấu khi đang ở Sảnh/Cửa Hàng (đỡ tốn pin).
- Dọn code thừa: 9 hàm không dùng, 86 luật CSS không dùng (~10 KB).
- Xếp Hạng Đôi: 2 nút "Đồng đội máy" & "Mời bạn bè" ngang hàng.

## Đấu Trường – Xếp Hạng Đôi: 2 nút ngang hàng
- Nút "🤖 Đồng đội máy" và "👥 Mời bạn bè" xếp ngang hàng, cùng kích thước.

## Đấu Trường – Xếp Hạng Đôi cùng bạn bè · Phượng Hoàng tái sinh ×5
- Thẻ Xếp Hạng › Đội 2v2 có thêm **👥 Mời bạn bè cùng đội**: mở phòng 2v2, ô 2 dành cho bạn bè, 2 ô đối thủ là máy. Loạt Bo3 như phòng bạn bè; đối thủ mạnh theo hạng trung bình của 2 người. Mỗi người tự được cộng/trừ RP như đấu máy (+100 Vàng khi thắng loạt), màn kết quả "XẾP HẠNG ĐÔI".
- **Phượng Hoàng Bất Diệt**: sau khi tái sinh có **sức mạnh ×3** đến hết trận (hào quang lửa). Mô phỏng 1v1 với bậc S: 67% → 92%.

## Đấu Trường – Ma Vương Slime Lam tăng máu
- Máu 330 → **380**. Mô phỏng 1v1 với các bóng bậc S (cùng 1★): 64% → 76%.

## Đấu Trường – Xếp Hạng Đội 2v2
- Thẻ Đấu Xếp Hạng có chọn **⚔ Đơn 1v1 / 👥 Đội 2v2**. Đội 2v2: bạn + 1 đồng đội máy đấu 2 đối thủ máy cùng bậc, loạt Bo3 (mỗi ván chọn 1 trong 4 bóng, màn VS 2 đấu 2). Đối thủ mạnh theo hạng như đấu máy 1v1; đồng đội giữ chỉ số gốc. Thắng loạt cộng RP như đấu máy và +100 Vàng.

## Đấu Trường – Hỗn Chiến trực tuyến ổn định hơn · nút Cửa Hàng nổi bật
- Phòng trực tuyến chỉ gửi phần trạng thái thay đổi (đủ trạng thái mỗi giây), phòng ≥4 máy giãn nhịp gửi gấp đôi → Hỗn Chiến 4 người: dữ liệu chủ phòng gửi giảm 17,1 → 3,6 kB/giây, sảnh chờ 10 → 1 tin/giây. Giảm nguy cơ bị máy chủ Supabase cắt kết nối (văng phòng).
- Giới hạn hạt hiệu ứng cùng lúc (điện thoại 350, máy tính 700) để bớt nóng máy.
- Nút **Cửa Hàng** ở Sảnh to hơn, nền vàng phát sáng, nhãn HOT.
- Link thử nghiệm (?dev / ?mockroom) không tự mở hướng dẫn người mới.

## Đấu Trường – Hỗn Chiến bớt ra bậc S
- Phòng Hỗn Chiến trực tuyến bốc bậc theo trọng số (S 5 · A 15 · B 25 · C 25 · D 30) thay vì chia đều. Ví dụ người chơi mới chỉ có bóng D, A, S: trước ~33% ra S, nay ~10%.

## Đấu Trường – Quà ra mắt 1 quả cầu S qua hòm thư · Cửa Hàng mục "Tất cả"
- Hòm thư hỗ trợ thư đính kèm **1 quả cầu ngẫu nhiên**: máy chủ chọn bóng người chơi chưa có và thêm vào tài khoản; đủ hết → 190 Tinh Tú. Hiện bóng nhận được ngay khi bấm Nhận quà.
- `supabase/dau-truong-qua-ra-mat-s.sql`: gửi thư **🎁 Quà ra mắt: 1 quả cầu bậc S** cho toàn bộ tài khoản (và tài khoản mới tới 31/01/2027), hạn 30 ngày, không gửi trùng.
- Cửa Hàng mở mục **Tất cả** đầu tiên, **Vé Triệu Hồi** nổi bật trên cùng (mua 1 / 10 vé, quay ngay).

## Đấu Trường – Túi Đồ, đổi ảnh đại diện & khung
- Nút **🎒 Túi Đồ** trên thanh trên cùng: tab Vật phẩm (Vàng, Tinh Tú, Vé, Lõi, Đá, Thẻ Bùa, Đá Đổi Hệ, Bình Hồi Sinh – kèm công dụng, nút Quay, bật/tắt tự dùng), Mảnh bóng (tiến độ mở khoá / lên sao, bấm để mở thẻ bóng), Ngoại trang (đã sở hữu, trang bị nhanh).
- **Đổi ảnh đại diện & khung**: chọn ảnh từ bóng đang sở hữu (hoặc theo bóng trang bị) và khung viền đã mua (mua ngay khung chưa có). Mở từ Hồ sơ (nút 🖼 Đổi trên ảnh) hoặc Túi Đồ.

## Đấu Trường – Nâng sao: sức mạnh đều nhau, bậc cao tốn hơn
- Mỗi sao tăng **như nhau ở mọi bậc**: 5★ = +24% máu & sức mạnh; 3★ +8% (Vượt Cấp lên bóng bậc cao hơn · bóng S: Uy Áp lên mọi đối thủ); 4★ kỹ năng +15%; 5★ hồi chiêu −10% + thưởng riêng bậc (D giáp ảo · C lực nảy · B kỹ năng lâu hơn · A va chạm +8% · S Hào Quang Tiến Hoá).
- **Bậc càng cao nâng càng tốn** (tổng lên 5★): D 120 mảnh · 10 Lõi · 20 Đá · 1.000 Vàng → C 160 · 15 · 30 · 1.500 → B 210 · 20 · 40 · 2.500 → A 260 · 30 · 60 · 4.000 → S 320 · 40 · 80 · 6.000.
- Mô phỏng 1v1: cùng 5★ bậc S thắng A 92%; D 5★ thắng S 1★ 53%, A 5★ thắng S 1★ 92%.

## Đấu Trường – Nâng Sao 1★–5★ & Hướng dẫn người mới
- **Nâng Sao** (mọi chế độ, kể cả Xếp Hạng): mảnh của bóng + Lõi + Đá. Mảnh mỗi bước: D 10/20/35/55 · C 15/30/45/70 · B 20/40/60/90 · A 25/50/75/110 · S 30/60/90/140. Lõi/Đá bước k: k Lõi + 2k Đá.
- Tăng máu & sức mạnh ở 5★: D +30% · C +27% · B +24% · A +21% · S +18% (bù đắp phẩm chất có giới hạn để **cùng số sao thì bậc S vẫn mạnh nhất**).
- Mốc: 2★ bị động mạnh hơn (va chạm +12%) · 3★ Vượt Cấp lên bóng bậc cao hơn (D 12 · C 10 · B 8 · A 6%) / bóng S: Uy Áp +6% lên mọi đối thủ · 4★ kỹ năng +15% · 5★ hồi chiêu −12/11/10/9/10% + thưởng bậc (D giáp ảo 10% · C lực nảy +15% · B vùng & đạn kỹ năng lâu hơn 25% · S Hào Quang Tiến Hoá: nhận ít hơn 10% sát thương) · mảnh dư → Tinh Tú.
- Bóng trùng khi quay → mảnh (S 10 · A 8 · B 6 · C 5 · D 4); đã 5★ → Tinh Tú. Chợ Mảnh bán cả bóng đã có (để nâng sao). Cường hoá +1…+5 cũ gộp vào nâng sao (mỗi cấp đổi 5 mảnh).
- Trận trực tuyến: chủ phòng nhận sao của từng người qua trạng thái phòng, mọi máy dựng trận cùng chỉ số. Máy Xếp Hạng: 1★ (Tân Binh–Bạc) · 2★ (Vàng–Kim Cương) · 3★ (Cao Thủ+).
- Mô phỏng 1v1: cùng 5★ bậc S thắng D/B/A ~90–94%; D 5★ thắng S 1★ 65%, B 5★ 87%, A 5★ 89%.
- **Hướng dẫn người chơi mới** 10 bước có ô sáng chỉ đúng nút (Chơi Ngay, Nhiệm vụ, tiền tệ, Vòng Quay, Cửa Hàng, Nâng Sao, Phòng Đấu, Hồ sơ); tự mở với người mới, bỏ qua được, xem lại trong ⚙ Cài đặt.

## Đấu Trường – Cửa Hàng Trực Tuyến & Vòng Quay Định Mệnh mới
- **Tinh Tú ⭐** (tiền cao cấp) hiện ở thanh trên cùng. Nguồn: bóng trùng khi quay (S 190 · A 160 · B 130 · C 100 · D 65), mảnh dư (10/mảnh), nhiệm vụ tuần ⭐ Thử thách (300/tuần), thưởng mùa Xếp Hạng theo hạng cao nhất (50–1.000), sự kiện **Lễ Hội Kiếm Khí** (01/12/2026–15/01/2027). Nạp tiền: khoá "Sắp ra mắt".
- **Vòng Quay Định Mệnh**: quay bằng 🎫 Vé (mua 100 Vàng, không giới hạn) hoặc 160 ⭐ (×10: 10 Vé / 1.500 ⭐). Bảo Hiểm: 60 lượt chưa ra S → lượt kế chắc chắn S. Quay 10 chắc có ≥1 bóng A+. Lịch sử 50 lượt gần nhất.
- **Cửa Hàng** 5 mục: Ngoại Trang (vệt di chuyển, hiệu ứng va chạm, hào quang bóng, khung avatar, gói biểu cảm) · Chợ Mảnh (mỗi ngày 1 S, 1 A, 2 B; đủ mảnh mở khoá bóng) · Bổ Trợ Chiến Thuật (Thẻ Bùa Lợi Khởi Đầu, Đá Đổi Hệ, Bình Hồi Sinh Đội) · Nâng Cấp & Tài Nguyên (Vé, Lõi Năng Lượng, Đá Cường Hoá, gói tuần) · Nạp Tinh Tú (khoá).
- **Cường hoá bóng** +1…+5 (Lõi + Đá) trong thẻ chi tiết bóng: +3%/cấp máu & sức mạnh khi đấu với máy. Cường hoá, Thẻ Bùa, Bình Hồi Sinh không áp dụng Xếp Hạng & trực tuyến.
- Quà ra mắt 1 lần: +5 Vé, +300 Tinh Tú. Người chơi mới có sẵn 3 Vé.
- Sửa lỗi cũ: tiến độ nhiệm vụ (hạ gục, chiêu, sát thương, xếp hạng…) bị mất khi tải lại trang.

## Đấu Trường – Thưởng vàng Xếp Hạng
- Kết thúc loạt Bo3 Xếp Hạng (đấu người hoặc máy): **thắng loạt +100 Vàng**, thua loạt +20 Vàng (trước chỉ nhận vàng của ván cuối như trận thường). Ghi rõ trên thẻ Xếp Hạng và thông báo khi tìm thấy đối thủ.

## Đấu Trường – Đấu hạng với máy dễ thở hơn
- Sức mạnh máy theo hạng người chơi: Tân Binh 85% · Đồng 90% · Bạc 95% · Vàng 100% · Bạch Kim 102% · Kim Cương 104% · Cao Thủ 106% · Thách Đấu 108% (trước: luôn 100–108%).
- Thua loạt liên tiếp: máy yếu thêm 5% mỗi loạt (tối đa 15%), thắng 1 loạt thì trở lại bình thường.

## Đấu Trường – Cặp kiếm sĩ mới (bậc S)
- **Kiếm Sĩ Hắc Ảnh**: Tinh Kiếm Liên Trảm – lao vào địch, chém 16 nhát quanh thân (5,5 sát thương/nhát, 170px). Bị động Phản Xạ Nhanh: nảy tường +25% tốc độ 1,5 giây.
- **Nữ Kiếm Hồng Quang**: Thiểm Kích Xuyên Tâm – lướt xuyên mọi địch trên đường (32 sát thương, bỏ qua 30% khiên). Bị động Không Kích: chạy càng nhanh va chạm càng mạnh (tới +40%) và chí mạng cao hơn (tới +15%).
- **Cộng hưởng** khi cùng đội: Hắc Ảnh +10% sát thương, hạ địch nổ lan 90px; cả hai nhận ít hơn 5% sát thương, hồi chiêu nhanh hơn 10%. Dây kiếm khí lam – hồng nối hai bóng.
- Hình vẽ riêng: xoáy hào quang, kiếm lớn phát sáng, mắt anime, sao lấp lánh. Mô phỏng: mỗi bóng ~40–48% với bậc S; cặp đôi 2v2 ~88%.

## Đấu Trường – Giảm máu bóng triệu hồi
- Bóng do Ma Vương Slime Lam triệu hồi: máu 55% → **35%** máu gốc.

## Đấu Trường – 3 bóng triệu hồi khắc chế Vua Slime
- Rồng Phượng Hoàng Lửa – **Thiêu Kín**: đòn lên Vua Slime ×1,5 và slime **không tách đôi**.
- Ma Vương Bóng Tối – **Nuốt Hồn**: slime con nhận ×2,3 sát thương, mảnh từ đời tách thứ 3 bị nuốt ngay.
- Hộ Vệ Thánh Quang – **Phong Ấn Thánh**: đòn ×2, slime bị ấn không lớn lại 8 giây; hạ 1 slime thì tia sáng đánh mọi slime cùng đàn gần đó.
- Ma Vương Slime Lam nuốt bóng nào thì kế thừa kiểu khắc chế đó. Mô phỏng 1v1 với Vua Slime: 0% → 45–50%.

## Đấu Trường – 3 bóng triệu hồi không mở bán
- Rồng Phượng Hoàng Lửa, Ma Vương Bóng Tối, Hộ Vệ Thánh Quang chỉ xuất hiện khi Ma Vương Slime Lam triệu hồi: bỏ khỏi vòng quay, bộ sưu tập, chọn bóng, máy và đội hình xếp hạng (còn 75 quả cầu).

## Đấu Trường – Đổi tên Slime
- "Slime Xanh Biển Nhạt" đổi tên thành **Ma Vương Slime Lam** (giữ nguyên ID `aquaslime`, người chơi đã sở hữu vẫn giữ bóng).

## Đấu Trường – Slime: dây linh khí nối bóng triệu hồi
- Bóng do Slime Xanh Biển Nhạt triệu hồi luôn cùng phe (đã kiểm tra 18 trận 1v1/FFA/2v2: không gây sát thương lên slime).
- Thêm dây linh khí nét đứt màu xanh nối slime với bóng triệu hồi và vòng sáng quanh bóng triệu hồi để dễ nhận biết cùng phe.

## [Đấu Trường Quả Cầu Anime – Slime mang ánh sáng bóng bị nuốt] – 2026-12-01
- Slime Xanh Biển Nhạt sau khi nuốt sức mạnh: thân **nhuộm màu** bóng bị nuốt, viền phát sáng, hào quang lớn nhấp nháy, tia sáng xoay và đốm sáng cùng màu bay ra liên tục (tím – Ma Vương, vàng – Hộ Vệ Thánh Quang, cam lửa – Rồng Phượng Hoàng).

## [Đấu Trường Quả Cầu Anime – Slime Xanh Biển Nhạt & 3 bóng dị giới (ảnh của chủ game)] – 2026-12-01
- Thêm 4 bóng dùng **ảnh vẽ do chủ game cung cấp** (đã tách nền, nhúng trong game – hiện ở thẻ bóng, vòng quay và trong trận):
  - **Slime Xanh Biển Nhạt (S)** – nhân vật chính: ban đầu chỉ có **Kiếm Linh Khí** (nảy tường / va chạm tung nhát chém năng lượng xuyên thấu). Vào trận 2 giây **triệu hồi** ngẫu nhiên 1 trong 3 bóng dị giới làm đồng đội (55% máu). Bóng triệu hồi bị hạ → slime **nuốt sức mạnh**: toả hào quang màu bóng đó và dùng kỹ năng của nó với **sức mạnh ×1,5** đến hết trận. Slime bị hạ thì bóng triệu hồi tan biến.
  - **Rồng Phượng Hoàng Lửa (A)** – Hơi Thở Rồng: phun hình nón lửa 1,2 giây, bám theo địch, gây thiêu đốt.
  - **Ma Vương Bóng Tối (A)** – Lãnh Địa Hắc Ám: vùng tối 190px làm địch mất máu, gây ít hơn 20% sát thương, Ma Vương hút lại 60%.
  - **Hộ Vệ Thánh Quang (A)** – Cánh Thánh Quang: khiên 50% + hồi máu, đánh dấu cột sáng thánh giáng xuống sau 0,8 giây (né được).
- Cân bằng bằng mô phỏng: Slime ~55% trong bậc S; Rồng ~67%, Ma Vương ~57%, Hộ Vệ ~45% trong bậc A. Tổng 78 quả cầu.

## [Đấu Trường Quả Cầu Anime – Bộ biểu tượng mới] – 2026-12-01
- Thay emoji bằng **bộ icon SVG riêng** cùng phong cách (nét vàng ánh kim, viền tối, đổ bóng): thanh dưới (Sảnh – lâu đài, Phòng đấu – kiếm chéo, Bạn bè, Bộ sưu tập – ba quả cầu, Hồ sơ – khiên), Hòm thư (phong bì dấu sáp), Cài đặt (bánh răng), túi Vàng (đồng xu), Cửa hàng (rương báu), Câu Cá. Mục đang chọn ở thanh dưới phát sáng vàng, mục khác dịu màu.

## [Đấu Trường Quả Cầu Anime – Gỡ chế độ Càn Quét Vô Tận] – 2026-11-30
- Gỡ bỏ hoàn toàn chế độ 🌌 Càn Quét Vô Tận (nút ở Sảnh, lựa chọn ở Phòng Chờ và toàn bộ mã) theo yêu cầu chủ game. Các thay đổi khác giữ nguyên.

## [Đấu Trường Quả Cầu Anime – Càn Quét Vô Tận: bắt đầu từ Bóng Khởi Nguyên, kỹ năng theo giai đoạn] – 2026-11-30
- Vào ván mọi người là **Bóng Khởi Nguyên** đơn sắc, chưa có sức mạnh (chỉ húc quái); không cần chọn bóng ở Phòng Chờ.
- Farm XP lên cấp → **chọn 1 trong 3 kỹ năng** theo **giai đoạn**: Khởi Đầu (cấp 1–4: Tia Năng Lượng, Vòng Lửa, Mìn, Tốc độ, Nam châm, Sinh lực) → Bứt Phá (cấp 5–9: thêm Sét Chuỗi, Móc Câu, Giếng Trọng Lực, Va chạm, Hồi phục) → Bá Chủ (cấp 10+: thêm Cổng Hư Không, Hồi chiêu, Thăng Bậc). Kỹ năng đã có luôn được đưa ra để nâng cấp. Lần lên cấp đầu chỉ đưa vũ khí.
- Bóng **đổi màu theo kỹ năng đầu tiên** và thêm vòng sáng nguyên tố cho mỗi kỹ năng học được.

## [Đấu Trường Quả Cầu Anime – Chế độ 🌌 Càn Quét Vô Tận (Đợt 1)] – 2026-11-30
- **Chế độ mới Càn Quét Vô Tận** (sinh tồn co-op, bản đồ vô hạn): vào từ nút ở Sảnh hoặc chọn chế độ ở Phòng Chờ → chọn bóng, thêm tối đa 3 đồng đội máy → Bắt đầu. Kéo trên màn hình (cần điều khiển ảo) hoặc WASD để di chuyển; camera bám theo người chơi.
- **3 vùng đất** theo khoảng cách: Lõi Khởi Nguyên (0–1.500m, lưới lục giác xanh, XP ×1) · Tinh Vân Bão Từ (1.500–3.000m, tím, gió đẩy, XP ×1,5) · Nhật Thực Cổ Đại (3.000m+, đỏ thẫm, thiên thạch rơi ngẫu nhiên, XP ×2); cột mốc mỗi 500m.
- **8 loại quái**: Bóng Hạt Nhân Nhỏ (bầy 15–25 con), Gai Nảy Tường, Bọt Nước Tách Đôi (chết tách 3), Kho Báu Chạy Trốn (mưa vàng + rương), Nam Châm Hút Quái (hút quái nhỏ, chết thì nổ), Kén Ký Sinh (đẻ Hạt Nhân), Hộ Vệ Thiết Giáp (giáp trước giảm 75% – đánh sườn/sau), **Chúa Tể Lãnh Địa** mỗi 2 phút (thiên thạch · móc kéo · sóng chấn động có vạch cảnh báo); Mini-Boss Thủ Lĩnh Thiết Giáp ở phút lẻ. Đợt quái dày & mạnh dần theo thời gian.
- **Mảnh XP** xanh / tím / vàng, lên cấp chọn **1 trong 3 thẻ**: 7 vũ khí (Tia Năng Lượng, Vòng Lửa, Sét Chuỗi, Giếng Trọng Lực, Cổng Hư Không, Mìn Bẫy, Móc Câu Nảy Liên Hoàn), chỉ số (tốc độ, va chạm, nam châm XP, hồi phục, hồi chiêu, sinh lực) và **Thăng Bậc** D→C→B→A→S trong trận. Đồng đội máy tự chọn thẻ.
- **Điểm sự kiện & radar**: Đài Tế Năng Lượng (đứng 8 giây → hút hết mảnh XP), Cột Pha Lê Hồi Phục (đập vỡ → hồi máu cả đội); mũi tên mép màn hình chỉ Boss, Kho Báu, Đài Tế, Pha Lê và đồng đội ở xa / đang gục.
- **Hồi sinh**: đồng đội gục tạo vòng hồi sinh – đứng vào 2 giây để cứu (máy cũng tự chạy tới cứu bạn). Cả đội gục là hết ván.
- **Tổng kết**: thời gian sống sót, đợt, hạ gục, cấp đội, xa nhất, combo cao nhất, Boss/Mini-Boss; thưởng Vàng (cộng thêm 100 mỗi Boss). Giao diện trong trận tự phóng to theo cỡ màn hình điện thoại.
- Co-op online với người thật: Đợt 2 (ô mời bạn hiện khoá "sắp có").

## [Đấu Trường Quả Cầu Anime – Vua Slime lớn lại 4 giây mọi chế độ] – 2026-11-30
- **Vua Slime**: slime con cần sống sót **4 giây** để lớn lên 1 bậc ở mọi chế độ (Hỗn Chiến trước đây chỉ 2 giây).

## [Đấu Trường Quả Cầu Anime – 10 bóng Thần thoại & Anh hùng] – 2026-11-30
- Nhóm mới **🐉 Thần thoại & Anh hùng** (10 bóng, tên & hình vẽ riêng, cảm hứng thần thoại dân gian / kiểu anh hùng chung), mỗi bóng một cơ chế chưa có:
  - **S** Phượng Hoàng Bất Diệt – chết lần đầu hoá trứng lửa bất khả xâm phạm rồi **tái sinh** (25% máu + nổ lửa); Cửu Vĩ Hồ Tiên – 9 đuôi = 9 Hồ Hỏa tự đuổi khi va chạm, **Mê Hồn khoá chiêu** địch 2,2 giây.
  - **A** Kỳ Lân Cầu Vồng – lao sừng để lại **vệt cầu vồng** (địch mất máu & chậm, bản thân hồi máu); Thủy Quái Kraken – **xúc tu quét chữ thập** có vạch cảnh báo, né được.
  - **B** Búa Thần Sấm – trong lúc kích hoạt, **mỗi lần đập tường phóng sét**; Chiến Đội Ngũ Sắc – **đổi 5 màu** (Đỏ lao + công, Lam tốc + sao, Vàng giáp + sóng, Lục hồi máu, Hồng choáng).
  - **C** Robot Biến Hình – **đổi dạng** Xe đua ⇄ Robot bắn tên lửa; Sư Tử Đầu Chim – **bay lên** không thể bị chạm rồi bổ nhào.
  - **D** Rùa Huyền Vũ – mỗi **tấm mai chặn trọn 1 đòn** (tối đa 3); Bọ Hung Thánh Giáp – **gắn bom hẹn giờ** lên địch.
- Cân bằng bằng mô phỏng vòng tròn: mỗi bóng mới thắng ~34–63% trước bóng cùng bậc. Bộ lọc Bộ sưu tập thêm "🐉 Thần thoại & Anh hùng". Tổng 74 quả cầu.

## [Đấu Trường Quả Cầu Anime – Đấu máy Xếp Hạng không giới hạn trận có điểm] – 2026-11-30
- Máy chủ: bỏ giới hạn 10 trận đấu máy có điểm / 24 giờ (thắng máy luôn được cộng RP); khi một trận không được tính điểm, màn kết quả ghi rõ lý do thay vì chỉ "+0 RP". Chạy 1 lần `supabase/dau-truong-bo-gioi-han-may.sql` (hoặc chạy lại cả `supabase/dau-truong-xep-hang.sql`) trong Supabase → SQL Editor.

## [Đấu Trường Quả Cầu Anime – Cửa hàng mới] – 2026-11-30
- **Cửa hàng**: giữ nguyên khung Vòng Quay cũ (chỉ sửa lỗi chữ bị dồn thành cột hẹp trên điện thoại); thêm bảng **Tỉ lệ & hoàn Vàng** theo bậc (quay lẻ / ×10 / hoàn khi trùng) và thẻ **Cách kiếm Vàng** dạng ô biểu tượng.

## [Đấu Trường Quả Cầu Anime – Chọn 1 trong 4 bóng · màn VS · hoàn Vàng theo bậc · nhiệm vụ mới] – 2026-11-30
- **Xếp Hạng & phòng bạn bè**: mỗi ván chọn **1 trong 4 bóng cùng bậc**, lấy từ **bóng người chơi sở hữu** (máy dùng mọi bóng); bậc của từng ván chỉ lấy trong những bậc mà mọi người chơi đều có bóng. 10 giây để chọn, hết giờ tự chọn ngẫu nhiên; chủ phòng chờ mọi người chọn xong.
- Màn báo bậc đầu loạt: phải hiện đủ bậc của cả 3 ván mới bấm được "⚔ Chọn bóng".
- **Màn VS**: chọn xong hiện đội hình hai bên (Đội bạn – Đối thủ) ~2,8 giây rồi mới đếm ngược.
- **Quay trùng bóng hoàn Vàng theo bậc**: S +120 · A +100 · B +80 · C +60 · D +40 (trước đây mọi bậc +40).
- **Nhiệm vụ mới**: ngày – Hạ gục 5 đối thủ, Gây 1.500 sát thương, Đánh 1 loạt Xếp Hạng; tuần – Thắng 2 loạt Xếp Hạng, Đánh 2 loạt với bạn bè, Tung 60 chiêu; tháng – Thắng 10 loạt Xếp Hạng, Mở khóa 1 bóng bậc S, Hạ gục 100 đối thủ. Đổi tên "Vòng May Mắn" → "Vòng Quay Định Mệnh". Quà tân thủ vẫn tính theo 4 nhiệm vụ ngày cơ bản. Tiến độ nhiệm vụ lưu cùng bản lưu tài khoản.

## [Đấu Trường Quả Cầu Anime – Quay 10 lần tỉ lệ cao hơn] – 2026-11-30
- **Quay 10 lần**: tỉ lệ bậc A trở lên cao hơn một chút – S 5% → **7%**, A 10% → **14%** (B 21%, C 28%, D 30%). Quay lẻ giữ nguyên S 5% · A 10% · B 20% · C 30% · D 35%. Tỉ lệ hiện ở Cửa hàng và trên nút quay.

## [Đấu Trường Quả Cầu Anime – Bản đồ ngẫu nhiên · phòng bạn bè kiểu Xếp Hạng] – 2026-11-30
- **Bản đồ ngẫu nhiên mỗi trận** (mặc định): mỗi trận/ván chọn 1 trong 7 bản đồ, khác trận trước; phòng trực tuyến do chủ phòng chọn nên mọi người cùng bản đồ. Phòng Chờ có thêm "🎲 Ngẫu nhiên mỗi trận", vẫn chọn cố định được.
- **Phòng đấu bạn bè giống Xếp Hạng**: không chọn bóng – mọi người chỉ bấm ✅ Sẵn sàng; vào trận thì hiện màn **Chọn Bóng Ngẫu Nhiên**, mọi ô (kể cả máy) nhận bóng ngẫu nhiên **cùng bậc**. 1 vs 1 / 2 vs 2 / 4 vs 4 đánh **loạt Bo3** (3 bậc ngẫu nhiên, thắng 2 ván theo đội); Hỗn Chiến 1 ván. Không tính điểm RP. Phòng 1 vs 1 tự vào trận khi cả hai sẵn sàng.
- Phòng Chờ: bỏ nút "🎲 Đổi bóng máy ngẫu nhiên" và "🎡 Vòng Quay".

## [Đấu Trường Quả Cầu Anime – Sảnh kiểu MOBA · đấu lại gặp máy mới] – 2026-11-30
- **Sảnh kiểu MOBA**: sân khấu lớn với quả bóng yêu thích nổi trên bệ phát sáng (‹ › đổi bóng, chấm trang), ánh đèn sân khấu, sàn lưới; nút cạnh: 🛒 Cửa hàng, 🎣 Câu Cá; hai nút lớn **🏆 XẾP HẠNG** (vào tìm trận luôn, hiện hạng hiện tại) và **▶ CHƠI NGAY** (có hiệu ứng ánh sáng chạy). Bỏ các nút trùng với thanh dưới (Bộ sưu tập, Bạn bè, Vòng Quay, Nhiệm vụ).
- Giao diện chung: khung kính tối viền vàng, tiêu đề mục chữ vàng có vạch nhấn, tiêu đề trang ánh kim, nút có viền sáng, thanh trên/dưới viền vàng.
- **Quay lại Phòng Chờ**: khi đang ở Phòng Chờ / phòng trực tuyến mà ra Sảnh, đầu Sảnh có thanh nhắc **↩ Quay lại** (phòng trực tuyến kèm nút Rời).
- **Đấu lại với máy**: mỗi lần bấm Chơi lại, máy đổi sang bóng **khác** cùng bậc, không lặp lại bóng đã gặp (gặp hết thì bắt đầu vòng mới).

## [Đấu Trường Quả Cầu Anime – Quên mật khẩu · đổi mật khẩu] – 2026-11-30
- Màn đăng nhập: nút **Quên mật khẩu?** hướng dẫn nhắn quản trị viên (kèm mã người chơi).
- Trang quản trị (chi tiết người chơi): nút **🔑 Cấp mật khẩu tạm** – tạo mật khẩu ngẫu nhiên 10 ký tự, mật khẩu cũ hết hiệu lực, ghi nhật ký quản trị. Không ai xem được mật khẩu cũ (chỉ lưu dạng mã hoá một chiều).
- Hồ sơ → Tài khoản: **🔒 Đổi mật khẩu**; đăng nhập bằng mật khẩu tạm sẽ tự mở mục này và nhắc đổi.
- Máy chủ: chạy 1 lần `supabase/dau-truong-mat-khau.sql` trong Supabase → SQL Editor (hàm `orb_admin_reset_password`, chỉ quản trị viên gọi được).

## [Đấu Trường Quả Cầu Anime – Tân Binh Khiên Chắn: giáp & hồi máu nửa bậc D, cân bằng lại] – 2026-11-30
- **Tân Binh Khiên Chắn**: vì có 2 chức năng nên giáp và hồi máu chỉ bằng **nửa bậc D**: Khiên Phản Đòn giảm **20%** sát thương (trước 50%; Giáp Thép cấp D 40%), hồi tổng **3,5 HP** mỗi lần bật (trước thực tế 24 HP; Hồi Phục Nhẹ cấp D 7).
- Phản đòn 80% → **60%** (tối đa 7 → 12 mỗi đòn). Bù lại: HP 192 → **315**, công 9 → **14**. Mô phỏng 1 vs 1: thắng ~32% trong bậc D, ~44% với bậc C, ≤7% với B/A/S.
## [Đấu Trường Quả Cầu Anime – Đấu với máy: chọn bóng → máy cùng bậc] – 2026-11-30
- **▶ CHƠI NGAY / Đấu với máy**: mở bảng chọn bóng của bạn → bấm **✅ Sẵn sàng – Vào trận**. Người chơi **không chọn bóng cho đối thủ**: máy luôn nhận bóng **ngẫu nhiên cùng bậc** với bóng bạn chọn.
- Phòng Chờ (chơi với máy & chủ phòng trực tuyến): bấm ô máy không còn mở bảng chọn; khi bạn đổi bóng, mọi máy tự đổi sang bóng ngẫu nhiên cùng bậc mới.

## [Đấu Trường Quả Cầu Anime – Âm thanh riêng từng bóng · đồ hoạ · Sảnh gọn · Slime lớn từng bậc] – 2026-11-30
- **Âm thanh**: mỗi quả bóng thuộc một chất âm khi tung chiêu (hư không, nguyền, khí công, kiếm, lửa, sét, băng, cao su, phép, kim loại, slime, gió, thời gian, thiên nhiên, hoạt hình, thánh hoả); va chạm phát tiếng theo chất liệu của cả hai quả (kim loại keng, băng leng keng, slime bẹp, cao su bật, nắm đấm thịch…).
- **Đồ hoạ**: vũng sáng màu riêng + bóng đổ dưới quả cầu, đổ bóng khối 3D + ánh viền + đốm phản chiếu, vệt chuyển động dạng dải, bậc S/A có đốm năng lượng bay quanh; va chạm có sóng xung kích, chớp sao và tia lửa vệt; tung chiêu có vòng sáng + hào quang màu riêng.
- **Sảnh**: một nút chính **▶ CHƠI NGAY** (1 vs 1 với máy), nút phụ Phòng đấu, và một thẻ **gợi ý bước tiếp theo** theo tiến độ (trận đầu → nhận nhiệm vụ → quay mở bóng → Xếp Hạng). Bỏ khung "Đang diễn ra"; thu nhỏ khu trưng bày trên điện thoại.
- **Vua Slime**: slime con sống sót đủ thời gian chỉ **lớn lên 1 bậc** (lùi 1 lần tách: máu tối đa ×2, hồi đầy bậc đó, to hơn 1 nấc); phải sống sót qua từng bậc mới trở lại Vua Slime.

## [Đấu Trường Quả Cầu Anime – Vòng Quay Định Mệnh · màn chọn bóng Xếp Hạng] – 2026-11-30
- **Vòng Quay May Mắn → Vòng Quay Định Mệnh** (máy quay kiểu slot): 4 cuộn bậc S/A/B/C/D dừng lần lượt đúng bậc trúng, cuộn giữa trong khung ngôi sao vàng dừng cuối ở quả bóng trúng (pháo sáng theo màu bậc). Hiện Bộ sưu tập x/64 + Điểm Vàng, nút QUAY rực lửa. Tỉ lệ, giá và quay 10 lần giữ nguyên.
- **Xếp Hạng**: đầu loạt Bo3 hiện màn **Chọn Bóng Ngẫu Nhiên** – 3 quả cầu pha lê trên bệ, lần lượt quay màu rồi dừng đúng màu bậc và hiện quả bóng của bạn cho từng ván (kèm bóng đối thủ). Bấm ⚔ Vào Trận hoặc tự đóng sau ~5,6 giây, rồi mới đếm ngược chọn hướng.

## [Đấu Trường Quả Cầu Anime – Xếp Hạng loạt Bo3 theo bậc] – 2026-11-30
- **Đấu Xếp Hạng** đổi thành loạt **3 ván (Bo3)**: chọn ngẫu nhiên 3 bậc khác nhau trong S/A/B/C/D; mỗi ván hai bên nhận **bóng ngẫu nhiên cùng bậc** (S đấu S, A đấu A…). Thắng 2 ván trước là thắng loạt → **cộng RP**; thua loạt → **trừ RP** (trận phân hạng thua vẫn không trừ như cũ). Điểm chỉ gửi máy chủ 1 lần khi xong loạt.
- Không cần chọn bóng ở phòng xếp hạng (tự sẵn sàng). Giữa các ván hiện tỉ số + ô bậc ✔/✖, tự sang ván sau 5 giây. Áp dụng cả khi đấu với máy cùng hạng.

## [Đấu Trường Quả Cầu Anime – Nút sang game Câu Cá] – 2026-11-30
- Sảnh: thêm ô **🎣 Đại Chiến Câu Cá** dưới Cửa hàng / Bộ sưu tập / Bạn bè. Trên GitHub Pages mở `/GAME/` ngay trong tab; bản Claude mở link GitHub ở tab mới.

## [Đấu Trường Quả Cầu Anime – Móc Câu đập tường · Gojo 38 sát thương] – 2026-11-30
- **Móc Câu Nảy Tường**: khi kéo địch về theo đường nảy, **mỗi điểm nảy địch bị đập vào tường** (5 sát thương/lần); cú đập cuối vào Móc Câu 16 sát thương **+ thêm theo quãng đường kéo** (thay cho 26 cố định). Mô phỏng: không nảy ~17 máu, 4 lần nảy ~28, 8 lần nảy ~55; ~57–60% trong bậc S.
- **Gojo**: Hư Thức: Tử 35 → **38 sát thương** (mô phỏng: trúng ~86% số lần bắn; ~65% trong bậc S).

## [Đấu Trường Quả Cầu Anime – Nút Tiếp tục ghép] – 2026-11-30
- Màn kết quả trận Xếp Hạng: thêm nút **⚔ Tiếp tục ghép** và **🏠 Sảnh** ngay dưới ô RP (trước đây nút ghép trận mới nằm cuối khung, bị khuất trên điện thoại).

## [Đấu Trường Quả Cầu Anime – Sửa Móc Câu kéo về] – 2026-11-30
- Sửa lỗi **Móc Câu Nảy Tường** không kéo địch về theo đường đã nảy: giới hạn an toàn cũ (5 giây tính từ lúc bắn) huỷ pha kéo khi móc bay lâu mới trúng. Nay tính từ lúc bắt đầu kéo; tốc độ kéo tự tăng theo độ dài đường nảy để về trong ~2,5 giây (kể cả 10+ lần nảy), rồi đập 26 sát thương + choáng như cũ.

## [Đấu Trường Quả Cầu Anime – Gojo mạnh hơn] – 2026-11-30
- **Lục Nhãn Vô Hạ Hạn (Gojo)**: Hư Thức: Tử 30 → **35 sát thương** mỗi lần trúng. Mô phỏng trong bậc S: 44% → 57% (40 sát thương đã lên 72% nên chọn 35).

## [Đấu Trường Quả Cầu Anime – Móc Câu nảy không giới hạn] – 2026-11-30
- **Móc Câu Nảy Tường**: đầu móc nảy tường **không giới hạn số lần** và quả bóng **đứng yên cho tới khi móc trúng địch** (bỏ giới hạn 5 lần nảy / 3 giây bay; an toàn: quá 12 giây hoặc hết địch thì thu dây). Không bắn móc mới khi móc cũ còn trên sân. Mô phỏng: móc trúng mọi lần, nảy tới 12 lần; ~48% trong bậc S.

## [Đấu Trường Quả Cầu Anime – Cân bằng Tân Binh Khiên Chắn] – 2026-11-28
- **Tân Binh Khiên Chắn** (D): khiên giảm 50% sát thương nhưng **chặn tối đa 6 mỗi đòn**, phản lại **80%** (tối đa 7 mỗi đòn), hồi 8 HP/giây khi bật khiên. Mạnh với đòn nhẹ của bậc D, đòn nặng của bậc cao xuyên qua. Mô phỏng: D ~42% · C ~25% · B ~28% · A ~20% · S ~5%.

## [Đấu Trường Quả Cầu Anime – Đèn Pin Thu Nhỏ & Hồi Phục Nhẹ] – 2026-11-28
- **Mèo Máy Bảo Bối – Đèn Pin Thu Nhỏ**: đối thủ bị thu nhỏ còn **mất 25% máu tối đa** trong 3,5 giây (thanh máu ngắn lại); hết hiệu lực được trả lại nếu còn sống.
- **Hồi Phục Nhẹ** (D): tự hồi 9 → 7 HP mỗi 4 giây, bỏ hệ số chiêu – trước đây vượt bậc (thắng bậc A ~35%); nay A ~14% · B ~6% · C ~38% · D ~26%.

## [Đấu Trường Quả Cầu Anime – Sửa Tân Binh Khiên Chắn] – 2026-11-28
- **Tân Binh Khiên Chắn** (D): khiên phản lại 50% sát thương nhưng **tối đa 7 mỗi đòn** – trước đây đối thủ càng mạnh càng bị phản đau, khiến quả bậc D này thắng bậc A ~34% (ngang khi gặp bậc D). Nay: thắng S ~6% · A ~14% · B ~11% · C ~28% · D ~25%. (Áo Choàng Đảo Ngược của Mèo Máy không đổi.)

## [Đấu Trường Quả Cầu Anime – Chỉnh Vua Slime & Thánh Hỏa] – 2026-11-28
- Vua Slime: bỏ chiêu ném cục nhầy (mọi chế độ); đấu đơn/đội cần sống sót **4 giây** để lớn lại (Hỗn Chiến vẫn 2 giây); máu Hỗn Chiến ×1,5 → ×1,1 (198). Mô phỏng: 1–1 trong bậc S ~85%, Hỗn Chiến về nhất ~47%.
- Thánh Hỏa Thanh Tẩy: Ấn Thanh Tẩy (8 giây) chỉ chặn hồi máu và tạm dừng lớn lại, **không chặn tách đôi** nữa. Vua Slime thắng Thánh Hỏa ~23–30% (trước 0%); Thánh Hỏa vẫn ~53% trong bậc S.

## [Đấu Trường Quả Cầu Anime – Vua Slime mạnh hơn trong Hỗn Chiến] – 2026-11-28
- Vua Slime: trong **Hỗn Chiến**, slime con chỉ cần sống sót **2 giây** để lớn lại (các chế độ khác vẫn 3 giây). Mô phỏng Hỗn Chiến 6 người: về nhất 3% → 33% (trung bình 17%); đấu 1–1 không đổi.
- Vua Slime trong **Hỗn Chiến**: máu ban đầu ×1,5 (180 → 270; slime con lớn lại cũng về 270). Về nhất ~36% → ~44%.

## [Đấu Trường Quả Cầu Anime – Sức mạnh chiêu bậc thấp · Slime lớn lại vô hạn · Thánh Hỏa Thanh Tẩy] – 2026-11-28
- **⚡ Sức mạnh chiêu** (bậc B, C, D): máu & sát thương va chạm kéo về gần mức gốc (tối đa +20%, trừ vài quả bù nhẹ), thay vào đó tăng **sức mạnh chiêu** từng quả (×0,8 – ×2,5): nhân sát thương chiêu, hồi máu từ chiêu và phần thưởng va chạm do chiêu tạo ra; mô tả chiêu tự cập nhật số và có nhãn "⚡ Chiêu cường hoá ×…". Tỉ lệ thắng trong bậc: B 35–65% · C 38–65% · D 29–61%; đấu chéo: B thắng A 33% · C thắng B 27% · D thắng C 33%. Trận ngắn hơn (trung vị 30–38 giây).
- Làm lại chiêu 6 quả có chiêu gần như không gây sát thương: Sóng Âm Chấn Động (tầm 300px + dư âm), Con Lắc Thời Gian (lao vào / xung thời gian), Nét Vẽ Bút Chì (sóng rộng hơn + phóng nét vẽ), Hồi Phục Nhẹ (bắn hạt mầm), Thiết Giáp Nặng (dậm đất, nhanh hơn), Cao Su Tích Lực (bật lao); Tia Sáng Cơ Bản nay nhắm vào địch gần nhất.
- **Vua Slime**: slime con sống sót 3 giây lớn lại thành Vua Slime gốc **không giới hạn số lần** (tối đa 12 slime cùng lúc – giới hạn kỹ thuật). Hỗn Chiến 6 người: về nhất 0% → ~17–28%. Đấu 1–1 rất mạnh (~88% trong bậc S) – có khắc tinh mới:
- **✚ Thánh Hỏa Thanh Tẩy** (S, quả thứ 64): mọi đòn gắn Ấn Thanh Tẩy 8 giây (không hồi máu, không phân tách – vẫn tách ở đòn gắn ấn, slime con tạm dừng lớn lại); chiêu sóng lửa thánh khắp sân 16 sát thương. Vua Slime vẫn thắng nó ~30–40% trận; Thánh Hỏa ~57% trong bậc S.

## [Đấu Trường Quả Cầu Anime – Gọn trang Phòng đấu] – 2026-11-28
- Trang ⚔ Phòng đấu chỉ còn: 🏆 Đấu Xếp Hạng · 🏟 Tạo phòng · 🔑 Vào phòng bằng mã. Bỏ thẻ "Ghép trận ngẫu nhiên" và "Đấu với máy" (vẫn đấu với máy bằng nút 🤖 ĐẤU VỚI MÁY ở Sảnh, hoặc thêm máy trong Phòng Chờ); bỏ dòng "Phòng công khai đang chờ ghép" ở Sảnh.

## [Đấu Trường Quả Cầu Anime – Cân bằng bậc A, B, C, D · Đột Tử] – 2026-11-28
- Đấu vòng tròn mô phỏng từng bậc (máu & sát thương được chỉnh tự động qua nhiều vòng). Tỉ lệ thắng trong bậc: A 3–92% → **36–62%** · B 2–100% → **41–73%** · C 4–91% → **31–56%** · D 0–100% → **37–54%**.
- Giữ thứ tự bậc (đấu chéo bậc liền kề): A thắng S 11% · B thắng A 30% · C thắng B 30% · D thắng C 18%.
- **⚡ Đột Tử**: sau 90 giây, mọi sát thương tăng dần (+5%/giây) kèm viền đỏ & thông báo – trước đây vài cặp bậc D đánh hơn 5 phút chưa xong. Trận trung bình vẫn ~50–60 giây.
  - Bậc A: Kiếm Sĩ Nhật Luân 272→350 máu, 13→16.5 sát thương; Tử Thần Hắc Nguyệt 268→269 máu, 13→13 sát thương; Huyết Nhãn Mangekyo 262→253 máu, 12→11.5 sát thương; Lỗ Đen Trọng Lực 272→290 máu, 13→14 sát thương; Từ Trường Cực Đại 276→372 máu, 12.5→17 sát thương; Hư Ảnh Phân Thân 262→410 máu, 12→19 sát thương; Nắm Đấm Co Giãn 268→330 máu, 12→15 sát thương; Đấm Một Phát 262→277 máu, 13→13.5 sát thương; Thiên Thạch Hủy Diệt 255→328 máu, 11.5→15 sát thương; Cổng Dịch Chuyển 300→366 máu, 15→18.5 sát thương; Bumerang Xoáy 278→329 máu, 12.5→15 sát thương; Giật Dây Rối 270→283 máu, 12.5→13 sát thương; Mưa Sao Băng 270→323 máu, 12→14.5 sát thương; Dựng Trạm Năng Lượng 285→326 máu, 12→13.5 sát thương
  - Bậc B: Hỏa Quyền Đế Vương 222→192 máu, 11→9.5 sát thương; Lôi Ảnh Nhẫn Giả 225→312 máu, 10.5→14.5 sát thương; Nữ Hoàng Băng Tuyết 215→379 máu, 10→17.5 sát thương; Axit Ăn Mòn 220→265 máu, 10.5→12.5 sát thương; Sóng Âm Chấn Động 225→455 máu, 10.5→21 sát thương; Lôi Điện Liên Hoàn 215→314 máu, 10.5→15 sát thương; Xạ Thủ Ngủ Gật 200→222 máu, 8.5→9.5 sát thương; Nhóc Bút Chì Lém Lỉnh 210→357 máu, 9→15.5 sát thương; Thám Tử Sút Bóng 205→303 máu, 9.5→14 sát thương; Xích Neo Đậu 225→302 máu, 10→13.5 sát thương; Bẫy Tơ Nhện 225→350 máu, 10→15.5 sát thương; Hoán Đổi Vị Trí 208→292 máu, 9.5→13.5 sát thương
  - Bậc C: Vua Hải Tặc Cao Su 188→331 máu, 9.5→17 sát thương; Kiếm Sĩ Tam Kiếm 182→313 máu, 9→15.5 sát thương; Thợ Săn Sấm Sét 176→295 máu, 9→15 sát thương; Con Lắc Thời Gian 182→390 máu, 9→19.5 sát thương; Khiên Kính Phản Xạ 185→315 máu, 9→15.5 sát thương; Bẫy Nổ Xung Kích 178→320 máu, 9→16.5 sát thương; Tia Sét Vàng 192→393 máu, 9→18.5 sát thương; Ngôi Sao Hút Lực 190→323 máu, 8→14 sát thương; Rượt Đuổi Liên Hoàn 182→354 máu, 8.5→17 sát thương; Nam Châm Hút 200→316 máu, 9→14 sát thương
  - Bậc D: Học Viên Pháp Sư 138→123 máu, 7.5→6 sát thương; Võ Sĩ Nắm Đấm Thép 142→182 máu, 8→18 sát thương; Tân Binh Khiên Chắn 160→185 máu, 7→11.5 sát thương; Thiết Giáp Nặng 168→245 máu, 8→26.5 sát thương; Tia Sáng Cơ Bản 140→210 máu, 7.5→27 sát thương; Hồi Phục Nhẹ 150→217 máu, 7→22.5 sát thương; Slime Con Tách Đôi 145→180 máu, 7→14.5 sát thương; Cao Su Tích Lực 150→221 máu, 7.5→25.5 sát thương; Nét Vẽ Bút Chì 148→231 máu, 7.5→30 sát thương; Bắn Tỉa Đứng Yên 148→145 máu, 7→7 sát thương

## [Đấu Trường Quả Cầu Anime – Cân bằng bậc S] – 2026-11-28
- Đấu vòng tròn mô phỏng 17 quả bậc S (mỗi cặp 10 trận, đổi bên): trước cân bằng tỉ lệ thắng trải từ 19% đến 82%; sau cân bằng **42%–59%**. Chỉ tăng sức mạnh (không giảm quả nào):
  - Thái Dương Bùng Nổ: máu 325→410, sát thương 15→19, hồi chiêu 6→5 giây
  - Ký Sinh Trùng: máu 272→300, sát thương 12→14, hồi chiêu 8.5→7 giây
  - Bản Năng Vô Cực: máu 322→355, sát thương 15→17, hồi chiêu 10→8.5 giây
  - Kiến Tạo Tường Băng: máu 310→350, sát thương 13→14, hồi chiêu 5.5→5 giây
  - Vua Nguyền Hồn: máu 345→390, sát thương 16→18, hồi chiêu 12→10.5 giây
  - Bão Tố Lốc Xoáy: máu 320→350, sát thương 13→14, hồi chiêu 7.5→7 giây
  - Đảo Nghịch Quy Luật: máu 310→345, sát thương 13→15, hồi chiêu 7→6.5 giây
  - Vua Slime Phân Tách: máu 160→180, sát thương 10→11
  - Đổi Trọng Lực: máu 305→325, sát thương 13→14
  - Tinh Vân Hủy Diệt: máu 340→360, sát thương 15→16, hồi chiêu 10→9 giây
  - Nhật Thực Thiên Thạch: máu 315→335, sát thương 13→14, hồi chiêu 7→6.5 giây
  - Mèo Máy Bảo Bối: máu 340→365, sát thương 14→15
  - Nghịch Đảo Nhân Quả: máu 330→355, sát thương 14→16
  - Móc Câu Nảy Tường: máu 320→340, sát thương 14→15

## [Đấu Trường Quả Cầu Anime – 8 bóng Thiên Địa & 5 bản đồ mới] – 2026-11-28
- **8 quả bóng 🌍 Thiên Địa** (tổng 63 quả; có bộ lọc "🌍 Thiên địa" trong Bộ sưu tập), engine thêm môi trường toàn sân (nhật thực, gió bão, trọng lực, đảo nghịch), ranh giới sân thu hẹp và tường chắn bóng/đạn:
  - S **Nhật Thực Thiên Thạch** – sân tối sầm có quầng sáng, 5 thiên thạch rơi (55% thắng trước bậc S).
  - S **Thu Hẹp Lãnh Địa** – vòng ranh giới co lại dồn mọi bóng vào giữa sân, hết giờ bùng nổ đẩy văng (62%).
  - S **Đảo Nghịch Quy Luật** – 4 giây địch rối loạn hướng, va chạm/nảy của bản thân thành tăng tốc + hồi máu (47%).
  - S **Bão Tố Lốc Xoáy** – gió thổi lệch quỹ đạo, 2 cột lốc xoáy, 4 tia sét (48%).
  - S **Kiến Tạo Tường Băng** – 2 tường băng chặn bóng & làm mặt nảy cho đạn (55%; nâng từ A vì mạnh vượt bậc A).
  - S **Đổi Trọng Lực** – luân phiên Trôi Lướt (địch mất bám) / Hố Trọng Lực kéo về tâm (56%; nâng từ A).
  - A **Mưa Sao Băng** – 5 vệt sao băng bay chéo, nổ nhẹ, để lại vệt sáng lấp lánh (47% trước bậc A).
  - A **Dựng Trạm Năng Lượng** – trạm tiếp sức (tăng tốc + hồi máu) và trạm xung kích bắn địch lại gần (60%).
- **5 bản đồ mới** (chọn trong Phòng Chờ, đồng bộ khi chơi online): 🌸 Rừng Anh Đào (cánh hoa rơi), 🌋 Lõi Núi Lửa (vết nứt dung nham, tàn lửa), ❄ Băng Nguyên Cực Quang (cực quang, tuyết), 🌃 Thành Phố Neon (lưới neon, tia quét, mưa đêm), 🌊 Đáy Đại Dương (ánh nước, tia nắng, bong bóng, san hô).
- Sửa lỗi: hiệu ứng toàn sân của trận trước không còn sót sang trận sau.

## [Đấu Trường Quả Cầu Anime – Xếp Hạng: đối thủ máy sau 10 giây · Móc Câu nhanh hơn] – 2026-11-28
- Đấu Xếp Hạng: tìm người 10 giây, không có thì vào trận với đối thủ máy cùng hạng (tên người chơi ngẫu nhiên). Máy mạnh dần theo hạng: Tân Binh/Đồng dùng bóng A (+5%/+7% máu & sát thương), từ Bạc dùng bóng S (+0…8%). Đo mô phỏng với người cầm bóng S: ~77% thắng ở Tân Binh → ~52% ở Bạc → ~20–27% ở Cao Thủ/Thách Đấu.
- Máy chủ (`orb_ranked_bot_*`): trận máy tính 60% điểm, tối đa 10 trận có điểm / 24 giờ, trận phải kéo dài ≥ 12 giây, bỏ trận giữa chừng tính thua; mỗi trận chỉ tính một lần. Cần chạy lại `supabase/dau-truong-xep-hang.sql`.
- **Móc Câu Nảy Tường**: hồi chiêu 7 → 5,5 giây (đo mô phỏng: 37% → 65% thắng trước bậc S).

## [Đấu Trường Quả Cầu Anime – Đấu Xếp Hạng (bản đầu)] – 2026-11-28
- **🏆 Đấu Xếp Hạng** trên trang ⚔ Phòng đấu: 1 đấu 1 với người thật (không có máy), ghép đối thủ gần trình độ (MMR, khoảng ghép nới dần theo thời gian chờ), phòng xếp hạng tự vào trận khi cả hai sẵn sàng.
- **RP / MMR tính trên máy chủ** (Supabase `orb_ranked_*`): chỉ cộng/trừ khi hai bên báo cùng người thắng; một bên thoát giữa trận → bên còn lại được tính thắng sau 90 giây (chỉ khi cả hai đã xác nhận vào trận – không thể bịa trận với ID bất kỳ); kết quả lệch nhau → không tính điểm. Mỗi trận chỉ tính một lần.
- 8 bậc với huy hiệu tự vẽ: Tân Binh · Đồng · Bạc · Vàng · Bạch Kim · Kim Cương (mỗi bậc 4 cấp IV→I, 100 RP/cấp) · Cao Thủ (≥ 2100 RP) · Thách Đấu (Cao Thủ trong top 100). 5 trận phân hạng (điểm ×2, thua không trừ), 3 trận chống tụt bậc ngay sau khi lên bậc, giảm điểm khi đấu lặp lại cùng một người trong ngày.
- Màn kết quả trận có ô RP (thắng/thua, thăng hạng có hiệu ứng), 📊 Bảng xếp hạng (toàn máy chủ / bạn bè), 📜 Lịch sử, ô hạng trong Hồ sơ và huy hiệu hạng cạnh tên trong danh sách bạn bè / hồ sơ người chơi.
- Đếm ngược chọn hướng xuất phát trước trận: **3 → 5 giây**.
- Cần chạy `supabase/dau-truong-xep-hang.sql` trên Supabase (xem `docs/DAU_TRUONG_SETUP.md`, bước 5). Trên link Claude: thẻ Xếp Hạng hiện khoá kèm lý do.

## [Đấu Trường Quả Cầu Anime – Slime lớn lại & Slime Con tách thật] – 2026-11-28
- **Vua Slime (S)**: slime con nào sống sót 3 giây không bị giết sẽ **lớn lại thành Vua Slime ban đầu** (đủ máu, đủ cỡ) – tối đa 2 lần mỗi trận, tối đa 4 slime cùng lúc; có vòng đếm ngược quanh slime con. Chỉ số gốc 160 máu / 10 sát thương để cân bằng (~61% thắng trước bậc S).
- **Slime Con Tách Đôi (D)**: trước chỉ "sống thêm" 5 giây, nay **tách đôi thật** khi nhận sát thương (tới khi còn dưới 80 máu); ~59% thắng trước bậc D.
- Thanh máu cả bầy slime tính cả slime đã lớn lại; đồng bộ vòng đếm ngược cho người chơi online.

## [Đấu Trường Quả Cầu Anime – Vua Slime tách đôi vô hạn & hình bảo bối Mèo Máy] – 2026-11-28
- Vua Slime: mỗi lần nhận sát thương tách làm đôi, mỗi nửa mang nửa số máu hiện có; không giới hạn số đời, chỉ dừng khi slime còn dưới 8 máu. Mỗi slime con giữ nguyên sát thương (tổng sát thương cả bầy nhân đôi mỗi lần tách). Cân bằng ~57% thắng trước bậc S.
- Thanh máu gộp cả bầy slime (×n), đồng bộ slime mới sinh trong trận online.
- Mèo Máy Bảo Bối: mỗi lần rút bảo bối hiện bong bóng có hình vẽ bảo bối + tên cạnh bóng (2 món khi túi quá tải), đồng bộ cho người chơi online.

## [Đấu Trường Quả Cầu Anime – Mèo Máy Bảo Bối biến ảo hơn] – 2026-11-28
- **Mèo Máy Bảo Bối** (trước: 0/60 trận thắng trước 10 quả cấp S) → **Túi Bảo Bối 6 món**, rút mỗi 4,3 giây, 20% **túi quá tải** rút 2 món: Cánh Cửa Thần Kỳ (dịch chuyển sau lưng địch, lao +20) · Chong Chóng Tre (bay tăng tốc + **né 40% va chạm** 3 giây) · Đèn Pin Thu Nhỏ (địch nhỏ & chậm & **−30% sát thương va chạm**) · **Súng Không Khí** (3 viên khí tự đuổi, đẩy văng) · **Áo Choàng Đảo Ngược** (bật ngược đạn địch thành đạn của mình + phản 50% sát thương, 3 giây) · **Máy Thời Gian** (tua ngược vị trí & máu về ~3 giây trước, hồi tối đa 80). Biểu tượng bảo bối hiện trên đầu khi dùng.
- Đo mô phỏng: thắng **56%** (45/80) trước 10 quả cấp S khác.

## [Đấu Trường Quả Cầu Anime – 10 bóng cơ học đặc biệt] – 2026-11-28
- **10 quả bóng ⚙ Cơ học** (tổng **55 quả**), lập trình theo từng giai đoạn:
  - S **Móc Câu Nảy Tường**: GĐ1 đứng yên hoàn toàn + bắn móc có dây; GĐ2 móc nảy tường & ghi nhớ điểm chạm (≤ 5 lần, trượt thì thu dây); GĐ3 trúng địch → kéo ngược qua từng điểm nảy về đập vào Móc Câu (26 + choáng 0,8 giây).
  - S **Ký Sinh Trùng**: kén bám 4,5 giây (vẽ xúc tu), rút 2 HP/0,5 giây hồi cho bản thân, chậm 25%, hết giờ nổ thêm 8.
  - A **Cổng Dịch Chuyển** (Cổng Xanh ngẫu nhiên quanh địch, Cổng Cam ngẫu nhiên; bóng & đạn qua cổng giữ vận tốc, hồi 0,8 giây) · **Bumerang Xoáy** (vòng cung, nảy tường, tự quay về; trúng cả đi lẫn về, lượt về kéo địch) · **Giật Dây Rối** (sợi chỉ 3,5 giây kéo lệch quỹ đạo địch theo hướng mình, đổi hướng gắt → giật mạnh).
  - B **Xích Neo Đậu** (địch bị giới hạn bán kính 170px quanh neo, căng xích bị giật lùi) · **Bẫy Tơ Nhện** (lưới 6 giây: địch chậm 60%, chủ lưới tăng tốc & lao tới cắn hút máu) · **Hoán Đổi Vị Trí** (tia đánh dấu → đổi chỗ tức thời + sóng xung kích hai đầu).
  - C **Nam Châm Hút** (từ trường 3 giây hút bóng & đạn địch, giáp −30%, va chạm +35%). D **Bắn Tỉa Đứng Yên** (đứng yên 0,8 giây có tia ngắm rồi bắn đạn nhanh nảy 1 lần).
- Lõi trận đấu: đứng yên hoàn toàn, chậm 25% / 60%, đạn có hàm khi trúng, mỗi quả bóng tự vẽ hiệu ứng riêng (dây, xích, cổng, lưới…). Nguồn gốc mới **⚙ Cơ học** trong Bộ sưu tập; Vòng Quay đủ 55 ô.
- Cân bằng bằng mô phỏng (12 trận/quả với 3 bóng cùng cấp): đa số thắng 4–8/12.

## [Đấu Trường Quả Cầu Anime – đạn tự truy đuổi, cân bằng Lục Nhãn & Vua Slime] – 2026-11-28
- **Đạn chiêu tự truy đuổi kẻ địch**: mọi đạn bắn ra tự bẻ hướng về mục tiêu (mặc định 2,4 rad/giây – vẫn né được khi chạy nhanh); mục tiêu bị hạ → chuyển sang địch gần nhất chưa trúng. Tính toán theo thời gian mô phỏng nên vẫn đồng bộ khi chơi trực tuyến.
- **Lục Nhãn Vô Hạ Hạn** mạnh hơn: Hư Thức: Tử tự truy đuổi (bám nhẹ), bay nhanh hơn (360 → 380), hồi chiêu 8,5 → 8 giây; sát thương 44 → 30 để bù cho việc gần như luôn trúng. Đo mô phỏng: đấu 1-1 với 8 quả cấp S thắng ~82% (trước ~69%), Hỗn Chiến 6 quả S đứng nhất ~25% (trước ~19%).
- **Vua Slime Phân Tách** giảm: tách đôi hồi 30% / 18% HP (trước 45% / 25%), slime con 5 sát thương, 5 giây – trước đó thắng 9/16 trận Hỗn Chiến cấp S.

## [Đấu Trường Quả Cầu Anime – khôi phục dữ liệu] – 2026-11-27
- Hồ sơ → **🛟 Khôi phục dữ liệu**: liệt kê mọi bản sao tìm được – tiến độ Khách & bản sao trên máy này, bản sao lưu trên tài khoản (orb_save_backups, chỉ của chính mình) – kèm tên, vàng, số trận, số bóng, thời gian; bấm 2 lần để khôi phục (bản đang dùng được cất lại để hoàn tác; giữ tài khoản & ID).
- **Mã chuyển dữ liệu** (DTQC1:…): sao chép ở nơi có dữ liệu cũ (vd. link Claude, trình duyệt khác) → dán ở nơi mới → khôi phục và lưu lên tài khoản.

## [Đấu Trường Quả Cầu Anime – file cài đặt máy chủ gộp] – 2026-11-27
- `supabase/dau-truong-setup.sql`: gộp 2 migration tài khoản/sao lưu + hòm thư/quản trị để chạy **1 lần** trong SQL Editor (đã thử chạy 2 lần liên tiếp trên PostgreSQL 16, không lỗi).
- Game: khi máy chủ chưa có bảng Đấu Trường, thẻ Tài khoản báo rõ "Máy chủ chưa bật lưu tài khoản… cần chạy file cài đặt" thay vì lỗi chung.

## [Đấu Trường Quả Cầu Anime – biểu tượng game] – 2026-11-27
- Huy hiệu game mới (SVG tự vẽ: khiên viền vàng, quả cầu lửa trung tâm va chạm 2 quả cầu xanh/tím, kiếm chéo, nền tím huyền ảo): `icon.svg`, `icon-512.png`, `icon-192.png`, `apple-touch-icon.png` (180), `favicon-32.png`, ảnh chia sẻ `og-image.png` (1200×630) trong `dau-truong/`; bản gốc `docs/brand/dau-truong-emblem.svg`.
- Trang game khai báo favicon, biểu tượng "Thêm vào màn hình chính" (iPhone/Android, `manifest.webmanifest`, chạy toàn màn hình), màu thanh trình duyệt và thẻ Open Graph (ảnh xem trước khi gửi link qua Zalo / Messenger / Facebook). Huy hiệu hiện cạnh tiêu đề ở Sảnh.

## [Đấu Trường Quả Cầu Anime – quay 10 lần] – 2026-11-27
- Vòng Quay May Mắn có nút **🎰 Quay 10 lần (1.000 Vàng)** (cũng có ở Cửa hàng): mỗi lượt theo đúng tỉ lệ cấp như quay đơn; vòng quay dừng ở phần thưởng tốt nhất rồi hiện **bảng 10 kết quả** (cấp cao trước, "MỚI!" / "+40" cho bóng trùng) và dòng tổng: số bóng mới · số bóng trùng → vàng quy đổi. Nhiệm vụ quay ngày/tuần/tháng được cộng 10 lượt.

## [Đấu Trường Quả Cầu Anime – giữ màn hình sáng] – 2026-11-27
- Điện thoại không còn tự tắt màn hình giữa trận (trận tự đánh, người chơi không chạm): dùng **Screen Wake Lock** khi đang mở game, tự xin lại khi quay lại tab / sau lần chạm đầu. Công tắc **☀ Giữ màn hình sáng khi chơi** trong Cài đặt (mặc định bật, lưu theo tài khoản). Trình duyệt chưa hỗ trợ → hiện hướng dẫn tăng "Tự động khóa".

## [Đấu Trường Quả Cầu Anime – 15 bóng hoạt hình & quà tân thủ] – 2026-11-27
- **15 quả bóng hoạt hình** (tên riêng, nhân vật gốc ghi ở mục "Cảm hứng"; hình chibi tự vẽ, không dùng hình gốc) – tổng **45 quả**:
  - S: Mèo Máy Bảo Bối (bảo bối ngẫu nhiên: Cánh Cửa Thần Kỳ / Chong Chóng Tre / Đèn Pin Thu Nhỏ) · Tề Thiên Đại Thánh (3 phân thân + Gậy Như Ý) · Vua Slime Phân Tách (tách đôi tái sinh tối đa 2 lần).
  - A: Nắm Đấm Co Giãn (tay co giãn đấm xa, va chạm bật mạnh) · Đấm Một Phát (dồn lực, lao +34, đẩy lùi cực mạnh) · Thiên Thạch Hủy Diệt (vòng cảnh báo rồi thiên thạch giáng xuống, rung sân).
  - B: Xạ Thủ Ngủ Gật (bắn chính xác, 25% chí mạng xuyên thấu) · Nhóc Bút Chì Lém Lỉnh (nhảy tưng, tiếp đất gây choáng) · Thám Tử Sút Bóng (bóng nảy 4 lần, làm chậm).
  - C: Tia Sét Vàng · Ngôi Sao Hút Lực · Rượt Đuổi Liên Hoàn. D: Slime Con Tách Đôi · Cao Su Tích Lực · Nét Vẽ Bút Chì.
- Cơ chế mới dùng chung trong trận: thu nhỏ đối thủ, chống chết/tách đôi (`onLethal`), đạn làm chậm, thiên thạch có cảnh báo, phân thân/slime con bám đuổi, tay đấm co giãn, bóng sút nảy. Ngẫu nhiên trong trận dùng RNG có hạt giống (đồng bộ khi chơi trực tuyến).
- Nguồn gốc mới **🎨 Hoạt hình** (lọc trong Bộ sưu tập); Vòng Quay có đủ 45 ô ghi tên + cấp; bảng chọn bóng vẫn xếp bóng sở hữu lên đầu theo S → D. Thành tích "Đại Gia Bóng" = sở hữu đủ 45 quả.
- **Quà tân thủ**: lần đầu nhận thưởng đủ 4 nhiệm vụ ngày → **1 quả bóng cấp A ngẫu nhiên** chưa sở hữu (đã có đủ cấp A → 300 vàng), hiện trong màn chúc mừng; có dòng nhắc tiến độ ở tab Hôm nay.

## [Đấu Trường Quả Cầu Anime – bảng chọn bóng bật lên] – 2026-11-27
- Phòng Chờ: bỏ danh sách bóng cố định ở cạnh/cuối trang; **bấm vào ô của mình** (hoặc ô máy khi được đổi) → bảng chọn bóng bật lên, **chọn xong tự đóng**. Bấm Sẵn sàng khi chưa chọn cũng mở bảng. Ô của mình nhấp nháy viền vàng + "👆 Bấm để chọn bóng" khi chưa chọn; đã chọn có "✏ Đổi bóng".
- Đội hình và nút Sẵn sàng / Bắt đầu đưa lên ngay dưới mã phòng; Chế độ & Bối cảnh chuyển xuống dưới. Trên điện thoại thẻ bóng trong bảng được thu gọn (ẩn thanh chỉ số, mô tả chiêu 2 dòng).

## [Đấu Trường Quả Cầu Anime – nhiệm vụ tuần & tháng] – 2026-11-27
- Khung Nhiệm vụ ở Sảnh có 3 tab **Hôm nay · Tuần này · Tháng này** (số nhiệm vụ chờ nhận trên từng tab, đếm ngược tới lúc làm mới).
- **Tuần** (làm mới thứ Hai 0:00): chơi 15 trận +80 · thắng 8 +120 · quay 3 lần +60 · 3 trận trực tuyến +100 · thắng 2 trận Hỗn Chiến +90.
- **Tháng** (làm mới ngày 1): chơi 60 trận +300 · thắng 30 +450 · thắng 10 trận bằng bóng C/D +250 · 10 trận trực tuyến +350 · quay 10 lần +200 · mở khóa 3 quả cầu mới +300.
- Tiến độ mới: trận trực tuyến, thắng Hỗn Chiến, mở khóa quả cầu mới. Một trận cộng cho cả ngày/tuần/tháng; nhận thưởng hiện màn chúc mừng; bản lưu cũ giữ nguyên tiến độ nhiệm vụ ngày.

## [Đấu Trường Quả Cầu Anime – chúc mừng mỗi lần nhận quà] – 2026-11-27
- Có quà mới trong hòm thư → thông báo nổi "🎁 Bạn có quà mới!" (tên quà, số vàng, nút Mở hòm thư).
- Nhận nhiều thư cùng lúc → màn chúc mừng hiện **từng món quà** (kèm tên thư) và tổng vàng; nhận thưởng **nhiệm vụ hằng ngày** cũng hiện màn chúc mừng.
- Khi chưa tải được tiến độ tài khoản: chỉ báo 1 lần (không lặp mỗi 15 giây).
- `docs/DAU_TRUONG_SETUP.md`: hướng dẫn chạy migration Đấu Trường trong SQL Editor (workflow Deploy Supabase đang bỏ qua vì repo chưa có khóa bí mật).

## [Đấu Trường Quả Cầu Anime – Hòm thư & app quản trị] – 2026-11-27
- **Database (`20261216000001_orb_mail_admin.sql`)**: chụp toàn bộ bản lưu trước khi nâng cấp; bảng `orb_mail`, `orb_admin_log`; hàm người chơi `orb_mail_read`, `orb_mail_hide`, `orb_mail_claim` (máy chủ cộng vàng + đánh dấu đã nhận trong 1 giao dịch, kiểm tra phiên bản bản lưu); hàm admin `orb_admin_stats`, `orb_admin_players`, `orb_admin_player`, `orb_admin_send_mail` (từng người / tất cả, ≤ 1.000.000 vàng/thư, hạn nhận), `orb_admin_mail_log`. Tất cả hàm admin kiểm tra bảng `admins` ở máy chủ.
- **Game**: nút 📬 hòm thư ở thanh trên (số thư mới, rung nhẹ khi có thư mới), mở thư, nhận quà / nhận tất cả, đánh dấu đã đọc, xoá thư đã nhận; **màn mở quà** (nền tối, tia sáng, hộp quà mở, vàng đếm lên, "Chúc mừng", Xác nhận) – không phát lại khi mở thư đã nhận.
- **App quản trị** `dau-truong/admin.html`: tổng quan, tìm/xem người chơi, gửi quà vàng, lịch sử gửi, sao lưu toàn bộ.
- Kiểm thử đầu-cuối bằng supabase-js thật + SQL thật (PostgreSQL 16, RLS, vai trò authenticated/anon): người thường bị chặn khỏi app admin; admin gửi quà; người chơi nhận +500 (100 → 600), nhận lần 2 bị từ chối, tải lại vẫn 600 khớp database.

## [Đấu Trường Quả Cầu Anime – Hỗn Chiến 6 người, bắt buộc tài khoản] – 2026-11-27
- **Hỗn Chiến**: tối đa **6 ô**, chỉ cần **2** người chơi/máy là bắt đầu được – ô trống tự bỏ qua; vị trí xuất phát chia đều theo vòng tròn (2–6 quả). Trực tuyến: chủ phòng gửi kèm danh sách ô vào trận để mọi máy khớp đúng quả bóng của mình. Các chế độ đội (1v1, 2v2, 4v4) vẫn phải đủ ô.
- **Người chơi mới / chưa đăng nhập** (trên link GitHub): màn "Chào mừng" bắt buộc tạo tài khoản hoặc đăng nhập để sao lưu tiến độ; tiến độ đang có trên máy được giữ. Không kết nối được máy chủ → có nút chơi tạm. Link Claude không có máy chủ tài khoản nên không bắt buộc.

## [Đấu Trường Quả Cầu Anime – Giai đoạn 1: tài khoản & lưu trên máy chủ] – 2026-11-27
- **Database (migration `20261215000001_orb_accounts.sql`)**: thêm bảng `orb_saves` (1 bản lưu / tài khoản, có số phiên bản, ID người chơi `#XXXXXX` duy nhất) và `orb_save_backups` (sao lưu tự động ≤ 20 bản). RLS: chỉ đọc bản của chính mình; không ghi thẳng vào bảng – mọi lần ghi qua hàm `orb_save_put` (security definer): kiểm tra phiên bản (chống máy cũ ghi đè máy mới), giữ cố định ID người chơi, báo trùng ID. Không sửa bảng nào của game câu cá. Đã chạy thử trên PostgreSQL 16 (kể cả chạy lại lần 2).
- **Game**: đăng nhập / tạo tài khoản **dùng chung với game câu cá** (cùng phiên đăng nhập `dccc_auth`); tiến độ Khách trên máy được đưa lên tài khoản lần đầu, giữ nguyên ID; đăng nhập máy khác tải đúng tiến độ; xung đột giữa 2 máy → tải bản mới nhất và báo; đăng xuất → quay về tiến độ Khách của máy (không mất). Thẻ Tài khoản ở Hồ sơ, biểu tượng ☁/⏳/⚠ cạnh ID, nhắc đăng nhập ở Sảnh khi đang là Khách.
- **Sao lưu dữ liệu người chơi** (trong database, không xuất ra GitHub vì repo công khai): `auto` (bản cũ trước khi ghi đè, 20 bản), `daily` (30 ngày), `snapshot:*` & `before_restore` (180 ngày). Admin: `orb_snapshot_all` (chụp toàn bộ – chạy được trong migration), `orb_admin_backups` (xem theo ID #XXXXXX), `orb_admin_restore` (khôi phục, cất bản hiện tại trước). Trình duyệt giữ thêm 3 bản gần nhất + tiến độ Khách. Hướng dẫn: `supabase/README.md`.
- Giới hạn còn lại (giai đoạn 2 sẽ xử lý): vàng và kết quả trận vẫn do trình duyệt tính rồi gửi lên.

## [Đấu Trường Quả Cầu Anime – phí đổi tên] – 2026-11-27
- Đổi tên ở Hồ sơ: **lần đầu miễn phí**, sau đó tốn Vàng và **gấp đôi mỗi lần** (100 → 200 → 400 …); bấm 2 lần để xác nhận, báo rõ khi thiếu vàng. Người chơi cũ đã đặt tên coi như đã dùng lượt miễn phí.

## [Đấu Trường Quả Cầu Anime – Sảnh kiểu mobile & chơi trực tuyến trên GitHub Pages] – 2026-11-27
- **Chơi trực tuyến + kết bạn trên link GitHub Pages**: phòng đấu, bạn bè, người online dùng **Supabase Realtime** (kênh broadcast công khai, khóa anon) của dự án hiện có; không thêm bảng database. Bước đăng Pages chạy `scripts/build-dau-truong.mjs` để chép supabase-js (bản đã khóa 2.119.0) và ghi `online-config.js` từ biến `SUPABASE_URL` / `SUPABASE_ANON_KEY`. Trên link Claude vẫn dùng kết nối của Claude.
- **Sảnh Chính kiểu game mobile**: thanh trên (avatar, tên, cấp, ID, vàng, cài đặt) + thanh điều hướng dưới 5 mục (Sảnh · Phòng đấu · Bạn bè · Bộ sưu tập · Hồ sơ) + trang Cửa hàng (Vòng Quay).
  - Phòng đấu: Tạo phòng · Vào bằng mã · **Ghép trận ngẫu nhiên** (phòng công khai) · Đấu với máy – dùng lại hệ thống phòng sẵn có.
  - Bạn bè 3 tab: Bạn bè · Lời mời (nhận/đã gửi) · Tìm kiếm theo ID; xem hồ sơ người chơi khác, mời vào phòng, huỷ kết bạn.
  - Bộ sưu tập: phân loại theo cấp, lọc nguồn gốc / sở hữu, tìm kiếm, trang bị & yêu thích.
  - Hồ sơ: đổi tên, cấp độ (tính từ số trận/thắng), danh hiệu từ thành tích, trạng thái & biểu cảm, lịch sử 20 trận gần nhất.
- Dữ liệu người chơi vẫn lưu trên trình duyệt (khóa lưu cũ, thêm trường mới – không mất tiến độ).
- Ẩn công cụ thử nghiệm (+100 Vàng, Mở khóa tất cả) khỏi bản chơi thật; chỉ hiện khi mở link có `?dev`.

## [Đấu Trường Quả Cầu Anime] – 2026-11-27
- Thêm game riêng 1 file **Đấu Trường Quả Cầu Anime** tại `apps/game-client/public/dau-truong/index.html` → đăng kèm GitHub Pages ở đường dẫn `/dau-truong/`. Game câu cá không đổi.
- Gồm: Sảnh Chính (hồ sơ, mã kết bạn, trạng thái & biểu cảm, bóng trưng bày, nhiệm vụ hằng ngày, thành tích, Bộ Sưu Tập 30 bóng có tìm kiếm/lọc) → Phòng Chờ (1v1/2v2/4v4/Hỗn Chiến, ô trống mời người chơi hoặc thêm máy, chọn bóng – bóng sở hữu lên đầu, Sẵn sàng) → Sàn Đấu (đếm ngược 3 giây, chọn hướng xuất phát).
- Chơi trực tuyến và kết bạn chỉ hoạt động khi mở qua link Claude; bản GitHub Pages chơi với máy (hiện cảnh báo rõ ràng).

## [Gỡ HERO ARENA] – 2026-11-27
- Theo yêu cầu chủ dự án: gỡ hoàn toàn game riêng HERO ARENA (`apps/hero-arena`, `packages/hero-arena-core`, script, E2E, bước đăng `/hero-arena/` trên GitHub Pages, bản trên claude.ai). Game câu cá không đổi. Code cũ vẫn còn trong lịch sử git (commit a77a1c8 → 23486dc) nếu cần khôi phục.

## [0.60.1] – 2026-11-24
### Sửa lỗi
- **Chọn cá trưng bày** (Hồ Sơ): hiện **toàn bộ cá** (trước chỉ 18 con) kèm **thanh trượt** kéo được, lăn chuột hoặc vuốt trên điện thoại; kéo để cuộn không bị tính nhầm là chọn cá; hiện "Đã chọn n/3 · tổng số cá".

## [0.60.0] – 2026-11-24 – Boss Thế Giới mạnh theo cả máy chủ · câu boss không giới hạn
### Thay đổi
- **Sức mạnh Boss Thế Giới = TỔNG CHIẾN LỰC đội hình của cả máy chủ** lúc boss xuất hiện; **máu = sức mạnh × 10** (tối thiểu 1 triệu). Mỗi lần boss xuất hiện (12h · 15h · 20h · 23h) tính lại → người chơi mạnh lên thì boss cũng mạnh lên. Hiện tại máy chủ ~405 nghìn chiến lực → boss ~4,05 triệu máu (trước cố định 0,8–1,2 triệu).
- **Câu boss KHÔNG GIỚI HẠN đòn** (bỏ giới hạn 15 đòn/lượt): một lượt chỉ kết thúc khi bị boss hạ gục, rút lui, boss chết hoặc hết giờ. **Bị hạ gục được vào lại** – tối đa **3 lượt** mỗi khung giờ.
- Sảnh boss hiện "💪 Sức mạnh boss = tổng chiến lực máy chủ"; ô trận đấu đếm "Đòn N · không giới hạn".
- **Cần Cửu Thiên Thần Long**: ẩn mô tả & chi tiết kỹ năng – chỉ ghi "Cần câu được một vị thần tối cao đánh rơi." (kỹ năng vẫn hoạt động).

## [0.59.0] – 2026-11-24 – Cửu Thiên Thần Long: Thần Thoại 1%
### Thay đổi
- **Cần Cửu Thiên Thần Long** thêm 2 kỹ năng:
  - **Thần Thoại tối thiểu 1%** mỗi lần quăng (ở mọi khu có cá Thần Thoại – trước ~0,2–0,5%).
  - **Xua cá tạp**: tỉ phần cá Thường + Hiếm giảm một nửa, nhường cho cá Quý / Sử Thi / Huyền Thoại.
  - Ví dụ Biển Lửa: Thường 39% → 16%, Hiếm 36% → 15%, Huyền Thoại 2% → 33%, Thần Thoại 0,05% → 1%, Boss 3,3%.
- Kỹ năng bị động mới: **mythic_floor** (Thần Thoại tối thiểu) và **low_tier_cut** (xua cá Thường & Hiếm).

## [0.58.2] – 2026-11-24
### Sửa lỗi
- **Đàn Cá Quý** nay thật sự ra cá quý: trong 3 lần quăng, cá **Sử Thi trở lên chiếm 40%** số cá cắn câu (trước đây chỉ +60 may mắn → Sử Thi+ chỉ tăng ~5% lên ~8%). Cá Thường / Hiếm giảm tương ứng, ví dụ Bến Câu Tân Thủ: cá Thường 74,5% → 41%, Sử Thi+ 4,9% → 39,8%.

## [0.58.1] – 2026-11-24
### Thay đổi
- **Cần Cửu Thiên Thần Long** mạnh hơn: tỉ lệ gặp **BOSS ×10** (trước ×5) và cá **HUYỀN THOẠI & THẦN THOẠI ×10** (trước ×5). Boss ~3,3% mỗi lần quăng; ở Đại Dương Thần Thoại cá Huyền Thoại ~21,8%, Thần Thoại ~0,52%.

## [0.58.0] – 2026-11-24 – Cần LR "Cửu Thiên Thần Long"
### Thêm
- **Cần Cửu Thiên Thần Long (LR)** – nhận bằng mã quà tặng. Ngoại hình mới: thân trắng ngà viền vàng, tay cầm xanh hoàng gia, đầu cần là **vầng hào quang tia vàng + đôi cánh vàng + trăng khuyết ôm ngọc tinh tú cầu vồng + vương miện**.
  - Kỹ năng **Thần Long Triệu Hồi**: tỉ lệ gặp **BOSS ×5** (kể cả Boss siêu hiếm, nâng luôn trần tỉ lệ), cá **HUYỀN THOẠI & THẦN THOẠI ×5**, +30 may mắn, 20% chí mạng x2,5, +40% sát thương Boss, dây tự hồi 12 độ bền/giây.
  - Ví dụ: Boss ~1,7% mỗi lần quăng (Huyết Ma Long ~0,33%); ở Đại Dương Thần Thoại cá Huyền Thoại ~12,9% (Huyết Ma Long ~2,9%).
  - Chỉ số chiến đấu nhỉnh sau Cần Huyết Ma Long (vẫn là cần mạnh nhất về lực kéo / độ bền).
- Kỹ năng bị động mới cho cần / nhân vật: **dụ Boss** (boss_lure) và **dụ cá Thần** (mythic_lure).

## [0.57.1] – 2026-11-23
### Thêm
- **Mã quà tặng 5 Đá Tiến Hoá Thần** (Cài Đặt → 🎁 Mã quà; mỗi tài khoản dùng 1 lần). Mã quà tặng nay tặng được cả Đá Tiến Hoá; nhận xong hiện màn CHÚC MỪNG với phần quà.

## [0.57.0] – 2026-11-23 – Bóng Tối & Ánh Sáng áp chế hệ tự nhiên
### Thay đổi
- **Bóng Tối & Ánh Sáng ÁP CHẾ 5 hệ tự nhiên** (Kim, Mộc, Thủy, Hỏa, Thổ): đánh hệ tự nhiên **×1,5**, bị hệ tự nhiên đánh chỉ **×0,75**. Bóng Tối ⇄ Ánh Sáng vẫn khắc lẫn nhau; vòng khắc Kim → Mộc → Thổ → Thủy → Hỏa → Kim giữ nguyên.
- Áp dụng mọi nơi tính khắc hệ: Đấu Sinh Tử, đấu cá, PvP, Boss Thế Giới (Khế Tinh – Ánh Sáng & Măng Cụt – Bóng Tối đánh đội hệ tự nhiên mạnh hơn: chiêu trừ 35% máu).
- Bảng khắc hệ (nút "?") cập nhật: mũi tên vàng "ÁP CHẾ cả 5 hệ tự nhiên".

## [0.56.0] – 2026-11-23 – Bảng chú thích khắc hệ
### Thêm
- **Nút "?" bảng khắc hệ** trong đấu cá (góc phải trên khi đang đánh, và ở màn chọn đội Đấu Sinh Tử). Bấm để xem:
  - Sơ đồ vòng khắc: **Kim → Mộc → Thổ → Thủy → Hỏa → Kim**, **Bóng Tối ⇄ Ánh Sáng** khắc lẫn nhau.
  - Bảng hệ số 7×7 (hàng = cá đánh, cột = cá bị đánh): 🟩 khắc chế ×1,5 · 🟥 bị khắc ×0,75 · ×1 bình thường.
  - Cách tính cho cá song hệ (lấy hệ có lợi nhất, giới hạn ×0,75 … ×1,5).

## [0.55.0] – 2026-11-23 – Biến dị cá song hệ theo từng Đá Tiến Hoá
### Thay đổi
- **Cá song hệ đột biến bằng 5 loại Đá Tiến Hoá như mọi cá** (Ngọc Long Hồn · Lõi Dung Nham · Tinh Thể Băng Hà · Sấm Thạch · Đá Tiến Hoá Thần) – mỗi viên ra **bộ dạng SONG HỆ riêng** của cặp hệ đó, ví dụ cá Kim–Mộc dùng Lõi Dung Nham → Hỏa Viêm / Lục Hỏa / Lam Hỏa / Hắc Hỏa / Kim Hỏa **Thiết-Mộc**.
  - 21 cặp hệ × 24 dạng = **504 dạng** song hệ, cùng cấp bậc & tỉ lệ ra như dạng gốc, **mạnh hơn ~10%**, cá giữ hệ chính.
  - Vẽ trên **chính dáng của từng loài cá lai hai hệ** (thân, đầu, sừng, gai, giáp giữ nguyên) + màu & hiệu ứng của viên đá, vây / vân / mắt màu hệ phụ, sắc hào quang hai hệ.
  - Bộ Sưu Tập: các tab theo viên đá hiện đúng dạng song hệ của loài (ẩn đến khi mở).
- Bỏ thẻ "☯ Song Hệ" riêng (tốn 2 đá) của bản 0.53; cá đã mang dạng Song Hệ cũ vẫn giữ nguyên dạng.

## [0.54.0] – 2026-11-23 – Tân Thủ x2 KN · Cần câu không giới hạn cấp
### Thêm
- **Tân Thủ bắt kịp: người chơi DƯỚI cấp 30 nhận ×2 kinh nghiệm khi câu cá** (cả cá lẫn rác vớt được); đạt cấp 30 tự về bình thường. Màn câu cá hiện "⭐ x2 KN Tân Thủ (đến cấp 30)", kết quả câu ghi "+… KN (x2 Tân Thủ)".
### Thay đổi
- **Cần câu không còn giới hạn cấp**: mọi cần mua bằng vàng chỉ cần đủ vàng (bỏ yêu cầu cấp 3 / 5 / 7 / 10 / 12 / 16 / 20…).

## [0.53.0] – 2026-11-23 – Cá 2 hệ: hệ chính / hệ phụ · Biến dị Song Hệ
### Thay đổi
- **Cá 2 hệ (84 loài cá lai theo dòng): hệ ĐẦU là HỆ CHÍNH, hệ thứ 2 là HỆ PHỤ.** Mọi bậc lai (Boss Lai, Chiến Vương, Thần Thú, Cổ Thú) nay đều mang hệ chính – trước đây Chiến Vương theo hệ 2 và Cổ Thú thành Ánh Sáng / Bóng Tối. Thông tin cá & Bộ Sưu Tập ghi rõ "Chính: … · Phụ: …".
### Thêm
- **Biến dị SONG HỆ** riêng cho cá 2 hệ – 21 cặp hệ × 4 dạng (84 dạng mới), hiếm dần:
  - **SH-1 Song Linh** (45%, cân bằng) · **SH-2 Hộ Thể** (30%, chuyên Máu) · **SH-3 Cuồng Ngư** (18%, chuyên Công) · **SH-4 Thánh Tôn** (7%, toàn diện) – mạnh hơn dạng đơn hệ ~10%.
  - Ngoại hình: thân màu hệ chính, vây / vân / mắt theo hệ phụ; hào quang SH-1 theo hệ chính, SH-2 theo hệ phụ, SH-3 rồng, SH-4 phượng hoàng. Cá **giữ hệ chính**.
  - Đột biến tốn **1 Đá Tiến Hoá hệ chính + 1 viên hệ phụ** (thiếu thì dùng đá vạn năng, Đá Tiến Hoá Thần dùng sau cùng), luôn thành công.
  - Màn Đột biến có thêm thẻ **☯ Song Hệ**; Bộ Sưu Tập có tab **☯ Song Hệ** (ẩn đến khi mở được dạng đó).

## [0.52.2] – 2026-11-23
### Thêm
- **Vòng Quay có ô ✨ Đá TH Thần** (Đá Tiến Hoá Thần – mở 4 dạng đột biến THẦN, dùng thay đá mọi hệ): tỉ lệ **0,5%** mỗi lượt (quay x10 cao hơn ×1,6), trúng hiện màn TRÚNG ĐỘC ĐẮC. Bớt tương ứng từ ô 500 Vàng – tỉ lệ các ô khác không đổi.

## [0.52.1] – 2026-11-23
### Thay đổi
- Gỡ nút **📊 Tỉ lệ** trong màn câu cá – người chơi không xem được bảng tỉ lệ ra cá / rác. Cơ chế may mắn vẫn giữ nguyên (may mắn cao → nhiều cá cấp cao, ít rác).

## [0.52.0] – 2026-11-23 – Chiêu boss gây sát thương · Né / Đỡ chiêu
### Thêm
- **Chiêu boss gây sát thương lên người chơi** (trong lượt đánh): bạn có **thanh máu = tổng máu 3 cá trưng bày** (hiện dưới chân nhân vật). Boss tung chiêu theo lịch **giây 6, rồi mỗi 8 giây**; mỗi chiêu trừ **25%** máu (boss khắc hệ đội: **35%**, đội khắc boss: **15%**).
- **Hết máu = 💀 bị boss hạ gục**: lượt đánh kết thúc sớm (sát thương đã gây vẫn được tính & xếp hạng). Máy chủ tự tính máu theo thời gian và từ chối mọi đòn sau khi gục – không gian lận được.
- **Cảnh báo trước khi boss ra đòn**: dải tên chiêu + "⚠ NÉ NGAY! Bấm B" và vòng đỏ co dần về nhân vật, chuyển **xanh "⚡ NÉ!"** khi tới lúc né.
- **Né / Đỡ chiêu**: bấm **B** (hoặc nút **🛡 Né (B)**):
  - sát lúc chiêu chạm (≤ 0,45 giây trước) → **NÉ HOÀN HẢO**: không mất máu, nhân vật nhảy tránh, "MISS";
  - sớm hơn trong lúc cảnh báo (≤ 1,3 giây) → **ĐỠ ĐÒN**: khiên bảo vệ, chỉ mất 40% sát thương;
  - bấm quá sớm: "Chưa tới lúc né!" (không mất lượt né). Mỗi chiêu tính lần bấm đầu tiên; máy chủ chấm theo đồng hồ của mình.
- Ở sảnh chờ (chưa vào đánh) chiêu boss vẫn chỉ là hiệu ứng.

## [0.51.0] – 2026-11-23 – Boss tung chiêu
### Thêm
- **Boss Thế Giới tung chiêu thức** mỗi 7–11 giây khi đang xuất hiện: gồng sức (năng lượng hút về miệng, ngửa ra sau, dải tên chiêu "⚠ …!") rồi phóng vào người chơi – nhân vật trúng chiêu bị hất lùi, chớp đỏ, rung màn hình. Mỗi boss 2 chiêu riêng theo hệ:
  - 🐉 Thanh Long: **Bão Lá Thanh Long**, **Roi Dây Leo Thần**
  - 🌶 Ớt Hỏa: **Mưa Cầu Lửa Ớt**, **Long Hoả Phun Thiêu**
  - 🍉 Dưa Hấu: **Pháo Nước Dưa Hấu**, **Sóng Thần Hải Quái**
  - 🍍 Dứa Giáp: **Mưa Mảnh Vàng**, **Trận Gai Kim Cương**
  - 🥥 Sầu Riêng: **Đá Gai Lăn Lóc**, **Địa Chấn Sầu Riêng**
  - ⭐ Khế Tinh: **Tinh Quang Xạ Tuyến**, **Thánh Quang Giáng Thế**
  - 🟣 Măng Cụt: **Mực Đen Vực Thẳm**, **Xúc Tu Bóng Tối**
- Chiêu thức chỉ là hiệu ứng – không trừ máu, không đổi sát thương của người chơi.

## [0.50.1] – 2026-11-23 – Boss: cầm đúng cần câu · chuyển động mượt
### Thay đổi
- **Đánh Boss Thế Giới bằng đúng cần câu đang dùng khi câu cá**: thân cần đúng màu, quấn chỉ, tay cầm, máy câu, vật trang trí đầu cần, hào quang / vân sét của cần xịn, dây câu đúng màu khi quăng móc boss. Người chơi khác trong phòng cũng cầm đúng cần của họ.
### Sửa lỗi
- **Boss chuyển động mượt**: trước đây mỗi đòn đánh và mỗi lần cập nhật (4 giây) vẽ lại cả màn → boss khựng, nhảy về chỗ cũ giữa lúc bị giật. Nay chỉ cập nhật số liệu; boss bơi liên tục theo thời gian thật (nhấp nhô, lắc thân, thở phồng, trôi nhẹ), cú giật cần cộng mượt vào rồi trôi về.
- Chớp sáng khi trúng đòn dùng đồng hồ thật (máy yếu không còn bị boss trắng xoá lâu).

## [0.50.0] – 2026-11-23 – Tỉ lệ câu theo chỉ số người chơi · Boss 23h
### Thêm
- **Tỉ lệ ra cá / rác tuỳ theo chỉ số người chơi**: may mắn (nhân vật + bùa) và tỉ lệ hiếm của cần càng cao → **cá cấp cao càng nhiều**, cá thường & rác càng ít. Ví dụ Bến Câu Tân Thủ: may mắn 0 → 22% cá Hiếm trở lên · 9,5% rác; may mắn 50 → 33% · 6% rác; may mắn 150 → 51% · 3,4% rác. Cá hiếm hơn vẫn luôn khó gặp hơn cá cấp dưới.
- Nút **📊 Tỉ lệ** trong màn câu cá: bảng tỉ lệ rác, từng cấp cá (Thường → Thần Thoại) và Boss tính đúng theo chỉ số hiện tại của bạn (kể cả "Đàn cá quý").
- **Boss Thế Giới thêm khung 23h** (23h–23h30): nay có 4 khung **12h · 15h · 20h · 23h**, máu boss khung 23h như khung 20h.
### Thay đổi
- Chọn boss ngẫu nhiên: trong cùng một ngày, khung sau luôn là boss khác khung trước.

## [0.49.1] – 2026-11-23 – Sửa May Mắn & Mùa Cá Lớn
### Sửa lỗi
- **May mắn giờ giảm tỉ lệ vớt rác**: trước đây rác cố định 12% mỗi lần quăng bất kể may mắn → nâng may mắn vẫn ra rác. Nay: may mắn thấp ~9%, +50 may mắn ~6%, +150 may mắn ~3,5% (tối thiểu 2% để còn nhiệm vụ Sinh Thái). "Đàn cá quý" (+60 may mắn) cũng giảm rác.
- **Mùa Cá Lớn câu ra cá lớn thật**: trước đây chỉ nhân cân nặng +35% lúc kéo lên (loài cá & cân nặng vẫn như thường). Nay trong 3 lần quăng: **loài cá to dễ cắn hơn**, cân nặng **luôn ở nửa trên** khoảng của loài rồi **+35%**, cá hiện **to hơn** trên mặt nước, báo "🐋 CÁ KHỔNG LỒ: … kg!". Trung bình nặng gấp ~4–8 lần bình thường.

## [0.49.0] – 2026-11-23 – Câu Boss bằng nhân vật · Phòng boss chung · Nhạc nền mới
### Thêm
- **Đánh Boss Thế Giới bằng NHÂN VẬT của bạn**: nhân vật cầm cần câu đứng bên trái, mỗi đòn canh kim là **quăng dây móc vào miệng boss rồi GIẬT mạnh** (cần cong, boss bị kéo lệch; đòn mạnh giật mạnh hơn). Boss to gấp ~10 lần nhân vật.
- **Lực chiến = tổng 3 cá trưng bày** (Hồ Sơ). Phải **trưng bày đủ 3 cá** mới được vào phòng boss – sảnh boss báo "🏅 Cá trưng bày n/3" và có nút đi trưng bày. Máy chủ lấy đúng 3 cá trưng bày làm đội (cá khoá vẫn dùng được, không mất cá).
- **Phòng boss chung**: thấy nhân vật (đúng ngoại hình, trang phục) và tên của những người chơi khác đang đánh cùng khung giờ, họ cũng quăng dây giật boss mỗi khi ra đòn; "👥 n người trong phòng".
### Thay đổi
- **Không gian đánh boss rộng toàn màn hình**: bỏ khung cá trưng bày bên phải; chỉ còn ô nhỏ góc phải (số đòn, sát thương, Rút lui). Sảnh chờ: khung boss rộng hơn, bảng xếp hạng gọn lại. Tranh nền 7 sảnh boss vẽ lại theo bề rộng mới.
- **Nhạc nền mới vui tươi, hào hứng**: mỗi màn một bài có giai điệu riêng dễ nhớ (Sảnh lễ hội, Câu cá thư thái, Đấu Sinh Tử sôi sục, Boss hùng tráng), bass nảy, rải hợp âm, trống nhẹ, tiếng vang; vòng lặp thứ hai thêm bè hoà âm. Tiếng mềm (không còn chói), nốt ngân liền, lập lịch xa hơn nên không giật khi máy bận.
### Sửa lỗi
- Nhãn "⚠️ Chưa lưu – bấm thử lại" cập nhật bằng đồng hồ thật (trước đây chậm trên máy yếu, bấm thử lại xong vẫn còn cảnh báo).

## [0.48.0] – 2026-11-23 – Sảnh Boss riêng · Boss Cá Trái Cây · Chúc mừng nhận quà
### Thêm
- **Hòm Thư – màn CHÚC MỪNG khi nhận quà**: bấm "🎁 Nhận quà" → tia sáng, pháo giấy, từng món quà hiện lần lượt kèm hình (vàng, kim cương, đá, linh hồn, Đá Tiến Hoá, cá) và số lượng đầy đủ; bấm "Tuyệt vời!" để đóng.
- **Sảnh đánh boss riêng cho từng boss** (vẽ tay + hạt hiệu ứng động): 🌿 Rừng Thanh Long · 🌋 Núi Lửa Ruộng Ớt · 🌊 Biển Dưa Hấu · 🏯 Pháo Đài Dứa Vàng · ⛰ Hang Sầu Riêng · ✨ Thiên Cung Khế · 🌑 Vực Măng Cụt.
- Bố cục mới: **boss bên phải, to gấp 10 lần cá thường** (tràn khung), **đội cá người chơi bên trái**, lao vào mỗi khi ra đòn. Vẫn đánh bằng **thanh kim trượt** (canh kim vào giữa rồi bấm Space / chạm).
### Thay đổi
- **Boss dùng tạo hình Cá Trái Cây**: Thanh Long, Ớt (vẽ đúng dáng trái ớt: đỏ bóng, đài lá + cuống xanh), Dưa Hấu, Dứa (đuôi chùm lá dứa), Sầu Riêng (gai bám viền thân), Khế, Măng Cụt (thân tròn, đuôi đài lá nhọn cong ra). Mọi con đều có vảy.
- **Boss xuất hiện ngẫu nhiên**: mỗi khung giờ chỉ 1 boss, chọn ngẫu nhiên (máy chủ quyết định), hầu như không trùng khung liền trước.

## [0.47.0] – 2026-11-23 – Boss Thế Giới: 7 Boss Trái Cây
### Thêm
- **Boss Thế Giới** lúc **12h · 15h · 20h** (giờ Việt Nam), mỗi lần 30 phút – mọi người chơi đánh chung 1 thanh máu (máy chủ làm trọng tài, trừ máu nguyên tử).
  - Vào đánh bằng đội 3 cá mạnh nhất (cá khoá cũng được – đánh boss **không mất cá**); mỗi lượt 15 đòn canh kim (Space / chạm thanh / chạm boss), tối đa 3 lượt mỗi khung giờ.
  - **Sát thương càng nhiều quà càng nhiều** (gửi Hòm Thư khi hết giờ / hạ boss): hạng 1: 80 💎 · 30.000 🪙 · 60 🔷 · 30 🔮; hạng 2–3; hạng 4–10; còn lại vẫn có quà tham gia.
  - **Người kết liễu** nhận thêm **1 Đá Tiến Hoá đúng hệ của boss** + 20 💎.
  - Bảng sát thương top 10 cập nhật liên tục, hạng & quà dự kiến của mình, đồng hồ đếm ngược tới khung giờ kế tiếp.
  - Nút **🐉 Boss TG** ở sảnh (nhấp nháy "LIVE" khi boss đang xuất hiện).
- **7 Boss Trái Cây** (mỗi hệ 1 con, xoay vòng theo ngày & khung giờ), vẽ tay bằng đồ hoạ trong game – dáng mới, không dùng dáng cá có sẵn:
  🐉 **Thanh Long Long Vương** (Mộc) – rồng phương Đông vảy thanh long, gai lá, sừng, râu dài, đuôi lửa xanh đỏ ·
  🌶 **Ớt Hỏa Long Ngư** (Hỏa) – rồng con thân quả ớt, cánh lửa, cuống ớt làm sừng ·
  🍉 **Dưa Hấu Hải Quái** (Thủy) – bạch tuộc dưa hấu phun nước ·
  🍍 **Dứa Giáp Long Quy** (Kim) – rùa rồng mai mắt dứa, vương miện lá ·
  🌰 **Sầu Riêng Bạo Ngư** (Thổ) – quái cầu gai sầu riêng ·
  ⭐ **Khế Tinh Thần Ngư** (Ánh Sáng) – cá đuối thần hình sao khế ·
  🟣 **Măng Cụt Hắc Mặc Ngư** (Bóng Tối) – mực khổng lồ măng cụt.
### Máy chủ
- Migration `20261211000001_world_boss.sql` (bảng boss, sát thương, phiên đánh + hàm `wb_apply_hit`) – đã áp. Edge Function mới `world-boss` – đã triển khai.

## [0.46.0] – 2026-11-23 – Đấu cá: B canh bảo vệ, V kỹ năng nạp nộ; lên giai không cần đá
### Thay đổi – Đấu cá 3vs3 (máy & người, máy chủ làm trọng tài)
- **B = CANH BẢO VỆ**: canh kim trên thanh như khi đánh – chặn đòn kế tiếp của địch theo độ chuẩn: PERFECT 75% · XANH 55% · VÀNG 30% · ĐỎ 10% (hết giờ = phòng thủ thường 40%). Chặn HOÀN HẢO thưởng +15 nộ.
- **V = KỸ NĂNG** dùng **THANH NỘ** (bỏ hồi chiêu): vào trận nộ = 0; nộ tích từ sát thương địch gây cho mình (mất ~62% máu → đầy 100), dùng kỹ năng thì về 0. Nộ của cả đội (cá ngã thì cá sau thừa hưởng). Máy cũng theo đúng luật này và cũng biết canh bảo vệ.
- **Kỹ năng riêng**: cơ chế theo **HỆ** (Kim khiên · Mộc hồi máu · Thủy sóng mạnh · Hỏa cuồng nộ · Thổ địa chấn · Bóng tối hút máu · Ánh sáng thanh tẩy) + tên & hiệu ứng thêm theo **DẠNG ĐỘT BIẾN / THẾ MẠNH**: chuyên CÔNG đòn kỹ năng ×1,25, chuyên THỦ thêm khiên 30%, chuyên MÁU hồi thêm 15%, dạng huyền thoại / cân bằng có đủ cả ba. Chưa đột biến: thế mạnh theo chỉ số nổi trội của loài. Kỹ năng mạnh hơn trước 20% (vì phải nạp nộ).
- Màn trận: thanh nộ dưới thanh máu mỗi bên, nút "⚡ Nộ x/100" sáng khi đầy, nút "🛡 CANH BẢO VỆ"; báo mức chặn ("CHẶN HOÀN HẢO! −75%").
### Thay đổi – Trưởng thành
- **Lên giai không cần Đá Tiến Hoá** (chỉ vàng + đá nâng cấp + linh hồn); riêng **Cao → Thánh Giai cần 1 viên đá cùng loại** (cá đã đột biến: đá của dạng; chưa đột biến: đá theo hệ cá; đá vạn năng thay được).
- Đột biến là **tuỳ chọn** (nút 🧬 lúc nào cũng được), không còn bắt buộc trước khi lên giai.
### Sửa lỗi
- Từ trận thứ 2 trở đi thanh nộ không hiện (tham chiếu đồ hoạ của trận trước không được làm mới).
- Máy chủ trận đấu triển khai lại với lõi mới (`battle`, `pvp`); trận đang dở dạng cũ vẫn chơi tiếp được (nộ tính từ 0).

## [0.45.0] – 2026-11-23 – Hướng dẫn tân thủ, hiệu ứng đột biến theo dáng cá
### Thêm
- **Hướng dẫn tân thủ** cho tài khoản mới: chào mừng → bấm CÂU CÁ → chọn bến Tân Thủ → quăng cần → giật khi có dấu ❗ → kéo cá (giữ kéo, thả khi lực căng đỏ) → xem Kho Cá → làm quen Đấu Cá, Lai Tạo, Nhân Vật/Cần Câu, Nhiệm Vụ, Vòng Quay → **nhận 2.000 🪙 + 30 💎 + 20 🔷** → chơi tự do. Trong lúc hướng dẫn chỉ bấm được đúng chỗ được chỉ; câu hụt / cá thoát thì quay lại bước quăng cần. Có nút "Bỏ qua hướng dẫn" (bấm 2 lần, không nhận quà). Người chơi cũ không bị ảnh hưởng.
- **Nút 🧬 Đột biến** luôn có ở chi tiết cá Huyền Thoại / Boss / Thần Thoại chưa đột biến (không phải đợi đủ cấp Sơ Giai), có dấu "!" khi đang có Đá Tiến Hoá.
### Thay đổi
- **Hiệu ứng đột biến mới**: màn tối dần, cá rung, vòng năng lượng cùng màu dạng đột biến co vào thân → cá loé trắng → quầng sáng & sóng xung kích toả ra → bảng kết quả hiện hình cá mới đúng giai (không còn phủ kín màn bằng 1 màu).
- **Hiệu ứng đột biến bám đúng dáng cá**: loài có hình vẽ riêng (Thần Thoại, Boss đặc biệt, cá lai) được dò đường viền thật để gai / lửa / bờm / râu / cánh / vương miện mọc đúng sống lưng, đầu, mũi, đuôi. Sửa lỗi **Huyết Long Thần** (khối gai đỏ nổi rời) và các dạng của **Hắc Long Ngư Vực Thẳm** thân cuộn (hàng vây thẳng cắt ngang, râu dựng đứng, cánh lệch, tia sét lạc góc).
- **Cá Mập Búa**: vẽ lại đầu búa mềm mại kiểu cá mập búa thật (thuỳ đầu bo tròn, mắt ở chóp thuỳ, rãnh mũi, khe mang). **Hỏa Ngục Bạo Ngư** bỏ đầu búa, đổi sang đầu bạo chúa to hầm hố, hàm nanh, mào & bờm lửa – mỗi loài một kiểu đầu hợp tên.
### Sửa lỗi
- **Bấm Kho Cá lại mở Bộ Sưu Tập** (sau khi vào Bộ Sưu Tập): chuyển màn luôn làm mới dữ liệu màn.
- Hẹn giờ của hướng dẫn dùng giờ thật (máy yếu / FPS thấp không bị treo).

## [0.44.0] – 2026-11-23 – Tiến hoá hệ: lên giai theo hướng dạng đột biến
### Thay đổi
- **Giữ Tiến hoá hệ (Q6)**: cá đột biến **giữ nguyên hệ gốc**, chỉ thêm dạng đột biến – ghi rõ ở chi tiết cá ("Hệ Hỏa · 🧬 Lam Hỏa (thiên THỦ)"), thẻ chọn cá ("🧬 Lam Hỏa") và tên cá trong trận.
- **Lên giai theo hướng dạng đột biến**: chỉ số = chỉ số cá + phần đột biến, phần đột biến lớn thêm mỗi giai (Sơ ×1 · Trung ×1,25 · Cao ×1,5 · Thánh ×1,75) theo đúng hướng của dạng – VD Lam Hỏa (chuyên Thủ) càng lên giai càng thiên phòng thủ; tốc độ thưởng của dạng cũng tăng theo giai.
- **Hình theo giai của dạng đột biến**: cá thường/Boss/Thần Thoại đã có hình đột biến lớn dần qua 4 giai; nay **vẽ thêm cá lai đột biến** – giữ dáng lai theo bố mẹ, thân tô bảng màu của dạng, thêm hào quang & hiệu ứng của dạng, to dần theo giai.
- Máy chủ trận đấu dùng chỉ số mới (đã triển khai lại `battle`, `pvp`).

## [0.43.1] – 2026-11-23 – Bộ Sưu Tập: dạng đột biến ẩn đến khi mở
### Thay đổi
- **Bộ Sưu Tập → 🧬 Các dạng đột biến**: hiện đủ các dạng loài đó có thể đột biến, nhưng dạng **chưa mở** chỉ hiện bóng "???", mã ĐB và tỉ lệ (ẩn tên, hình, chỉ số). Đột biến ra dạng nào thì dạng đó được mở vĩnh viễn trong Bộ Sưu Tập (bán / mất cá vẫn giữ). Tiêu đề và từng viên đá có đếm "đã mở x/y". Cá đã đột biến từ trước được tính là đã mở.
- **Lông Phượng Thần → Đá Tiến Hoá Thần** ở mọi nơi (tên, hình vẽ viên đá thần hồng–vàng có hào quang); vẫn mở 4 dạng đột biến Thần và dùng thay đá mọi hệ. Đồ đang có giữ nguyên.

## [0.43.0] – 2026-11-23 – Bộ Sưu Tập theo hệ, Kho Cá chia trang, sửa lỗi Android
### Thay đổi
- **Bộ Sưu Tập chia theo HỆ**: Tất cả · Kim · Mộc · Thủy · Hỏa · Thổ · Ánh Sáng · Bóng Tối (bỏ các mục theo cấp bậc). Trong mỗi hệ: khu cá 1 hệ, rồi từng khu cá lai 2 hệ có huy hiệu 2 hệ (VD tab Mộc có khu Mộc + Thủy, Mộc + Thổ…; cá 2 hệ hiện ở cả 2 hệ của nó, chưa lai được hiện bóng "???").
- **Kho Cá và Bộ Sưu Tập là 2 màn riêng** (mở riêng từ sảnh).
- **Kho Cá chia trang** (18 con / trang, nút ◀ ▶).
- **Chọn nhiều theo bậc**: bật nhiều bậc cùng lúc (Thường, Hiếm, Quý, Sử Thi, Huyền Thoại, Thần Thoại, Boss) – bấm lại 1 bậc để bỏ cả bậc đó ra; vẫn chọn/bỏ từng con được.
- **Câu cá: giật sớm = thu dây luôn**, mất lượt quăng đó (như bấm hụt) – không còn bấm sớm rồi chờ tiếp. Màn kết quả báo rõ "GIẬT SỚM – THU DÂY" / "BẤM HỤT – THU DÂY".
### Sửa lỗi
- **Android: bấm sửa tên bị thoát ra** – bàn phím ảo làm màn hình co lại khiến game dựng lại màn (đóng hộp thoại). Nay đang gõ chữ thì không dựng lại màn hình.

## [0.42.0] – 2026-11-23 – Lực chiến theo bậc
### Thay đổi
- **Lực chiến gốc theo độ hiếm** (cá mới câu: cấp 1, Sơ Giai, chưa đột biến):
  Thường **100–500** · Hiếm **501–1.000** · Quý **1.001–1.500** · Sử Thi **1.501–2.000** · Huyền Thoại **2.001–2.500** · Boss & Boss siêu hiếm **2.501–3.000** · Thần Thoại **3.001–3.500**.
  Trong cùng bậc, loài mạnh hơn vẫn đứng cao hơn. Lên cấp, tiến hoá (sao / giai) và đột biến **cộng thêm** trên nền này (VD Boss 2.501 → cấp 15: 5.255 → Thánh Giai cấp 50: 17.581).
- Chỉ đổi chỉ số **chiến đấu** (máu/công/thủ khi đấu): độ khó lúc **câu** cá giữ nguyên.
- Đội máy, Bảng Xếp Hạng Chiến Lực và máy chủ trận đấu dùng thang mới (đã triển khai lại `battle`, `pvp`).

## [0.41.0] – 2026-11-23 – Rank Đấu Sinh Tử, Tìm Trận, giảm vàng nâng cấp cá
### Thêm
- **Rank Đấu Sinh Tử** (mùa mới – mọi người bắt đầu từ 0): mỗi trận THẮNG sinh tử +10 điểm · 100 điểm = 1 ⭐ · đủ 5 ⭐ lên bậc · 5 bậc mỗi hạng. Thua không trừ điểm, giao hữu không tính.
  - 5 hạng, mỗi hạng một huy hiệu vẽ riêng (ruy băng có số ngọc = bậc): **Tân Binh** (Khởi động / Vòng loại) · **Chiến Binh** (Vòng bảng / Tích lũy điểm) · **Tinh Anh** (Vòng tứ kết / Nhóm bứt phá) · **Huyền Thoại** (Vòng bán kết / Top đầu) · **Vô Địch / Thần Thoại** (Quán quân / Đỉnh bảng).
  - Nút huy hiệu ở màn Đấu Cá → bảng **Thang Rank**: hạng của bạn, sao, điểm tới sao kế, và thang chú thích đủ 5 hạng với mốc điểm.
  - Thắng trận hiện "+10 điểm rank", báo lên sao / lên bậc / lên hạng. Hồ sơ người chơi hiện hạng rank.
- **Tìm Trận sinh tử ưu tiên ghép NGƯỜI**: tìm người đang tìm trận (gần rank nhất) trong 20 giây, tự chốt đội đã chọn; không có ai mới đấu MÁY.
- **Đấu máy: rank càng cao càng khó** – Tân Binh Dễ · Chiến Binh Thường · Tinh Anh Khó · Huyền Thoại/Thần Thoại Trùm, lực chiến đội máy +2% mỗi bậc (tối đa ×1,48). Máy chủ tự tính theo rank trên bản lưu (bỏ nút chọn độ khó).
### Thay đổi
- **Bảng Xếp Hạng Sinh Tử reset**: xếp theo **hạng rank** (điểm rank mùa mới) thay cho số trận thắng; mỗi dòng hiện huy hiệu, hạng · bậc, sao.
- **Giảm mạnh vàng nâng cấp cá**: tính theo độ hiếm thay vì giá trị cá. Boss: cấp 10 ≈ 1,8K (trước 124K), trọn cấp 1→50 ≈ 220K (trước 15,2M); tiến hoá giai Boss ≈ 13K–103K (trước 170K–1,5M).
- **Biểu tượng đồng bộ**: mọi chữ có 🪙 💎 🔷 🔮 🎫 (giá, phần thưởng, nút, thông báo) tự vẽ bằng biểu tượng mới giống thanh tài nguyên.
- **Bảng Tỉ lệ rơi Vòng Quay** có thanh trượt (kéo / lăn chuột / vuốt) và dùng hình vẽ từng món.
### Máy chủ
- Migration `20261210000001_pvp_quick_match.sql` (phòng tìm trận công khai + hạng mục xếp hạng `dmRank`) – đã áp. Triển khai lại `battle`, `pvp`.

## [0.40.3] – 2026-11-23 – Sửa lỗi không đấu cá được
### Sửa lỗi
- **Đấu Cá (với máy và với người) không mở được trận**: máy chủ trận đấu bị thiếu quyền đọc bản lưu ("permission denied for table player_saves") nên mọi lần bấm đấu đều lỗi. Đã cấp lại quyền cho tài khoản máy chủ (migration `20261209000001_service_role_grants.sql`, đã áp lên máy chủ thật).
- Triển khai lại máy chủ trận đấu (`battle`, `pvp`) với dữ liệu mới nhất: Kim Lân Thần Ngư, mã đột biến ĐB-1…ĐB-5, Đá Tiến Hoá Vạn Năng.

## [0.40.2] – 2026-11-23 – Biểu tượng tiền tệ vẽ mới
### Thay đổi
- Thanh tài nguyên trên cùng: **đồng vàng, kim cương, đá nâng cấp, linh hồn** dùng biểu tượng vẽ (cùng bộ với menu & Vòng Quay) thay emoji.

## [0.40.1] – 2026-11-23 – Vòng Quay may mắn
### Thay đổi
- Ô **Lông Phượng Thần → Đá Tiến Hoá Vạn Năng** (ra ngẫu nhiên U Minh / Thánh Quang / Địa Mạch Thạch – dùng thay đá của mọi hệ). 4 đá theo hệ ghi rõ: Đá TH Thủy · Hỏa · Băng · Lôi.
- **Ghi rõ từng cần câu và nhân vật**: thay "Cần Câu Hiếm" / "Nhân Vật Hiếm" chung chung bằng từng ô riêng – Cần Long Cốt, Cần Phượng Hoàng, Cần Hải Thần; NV Ngao Thiên, Viêm Hỏa, Thủy Tổ, Lôi Vũ (tổng tỉ lệ vẫn rất thấp như cũ).
- **Biểu tượng trong vòng quay vẽ thật**: hình cần câu, chân dung nhân vật, đá tiến hoá, đồng vàng, kim cương, vương miện, vé Boss, linh hồn – thay emoji.
- **Biểu tượng Vòng Quay ở sảnh** vẽ lại: chân đế, viền vàng gắn bóng đèn, ô màu có sao/đồng xu, trục ngọc, kim chỉ có viên ngọc.

## [0.40.0] – 2026-11-23 – Mỗi khu 1 Thần Thoại, biểu tượng menu mới
### Thay đổi
- **Phân bổ lại cá Thần Thoại: mỗi khu (ải) đúng 1 loài, cùng hệ khu** (trước đây 5/6 loài dồn ở Đại Dương Thần Thoại, 3 loài hệ Ánh Sáng):
  Bến Tân Thủ – Thái Cổ Thần Ngư (Thổ) · Biển Nhiệt Đới – Tiên Ngư Hồng Ngọc (Mộc) · Vương Quốc Kim Loại – **Kim Lân Thần Ngư** (Kim, loài mới) · Biển Lửa – Diễm Ma Thâm Hải (Hỏa) · Băng Giá – Thần Ngư Bắc Cực (Thủy) · Vực Sâu Bí Ẩn – Huyền Minh Long Ngư (Bóng Tối) · Đại Dương Thần Thoại – Phượng Hoàng Biển (Ánh Sáng). Tỉ lệ gặp cực hiếm (< 0,6% mỗi lần cá cắn). Hệ cố định theo loài → **cá đã câu cũng đổi sang hệ mới**.
- **Biểu tượng menu sảnh vẽ mới** đồng bộ phong cách game: giỏ cá, sạp hàng, sách sưu tập, bánh răng, kiếm & khiên, trứng lai, cờ đua, đài phun nước quảng trường, vòng quay, cuộn nhiệm vụ, hộp quà, cúp, khiên hội. Chữ dài trên nút tự thu nhỏ cho vừa.

## [0.39.1] – 2026-11-23 – Ký hiệu ĐB-1…ĐB-5, Bộ Sưu Tập chia vùng
### Thay đổi
- Dạng đột biến ghi bằng **ký hiệu ĐB-1 … ĐB-5** (ĐB-1 phổ biến nhất 45% → ĐB-5 hiếm nhất 3%) thay cho phân loại bằng màu / tên cấp bậc.
- **Bộ Sưu Tập chia vùng theo cấp bậc**: thanh chọn Tất cả · Boss · Thần Thoại · Huyền Thoại · Sử Thi · Quý · Hiếm · Thường (kèm số đã khám phá), mỗi vùng chỉ hiện loài của vùng đó.

## [0.39.0] – 2026-11-23 – Hình cá Boss mới, cá lai theo bố mẹ, giới tính, biến dị có cấp bậc
### Thêm / Thay đổi
- **21 loài Boss & Thần Thoại mỗi loài một kiểu dáng riêng** (cá trê già, cá mập đầu búa, rồng cuộn, kỳ lân biển mõm kiếm, rắn biển, cá vây tay cổ đại, cá voi, cá nóc bông…) + **nét nhận diện luôn hiện** (gạc, vương miện pha lê, mào lửa, bờm, mây, vây cánh), lớn & đẹp dần theo giai.
- **Cá lai mang dáng của chính bố & mẹ**: đầu/mõm/mắt/râu/nét đầu theo BỐ, đuôi/vây/bờm/mây theo MẸ, tỉ lệ thân mới, thân pha màu 2 bên; con của Kraken có xúc tu; bậc lai cao dùng bộ tiến hoá (Siêu Boss ~ Trung Giai … Gen Lặn ~ Thánh Giai). Hiện đúng ở Kho Cá, thẻ chọn, Đảo Lai Tạo, trận 3vs3, Quảng Trường.
- **Giới tính ♂ / ♀**: mỗi con cá 1 giới tính cố định (cá cũ gán theo mã cá, không đổi). Lai tạo cần **1 đực (bố) + 1 cái (mẹ)**; ô Bố ♂ / Mẹ ♀ tự xếp theo giới tính. Cá nở ra có giới tính ngẫu nhiên.
- **Biến dị theo hệ có cấp bậc** (giữ hệ viên đá): mỗi viên đá 5 dạng – Thường 45% (cân bằng) · Hiếm 27% (chuyên MÁU) · Hiếm 15% (chuyên THỦ) · Cực Hiếm 10% (chuyên CÔNG) · Thần Thoại 3% (toàn diện + tốc). Ví dụ Lõi Dung Nham: Hỏa Viêm · Lục Hỏa · Lam Hỏa · Hắc Hỏa · Kim Hỏa. Lông Phượng Thần: 4 dạng thần mạnh hơn. *Cá đã đột biến đổi chỉ số theo bảng mới.*
- **Gai / lửa biến dị mọc theo sống lưng thật của từng loài**, to dần theo giai (Sơ ×0,85 → Thánh ×1,3).
- **Bộ Sưu Tập**: phân nhóm theo cấp bậc (Boss → Thường, kèm số đã khám phá); cá Boss/Thần Thoại/Huyền Thoại có nút **🌱 Các giai tiến hoá** (4 giai) và **🧬 Các dạng đột biến** (theo từng viên đá: cấp bậc, tỉ lệ, chỉ số).
- **Đua Cá** và **Quảng Trường** vào bảng menu ở sảnh.
- **Danh sách có thanh trượt** (thay lật trang): Kho Cá, chọn đội Đấu Cá, phòng đấu người, Lai Tạo, Bảng Xếp Hạng, Danh Hiệu.
### Kiểm thử
- 229 unit test (mới: giới tính khi lai, loài bố mẹ lưu ở cá con, biến dị có cấp bậc & tỷ lệ 45/27/15/10/3 trên 20.000 lần); E2E Đảo Lai Tạo, 3vs3, Đấu Cá, Bộ Sưu Tập, Kho Cá chọn nhiều, Đua Cá, Tài khoản, câu cá. E2E Quảng Trường chập chờn từ trước (lỗi cả ở bản cũ) – theo dõi riêng.

## [0.38.2] – 2026-11-23 – Sửa lỗi hiệu ứng cá đột biến / trưởng thành
### Sửa
- Cá đã **Tiến hoá hệ (đột biến)** và cá **trưởng thành** (Trung/Cao/Thánh Giai): hào quang, tia sét, mây vẽ tràn khung hình bị cắt thành **vệt màu vuông** trong ô Kho Cá / chọn đội → nay mép hình mờ dần tròn mềm.
- Khung chi tiết Kho Cá và thẻ chọn cá: nền sáng sau cá dùng hạt lấp lánh phóng to (thành **dấu chữ thập** loang màu) → thay bằng quầng sáng tròn mềm.

## [0.38.1] – 2026-11-23 – Sửa "Hãy đồng bộ tài khoản trước khi đấu"
### Sửa
- Vào trận 3vs3 với máy (đã đăng nhập), tạo / vào phòng, chốt đội: game **đẩy bản lưu mới nhất lên máy chủ trước**; đồng bộ lỗi thì báo đúng lỗi (vd mất mạng, máy đang dùng bản cũ) thay vì để máy chủ từ chối.
- Máy chủ (`battle`, `pvp`) báo rõ từng trường hợp: chưa có bản lưu trên máy chủ / bản lưu không hợp lệ (kèm mục dữ liệu bị lỗi, ghi nhật ký máy chủ) / lỗi đọc dữ liệu – thay cho một câu chung "Hãy đồng bộ tài khoản".
- Test: bản lưu có dữ liệu Đảo Lai Tạo (trứng, cá 2 hệ, hệ ẩn) hợp lệ với bộ kiểm tra của máy chủ.

## [0.38.0] – 2026-11-23 – Đảo Lai Tạo
### Thêm
- **Đảo Lai Tạo** (nút 🥚 Lai Tạo ở sảnh), chuyển từ bản đồ nguyên mẫu `docs/prototypes/dao-lai-tao.html` vào game:
  - **Bể Nuôi Thả**: mọi cá từ Boss trở lên (Boss, Thần Thoại, cá lai) tự bơi trong bể, càng hiếm càng to (Boss Lai ×1 · Siêu Boss ×1.15 · Mythic ×1.3 · Gen Lặn ×1.4). Mỗi 30 phút hiện 🪙 trên đầu cá → bấm để thu vàng (40/60/100/180/300 theo bậc, ghi sổ). Bấm cá xem thông tin / đặt làm bố mẹ.
  - **Hang Ấp Trứng**: 3 ổ (ổ 1 mở sẵn, ổ 2: 2.000 vàng, ổ 3: 60 kim cương), đếm ngược theo giờ thật, ⚡ Tăng tốc 1 kim cương / 3 phút còn lại, ✨ Ấp Nở có hiệu ứng rung–nứt–vỡ–chớp sáng; **Gen Lặn Cổ Đại** rung màn hình, chớp tím–vàng, băng rôn "THỨC TỈNH GEN LẶN CỔ ĐẠI!"; cá mới bơi từ hang vào bể.
  - Mục **Lai Tạo** riêng: chọn bố mẹ, xem trứng sẽ ra, thời gian ấp, bảng tỷ lệ 58% / 30% / 10% / 2%.
- **Mọi cặp cá từ Boss trở lên đều lai được**: 2 công thức đặc biệt (Lão Ngư Sừng Sắt + Bạo Chúa San Hô → Trứng Thiết San Hô 30 phút; Thủy Quái Kraken + Phượng Hoàng Biển → Trứng Hỏa Thủy Thần Thú 45 phút, mỗi cặp 4 cá lai vẽ tay) và **28 dòng lai theo hệ** của bố mẹ × 4 bậc = **112 dạng lai** có hình riêng (thân theo hệ bố, vây/mắt theo hệ mẹ, đặc điểm 2 hệ cộng dồn theo bậc: sừng thép, gai đá, san hô lá, lửa, gai pha lê, cánh lửa/ánh sáng, vương miện, giáp nứt phát quang, vòng cổ ngữ).
- **Trứng mang màu cá bố mẹ** (nửa trên màu cá bố, nửa dưới màu cá mẹ).
- **Hệ của cá lai**: mang **2 hệ** (hệ chính của cá bố + cá mẹ); cá **Gen Lặn** thêm **1 hệ ẩn** (khác 2 hệ bố mẹ; chủ cá thấy mờ kèm chữ "ẩn", đối thủ chỉ thấy "?"). Khắc hệ nhiều hệ trong trận 3vs3: mỗi hệ bên đánh nhân qua mọi hệ bên bị đánh, chọn hệ có lợi nhất, giới hạn ×0.75–×1.5 (máy chủ `battle` / `pvp` đã cập nhật).
- **Tiến hoá cá lai**: 4 giai Sơ → Trung (mắt sáng, hào quang, sừng, gai lưng) → Cao (cánh, giáp, xúc tu lửa) → Thánh (vương miện, vòng cổ ngữ, cánh pha lê, giáp nứt phát quang), lớn dần theo giai.
- Boss mới **Thủy Quái Kraken** (Vực Sâu Bí Ẩn, Boss phụ, hệ Bóng Tối) – bố/mẹ của dòng Hỏa Thủy Thần Thú.
- Kết quả nở được định sẵn theo seed lưu trong trứng (tải lại trang không đổi được kết quả); cá bố mẹ không bị mất. Bộ sưu tập chỉ hiện cá lai đã từng có; cá lai không xuất hiện ở khu câu hay đối thủ đua.
### Kiểm thử
- 227 unit test (mới: công thức & tỷ lệ 58/30/10/2 trên 20.000 trứng, mọi cặp Boss đều lai được, 116 hình không trùng, mở ổ/tăng tốc/ấp nở/thu hoạch ghi sổ, 2 hệ + hệ ẩn, khắc nhiều hệ); E2E `breeding.cjs` chơi thật cả luồng; toàn bộ E2E cũ.

## [0.37.0] – 2026-11-23 – Đấu cá với NGƯỜI + thua mất cá lực chiến thấp nhất
### Thêm
- **Đấu 3vs3 với người (phòng)** – tab 👥 Đấu với người: chọn mức **💀 Sinh tử** / **🤝 Giao hữu** → **Tạo Phòng** (mã 6 ký tự, chờ 60 giây), **Vào bằng mã phòng**, hoặc **⚔ Mời** bạn bè (phòng riêng). Lời mời hiện ở mọi màn (trừ lúc đang đấu/đua) với đếm ngược theo giờ máy chủ, Nhận đấu / Từ chối.
- **Chọn đội bí mật 30 giây** (màn Phòng Đấu): máy chủ giữ kín đội hình (cột đội hình không cấp quyền đọc), chỉ báo "đối thủ đã chốt ✓"; hết giờ còn bên chưa chốt → **huỷ trận**.
- **Máy chủ làm trọng tài cả 2 người** – Edge Function `pvp` + bảng `pvp_rooms` (migration `20261208000001_pvp_rooms`, RLS: chỉ thấy phòng mình liên quan): đúng lượt mới được đánh, lệnh trùng bị từ chối, quá giờ lượt → tự phòng thủ, **3 lượt liên tiếp không đánh → xử thua**, thoát giữa trận = bỏ cuộc, mất mạng tự kết nối lại (hỏi lại máy chủ).
- **Kết quả trận 3vs3** (`applyCombatOutcome` trong `packages/shared`, có test, chống áp 2 lần bằng txId):
  - **THUA → mất con cá LỰC CHIẾN THẤP NHẤT trong đội** (đấu máy và Sinh tử). Đấu người: con cá bị mất do máy chủ chốt lúc chọn đội.
  - Thắng máy: vàng + KN theo độ khó (Dễ 150 / Thường 350 / Khó 800 vàng) + cá nướng. Thắng người (Sinh tử): nhận chính con cá đối thủ bị mất dạng cá nướng (không sinh vàng – chống nuôi tài khoản phụ). Giao hữu: không mất, không thưởng.
  - **Bỏ cuộc / thoát giữa trận = THUA** (có hộp xác nhận). Mở trận mới khi còn trận dang dở → trận cũ tính thua; trận bỏ dở > 15 phút cũng tính thua khi mở game. Kết quả chưa ghi (mất mạng/đóng game) được kết toán ở lần mở game sau.
  - **Cá khoá 🔒 không được ra trận** (được bảo vệ khỏi bị mất).
- Edge Function `battle`: thêm `op: forfeit`; bảng `battles` thêm cột `settled` + hàm `mark_battle_settled`.
### Kiểm thử
- 218 unit test (mới: thua mất đúng con yếu nhất, cá khoá, thưởng thắng, giao hữu/sinh tử, góc nhìn đảo bên); DB test phòng đấu (không đọc được đội hình bí mật, không tự sửa/tạo phòng, người ngoài không thấy); `deno check` 2 hàm máy chủ; E2E `combat3.cjs` thêm kết toán thắng/thua + bỏ cuộc giữa trận.

## [0.36.1] – 2026-11-23 – Đấu Cá: chỉ còn bản 3vs3 mới
### Thay đổi
- Gỡ **Đấu Sinh Tử bản cũ** (đấu 1 lần tự động, thua mất cá) cả với máy lẫn với người: bỏ tab cũ, màn trận cũ `BattleScene`, ghép trận ngẫu nhiên cũ. Nút ở sảnh đổi tên **Đấu Cá**.
- Màn Đấu Cá còn 3 tab: **⚔ Đấu 3vs3 với máy** (mặc định; Dễ/Thường/Khó là độ giỏi của MÁY), **👥 Đấu với người 🔒** (hiển thị khoá + nội dung Giai đoạn 6), **🍖 Cá nướng** (cá nướng đã có vẫn cho nhân vật ăn được).
- Nút "⚔ Đấu" ở hồ sơ/bạn bè/hội mở tab Đấu với người (khoá, nêu tên đối thủ) thay vì trận cũ.
- Dữ liệu cũ giữ nguyên: thống kê thắng/thua, cá nướng, kết quả trận cũ đang chờ đồng bộ.

## [0.36.0] – 2026-11-23 – ĐẠI TU GĐ3: Chiến đấu 3vs3 theo lượt
### Thêm
- **Lõi trận 3vs3** (`packages/shared/src/combat.ts`, thuần & tất định – game và máy chủ dùng chung): 3 cá mỗi bên theo thứ tự xuất trận; cá NHANH hơn đi trước rồi luân phiên, cá mới vào sân so lại tốc độ (bằng nhau → tung đồng xu theo seed); hạ đủ 3 cá là thắng, không hồi sinh, không đổi đội giữa trận.
- **Thanh canh lực thật**: kim chạy qua lại theo thời gian thực (tham số thanh mỗi lượt tính từ seed trận), vùng ĐỎ ×0.1 (ĐÒN HỤT) · VÀNG ×0.7 (ĐÁNH YẾU) · XANH ×1.25 (ĐÁNH MẠNH) · PERFECT giữa vùng xanh (thành tích); bấm nút / chạm thanh / phím Space; khoá sau lần bấm đầu.
- **Sát thương = MAX(1, ATK × canh lực × nguyên tố × kỹ năng − DEF)** (chỉ số trận: DEF ×0.35, HP trận theo ATK để mỗi cá chịu ~4–5 đòn mạnh – mô phỏng cân bằng).
- **Kỹ năng riêng mỗi cá** (tên theo loài, độ mạnh riêng 0.9–1.15, cơ chế theo hệ): Kim giảm sát thương · Mộc hồi máu · Thủy đòn ×1.6 · Hỏa tăng ATK · Thổ đánh + giảm DEF · Bóng tối hút máu · Ánh sáng thanh tẩy; hồi chiêu 3 lượt. **Phòng thủ** giảm 40% đòn kế tiếp (không cộng dồn, hết sau khi nhận đòn). **Combo** xanh liên tiếp chỉ hiển thị.
- **Máy chủ làm trọng tài** – Edge Function `battle` + bảng `battles` (migration `20261207000001_battles`, RLS: chỉ đọc trận của mình, chỉ máy chủ ghi): đội đọc từ bản lưu trên máy chủ (kiểm quyền sở hữu, đủ 3, không trùng), 1 lệnh/lượt (cập nhật kèm điều kiện lượt – lệnh trùng bị từ chối 409), quá giờ lượt → tự PHÒNG THỦ, thời điểm bấm khai vượt thời gian thực máy chủ đã chờ → ĐÒN HỤT, giới hạn mở trận. Kết nối lại bằng `op: get`.
- **Máy (AI)** biết khắc hệ, máu, kỹ năng, phòng thủ; canh lực theo độ khó.
- Màn **Đấu Sinh Tử → tab ⚔ Đấu 3vs3** (luyện tập, không mất cá, dùng được cá đã khoá) và màn trận **Combat3Scene** (đấu trường nước, huy hiệu hệ, thanh máu + chỉ số, hiệu ứng KHẮC CHẾ!/BẤT LỢI!/ĐÁNH MẠNH/HỤT/COMBO, đồng hồ lượt, cá mới xuất trận, kết quả). Đăng nhập → trận chạy trên máy chủ; chơi không tài khoản → lõi trận chạy trên máy.
- Cấp mở khu: 5 khu ngũ hành mở hết trước cấp 15 (Biển Lửa & Băng Giá cấp 15), Vực Sâu (Bóng Tối) cấp 35, Đại Dương Thần Thoại (Ánh Sáng) cấp 40.
### Kiểm thử
- 213 unit test (mới: thanh canh lực, công thức sát thương, vùng đỏ 10%, phòng thủ 40%, lượt & tốc độ, hạ gục/xuất trận/thắng, kỹ năng hồi chiêu, combo, AI, trọng tài máy chủ, dựng đội từ bản lưu); DB test bảng `battles`; `deno check` Edge Function; E2E `combat3.cjs` chơi thật cả trận bằng canh lực theo thời gian thực + toàn bộ E2E cũ.

## [0.35.0] – 2026-11-22 – ĐẠI TU GĐ2: Hệ thống 7 nguyên tố & khắc chế
### Thay đổi lớn
- **7 nguyên tố**: Kim, Mộc, Thủy, Hỏa, Thổ, Bóng Tối, Ánh Sáng (thay hệ cũ; Băng gộp vào Thủy, Lôi → Kim). Bảng hiển thị chung `ELEMENT_INFO` (tên, màu) + **biểu tượng vẽ thủ tục duy nhất cho mỗi hệ** (`art/ElementArt.ts`).
- **Khắc chế** (`packages/shared/src/elements.ts` – nguồn sự thật duy nhất, Edge Function dùng chung): Kim>Mộc>Thổ>Thủy>Hỏa>Kim, Bóng Tối⇄Ánh Sáng. **×1.5 / ×1.0 / ×0.75**; trận đấu hiện "KHẮC CHẾ!" / "BẤT LỢI!".
- **Hệ theo khu**: Bến Tân Thủ = Thổ, Biển Nhiệt Đới = Mộc, **Vương Quốc Kim Loại = Kim (khu mới)**, Biển Lửa = Hỏa, Vùng Băng Giá = Thủy, Vực Sâu Bí Ẩn = Bóng Tối, Đại Dương Thần Thoại = Ánh Sáng. Mỗi loài ĐÚNG 1 hệ (loài sống nhiều khu lấy hệ khu chính; Huyền Minh Long Ngư = Thủy, Diễm Ma Thâm Hải = Hỏa cố định). Mỗi con cá lưu `element` trong bản lưu (cá cũ tự gán theo quy tắc khi mở game, không đổi cấp/chỉ số).
- **Khu thứ 7 – Vương Quốc Kim Loại** (cấp 10, độ khó 3): 8 loài hệ Kim + Boss **Kim Long Đế** + Boss siêu hiếm **Cá Kim Tiền Tí Hon**, cảnh tháp thép & bánh răng vàng.
- **Vực Sâu Bí Ẩn chuyển xuống cấp 26, độ khó 5**; chỉ số / độ khó câu của cá Vực Sâu tăng theo (tier 3 → 5), cá Kim tier 3.
- Chiêu đặc biệt trận tự động theo hệ: Giáp Kim Cương, Sinh Mệnh, Thủy Triều, Bùng Cháy, Địa Chấn, Hút Sinh Lực, Thanh Tẩy. Thể đột biến không còn đổi hệ.
- Biểu tượng nguyên tố ở: Kho Cá (lưới + chi tiết), Bộ Sưu Tập, Đấu Sinh Tử, màn Trận đấu, kết quả câu cá, Hồ sơ / trưng bày, Chọn Khu Vực.
### Kiểm thử
- 195 unit test (mới: bảng khắc chế 7×7, ánh xạ khu → hệ, 1 hệ/loài, gán hệ bản lưu cũ), typecheck, lint; E2E smoke, Bộ Sưu Tập, Đấu Sinh Tử, Thời trang, Chọn nhiều, Tài khoản, Đua cá.

## [0.34.0] – 2026-11-22 – Tiến hoá hệ (5 hệ) → 4 giai đoạn trưởng thành · Hình Đá Tiến Hoá
### Thay đổi
- Cá Huyền Thoại / Boss / Thần Thoại phát triển theo 2 bước:
  1. **🧬 Tiến hoá hệ**: dùng vật phẩm của 1 trong **5 hệ** (Long – Ngọc Long Hồn, Hỏa – Lõi Dung Nham, Băng – Tinh Thể Băng Hà, Lôi – Sấm Thạch, Thần – Lông Phượng Thần) → chắc chắn thành 1 dạng của hệ đó. **Chỉ 1 lần**, không đổi hệ được nữa.
  2. **🌱 4 giai đoạn trưởng thành** (Sơ → Trung → Cao → Thánh Giai): vàng + linh hồn + đá + **Đá Tiến Hoá của chính hệ đó** (1/2/3 viên). Chưa tiến hoá hệ thì chưa lên giai được.
- 3 đá U Minh / Thánh Quang / Địa Mạch thành **đá vạn năng** (thay đá mọi hệ), ngừng rơi; Lông Phượng Thần cũng thay được đá mọi hệ.
- **Vẽ lại hình 8 loại Đá Tiến Hoá** (trước là emoji): quả cầu rồng, lõi dung nham nứt lửa, cụm pha lê băng, đá sét, lông phượng, đá vạn năng mài mặt. Hiện ở bảng Tiến hoá hệ và thông báo rơi đồ.
- Màn câu cá: **cột nút góc phải trên** (từ trên xuống) Câu tự động → Túi đồ → Chat, cùng cỡ; thước Lực căng dời xuống – không còn che thanh máu cá.

## [0.33.1] – 2026-11-22 – Nút câu cá to hơn, Túi đồ, chọn tất cả trừ Boss
### Thay đổi
- Màn câu cá: nút **← Về / Câu tự động / Chat** to hơn (cao 66px, chữ 23–26) cho dễ bấm trên điện thoại; thêm nút **🎒 Túi đồ** (mở Kho Cá, bấm Về quay lại đúng khu đang câu; đang kéo cá thì báo câu xong trước).
- Kho Cá → Chọn nhiều: thêm **"Chọn tất cả trừ Boss trở lên"** (chọn mọi cá không khoá trừ Boss & Thần Thoại). E2E `tests/e2e/inventory-select.cjs`.
- Huyền Minh Long Ngư vẽ lại thanh thoát hợp tên: vảy chỉ ánh nhẹ để lộ dải ngân hà, sừng mảnh, mõm giữ dáng tròn, bờm lụa mềm, vây má trong suốt, mày vàng mảnh, mắt ngọc lam → tím ngân hà theo giai.

## [0.33.0] – 2026-11-22 – Tiến hoá giai đoạn: giữ dáng gốc, mỗi loài một bộ chi tiết riêng
### Thay đổi
- Bỏ kiểu biến mọi loài thành cùng một khuôn (rồng cuộn / cầu gai). Nay **mỗi loài giữ dáng gốc của chính nó** rồi lớn dần qua 4 giai, kèm **bộ chi tiết tiến hoá riêng** chọn theo loài (`evoFeatures`): đồ đầu (sừng nai phân nhánh / sừng nhọn / vương miện pha lê / mào lửa), thân (vảy giáp / gai quanh thân / sọc phát sáng), thêm (bờm bay / mây bông / vây cánh). Vây, đuôi, gai lưng, sừng dài dần; Cao Giai vây lưng màu điểm nhấn; Thánh Giai cánh tiên + thân ngân hà. Test bảo đảm không 2 loài trưởng thành nào trùng dáng.
- **Huyền Minh Long Ngư**: giữ đúng hình gốc, thêm dần vảy rồng viền vàng, gai lưng cao, bờm lửa + bờm lụa, sừng to thêm nhánh, vây má nhọn, mõm dài nhọn, nanh dài, gai mày, mắt vàng → đồng tử dọc, ngọc thần trên trán (Thánh Giai), đuôi lụa dài nhiều dải.
- Diễm Ma Thâm Hải & Tiên Ngư Hồng Ngọc giữ hình gốc ở mọi giai (lớn dần + hiệu ứng giai).

## [0.32.2] – 2026-11-22 – Huyền Minh Long Ngư giữ đúng dáng gốc khi trưởng thành
### Sửa lỗi
- Huyền Minh Long Ngư từ Trung Giai trở lên bị vẽ thành cá mập tròn: nay giữ dáng rồng nước thân mảnh, gai lưng vàng, đuôi lụa trắng như hình gốc rồi mới cuộn thành rồng ở Cao/Thánh Giai.

## [0.32.1] – 2026-11-22 – Cá trưởng thành BIẾN DÁNG thật
### Thay đổi
- Thân cá Huyền Thoại / Boss / Thần Thoại biến đổi rõ theo giai (như ảnh mẫu):
  - **Nhóm dài** (rồng, lươn, cá dài): Trung Giai uốn chữ S, gai lưng vàng, sừng rồng, râu, đuôi bướm hoa văn → Cao Giai thành **rồng dựng đứng cuộn chữ S**, mõm rồng, bờm bay, vảy giáp vàng → Thánh Giai thân dài hơn, sừng dài phân nhánh, cánh tiên, thân ngân hà.
  - **Nhóm tròn**: Trung Giai tròn mập, đầu & mắt to, đuôi bướm → Cao Giai tròn như quả cầu, **gai pha lê mọc quanh thân**, sừng, mây bông, vây sứa dài → Thánh Giai gai dài hơn, cánh tiên lớn.
- **Ánh mắt ngầu dần**: Trung Giai mống mắt màu + gờ mày; Cao Giai mắt phát sáng, mí xếch, mày vàng; Thánh Giai đồng tử dọc như thần thú.
- Thánh Giai có đàn cá nhỏ phát sáng bơi quanh; vòng phù văn, vầng hào quang.
- 3 cá thần thoại có hình riêng: Sơ Giai giữ hình riêng, từ Trung Giai trở lên biến dáng như mọi loài.

## [0.32.0] – 2026-11-22 – Quà trong Hòm Thư có nút Nhận · Cá trưởng thành theo giai đoạn
### Thêm
- **Quà đính kèm thư + nút "🎁 Nhận quà"** (vàng, kim cương, đá, Đá Tiến Hoá, cá). Bấm nhận → cộng vào tiến trình đang chơi (mã txId chống nhận trùng, ghi sổ), lưu ngay lên tài khoản, máy chủ đánh dấu đã nhận. Nút Hòm Thư ở sảnh đếm cả thư còn quà chưa nhận. Migration `20261206000002_mail_rewards`.
- Thư đền bù lỗi lưu 21–22/11 của 4 người chơi đã gắn quà: Chư Ngọc Lão Tôn (quà cộng thẳng hôm trước bị máy có tiến trình cấp 30 ghi đè) nhận lại đủ 550.000 vàng, 1.000 kim cương, Băng Đế Hải Xà thể Thiên Thần Ngư; 3 người còn lại dùng đúng mã giao dịch cũ nên không nhận trùng.
- **Trưởng thành theo giai đoạn** cho cá **Huyền Thoại (siêu hiếm), Boss, Thần Thoại**: Sơ Giai → Trung Giai → Cao Giai → Thánh Giai. Lên giai bằng vàng + Mảnh Linh Hồn + Đá Nâng Cấp + **Đá Tiến Hoá đúng hệ** (1/2/3 viên), không cần hợp cá cùng loài. Cấp tối đa theo giai 15/25/35/50.
- 7 Đá Tiến Hoá theo hệ (thêm U Minh Thạch – Ám, Thánh Quang Thạch – Quang, Địa Mạch Thạch – Thổ); Lông Phượng Thần thay được mọi hệ.
- Hình theo giai: Trung Giai vây to, viền vàng, bong bóng lấp lánh; Cao Giai vương miện pha lê, dải lụa, vòng phù văn; Thánh Giai vầng hào quang toả nắng, cánh tiên, thân ngân hà. Cá càng trưởng thành hiển thị càng lớn (Kho Cá, trận đấu, Đấu Sinh Tử, hồ sơ).
### Thay đổi
- **Bỏ đột biến bằng vật phẩm** (không biến sang dạng khác nữa); cá đã đột biến giữ nguyên dạng. Cá thường vẫn tiến hoá sao ★ như cũ.
- Trang trí của thể đột biến (vương miện, vầng hào quang, râu rồng) bám đúng đầu cá theo dáng mới của từng loài.
- `parseHex` đọc được màu `rgba()` (sửa màu bị đen ở vài hiệu ứng).

## [0.31.0] – 2026-11-22 – Cá phong cách chibi vector, mỗi loài một dáng
### Thay đổi
- Vẽ lại toàn bộ cá theo phong cách **chibi vector hoạt hình** (thân bóng, viền cùng tông màu, vảy sáng, mắt to long lanh, ngóc đầu như đang nhảy) – vẽ bằng code, không tốn tài nguyên tải.
- **Mỗi loài một hình dáng riêng**: dáng thân (tròn mập / dài / dẹt / thân rắn chữ S), mõm (tù, nhọn, hếch, mũi kiếm, đầu búa), miệng, đuôi (chẻ, tròn, quạt, lưỡi liềm, roi, lửa…), vây lưng (gai, buồm, sóng, mào…), râu, đèn lồng. Có test bảo đảm không loài nào trùng dáng (`fishMorph.ts`).
- 3 cá thần thoại có hình vẽ riêng giữ nguyên.
- Huyền Minh Long Ngư: đuôi lụa vẽ đè lên và neo sâu vào thân, thân vuốt nhọn ở đuôi – hết lỗi đuôi bị cắt cụt.
- Bộ vẽ cũ giữ lại dưới tên `drawClassicFish`.

## [0.30.1] – 2026-11-22 – Skin không còn che mũ / phụ kiện
### Thay đổi
- Skin tách thành phần: phần THÂN (áo, đồ sau lưng) luôn hiện; **mũ** đang đội thay phần mũ của skin, **phụ kiện** đang đeo thay phần mặt / đồ cầm tay của skin. Ô nào trống thì vẫn hiện phần đó của skin như cũ. Cánh, sừng vẫn hiện cùng skin.
- Chỉ số thưởng của đồ không đổi.

## [0.30.0] – 2026-11-22 – Hòm Thư hệ thống
### Thêm
- **📬 Hòm Thư** ở sảnh (dưới nút Đua Cá): thư Ban Quản Trị gửi riêng từng người (đền bù, thông báo). Có thư chưa đọc → tự mở khi vào sảnh; nút hiện số thư chưa đọc.
- Bảng `system_mail` (migration `20261206000001_system_mail`): người chơi chỉ đọc thư của mình, không tự gửi được; RPC `mark_mail_read`. Thư chỉ để thông báo – phần thưởng cộng thẳng qua sổ giao dịch.
- Đã gửi thư đền bù lỗi lưu 21–22/11 cho 4 người chơi (cấp, cá, vàng, kim cương đã cộng có ghi sổ).
- Test: DB (RLS hòm thư), E2E tài khoản (thư tự hiện, mở → đã đọc).

## [0.29.2] – 2026-11-22 – Báo rõ khi không lưu được lên tài khoản
### Thêm
- Thanh trên cùng: lưu lên tài khoản thất bại liên tiếp → nhãn đỏ "⚠️ Chưa lưu – bấm thử lại" (bấm để lưu ngay). Không còn lỗi lưu âm thầm như đợt 21–22/11.
- Lưu lỗi tự thử lại mỗi 20 giây kể cả khi người chơi đứng yên.
- E2E tài khoản: máy 6 giả lập máy chủ lỗi lưu → phải hiện cảnh báo, bấm thử lại → lưu được.

## [0.29.1] – 2026-11-22 – Tự tìm lại tiến trình bị lỡ trên máy
### Sửa lỗi
- Đợt máy chủ từ chối lưu (21–22/11) làm tiến trình chỉ còn trên máy/trình duyệt đã chơi. Khi đăng nhập, game giờ dò cả các bản cất trên máy (`dccc_save_v1_backup_*`): bản nào CÙNG người chơi với tài khoản mà cấp/số cá cao hơn → tự dùng lại và tải lên tài khoản, báo "Đã tìm lại tiến trình cấp X…".
- Không lấy lại tiến trình cũ hơn lần người chơi tự "Chơi lại từ đầu".
- E2E tài khoản thêm bước máy 5 (tìm lại tiến trình còn cất trên máy).

## [0.29.0] – 2026-11-22 – Sửa đồng bộ tiến trình điện thoại ↔ máy tính
### Sửa lỗi
- **Máy chủ chặn nhầm mọi lần lưu** (nguyên nhân "kẹt lv29" / không đồng bộ): một bản guard gắn thêm trên máy chủ (`trg_player_saves_guard`) so `save_version` (phiên bản định dạng, luôn là 8) rồi tự tăng nó sau mỗi lần ghi → từ lần ghi thứ 2 trở đi mọi lần lưu bị từ chối. Đã gỡ, đưa `save_version` về đúng, thay bằng guard mới (migration `20261205000001_stale_save_guard`).
- Guard mới: chặn bản lưu làm TỤT cấp/số cá (máy cũ) hoặc mang tiến trình của tài khoản khác, lỗi `STALE_SAVE`. Ngoại lệ khi bản lưu có `resetAt` mới (Chơi lại từ đầu / Nạp mã sao lưu).
- Game: khi máy chủ báo `STALE_SAVE` → tự tải tiến trình mới nhất từ tài khoản (cất bản trên máy làm sao lưu), báo "☁️ Đã tải tiến trình mới nhất từ tài khoản".
- Đăng nhập trên máy thứ 2: so **tiến trình** (cấp, số cá) trước, thời gian lưu chỉ phân xử khi ngang nhau – máy để lâu không còn ghi đè máy kia.
- Khôi phục tài khoản bị chép nhầm dữ liệu của người khác về bản sao lưu của chính chủ.

## [0.28.5] – 2026-11-20 – Khung chat câu cá to hơn nữa
### Thay đổi
- Khung chat lúc câu cá to hơn nữa: 700×302, chữ tin nhắn cỡ 21, tiêu đề 24, ô nhập chữ 22 (cao 54), nút Gửi/▾ to hơn.
- Khi mở khung chat, dòng hướng dẫn ("CÁ CẮN! BẤM NGAY!", "Kéo!"…) tự dời sang bên phải phía trên nút KÉO để không bị che; thu gọn chat thì về chỗ cũ.

## [0.28.4] – 2026-11-20 – Khung chat câu cá to hơn
### Thay đổi
- Khung chat lúc câu cá to hơn, dễ đọc trên điện thoại: khung 560×234 (trước 430×186), chữ tin nhắn cỡ 16 (trước 13), tiêu đề 19, ô nhập chữ 18 và cao hơn, nút Gửi và nút ▾ thu gọn to hơn; mỗi dòng hiện tới ~62 ký tự.

## [0.28.3] – 2026-11-20 – Nút chat câu cá luôn hiện
### Sửa
- Nút **💬 Chat** trong màn câu cá giờ **luôn hiện**. Trước đây nếu lúc vào game tài khoản chưa kết nối được máy chủ (mạng chập chờn) thì nút bị ẩn hoàn toàn → người chơi không thấy phần trò chuyện. Giờ bấm vào sẽ báo lý do và cách khắc phục.

## [0.28.2] – 2026-11-20 – Thu gọn khung chat câu cá
### Thêm
- Khung chat lúc câu cá có thêm nút **▾** ngay góc khung để thu gọn (mở lại bằng nút "💬 Chat" ở thanh trên – nút hiện số tin mới khi đang thu gọn).

## [0.28.1] – 2026-11-20 – Khung chat lúc câu cá
### Thêm
- **💬 Khung chat ngay trong màn câu cá** (nút "💬 Chat" ở thanh trên, bấm để mở/thu gọn): xem 5 tin gần nhất của Chat Thế Giới (làm mới mỗi 4 giây), gõ + Enter để gửi, "Xem tất cả ›" mở Chat Thế Giới đầy đủ. Khi thu gọn, nút hiện số tin mới.
- Người **câu cùng khu** nói chuyện → **bong bóng chat trên đầu họ** ở bến xa.
- Bấm/gõ trong khung chat không bị tính là quăng/kéo cần (Space, Q… không lọt xuống game).

## [0.28.0] – 2026-11-20 – 3 thần ngư mới, tỉ lệ theo độ hiếm, Săn Boss đa dạng, kho đầy
### Thêm
- **3 Thần Ngư cực hiếm** (chỉ ở Đại Dương Thần Thoại, mỗi con ≈ 1/11.000 lần cá cắn), **hình vẽ riêng chi tiết**:
  - 🐉 **Huyền Minh Long Ngư** (Nước): rồng nước ngọc lam thân chữ S, vảy & gai lưng vàng, dải ngân hà lấp lánh trên thân, sừng vàng phân nhánh, bờm, râu rồng, đuôi lụa bay. Kỹ năng *Sóng Thần Thiên Đàn*.
  - 🔥 **Diễm Ma Thâm Hải** (Lửa): ác ma thân đen tím, vết nứt dung nham phát sáng, hàm há răng lởm chởm, mắt đỏ rực, sừng, gai lưng lửa, đuôi lửa, sét tím. Kỹ năng *Hỏa Ngục Phệ Hồn*.
  - 🌸 **Tiên Ngư Hồng Ngọc** (Ánh Sáng): cá hồng dễ thương, vương miện cầu vồng, sừng hồng, sọc gợn sóng phát sáng, mắt to có mi, má hồng, răng khểnh, lửa hồng & đốm sáng. Kỹ năng *Mộng Ảo Hồng Quang*.
- **Săn Boss bằng vé** giờ đa dạng: 91% Boss (mạnh hơn), 6% cá **Huyền Thoại**, 2% cá **Thần Thoại**, 1% **Boss siêu hiếm** (khu chưa có thì ra Boss).
- **Kho cá đầy (200/200) → không cho câu nữa** (không tốn lượt câu), hiện hộp báo + nút "🐟 Đến Kho Cá để bán".
### Thay đổi – tỉ lệ
- **Cá càng hiếm càng khó ra, Thần Thoại khó nhất** (ở mọi khu, mọi mức may mắn – có test kiểm tra): Huyền Thoại giảm ½, Thần Thoại giảm còn 1/10 (khu cuối ~0,13% thay vì 1,2%) – hiếm hơn cả Boss.
- **Boss bất ngờ khi câu thường giảm**: ~0,2% mỗi lần quăng (trước 0,5%), tối đa 0,4% dù may mắn cao. Boss siêu hiếm ~0,06%.

## [0.27.0] – 2026-11-20 – Khu cao cấp câu khó hơn + độ bền cần câu
### Thay đổi
- **Khu câu cao cấp khó hơn hẳn** (theo độ khó khu 1→6): cá dai hơn (máu tới ~×1,9 ở khu cuối), quẫy mạnh & kéo dây xa hơn, cửa sổ giật cần ngắn hơn (tới −25%), báo hiệu quẫy và lúc "cá mệt" ngắn hơn. Cùng con cá, cùng trang bị: khu khó kéo lâu hơn ≥1,4 lần và dễ xổng hơn.
### Thêm – 🔧 Độ bền cần câu
- Mỗi cần có **số lượt câu** tối đa theo độ hiếm (N 60 · R 80 · SR 100 · SSR 130 · UR 170 · LR 220) + thêm theo sao & cấp. Mỗi lần quăng tốn 1 lượt, **đứt dây tốn thêm 2**.
- Hết lượt: không quăng được, hiện hộp **🔧 Sửa cần** (vàng, tỷ lệ với độ mòn – sửa sớm rẻ hơn; cần càng xịn sửa càng đắt). Câu tự động hết lượt thì tự dừng.
- Màn câu cá hiện "🔧 còn/tối đa lượt" (vàng khi sắp hết, đỏ khi hết); màn Cần Câu hiện lượt câu + nút Sửa. Sửa cần ghi sổ cái.

## [0.26.2] – 2026-11-20 – Đua Cá: báo đúng thứ hạng về đích
### Sửa
- **Lỗi ai về đích cũng được báo "VỀ NHẤT"** khi đua với người chơi: trước đây mỗi máy chỉ đếm những tay đua nó tự tính (mình + máy), bỏ qua người chơi thật đã về trước. Giờ thứ hạng tính cả người chơi khác đã về đích → báo đúng **🥇 VỀ NHẤT / 🥈 VỀ NHÌ / 🥉 VỀ BA / VỀ ĐÍCH HẠNG N**.
- Còn người chơi khác bám sát mà chưa kịp báo về đích → hiện "🏁 VỀ ĐÍCH!" rồi báo hạng chính xác ngay khi có đủ thông tin (không đoán sai).
- Người chơi khác về đích → mọi người trong phòng thấy "🏁 X về NHẤT/NHÌ/…".
- Luôn gửi thời gian về đích ngay khi kết thúc (trước đây đua xong quá nhanh có thể chưa kịp gửi → người khác phải chờ và xếp sai).

## [0.26.1] – 2026-11-20 – Sửa lag điện thoại sau khi Đua Cá
### Sửa
- **Ảnh nền bản đồ đua không được giải phóng**: mỗi chặng tạo 1 ảnh lớn và giữ mãi trong bộ nhớ đồ họa (đo được 7MB → 56MB sau 3 cuộc đua) → điện thoại lag cả sau khi rời màn đua. Giờ ảnh trời vẽ ở nửa độ phân giải (nhẹ hơn 4 lần, nhìn không khác) và **được giải phóng khi rời màn Đua Cá** (về sảnh còn ~11MB, không tăng nữa).
- **Nhạc trận đấu/đua tạo bộ đệm âm thanh mới cho mỗi tiếng trống** (~10 lần/giây) → máy yếu phải dọn rác liên tục. Giờ dùng lại 1 bộ đệm.
- Màn chọn giải & màn kết quả không còn vẽ lại đường đua mỗi khung hình.
- Hiệu ứng nhẹ hơn: hạt thời tiết thưa hơn, vệt bóng mờ của đối thủ thưa hơn; **máy yếu (dưới 40 khung/giây) tự bật chế độ nhẹ** (chỉ giữ vệt của mình, thời tiết thưa gấp 3).
- Chuyển động lặp của chướng ngại được tắt khi ra khỏi màn hình.

## [0.26.0] – 2026-11-20 – Bắt buộc tài khoản, lời mời đua hiện bảng xác nhận, Cửa Hàng cuộn được
### Thay đổi
- **Vào game bắt buộc tạo tài khoản / đăng nhập** (bản có máy chủ): màn "Đăng Nhập Để Chơi" với lời chào và lợi ích; không vào được sảnh khi chưa đăng nhập. Máy đã có tiến trình chơi khách từ trước → **tạo tài khoản giữ nguyên tiến trình** và đưa lên máy chủ. Đăng nhập/tạo xong vào thẳng sảnh; đăng xuất → quay về màn đăng nhập. Mất mạng tạm thời khi đã có phiên đăng nhập vẫn chơi được trên máy.
### Thêm
- **Lời mời đua cá hiện bảng xác nhận** ở MỌI màn hình của người được mời: "🏁 X mời bạn đua cá!" + giải, bản đồ, số người, phí; **đếm ngược 10 giây** với ✅ Vào phòng / ✖ Từ chối – hết giờ tự từ chối. Đang đua thì chờ đua xong mới hiện. Chủ phòng thấy trạng thái lời mời (đang chờ / từ chối / không trả lời); chặn mời dồn dập cùng 1 người.
- **Cửa Hàng có thanh cuộn** (lăn chuột, kéo thanh cuộn, vuốt): xem hết đồ ở mọi tab, giữ vị trí cuộn khi chọn/mua đồ. Bộ Sưu Tập dùng chung khung cuộn này.
- Database: `race_invites` + RPC `race_my_invites`, `race_invite_respond`.

## [0.25.0] – 2026-11-20 – Đua Cá: phòng riêng mời bạn bè
### Thêm
- Nút **🏠 Phòng bạn bè** ở màn Đua Cá: **tạo phòng** (mã 6 ký tự, nút 📋 Chép) hoặc **nhập mã** để vào phòng bạn tạo.
- **📨 Mời bạn**: danh sách bạn bè (🟢 online lên đầu) → gửi lời mời qua tin nhắn; trong khung chat lời mời có nút **🏁 Vào phòng** – bấm là vào thẳng phòng.
- Trong phòng: tối đa 5 người, thấy cá + hạng đua của từng người, trạng thái ✅ Sẵn sàng; **chủ phòng 👑 đổi giải và bản đồ** (◀ ▶), đổi thì mọi người sẵn sàng lại.
- Đủ ≥ 2 người và ai cũng sẵn sàng → chủ phòng bấm **🏁 BẮT ĐẦU**: cả phòng xuất phát cùng lúc trên bản đồ đã chọn, máy lấp chỗ trống; đua xong tự quay lại phòng để **đua tiếp**. 🐟 Đổi cá rồi bấm "🏠 Về phòng"; chủ phòng rời → phòng đóng.
- Database: `race_lobbies`, `race_lobby_members` + RPC (chỉ mời được bạn bè đã kết bạn, chỉ chủ phòng đổi/bắt đầu, người ngoài không xem được phòng, tên lấy từ hồ sơ); phòng đua lưu thêm bản đồ.
### Sửa
- E2E Đua Cá ổn định hơn (bấm tăng tốc thử lại nếu vừa bị sứa/cá mập rút năng lượng).

## [0.24.0] – 2026-11-20 – 5 bản đồ đua, 3 chặng đổi cảnh, hộp may mắn
### Thêm – 🗺 Bản đồ đua (chọn ở màn Đua Cá, hoặc 🎲 Ngẫu nhiên)
Mỗi bản đồ có **3 chặng – khung cảnh đổi ở mốc 400m và 800m** (chuyển cảnh mờ dần, banner tên vùng, +15 năng lượng), **chặng sau dày và hiểm hơn chặng trước**; thời tiết riêng (lá bay, bong bóng, tuyết, tro, mưa, tàn lửa, bụi nước).
- 🏞 **Sông Quê**: Sông yên bình → Rừng đước → **Thác ghềnh** – *dòng nước ngang* đẩy lệch làn theo nhịp (đang tăng tốc / đang bay thì không bị đẩy).
- 🪸 **Rạn San Hô**: Rạn san hô → Đầm phá hoàng hôn → **Rãnh vực sâu** – *mạch phun* hất bay qua chướng ngại + tăng tốc; *xúc tu thủy quái* trồi/lặn (không nhảy qua được).
- 🧊 **Băng Hà** (cấp 5): Biển băng → **Bão tuyết** (mù, chỉ thấy ~30m phía trước) → Cực quang – *mặt băng trơn*: đổi làn liên tiếp bị trễ.
- 🌋 **Núi Lửa** (cấp 10): Bờ bazan → **Bão tro** (mù) → Dòng dung nham – *cột dung nham* phun theo nhịp, có vệt đỏ báo hiệu trước.
- 🌙 **Biển Thần Thoại** (cấp 18): Biển đêm trăng → **Giông bão sấm sét** (mù, sét đánh xuống làn theo nhịp) → **Hang ổ Kraken**.
- Đua với người chơi: bản đồ suy ra từ phòng (mọi máy cùng bản đồ).
### Thêm – 🎁 Hộp may mắn
- Hàng hộp mỗi ~180m: đi qua để nhặt (cầm 1 món), bấm **DÙNG / Q**: 🚀 Tên lửa nước (tự tăng tốc, không tốn năng lượng) · 🛡 Khiên bong bóng (chặn 1 va chạm/đòn) · 🦑 Bom mực (làm chậm + mực che mắt đối thủ ngay phía trước) · ⚡ Sấm sét (làm chậm mọi người dẫn trước).
- Ai càng ở sau càng dễ ra đồ mạnh (bám đuổi); người dẫn đầu không bao giờ ra Sấm sét. Đối thủ máy cũng nhặt và dùng đồ.
### Sửa
- Hộp thoại "Tìm người chơi"/kết quả/bỏ cuộc trong Đua Cá không còn bị panel che.

## [0.23.0] – 2026-11-20 – Đua Cá khó hơn, cần kỹ năng + Bục vinh danh
### Thêm – chướng ngại chuyển động & kỹ năng
- 🦈 **Cá mập tuần tra** bơi qua lại giữa 3 làn – KHÔNG nhảy qua được, phải canh lúc nó rời làn (có cảnh báo ⚠ khi tới gần). Bị đớp: khựng nặng, −40 năng lượng.
- 🪵 **Khúc gỗ trôi** ngược về phía người đua · 🪼 **Sứa điện** lúc nổi lúc chìm (chỉ chích khi nổi, −25 năng lượng) · 🌀 **Xoáy nước** cuốn gần như đứng yên.
- **NHẢY** (nút / Space, hồi 1,6 giây): bay qua đá, gỗ, rong, sứa, xoáy – nhảy sớm/muộn vẫn dính; đang bay không đổi làn được và lỡ dòng xiết.
- **Xuất phát hoàn hảo**: bấm TĂNG TỐC đúng lúc "XUẤT PHÁT!" → vọt lên; bấm sớm → xuất phát lỗi, khựng lại.
- **SIÊU TĂNG TỐC**: bật tăng tốc ngay trên 🌊 dòng xiết → mạnh hơn và lâu hơn 1,2 giây.
- **Giải càng cao chướng ngại càng dày** và càng nhiều vật chuyển động (Huyền Thoại gấp ~1,4 lần Tập Sự). Đối thủ máy đoán trước vị trí cá mập/gỗ/sứa, biết né hoặc nhảy và xuất phát đẹp theo kỹ năng.
- Phím: Space = NHẢY, Shift/E = TĂNG TỐC, ↑↓/W S = đổi làn.
### Thêm – 🏆 Bục vinh danh
- **Sau mỗi cuộc đua**: top 3 đứng trên bục 🥈🥇🥉 cùng con cá đã cưỡi, vương miện cho người nhất, pháo giấy.
- **Màn chọn giải**: bục vinh danh toàn server – **3 người về đích nhanh nhất** ở từng giải (lưu trên máy chủ, giữ thành tích tốt nhất của mỗi người; tên lấy từ hồ sơ; thời gian phi lý bị từ chối). Lên top 3 có thông báo.

## [0.22.1] – 2026-11-20 – Bộ Sưu Tập cuộn được + Quản trị tài khoản
### Thêm
- **Bộ Sưu Tập có thanh cuộn**: lăn chuột, kéo thanh cuộn vàng bên phải, hoặc vuốt lên/xuống trên điện thoại; giữ vị trí cuộn khi chọn loài; kéo không bị tính nhầm là bấm.
- **Trang quản trị (admin.html) → tab 👥 Tài khoản**: thống kê (tổng tài khoản, đang online, đăng ký hôm nay, chưa có tiến trình), bảng mọi tài khoản đăng ký (tên, email, xác nhận email, cấp, cá đã câu, vàng/KC, tổng nạp, ngày đăng ký, online/lần cuối hoạt động), tìm theo tên/email/mã kết bạn/UID/mã người chơi, bấm vào để xem chi tiết bản lưu + 30 bản sao lưu gần nhất + lịch sử nạp.
- Database: RPC `admin_list_users`, `admin_user_detail` – **chỉ quản trị viên** gọi được (kiểm tra ở máy chủ); người chơi thường/khách bị từ chối.
### Sửa
- Thanh chuyển tab quản trị không còn hiện với tài khoản không có quyền.

## [0.22.0] – 2026-11-20 – Câu cá cùng nhau
### Thêm
- **Mỗi khu câu, người chơi ngồi câu cùng nhau**: người khác cùng khu đứng trên **bến xa** bên kia mặt nước, **mỗi người một chỗ câu riêng do máy chủ chia** (6 chỗ cách đều 120px, giữa bục của mình và đồng hồ lực căng → không ai che ai, không che giao diện). Vào lại khu giữ chỗ cũ; khu đủ 6 người thì người tới sau chờ chỗ.
- Thấy họ **thả câu (phao đỏ), kéo cá (cần cong, nước sủi)**, và **giơ con cá vừa câu được** kèm số kg trên đầu. Mặc đúng nhân vật + trang phục; bấm vào người khác → xem trang cá nhân.
- Góc trái hiện "🎣 N người đang câu cùng khu".
- Database: `fishing_presence` + RPC `fishing_join` (khóa theo khu khi chia chỗ), `fishing_leave`; chỉ sửa được trạng thái của mình, không tự giành chỗ, tên lấy từ hồ sơ.

## [0.21.0] – 2026-11-20 – Đua Cá với người chơi
### Thêm
- Nút **👥 ĐUA VỚI NGƯỜI** (cạnh 🤖 ĐUA VỚI MÁY): vào hàng chờ theo giải, ghép tối đa 5 người (đủ 2 người chờ ≥15 giây là xuất phát; máy lấp chỗ trống). **Chờ quá 2 phút chưa có ai → tự đua với máy** (hoặc bấm "🤖 Đua với máy ngay"). Phí vào cửa chỉ trừ khi bắt đầu đua.
- Người chơi khác hiện trên đường đua (tên xanh 👤, đúng nhân vật + trang phục + cá của họ), vị trí/làn/tăng tốc cập nhật ~2,5 lần/giây và được nội suy mượt. Về đích thì chờ người khác tối đa 15 giây rồi xếp hạng chung.
- Đối thủ máy trong phòng chạy giống hệt nhau trên mọi máy (cùng seed).
- Database: `race_queue`, `race_rooms`, `race_members` + RPC ghép (khóa hàng chờ, không ghép trùng, tên lấy từ hồ sơ – không giả danh; chỉ sửa được vị trí của mình; người ngoài không xem được phòng).
### Sửa
- Xuất phát so le, làn đua giãn rộng – các tay đua không còn chồng lên nhau.

## [0.20.0] – 2026-11-20 – 🏁 Đua Cá
### Thêm
- Nút **🏁 Đua Cá** ở sảnh. Nhân vật **cưỡi lên con cá người chơi chọn**, đua 1.200m trên 3 làn nước với 4 đối thủ.
- **Mỗi con cá có chỉ số đua riêng** – ⚡ Tốc độ, 🚀 Tăng tốc, 💪 Thể lực – **ngẫu nhiên khi câu được** (gieo từ mã riêng của từng con; cá cũ trong kho cũng có). Độ hiếm, cấp, sao, thể đột biến và cân nặng ảnh hưởng chỉ số. Xếp hạng **S/A/B/C/D**.
- **Đường đua**: 🌿 rong biển (chậm), 🪨 đá (chậm nặng, mất tăng tốc), 🌊 dòng xiết (tăng tốc). Đổi làn bằng nút ▲▼, vuốt lên/xuống, phím ↑↓/W S.
- **Kỹ năng TĂNG TỐC** (nút / Space / Shift) khi đầy năng lượng: vọt nhanh 45%, **xé toạc rong biển**; hiệu ứng màn hình chớp màu theo hệ của cá, vòng sóng xung kích, vệt tốc độ, bóng mờ + tia nước theo màu hệ, máy quay phóng nhẹ.
- 3 giải: **Tập Sự** (phí 50, giải 250/120/60), **Chuyên Nghiệp** (cấp 8, phí 300, giải 1.500+💎2/700/350), **Huyền Thoại** (cấp 20, phí 1.500, giải 7.000+💎8/3.000/1.500). Đối thủ máy mạnh dần theo giải và biết né chướng ngại.
- Thưởng qua sổ cái (phí ghi danh + thưởng mỗi cuộc đua chỉ nhận 1 lần).

## [0.19.1] – 2026-11-20 – Cân bằng: câu khó hơn, Boss hiếm hơn
### Thay đổi
- **Boss bất ngờ khi câu thường hiếm hơn ~3 lần**: ~0,6% mỗi lần quăng (trước 1,7–2%), tối đa 1,2% dù may mắn cao. Săn Boss bằng vé vẫn chắc chắn gặp.
- **Kỹ năng gây sát thương theo % máu** (và thiêu đốt) giờ bị giới hạn theo lực kéo của trang bị: cá nhỏ vẫn mất trọn %, nhưng cá to/Boss không còn bị nhân vật yếu "xóa sổ" (trước đây nhân vật khởi đầu hạ được cá Thần Thoại 9.200 HP).
- **Cá hiếm vùng vẫy mạnh hơn** (Quý → Boss) và kéo dây ra xa hơn khi quẫy → nhả tay quá lâu là cá thoát.
- Cửa sổ giật cần khi cá cắn ngắn hơn (0,9 → 0,8 giây).
- Thưởng "cá mệt" và "né nhảy" giảm bớt (vẫn đáng chơi khéo, nhưng không còn quá dễ).

## [0.19.0] – 2026-11-20 – Câu cá có kỹ năng + Quảng Trường
### Thêm – câu cá đỡ chán
- **Mỗi loài cá vùng vẫy một kiểu**: Bền bỉ, Giật lắt nhắt, Lặn sâu, Hay nhảy, Chúa tể (Boss). Tên kiểu hiện cạnh tên cá, kèm mẹo đối phó khi cá cắn câu.
- **Báo hiệu trước khi cá quẫy** (cá nháy vàng + ⚠): nhả tay kịp thì không bị căng dây. Cá giật lắt nhắt báo hiệu rất nhanh.
- **Né cú nhảy**: cá bay khỏi mặt nước thì NHẢ TAY → "NÉ ĐẸP!" gây sát thương + combo; kéo lúc cá bay → dây giật căng, mất combo.
- **Cá mệt – kéo ngay!** Sau mỗi lần quẫy có cửa sổ ~0,9 giây (cá chuyển xanh): kéo lúc này → "HOÀN HẢO!", sát thương lớn, tăng combo.
- **Combo** (mất khi kéo lúc dây quá căng): combo cao nhất cộng tới **+25% cân nặng** cá bắt được.
- **Sự kiện khi quăng cần**: 🌟 Đàn Cá Quý (cá hiếm dễ cắn hơn 3 lần quăng), 🐋 Mùa Cá Lớn (cá nặng hơn 35% trong 3 lần quăng).
- Câu tự động cũng biết nhả tay khi cá báo hiệu/nhảy.
### Thêm – 🏙 Quảng Trường
- Nút **🏙 Quảng Trường** ở sảnh: bến cảng hoàng hôn với đài phun nước tượng cá chép vàng, tiệm mồi, bảng tin, dây đèn lồng.
- **Tự điều khiển nhân vật**: bấm vào nền để đi tới, kéo **cần điều khiển ảo** (điện thoại) hoặc dùng **phím mũi tên / WASD**. Thấy người chơi khác đi lại (cập nhật ~1–2 giây), mặc đúng nhân vật + trang phục của họ.
- **Trò chuyện**: ô chat gửi lên Kênh Thế Giới, lời nói hiện thành **bong bóng trên đầu** nhân vật; khung nhật ký chat nhỏ (bấm để mở Chat Thế Giới).
- **8 biểu cảm** 👋😂😎🔥❤️🎣😭👍 bay lên trên đầu.
- **🐟 Khoe cá**: chọn cá xịn nhất trong kho (xếp theo độ hiếm/thể đột biến/cân nặng) → cá được giơ trên đầu nhân vật kèm số kg, và báo lên Kênh Thế Giới.
- Bấm vào người khác → xem trang cá nhân (kết bạn, nhắn tin, đấu).
- Database: bảng `plaza_presence` (RLS: chỉ tự cập nhật mình; tên/cấp/danh hiệu do máy chủ gắn – không giả danh).
### Sửa
- E2E chơi thử không còn báo lỗi khi ván đầu vớt phải rác.

## [0.18.1] – 2026-11-20 – Sửa lỗi mất tài khoản / đăng nhập không hiện tiến trình
### Sửa
- **Nguyên nhân**: bản lưu có **hơn 200 cá nướng** (hoặc danh sách khác vượt giới hạn) bị kiểm tra dữ liệu coi là "hỏng" → khi đăng nhập game tưởng tài khoản trống và **tải bản nhân vật mới lên đè**.
- Kiểm tra dữ liệu giờ **gọt bớt** danh sách quá dài thay vì từ chối cả bản lưu; giới hạn cá nướng nâng lên 2000.
- Nếu vẫn không đọc được bản trên tài khoản, game **không bao giờ ghi đè** nữa – chơi tạm trên máy và báo tải lại trang.
- Máy chủ: trigger `player_saves_guard` **chặn** mọi lần ghi đè bằng tiến trình khác có cấp/số cá thấp hơn (tự sao lưu bản bị chặn). Đã áp dụng lên máy chủ.
- "Xóa tiến trình" giữ nguyên mã người chơi để không bị lớp chặn cản.

## [0.18.0] – 2026-11-20 – Hồ sơ chi tiết, trang cá nhân người chơi, nhắn tin, chat Thế Giới, trạng thái online
### Thêm
- **Hồ Sơ mới**: trái – avatar (chấm online), tên, **danh hiệu**, cấp, **UID** (bấm để sao chép), mã kết bạn, 5 ô thống kê (thêm Chiến lực), cá trưng bày; phải – **mô hình nhân vật đứng trên bục, cầm cần câu đang dùng**, mặc đồ/skin đang mặc, nút đổi nhân vật/cần câu.
- Tab **Bạn bè** riêng: thẻ mã kết bạn lớn + hướng dẫn, danh sách bạn có **🟢 trạng thái online** ("Đang online" / "Online x phút trước"), nút 💬 có số tin chưa đọc.
- **Trang cá nhân người chơi khác** (bấm vào người trong **Bảng Xếp Hạng**, bạn bè hoặc tên trong chat): đầy đủ thông tin + mô hình nhân vật cầm cần, nút **➕ Kết bạn**, **💬 Nhắn tin**, **⚔ Đấu**.
- **Nhắn tin 1–1** (làm mới mỗi 4 giây, "đã xem", chống spam 15 tin/phút) và **🌍 Chat Thế Giới** (nút ở sảnh; tên & danh hiệu do máy chủ gắn – không giả danh được; 5 tin/30 giây). Sảnh báo khi có tin nhắn mới.
- Trạng thái online: game gửi nhịp hồ sơ mỗi 2 phút khi đang mở.
- Database: bảng `messages`, `world_messages` có RLS + giới hạn tốc độ (đã chạy thử trên PostgreSQL và áp dụng lên máy chủ).

## [0.17.1] – 2026-11-20
### Thêm / Sửa
- Vòng Quay: các ô **xếp xen kẽ màu** – không còn 2 ô cùng cấp màu nằm cạnh nhau.
- **Màn "TRÚNG ĐỘC ĐẮC!"** khi trúng món tỉ lệ thấp (Huyền Thoại / Thần Thoại, < 1%): tối màn hình, tia sáng xoay, mưa vàng, pháo hoa, quà phóng to kèm cấp & tỉ lệ. Quay x10 có món độc đắc sẽ hiện màn này trước bảng kết quả.

## [0.17.0] – 2026-11-20 – 24 Skin nhân vật, tỉ lệ Vòng Quay theo cấp màu
### Thêm
- **Ô trang bị mới "Skin"** – bộ trang phục trọn bộ (thay mũ + áo + trang sức, có đạo cụ riêng). Tab 🧸 Skin ở Cửa Hàng (mở đầu tiên), hàng Skin trong Tủ Đồ. **24 skin**:
  - Bộ 1: Thần Rừng Xanh, Du Khách Đi Biển, Cao Bồi Miền Tây, Bánh Donut Dâu, Ly Trà Sữa Trân Châu, Chú Hề Cầu Vồng, Samurai Huyết Giáp (kiếm katana), Chiến Binh Viking (rìu + khiên), Pharaoh Hoàng Kim (gậy vàng), Chiến Binh Cyborg (mắt laser), Hỏa Thần Bất Diệt (đuốc + quầng lửa), Tiên Bướm Cầu Vồng.
  - Bộ 2: Công Chúa Hồng, Phù Thủy Nhỏ (đũa trái tim), Tiên Hoa Mùa Xuân, Cô Dâu Hoa Hồng (voan + bó hoa), Thỏ Hồng Cà Rốt, Kimono Hoa Anh Đào (quạt), Cô Nàng Mùa Hè (phao kỳ lân), Nàng Tiên Cá (đuôi cá), Mùa Đông Ấm Áp, Họa Sĩ Nhí (cọ + bảng màu), Nữ Sinh Thủy Thủ (cặp sách), Vũ Công Ballet (váy tutu).
  - Bậc Hiếm → Thần Phẩm, chỉ số phụ theo trần bậc; bậc cao phát sáng như thời trang.
- Vòng Quay: nút **📊 Tỉ lệ rơi** (bảng % quay lẻ và quay x10 từng món); **5 cấp màu theo tỉ lệ** – Thường (xám), Hiếm (xanh), Cực Phẩm (tím), Huyền Thoại (vàng cam), Thần Thoại (đỏ); ô trên vòng quay tô đúng màu cấp.

## [0.16.0] – 2026-11-20 – Nhân vật & cần câu từ Vòng Quay, xếp hạng Chiến Lực
### Thêm
- Vòng Quay thêm ô **🌟 Nhân Vật Hiếm** (~0,2%/lượt: Ngao Thiên, Viêm Hỏa – SSR; Thủy Tổ, Lôi Vũ – UR hiếm hơn) và **🎣 Cần Câu Hiếm** (~0,3%/lượt: Long Cốt, Phượng Hoàng – SSR; Hải Thần – UR). Đây là các nhân vật/cần trước đây chưa có cách nhận. Trúng món đã có → đổi thành 30 Linh Hồn (nhân vật) / 60 Đá (cần câu). Màn khoe riêng khi trúng.
- **Bảng Xếp Hạng Chiến Lực đội hình** (tab mặc định 🐟 Chiến lực): tổng lực chiến 3 con cá mạnh nhất (tính cả đột biến). Danh hiệu Top: 👑 Bá Chủ Đại Dương, 🥈 Hải Vương Chiến Lực, 🥉 Thủy Quân Vô Địch, 🏅 Top 10 Đội Hình Mạnh. Hiện chiến lực đội hình của bạn.

## [0.15.0] – 2026-11-20 – Vòng Quay mới: 17 phần quà + Quay x10
### Thêm
- Vòng Quay May Mắn có **17 phần quà**: thêm 40 Đá, 15.000 Vàng, 3 Vé Boss, 15 Linh Hồn, Lõi Dung Nham, Tinh Thể Băng Hà, Sấm Thạch, **👑 500 KC** và **🪶 Lông Phượng Thần** (cực hiếm).
- Nút **QUAY x10 · 270 💎** (rẻ hơn 10%): tỉ lệ ra **đồ ngon ×1,6** so với quay lẻ (không đảm bảo). Vòng quay dừng ở món ngon nhất, sau đó hiện bảng 10 phần quà, món ngon phát sáng.

## [0.14.1] – 2026-11-20
### Thêm
- Cá **Huyền Thoại** đột biến: thêm vương miện vàng, quầng ánh kim, sao lấp lánh.
- Cá **Thần Thoại** đột biến: vương miện ngọc 5 sắc, **vòng ấn chú cổ xưa** quanh thân, quầng cầu vồng, cầu năng lượng bay quanh.

## [0.14.0] – 2026-11-20 – Đột biến mới: 24 dạng, 100% thành công, chỉ số ngẫu nhiên; Boss siêu hiếm
### Thay đổi
- **Đột biến luôn thành công** (khó ở khâu kiếm vật phẩm, rơi cực hiếm). Mỗi vật phẩm biến cá thành **ngẫu nhiên 1 trong 4–5 dạng cùng hệ**; đột biến lại sẽ ra dạng khác:
  - 🐉 Ngọc Long Hồn: Thanh Long, Hắc Long, Kim Long, Huyết Long, Bích Ngọc Long
  - 🌋 Lõi Dung Nham: Hỏa Viêm, Hắc Viêm, Lam Viêm, Kim Viêm, Lục Quỷ Hỏa
  - ❄️ Tinh Thể Băng Hà: Băng Tinh, Tuyết Ma, Hàn Ngục, Tinh Vân Băng, Huyền Băng
  - ⚡ Sấm Thạch: Lôi Quang, Tử Lôi, Bạo Lôi Long, Huyết Lôi, Băng Lôi
  - 🪶 Lông Phượng Thần: Phượng Hoàng Thần, Thiên Thần Ngư, Ma Thần Ngư, Hải Thần Ngư
- **Mỗi dạng có ngoại hình riêng** ngầu hơn: đổi màu thân/vây/mắt + lửa (đỏ/đen/xanh/vàng/lục), pha lê băng, sương tuyết, gai băng, sét (vàng/tím/đỏ/xanh), mây giông, bờm & râu rồng, cánh phượng hoàng, cánh thiên thần + hào quang… hiển thị ở Kho Cá, đội hình, trận đấu, hồ sơ.
- **Chỉ số tăng ngẫu nhiên**: mỗi chỉ số (HP/Công/Thủ) nhận hệ số 0,8–1,5 phần tăng của dạng; **12% ĐỘT BIẾN VƯỢT BẬC** – một chỉ số nhận ×1,8–2,4. Màn khoe dạng mới hiện % tăng từng chỉ số.
- Cá **Huyền Thoại** và **Thần Thoại** cũng đột biến được (trước chỉ Boss).
### Thêm
- **Boss phụ siêu hiếm** mỗi khu (≈0,15%/lần quăng): Chép Tí Hon Thần Tài, Kình Ngư Cầu Vồng (khổng lồ), Nóc Bông Gòn, Cổ Long Vương Dung Nham (khổng lồ), Cá Tuyết Mochi, Leviathan Diệt Thế (khổng lồ). Có cảnh báo "✦ BOSS SIÊU HIẾM! ✦".
- Máy chủ Đấu Sinh Tử đã cập nhật để tính chỉ số đột biến mới.

## [0.13.1] – 2026-11-19
### Thêm
- Nhân vật / cần câu **LR**: khung **cầu vồng 7 sắc** chạy vòng quanh thẻ (màu trôi liên tục, có quầng sáng), chữ "LR" tô cầu vồng; bảng chi tiết nhân vật LR và màn nhận nhân vật LR từ mã quà cũng viền cầu vồng + tia sáng 7 sắc.

## [0.13.0] – 2026-11-19 – Nhạc nền
### Thêm
- **Nhạc nền tự soạn** (WebAudio, không dùng file nhạc → nhẹ, không lo bản quyền): Sảnh vui tươi (Đô trưởng ngũ cung), Câu cá êm đềm âm hưởng dân ca (La thứ ngũ cung), Săn Boss căng thẳng, Đấu Sinh Tử dồn dập có trống, các màn khác nhẹ nhàng. Chuyển bài mượt khi đổi màn.
- Cài Đặt: nút **🎵 Nhạc: Bật/Tắt** riêng với âm thanh hiệu ứng (nhớ lựa chọn).

## [0.12.0] – 2026-11-19 – Hiệu ứng kỹ năng theo từng tướng, trang duyệt nạp
### Thêm
- **Hiệu ứng kỹ năng riêng cho 14 nhân vật** đúng mô tả: Giật Cần (vệt quất cần), Thả Dây (dây xoắn lỏng), Gió Thuận (luồng gió + lá + thuyền buồm), Móc Sắt (mỏ neo sắt + xích), Ảnh Phân Thân (phân thân + phi tiêu), Ca Khúc Biển (sóng âm + nốt nhạc), Lưới Thép (lưới thép + tia hàn), **Long Trảo (bàn vuốt rồng 4 móng vồ xuống + 3 vết cào)**, Đóng Băng (mặt nước đóng băng + tinh thể), Lửa Hỏa Ngục (cột lửa), Triều Cường (sóng thần cuộn), Lôi Phạt (mây giông + sét liên hoàn), Bình Minh Rực Lửa (mặt trời mọc + lông phượng), Thiên Biến Vạn Hóa (gậy như ý + đàn khỉ).
- **Tướng càng hiếm hiệu ứng càng hoành tráng**: N/R băng tên chiêu · SR cắt cảnh anime (chân dung lớn + dải màu) · SSR/UR/LR **đổi cả nền trời và mặt nước** (lãnh địa riêng: Long Cung, cực quang băng, hỏa ngục, đại dương đêm trăng, bão sét, bình minh, thiên đình mây vàng) · LR thêm khung vàng phát sáng.
- **Trang duyệt nạp riêng** `admin.html` (mở trên điện thoại/máy tính): đăng nhập tài khoản quản trị, xem lệnh Chờ duyệt / Đã duyệt / Đã nhận / Từ chối, thống kê doanh thu, duyệt bằng 1 chạm (có hỏi lại).

## [0.11.1] – 2026-11-19
### Sửa
- **Database đã được triển khai lên Supabase** (hồ sơ, bạn bè, Đấu Sinh Tử người chơi, hội, xếp hạng, nạp, ghép trận) + hàm máy chủ `death-match`; hồ sơ công khai của người chơi cũ đã được tạo sẵn để **tìm tên & kết bạn** ngay.
- Hồ sơ: mỗi ô cá trưng bày có nút **✖ Gỡ**; ô trống có nút **➕ Thêm cá**.

## [0.11.0] – 2026-11-19 – Ghép trận ngẫu nhiên
### Thêm
- **🎲 Ghép ngẫu nhiên** trong Đấu Sinh Tử → Đấu người chơi: ưu tiên ghép với người đang chờ **cùng lúc** (lực chiến gần nhất); chờ tối đa 40 giây (hiện số người đang chờ, có thể huỷ); không có ai thì tự ghép với một người chơi ngẫu nhiên cùng tầm cấp (dùng đội phòng thủ của họ). Người bị ghép trúng khi đang chờ cũng xem trận ngay.
- Database: hàng chờ `dm_queue` + hàm ghép an toàn (không ghép 2 lần), đã kiểm thử trên PostgreSQL.

## [0.10.0] – 2026-11-19 – Nạp kim cương & Câu tự động
### Thêm
- **Nạp bằng chuyển khoản** (bấm ô 💎 trên thanh trên cùng): 100 💎 = 20.000đ, 300 💎 = 50.000đ, **Câu Tự Động 2 ngày** = 20.000đ. Mã QR VietQR có sẵn số tiền + nội dung riêng `DCCC…`; chủ game đối soát sao kê và **duyệt** ở trang 🛠 Duyệt nạp; mỗi lệnh chỉ nhận 1 lần (xem docs/TOPUP_ADMIN.md).
- **Nút 🤖 Tự động** khi câu cá (có gói): tự quăng, giật đúng lúc, kéo giữ lực căng an toàn, dùng kỹ năng khi cá vùng vẫy, câu liên tục.
### Sửa
- Cá trưng bày: cá đang trưng bày luôn hiện đầu danh sách để gỡ; chọn con thứ 4 sẽ thay con cũ nhất; nút Gỡ hết.
- Cá nướng cho nhân vật ăn: giảm KN còn 1/5.

## [0.9.1] – 2026-11-19
### Sửa
- Ô nhập mã quà / đổi tên / đăng nhập bị lệch trên màn hình điện thoại dài (do khung game giãn ngang) – nay khớp đúng vị trí.

## [0.9.0] – 2026-11-19 – Giai đoạn 3 & 5: Nhiệm vụ, Điểm danh, Vòng Quay, Danh hiệu, Xếp hạng, Hội
### Thêm
- **Nhiệm Vụ** (sảnh → 📜): 7 nhiệm vụ ngày (câu cá, vớt rác, tái chế, bắt Boss, thắng Sinh Tử, quay vòng quay), làm mới 0h giờ VN.
- **Điểm danh 7 ngày** liên tiếp (ngày 7: 100 💎 + 5.000 vàng; lỡ 1 ngày quay lại ngày 1).
- **Vòng Quay May Mắn** (sảnh → 🎡): 1 lượt miễn phí/ngày, thêm lượt 30 💎; có thể trúng 150 💎 hoặc Ngọc Long Hồn.
- **19 danh hiệu vui** mở khi đạt yêu cầu: Kẻ Săn Lùng Rác, Vua Nhặt Rác, Chiến Binh Xanh, Thiên Thần Tái Chế, Sát Thủ Đại Dương, Thần Câu Ngàn Năm, Thợ Săn Boss, Diệt Boss Vô Song, Đấu Sĩ Máu Lửa, Chiến Thần Bất Diệt, Đầu Bếp Cá Nướng, Phù Thủy Đột Biến, Đại Gia Làng Chài, Lực Sĩ Kéo Cá, Con Nghiện Vòng Quay, Chuyên Cần Gương Mẫu… Đeo danh hiệu để hiện cạnh tên (thanh trên, hồ sơ, xếp hạng).
- **Bảng Xếp Hạng** (cần tài khoản): Cấp, Câu cá, Săn Boss, Sinh tử, Nhặt rác, Hội. **Danh hiệu Top**: 👑 Top 1 (Vua Câu Cá, Vua Nhặt Rác, Chiến Thần Sinh Tử…), 🥈 Top 2, 🥉 Top 3, 🏅 Top 10.
- **Hội Câu Cá** (cần tài khoản): lập hội với tên + ký hiệu + lời giới thiệu, tìm & vào hội (tối đa 30), xem thành viên, thách đấu, chủ hội mời ra, rời hội (tự nhường chủ hội).

## [0.8.1] – 2026-11-19 – Lấp đầy màn hình điện thoại, biểu tượng mới
### Sửa / Thêm
- **Màn hình dài (iPhone 12 Pro 19,5:9…)**: game giãn ngang theo tỉ lệ màn hình (tối đa 1600×720), nền kéo kín hai bên, thanh trên cùng bám mép và chừa tai thỏ; bệ câu nối dài sang trái; lưới chức năng ở sảnh dạt sát mép phải.
- **Biểu tượng game mới** (màn hình chính điện thoại, tab trình duyệt). Cần xóa biểu tượng cũ và "Thêm vào MH chính" lại để thấy.
- Đấu Sinh Tử: **ưu tiên lực chiến** – khắc hệ chỉ còn ±10% sát thương (trước +35%/−20%).
- Báo lỗi rõ ràng khi máy chủ chưa có bảng bạn bè/hội (chưa triển khai database).
- Chuẩn bị Giai đoạn 3–5 (logic + database, giao diện ở bản sau): điểm danh 7 ngày, nhiệm vụ ngày, Vòng Quay, 19 danh hiệu vui, danh hiệu Top xếp hạng, Hội (tạo/đặt tên/vào/rời), bảng xếp hạng an toàn với dữ liệu lỗi. Save phiên bản 7.

## [0.8.0] – 2026-11-19 – Đấu Sinh Tử, Hồ sơ & Bạn bè, Thể đột biến
### Thêm
- **Đấu Sinh Tử** (nút ⚔ ở sảnh): chọn 3 cá và tự xếp thứ tự ra sân, đấu tay đôi lần lượt, thắng 2/3 là thắng. Khắc hệ (Nước > Lửa > Băng > Đất > Sấm > Nước; Sáng ⇄ Tối), chí mạng, kỹ năng hệ mỗi lượt thứ 3 (đốt, đóng băng, tê liệt, hồi máu, khiên).
  - Đấu với máy 3 độ khó (Dễ/Thường/Khó), xem trước đội máy và phần thưởng.
  - **Bên thua mất con cá mạnh nhất** trong đội; bên thắng nhận con đó dạng **🍖 cá nướng**. Cá khóa 🔒 không được đem đấu.
  - **Cá nướng cho nhân vật ăn để nhận kinh nghiệm** (loài càng hiếm, cấp/sao càng cao càng nhiều KN; nhân vật tự lên cấp, không vượt giới hạn đột phá).
  - Màn trận đấu hoạt hình: thanh máu, số sát thương bay, rung màn, chớp sáng kỹ năng, x2 tốc độ, bỏ qua.
  - Ghi thắng/thua cho từng con cá → tỉ lệ thắng.
- **Đấu Sinh Tử với người chơi khác** (cần tài khoản online): máy chủ (Supabase Edge Function `death-match`) tự tính trận bằng save thật của 2 bên – không ai sửa kết quả được; giới hạn 20 trận/giờ, 5 trận/ngày với cùng đối thủ. Đặt **đội phòng thủ** 🛡; khi mở game sẽ thông báo ai đã thách đấu bạn và kết quả.
- **Hồ sơ & Bạn bè** (bấm avatar): thông tin, thống kê, **mã kết bạn**, chọn **3 cá trưng bày** – người khác xem được tỉ lệ thắng; tìm theo tên/mã, gửi/nhận/xóa lời mời, xem hồ sơ bạn bè, thách đấu.
- **Thể đột biến cho cá Boss**: Long Hóa, Hỏa Hóa, Băng Hóa, Lôi Hóa, Thần Hóa – chỉ số tăng đột biến (tới ×2,2), có thể đổi hệ. Vật phẩm rơi cực hiếm khi câu (0,6%; Thần vật 0,08%; Boss ×3). **Tỉ lệ thành công ẩn, khác nhau từng thể; thất bại vẫn mất vật phẩm.**
- Hình **cá nướng** riêng: thân vàng nâu, vằn vỉ, xiên tre, lá chanh.
- Database: bảng `player_cards`, `friendships`, `pvp_matches` có RLS (đã chạy thử trên PostgreSQL thật). Workflow `deploy-supabase.yml` tự đẩy migration + Edge Function khi có secret.
- Save phiên bản 6 (cá nướng, trưng bày, vật phẩm đột biến, đội phòng thủ, KN nhân vật) có chuyển đổi tự động.

## [0.7.0] – 2026-11-19 – Môi trường, bục câu, thoại bựa, giao diện mới
### Thêm
- **Rác dưới nước** (12% mỗi lần câu): chai nhựa, bọc nilông, dép, lon nước, lưới rách – kèm lời nhắn "♻ Mọi người hãy tái chế để bảo vệ môi trường nhé!".
- **Tái chế** rác thành 🌿 Điểm Môi Trường; đổi **Bộ Bảo Vệ Môi Trường màu xanh lá** (mũ, áo, khăn, cánh) trong Cửa Hàng → tab ♻ Môi Trường.
- **Bục câu theo khu**, càng về sau càng xịn: gỗ → tre nhiệt đới → đá pha lê → hắc thạch dung nham → băng → cẩm thạch vàng nạm ngọc.
- **Thoại bựa**: khi cá cắn (rác / cá nhỏ / cá to – Boss / troll), khi tung kỹ năng (theo từng nhân vật và theo nhóm kỹ năng), câu khoe cá có tên + cân nặng; hiện 40–60% số lần, tránh lặp.
- **Hiệu ứng kỹ năng bùng nổ**: bong bóng thoại, rung + phóng to giật, vệt tốc độ, sóng xung kích, sét đánh, nổ hạt, chữ tượng thanh, sao choáng, băng, lửa, nốt nhạc.
- **Sự kiện Tân Thủ**: nhận 500 kim cương (một lần mỗi tài khoản).
- **Giao diện**: nền đáy biển cho các màn menu, nút sảnh dùng hình vẽ của game, thẻ nhân vật / cần câu chuyển màu theo độ hiếm, thẻ UR/LR phát sáng.
- Space / Enter để "Câu tiếp".
### Sửa
- Tỉ lệ cá: Cá Chép Hóa Rồng (Sử Thi) ở Bến Câu Tân Thủ ra 1,2% (ít hơn cả Boss 2,2%) → nay ~3,7%, Boss 1,6%. Test bắt buộc thứ tự độ hiếm ở mọi khu.
- Điện thoại / mở dạng ứng dụng: khung game tràn màn hình, mất nút quay lại → nằm trong vùng an toàn và tự đo lại kích thước.
- Save phiên bản 5 (rác, điểm môi trường, sự kiện đã nhận) có chuyển đổi tự động.

## [0.6.1] – 2026-11-19
### Thêm
- Mã quà tặng tiền tệ: `kimcuong2000` nhận 2.000 kim cương (một lần mỗi tài khoản, ghi sổ giao dịch).

## [0.6.0] – 2026-11-19 – Thời trang 5 bậc, cánh & sừng, chọn nhiều để bán
### Thêm
- **Kho Cá – Chọn nhiều**: ô tích ✓ trên từng con cá, Chọn cả trang / Chọn tất cả / Chọn cá Thường / Bỏ chọn, xem tổng vàng và nguyên liệu, Bán hoặc Phân giải hàng loạt (xác nhận 2 lần nếu có cá quý / đã nâng cấp; cá khóa không chọn được).
- **5 bậc thời trang**: Thường, Hiếm, Cực Phẩm, Huyền Thoại, Thần Phẩm. Bậc càng cao càng nhiều chỉ số phụ (có trần theo bậc) và hiệu ứng: Cực Phẩm phát sáng; Huyền Thoại thêm lấp lánh bay lên; Thần Phẩm thêm hạt cầu vồng và quả cầu ánh sáng bay vòng quanh.
- **Ô trang bị Cánh** (Gà Con, Bướm Pha Lê, Thiên Thần, Ác Ma, Phượng Hoàng Thần, Long Thần) và **Sừng** (Quỷ Nhỏ, Kỳ Lân, Rồng Vàng, Hào Quang Thánh, Thần Sấm).
- Đồ Thần Phẩm cho mũ / áo / trang sức: Vương Miện Thần Thánh, Thần Giáp Cửu Long, Ngọc Bội Thần Hải.
- Cửa Hàng 7 tab, lưới 5 cột, nhãn bậc có màu; Tủ Đồ 5 hàng; hiệu ứng thời trang ở sảnh, cảnh câu, màn Nhân Vật.
### Sửa
- Kính Râm (Hiếm) giảm từ +8% xuống +5% cho đúng trần bậc Hiếm.

## [0.5.0] – 2026-11-19 – Tài khoản, sao lưu, cần siêu cấp, toàn màn hình
### Thêm
- **Tài khoản online** (Supabase Auth): tạo tài khoản / đăng nhập bằng email + mật khẩu, tự đồng bộ tiến trình, giữ đăng nhập khi tải lại, đăng xuất. Bật bằng 2 biến `SUPABASE_URL`, `SUPABASE_ANON_KEY` (xem `docs/ACCOUNTS_SETUP.md`).
- Database: `profiles`, `player_saves`, `player_save_backups` với RLS (mỗi người chỉ thấy dữ liệu của mình), máy chủ tự sao lưu lịch sử 30 bản. Kiểm thử trên PostgreSQL thật: `pnpm test:db`.
- **Sao lưu bằng mã**: tạo mã chứa toàn bộ tiến trình (nén gzip + tổng kiểm tra), dán vào máy khác để khôi phục; bản cũ được cất trước khi thay.
- Màn **Tài Khoản** (bấm avatar góc trái hoặc Cài Đặt → Tài khoản).
- **Cần Huyết Ma Long** (LR, đỏ đen): mạnh nhất game, đầu cần mắt rồng huyết ngọc, cánh dơi, vân sét đỏ, khói và tàn lửa; nhận bằng mã quà `ruby2602`.
- **Nút toàn màn hình ⛶** trên thanh trên cùng; hỗ trợ "Thêm vào Màn hình chính" (manifest, biểu tượng, mở toàn màn hình nằm ngang).
### Sửa
- Ô đổi tên / nhập mã bị lệch hoặc không hiện trên điện thoại: thay bằng lớp phủ HTML tự canh theo khung game, cho phép gõ chữ trên iOS/Android.
- Thanh trên cùng cập nhật trạng thái lưu sau khi đăng nhập.
### Kiểm thử
- 67 unit test, test database RLS, E2E: câu cá, cửa hàng, mã quà, tài khoản (máy chủ giả) + sao lưu mã, điện thoại cảm ứng.

## [0.4.0] – 2026-11-19 – Nhân vật LR, mã quà tặng, cần câu mới
### Thêm
- Bậc độ hiếm mới **LR** (trên UR) với 2 nhân vật mạnh nhất game, nhận bằng mã quà tặng:
  - **Kim Kê** – Gà Thần Bình Minh: kỹ năng "Bình Minh Rực Lửa" (35% HP + thiêu đốt 8%/giây + tăng tốc thu dây 80%), bị động +40 may mắn, chí mạng 25% x3, +30% KN, +20% vàng.
  - **Lam Ngọc Hầu** – Hầu Vương Sapphire: kỹ năng "Thiên Biến Vạn Hóa" (choáng 3 giây, sát thương x2, kéo cá lại 40, giảm 60 lực căng), bị động giảm vùng vẫy 30%, +40% sát thương Boss.
- Hệ thống mã quà tặng (Cài Đặt → 🎁 Mã quà, hoặc nút trên thẻ nhân vật): chỉ lưu mã băm, mỗi mã dùng một lần/tài khoản, màn chào mừng nhân vật mới. Save phiên bản 4.
- Cần câu vẽ lại: thân thon có gradient, quấn chỉ, khoen dẫn dây, tay cầm nút bần, guồng có tay quay, 10 kiểu trang trí đầu cần (quả cầu thiên hà, đinh ba, sao, lông phượng, lửa, pha lê, tia sét, san hô, bóng tối, nanh rồng); cần hiếm phát sáng và tỏa hạt khi câu.
- Test: 58 unit test (gồm kiểm tra mã gốc không có trong mã nguồn), E2E mã quà tặng.

## [0.3.0] – 2026-11-19 – Thú cưng cute, Cửa Hàng, Tủ Đồ
### Sửa lỗi nghiêm trọng
- Kiểm tra dữ liệu lưu giới hạn mốc thời gian ở 10¹² ms (thời gian thực ~1,79×10¹²) ⇒ mỗi lần tải lại trang, tiến trình bị coi là hỏng và bị tạo mới. Đã sửa giới hạn, thêm test hồi quy dùng thời gian thật, thêm bước tải lại trang vào E2E.
- Khi dữ liệu lưu không đọc được, game giờ cất bản sao lưu (trên máy hoặc đám mây) thay vì ghi đè.
### Thêm
- 12 nhân vật chuyển thành thú chibi cute (gấu, chó, mèo, cáo, gấu mèo, thỏ, chim cánh cụt, rồng con, cáo tuyết, hổ, ếch, gấu trúc) – giữ nguyên tên, kỹ năng, chỉ số.
- Cửa Hàng: 8 mũ, 8 bộ quần áo, 7 trang sức (chỉ số phụ nhỏ, không pay-to-win), 5 vật phẩm (đá, rương đá, vé Boss, linh hồn, vàng); phòng thử đồ xem trước trên nhân vật.
- Tủ Đồ: mặc/tháo đồ cho từng nhân vật, đồ hiện trên hình ở mọi màn; bán lại 50%.
- Kim cương thưởng: +10 mỗi lần lên cấp, +3 khi bắt loài mới lần đầu, +5 khi bắt Boss.
- Chợ Giao Dịch: trang giới thiệu, sẽ mở ở Giai đoạn 4 (cần server để chống gian lận).
- Save phiên bản 3 (tủ đồ, đồ đang mặc) với chuyển đổi tự động.
- Test: 52 unit test, E2E cửa hàng (`tests/e2e/shop.cjs`).

## [0.2.0] – 2026-11-19 – Giai đoạn 2 + nâng cấp đồ họa
### Thêm
- Nguyên liệu mới: Đá Nâng Cấp 🔷, Mảnh Linh Hồn 🔮, Vé Boss 🎫 (rơi khi câu cá theo độ hiếm).
- Nhân vật: nâng cấp (tối đa 60), đột phá ×5 (mở thêm 10 cấp, kỹ năng +10%/lần, hồi chiêu −4%/lần, chỉ số +6%), thức tỉnh (+20% chỉ số, kỹ năng +25%, hồi chiêu −15%, hào quang thường trực).
- Cần câu: nâng cấp, tiến hóa 1–5 sao (+10% chỉ số mỗi sao, mở thêm 10 cấp).
- Cá: cường hóa cấp, tiến hóa 1–5 sao bằng cách hợp cá cùng loài, phân giải lấy nguyên liệu, khóa cá để bảo vệ, chỉ số và lực chiến theo cấp/sao.
- Săn Boss: tốn 1 vé, Boss mạnh hơn 40% nhưng thưởng ×1,5; vé hồi lên 3 mỗi ngày (giờ Việt Nam), nhận thêm khi bắt cá Huyền Thoại/Thần Thoại.
- Dữ liệu lưu phiên bản 2, tự động chuyển đổi save cũ không mất tiến trình.
- Đồ họa: nhân vật cơ bắp cel-shading, mặt quyết chiến, hào quang lửa nhiều lớp; cá có viền sáng, bóng bụng, điểm bóng loáng; mây trôi, tia nắng, ánh lấp lánh mặt nước, viền tối; tàn lửa quanh nhân vật ở sảnh.
- GitHub Actions tự động kiểm thử và đăng web lên GitHub Pages.
- 15 unit test mới (tổng 39), E2E thêm kiểm tra Săn Boss và nguyên liệu rơi.

## [0.1.0] – 2026-11-19 – Giai đoạn 0 + 1
### Thêm
- Monorepo pnpm: `apps/game-client`, `packages/{shared,game-data,game-config,validation}`, tests, docs.
- Logic câu cá tất định (RNG có seed, bước 50 ms): lực căng, độ bền dây, HP cá, khoảng cách, pha vùng vẫy/cuồng nộ, giật sớm, lỡ cá, đứt dây, cá thoát, 10 loại kỹ năng chủ động, 16 loại bị động.
- Dữ liệu: 12 nhân vật, 15 cần câu, 55 loài cá (7 độ hiếm), 6 khu vực có Boss.
- Kinh tế cơ bản: KN/cấp, vàng, bán cá, mua cần/nhân vật, sổ giao dịch, chống nhận trùng.
- Client Phaser 3: sảnh chính, bản đồ, câu cá (hiệu ứng sóng, nước bắn, cá nhảy, dây căng, rung màn hình, hào quang kỹ năng, tia sáng cá hiếm), kho cá, bộ sưu tập, nhân vật, cần câu, cài đặt.
- Mỹ thuật vẽ thủ tục bằng Canvas2D; âm thanh tổng hợp WebAudio.
- Lưu tiến trình: đám mây (Artifact db theo tài khoản) hoặc trình duyệt; kiểm tra schema Zod.
- Bản web công khai qua claude.ai Artifact.
- Unit test (Vitest) + E2E (Playwright).
