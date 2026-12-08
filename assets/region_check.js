/* DSM Cek Region Dealer (2026-12-08) — panel Admin & Super Admin, grup REGION.
   Mockup: doc/mockup/2026-12-08/dsm-cek-region-dealer-v3.html. Hanya menampilkan dealer yang region master / default / sales-nya
   tidak sejalan. Admin boleh melihat; tombol PERBAIKI hanya aktif untuk Super Admin.
   Perbaikan memakai fitur yang sudah ada: wilayah tambahan (disimpan langsung dari sini) dan form dealer (koreksi/pindah region, ganti sales). */
(function(){
'use strict';
const E=s=>(typeof esc==='function'?esc(s):String(s??'').replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c])));
const TAG={MASTER_BEDA:['Master ≠ default','r'],DEFAULT_LUAR_SALES:['Default di luar region sales','r'],DUGAAN_KOTA:['Dugaan kota','y']};
const CHIPS=[['','Semua'],['MASTER_BEDA','Master ≠ default'],['DEFAULT_LUAR_SALES','Default di luar region sales'],['DUGAAN_KOTA','Dugaan dari kota']];
const css=`.rcCards{display:grid;grid-template-columns:repeat(4,1fr);gap:8px;margin:2px 0 10px}.rcCard{background:#E8F7F1;border-radius:8px;padding:8px 10px;border-left:4px solid #12866A}.rcCard span{display:block;font-size:10px;font-weight:700;text-transform:uppercase;color:#33475B}.rcCard b{font-size:18px;font-weight:700;color:#1F2D3D;font-variant-numeric:tabular-nums}
.rcBar{display:flex;gap:6px;flex-wrap:wrap;align-items:center;margin-bottom:10px}.rcBar .fi{height:32px;min-width:150px}.rcBar .rcQ{min-width:230px}
.rcChip,.rcBtn{height:30px;border:1px solid #C6CED8;border-radius:6px;background:#fff;color:#33475B;padding:0 11px;font:700 11px Inter,system-ui,sans-serif;text-transform:uppercase;cursor:pointer}.rcChip.on{background:#E6EBF1;border-color:#33475B;color:#1F2D3D}.rcBtn.p{background:#10394E;border-color:#10394E;color:#fff}.rcBtn.s{height:26px;padding:0 9px}.rcBtn:disabled{opacity:.45;cursor:not-allowed}
.rcFbtn{display:none;width:100%;border:0;border-radius:8px;height:36px;background:linear-gradient(90deg,#FFB020,#F07A0C);color:#fff;font:700 12px Inter,system-ui,sans-serif;text-transform:uppercase;margin-bottom:8px}
.rcWrap{overflow:auto;max-height:min(68vh,720px);border:1px solid #D5DCE4;border-radius:8px}.rcT{border-collapse:collapse;width:100%;font-size:11px;font-family:Inter,system-ui,sans-serif}.rcT th{background:#E6EBF1!important;color:#1F2D3D!important;text-align:left;font-weight:700;font-size:11px;padding:6px 9px;border:1px solid #D5DCE4;position:sticky;top:0;z-index:2;white-space:nowrap}.rcT td{padding:5px 9px;border:1px solid #E2E8EF;vertical-align:top;white-space:nowrap;font-variant-numeric:tabular-nums;font-weight:400}.rcT td small{display:block;color:#6B7C8D;font-size:9.5px}.rcBad{color:#B42318}
.rcPill{display:inline-block;font:700 9.5px Inter,system-ui,sans-serif;border-radius:4px;padding:2px 6px;text-transform:uppercase;white-space:nowrap;margin:1px 3px 1px 0}.rcPill.r{background:#FEE2E2;color:#991B1B}.rcPill.y{background:#FEF3C7;color:#92400E}
.rcCardsM{display:none}.rcM{border:1px solid #D5DCE4;border-left:4px solid #D2453F;border-radius:8px;padding:8px 10px;margin-bottom:8px;background:#fff}.rcM.y{border-left-color:#F0A400}.rcM b{font-size:12px}.rcM small{display:block;color:#6B7C8D;font-size:10px}.rcKv{display:grid;grid-template-columns:auto 1fr;gap:2px 8px;margin:6px 0;font-size:11px}.rcKv span{color:#6B7C8D;font-size:10px;text-transform:uppercase;font-weight:700}
.rcMsg{margin:6px 0;font-size:11.5px;font-weight:700}.rcMsg.ok{color:#0E7C6B}.rcMsg.bad{color:#B42318}
.rcOv{position:fixed;inset:0;background:rgba(15,30,45,.45);z-index:9000;display:flex;align-items:center;justify-content:center;padding:12px}.rcSheet{background:#fff;border-radius:12px;padding:14px;width:480px;max-width:100%;max-height:92vh;overflow:auto;box-shadow:0 8px 28px rgba(0,0,0,.25);font-family:Inter,system-ui,sans-serif}.rcSheet h3{margin:0 0 2px;font-size:13px;font-weight:700;text-transform:uppercase;color:#33475B}.rcSheet .rcSub{color:#6B7C8D;font-size:11.5px;margin:0 0 8px}.rcWhy{background:#F6F8FB;border-radius:6px;padding:6px 8px;font-size:11px;line-height:1.4}
.rcOpt{display:flex;gap:8px;border:1px solid #C6CED8;border-radius:8px;padding:8px 10px;margin-top:6px;background:#fff;cursor:pointer}.rcOpt.on{border-color:#10394E;background:#EEF3F8}.rcOpt b{font-size:12px;display:block;font-weight:700}.rcOpt small{color:#6B7C8D;font-size:10.5px;display:block;margin-top:2px}.rcRec{background:#DCFCE7;color:#166534;font-size:9px;font-weight:800;border-radius:4px;padding:1px 5px;margin-left:6px}
.rcLbl{font-size:10.5px;font-weight:700;text-transform:uppercase;color:#33475B;margin:10px 0 4px}.rcIn{width:100%;height:32px;border:1px solid #C6CED8;border-radius:6px;padding:0 10px;font:12px Inter,system-ui,sans-serif}.rcTa{width:100%;height:56px;border:1px solid #C6CED8;border-radius:6px;padding:6px 10px;font:12px Inter,system-ui,sans-serif}.rcAct{display:flex;gap:8px;justify-content:flex-end;margin-top:10px}
@media(max-width:720px){.rcCards{grid-template-columns:repeat(2,1fr)}.rcFbtn{display:block}.rcBar.rcHide{display:none}.rcBar .fi,.rcBar .rcQ{min-width:0;flex:1 1 100%}.rcWrap{display:none}.rcCardsM{display:block}.rcOv{align-items:flex-end;padding:0}.rcSheet{width:100%;border-radius:14px 14px 0 0}}`;

