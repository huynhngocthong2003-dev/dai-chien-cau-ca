# Deep Diver – Prompt tạo hình ảnh

Các prompt viết bằng tiếng Anh, vì công cụ tạo ảnh hiểu tiếng Anh tốt nhất. Mỗi prompt gồm 3 phần:
1. **Khối phong cách chung** (dán đầu mọi prompt).
2. **Mô tả tài sản**.
3. **Khối cấm** (dán cuối, hoặc vào ô "negative prompt" nếu công cụ có).

## Quy trình bắt buộc

Ảnh do công cụ tạo ra **chỉ là bản nháp ý tưởng**, chưa phải tài sản dùng được, vì:
- Công cụ tạo ảnh không vẽ đúng lưới điểm ảnh.
- Công cụ tạo ảnh không giữ đúng bảng màu.

Mỗi tài sản phải đi qua 5 bước:
1. Tạo 4 phương án bằng prompt dưới đây, chọn 1.
2. Vẽ lại trên đúng lưới (Aseprite hoặc tương đương) ở kích thước trong `04_danh_sach_tai_san.md`.
3. Chuyển về đúng bảng màu `palette.json`.
4. Chạy `python3 docs/art/make_palette.py --check <file>` và sửa đến khi sạch.
5. Đặt cạnh các tài sản cùng vùng để so độ thống nhất.

Không đưa ảnh tạo thẳng từ công cụ vào game.

---

## Khối phong cách chung

```
Original 2D side-view game art for "Deep Diver", an underwater exploration game set in the coastal waters of central Vietnam.
HD pixel art: crisp square pixels on a strict grid, no anti-aliasing, no blur on the sprite itself, 1-pixel colored outline using the darkest shade of the object's own color (never pure black).
Light always comes from above through the water surface: top faces brightest, undersides darkest, shadows tinted blue-violet.
Hue-shifted color ramps: highlights lean warm yellow, shadows lean cool blue-purple.
Readable silhouette at small size, 2-4 large color masses, details kept to the focal object.
```

## Khối cấm

```
Do not imitate or reference any existing game, studio, character, logo or franchise. No text, no watermark, no signature, no UI unless asked.
No photorealism, no 3D render look, no painterly brush strokes, no soft gradients inside sprites, no pure black, no mixed pixel sizes, no rotated pixel grid, no lens flare on sprites.
```

---

## 1. Nhân vật

**D01–D02 Thợ lặn – bảng khung bơi**
```
Character sprite sheet of a recreational scuba diver, side view facing right, 32x20 pixel frames, 6-frame swim cycle in a single row on a flat #0e2238 background.
Slim adult diver, body horizontal, arms tucked along the body, legs doing an alternating flutter kick, long flat fins that bend on frames 2 and 5.
Dark navy wetsuit (#3a4a6a, #263450, #18203a) with bright orange accent stripes on shoulders, forearms and shins (#ffb86a, #ff8a2a, #c85a14).
Silver single cylinder on the back with an orange band, regulator hose to the mouth, oval mask with a 2-pixel glint (#e8fcff), short dark hair visible behind the mask strap.
Small bubbles rising from the regulator on frame 1.
```
Biến thể màu: thay khối màu cam bằng ngọc (`#8af0d8 #2ad0b0 #14907a`), hồng (`#ffa8d8 #e85ab0 #a82e7a`) hoặc vàng (`#fff08a #f0d040 #b0901a`).

**D01 Thợ lặn – 8 hướng (bảng tham chiếu)**
```
Turnaround reference sheet of the same diver in 8 swim directions (right, up-right, up, up-left, left, down-left, down, down-right), idle hovering pose, frames 32x20 for horizontal, 20x32 for vertical, 28x28 for diagonals, consistent proportions: head and mask 1/4, torso and tank 1/3, legs 1/4, fins 1/6.
```

**D06 Tung lưới**
```
5-frame action sprite sheet, 40x24 frames, the diver throws a round hand net forward: wind-up, release, net opens wide as a circle of green mesh (#8ed05a, #4aa04a), net snaps shut, pull back. Strong anticipation on frame 1, hold on frame 3.
```

**D12 Thợ lặn trên bến**
```
Small walking sprite, 16x32 frames, 6-frame walk cycle, the same character on a wooden dock without the wetsuit hood: sun-tanned skin (#ffdcbc, #f0b08a, #c87a5a), short sleeves, rolled shorts, rubber sandals, mask pushed up on the forehead.
```

## 2. Dụng cụ

