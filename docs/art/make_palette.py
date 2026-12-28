#!/usr/bin/env python3
"""Bảng màu Deep Diver.

  python3 docs/art/make_palette.py            -> đọc màu trong 03_art_style_guide.md, ghi palette.json + palette.png
  python3 docs/art/make_palette.py --check a.png [b.png ...]
                                              -> báo điểm ảnh nằm ngoài bảng màu, điểm ảnh bán trong suốt, màu đen tuyền
"""
import json, re, sys, os
from PIL import Image, ImageDraw, ImageFont

HERE = os.path.dirname(os.path.abspath(__file__))
GUIDE = os.path.join(HERE, '03_art_style_guide.md')
HEX = re.compile(r'`(#[0-9a-fA-F]{6})`')


def read_groups():
    """Mỗi dòng bảng có mã màu thành một nhóm; tên nhóm là ô đầu tiên của dòng."""
    groups, sect = [], ''
    for line in open(GUIDE, encoding='utf-8'):
        if line.startswith('#'):
            sect = line.strip('# \n')
        if line.startswith('|') and HEX.search(line):
            cells = [c.strip() for c in line.strip().strip('|').split('|')]
            name = cells[0].replace('**', '')
            cols = []
            for c in HEX.findall(line):
                c = c.lower()
                if c not in cols:
                    cols.append(c)
            groups.append({'section': sect, 'name': name, 'colors': cols})
    return groups


def build():
    groups = read_groups()
    allc = sorted({c for g in groups for c in g['colors']})
    json.dump({'groups': groups, 'all': allc}, open(os.path.join(HERE, 'palette.json'), 'w', encoding='utf-8'),
              ensure_ascii=False, indent=1)
    sw, rowh, left = 26, 30, 230
    width = left + sw * max(len(g['colors']) for g in groups) + 10
    img = Image.new('RGB', (width, rowh * len(groups) + 10), '#0e2238')
    d = ImageDraw.Draw(img)
    try:
        font = ImageFont.truetype('/usr/share/fonts/truetype/dejavu/DejaVuSans.ttf', 12)
    except OSError:
        font = ImageFont.load_default()
    for i, g in enumerate(groups):
        y = 5 + i * rowh
        d.text((8, y + 7), g['name'][:34], fill='#f4f0e0', font=font)
        for j, c in enumerate(g['colors']):
            x = left + j * sw
            d.rectangle([x, y + 2, x + sw - 3, y + rowh - 4], fill=c, outline='#d8a850' if c in ('#0e2238',) else None)
    out = os.path.join(HERE, 'palette.png')
    img.save(out)
    print(f'{len(groups)} nhóm, {len(allc)} màu -> palette.json, palette.png')


def check(paths):
    pal = json.load(open(os.path.join(HERE, 'palette.json'), encoding='utf-8'))
    allowed = {tuple(int(c[i:i + 2], 16) for i in (1, 3, 5)) for c in pal['all']}
    bad_total = 0
    for p in paths:
        im = Image.open(p).convert('RGBA')
        off, semi, black = {}, 0, 0
        for r, g, b, a in im.getdata():
            if a == 0:
                continue
            if a not in (64, 128, 191, 255):
                semi += 1
            if (r, g, b) == (0, 0, 0):
                black += 1
            if (r, g, b) not in allowed:
                off[(r, g, b)] = off.get((r, g, b), 0) + 1
        n = sum(off.values())
        bad_total += n + semi + black
        print(f'{p}: {n} điểm ngoài bảng màu ({len(off)} màu), {semi} điểm bán trong suốt sai mức, {black} điểm đen tuyền')
        for c, k in sorted(off.items(), key=lambda x: -x[1])[:8]:
            print('   #%02x%02x%02x' % c, k)
    sys.exit(1 if bad_total else 0)


if __name__ == '__main__':
    if len(sys.argv) > 2 and sys.argv[1] == '--check':
        check(sys.argv[2:])
    else:
        build()
