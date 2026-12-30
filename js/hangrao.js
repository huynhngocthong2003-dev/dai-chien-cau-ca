'use strict';
// ================= HÀNG RÀO VIỀN: thay cây viền bản đồ bằng hàng rào gỗ ở nơi có người ở =================
const BDR_MAPS=new Set(['farm','lang','xom','pho','cang']);
const bdrBand=(m,x,y)=>x<2||y<2||x>=m.w-2||y>=m.h-2;
// ô cây viền giáp đất đi được -> hàng rào; ô cây viền phía ngoài -> bỏ trống (cỏ)
function bdrIsFence(m,x,y){if(x<0||y<0||x>=m.w||y>=m.h||m.get(x,y)!=='T'||!bdrBand(m,x,y))return false;
 for(let dy=-1;dy<=1;dy++)for(let dx=-1;dx<=1;dx++){const a=x+dx,b=y+dy;if(a<0||b<0||a>=m.w||b>=m.h)continue;if(m.get(a,b)!=='T')return true}return false}
function bdrDraw(m,x,y,t){if(t!=='T'||!m||!BDR_MAPS.has(m.id)||!bdrBand(m,x,y))return false;
 if(!bdrIsFence(m,x,y))return true;
 const f=(a,b)=>bdrIsFence(m,a,b)?1:0,sp=fenceSprite(f(x-1,y)|f(x+1,y)<<1|f(x,y-1)<<2|f(x,y+1)<<3);
 ctx.drawImage(sp.c,x*16+sp.ox,y*16+sp.oy);return true}
