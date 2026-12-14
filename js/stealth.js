'use strict';
// ================= TÀNG HÌNH THẬT =================
// Bom Khói (Ảnh Sát) và Ám Diệt Vô Ảnh làm người chơi tàng hình: mọi quái và trùm mất dấu, chỉ còn nhắm vào
// "bóng giả" ở chỗ người chơi đứng lúc tan vào bóng tối (đòn của chúng rơi vào chỗ trống, không trúng bạn ở chỗ khác).
// Đồng đội (người thật, Nhà Thám Hiểm Ảo) vẫn bị nhắm như thường. Ngoại lệ: Ẩn Vương có cấp cao hơn người chơi thì nhìn thấu. Đòn đầu tiên khi đang tàng hình chắc chắn chí mạng
// và làm lộ thân. Ẩn Vương tạm ngưng ra tuyệt kỹ khi không thấy người chơi.
const STL={px:null,hv:0};
// Hư Vô của Vô Ảnh Thiên Sát (mythic.js, MYR.stl) cũng là tàng hình thật
const stlHv=()=>typeof MYR!=='undefined'&&!!MYR.stl;
const stlHid=()=>!!P&&!P.dead&&(P.stl>0||stlHv());
function stlOn(d){if(!P||P.dead)return;const first=!(P.stl>0);P.stl=Math.max(P.stl||0,d);P.stlX=P.x;P.stlY=P.y;P.critNext=1;
 if(first){callout('TÀNG HÌNH','#c8b8ff',P.x,P.y-140);for(let i=0;i<10;i++)part({x:P.x+rand(-30,30),y:P.y+rand(-10,10),z:-rand(0,70),vz:-rand(10,30),d:rand(.6,1),s:rand(6,10),col:'rgba(90,80,120,.4)'})}}
function stlOff(why){if(!P||!(P.stl>0))return;P.stl=0;if(why)callout(why,'#d0b0ff',P.x,P.y-150);sparkRise(P.x,P.y,'#b07aff',8)}
// quái / trùm: thấy bóng giả thay cho người chơi
// Ẩn Vương cấp cao hơn người chơi nhìn thấu tàng hình
const stlSees=f=>!!(f&&f.hb&&(f.hbLv||0)>(S.lv||1));
{const _fu=fu;fu=function(f,dt){if(!stlHid()||f.dead)return _fu(f,dt);
 if(stlSees(f)){if(!f.stlSaw){f.stlSaw=1;callout('NHÌN THẤU TÀNG HÌNH!','#ff5a6a',f.x,f.y-190,1);sfx('ult')}return _fu(f,dt)}
 const real=P,px=Object.create(real);px.x=real.stlX;px.y=real.stlY;px.dead=0;px.inv=0;px.hidden=0;px.stlD=1;STL.px=px;P=px;
 try{return _fu(f,dt)}finally{P=real;STL.px=null}}}
{const _h=hurtP;hurtP=function(d,src){if(STL.px&&P===STL.px)return;return _h.apply(this,arguments)}}
// ra đòn thì lộ thân (độc, đốt, thú, đồng đội không tính)
{const _d=dmgFoe;dmgFoe=function(f,mul,o){const stl=P&&P.stl>0&&!STL.px&&!(o&&(o.pet||o.av||o.dot));const r=_d.apply(this,arguments);if(stl&&!G.stlCast)stlOff('XUẤT KÍCH');return r}}
// kỹ năng tạo tàng hình
if(SK.smoke){const _s=SK.smoke;SK.smoke=function(){const r=_s.apply(this,arguments);G.stlCast=1;later(.35,()=>{G.stlCast=0;stlOn(2.5)});return r}}
if(SK.amdiet){const _a=SK.amdiet;SK.amdiet=function(){G.stlCast=1;stlOn(1);const r=_a.apply(this,arguments);later(1.05,()=>{G.stlCast=0});return r}}
if(SKILLS.smoke)SKILLS.smoke.d='Ném bom khói: 80% sát thương, choáng quái gần 1,6 giây, rồi tàng hình 2,5 giây: quái và trùm mất dấu, chỉ đánh vào chỗ bạn vừa đứng. Đòn đầu tiên khi tàng hình chắc chắn chí mạng và làm lộ thân.';
// đếm giờ + Ẩn Vương không ra tuyệt kỹ khi không thấy người chơi
{const _su=secretsU;secretsU=function(dt){_su(dt);if(!P)return;const hv=stlHv();if(hv&&!STL.hv&&!(P.stl>0)){P.stlX=P.x;P.stlY=P.y}STL.hv=hv;
 if(P.stl>0){P.stl-=dt;if(P.dead||P.stl<=0){P.stl=0;sparkRise(P.x,P.y,'#b07aff',6)}}
 if(stlHid()&&G.hbF&&!G.hbF.dead&&!stlSees(G.hbF))G.hbF.hbT=Math.max(G.hbF.hbT||0,.6)}}
// vẽ: người chơi mờ đi, kèm làn khói mỏng
{let on=0;const _dc=drawChar;drawChar=function(c,k,o){if(on&&o)o.alpha=Math.min(o.alpha==null?1:o.alpha,.32);return _dc.apply(this,arguments)};
 const _dp=drawPlayer;drawPlayer=function(c){on=P&&P.stl>0?1:0;try{_dp.apply(this,arguments)}finally{on=0}if(P&&P.stl>0&&Math.random()<.3)part({x:P.x+rand(-20,20),y:P.y,z:-rand(10,70),vz:-rand(10,25),d:.7,s:rand(5,8),col:'rgba(110,100,140,.3)'})}}
// lưới an toàn: chết, đổi vùng, vào trận mới thì hết tàng hình
{const _sr=setRegion;setRegion=function(i){const r=_sr.apply(this,arguments);if(P)P.stl=0;return r}}
// mô tả nội tại Vô Ảnh Thiên Sát
try{if(typeof MYJ!=='undefined'&&MYJ.rogue)MYJ.rogue.feat='Không đánh, không trúng đòn 2 giây thì tan vào Hư Vô: quái và trùm mất dấu (chỉ đánh vào chỗ bạn vừa biến mất), né 50% đòn lạc, đòn đầu tiên ×2,2 và chắc chắn chí mạng.'}catch(e){}
