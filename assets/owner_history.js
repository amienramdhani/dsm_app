/* DSM Riwayat pemilik dealer (P4) — panel Admin, baca-saja.
   Periode terkunci dibaca dari foto yang disimpan saat kunci periode; periode belum dikunci dari data terkini. */
(function(){
'use strict';
const E=s=>(typeof esc==='function'?esc(s):String(s??'').replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c])));
const css=`html body .ohWrap .ohBtn,html body #mbody .ohRs .ohBtn{display:inline-flex;align-items:center;justify-content:center;height:32px!important;min-width:32px;padding:0 14px!important;border-radius:6px!important;border:1px solid #c6ced8!important;background:#fff!important;background-image:none!important;box-shadow:none!important;color:#0b4f8a!important;font:800 11px Inter,system-ui,sans-serif!important;letter-spacing:.3px;text-transform:uppercase!important;cursor:pointer;white-space:nowrap}html body .ohWrap .ohBtn.pri,html body #mbody .ohRs .ohBtn.pri{background:#0b5cad!important;border-color:#0b5cad!important;color:#fff!important}html body .ohWrap .ohBtn:disabled,html body #mbody .ohRs .ohBtn:disabled{opacity:.45;cursor:default}.ohBar{padding:8px 0;flex-wrap:wrap}.ohTools>label>*{min-width:0;max-width:100%}.ohPager .ohBtn{padding:0 12px!important}html body #mbody .ohRs table th,html body #mbody .ohRs table td{font-family:Inter,system-ui,sans-serif!important;font-size:11px!important;line-height:1.35!important;padding:4px 8px!important}html body #mask #mbody .ohRs table.ohT thead tr th{font-family:Inter,system-ui,sans-serif!important;font-size:11px!important;font-weight:700!important;line-height:1.35!important;padding:4px 8px!important;text-transform:uppercase!important}html body #mbody .ohRs table td{font-weight:400!important}.ohWrap{display:grid;gap:10px;grid-template-columns:minmax(0,1fr)}.ohTools{display:grid;gap:8px;grid-template-columns:repeat(auto-fit,minmax(min(170px,100%),1fr))}.ohTools label{min-width:0;display:grid;gap:4px;font-size:10px;font-weight:900;color:#6b7a99;letter-spacing:.4px}
.ohTools .fi{width:100%;font:inherit;font-size:12.5px;font-weight:700;padding:9px;border-radius:12px;border:1px solid #cfe0fb;background:#f8fbff}
.ohSrc{display:inline-block;font-size:9px;font-weight:900;letter-spacing:.4px;padding:4px 9px;border-radius:999px}.ohSrc.lock{background:#e5f7ee;color:#0b7a45}.ohSrc.live{background:#fff0d6;color:#a35a00}
.ohTbl{overflow-x:auto}.ohTbl table{min-width:640px;width:100%;border-collapse:separate;border-spacing:0;font-size:11.5px;border:1px solid #e3eaf7;border-radius:14px;overflow:hidden;background:#fff}
.ohTbl th{background:linear-gradient(135deg,#1556b8,#2f80ed);color:#fff;text-align:left;padding:8px 10px;font-size:10px;letter-spacing:.5px;text-transform:uppercase}.ohTbl td{padding:8px 10px;border-top:1px solid #eef3fb;font-weight:700;vertical-align:top}.ohTbl td small{display:block;color:#6b7a99;font-weight:600;font-size:10px;margin-top:1px}
.ohBar{display:flex;gap:8px;align-items:center;margin-top:8px;font-size:11px;font-weight:700;color:#33475b}.ohBar .sp{flex:1}.ohDiff{display:block;color:#a14a14;font-size:10px;font-weight:600}.ohSame{color:#8a97a5;font-weight:600}.ohRs{font-family:Inter,system-ui,sans-serif}.ohRs table{width:100%;border-collapse:collapse;font-size:11px}.ohRs th{position:sticky;top:0;background:#E6EBF1;color:#15303F;text-align:left;font-weight:700;padding:5px 8px;border-bottom:1px solid #cbd5df;text-transform:uppercase}.ohRs td{padding:4px 8px;border-bottom:1px solid #edf1f5;font-weight:400;vertical-align:top}.ohRs .ohBox{max-height:38vh;overflow:auto;border:1px solid #dbe3ec;border-radius:6px}.ohRs .ohWarn{background:#fff8e6;border:1px solid #f0d9a0;border-radius:6px;padding:8px 10px;font-size:11px;margin:10px 0}.ohRs tr.skip td{color:#8a97a5;background:#f7f9fb}.ohRs .why{display:block;font-size:10px;color:#a14a14}.ohRs .sub{font-size:10px;color:#5b6b7a;margin:2px 0 8px}.ohRs input.fi{width:100%;height:32px;border:1px solid #cbd5df;border-radius:6px;padding:0 10px;font:12px Inter,system-ui,sans-serif}.ohRs .mf{display:flex;gap:8px;margin-top:10px}.ohMsg{border-radius:12px;padding:8px 10px;font-size:12px;font-weight:700;background:#eef5ff;color:#1d4a91}.ohMsg.bad{background:#fde8e8;color:#c62828}.ohPager{display:flex;justify-content:space-between;align-items:center;font-size:11px;font-weight:700;color:#6b7a99}`;
function mount(v){
 if(!document.getElementById('ohCss')){const s=document.createElement('style');s.id='ohCss';s.textContent=css;document.head.appendChild(s)}
 v.insertAdjacentHTML('beforeend',`<section class="panel"><div class="ph"><h3>Riwayat pemilik dealer</h3><span class="hint">Siapa pemilik dealer-brand pada periode tertentu · bulan lalu bisa dikembalikan</span></div><div class="pb"><div id="ohApp">Memuat…</div></div></section>`);
 const root=v.querySelector('#ohApp');let B=null,S={period:'',q:'',brand:'',page:1},D=null,err='',busy=false,sel=null;
 async function boot(){try{B=await rpc('apiOwnerHistoryBoot',TOKEN);S.period=B.period;shell()}catch(e){root.innerHTML=`<div class="banner bad">${E(e.message||String(e))}</div>`}}
 function shell(){
  root.innerHTML=`<div class="ohWrap"><div class="ohTools">
   <label>DEALER (KODE ATAU NAMA)<input class="fi" id="ohQ" placeholder="Ketik minimal 2 huruf…" value="${E(S.q)}" autocomplete="off"></label>
   <label>PERIODE<select class="fi" id="ohP">${B.periods.map(p=>`<option value="${E(p.period)}"${p.period===S.period?' selected':''}>${E(p.period)}${p.locked?' · dikunci':p.past?' · belum dikunci':' · berjalan'}</option>`).join('')}</select></label>
   <label>BRAND<select class="fi" id="ohB"><option value="">Semua brand</option>${B.brands.map(b=>`<option${b===S.brand?' selected':''}>${E(b)}</option>`).join('')}</select></label></div>
   <div><button type="button" class="ohBtn" id="ohX">Unduh seluruh periode (CSV)</button></div><div id="ohOut"></div></div>`;
  if(typeof window.dsmSearchable==='function'){window.dsmSearchable(root.querySelector('#ohP'),'Pilih periode');window.dsmSearchable(root.querySelector('#ohB'),'Semua brand')}
  const q=root.querySelector('#ohQ');let t=null;q.oninput=()=>{S.q=q.value;clearTimeout(t);t=setTimeout(()=>{S.page=1;load()},400)};
  root.querySelector('#ohP').onchange=e=>{S.period=e.target.value;S.page=1;load()};root.querySelector('#ohB').onchange=e=>{S.brand=e.target.value;S.page=1;load()};
  root.querySelector('#ohX').onclick=async e=>{const b=e.target;b.disabled=true;try{downloadBase64(await rpc('apiOwnerHistoryExport',TOKEN,S.period))}catch(x){err=x.message||String(x);draw()}finally{b.disabled=false}};
  draw();
 }
 async function load(){
  if(S.q.trim().length<2){D=null;err='';draw();return}
  busy=true;err='';sel=null;draw();
  try{D=await rpc('apiOwnerHistory',TOKEN,{period:S.period,q:S.q.trim(),brand:S.brand,page:S.page})}catch(e){D=null;err=e.message||String(e)}
  busy=false;draw();
 }
 function draw(){
  const o=root.querySelector('#ohOut');if(!o)return;
  if(err){o.innerHTML=`<div class="ohMsg bad">${E(err)}</div>`;return}
  if(busy){o.innerHTML='<div class="ohMsg">Memuat…</div>';return}
  if(!D){o.innerHTML='<div class="ohMsg">Ketik kode atau nama dealer untuk melihat siapa pemiliknya pada periode terpilih.</div>';return}
  const src=D.locked?`<span class="ohSrc lock">FOTO PERIODE DIKUNCI · ${E(String(D.takenAt).slice(0,10))}</span>`:(S.period<B.period?`<span class="ohSrc live">DIHITUNG ULANG DARI RIWAYAT PENUGASAN · POSISI AKHIR BULAN · JABATAN DAN REGION DATA TERKINI</span>`:`<span class="ohSrc live">DATA TERKINI · PERIODE BELUM DIKUNCI</span>`);
  const past=!!D.past;
  const key=x=>x.dealer+'|'+x.brand, diff=x=>past&&x.nowNik!==undefined&&x.nik!==x.nowNik;
  if(past&&!sel){sel=new Set(D.rows.filter(diff).map(key))}
  const rows=D.rows.map(x=>`<tr${past&&diff(x)?' style="background:#fff8e6"':''}>${past?`<td><input type="checkbox" class="ohChk" data-k="${E(key(x))}"${diff(x)?(sel.has(key(x))?' checked':''):' disabled'} aria-label="Pilih"></td>`:''}<td>${E(x.dealerNama||x.dealer)}<small>${E(x.dealer)}${x.kota?' · '+E(x.kota):''}</small></td><td>${E(x.brand)}</td><td>${E(x.nama||x.nik)}<small>${E(x.nik)}${x.atasan?' · atasan '+E(x.atasan):''}</small></td>${past?(diff(x)?`<td>${E(x.nowNama||x.nowNik||'-')}<span class="ohDiff">Berbeda dari periode ini</span></td>`:'<td class="ohSame">sama</td>'):''}<td>${E(x.role)}</td><td>${E(x.big)}<small>${E(x.region)}</small></td></tr>`).join('');
  const head=`<tr>${past?'<th style="width:28px"></th>':''}<th>Dealer</th><th>Brand</th><th>${past?'Pemilik periode ini':'Pemilik'}</th>${past?'<th>Pemilik sekarang</th>':''}<th>Jabatan</th><th>Region / Sub Region</th></tr>`;
  o.innerHTML=`<div style="margin:6px 0">${src} <span class="hint">posisi per ${E(D.asof)}</span></div>`+(D.rows.length?`<div class="ohTbl"><table><thead>${head}</thead><tbody>${rows}</tbody></table></div>`:'<div class="ohMsg">Tidak ada data pemilik untuk dealer ini pada periode tersebut.</div>')+
   (past&&D.rows.length?`<div class="ohBar"><span class="sp" id="ohCnt"></span><button type="button" class="ohBtn pri" id="ohRs">KEMBALIKAN KE PEMILIK PERIODE INI</button></div>`:'')+
   `<div class="ohPager"><span>${D.total} dealer cocok · halaman ${D.page} dari ${D.pages}</span><span><button type="button" class="ohBtn" id="ohPv"${D.page<=1?' disabled':''}>‹</button> <button type="button" class="ohBtn" id="ohNx"${D.page>=D.pages?' disabled':''}>›</button></span></div>`;
  if(past){const cnt=()=>{const c=o.querySelector('#ohCnt'),b=o.querySelector('#ohRs');if(c)c.textContent=sel.size+' dealer-brand dipilih';if(b)b.disabled=!sel.size};
   o.querySelectorAll('.ohChk').forEach(c=>c.onchange=()=>{c.checked?sel.add(c.dataset.k):sel.delete(c.dataset.k);cnt()});cnt();
   const rb=o.querySelector('#ohRs');if(rb)rb.onclick=()=>restore()}
  const pv=o.querySelector('#ohPv'),nx=o.querySelector('#ohNx');if(pv)pv.onclick=()=>{S.page--;load()};if(nx)nx.onclick=()=>{S.page++;load()};
 }
 async function restore(){
  const items=[...sel].map(k=>{const i=k.indexOf('|');return{dealer:k.slice(0,i),brand:k.slice(i+1)}});if(!items.length)return;
  const M=window.modal,CM=window.closeModal;if(typeof M!=='function')return;
  M('Kembalikan ke pemilik periode '+S.period,'<p class="hint" role="status">Memuat pratinjau… (membandingkan penugasan dengan posisi akhir bulan)</p>');
  let P;try{P=await rpc('apiOwnerRestorePreview',TOKEN,S.period,items)}catch(e){CM();if(typeof fail==='function')fail(e);return}
  const mb=document.getElementById('mbody');if(!mb)return;
  const okN=P.rows.filter(r=>r.status==='OK').length;
  const tb=P.rows.map(r=>`<tr class="${r.status==='OK'?'':'skip'}"><td>${E(r.dealer)}</td><td>${E(r.nama)}</td><td>${E(r.brand)}</td><td>${E(r.now)}</td><td>${r.status==='OK'?E(r.then):'-'}</td><td>${r.status==='OK'?(r.lost.length?r.lost.map(E).join('<br>'):'-'):'Dilewati'}${r.why?`<span class="why">${E(r.why)}</span>`:''}${r.status==='OK'&&r.lost.length>1?'<span class="why">Lebih dari satu perubahan hilang. Pastikan semuanya memang salah.</span>':''}</td></tr>`).join('');
  mb.innerHTML=`<div class="ohRs"><p class="sub">Pratinjau. Belum ada data yang berubah. ${okN} dealer-brand akan dikembalikan${P.skip?`, ${P.skip} dilewati`:''}.</p><div class="ohBox"><table class="ohT"><thead><tr><th style="font:700 11px Inter,system-ui,sans-serif!important;padding:4px 8px!important">Kode</th><th style="font:700 11px Inter,system-ui,sans-serif!important;padding:4px 8px!important">Nama dealer</th><th style="font:700 11px Inter,system-ui,sans-serif!important;padding:4px 8px!important">Brand</th><th style="font:700 11px Inter,system-ui,sans-serif!important;padding:4px 8px!important">Pemilik sekarang</th><th style="font:700 11px Inter,system-ui,sans-serif!important;padding:4px 8px!important">Kembali ke</th><th style="font:700 11px Inter,system-ui,sans-serif!important;padding:4px 8px!important">Perubahan yang hilang</th></tr></thead><tbody>${tb}</tbody></table></div><div class="ohWarn"><b>Yang ikut terjadi:</b> perubahan pemilik sesudah ${E(P.asof)} untuk dealer-brand di atas dihapus, penugasan periode itu dibuka lagi, dan data dipublish ulang. Aktual mengikuti pemilik yang dikembalikan. Target tidak ikut berpindah. Backup otomatis dibuat sebelum jalan dan tercatat di log audit; hasilnya muncul di Riwayat Transfer.</div><input class="fi" id="ohWhy" value="Salah assignment, kembali ke ${E(P.period)}." aria-label="Alasan"><div class="mf"><button type="button" class="ohBtn pri" id="ohGo"${okN?'':' disabled'}>KEMBALIKAN ${okN} DEALER-BRAND</button><button type="button" class="ohBtn" id="ohCl">TUTUP</button></div><p class="sub" id="ohSt" hidden></p></div>`;
  document.getElementById('ohCl').onclick=()=>CM();
  document.getElementById('ohGo').onclick=async()=>{
   const why=document.getElementById('ohWhy').value.trim();if(why.length<5){if(typeof fail==='function')fail(Error('Alasan minimal 5 karakter.'));return}
   const cf=typeof window.dsmConfirm==='function'?await window.dsmConfirm('Kembalikan '+okN+' dealer-brand ke pemilik periode '+P.period+'? Data dipublish ulang setelah ini.'):confirm('Lanjutkan?');if(!cf)return;
   const go=document.getElementById('ohGo'),st=document.getElementById('ohSt');go.disabled=true;go.textContent='MEMPROSES…';st.hidden=false;st.textContent='Mengembalikan pemilik dan memublikasi ulang data. Mohon tunggu, jangan tutup halaman.';
   try{const r=await rpc('apiOwnerRestoreApply',TOKEN,S.period,items,why);CM();if(typeof refresh==='function')await refresh();alert(r.restored+' dealer-brand dikembalikan.'+(r.skipped?' '+r.skipped+' dilewati.':''))}
   catch(e){go.disabled=false;go.textContent='KEMBALIKAN '+okN+' DEALER-BRAND';st.hidden=true;if(typeof fail==='function')fail(e)}
  };
 }
 boot();
}
window.dsmOwnerHistoryPanel=mount;
})();
/* ---------- CEK KESESUAIAN: dealer vs sales yang maintain (22 Des 2026, baca-saja) ----------
   Memakai gaya tabel panel Cek Region Dealer (kelas rc*). Data baru diambil saat tab ini terlihat. */