/* buka form dealer yang sudah ada (panel "Cari & edit dealer") langsung di dealer ini */
function openForm(uniq){
 const d=[...document.querySelectorAll('details.adminFeature')].find(x=>/cari & edit dealer/i.test(x.dataset.feature||''));
 if(!d){alert('Panel "Cari & edit dealer" tidak ditemukan. Buka lewat Admin › Dealer.');return;}
 let w=d;while(w&&!w._dsmGoPanel)w=w.parentElement;
 if(w&&w._dsmGoPanel)w._dsmGoPanel(d);else d.open=true;
 const q=document.getElementById('v6deQ');if(q)q.value=uniq;
 try{if(typeof v6DeOpen==='function')v6DeOpen(uniq);}catch(e){}
 setTimeout(()=>{const b=document.getElementById('v6deBox')||d;b.scrollIntoView({behavior:'smooth',block:'start'});},150);
}

function mount(v){
 if(!document.getElementById('rcCss')){const s=document.createElement('style');s.id='rcCss';s.textContent=css;document.head.appendChild(s);}
 v.insertAdjacentHTML('beforeend',`<section class="panel"><div class="ph" style="display:block!important"><h3>Cek Region Dealer</h3><span class="hint" style="display:block!important;margin:2px 0 0!important;text-align:left!important">Dealer yang region default, region master, atau region sales-nya tidak sejalan</span></div><div class="pb"><div id="rcApp">Memuat…</div></div></section>`);
 const root=v.querySelector('#rcApp');let B=null,msg=null,F={q:'',reg:'',sub:'',tag:''},showF=false;
 const reload=async()=>{try{B=await rpc('apiRegionCheckList',TOKEN);frame();}catch(e){root.innerHTML=`<div class="banner bad">${E(e.message||String(e))}</div>`;}};
 const rows=()=>{const q=F.q.trim().toLowerCase();return B.rows.filter(r=>(!q||(r.kode+' '+r.nama+' '+r.kota+' '+r.sales).toLowerCase().includes(q))&&(!F.reg||r.masterRegion===F.reg||r.default===F.reg)&&(!F.sub||r.masterSub===F.sub)&&(!F.tag||r.tags.includes(F.tag)));};
 const pills=r=>r.tags.map(t=>`<span class="rcPill ${TAG[t][1]}">${E(TAG[t][0])}</span>`).join('');
 const salesCell=r=>{const ok=r.salesRegions.some(x=>x.toUpperCase()===(r.default||'').toUpperCase());return `${E(r.sales||'—')}<small class="${!ok&&r.sales?'rcBad':''}">${E(r.salesRegions.join(' + ')||'tanpa wilayah')}</small>`;};
 const bad=(a,b)=>a&&b&&a.toUpperCase()!==b.toUpperCase()?' rcBad':'';
 const act=r=>r.red?`<button type="button" class="rcBtn s p" data-rc-fix="${E(r.kode)}" ${B.canFix?'':'disabled title="Hanya Super Admin yang bisa memperbaiki"'}>PERBAIKI</button>`:`<button type="button" class="rcBtn s" data-rc-open="${E(r.uniq)}">BUKA DEALER</button>`;
 function frame(){
  const c=B.count,regs=[...new Set(B.rows.flatMap(r=>[r.masterRegion,r.default]).filter(Boolean))].sort(),subs=[...new Set(B.rows.filter(r=>!F.reg||r.masterRegion===F.reg||r.default===F.reg).map(r=>r.masterSub).filter(Boolean))].sort();
  if(F.sub&&!subs.includes(F.sub))F.sub='';
  root.innerHTML=`<div class="rcCards"><div class="rcCard"><span>Perlu dicek</span><b>${c.all}</b></div><div class="rcCard"><span>Master ≠ default</span><b>${c.master}</b></div><div class="rcCard"><span>Default di luar region sales</span><b>${c.luar}</b></div><div class="rcCard"><span>Dugaan dari kota</span><b>${c.kota}</b></div></div>
  <button type="button" class="rcFbtn" id="rcF">FILTER · <span id="rcFn"></span></button>
  <div class="rcBar${showF?'':' rcHide'}" id="rcBar"><input class="fi rcQ" id="rcQ" placeholder="Cari kode / nama dealer / kota / sales" value="${E(F.q)}">
   <select class="fi" id="rcReg"><option value="">Semua Region</option>${regs.map(x=>`<option${x===F.reg?' selected':''}>${E(x)}</option>`).join('')}</select>
   <select class="fi" id="rcSub"><option value="">Semua Sub Region</option>${subs.map(x=>`<option${x===F.sub?' selected':''}>${E(x)}</option>`).join('')}</select>
   ${CHIPS.map(([k,l])=>`<button type="button" class="rcChip${F.tag===k?' on':''}" data-rc-tag="${k}">${E(l)}</button>`).join('')}
   <span style="flex:1"></span><button type="button" class="rcBtn" id="rcExp">EXPORT</button><button type="button" class="rcBtn p" id="rcRel">MUAT ULANG</button></div>
  ${msg?`<div class="rcMsg ${msg.t}">${E(msg.m)}</div>`:''}<div id="rcList"></div>
  <p class="hint" style="margin-top:8px">${B.canFix?'Tombol PERBAIKI membuka pilihan perbaikan. ':'Hanya Super Admin yang bisa memperbaiki; Admin bisa melihat dan membuka dealer. '}Dugaan dari kota (kuning) hanya tebakan dari mayoritas dealer di kota itu, jadi tombolnya BUKA DEALER. Dealer tutup tidak ikut dicek.</p>`;
  if(typeof window.dsmSearchable==='function'){window.dsmSearchable(root.querySelector('#rcReg'),'Semua Region');window.dsmSearchable(root.querySelector('#rcSub'),'Semua Sub Region');}
  root.querySelector('#rcQ').oninput=e=>{F.q=e.target.value;list();};
  root.querySelector('#rcReg').onchange=e=>{F.reg=e.target.value;frame();};
  root.querySelector('#rcSub').onchange=e=>{F.sub=e.target.value;list();};
  root.querySelectorAll('[data-rc-tag]').forEach(b=>b.onclick=()=>{F.tag=b.dataset.rcTag;root.querySelectorAll('[data-rc-tag]').forEach(x=>x.classList.toggle('on',x===b));list();});
  root.querySelector('#rcF').onclick=()=>{showF=!showF;root.querySelector('#rcBar').classList.toggle('rcHide',!showF);};
  root.querySelector('#rcRel').onclick=()=>{msg=null;root.querySelector('#rcList').innerHTML='<p class="hint">Memuat…</p>';reload();};
  root.querySelector('#rcExp').onclick=exportCsv;
  list();
 }
 function list(){
  const rs=rows(),box=root.querySelector('#rcList');root.querySelector('#rcFn').textContent=rs.length+' dealer';
  if(!rs.length){box.innerHTML='<p class="hint">Tidak ada dealer yang perlu dicek untuk filter ini.</p>';return;}
  const shown=rs.slice(0,500);
  box.innerHTML=`<div class="rcWrap"><table class="rcT"><thead><tr><th>KODE</th><th>NAMA DEALER</th><th>KOTA</th><th>REGION MASTER</th><th>REGION DEFAULT</th><th>SALES · REGION SALES</th><th>MASALAH</th><th>SARAN PERBAIKAN</th><th></th></tr></thead><tbody>${shown.map(r=>`<tr><td>${E(r.kode)}</td><td>${E(r.nama)}</td><td>${E(r.kota)}</td><td class="${bad(r.masterRegion,r.default)}">${E(r.masterRegion||'—')}<small>${E(r.masterSub)}</small></td><td class="${bad(r.masterRegion,r.default)}">${E(r.default||'—')}</td><td>${salesCell(r)}</td><td>${pills(r)}</td><td>${E(r.saran)}</td><td>${act(r)}</td></tr>`).join('')}</tbody></table></div>
  <div class="rcCardsM">${shown.map(r=>`<div class="rcM${r.red?'':' y'}"><b>${E(r.kode)} · ${E(r.nama)}</b><small>${E(r.kota)}</small><div class="rcKv"><span>Master</span><div>${E(r.masterRegion||'—')} · ${E(r.masterSub)}</div><span>Default</span><div>${E(r.default||'—')}</div><span>Sales</span><div>${E(r.sales||'—')} · ${E(r.salesRegions.join(' + ')||'tanpa wilayah')}</div></div>${pills(r)}<div style="font-size:11px;margin:6px 0"><b>Saran:</b> ${E(r.saran)}</div>${act(r).replace('rcBtn s p','rcBtn p').replace('rcBtn s"','rcBtn"').replace('<button','<button style="width:100%"')}</div>`).join('')}</div>${rs.length>shown.length?`<p class="hint">Menampilkan ${shown.length} dari ${rs.length}. Perjelas filter untuk melihat sisanya (EXPORT membawa semuanya).</p>`:''}`;
  box.querySelectorAll('[data-rc-fix]').forEach(b=>b.onclick=()=>openFix(B.rows.find(r=>r.kode===b.dataset.rcFix)));
  box.querySelectorAll('[data-rc-open]').forEach(b=>b.onclick=()=>openForm(b.dataset.rcOpen));
 }
 function exportCsv(){
  const rs=rows(),q=s=>'"'+String(s??'').replace(/"/g,'""')+'"',head=['KODE','NAMA DEALER','KOTA','REGION MASTER','SUB REGION MASTER','REGION DEFAULT','NIK SALES','SALES','REGION SALES','MASALAH','SARAN PERBAIKAN'];
  const lines=[head.map(q).join(',')].concat(rs.map(r=>['="'+r.kode+'"',r.nama,r.kota,r.masterRegion,r.masterSub,r.default,'="'+r.nik+'"',r.sales,r.salesRegions.join(' + '),r.tags.map(t=>TAG[t][0]).join(' + '),r.saran].map((x,i)=>i===0||i===6?x:q(x)).join(',')));
  const blob=new Blob(['﻿'+lines.join('\r\n')],{type:'text/csv;charset=utf-8'}),a=document.createElement('a');a.href=URL.createObjectURL(blob);a.download='cek-region-dealer-'+B.today+'.csv';document.body.appendChild(a);a.click();setTimeout(()=>{URL.revokeObjectURL(a.href);a.remove();},500);
 }
 function openFix(r){
  if(!r||!B.canFix)return;
  const why=[];
  if(r.tags.includes('MASTER_BEDA'))why.push(`REGION master (${r.masterRegion||'kosong'}) berbeda dari region default (${r.default||'kosong'}).`);
  if(r.tags.includes('DEFAULT_LUAR_SALES'))why.push(`Region default ${r.default} tidak ada di wilayah sales (${r.salesRegions.join(' + ')||'-'}).`);
  if(r.tags.includes('DUGAAN_KOTA'))why.push(`Kota ${r.kota} biasanya masuk sub region lain.`);
  const O=[],xr={id:'xr',direct:true,t:`Tambah wilayah tambahan ${r.default} ke ${r.sales||r.nik}`,d:'Dealer tetap di sales yang sama. Dipakai kalau sales ini memang yang maintain dealer ini.'};
  const fm=(t,d,rec)=>({id:'f'+O.length,t,d,rec});
  if(r.kind==='sales'){O.push(Object.assign(xr,{rec:true}),fm('Ganti sales / pindahkan dealer','Membuka form dealer. Transfer per brand punya aturan sendiri, jadi tidak dijalankan dari sini.'),fm('Koreksi region dealer','Kalau ternyata region dealernya yang salah. Dikerjakan di form dealer (PINDAH REGION / KOREKSI SALAH INPUT).'));}
  else if(r.kind==='koreksi'){O.push(fm(`Koreksi region default ke ${r.to}`,'Dikerjakan di form dealer (PINDAH REGION / KOREKSI SALAH INPUT); sistem menampilkan dampaknya dulu.',true),fm('Ubah REGION master dealer','Kalau justru kolom master yang salah. Dikerjakan di form dealer.'));if(r.tags.includes('DEFAULT_LUAR_SALES')&&r.sales)O.push(xr);}
  else {O.push(fm(`Ubah REGION master ke ${r.to}`,'Region default sudah benar, jadi kolom master yang disamakan. Dikerjakan di form dealer.',true),fm('Koreksi region default','Kalau ternyata default yang salah. Dikerjakan di form dealer.'));if(r.tags.includes('DEFAULT_LUAR_SALES')&&r.sales)O.push(xr);}
  let sel=O.find(o=>o.rec)||O[0],busy=false,err='';
  const ov=document.createElement('div');ov.className='rcOv';document.body.appendChild(ov);
  const close=()=>{ov.remove();document.removeEventListener('keydown',esc);};const esc=e=>{if(e.key==='Escape')close();};document.addEventListener('keydown',esc);
  ov.onclick=e=>{if(e.target===ov)close();};
  const draw=()=>{
   const dv=sel.direct;
   ov.innerHTML=`<div class="rcSheet"><h3>Perbaiki region dealer</h3><p class="rcSub">${E(r.kode)} · ${E(r.nama)} · ${E(r.kota)}</p>
   <div class="rcWhy">MASTER ${E(r.masterRegion||'-')} · DEFAULT ${E(r.default||'-')} · SALES ${E(r.sales||'-')} (${E(r.salesRegions.join(' + ')||'-')})<br><b>Masalah:</b> ${E(why.join(' '))}</div>
   ${O.map(o=>`<div class="rcOpt${o===sel?' on':''}" data-o="${o.id}"><span>${o===sel?'◉':'○'}</span><div><b>${E(o.t)}${o.rec?'<span class="rcRec">DISARANKAN</span>':''}</b><small>${E(o.d)}</small></div></div>`).join('')}
   ${dv?`<div class="rcLbl">Berlaku mulai</div><input class="rcIn" type="date" id="rcDt" value="${E(B.today)}"><div class="rcLbl">Alasan (wajib, minimal 5 karakter)</div><textarea class="rcTa" id="rcWhy" maxlength="500" placeholder="Mis. dealer pindah ke Kalimantan, sales maintain tetap sama"></textarea>`:`<p class="rcSub" style="margin-top:10px">Tombol di bawah membuka form dealer ini di Admin. Perubahan region/sales disimpan dari form itu, dengan konfirmasi dampak seperti biasa.</p>`}
   ${err?`<div class="rcMsg bad">${E(err)}</div>`:''}
   <div class="rcAct"><button type="button" class="rcBtn" id="rcCx">BATAL</button><button type="button" class="rcBtn p" id="rcOk"${busy?' disabled':''}>${dv?(busy?'MENYIMPAN…':'SIMPAN'):'BUKA FORM DEALER'}</button></div></div>`;
   ov.querySelectorAll('[data-o]').forEach(x=>x.onclick=()=>{if(busy)return;sel=O.find(o=>o.id===x.dataset.o);err='';draw();});
   ov.querySelector('#rcCx').onclick=close;
   ov.querySelector('#rcOk').onclick=async()=>{
    if(!sel.direct){close();openForm(r.uniq);return;}
    const from=ov.querySelector('#rcDt').value,why=ov.querySelector('#rcWhy').value.trim();
    if(why.length<5){err='Isi alasan minimal 5 karakter.';draw();ov.querySelector('#rcWhy').value=why;ov.querySelector('#rcDt').value=from;return;}
    busy=true;err='';draw();ov.querySelector('#rcWhy').value=why;ov.querySelector('#rcDt').value=from;
    try{await rpc('apiExtraRegionSave',TOKEN,{nik:r.nik,region:r.default,from,reason:why+' · dealer '+r.kode});close();msg={t:'ok',m:`Wilayah tambahan ${r.default} untuk ${r.sales||r.nik} tersimpan.`};await reload();}
    catch(e){busy=false;err=e.message||String(e);draw();ov.querySelector('#rcWhy').value=why;ov.querySelector('#rcDt').value=from;}
   };
  };
  draw();
 }
 reload();
}
window.dsmRegionCheckPanel=mount;
})();
