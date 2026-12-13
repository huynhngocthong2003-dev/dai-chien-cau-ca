// ===== Thuộc tính theo bản thiết kế, thu nhỏ về cỡ số của game =====
// · Không có điểm phí: chỉ số chạm trần thì phần vượt được đổi sang chỉ số khác
//   - chí mạng quá 75% → sát thương chí mạng (+1% mỗi 1% vượt)
//   - giảm sát thương quá 60% → máu tối đa (+0,5% mỗi 1% vượt)
//   - giảm hồi chiêu quá 45% → sát thương (+0,2% mỗi 1% vượt)
// · Cảm quan đổi tên thành Tinh thần (WIS), giữ tác dụng cũ và thêm: hồi năng lượng, tăng lượng máu được hồi
STAT_N.per='Tinh thần';STAT_S.per='WIS';
STAT_D.per='Giảm hồi chiêu, hồi năng lượng nhanh hơn, tăng lượng máu được hồi, tăng vàng rơi, giúp nhìn thấy thứ bị ẩn giấu.';
if(typeof STN!=='undefined')STN.per='Tinh thần';
const WIS_HEAL=.002,WIS_MPR=.04;
{const _d=derive;derive=function(){const d=_d.apply(this,arguments);try{const w=(d.s&&d.s.per)||0;
 d.mpr=(d.mpr||0)+w*WIS_MPR;d.healP=Math.min(.4,w*WIS_HEAL);
 if(d.critX>0){d.sk=d.sk||{};d.sk.critdmg=(d.sk.critdmg||0)+d.critX}
 if(d.defX>0)d.hp=Math.round(d.hp*(1+d.defX*.5));
 if(d.cdrX>0)d.atk=Math.round(d.atk*(1+d.cdrX*.2))}catch(e){}return d}}
// tăng lượng máu được hồi: mọi lần máu tăng trong khung hình (chiêu hồi, bình máu, hút máu, đồng đội hồi) nhân thêm theo Tinh thần
{const _u=update;update=function(rdt){const h0=P&&!P.dead?P.hp:-1;const r=_u(rdt);try{if(h0>0&&P&&!P.dead&&D.healP>0&&P.hp>h0&&P.hp<D.hp)P.hp=Math.min(D.hp,P.hp+(P.hp-h0)*D.healP)}catch(e){}return r}}