**T01 Súng lao, 5 cấp**
```
Five upgrade tiers of a compact tranquilizer speargun, side view, 20x8 pixels each, in a row: tier 1 worn wood stock with rubber band; tier 2 polished wood; tier 3 aluminum barrel; tier 4 dark carbon with brass fittings; tier 5 sleek teal alloy with a glowing cyan dart tip (#7af4ff).
```

**T02 Lưới tay, 5 cấp**
```
Five tiers of a round diving hand net, 16x16 each: bamboo hoop with coarse mesh, then rattan, aluminum, brass-reinforced, and a wide teal alloy hoop with fine glowing mesh.
```

## 3. Sinh vật

Dùng chung cho mọi loài:

```
Creature sprite sheet, side view facing right, flat #0e2238 background, frames in one row: 4-frame swim, 4-frame flee (tail beats harder), 2-frame stunned (tilted, eyes as small spirals). Natural anatomy based on the real species, simplified to 2-3 color masses, one bright eye highlight. Fins and tail lag one frame behind the body.
```

Sau khối này, thêm dòng mô tả từng loài:

| Mã | Mô tả loài (thêm sau khối trên) |
|---|---|
| C01 | `Ocellaris clownfish, 12x8 px, bright orange body (#ff9a4a) with three white bands outlined in dark brown, rounded fins.` |
| C02 | `Threadfin butterflyfish, 14x12 px, tall disc body, white front with diagonal grey chevrons, yellow rear half (#ffd84a), black eye bar, small dark spot on the dorsal fin.` |
| C03 | `Blue-green chromis, 8x6 px, glossy aqua-green (#7af4ff, #2ad0f0), forked tail, schooling fish.` |
| C04 | `Blue-spotted ribbontail stingray, 28x16 px top-down-tilted side view, oval tan disc with electric blue spots, two blue stripes along the tail, wing-edge ripple animation; extra 2-frame pose half-buried in sand.` |
| C05 | `Red rock crab, 16x10 px, glossy red-orange shell with 1-2 pixel shine, big claws raised, 4-frame sideways walk.` |
| C06 | `Peacock mantis shrimp, 14x8 px, vivid green body, red-orange striking limbs, turquoise eyes on stalks, leopard-spotted carapace; extra frames: retreat into burrow, punch.` |
| C07 | `Bigfin reef squid, 20x8 px, translucent pale body with a faint glow (use 50% transparency only on fins), large eye, long side fins rippling; extra frames: ink cloud burst.` |
| C08 | `Day octopus, 24x20 px, mottled brown and cream skin with darker blotches, wavy arms with offset motion; extra camouflage frames tinted to rock color (#8a84aa, #625e82) and an ink squirt.` |
| C09 | `Green sea turtle, 40x24 px, domed olive-brown shell with a radiating mosaic of plates outlined in cream, large front flippers doing a slow 6-frame stroke, gentle face.` |
| C10 | `Spot-fin porcupinefish, 16x12 px normal and 24x24 px inflated, olive-tan body with dark spots, huge glossy eye; extra 4-frame inflate sequence with spines popping out.` |
| C11 | `Laced moray eel, 40x8 px, cream body with a dense black leopard-net pattern, open mouth showing teeth; frames poking out of and retreating into a rock hole.` |
| C12 | `Coral hind grouper, 28x14 px, deep red-orange body covered in small blue-white spots, rounded tail with darker margin.` |
| C13 | `Moon jellyfish, 20x24 px, translucent round bell using 25-50% transparency, four pale pink horseshoe rings at the center as solid pixels, short fringe tentacles; 6-frame pulse where the bell contracts and the jelly rises.` |
| C14 | `Great barracuda, 36x8 px, long silver torpedo body (#e4def0, #b8b0d0), dark diagonal bars on the back, protruding lower jaw, forked tail; extra 3-frame lunge.` |
| C15 | `Whitetip reef shark, 64x20 px, slender grey body (#8a84aa, #625e82, #423f5e) with lighter belly, bright white tips on the first dorsal and tail fins, calm cruising 6-frame cycle and a 4-frame bite lunge.` |

## 4. Môi trường

**E01 Bộ ô đá vôi rạn**
```
Seamless 16x16 pixel tileset sheet, 47-tile blob autotile layout, natural porous reef limestone in lavender-grey ramp (#e4def0, #b8b0d0, #8a84aa, #625e82, #423f5e, #29273e), 2-pixel sunlit top edge with tiny green algae tufts, darker underside, small pits and shell fragments, 4 variants of the center tile.
```

**E02 Bộ ô cát**
```
Same layout, fine sand (#fff4d0, #f4dca0, #dcb878, #b48e56), gentle ripple marks on top surfaces, scattered tiny shell bits, slightly darker wet sand under overhangs.
```

