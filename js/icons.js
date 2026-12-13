'use strict';
// ================= BỘ ICON TỰ VẼ =================
// Thay mọi ký tự biểu tượng / emoji mặc định của máy (★ ⚔ 🔒 ☠ …) bằng icon SVG cùng một nét vẽ.
// Không phải sửa từng chỗ: một bộ quan sát DOM tự đổi ký tự thành <i class="gi"><svg>…</svg></i>
// ngay khi giao diện vẽ ra. Chữ trên canvas dùng icTextC() để vẽ icon bằng Path2D.
// Mỗi icon: [đường SVG, kiểu] với kiểu f = tô đặc, s = nét (mặc định), hoặc chuỗi SVG đầy đủ.
const IC_D={
 star:['M12 2.6l2.9 5.9 6.5.9-4.7 4.6 1.1 6.5L12 17.4l-5.8 3.1 1.1-6.5-4.7-4.6 6.5-.9z','f'],
 staro:['M12 2.6l2.9 5.9 6.5.9-4.7 4.6 1.1 6.5L12 17.4l-5.8 3.1 1.1-6.5-4.7-4.6 6.5-.9z'],
 spark:['M12 1.5c.9 5.6 2.6 8.6 10.5 10.5-7.9 1.9-9.6 4.9-10.5 10.5-.9-5.6-2.6-8.6-10.5-10.5C9.4 10.1 11.1 7.1 12 1.5z','f'],
 sparko:['M12 2.5c.8 5 2.4 7.8 9.5 9.5-7.1 1.7-8.7 4.5-9.5 9.5-.8-5-2.4-7.8-9.5-9.5C9.6 10.3 11.2 7.5 12 2.5z'],
 burst:['M12 1l2.2 5.6L19.8 4l-2.4 5.6L23 12l-5.6 2.2 2.4 5.6-5.6-2.4L12 23l-2.2-5.6-5.6 2.4 2.4-5.6L1 12l5.6-2.4L4.2 4l5.6 2.4z','f'],
 cstar:'<circle cx="12" cy="12" r="9.5"/><path fill="currentColor" stroke="none" d="M12 6l1.8 3.7 4 .6-2.9 2.8.7 4L12 15.2l-3.6 1.9.7-4-2.9-2.8 4-.6z"/>',
 check:['M4 12.5l5 5L20 6.5'],
 x:['M6 6l12 12M18 6L6 18'],
 chr:['M9 5l7 7-7 7'],chl:['M15 5l-7 7 7 7'],
 tdn:['M4 7h16l-8 11z','f'],tup:['M4 17h16L12 6z','f'],trt:['M8 5v14l10-7z','f'],
 swords:['M4 4l10.5 10.5M20 4L9.5 14.5M12.5 17.5l5-5M6.5 12.5l5 5M16 16l4 4M8 16l-4 4'],
 half:'<circle cx="12" cy="12" r="8.5"/><path fill="currentColor" stroke="none" d="M12 3.5a8.5 8.5 0 0 0 0 17z"/>',
 halfb:'<circle cx="12" cy="12" r="8.5"/><path fill="currentColor" stroke="none" d="M3.5 12a8.5 8.5 0 0 0 17 0z"/>',
 cross:['M9.5 3h5v6.5H21v5h-6.5V21h-5v-6.5H3v-5h6.5z','f'],
 shieldx:['M12 2.5l8 3v6c0 5-3.5 8.5-8 10-4.5-1.5-8-5-8-10v-6zM12 7v10M8 11h8'],
 shieldh:'<path d="M12 2.5l8 3v6c0 5-3.5 8.5-8 10-4.5-1.5-8-5-8-10v-6z"/><path fill="currentColor" stroke="none" d="M12 2.5v19c-4.5-1.5-8-5-8-10v-6z"/>',
 lock:'<rect x="5" y="10.5" width="14" height="10.5" rx="2"/><path d="M8 10.5V7.5a4 4 0 0 1 8 0v3M12 14.5v3"/>',
 dot:'<circle cx="12" cy="12" r="5" fill="currentColor" stroke="none"/>',
 dia:['M12 3.5l8.5 8.5-8.5 8.5L3.5 12z','f'],diao:['M12 3.5l8.5 8.5-8.5 8.5L3.5 12z'],
 diai:'<path d="M12 2.5l9.5 9.5-9.5 9.5L2.5 12z"/><path fill="currentColor" stroke="none" d="M12 8l4 4-4 4-4-4z"/>',
 dia4:['M12 2l3.5 3.5L12 9 8.5 5.5zM12 15l3.5 3.5L12 22l-3.5-3.5zM5.5 8.5L9 12l-3.5 3.5L2 12zM18.5 8.5L22 12l-3.5 3.5L15 12z','f'],
 tools:'<path d="M4.5 20.5l9-9M19.5 20.5l-9-9"/><path fill="currentColor" stroke="none" d="M11.5 6.2l3-3 5.8 5.8-3 3z"/><path d="M3.5 9.5C5.5 5.5 9 3.5 13 3.8"/>',
 skull:'<path d="M12 3a7.5 7.5 0 0 0-7.5 7.5c0 2.6 1.2 4.2 2.7 5.2V19h9.6v-3.3c1.5-1 2.7-2.6 2.7-5.2A7.5 7.5 0 0 0 12 3z"/><circle cx="9.2" cy="11" r="1.8" fill="currentColor" stroke="none"/><circle cx="14.8" cy="11" r="1.8" fill="currentColor" stroke="none"/><path d="M10.5 19v2M13.5 19v2"/>',
 moon:['M15.5 2.8a9 9 0 1 0 5.7 13.4A7.3 7.3 0 0 1 15.5 2.8z','f'],
 moonr:['M8.5 2.8a9 9 0 1 1-5.7 13.4A7.3 7.3 0 0 0 8.5 2.8z','f'],
 user:'<circle cx="12" cy="8" r="4"/><path d="M4 21c0-4.4 3.6-7 8-7s8 2.6 8 7"/>',
 users:'<circle cx="9" cy="8" r="3.5"/><path d="M2.5 20c0-3.8 2.9-6 6.5-6s6.5 2.2 6.5 6"/><path d="M15 4.8a3.5 3.5 0 0 1 0 6.4M17.5 14.4c2.4.6 4 2.6 4 5.6"/>',
 bolt:['M13.5 2L4 14h7l-1.5 8L20 10h-7z','f'],
 comet:'<circle cx="16" cy="8" r="4" fill="currentColor" stroke="none"/><path d="M12.5 11.5L3 21M10.5 7.5L4 14M16.5 13.5L10 20"/>',
 cloud:['M7 19h10.5a4.5 4.5 0 0 0 .6-9 6.5 6.5 0 0 0-12.6 1.6A3.8 3.8 0 0 0 7 19z'],
 gear:'<circle cx="12" cy="12" r="3"/><path d="M12 2.5v3M12 18.5v3M2.5 12h3M18.5 12h3M5.3 5.3l2.1 2.1M16.6 16.6l2.1 2.1M5.3 18.7l2.1-2.1M16.6 7.4l2.1-2.1"/><circle cx="12" cy="12" r="6.5"/>',
 flag:'<path d="M5 21.5V3"/><path fill="currentColor" stroke="none" d="M5 3.5h13l-3.2 4.3L18 12H5z"/>',
 scales:['M12 3v18M7 21h10M4.5 7h15M4.5 7l-3 6.5a3 3 0 0 0 6 0zM19.5 7l-3 6.5a3 3 0 0 0 6 0zM12 3l-1.5 2h3z'],
 home:['M3 11.5L12 3.5l9 8M5.5 10v10.5h13V10M10 20.5v-6h4v6'],
 flask:['M9 3h6M10 3v6.2L4.8 18a2 2 0 0 0 1.7 3h11a2 2 0 0 0 1.7-3L14 9.2V3M7.2 15h9.6'],
 rook:['M5 21h14M7 21v-3.5L8.5 10H6.5V4h3v2.5h2V4h1v2.5h2V4h3v6h-2l1.5 7.5V21'],
 castle:['M2.5 21h19M4 21V9h4v12M16 21V9h4v12M8 21v-8h8v8M4 9V6h1.3v1.5h1.4V6H8v3M16 9V6h1.3v1.5h1.4V6H20v3M11 21v-3a1 1 0 0 1 2 0v3'],
 trophy:['M8 3.5h8v5.5a4 4 0 0 1-8 0zM8 5.5H4.5a3.5 3.5 0 0 0 3.8 4.5M16 5.5h3.5a3.5 3.5 0 0 1-3.8 4.5M12 13v4M8 21h8M9.5 17h5v4h-5z'],
 medal:'<path d="M8 2.5l4 7 4-7M6 2.5h4M14 2.5h4"/><circle cx="12" cy="15" r="6" fill="currentColor" fill-opacity=".35"/><path d="M12 12.2l.9 1.9 2 .3-1.4 1.4.3 2-1.8-.9-1.8.9.3-2-1.4-1.4 2-.3z" fill="currentColor" stroke="none"/>',
 sun:'<circle cx="12" cy="12" r="4.5" fill="currentColor" stroke="none"/><path d="M12 1.5v3M12 19.5v3M1.5 12h3M19.5 12h3M4.6 4.6l2.1 2.1M17.3 17.3l2.1 2.1M4.6 19.4l2.1-2.1M17.3 6.7l2.1-2.1"/>',
 heat:['M8 18c-2-3 2-5 0-8.5M12 18c-2-3 2-5 0-8.5M16 18c-2-3 2-5 0-8.5M3.5 21h17'],
 inf:['M7 8.5a3.5 3.5 0 1 0 0 7c3.5 0 6.5-7 10-7a3.5 3.5 0 1 1 0 7c-3.5 0-6.5-7-10-7z'],
 swap:['M4 8h15M15 4l4 4-4 4M20 16H5M9 12l-4 4 4 4'],
 malt:['M12 12L8 3h8zM12 12l9-4v8zM12 12l4 9H8zM12 12L3 16V8z','f'],
 leaf:['M5 19.5C5 10.5 10 5 20.5 3.5 19.5 14 14 19 5 19.5zM5 19.5l9-9M3 21.5l2-2'],
 fish:['M3.5 21L19 3.5M19 3.5V15a2.5 2.5 0 0 1-5 0'],
 suitd:['M12 2.5l7 9.5-7 9.5L5 12z','f'],
 suitc:'<circle cx="12" cy="7.5" r="4" fill="currentColor" stroke="none"/><circle cx="7" cy="13.5" r="4" fill="currentColor" stroke="none"/><circle cx="17" cy="13.5" r="4" fill="currentColor" stroke="none"/><path d="M12 11v10M9 21h6"/>',
 heart:['M12 20.5S3 14.8 3 8.8A4.8 4.8 0 0 1 12 6.3a4.8 4.8 0 0 1 9 2.5c0 6-9 11.7-9 11.7z','f'],
 hearto:['M12 20.5S3 14.8 3 8.8A4.8 4.8 0 0 1 12 6.3a4.8 4.8 0 0 1 9 2.5c0 6-9 11.7-9 11.7z'],
 mount:['M1.5 20.5L9 7.5l4 6.5 3-4 6.5 10.5zM7 11l2 1.5 2-1'],
 crown:['M3.5 19.5h17M4.5 17L3 7l5.5 4.5L12 4l3.5 7.5L21 7l-1.5 10z','f'],
 horse:['M6.5 21h11M8 18.5h9.5c.3-5.6-1.4-10.4-5.3-13.2L11.5 3l-1.3 2.4C6.8 7.3 4.6 10.3 4.8 13.6l2 1.1 3.4-2 .9 2.1C8.9 16 8 17.2 8 18.5z','f'],
 flower:'<circle cx="12" cy="6.5" r="3.3"/><circle cx="17.2" cy="10.3" r="3.3"/><circle cx="15.2" cy="16.5" r="3.3"/><circle cx="8.8" cy="16.5" r="3.3"/><circle cx="6.8" cy="10.3" r="3.3"/><circle cx="12" cy="12" r="2.2" fill="currentColor" stroke="none"/>',
 save:['M5 3h11.5L21 7.5V20a1 1 0 0 1-1 1H5a1 1 0 0 1-1-1V4a1 1 0 0 1 1-1zM8 3v5h7.5V3M7.5 21v-7h9v7'],
 rot:['M20 12a8 8 0 1 1-2.4-5.7M20 3.5v5h-5'],rotl:['M4 12a8 8 0 1 0 2.4-5.7M4 3.5v5h5'],
 target:'<circle cx="12" cy="12" r="9"/><circle cx="12" cy="12" r="5"/><circle cx="12" cy="12" r="1.7" fill="currentColor" stroke="none"/>',
 ring:'<circle cx="12" cy="15" r="6"/><path fill="currentColor" stroke="none" d="M12 2.5l3 3-3 3.5-3-3.5z"/>',
 scroll:['M6.5 4H17a2 2 0 0 1 2 2v11M6.5 4A2.5 2.5 0 0 0 4 6.5V8h4.5M6.5 4A2 2 0 0 1 8.5 6v12a2.5 2.5 0 0 0 2.5 2.5h8.5A2.5 2.5 0 0 0 22 18v-1H11M11.5 9h4.5M11.5 12.5h4.5'],
 lcross:['M12 2.5v19M6.5 8h11'],
 point:['M10 11.5V4.2a1.6 1.6 0 0 1 3.2 0v6l4 .9c1.6.4 2.5 1.8 2.1 3.4L18.4 19a2.6 2.6 0 0 1-2.5 2H11a3 3 0 0 1-2.5-1.4L5.7 15c-.7-1.1.5-2.5 1.7-1.9z'],
 pin:'<path d="M12 21.5s7-6.6 7-12.3a7 7 0 0 0-14 0c0 5.7 7 12.3 7 12.3z"/><circle cx="12" cy="9.2" r="2.6"/>',
 pot:['M3 11h18M5 11v3.5a5.5 5.5 0 0 0 5.5 5.5h3a5.5 5.5 0 0 0 5.5-5.5V11M9 7.5c0-2 2-2 2-4.5M14 7.5c0-2 2-2 2-4.5'],
 camel:['M3 21v-6.5c0-2 1.2-3.3 3-3.3.8-3 3-4 4.2-1.5 1-3.2 4-3.2 5 0 .8 2 1.8 3 3.8 3V7l2.5-1.2V9l-2 2.5V21M7 21v-5.5M15.5 21v-6'],
 tent:['M2.5 20.5L12 4l9.5 16.5zM12 4v-2M12 2h3.5l-1 1.2 1 1.3H12M9 20.5l3-6 3 6'],
 wrench:['M14.7 6.3a1 1 0 0 0 0 1.4l1.6 1.6a1 1 0 0 0 1.4 0l3.8-3.8a6 6 0 0 1-7.9 7.9l-6.9 6.9a2.1 2.1 0 0 1-3-3l6.9-6.9a6 6 0 0 1 7.9-7.9z'],
 card:'<rect x="5" y="2.5" width="14" height="19" rx="2.2"/><path fill="currentColor" stroke="none" d="M12 7.5l1.4 3 3.1.5-2.3 2.2.6 3.1-2.8-1.5-2.8 1.5.6-3.1-2.3-2.2 3.1-.5z"/>',
 hand:['M7 12.5V6.5a1.5 1.5 0 0 1 3 0V11M10 11V4.5a1.5 1.5 0 0 1 3 0V11M13 11V5.5a1.5 1.5 0 0 1 3 0V12M16 9.5a1.5 1.5 0 0 1 3 0V15a6.5 6.5 0 0 1-6.5 6.5c-2.5 0-4-1-5.5-3L3.8 14c-.7-1.1.7-2.5 1.8-1.6L7 13.5'],
 trident:['M12 21.5V5M5.5 4v4.5a6.5 6.5 0 0 0 13 0V4M12 2v3M4 5.5l1.5-2 1.5 2M17 5.5l1.5-2 1.5 2M9 21.5h6'],
 wave:['M2 12c2.5-4.5 5-4.5 7.5 0s5 4.5 7.5 0 3.5-2.5 5 0'],
 waves:['M2 7c2.5-3.5 5-3.5 7.5 0s5 3.5 7.5 0 3.5-2 5 0M2 12c2.5-3.5 5-3.5 7.5 0s5 3.5 7.5 0 3.5-2 5 0M2 17c2.5-3.5 5-3.5 7.5 0s5 3.5 7.5 0 3.5-2 5 0'],
 yy:'<circle cx="12" cy="12" r="9.5"/><path fill="currentColor" stroke="none" d="M12 2.5a9.5 9.5 0 0 1 0 19 4.75 4.75 0 0 1 0-9.5 4.75 4.75 0 0 0 0-9.5z"/><circle cx="12" cy="7.2" r="1.4" fill="currentColor" stroke="none"/><circle cx="12" cy="16.8" r="1.4"/>',
 bag:['M6 8h12a2 2 0 0 1 2 2v9a2 2 0 0 1-2 2H6a2 2 0 0 1-2-2v-9a2 2 0 0 1 2-2zM9 8V5.5a3 3 0 0 1 6 0V8M8 13h8M12 13v2.5'],
 menu:['M4 6h16M4 12h16M4 18h16'],
 sqi:'<rect x="3.5" y="3.5" width="17" height="17" rx="2"/><rect x="8" y="8" width="8" height="8" rx="1" fill="currentColor" stroke="none"/>',
 sql:['M3.5 3.5h17v17h-17zM3.5 9h17M3.5 14.5h17'],
 rune:['M12 2l7 10-7 10-7-10zM12 7v10M9 12h6'],
 gate:['M2.5 4.5l2 1.5h15l2-1.5M5 9.5h14M7 6v15.5M17 6v15.5M12 6v3.5'],
 warn:['M12 3l10 18H2zM12 10v5M12 18v.3'],
 clock:'<circle cx="12" cy="12" r="9"/><path d="M12 7v5H8"/>',
 pants:['M6.5 3h11l1.3 18h-4.5L12 10.5 9.7 21H5.2z'],
 beads:'<circle cx="12" cy="10" r="6.5" stroke-width="3.2" stroke-dasharray=".1 3.3"/><path d="M12 16.5v3M10 21.5l2-2 2 2"/>',
 orb:'<circle cx="12" cy="10" r="7"/><path d="M8.5 8a4 4 0 0 1 3-2.5M7 20.5h10l-1.5-3.2h-7z"/>',
 notes:'<path d="M9 18V5.5l11-2.2v13"/><circle cx="6" cy="18" r="3" fill="currentColor" stroke="none"/><circle cx="17" cy="16.3" r="3" fill="currentColor" stroke="none"/>',
 hglass:['M6 2.5h12M6 21.5h12M7.5 2.5c0 5 9 6.5 9 9.5s-9 4.5-9 9.5M16.5 2.5c0 5-9 6.5-9 9.5s9 4.5 9 9.5'],
 money:['M9 3h6l-2 3.5h-2zM8.5 7.5h7C19 11 21 14 21 17a4 4 0 0 1-4 4H7a4 4 0 0 1-4-4c0-3 2-6 5.5-9.5zM12 11v7M14 12.5h-3a1.2 1.2 0 0 0 0 2.5h2a1.2 1.2 0 0 1 0 2.5h-3'],
 buoy:'<circle cx="12" cy="12" r="9"/><circle cx="12" cy="12" r="4"/><path d="M5.6 5.6l3.6 3.6M14.8 14.8l3.6 3.6M18.4 5.6l-3.6 3.6M9.2 14.8l-3.6 3.6"/>',
 thumb:['M7 10.5v10.5H3.5V10.5zM7 10.5l4-7.5c1.5 0 2.6 1.1 2.3 2.6l-.8 3.9h6.3a2 2 0 0 1 2 2.3l-1.3 7.5a2 2 0 0 1-2 1.7H7'],
 hazard:'<circle cx="12" cy="12" r="2.4" fill="currentColor" stroke="none"/><circle cx="12" cy="5.5" r="3.5"/><circle cx="6.4" cy="15.3" r="3.5"/><circle cx="17.6" cy="15.3" r="3.5"/>',
 arrow:['M4 20L20 4M20 4h-7.5M20 4v7.5M4 20l.8-4M4 20l4-.8M7.5 16.5l-.8-3.3M7.5 16.5l3.3.8'],
 zig:['M14 2L7 12.5h6.5L9 22'],
 hex:['M12 2.5l8.3 4.8v9.4L12 21.5l-8.3-4.8V7.3z'],hexf:['M12 2.5l8.3 4.8v9.4L12 21.5l-8.3-4.8V7.3z','f'],
 tri:['M12 3l9.5 17h-19zM12 11l3.5 6h-7z'],
 shogi:['M12 2.5l6.5 3.5 2 15.5h-17l2-15.5z','f'],
 pic:'<rect x="3" y="4.5" width="18" height="15" rx="2"/><circle cx="8.5" cy="9.5" r="1.8"/><path d="M3 17l5.5-5 4 3.5 3-2.5L21 17.5"/>',
 pad:'<path d="M6.5 8.5h11a4.5 4.5 0 0 1 4.4 5.4l-.8 3.6a2.5 2.5 0 0 1-4.3 1.1L15 16.5H9l-1.8 2.1a2.5 2.5 0 0 1-4.3-1.1l-.8-3.6a4.5 4.5 0 0 1 4.4-5.4zM8 11.5v3.5M6.3 13.2h3.4"/><circle cx="15.5" cy="12" r="1" fill="currentColor" stroke="none"/><circle cx="17.8" cy="14" r="1" fill="currentColor" stroke="none"/>',
 phone:'<rect x="6.5" y="2" width="11" height="20" rx="2.2"/><path d="M11 18.5h2"/>',
 chat:['M4 4.5h16v11.5H9.5L4 20.5z'],
 up:['M12 20V4M5.5 10.5L12 4l6.5 6.5'],dn:['M12 4v16M5.5 13.5L12 20l6.5-6.5'],rt:['M4 12h16M13.5 5.5L20 12l-6.5 6.5'],
 lr:['M3 12h18M7 8l-4 4 4 4M17 8l4 4-4 4'],
 snow:['M12 2v20M3.3 7l17.4 10M3.3 17L20.7 7M9.5 3.5L12 6l2.5-2.5M9.5 20.5L12 18l2.5 2.5M4 10.3l3.4-1-.9-3.4M20 13.7l-3.4 1 .9 3.4M4 13.7l3.4 1-.9 3.4M20 10.3l-3.4-1 .9-3.4'],
 pick:['M4.5 8C8.5 3.5 15 3 20 7M12.3 5.2L5 21'],
 mail:'<rect x="3" y="5" width="18" height="14" rx="2"/><path d="M3.5 6l8.5 7 8.5-7"/>',
 cadu:['M12 3v18.5M12 6.5C9 4.5 5.5 4.5 3 6.5c3 .2 5.5 1.2 9 2.3 3.5-1.1 6-2.1 9-2.3-2.5-2-6-2-9 0M9 11c0 2 6 2 6 4s-6 2-6 4M15 11c0 2-6 2-6 4s6 2 6 4'],
 pen:['M4 20l1.2-5L16 4.2l3.8 3.8L9 18.8zM14 6.2l3.8 3.8'],
};
// Ký tự → [icon, màu riêng (nếu có)]
const IC_MAP={
 '★':'star','☆':'staro','✦':'spark','✧':'sparko','✶':'spark','✤':'spark','✻':'spark','✷':'burst','✹':'burst','✺':'burst','✪':'cstar',
 '✓':'check','✔':'check','✕':'x','✗':'x','›':'chr','‹':'chl','▼':'tdn','▲':'tup','▸':'trt',
 '⚔':'swords','◐':'half','◒':'halfb','✚':'cross','⛨':'shieldx','⛊':'shieldh','🔒':'lock','●':'dot',
 '◆':'dia','◇':'diao','◈':'diai','❖':'dia4','⚒':'tools','☠':'skull','☾':'moon','☽':'moonr',
 '👥':'users','👤':'user','⚡':'bolt','☄':'comet','☁':'cloud','⚙':'gear','⚑':'flag','⚖':'scales','⌂':'home','⚗':'flask',
 '♜':'rook','⛫':'castle','🏆':['trophy','#ffd166'],'🥇':['medal','#ffd166'],'🥈':['medal','#cfd8e3'],'🥉':['medal','#e09a5c'],
 '☀':'sun','♨':'heat','∞':'inf','⇄':'swap','✠':'malt','🌿':['leaf','#7dff9a'],'🎣':'fish','♦':'suitd','♣':'suitc',
 '♥':'heart','♡':'hearto','⛰':'mount','♛':'crown','♞':'horse','❀':'flower','✿':'flower','❦':'flower',
 '💾':'save','⟳':'rot','↺':'rotl','◎':'target','🎯':['target','#ff7a7a'],'💍':['ring','#ffd166'],'📜':['scroll','#e8c88a'],
 '✝':'lcross','👆':'point','📍':['pin','#ff6a6a'],'🍲':['pot','#ffb36b'],'🐪':['camel','#e0b070'],'🎪':['tent','#ff8ab0'],'⛺':'tent',
 '🔧':['wrench','#9fd0ff'],'🃏':['card','#c9a0ff'],'👋':'hand','✋':'hand','♆':'trident','〰':'wave','≋':'waves','☯':'yy',
 '🎒':'bag','☰':'menu','▣':'sqi','▤':'sql','▓':'rune','⛩':'gate','⚠':['warn','#ffcf5a'],'🕘':'clock','👖':'pants','📿':'beads',
 '🔮':['orb','#c9a0ff'],'♫':'notes','⏳':'hglass','💰':['money','#ffd166'],'🆘':['buoy','#ff6a6a'],'🙏':['heart','#ff8ab0'],'👍':'thumb',
 '☣':'hazard','➶':'arrow','➹':'arrow','↯':'zig','⬡':'hex','⬢':'hexf','⟁':'tri','☗':'shogi','🖼':'pic','🎮':'pad','📱':'phone','💬':'chat',
 '⬆':'up','⬇':'dn','➜':'rt','↔':'lr','❄':'snow','❅':'snow','⛏':'pick','✉':'mail','⚚':'cadu','✎':'pen',
};
function icSvg(k,col){const d=IC_D[k];if(!d)return'';const inner=typeof d==='string'?d:d[1]==='f'?`<path d="${d[0]}" fill="currentColor" stroke="none"/>`:`<path d="${d[0]}"/>`;
 return`<i class="gi"${col?` style="color:${col}"`:''} aria-hidden="true"><svg viewBox="0 0 24 24">${inner}</svg></i>`}
