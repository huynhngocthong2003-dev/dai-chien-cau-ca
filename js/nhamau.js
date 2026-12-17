'use strict';
// ================= NHÀ MẪU: CÔNG TRÌNH CÓ SẴN Ở MIỀN HOANG =================
// Bảng thiết kế › Nhà mẫu: chọn mẫu, đủ vật liệu thì dựng cả căn một lần (tường, cửa, cửa sổ, sàn, giường, rương...).
// Dựng xong là các khối bình thường: rìu gỡ từng khối, tự lợp mái như nhà tự xây. Dùng được cả ở Thế giới chung.
// Ký hiệu: # tường, K cửa sổ gỗ, D cửa, _ sàn, B giường, R rương, T bàn, C ghế, f hàng rào, H đuốc, . bỏ trống
const NM_PC={
 tgo:{go:.8},tgach:{da:1.2,than:.2},tuong:{da:2},csgo:{go:.75},cua:{go:6},O:{go:1},P:{da:1},
 giuong:{go:10,co:10},rg:{go:12},ban:{go:6},ghe:{go:3},fence:{go:1},duoc:{go:.25,than:.25}};
const NM=[
 {id:'choi',n:'Chòi gỗ',w:'tgo',fl:'O',t:['#K#K#','#B_R#','#___#','##D##']},
 {id:'nhago',n:'Nhà gỗ',w:'tgo',fl:'O',t:['#K###K#','#B_T_R#','#__C__#','#_____#','###D###']},
 {id:'nhada',n:'Nhà đá',w:'tuong',fl:'P',t:['#K##K#','#BTCR#','#____#','#____#','##D###']},
 {id:'nhagach',n:'Nhà gạch hai gian',w:'tgach',fl:'O',t:['#K##K##K#','#B__#_TR#','#___D__C#','#___#___#','#_______#','####D####']},
 {id:'kho',n:'Kho gỗ',w:'tgo',fl:'O',t:['#####','#RRR#','#___#','##D##']},
 {id:'chuong',n:'Vườn rào',w:'tgo',fl:'',t:['ffffffff','f......f','f......f','f......f','fff..fff']},
 {id:'san',n:'Sân đá có đuốc',w:'tgo',fl:'P',t:['H===H','=====','=====','=====','H===H']}];
const NM_OBJ={'#':0,K:'csgo',D:'cua',B:'giuong',R:'rg',T:'ban',C:'ghe',f:'fence',H:'duoc'};
function nmCells(T){const out=[];T.t.forEach((row,y)=>[...row].forEach((c,x)=>{if(c!=='.')out.push([x,y,c])}));return out}
function nmCost(T){const A={};const add=k=>{for(const[id,n]of Object.entries(NM_PC[k]||{}))A[id]=(A[id]||0)+n};
 for(const[,,c]of nmCells(T)){if(c==='#')add(T.w);else if(c==='_'||c==='=')add(c==='='?'P':T.fl);else{add(NM_OBJ[c]);if(T.fl&&'BRTCH'.includes(c))add(T.fl)}}
 for(const k in A)A[k]=Math.ceil(A[k]);return A}
const nmCan=T=>Object.entries(nmCost(T)).every(([id,n])=>countItem(id)>=n);
const NMPV={};
function nmPrev(T){if(NMPV[T.id])return NMPV[T.id];const s=5,w=T.t[0].length,h=T.t.length;const[c,x]=mkCv(9*s,6*s);const ox=(9-w)*s/2,oy=(6-h)*s/2;
 const col={'#':{tgo:'#a8743e',tgach:'#b4503a',tuong:'#8a8a90'}[T.w],K:'#8ac8e8',D:'#6a3a1e',_:'#d8b07a','=':'#b8b4aa',B:'#c84a4a',R:'#8a5a2a',T:'#a06a3a',C:'#b88050',f:'#c89a5a',H:'#ffb030'};
 T.t.forEach((row,y)=>[...row].forEach((ch,xx)=>{if(ch==='.')return;if('BRTCH'.includes(ch)&&T.fl){x.fillStyle=T.fl==='P'?'#b8b4aa':'#d8b07a';x.fillRect(ox+xx*s,oy+y*s,s,s)}
  x.fillStyle=col[ch]||'#888';const p='BRTCH'.includes(ch)?1:0;x.fillRect(ox+xx*s+p,oy+y*s+p,s-p*2,s-p*2)}));return NMPV[T.id]=c.toDataURL()}

// ---- đặt
const NMP={t:null};
function nmOrigin(T){return[Math.floor(S.px)-Math.floor(T.t[0].length/2),Math.floor(S.py-.2)-T.t.length]}
// cỏ dại, sỏi, cành khô, rau dại mọc sẵn: dựng nhà thì dọn luôn
const nmClear=o=>o&&!o.pl&&(['weed','stone','branch'].includes(o.k)||!SOLID_OBJ[o.k]&&!['crop','muong','co','cayn'].includes(o.k));
function nmTileOk(m,x,y){const k=key(x,y),t=m.get(x,y);if(!['G','D','R','S','P','O'].includes(t)||m.obj[k]&&!nmClear(m.obj[k])||m.soil[k]||m.solidB.has(k)||m.spots.some(s=>s.x===x&&s.y===y))return false;
 if(typeof NET!=='undefined'&&NET.on){const C=WC.get((x>>4)+','+(y>>4));if(!C||!C.ld){NET.want.add((x>>4)+','+(y>>4));return false}const c=netOwner(x,y);if(c&&c.owner!==NET.user.id)return false}return true}
