'use strict';
// ================= ẢNH CANVA =================
// Mọi ảnh trong thư mục assets/ được vẽ bằng Canva.
// Muốn thay ảnh: giữ nguyên tên file, thay nội dung là xong.
const IMG={};
const ASSETS=['bg_village','bg_field','bg_arena','bg_city','bg_ash','bg_lava','bg_snowtown','bg_tundra','bg_icepeak','bg_startown','bg_starfield','bg_crater','bg_sanctum','bg_twilight','bg_throne','bg_coralcity','bg_reef','bg_abyss','bg_rootvillage','bg_mushwood','bg_rootheart','bg_cloudcity','bg_skyisles','bg_skypeak','bg_oasis','bg_timedesert','bg_clocktower','bg_voidcamp','bg_voidedge','bg_gateheart','bg_title','tex_grass','tex_dirt','tex_stone','boss_boar',
 'fx_slash','fx_fire','fx_frost','fx_circle','fx_holy','fx_meteor','fx_hit','fx_poison','fx_whirl','fx_wings',
 ...['knight','archer','barb','rogue','mage','cleric'].flatMap(c=>['m','f'].flatMap(s=>['p_'+c+'_'+s,'b_'+c+'_'+s])),
 ...['elder','merchant','smith','kid'].flatMap(n=>['p_npc_'+n,'b_npc_'+n])];
// ảnh nền 10 vùng gốc: chỉ tải khi tới vùng đó (lazybg.js), lúc mở game chỉ tải làng đầu và ảnh tiêu đề
const BG_LAZY=new Set(ASSETS.filter(k=>k.startsWith('bg_')&&!['bg_village','bg_field','bg_arena','bg_title'].includes(k)));
ASSETS.splice(0,ASSETS.length,...ASSETS.filter(k=>!BG_LAZY.has(k)));
const BGL={};
function bgLoad(k,cb){if(!k)return;if(IMG[k]){cb&&cb();return}if(BGL[k]){if(cb)BGL[k].push(cb);return}BGL[k]=cb?[cb]:[];const im=new Image();
 im.onload=()=>{IMG[k]=im;const L=BGL[k]||[];delete BGL[k];for(const f of L)try{f()}catch(e){}};im.onerror=()=>{delete BGL[k]};im.src='assets/'+k+'.jpg'}
function loadAssets(done,prog){let n=0;const fin=()=>{n++;prog&&prog(n/ASSETS.length);if(n===ASSETS.length)done()};
 for(const k of ASSETS){const im=new Image();im.onload=()=>{IMG[k]=im;fin()};im.onerror=fin;im.src='assets/'+k+(k.startsWith('bg_')?'.jpg':'.png')}}
// vẽ hiệu ứng ánh sáng (ảnh nền đen, cộng sáng)
function spr(c,k,x,y,w,h,a=1,rot=0,fx=1,fy=1){const im=IMG[k];if(!im||a<=0)return;c.save();c.globalCompositeOperation='lighter';c.globalAlpha*=Math.min(1,a);c.translate(x,y);if(rot)c.rotate(rot);c.scale(fx,fy);c.drawImage(im,-w/2,-h/2,w,h);c.restore()}
// khóa ảnh chân dung theo nghề/giới tính hoặc NPC
function porKey(look,sex,big){return (big?'b_':'p_')+(CLASSES[look]?look+'_'+(sex||'m'):'npc_'+look)}