**E06 San hô cứng**
```
Coral prop sheet on flat background: branching staghorn coral, flat table coral, round brain coral, mushroom coral; each in 3 sizes (16, 24, 32 px tall) and 3 color sets (pink #ff7aa4 ramp, orange #ff9a4a ramp, lavender #b08af0 ramp). Lit from above, clusters designed to be stacked tightly together on a ledge.
```

**E07–E08 San hô mềm, quạt biển, hải quỳ**
```
Animated prop sheet: soft tree coral in magenta, purple sea fan with lace pattern, magnificent sea anemone with long swaying tentacles (6-frame sway) hosting a small clownfish slot. 16-40 px tall.
```

**E14–E15 Nền xa và giữa**
```
Horizontally tileable parallax strip, 512x180 px, distant coral reef silhouettes and rocky pinnacles underwater, only 3 colors blended toward water blue #34a8dc so they feel far away, soft shapes, no small details. Second strip: mid-distance reef with coral cluster silhouettes and a far school of small fish, 40% blended toward water color.
```

**E17 Mặt nước nhìn từ dưới**
```
Tileable 256x16 strip, the water surface seen from below, bright wavy line (#d8f3ff) with a soft lighter band beneath, 4-frame wave loop.
```

## 5. Căn cứ ven biển

**B01–B04**
```
Side-view coastal dive base on a sunny central Vietnam beach: small wooden house with corrugated red roof and a hand-painted sign board (blank, no text), wooden pier on stilts reaching into turquoise water, a white-and-blue motor dive boat with tanks racked on deck, a round woven bamboo basket boat (thuyen thung) pulled onto the sand, coconut palms, fishing nets drying on poles, paper lanterns. Warm afternoon light, 16 px grid.
```

## 6. Kho báu

```
Treasure icon sheet, 16x16 px each (and a 12x12 world version), lit from above with one 1-2 pixel sparkle: white pearl, black pearl with violet-teal sheen, old gold coin with a square hole, silver ring engraved with waves, brass compass, small blue-and-white glazed ceramic jar with floral pattern, rusty music box, torn old sea chart fragment, jade turtle figurine with soft green glow, crown made of red coral and gold.
```

**K11 Rương**
```
Wooden treasure chest, 16x14 px, iron bands with green patina, barnacles on the corners; states: closed, 6-frame opening with golden light spilling out, open empty. Plus a ship-wreck variant with darker wood and a broken lock.
```

## 7. Ánh sáng và hiệu ứng

Các tài sản ánh sáng là **lớp mềm**: được phép chuyển màu mượt và trong suốt.

```
Soft light overlay textures for a pixel game, on transparent background: three vertical sun shafts fading downward, warm pale yellow (#fff6a0) at 10% to 0%; a tileable 64x64 underwater caustics net pattern in 8 animation frames; a cone-shaped dive torch light mask; round bioluminescent glow halos in cyan (#7af4ff) and magenta (#f070e0).
```

**Hiệu ứng điểm ảnh** (phần này vẫn là lớp sắc nét):
```
Pixel effect sprite sheet: bubbles in 3 sizes with 2-frame pop, ink cloud expanding over 6 frames in deep indigo, catch sparkle burst 5 frames in gold, stunned stars orbit 4 frames, small water current streak lines.
```

## 8. Giao diện

```
Mobile game UI kit for a diving game, landscape: 9-slice panel frame made of polished brass with rivets at the corners (#f4d488, #d8a850, #a8762a, #6a4618) over dark navy glass (#0e2238, #163454); round touch buttons with brass rims and pictograms (net, speargun, scanner, bag, arrow-up to surface, house); horizontal oxygen gauge shaped like a scuba cylinder with tick marks at 50/25/10%; depth meter styled like a pressure gauge; inventory slot 32x32; equipment card with level dots. Pixel-art style, no text.
```

---

## Prompt kiểm tra phong cách tổng thể (một khung cảnh)

Dùng để thử tất cả tài sản có hợp nhau không trước khi vẽ lại hàng loạt:

```
Key art mock gameplay screen, 16:9 landscape, side view at 12 m depth on a shallow coral reef: sunlit lavender limestone ledges covered in dense pink, orange and purple coral clusters, a green sea turtle gliding mid-water, a small school of blue-green chromis, a clownfish in an anemone, a diver in a navy wetsuit with orange stripes swimming right with a hand net, sun shafts from the surface, caustic light on the sand, distant reef silhouettes fading into bright blue haze, a half-buried wooden chest with a gold glint. No UI, no text.
```