function icG(ch){const m=IC_MAP[ch];if(!m)return'';return Array.isArray(m)?icSvg(m[0],m[1]):icSvg(m)}
const IC_KEYS=Object.keys(IC_MAP).sort((a,b)=>b.length-a.length);
const IC_RE=new RegExp('('+IC_KEYS.map(k=>k.replace(/[.*+?^${}()|[\]\\]/g,'\\$&')).join('|')+')\\uFE0F?','gu');
const IC_TEST=new RegExp(IC_RE.source,'u');
// ----- đổi ký tự trong DOM -----
const IC_SKIP={SCRIPT:1,STYLE:1,TEXTAREA:1,INPUT:1,OPTION:1,SELECT:1,TITLE:1,NOSCRIPT:1,CANVAS:1};
function icText(t){const p=t.parentNode;if(!p||p.nodeType!==1||IC_SKIP[p.nodeName]||p.namespaceURI!=='http://www.w3.org/1999/xhtml'||p.isContentEditable)return;
 const s=t.nodeValue;if(!s||!IC_TEST.test(s))return;
 const f=document.createDocumentFragment();let last=0;IC_RE.lastIndex=0;let m;
 while((m=IC_RE.exec(s))){if(m.index>last)f.appendChild(document.createTextNode(s.slice(last,m.index)));
  const tp=document.createElement('template');tp.innerHTML=icG(m[1]);f.appendChild(tp.content);last=m.index+m[0].length}
 if(last<s.length)f.appendChild(document.createTextNode(s.slice(last)));p.replaceChild(f,t)}
