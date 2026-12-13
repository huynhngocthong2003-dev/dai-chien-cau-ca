// Thượng Giới I–X: ảnh nền riêng cho từng vùng (thay ảnh nhuộm màu mượn từ vùng gốc)
const ASCART=[
 ['bg_embercamp','bg_emberwood','bg_emberkiln'],
 ['bg_nightfort','bg_nightplain','bg_icethrone'],
 ['bg_fallinn','bg_meteorplain','bg_blackcrater'],
 ['bg_duskabbey','bg_relicvale','bg_deadsun'],
 ['bg_fogport','bg_deadreef','bg_silentabyss'],
 ['bg_shroomvillage','bg_ancientshroom','bg_rotroot'],
 ['bg_cloudpier','bg_stormisles','bg_thunderpeak'],
 ['bg_sandstation','bg_brokenclock','bg_reversetower'],
 ['bg_brinkcamp','bg_worldrift','bg_voidstorm'],
 ['bg_dawnshrine','bg_dawnroad','bg_lightthrone']];
ASCART.forEach((a,i)=>{const R=REGIONS[10+i];if(!R||!R.asc||R.hn)return;R.art=1;R.bg=[[a[0],-196,.12],[a[1],-240,.1],[a[2],-222,.08]]});
const ASCART_L={};
function ascArtLoad(R){if(!R||!R.art)return;for(const z of R.bg){const k=z[0];if(IMG[k]||ASCART_L[k])continue;ASCART_L[k]=1;const im=new Image();im.onload=()=>{IMG[k]=im};im.onerror=()=>{ASCART_L[k]=0};im.src='assets/'+k+'.jpg'}}
{const _p=ascPrepBg;ascPrepBg=function(R){if(R&&R.art)return ascArtLoad(R);return _p(R)}}
{const _s=setRegion;setRegion=function(i){const R=REGIONS[i];if(R&&R.art){ascArtLoad(R);ascArtLoad(REGIONS[i+1])}else if(i===9)ascArtLoad(REGIONS[10]);return _s(i)}}
// mặt đất + hàng cây phía sau: nhuộm theo màu vùng để hai vùng chung vùng gốc không giống hệt nhau
function ascArtTint(src,col,a){const w=src.width||src.naturalWidth,h=src.height||src.naturalHeight;if(!w||!h)return src;const o=document.createElement('canvas');o.width=w;o.height=h;const c=o.getContext('2d');c.drawImage(src,0,0);
 c.globalCompositeOperation='color';c.globalAlpha=a;c.fillStyle=col;c.fillRect(0,0,w,h);c.globalAlpha=1;c.globalCompositeOperation='destination-in';c.drawImage(src,0,0);return o}
REGIONS.slice(10,20).forEach(R=>{if(!R||!R.art)return;const B=REGIONS[R.base];
 const mk=R.mkPat;if(mk)R.mkPat=function(){const cp=ctx.createPattern;ctx.createPattern=function(im,rep){try{im=ascArtTint(im,R.tint,.3)}catch(e){}return cp.call(this,im,rep)};try{return mk()}finally{ctx.createPattern=cp}};
 R.twB=(B&&B.tw)||0;R.tw='at'+R.id});
{const _b=buildTreeWall;buildTreeWall=function(dk){if(typeof dk==='string'&&dk.startsWith('at')){const R=REGIONS[+dk.slice(2)];if(!TWALLS[R.twB])_b(R.twB);const s=TWALLS[R.twB];TWALLS[dk]=s?ascArtTint(s,R.tint,.4):s;return}return _b(dk)}}
