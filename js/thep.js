'use strict';
// ================= CẤP THÉP: ĐỒ NGHỀ RÈN TỪ THỎI QUẶNG =================
// Sau bạc là thép. Rèn ở lò Chú Ba bằng thỏi sắt + than đá (thỏi lấy từ quặng trong hang, nung ở lò nung).
// Cuốc/bình thép: 15 ô một lượt (3 ngang × 5 sâu). Bình chứa 110 nước. Rìu thép chặt cây lớn 1 nhát. Cần câu thép: vùng bắt rộng nhất.
UPG.cuoc.push({n:'Cuốc thép',cost:5000,need:{thoisat:6,than:4},d:'Cuốc 15 ô một lượt, đào đá 1 nhát'});
UPG.binh.push({n:'Bình tưới thép',cost:5500,need:{thoisat:5,thoidong:4,than:3},d:'Chứa 110 nước, tưới 15 ô một lượt'});
UPG.riu.push({n:'Rìu thép',cost:4500,need:{thoisat:6,than:3,go:20},d:'Cây lớn 1 nhát, tốn ít sức'});
UPG.cau.push({n:'Cần câu thép',cost:6000,need:{thoisat:4,thoivang:2,than:2},d:'Vùng bắt rộng nhất, cá cắn nhanh, giật được lâu'});
WATER_CAP.push(110);
MET.push(['#1c2430','#3a4e66','#7a98bc','#d4ecff']);
DUR_MAX.push(1400);DUR_GIA.push(4);for(const k in DUR_MAT)DUR_MAT[k].push('thép');
{const f=areaTiles;areaTiles=function(tx,ty,lv){if(lv!==3)return f(tx,ty,lv);const[dx,dy]=DIRV[S.dir];const L=[];
 for(let i=0;i<5;i++)for(let j=-1;j<=1;j++)L.push(dx?[tx+dx*i,ty+j]:[tx+j,ty+dy*i]);return L}}
// rìu thép đỡ tốn sức hơn
{const f=useEnergy;useEnergy=function(n){const it=typeof selItem==='function'&&S&&selItem();if(it&&it.id==='riu'&&S.tools.riu>=3&&n>1)n--;return f(n)}}
GOALS.push({k:'thep',n:'Rèn một món đồ nghề bằng thép',t:s=>s.tools&&['cuoc','riu','binh','cau'].some(k=>s.tools[k]>=3)});