function nmCheck(){const T=NMP.t,m=curMap();if(!T||!m||!m.wild)return null;const[ox,oy]=nmOrigin(T);return nmCells(T).map(([x,y,c])=>[ox+x,oy+y,c,nmTileOk(m,ox+x,oy+y)])}
function nmStart(id){const T=NM.find(q=>q.id===id);if(!T)return;if(S.map!=='hoang'){toast('Nhà mẫu dựng ở Miền Hoang.');return}if(!nmCan(T)){toast('Chưa đủ vật liệu.');return}
 NMP.t=T;ui.close();nmBar();toast('Đi tới chỗ muốn dựng: ô xanh là được, đỏ là vướng.')}
function nmCancel(){NMP.t=null;nmBar()}
function nmBuild(){const T=NMP.t,L=nmCheck();if(!T||!L)return nmCancel();if(L.some(c=>!c[3])){toast('Còn ô đỏ bị vướng, dời chỗ khác.');sfx('no');return}
 if(!nmCan(T)){toast('Chưa đủ vật liệu.');return nmCancel()}const m=curMap();for(const[id,n]of Object.entries(nmCost(T)))takeItem(id,n);let walls=0;
 for(const[x,y,c]of L){const k=key(x,y);delete m.deco[k];if(nmClear(m.obj[k]))delete m.obj[k];
  if(c==='_'||c==='=')m.set(x,y,c==='='?'P':T.fl);else{if(T.fl&&'BRTCH'.includes(c))m.set(x,y,T.fl);const ok=c==='#'?T.w:NM_OBJ[c];m.obj[k]={k:ok,pl:1,v:Math.random()*5|0};if(ok==='rg')m.obj[k].it=new Array(9).fill(null);if(c==='#'||c==='K')walls++}
  if(typeof chunkDirty==='function')chunkDirty(m,x,y)}
 S.st.wall=(S.st.wall||0)+walls;S.st.nhamau=(S.st.nhamau||0)+1;NMP.t=null;nmBar();sfx('lv');G.shake=.2;toast('Đã dựng '+T.n+'!','lv');save()}
function nmBar(){let b=$('#nmb');if(!NMP.t){if(b)b.remove();return}
 if(!b){b=document.createElement('div');b.id='nmb';b.style.cssText='position:fixed;bottom:calc(96px + env(safe-area-inset-bottom));left:50%;transform:translateX(-50%);z-index:6;display:flex;gap:6px;align-items:center;background:#f4e4c8;border:2px solid #3a1e0c;padding:3px 4px 3px 10px;font:bold 13px sans-serif;color:#3a1e0c;white-space:nowrap';
  document.body.appendChild(b);b.onclick=e=>{const t=e.target.closest('button');if(!t)return;sfx('ui');t.dataset.nm==='ok'?nmBuild():nmCancel()}}
 b.innerHTML=`<span>${esc(NMP.t.n)}</span><button class="sb" data-nm="ok">Dựng</button><button class="sb alt" data-nm="x">Thôi</button>`}
{const f=update;update=function(dt){f(dt);if(NMP.t&&(S.map!=='hoang'||mode!=='play'))nmCancel()}}
{const f=extraDraw;extraDraw=function(D,m){f(D,m);if(!NMP.t||!m.wild)return;const L=nmCheck();if(!L)return;
 D.push([1e9,9,x=>{for(const[a,b,c,ok]of L){x.fillStyle=ok?'rgba(90,220,110,.38)':'rgba(240,70,60,.45)';x.fillRect(a*16+1,b*16+1,14,14);
  if(c!=='_'&&c!=='='){x.fillStyle=ok?'rgba(40,120,60,.7)':'rgba(140,30,20,.7)';x.fillRect(a*16+5,b*16+5,6,6)}}}])}}

// ---- bảng thiết kế: tab Nhà mẫu (tab 5)
PANELS.nhamau=()=>{const per=4,np=Math.ceil(NM.length/per);NMP.pg=Math.min(NMP.pg||0,np-1);
 const L=NM.slice(NMP.pg*per,NMP.pg*per+per).map(T=>{const can=nmCan(T);return`<div class="rc"><img src="${nmPrev(T)}" alt="" style="width:54px;height:36px;image-rendering:pixelated"><div><b>${esc(T.n)}</b><div>${needHTML(nmCost(T))}</div></div><button class="sb" data-nmk="${T.id}" ${can?'':'disabled'}>Dựng</button></div>`}).join('');
 const pg=np>1?`<div class="row c"><button class="sb alt" data-nmpg="-1" ${NMP.pg?'':'disabled'}>Trước</button><span class="dim">${NMP.pg+1}/${np}</span><button class="sb alt" data-nmpg="1" ${NMP.pg<np-1?'':'disabled'}>Sau</button></div>`:'';
 return['Nhà mẫu',`<div class="cols ck">${L}</div>${pg}`,1]};
$('#pn').addEventListener('click',e=>{const t=e.target.closest('button');if(!t)return;const d=t.dataset;
 if(d.nmpg&&PN==='nhamau'){NMP.pg=Math.max(0,(NMP.pg||0)+(+d.nmpg));ui.draw();return}
 if(d.nmk&&PN==='nhamau'){nmStart(d.nmk);return}
 if('nmopen' in d){NMP.pg=0;ui.open('nhamau')}});
// nút mở trong tab Khối xây
{const f=PANELS.build;PANELS.build=()=>{const r=f();if(PNtab===4)r[1]=r[1].replace(/<p class="dim">[^<]*<\/p>$/,'<div class="row c" style="margin:2px 0 0"><button class="sb" data-nmopen style="padding:2px 10px">Nhà mẫu có sẵn</button><span class="dim">Đặt như hạt giống. Rìu gỡ khối.</span></div>');return r}}
GOALS.push({k:'nhamau',n:'Dựng một căn nhà mẫu ở Miền Hoang',t:s=>s.st&&s.st.nhamau>=1});
