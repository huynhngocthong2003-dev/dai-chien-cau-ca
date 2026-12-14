// ================= THẦN THOẠI · LỘ TRÌNH CẢNH GIỚI =================
// Sau khi tiếp nhận chức nghiệp ẩn, người chơi tích Thần Hồn (hạ quái khi đang mang chức Thần Thoại)
// và đột phá qua 5 cảnh giới. Cảnh III chọn một trong hai Đạo riêng của từng chức.
const MYG_C=[null,
 {n:'Sơ Tỉnh',lv:0,p:0,b:'Vừa thức tỉnh'},
 {n:'Khai Mạch',lv:60,p:1200,b:'+8% công · +8% máu · hồi chiêu −8%'},
 {n:'Đạo Tâm',lv:80,p:4000,b:'Chọn một Đạo'},
 {n:'Thần Uy',lv:100,p:10000,b:'Sát thương +15% · Nộ tích nhanh hơn 30%'},
 {n:'Viên Mãn',lv:130,p:25000,b:'+12% công · +12% máu · sát thương +10%'}];
const MYG_D={
 thanky:[{n:'Đạo Thánh Kiếm',b:'+15% công · +6% chí mạng',st:{atk:.15,crit:.06}},{n:'Đạo Hộ Thế',b:'+22% máu · +6% thủ · hồi máu',st:{hp:.22,def:.06,regen:.004}}],
 tinhha:[{n:'Đạo Lưu Tinh',b:'+15% công · +8% chí mạng',st:{atk:.15,crit:.08}},{n:'Đạo Thiên Nhãn',b:'Hồi chiêu −10% · +10% tốc chạy · +8% máu',st:{cdr:.1,spd:.1,hp:.08}}],
 honghoang:[{n:'Đạo Cuồng Chiến',b:'+18% công · +4% chí mạng',st:{atk:.18,crit:.04}},{n:'Đạo Bất Động',b:'+25% máu · +6% thủ',st:{hp:.25,def:.06}}],
 voanh:[{n:'Đạo Tuyệt Sát',b:'+14% công · +10% chí mạng',st:{atk:.14,crit:.1}},{n:'Đạo Phiêu Ảnh',b:'+12% tốc chạy · hồi chiêu −10% · +10% máu',st:{spd:.12,cdr:.1,hp:.1}}],
 khainguyen:[{n:'Đạo Hủy Diệt',b:'+18% công · +5% chí mạng',st:{atk:.18,crit:.05}},{n:'Đạo Vạn Pháp',b:'Hồi chiêu −14% · +10% máu',st:{cdr:.14,hp:.1}}],
 sinhtu:[{n:'Đạo Tử Thần',b:'+16% công · +5% chí mạng',st:{atk:.16,crit:.05}},{n:'Đạo Trường Sinh',b:'+20% máu · hồi máu mạnh',st:{hp:.2,regen:.008}}]};
const mygS=()=>{S.myg=S.myg||{};const g=S.myg,k=S.myth||'_';g[k]=g[k]||{p:0,c:1,dao:-1};return g[k]};
const mygOf=k=>(S.myg&&S.myg[k])||{p:0,c:1,dao:-1};
function mygCan(g){const N=MYG_C[g.c+1];return !!N&&g.p>=N.p&&S.lv>=N.lv}
function mygGain(n){const M=myOn();if(!M||!n)return;const g=mygS(),had=mygCan(g);g.p+=n;if(!had&&mygCan(g)){later(.6,()=>{callout('THẦN HỒN ĐÃ ĐỦ · ĐỘT PHÁ '+MYG_C[g.c+1].n.toUpperCase(),M.col,P.x,P.y-150,1);sfx('ting')})}}
function mygUp(dao){const M=myOn();if(!M)return;const g=mygS();if(!mygCan(g))return;const N=g.c+1;if(N===3){if(dao!==0&&dao!==1)return;g.dao=dao}g.c=N;
 if(typeof refresh==='function')refresh();P.hp=D.hp;P.mp=D.mp;G.shake=14;fx('pillar',P.x,P.y,{col:M.col,d:1.3,r:80});ring(P.x,P.y,240,M.col);ring(P.x,P.y,160,M.c2);sparkRise(P.x,P.y,M.col,40);sfx('ult');
 const nm=MYG_C[N].n+(N===3?' · '+MYG_D[M.k][dao].n:'');later(.4,()=>ui.sys('<span class="enc">▓▓ ĐỘT PHÁ THẦN THOẠI ▓▓</span><br><b style="color:'+M.col+'">'+esc(M.n)+' · '+esc(nm)+'</b>',esc(N===3?MYG_D[M.k][dao].b:MYG_C[N].b),'secret'));save()}

