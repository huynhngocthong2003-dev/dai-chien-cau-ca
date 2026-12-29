'use strict';
// ================= LÀNG BIỂN B2: thuyền do thợ Vườn Quê đóng, gửi ra khơi qua kho chung (sql/langbien_b2.sql) =================
// S.boat: 0 ghe nan (có sẵn), 1 ghe gỗ, 2 thuyền máy, 3 tàu lưới. Khoang chứa cộng vào túi; khoang lạnh làm cá bán giá cao hơn.
const BOATS=[{n:'Ghe nan',cap:0,pr:0},{n:'Ghe gỗ',cap:4,pr:0},{n:'Thuyền máy',cap:8,pr:.05},{n:'Tàu lưới',cap:14,pr:.10}];
var boatCap=()=>BOATS[S&&S.boat|0].cap;
var boatPr=k=>CREA[k]?1+BOATS[S&&S.boat|0].pr:1;
const boatInfo=i=>{const B=BOATS[i];return B.n+': khoang +'+B.cap+(B.pr?', cá bán thêm '+Math.round(B.pr*100)+'%':'')};
const boatURL=i=>cache('lbboat'+i,()=>{const c=document.createElement('canvas');c.width=c.height=16;const x=c.getContext('2d'),R=(a,b,w,h,f)=>{x.fillStyle=f;x.fillRect(a,b,w,h)};
 R(1,9,14,3,'#a8743e');R(2,12,12,1,'#6e4628');R(1,9,14,1,'#d8a850');if(i>=2){R(9,6,4,3,'#d8d0c0');R(10,7,2,1,'#3a8ac8')}if(i>=3){R(4,4,1,5,'#6e4628');R(5,4,4,1,'#6e4628');R(6,5,1,3,'#cfe6ff')}
 if(i===1){R(7,2,1,7,'#6e4628');R(8,3,4,5,'#f4f0e0')}R(0,13,16,2,'#3a8ac8');return c.toDataURL()});
{const f=lbDo;lbDo=async function(kind,a){if(kind!=='boat')return f(kind,a);if(LBB.busy)return;const i=+a;LBB.busy=1;ui.draw();
 try{await lbCall('lb_take',{p_item:'vq:ghe'+i,p_qty:1});const was=S.boat|0;S.boat=Math.max(was,i);save();
  toast(i>was?'Nhận '+boatInfo(i)+'.':'Đã có thuyền tốt hơn. '+BOATS[i].n+' được bán lại cho xưởng.','lv');if(i<=was){S.money+=[0,900,3600,10800][i];}sfx('lv')}
 catch(e){LBB.err=lbbErr(e);toast(LBB.err,'bad');sfx('no')}LBB.busy=0;if(ui.k==='base')ui.draw()}}
{const lr=langRows;langRows=function(){const h=lr();return LBB.v?h:h+`<p class="dim lbbt"><img class="hi" src="${boatURL(S.boat|0)}" alt=""> ${esc(boatInfo(S.boat|0))}</p>`}}
