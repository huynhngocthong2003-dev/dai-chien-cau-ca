# Tham khảo từ game và bài viết kỹ thuật

Ảnh chụp màn hình các game dưới đây có bản quyền của nhà phát triển:
- **Không lưu** trong repo.
- **Không dùng** làm tài sản.
- **Không sao chép** hình dạng nhân vật, sinh vật, bố cục.

Mình đã xem ảnh thu nhỏ chính thức trên trang Steam của từng game (28/12/2026) để phân tích. Ai cần xem lại thì mở liên kết.

| Game | Đã xem | Liên kết | Học gì | Áp dụng vào (xem `docs/art/02_phan_tich_phong_cach.md`) |
|---|---|---|---|---|
| Dave the Diver | 8 ảnh Steam | [Steam](https://store.steampowered.com/app/1868140/) | Phối cảnh trong nước: xa nhạt và ngả màu nước. Đá lạnh, san hô nóng. Vùng sâu tối, vật nhặt phát sáng làm điểm dẫn đường. Nhân vật nhỏ so với khung | Lớp nền, bảng màu theo vùng, quy tắc tương phản |
| Terraria | 4 ảnh Steam | [Steam](https://store.steampowered.com/app/105600/) | Hang tối hẳn, sáng quanh người chơi và nguồn sáng. Tường nền tối hơn khối đặc. Mỗi biome một màu chủ đạo | Lớp tối, tường nền tối 40%, màu chủ đạo theo vùng |
| Stardew Valley | 3 ảnh Steam | [Steam](https://store.steampowered.com/app/413150/) | Viền màu theo sắc vật thể, đồ vật đọc rõ ở cỡ nhỏ, khung hội thoại chất liệu gỗ | Viền màu, khung giao diện đồng thau |
| Eastward | 6 ảnh Steam | [Steam](https://store.steampowered.com/app/977880/) | Bóng có màu. Đêm ngả xanh tím với quầng đèn cam ấm. Chi tiết dày | Bóng có màu, điểm sáng ấm giữa nền lạnh |
| Octopath Traveler | 3 ảnh Steam | [Steam](https://store.steampowered.com/app/921570/) | Sprite pixel sắc nét cộng ánh sáng mềm: bloom, viền tối góc, làm mờ tiền và hậu cảnh | Tách lớp pixel và lớp ánh sáng |

## Bài viết đã đọc

| Bài | Ý chính |
|---|---|
| [Unity – Case study Dave the Diver](https://unity.com/case-study/dave-diver) | Trộn pixel 2D và 3D để có "cảm giác không gian của 3D". Họa sĩ tự chỉnh shader bằng Shader Graph. Cinemachine lo máy quay. Đàn cá đẩy nhau bằng vật lý để tạo chiều sâu |
| [Game Developer – Into the depths of Dave the Diver](https://gamedeveloper.com/design/dave-the-diver) | Đội bắt đầu bằng vật thể nền 3D vì thấy "sâu hơn và độc đáo", sau mở rộng sang sinh vật |
| [Game Developer – Eastward's creators share insights](https://www.gamedeveloper.com/art/eastward-s-creators-share-insights-on-making-pixel-art-adventures) | Vẽ trên Aseprite. Tách tài sản theo cấu trúc (mái, tường), dựng lại trong 3D, vẽ tay bump map. Sương và tia nắng lúc bình minh, hoàng hôn. Dùng độ cao để tiền cảnh không che nhân vật |
| [Wikipedia – HD-2D](https://en.wikipedia.org/wiki/HD-2D) | Sprite pixel trong môi trường 3D. Tilt-shift, độ sâu trường ảnh, bloom, sương thể tích, hạt. Ánh sáng điểm cho nhân vật đổ bóng |
| [Unreal Engine – Octopath Traveler](https://www.unrealengine.com/spotlights/octopath-traveler-s-hd-2d-art-style-and-story-make-for-a-jrpg-dream-come-true) | Đội nhỏ dựa nhiều vào công cụ có sẵn của Unreal Engine 4 |
| [Terraria wiki – Ocean](https://terraria.wiki.gg/Ocean), [Layers](https://terraria.wiki.gg/wiki/Layers) | Thế giới chia lớp theo độ sâu. Hang biển là đường hầm ngập nước có trần cát cứng |
| [Krita – Caustics brush tips](https://docs.krita.org/en/tutorials/krita-brush-tips/caustics.html) | Vẽ vân sáng đáy bằng chế độ hòa trộn Color Dodge. Trong game sẽ làm bằng lớp cộng sáng |
| [80.lv – Real-time underwater caustics](https://80.lv/articles/working-with-underwater-caustics-in-real-time) | Vân sáng nét gần mặt nước và nhòe dần khi xuống sâu |

## Không mở được

| Nguồn | Lý do |
|---|---|
| [itch.io – 4 things we did to add light and depth](https://pixel-beef.itch.io/xdasher/devlog/192949/4-things-we-did-to-add-light-and-depth-to-our-pixel-art-game) | Lỗi 403 |
| [80.lv – 2D pixel art ocean level](https://80.lv/articles/developer-shows-how-to-set-up-a-2d-pixel-art-oceal-level-for-a-game) | Chỉ là bản tin ngắn, bản phân tích gốc trên X/Twitter chưa đọc được |
