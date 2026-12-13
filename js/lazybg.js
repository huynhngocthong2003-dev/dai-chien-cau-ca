'use strict';
// ================= TẢI ẢNH NỀN THEO VÙNG =================
// Ảnh nền vùng gốc chỉ tải khi bước vào vùng (và tải sẵn vùng kế tiếp), giúp mở game nhanh, đỡ tốn dữ liệu và bộ nhớ trên điện thoại.
function bgKeys(R){if(!R||!R.bg||R.hn)return[];return R.bg.map(z=>R.asc&&!R.art?z[3]:z[0]).filter(k=>k&&BG_LAZY.has(k))}
function bgRegion(i,cb){const R=REGIONS[i],ks=bgKeys(R);let left=ks.length;if(!left){cb&&cb();return}for(const k of ks)bgLoad(k,()=>{if(--left===0&&cb)cb()})}
{const _s=setRegion;setRegion=function(i){const r=_s.apply(this,arguments);const R=REGIONS[i];
 bgRegion(i,()=>{if(REG===R&&R.asc&&!R.art&&typeof ascPrepBg==='function')ascPrepBg(R);bgRegion(i+1)});return r}}
// trong lúc ảnh đang tải: vẽ trời và cảnh vật dựng bằng mã thay cho chỗ trống
{const _d=drawBackdrop;drawBackdrop=function(c,cam,sky){if(REG&&REG.bg&&REG.bg.some(z=>!IMG[z[0]]))try{drawSky(c,cam,G.t,sky);drawLayers(c,cam,sky)}catch(e){}return _d(c,cam,sky)}}
// ảnh thu nhỏ trong bảng dịch chuyển
if(typeof tpThumb==='function'){const _t=tpThumb;tpThumb=function(cv,R){_t(cv,R);const ks=bgKeys(R);if(ks.length&&!IMG[ks[0]])bgLoad(ks[0],()=>{if(R.asc&&!R.art&&typeof ascPrepBg==='function')ascPrepBg(R);if(cv.isConnected)_t(cv,R)})}}
