'use strict';
// ================= TRANG BỊ CẤP CAO: phẩm 7–9 =================
// 7 Hỗn Nguyên (trùm vùng 21–30), 8 Vô Cực (trùm vùng 31–40), 9 Sáng Thế (trùm vùng 41–50).
// Rơi từ trùm các vùng đó (lần hạ đầu chắc chắn rơi), hoặc rèn ở thợ rèn từ vùng đó trở đi.
RAR.push({n:'Hỗn Nguyên',c:'#3affd8'},{n:'Vô Cực',c:'#ff5ad8'},{n:'Sáng Thế',c:'#fff08a'});
const GH_CAT=[['7a',1,['Hỗn Nguyên','#3affd8']],['7b',2,['Ngọc Hỗn Độn','#8affc8']],['8a',0,['Vô Cực','#ff5ad8']],['8b',1,['Lò Sao','#ff9a4a']],['9a',2,['Sáng Thế','#fff08a']]];
for(const e of GH_CAT){VCAT.push(e);for(const sl of SLOTS)CATM[sl+e[0]]=e}
{const B={w:{dmg:[3.2,4.8,7]},h:{main:[64,86,112]},b:{hp:[1.2,1.7,2.4],def:[.22,.25,.28]},f:{spd:[.2,.23,.27],def:[.08,.09,.11],dmg:[.15,.25,.4]},c:{crit:[.12,.14,.17],cdr:[.12,.14,.16],dmg:[.25,.4,.6]}};
 for(const sl in B){const f0=BASEST[sl];BASEST[sl]=r=>{if(r<7)return f0(r);const o={};for(const k in B[sl])o[k]=B[sl][k][r-7];return o}}}
TSTR.push(.95,1,1);ISKM.push(6,8,11);BAC.push('VIII','IX','X');
SETB[7]={n:'Bộ Hỗn Nguyên',st:{dmg:.8,hp:.5,crit:.1}};SETB[8]={n:'Bộ Vô Cực',st:{dmg:1.2,hp:.8,crit:.12,cdr:.05}};SETB[9]={n:'Bộ Sáng Thế',st:{dmg:1.8,hp:1.2,crit:.15,cdr:.08}};
SRC[7]='Trùm Hỗn Nguyên Giới · rèn ở thợ rèn Hỗn Nguyên';SRC[8]='Trùm Vô Cực I–X · rèn ở thợ rèn Vô Cực';SRC[9]='Trùm Vô Cực XI–XX · rèn ở Lò Sao';
// áo sau lưng phẩm cao luôn là đôi cánh, tên có hậu tố của phẩm
const _itemInfoGH=itemInfo;itemInfo=function(cls,id){const o=_itemInfoGH(cls,id);if(o&&o.r>=7&&o.sl==='c'){const P=PF[cls]||PF.knight,th=CATM[id][2];o.s=P.w[1];o.n=P.wn[1]+' '+th[0];o.c2=o.c2||'#ffffff'}return o};
// đồ trùng đổi ra vàng theo phẩm
const _grantGH=grantItem;grantItem=function(id,src){if(id&&+id[1]>=6&&S.bag.includes(id)){const r=+id[1],g=Math.round((typeof npU==='function'?npU():2)*[0,0,0,0,0,0,400,800,1600,3200][r]);S.gold+=g;callout('+'+fmt(g)+' vàng (đồ trùng)','#ffd166');return}return _grantGH(id,src)};
const ghTier=rid=>rid>=40?9:rid>=30?8:rid>=20?7:0;
const ghIds=r=>GH_CAT.filter(e=>+e[0][0]===r).flatMap(e=>SLOTS.map(sl=>sl+e[0]));
function ghPick(r){const own=new Set(S.bag);const a=ghIds(r).filter(id=>!own.has(id));const L=a.length?a:ghIds(r);return L[Math.floor(Math.random()*L.length)]}
// rơi từ trùm
const _bossKilledGH=bossKilled;bossKilled=function(f){const rid=REG.id,first=!S[REG.bk];const r=_bossKilledGH.apply(this,arguments);
 try{const t=ghTier(rid);if(t&&(first||Math.random()<.2)){const id=ghPick(t);later(first?5.5:2.5,()=>grantItem(id,'Rơi từ '+(FOES[f.type]?FOES[f.type].n:'trùm')))}}catch(e){}return r};
// rèn ở thợ rèn
const GH_COST={7:{g:2500,cry:30,seal:6,core:2},8:{g:5000,cry:60,seal:12,core:4},9:{g:9000,cry:120,seal:20,core:8}};
function ghCost(t){const c=GH_COST[t];return{gold:Math.round(fgU()*c.g),cry:c.cry,seal:c.seal,core:c.core}}
function ghCostTxt(c){return fmt(c.gold)+' vàng · '+c.cry+' Tinh thể · '+c.seal+' Mảnh Ấn · '+c.core+' Lõi'}
function ghForge(t){const c=ghCost(t),M=S.mat;const lack=[['cry','Tinh thể Cổng'],['seal','Mảnh Ấn'],['core','Lõi Thần Thoại']].filter(([k])=>(M[k]||0)<c[k]).map(([k,n])=>n+' '+(M[k]||0)+'/'+c[k]);
 if(S.gold<c.gold)lack.unshift('vàng');if(lack.length){setLine('Chưa đủ nguyên liệu: '+lack.join(', ')+'.');sfx('nope');return}
 const own=new Set(S.bag);if(ghIds(t).every(id=>own.has(id))){setLine('Ngươi đã có đủ mọi món '+RAR[t].n+' rồi. Lò ta không rèn ra thứ gì mới hơn được.');return}
 S.gold-=c.gold;M.cry-=c.cry;M.seal-=c.seal;M.core-=c.core;const id=ghPick(t);closeDialog();G.shake=Math.max(G.shake,12);later(.3,()=>grantItem(id,'Rèn ở '+REG.zones.village[0]))}
const _npcTalkGH=npcTalk;npcTalk=function(n){const r=_npcTalkGH(n);if(n.id==='smith'&&r&&r.choices){const t=ghTier(REG.id);
 for(let k=t;k>=7;k--){const c=ghCost(k);r.choices.splice(Math.max(0,r.choices.length-1),0,{t:'Rèn đồ '+RAR[k].n+' · '+ghCostTxt(c),fn:()=>ghForge(k)})}}return r};