function icScan(root){if(!root)return;if(root.nodeType===3){icText(root);return}if(root.nodeType!==1||IC_SKIP[root.nodeName])return;
 const w=document.createTreeWalker(root,NodeFilter.SHOW_TEXT),L=[];let n;while((n=w.nextNode()))if(IC_TEST.test(n.nodeValue))L.push(n);L.forEach(icText)}
const icObs=new MutationObserver(ms=>{for(const m of ms){if(m.type==='characterData')icText(m.target);else for(const n of m.addedNodes)icScan(n)}});
function icStart(){icScan(document.body);icObs.observe(document.body,{childList:true,subtree:true,characterData:true})}
if(document.body)icStart();else document.addEventListener('DOMContentLoaded',icStart);
// ----- chữ có icon trên canvas -----
const IC_P2={};
function icPath(k){if(IC_P2[k]!==undefined)return IC_P2[k];const d=IC_D[k];let r=null;
 if(Array.isArray(d))r={p:new Path2D(d[0]),f:d[1]==='f'};else if(typeof d==='string'){const m=d.match(/ d="([^"]+)"/g);if(m)r={p:new Path2D(m.map(x=>x.slice(4,-1)).join(' ')),f:/fill="currentColor"/.test(d)&&!/<path d=/.test(d)}}
 return IC_P2[k]=r}
