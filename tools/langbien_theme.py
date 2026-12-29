#!/usr/bin/env python3
"""Đổi màu giao diện Vườn Quê (gỗ, nền kem) sang bộ giao diện chung Làng Biển (đồng thau, nền xanh than của Deep Diver).
Chỉ đổi mã màu nằm trong khai báo CSS (color/background/border/box-shadow/text-shadow/outline) ở index.html và js/*.js;
không đụng màu vẽ canvas (luôn nằm trong dấu nháy). Chạy: python3 tools/langbien_theme.py  (chạy lại lần 2 không đổi gì thêm)."""
import re, glob, colorsys, sys
NAVY0, NAVY1, NAVY2, NAVY3 = '#0e2238', '#123052', '#163454', '#1e4670'
CREAM, GOLDT, DIM = '#f4f0e0', '#f4d488', '#a8c4dc'
B0, B1, B2, B3, GOLD = '#4a2e10', '#6a4618', '#a8762a', '#d8a850', '#d8a850'
NEW = {x.lower() for x in [NAVY0,NAVY1,NAVY2,NAVY3,CREAM,GOLDT,DIM,B0,B1,B2,B3,'#1e5a3a','#ff8a7a','#7ae08a','#f4d488']}
def hsl(h):
    h=h.lstrip('#'); h=''.join(c*2 for c in h) if len(h) in (3,4) else h
    r,g,b=(int(h[i:i+2],16)/255 for i in (0,2,4)); H,L,S=colorsys.rgb_to_hls(r,g,b); return H*360,S,L
def warm(H,S,L): return (12<=H<=60) or S<.2
def bg(H,S,L):
    if warm(H,S,L):
        if S>.55 and .45<=L<=.72: return GOLD          # nút vàng giữ màu đồng thau
        if L<.3: return NAVY0
        if L<.62: return NAVY1
        if L<.82: return NAVY2
        return NAVY3
    if 70<=H<=170 and L>.68: return '#1e5a3a'
    if 170<H<=260 and L>.82: return NAVY3
    return None
def fg(H,S,L):
    if warm(H,S,L):
        if L<.32 and S>.6: return GOLDT
        if L<.5: return CREAM
        if L<.7: return DIM
        return None
    if L<.55:
        if H<15 or H>330: return '#ff8a7a'
        if 70<=H<=170: return '#7ae08a'
        return CREAM
    return None
def line(H,S,L):
    if not warm(H,S,L): return None
    if L<.2: return B0
    if L<.45: return B1
    if L<.66: return B2
    return B3
def tsh(H,S,L): return NAVY0 if warm(H,S,L) and L<.4 else None
PROPS=[(r'color',fg),(r'background(?:-color)?',bg),(r'border(?:-(?:top|bottom|left|right))?(?:-color)?',line),(r'outline',line),(r'box-shadow',line),(r'text-shadow',tsh)]
HEX=re.compile(r'#([0-9a-fA-F]{8}|[0-9a-fA-F]{6}|[0-9a-fA-F]{3,4})\b')
def fix(prop_fn, val):
    def sub(m):
        h=m.group(1); full='#'+h.lower()
        if full in NEW: return m.group(0)
        a=''
        if len(h)==8: a=h[6:]; h=h[:6]
        elif len(h)==4: a=h[3]*2; h=h[:3]
        n=prop_fn(*hsl(h))
        return (n+a) if n else m.group(0)
    return HEX.sub(sub,val)
RX=[(re.compile(r'(?<![\w$.-])('+p+r')(\s*:\s*)([^;{}\'"`<>]*)'),f) for p,f in PROPS]
def run(text):
    n=0
    for rx,f in RX:
        def rep(m):
            nonlocal n; v=fix(f,m.group(3)); n+=v!=m.group(3); return m.group(1)+m.group(2)+v
        text=rx.sub(rep,text)
    return text,n
tot=0
for fn in ['index.html']+sorted(glob.glob('js/*.js')):
    if 'vendor' in fn: continue
    s=open(fn,encoding='utf-8').read(); t,n=run(s)
    if n: open(fn,'w',encoding='utf-8').write(t); tot+=n; print(f'{fn}: {n}')
print('tổng',tot)