// ---- chỉ số ----
{const _d=derive;derive=function(){const d=_d();const M=myOn();if(!M)return d;const g=mygOf(M.k),c=g.c;
 let atk=0,hp=0;if(c>=2){atk+=.08;hp+=.08;d.cdr=Math.min(.55,d.cdr+.08)}if(c>=5){atk+=.12;hp+=.12}
 if(c>=3&&g.dao>=0){const t=MYG_D[M.k][g.dao].st;atk+=t.atk||0;hp+=t.hp||0;if(t.def)d.def=Math.min(.75,d.def+t.def);if(t.crit)d.crit=Math.min(.85,d.crit+t.crit);if(t.cdr)d.cdr=Math.min(.55,d.cdr+t.cdr);if(t.spd)d.spd+=t.spd;if(t.regen)d.sk.regen=(d.sk.regen||0)+t.regen}
 d.hp=Math.round(d.hp*(1+hp));d.atk=Math.round(d.atk*(1+atk));return d}}
// ---- sát thương & Nộ (Thần Uy, Viên Mãn) ----
{const _f=dmgFoe;dmgFoe=function(f,mul,o){const M=myOn();if(!M||(o&&(o.pet||o.av)))return _f.apply(this,arguments);const c=mygOf(M.k).c;if(c<4)return _f.apply(this,arguments);
 const k=1+(c>=4?.15:0)+(c>=5?.1:0),r0=P.rage;const a=[...arguments];a[1]=mul*k;const r=_f.apply(this,a);if(P.rage>r0)P.rage=Math.min(100,P.rage+(P.rage-r0)*.3);return r}}
// ---- tích Thần Hồn ----
{const _k=killFoe;killFoe=function(f){const r=_k.apply(this,arguments);try{if(myOn()&&f&&f.type!=='dummy'&&f.type!=='ghost'&&!f.mir){const F=FOES[f.type]||{};mygGain(f.hb?80:F.boss?40:f.elite?4:1)}}catch(e){}return r}}
// ---- tên chức hiện cảnh giới ----
if(typeof clsN==='function'){const _c=clsN;clsN=function(){const M=myOn();const n=_c();if(!M)return n;const c=mygOf(M.k).c;return c>=5?n+' · Viên Mãn':n}}

