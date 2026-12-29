'use strict';
// ================= LÀNG BIỂN B2: Tin biển mỗi ngày (dùng chung Deep Diver + Vườn Quê) =================
// Cùng một ngày (theo lịch máy) thì cả hai game thấy cùng một tin. Vườn Quê chỉ đọc tin; Deep Diver áp dụng hiệu ứng.
const TB_ZN={reef:'Rạn San Hô',kelp:'Rừng Tảo',cave:'Vực Đá Ngầm',wreck:'Tàu Đắm',jelly:'Rừng Sứa',abyss:'Vực Thẳm'};
const TB_SCHOOL=[['cahe','Cá hề cam','reef'],['cathia','Cá thia xanh','reef'],['cadia','Cá dìa','kelp'],['camuhang','Cá mù hang','cave'],['mucdom','Mực đom đóm','cave'],['casonda','Cá sơn đá','wreck'],['cachimden','Cá chim đen','wreck'],['caden','Cá đèn lồng','jelly'],['carIU','Cá rìu bạc','abyss']];
// loài chợ làng thu mua; loài có dấu * là nguyên liệu Quán Hải Sản
const TB_BUY=[['mucong','Mực ống đêm','reef',1],['bachtuoc','Bạch tuộc đá','reef',1],['camu','Cá mú nghệ','reef',1],['canhong','Cá nhồng bạc','reef'],['luonvan','Lươn biển vằn','reef'],
 ['baongu','Bào ngư','kelp',1],['mucnang','Mực nang','kelp'],['camaotien','Cá mao tiên','kelp'],['tomhum','Tôm hùm gai','cave',1],['cuanhen','Cua nhện','cave'],['cacoc','Cá cóc hang','cave'],
 ['cabop','Cá bớp','wreck'],['camatquy','Cá mặt quỷ','wreck'],['suahop','Sứa hộp','jelly'],['carangnanh','Cá răng nanh','jelly'],['caanko','Cá cần câu','abyss'],['cuayeti','Cua lông trắng','abyss']];
const TB_RARE=[['cahekim','Cá hề ánh kim','reef'],['canguangoc','Cá ngựa ngọc','kelp'],['caboploa','Cá bớp vảy lửa','wreck'],['mucdomtim','Mực đom đóm tím','cave']];
const tbDay=(off=0)=>{const d=new Date(Date.now()+off*864e5);return d.getFullYear()+'-'+(d.getMonth()+1)+'-'+d.getDate()};
const tbSeed=s=>{let h=2166136261;for(let i=0;i<s.length;i++){h^=s.charCodeAt(i);h=Math.imul(h,16777619)}return h>>>0};
function tinBien(off=0){const key=tbDay(off);let s=tbSeed('tinbien'+key);const r=()=>(s=(s*1103515245+12345)>>>0,s/4294967296),pick=a=>a[Math.floor(r()*a.length)];r();
 const t=pick(['migr','migr','buy','buy','loot','calm','rare']);let N;
 if(t==='migr'){const[k,n,z]=pick(TB_SCHOOL);N={t,k,z,h:'Cá di cư',x:`Đàn ${n.toLowerCase()} kéo về ${TB_ZN[z]}. Nhiều đàn hơn, bán giá cao hơn 30%.`}}
 else if(t==='buy'){const[k,n,z,q]=pick(TB_BUY);N={t,k,z,h:'Chợ làng thu mua',x:`${n} bán giá gấp rưỡi hôm nay${q?', quán làng đang cần':''}. Tìm ở ${TB_ZN[z]}.`}}
 else if(t==='loot'){const z=pick(Object.keys(TB_ZN));N={t,z,h:'Sóng dạt kho báu',x:`Đêm qua sóng lớn, đáy ${TB_ZN[z]} lộ thêm nhiều đồ cổ.`}}
 else if(t==='calm'){N={t,h:'Biển lặng',x:'Nước êm, không sóng ngầm. Oxy tụt chậm hơn 15% ở mọi vùng.'}}
 else{const[k,n,z]=pick(TB_RARE);N={t,k,z,h:'Nước ấm',x:`Dòng nước ấm đưa ${n.toLowerCase()} tới ${TB_ZN[z]}, dù đang trái mùa.`}}
 N.key=key;return N}
// ---- hiệu ứng ở Deep Diver
if(typeof CREA!=='undefined'){
 var newsPrice=k=>{const N=tinBien();return N.k===k?(N.t==='buy'?1.5:N.t==='migr'?1.3:1):1};
 var newsO2=()=>tinBien().t==='calm'?.85:1;
 {const f=popInit;popInit=function(){f();const N=tinBien();if(N.z!==W.zone||!N.k||!CREA[N.k])return;const r=rng(W.seed+G.sess*31+77);
  if(N.t==='migr')for(let i=0;i<3;i++)spawnGroup(N.k,r);else if(N.t==='rare'&&!W.cr.some(c=>c.k===N.k))spawnGroup(N.k,r)}}
 {const f=genLoose;genLoose=function(sess){f(sess);const N=tinBien();if(N.t!=='loot'||N.z!==W.zone)return;const a=W.loose;f(sess+911);W.loose=a.concat(W.loose.map(o=>Object.assign(o,{id:'n'+o.id})))}}
 {const f=startDive;startDive=function(...a){const r=f.apply(this,a);const N=tinBien();if(N.z&&N.z===G.zone)setTimeout(()=>toast('Tin biển: '+N.x,'lv'),1500);return r}}
}
// ---- hiển thị
const tbHTML=()=>{const N=tinBien();return`<div class="tbn"><b>Tin biển · ${N.h}</b><span>${N.x}</span></div>`};
if(typeof dailyRows==='function'){const f=dailyRows;dailyRows=function(){return tbHTML()+f()}}
if(typeof PANELS!=='undefined'&&PANELS.benthuyen&&typeof CREA==='undefined'){const f=PANELS.benthuyen;PANELS.benthuyen=()=>{const r=f();r[1]=r[1].replace('<div class="row c">',tbHTML()+'<div class="row c">');return r}}