function icTextC(c,str,x,y,sk){const T=sk?'strokeText':'fillText';if(!IC_TEST.test(str)){c[T](str,x,y);return}
 const parts=[];let last=0,m;IC_RE.lastIndex=0;while((m=IC_RE.exec(str))){if(m.index>last)parts.push(str.slice(last,m.index));parts.push({k:IC_MAP[m[1]]});last=m.index+m[0].length}if(last<str.length)parts.push(str.slice(last));
 const fs=parseFloat((c.font.match(/(\d+(?:\.\d+)?)px/)||[0,12])[1]),sz=fs*1.05;
 const W=parts.reduce((a,p)=>a+(typeof p==='string'?c.measureText(p).width:sz),0);
 const al=c.textAlign;let x0=al==='center'?x-W/2:al==='right'||al==='end'?x-W:x;
 const bl=c.textBaseline;const cy=bl==='middle'?y:bl==='top'||bl==='hanging'?y+fs/2:bl==='bottom'?y-fs/2:y-fs*.35;
 c.save();c.textAlign='left';
 for(const p of parts){if(typeof p==='string'){c[T](p,x0,y);x0+=c.measureText(p).width;continue}
  const k=Array.isArray(p.k)?p.k[0]:p.k,P=icPath(k);if(P){c.save();c.translate(x0,cy-sz/2);c.scale(sz/24,sz/24);if(sk){c.lineWidth=c.lineWidth*24/sz;c.lineJoin='round';c.stroke(P.p)}else if(P.f)c.fill(P.p);else{c.strokeStyle=c.fillStyle;c.lineWidth=2.2;c.lineJoin=c.lineCap='round';c.stroke(P.p)}c.restore()}x0+=sz}
 c.restore()}
// ----- kiểu -----
(()=>{const st=document.createElement('style');st.textContent=`
.gi{display:inline-block!important;width:1.05em!important;height:1.05em!important;min-width:0;padding:0!important;border:0!important;background:none!important;vertical-align:-.16em;line-height:1;flex:none;font-style:normal}
.gi svg{display:block!important;width:100%!important;height:100%!important;max-width:none!important;fill:none;stroke:currentColor;stroke-width:2;stroke-linecap:round;stroke-linejoin:round;overflow:visible;filter:none;margin:0!important;position:static!important}
.gi+.gi{margin-left:.05em}`;document.head.appendChild(st)})();