// ---- thẻ Chuyển Chức: dải cảnh giới ----
if(typeof EXTRA_P!=='undefined'&&EXTRA_P.job){const _j=EXTRA_P.job;EXTRA_P.job=function(){const h=_j();const M=MYJ[myBase()];if(!M||!myS().ok[M.k]||S.myth!==M.k)return h;
 const g=mygS(),N=MYG_C[g.c+1],D2=MYG_D[M.k];
 const pips=MYG_C.slice(1).map((s,i)=>`<span class="${i+1<=g.c?'on':''}${i+1===g.c?' cur':''}">${esc(s.n)}</span>`).join('');
 const info=[...MYG_C.slice(2).map(s=>s.n+' (Lv'+s.lv+', '+s.p.toLocaleString('vi-VN')+' Thần Hồn): '+(s.n==='Đạo Tâm'?D2.map(d=>d.n+' '+d.b).join(' / '):s.b)),'Thần Hồn: hạ quái +1, tinh anh +4, trùm +40, Ẩn Vương +80'].join(' · ');
 let act='';
 if(!N)act=`<em class="mygok">Đã viên mãn</em>`;
 else{const pc=Math.min(1,g.p/N.p);const ok=mygCan(g);
  act=`<div class="mygb"><i style="width:${(pc*100).toFixed(1)}%"></i><u>Thần Hồn ${Math.min(g.p,N.p).toLocaleString('vi-VN')}/${N.p.toLocaleString('vi-VN')}${S.lv<N.lv?' · cần Lv'+N.lv:''}</u></div>`+
   (g.c===2?`<div class="mygd">${D2.map((d,i)=>`<button class="sbtn${ok?'':' off'}" data-mygd="${i}" ${ok?'':'disabled'} title="${esc(d.b)}">${esc(d.n)}</button>`).join('')}</div>`
   :`<button class="sbtn${ok?'':' off'}" data-mygu="1" ${ok?'':'disabled'}>Đột phá ${esc(N.n)}</button>`)}
 const dao=g.dao>=0?` · <b class="mygdn">${esc(D2[g.dao].n)}</b>`:'';
 const strip=`<div class="mygs mygr" style="--mc:${M.col};--mc2:${M.c2}"><span class="mygt">Cảnh ${['','I','II','III','IV','V'][g.c]}${dao}</span><div class="mygp">${pips}</div>${act}<small>${esc(info)}</small></div>`;
 const b=h.indexOf('data-myt="1"'),e=b<0?-1:h.indexOf('</button>',b)+9;
 return e>8?h.slice(0,e)+strip+h.slice(e):strip+h}}
$('#sysc').addEventListener('click',e=>{const b=e.target.closest('[data-mygu],[data-mygd]');if(!b||sysTab!=='job')return;e.stopPropagation();
 mygUp(b.dataset.mygd!=null?+b.dataset.mygd:undefined);if(typeof buildSkills==='function')buildSkills();if(typeof renderSys==='function'&&mode==='sys')renderSys()},true);
(()=>{const st=document.createElement('style');st.textContent=`
.mycard .mygs{grid-column:1/-1;padding-top:6px;border-top:1px solid color-mix(in srgb,var(--mc) 40%,transparent)}
.mygp{display:flex;gap:3px;width:min(360px,38%)}.mygp span{flex:1;white-space:nowrap;text-align:center;font:700 10px 'Be Vietnam Pro';padding:2px 0;border-radius:6px;background:rgba(255,255,255,.06);color:#8890a8}
.mygp span.on{background:color-mix(in srgb,var(--mc) 35%,#0a0c18);color:#fff}.mygp span.cur{box-shadow:0 0 0 1px var(--mc2),0 0 8px var(--mc)}
.mygr{display:flex;align-items:center;gap:8px}.mygt{font:800 12px 'Be Vietnam Pro';color:var(--mc2);white-space:nowrap}.mygdn{color:var(--mc)}
.mygb{position:relative;flex:1;min-width:110px;height:16px;border-radius:8px;background:rgba(255,255,255,.08);overflow:hidden}
.mygb i{position:absolute;inset:0 auto 0 0;background:linear-gradient(90deg,var(--mc),var(--mc2))}
.mygb u{position:relative;display:block;text-align:center;font:700 10px/16px 'Be Vietnam Pro';color:#fff;text-decoration:none;text-shadow:0 0 3px #000;white-space:nowrap;overflow:hidden}
.mygs .sbtn{padding:3px 10px;font-size:11px;white-space:nowrap}.mygs .sbtn.off{opacity:.45}.mygd{display:flex;gap:4px}
.mygok{font:800 12px 'Be Vietnam Pro';color:var(--mc);font-style:normal;flex:1}`;document.head.appendChild(st)})();
