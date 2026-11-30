/* DSM Wilayah tambahan per orang (2026-11-28) — panel Admin & Super Admin.
   Sales/ASM boleh memegang region selain wilayah utama; penjualannya di region itu tidak dihitung "luar area". */
(function(){
'use strict';
const E=s=>(typeof esc==='function'?esc(s):String(s??'').replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c])));
const T=d=>{if(!d)return '—';try{return new Date(d+'T00:00:00').toLocaleDateString('id-ID',{day:'2-digit',month:'short',year:'numeric'})}catch(e){return d}};
const css=`.xrT{width:100%;border-collapse:collapse;font-size:11px}.xrT th{background:#E6EBF1!important;color:#15303F!important;padding:6px 8px;text-align:left;border:1px solid #D3DBE5;white-space:nowrap;font-size:10px}.xrT td{padding:4px 8px;border:1px solid #E5EAF0;vertical-align:middle}.xrT small{display:block;color:#6B7C8C;font-size:9.5px}
.xrF{display:grid;gap:8px;grid-template-columns:repeat(auto-fit,minmax(180px,1fr));margin-top:10px;align-items:end}.xrF label{display:grid;gap:4px;font-size:10px;font-weight:800;color:#5A6B7B}.xrF .fi{width:100%}
.xrTag{font-size:9.5px;font-weight:800;padding:1px 6px;border-radius:4px}.xrTag.on{background:#E3F4EE;color:#0E7C6B}.xrTag.off{background:#EEF1F6;color:#5A6785}.xrMsg{margin-top:8px;font-size:11.5px;font-weight:700}.xrMsg.bad{color:#B42318}.xrMsg.ok{color:#0E7C6B}`;
function mount(v){
 if(!document.getElementById('xrCss')){const s=document.createElement('style');s.id='xrCss';s.textContent=css;document.head.appendChild(s);}
 v.insertAdjacentHTML('beforeend',`<section class="panel"><div class="ph"><h3>Wilayah tambahan</h3><span class="hint">Sales/ASM yang memegang lebih dari satu region. Penjualannya di region tambahan tidak dihitung "luar area". Wilayah utama, atasan, dan KPI tidak berubah.</span></div><div class="pb"><div id="xrApp">Memuat…</div></div></section>`);
 const root=v.querySelector('#xrApp');let B=null,msg=null;
 const reload=async()=>{try{B=await rpc('apiExtraRegionBoot',TOKEN);draw();}catch(e){root.innerHTML=`<div class="banner bad">${E(e.message||String(e))}</div>`;}};
 function draw(){
  const cur=B.rows.filter(r=>r.active&&(!r.to||r.to>B.today)),hist=B.rows.filter(r=>!cur.includes(r));
  const row=(r,act)=>`<tr><td><b>${E(r.nama)}</b><small>${E(r.nik)}</small></td><td><b>${E(r.region)}</b></td><td>${T(r.from)}</td><td>${r.to?T(r.to):(r.active?'— (masih berlaku)':'dibatalkan')}</td><td>${E(r.reason)}</td><td>${E(r.actor)}<small>${E(r.at)}</small></td><td>${act?`<button type="button" class="chip" data-xr-end="${r.id}">Akhiri</button>`:`<span class="xrTag off">${r.active?'BERAKHIR':'DIBATALKAN'}</span>`}</td></tr>`;
  const head='<tr><th>NAMA</th><th>WILAYAH TAMBAHAN</th><th>BERLAKU DARI</th><th>SAMPAI</th><th>ALASAN</th><th>DIATUR OLEH</th><th></th></tr>';
  root.innerHTML=`<div class="table-scroll"><table class="xrT">${head}${cur.map(r=>row(r,true)).join('')||'<tr><td colspan="7" class="hint">Belum ada wilayah tambahan.</td></tr>'}</table></div>
  <div class="xrF"><label>SALES / ASM<select class="fi" id="xrNik"><option value="">Pilih orang…</option>${B.candidates.map(c=>`<option value="${E(c.nik)}">${E(c.nama)} · ${E(c.role)} · ${E(c.wilayah||'-')}</option>`).join('')}</select></label>
  <label>REGION TAMBAHAN<select class="fi" id="xrReg"><option value="">Pilih region…</option>${B.regions.map(r=>`<option>${E(r)}</option>`).join('')}</select></label>
  <label>BERLAKU DARI<input class="fi" type="date" id="xrFrom" value="${E(B.today)}"></label>
  <label>ALASAN<input class="fi" id="xrWhy" maxlength="500" placeholder="Mis. pegang dealer Sulsel"></label>
  <button type="button" class="chip primary" id="xrAdd">＋ TAMBAH WILAYAH</button></div>
  ${msg?`<div class="xrMsg ${msg.t}">${E(msg.m)}</div>`:''}
  ${hist.length?`<details style="margin-top:10px"><summary class="hint">Riwayat (${hist.length})</summary><div class="table-scroll"><table class="xrT">${head}${hist.map(r=>row(r,false)).join('')}</table></div></details>`:''}`;
  {const ns=root.querySelector('#xrNik');if(ns&&typeof window.dsmPersonSelect==='function')window.dsmPersonSelect(ns,{title:'Pilih Sales / ASM',ph:'Pilih orang…'});}
  root.querySelector('#xrAdd').onclick=async e=>{e.target.disabled=true;try{await rpc('apiExtraRegionSave',TOKEN,{nik:$('xrNik').value,region:$('xrReg').value,from:$('xrFrom').value,reason:$('xrWhy').value.trim()});msg={t:'ok',m:'Wilayah tambahan tersimpan.'};await reload();}catch(err){msg={t:'bad',m:err.message||String(err)};draw();}};
  root.querySelectorAll('[data-xr-end]').forEach(b=>b.onclick=async()=>{const to=prompt('Berakhir mulai tanggal (YYYY-MM-DD). Penjualan pada tanggal ini dan sesudahnya kembali dihitung luar area:',B.today);if(!to)return;b.disabled=true;try{await rpc('apiExtraRegionEnd',TOKEN,+b.dataset.xrEnd,to.trim());msg={t:'ok',m:'Wilayah tambahan diakhiri.'};await reload();}catch(err){msg={t:'bad',m:err.message||String(err)};draw();}});
 }
 reload();
}
window.dsmExtraRegionPanel=mount;
})();
