'use strict';
// ================= TÔI LUYỆN TRANG BỊ (PHẨM) =================
// Thợ rèn ở vùng càng về sau tôi luyện được trang bị lên Phẩm càng cao: vùng thứ n cho tối đa Phẩm n.
// Mỗi Phẩm cộng thêm chỉ số cho đúng ô trang bị đó. Giá tính theo vàng rơi ở vùng đang đứng.
const FG_MAX=30;
const FG={w:{dmg:.035},h:{hp:.015,crit:.002},b:{hp:.035,def:.002},f:{spd:.004,dmg:.012},c:{dmg:.018,cdr:.0015}};
const FG_N={w:'Vũ khí',h:'Mũ',b:'Giáp',f:'Giày',c:'Phụ kiện'};
const fgS=()=>{if(!S.fg)S.fg={w:0,h:0,b:0,f:0,c:0};return S.fg};
const fgCap=()=>Math.min(FG_MAX,(REG?REG.id:0)+1);
function fgU(){const sp=(REG.spawns||[]).map(s=>s.t||s.type||s[0]).flat().filter(t=>FOES[t]&&!FOES[t].boss);const F=FOES[sp[0]];return F&&F.gold?Math.max(2,(F.gold[0]+F.gold[1])/2):2}
function fgCost(g){return{gold:Math.round(fgU()*45*Math.pow(g+1,1.25)),cry:g>=8?Math.ceil((g-7)/3):0}}
const _eqStatsFG=eqStats;eqStats=function(){const Q=_eqStatsFG();if(!S||!S.fg)return Q;for(const sl in FG){const g=S.fg[sl]||0;if(!g)continue;for(const k in FG[sl])Q[k]=(Q[k]||0)+FG[sl][k]*g}return Q};
const fgTxt=(sl,g)=>statText(Object.fromEntries(Object.entries(FG[sl]).map(([k,v])=>[k,+(v*g).toFixed(4)])));
function fgMenu(){const f=fgS(),cap=fgCap();const ch=SLOTS.map(sl=>{const g=f[sl]||0;if(g>=cap)return{t:`${FG_N[sl]} · Phẩm ${g} (tối đa ở đây)`,fn:()=>{setLine('Lò của ta chỉ tôi được tới Phẩm '+cap+'. Đi xa hơn, thợ rèn vùng sau sẽ làm được hơn.');sfx('nope')}};
  const c=fgCost(g);return{t:`${FG_N[sl]} · Phẩm ${g} → ${g+1} · ${fmt(c.gold)} vàng${c.cry?' + '+c.cry+' Tinh thể':''}`,fn:()=>fgDo(sl)}});
 subDlg(['Lò ở đây tôi luyện được tới Phẩm '+cap+'. Mỗi Phẩm làm món đồ mạnh thêm. Muốn tôi món nào?'],ch)}
function fgDo(sl){const f=fgS(),g=f[sl]||0;if(g>=fgCap())return;const c=fgCost(g);
 if(S.gold<c.gold){setLine('Thiếu vàng rồi. Cần '+fmt(c.gold)+' vàng.');sfx('nope');return}if((S.mat.cry||0)<c.cry){setLine('Cần '+c.cry+' Tinh thể Cổng, con mới có '+(S.mat.cry||0)+'.');sfx('nope');return}
 S.gold-=c.gold;S.mat.cry-=c.cry;f[sl]=g+1;refresh();save();sfx(g>=10?'ult':'lvl');G.shake=Math.max(G.shake,6);sparkRise(P.x,P.y,'#ffd166',16+g);
 fgMenu();later(.05,()=>setLine(FG_N[sl]+' đã lên Phẩm '+(g+1)+'. Tổng cộng: '+fgTxt(sl,g+1)+'.'))}
const _npcTalkFG=npcTalk;npcTalk=function(n){const r=_npcTalkFG(n);if(n.id==='smith'&&r&&r.choices){r.choices.splice(Math.max(0,r.choices.length-1),0,{t:'Tôi luyện trang bị (Phẩm tối đa ở đây: '+fgCap()+')',fn:()=>fgMenu()})}return r};
// giá Bình Máu theo vùng cao nhất đã mở (vàng về sau rất nhiều, bình máu vẫn có giá trị)
function potPrice(){const U=typeof npU==='function'?npU():2;return Math.max(20,Math.round(U*10))}
