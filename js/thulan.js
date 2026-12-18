'use strict';
// ================= CHÚ THÍCH SỐ LẦN THU HOẠCH =================
// Cây theo mùa: trồng đầu mùa thì thu được tới mấy lần trước khi hết mùa. Cây vườn quý (không theo mùa): hái lại mãi.
function cropLanN(k){const C=CROPS[k];if(!C)return 0;if(!C.regrow)return 1;const span=DAYS_PER_SEASON*Math.max(1,(C.s||[]).length);return Math.max(1,1+Math.floor((span-1-C.days)/C.regrow))}
function cropLan(k,long){const C=CROPS[k];if(!C)return'';if(!C.regrow)return'thu 1 lần';const n=cropLanN(k);return long?'thu tới '+n+' lần, cách '+C.regrow+' ngày':'thu tới '+n+' lần'}
function cqLan(k,long){const T=typeof CQ!=='undefined'&&CQ[k];if(!T)return'';return T.re?(long?'hái lại mãi, cách '+T.re+' ngày':'hái lại mãi'):'thu 1 lần'}
for(const id in ITEMS){const I=ITEMS[id];
 if(I.crop&&CROPS[I.crop]){const C=CROPS[I.crop];I.d=((I.d||'').replace(/\s*Lớn trong.*$/,'')+' Lớn trong '+C.days+' ngày, '+cropLan(I.crop,1)+(C.regrow?' (trồng đầu mùa)':'')+'.').trim()}
 else if(typeof CQ!=='undefined'){const b=id.startsWith('g_')?id.slice(2):id;if(CQ[b]&&I.d&&/Trồng/.test(I.d))I.d=I.d.replace(/\.?$/,'')+', '+cqLan(b,1)+'.'}}