(function(){
'use strict';
const E=s=>String(s??'').replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
const K={BEDA:['SALES DI FAKTUR BEDA','Pemegang di DSM tidak sama dengan sales di file ST. Kalau sales di faktur yang benar: TRANSFER DEALER. Kalau pemegang di DSM yang benar: betulkan nama sales di file raw.'],NONAKTIF:['PEMEGANG NONAKTIF','Dealer masih order, tapi pemegangnya akun nonaktif atau tidak ada di master. Alihkan ke sales yang aktif.'],TRANSFER:['FAKTUR MASIH SALES LAMA','Dealer sudah ditransfer di DSM dan angkanya sudah masuk ke pemegang baru. Cukup minta admin faktur memakai nama sales baru.']};
const mon=p=>window.dsmMonLabel?window.dsmMonLabel(p):p,day=d=>typeof tgl==='function'&&d?tgl(d):(d||'—');
function openDealer(kode){const w=document.querySelector('.admWrap'),d=w&&w._dsmFind&&w._dsmFind('cari & edit dealer')[0];if(!d)return;w._dsmGoPanel(d);const q=document.getElementById('v6deQ');if(q){q.value=kode;document.getElementById('v6deGo')?.click()}}
window.dsmCocokPanel=function(v){
 v.insertAdjacentHTML('beforeend','<section class="panel"><div class="ph"><h3>Cek kesesuaian</h3><span class="hint">Dealer yang sales di fakturnya berbeda dari pemegang di DSM</span></div><div class="pb"><div id="ckApp"><p class="hint">Memuat…</p></div></div></section>');
 const root=v.querySelector('#ckApp');let B=null,S={kind:'BEDA',q:'',reg:'',sub:''},started=false;
 const load=async p=>{root.innerHTML='<p class="hint">⏳ Mencocokkan faktur dengan pemegang dealer…</p>';try{B=await rpc('apiDealerCocok',TOKEN,p||null);B.rows=B.rows||[];if(!B.rows.some(r=>r.kind===S.kind))S.kind=['BEDA','NONAKTIF','TRANSFER'].find(k=>B.rows.some(r=>r.kind===k))||'BEDA';frame()}catch(e){root.innerHTML=`<div class="banner bad">${E(e.message||e)}</div>`}};
 const uniq=a=>[...new Set(a.filter(Boolean))].sort(),dealers=L=>new Set(L.map(r=>r.kode)).size;
 const rows=()=>{const q=S.q.trim().toLowerCase();return B.rows.filter(r=>r.kind===S.kind&&(!S.reg||r.region===S.reg)&&(!S.sub||r.sub===S.sub)&&(!q||(r.kode+' '+r.nama+' '+r.owner+' '+r.raw+' '+r.brands.join(' ')).toLowerCase().includes(q)))};
 function frame(){
  const regs=uniq(B.rows.map(r=>r.region)),subs=uniq(B.rows.filter(r=>!S.reg||r.region===S.reg).map(r=>r.sub));if(S.sub&&!subs.includes(S.sub))S.sub='';
  const sel=(id,all,L,cur,f)=>`<select class="fi" id="${id}">${all?`<option value="">${all}</option>`:''}${L.map(x=>`<option value="${E(x)}"${x===cur?' selected':''}>${E(f?f(x):x)}</option>`).join('')}</select>`;
  root.innerHTML=`<div class="rcCards ckCards">${Object.keys(K).map(k=>`<button type="button" class="rcCard${S.kind===k?' on':''}" data-ck="${k}"><span>${K[k][0]}</span><b>${dealers(B.rows.filter(r=>r.kind===k))}</b><small>dealer</small></button>`).join('')}</div>
  <div class="rcBar"><input class="fi rcQ" id="ckQ" placeholder="Cari kode / nama dealer / sales / brand" value="${E(S.q)}">${sel('ckP','',uniq([B.period,...(B.periods||[])]).reverse(),B.period,mon)}${sel('ckR','Semua Region',regs,S.reg)}${sel('ckS','Semua Sub Region',subs,S.sub)}<span style="flex:1"></span><button type="button" class="rcBtn" id="ckX">EXPORT</button></div>
  <p class="hint ckHow">${E(K[S.kind][1])}</p><div id="ckList"></div>`;
  if(window.dsmSearchable){window.dsmSearchable(root.querySelector('#ckP'),'Pilih bulan');window.dsmSearchable(root.querySelector('#ckR'),'Semua Region');window.dsmSearchable(root.querySelector('#ckS'),'Semua Sub Region')}
  root.querySelectorAll('[data-ck]').forEach(b=>b.onclick=()=>{const y=scrollY;S.kind=b.dataset.ck;frame();scrollTo(scrollX,y)});
  root.querySelector('#ckQ').oninput=e=>{S.q=e.target.value;list()};root.querySelector('#ckP').onchange=e=>load(e.target.value);
  root.querySelector('#ckR').onchange=e=>{S.reg=e.target.value;frame()};root.querySelector('#ckS').onchange=e=>{S.sub=e.target.value;list()};
  root.querySelector('#ckX').onclick=()=>{const q=s=>'"'+String(s??'').replace(/"/g,'""')+'"',L=[['MASALAH','KODE','NAMA DEALER','REGION','SUB REGION','BRAND','NIK PEMEGANG','PEMEGANG DI DSM','NIK DI FAKTUR','SALES DI FAKTUR','UNIT','TRANSAKSI TERAKHIR'].map(q).join(',')].concat(rows().map(r=>[q(K[r.kind][0]),'="'+r.kode+'"',q(r.nama),q(r.region),q(r.sub),q(r.brands.join(' + ')),'="'+r.ownerNik+'"',q(r.owner),'="'+r.rawNik+'"',q(r.raw),r.q,q(r.last)].join(',')));const a=document.createElement('a');a.href=URL.createObjectURL(new Blob(['\ufeff'+L.join('\r\n')],{type:'text/csv;charset=utf-8'}));a.download='cek-kesesuaian-dealer-'+B.period+'.csv';document.body.appendChild(a);a.click();setTimeout(()=>{URL.revokeObjectURL(a.href);a.remove()},500)};
  list();
 }
 function list(){const L=rows(),box=root.querySelector('#ckList');if(!L.length){box.innerHTML=`<p class="rcMsg ok">✓ Tidak ada dealer untuk pilihan ini di ${E(mon(B.period))}.</p>`;return}
  const show=L.slice(0,300),raw=S.kind!=='NONAKTIF',btn=r=>`<button type="button" class="rcBtn s" data-cko="${E(r.kode)}">BUKA DEALER</button>`;
  box.innerHTML=`<div class="rcWrap"><table class="rcT ckT"><thead><tr><th>KODE</th><th>NAMA DEALER</th><th>REGION</th><th>SUB REGION</th><th>BRAND</th><th>PEMEGANG DI DSM</th>${raw?'<th>SALES DI FAKTUR</th>':''}<th class="n">UNIT</th><th>TRANSAKSI TERAKHIR</th><th></th></tr></thead><tbody>${show.map(r=>`<tr><td>${E(r.kode)}</td><td>${E(r.nama)}</td><td>${E(r.region||'—')}</td><td>${E(r.sub||'—')}</td><td>${E(r.brands.join(', '))}</td><td>${E(r.owner)}<small>${E(r.ownerNik)}</small></td>${raw?`<td>${E(r.raw)}<small>${E(r.rawNik)}${r.rawSub?' · '+E(r.rawSub):''}</small></td>`:''}<td class="n">${r.q}</td><td>${E(day(r.last))}</td><td>${btn(r)}</td></tr>`).join('')}</tbody></table></div>
  <div class="rcCardsM">${show.map(r=>`<div class="rcM"><b>${E(r.kode)} · ${E(r.nama)}</b><small>${E(r.region||'—')} · ${E(r.sub||'—')}</small><div class="rcKv"><span>Brand</span><div>${E(r.brands.join(', '))}</div><span>Pemegang</span><div>${E(r.owner)}</div>${raw?`<span>Faktur</span><div>${E(r.raw)}</div>`:''}<span>Unit</span><div>${r.q} · ${E(day(r.last))}</div></div>${btn(r)}</div>`).join('')}</div>${L.length>show.length?`<p class="hint">Menampilkan ${show.length} dari ${L.length}. Perjelas filter, atau EXPORT untuk semuanya.</p>`:''}`;
  box.querySelectorAll('[data-cko]').forEach(b=>b.onclick=()=>openDealer(b.dataset.cko))}
 const io=new IntersectionObserver(es=>{if(!started&&es.some(e=>e.isIntersecting)){started=true;io.disconnect();load()}});io.observe(root);
};
})();
