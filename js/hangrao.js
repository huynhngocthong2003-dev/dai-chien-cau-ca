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
// ---- tường thành đá cho Phố, Cảng
const BDR_WALL=new Set(['pho','cang']),WALLC={};
function wallSprite(mask){const id='w'+mask+(ART_SEASON===3?'s':'');if(WALLC[id])return WALLC[id];const[c,x]=mkCv(16,26);
 const S=['#4e4a44','#6e6a62','#8e897e','#aea89a','#cac4b4'],r=rng(mask*7+3);
 const blk=(X0,X1,top,bot)=>{for(let y=top;y<bot;y+=4){const off=((y-top)/4%2)*4;for(let X=X0-off;X<X1;X+=8){const a=Math.max(X0,X),b=Math.min(X1,X+8);if(b<=a)continue;const k=r()<.3?1:2;P(x,a,y,b-a,4,S[k]);P(x,a,y,b-a,1,S[3]);if(b===X+8&&b<X1)P(x,b-1,y,1,4,S[0]);}P(x,X0,y+3,X1-X0,1,S[0])}};
 const top=10,bot=26;
 // thân tường theo hướng nối
 let X0=4,X1=12;if(mask&1)X0=0;if(mask&2)X1=16;
 blk(X0,X1,top,bot);
 // mặt trên (nóc tường)
 P(x,X0,top-2,X1-X0,2,S[4]);P(x,X0,top,X1-X0,1,S[1]);
 // răng cưa trên tường ngang
 if(mask&3){for(let X=X0;X<X1;X+=6){P(x,X,top-6,4,4,S[2]);P(x,X,top-6,4,1,S[4]);P(x,X+3,top-6,1,4,S[1])}}
 // trụ đứng nối lên trên (tường dọc)
 if(mask&4){blk(4,12,0,top);P(x,4,0,8,1,S[4])}
 if(!(mask&3)&&!(mask&4)){P(x,3,top-6,10,4,S[3]);P(x,3,top-6,10,1,S[4])}
 if(ART_SEASON===3){P(x,X0,top-2,X1-X0,2,'#f2f6fb');if(mask&3)for(let X=X0;X<X1;X+=6)P(x,X,top-6,4,1,'#f2f6fb')}
 P(x,X0,bot-1,X1-X0,1,S[0]);
 return WALLC[id]={c:outline(c),ox:0,oy:-10}}
{const f=bdrDraw;bdrDraw=function(m,x,y,t){if(!m||!BDR_WALL.has(m.id))return f(m,x,y,t);if(t!=='T'||!bdrBand(m,x,y))return false;if(!bdrIsFence(m,x,y))return true;
 const g=(a,b)=>bdrIsFence(m,a,b)?1:0,sp=wallSprite(g(x-1,y)|g(x+1,y)<<1|g(x,y-1)<<2|g(x,y+1)<<3);ctx.drawImage(sp.c,x*16+sp.ox,y*16+sp.oy);return true}}
