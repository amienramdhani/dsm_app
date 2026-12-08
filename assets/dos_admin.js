/* DSM · Admin > Data & Upload > DOS Internal (Super Admin). Kelola PIN tim SCM, PIN lihat, kunci IP, dan log.
   Mockup: doc/mockup/2026-12-08/dsm-dos-admin-panel.html. Halaman DOS berdiri sendiri (dos-scm.php, dos-lihat.php), tanpa login DSM. */
(function(){
'use strict';
const E=s=>(typeof esc==='function'?esc(s):String(s??'').replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c])));
const jam=i=>{if(!i)return'-';const d=new Date(i);return isNaN(d)?'-':d.toLocaleString('id-ID',{day:'numeric',month:'short',year:'numeric',hour:'2-digit',minute:'2-digit'});};
const F="Inter,system-ui,sans-serif";
const css=`.dosA,.dosA *,.dosOv,.dosOv *{font-family:${F}!important}
.dosA .dCards{display:grid;grid-template-columns:repeat(4,1fr);gap:8px;margin:2px 0 12px}.dosA .dCard{background:#E8F7F1;border-radius:8px;padding:8px 10px;border-left:4px solid #12866A}.dosA .dCard.w{background:#FDF1E4;border-left-color:#C25A12}
.dosA .dCard span{display:block;font-size:10px;font-weight:700;text-transform:uppercase;color:#33475B}.dosA .dCard b{display:block;font-size:17px;font-weight:700;color:#1F2D3D}.dosA .dCard small{display:block;color:#6B7C8D;font-size:10px}
.dosA .dAddr{display:grid;grid-template-columns:1fr 1fr;gap:8px;margin-bottom:14px}.dosA .dAd{border:1px solid #D5DCE4;border-radius:8px;padding:8px 10px;display:flex;align-items:center;gap:8px;justify-content:space-between;background:#fff}
.dosA .dAd span{display:block;font-size:10px;font-weight:700;text-transform:uppercase;color:#6B7C8D}.dosA .dAd b{font-size:12px;font-weight:600;word-break:break-all;color:#1F2D3D}
.dosA .dSec{margin:16px 0 4px}.dosA .dSec h4{margin:0;font-size:12px;font-weight:700;text-transform:uppercase;color:#33475B}.dosA .dSec p{margin:2px 0 8px;color:#6B7C8D;font-size:11px}
.dosA .dBtn,.dosOv .dBtn{height:30px;border:1px solid #33475B;border-radius:6px;background:#fff;color:#33475B;padding:0 11px;font-size:11px;font-weight:700;text-transform:uppercase;cursor:pointer;white-space:nowrap}
.dosA .dBtn.p,.dosOv .dBtn.p{background:#10394E;border-color:#10394E;color:#fff}.dosA .dBtn.s{height:26px;padding:0 9px;font-size:10.5px}.dosA .dBtn.w{border-color:#B42318;color:#B42318}
.dosA .dWrap{overflow:auto;border:1px solid #D5DCE4;border-radius:8px;max-height:340px}.dosA .dT{border-collapse:collapse;width:100%;font-size:11px}
.dosA .dT th{background:#E6EBF1!important;color:#1F2D3D!important;text-align:left;font-weight:700;font-size:11px!important;padding:6px 9px!important;border-right:1px solid #D5DCE4;border-bottom:1px solid #D5DCE4;white-space:nowrap;position:sticky;top:0}
.dosA .dT td{font-size:11px!important;line-height:1.35!important;padding:5px 9px!important;border-right:1px solid #E2E8EF;border-bottom:1px solid #E2E8EF;white-space:nowrap;font-weight:400;background:#fff;color:#1F2D3D}.dosA .dT .n{text-align:right}
.dosA .dPill{display:inline-block;font-size:9.5px;font-weight:700;border-radius:4px;padding:2px 6px;text-transform:uppercase}.dosA .dPill.g{background:#DCFCE7;color:#166534}.dosA .dPill.r{background:#FEE2E2;color:#991B1B}
.dosA .dAdd{display:flex;gap:6px;margin-top:8px;flex-wrap:wrap;align-items:center}.dosA .dIn,.dosOv .dIn{height:32px;border:1px solid #C6CED8;border-radius:6px;padding:0 10px;font-size:12px;background:#fff;color:#1F2D3D;min-width:220px}.dosA .dIn.pin{min-width:190px;max-width:190px}
.dosA .dHint{color:#6B7C8D;font-size:11px;margin:6px 0 0}.dosA .dMsg{font-size:11.5px;font-weight:700;color:#0E7C6B;margin:4px 0 8px}
.dosOv{position:fixed;inset:0;background:rgba(15,30,45,.45);z-index:9000;display:flex;align-items:center;justify-content:center;padding:12px}.dosOv .dMd{background:#fff;border-radius:12px;padding:16px;width:400px;max-width:100%}
.dosOv h3{margin:0 0 4px;font-size:14px;text-transform:uppercase;color:#33475B}.dosOv p{margin:0 0 8px;color:#6B7C8D;font-size:11.5px}.dosOv .dPinBig{font-size:30px;font-weight:800;letter-spacing:9px;color:#10394E;background:#F1F4F8;border-radius:8px;padding:8px;margin:10px 0;text-align:center}.dosOv .dFt{display:flex;gap:6px;justify-content:flex-end;margin-top:12px;flex-wrap:wrap}
html body #app #main #view .dosA table.dT th,html body #app #main #view .dosA table.dT td{font-size:11px!important;line-height:1.35!important;padding:5px 9px!important;letter-spacing:0!important;text-transform:none!important}html body #app #main #view .dosA table.dT th{text-transform:uppercase!important;font-weight:700!important}html body #app #main #view .dosA table.dT td{font-weight:400!important}
@media(max-width:720px){.dosA .dCards{grid-template-columns:repeat(2,1fr)}.dosA .dAddr{grid-template-columns:1fr}.dosA .dIn,.dosA .dIn.pin{min-width:0;max-width:none;flex:1 1 100%}}`;
function mount(v){
 if(!document.getElementById('dosACss')){const s=document.createElement('style');s.id='dosACss';s.textContent=css;document.head.appendChild(s);}
 v.insertAdjacentHTML('beforeend',`<section class="panel"><div class="ph" style="display:block!important"><h3>DOS Internal</h3><span class="hint" style="display:block!important;margin:2px 0 0!important;text-align:left!important">PIN tim SCM (halaman update) dan PIN lihat (divisi lain). Data DOS disimpan sebagai file di server, bukan di database.</span></div><div class="dosA" id="dosAdm"><p class="dHint">Memuat…</p></div></section>`);
 const root=v.querySelector('#dosAdm');let S=null,msg='';
 const base0=location.origin+location.pathname.replace(/[^\/]*$/,'');
 const tbl=(h,rows,empty,nums)=>`<div class="dWrap"><table class="dT"><thead><tr>${h.map((x,i)=>`<th${nums&&nums.includes(i)?' class="n"':''}>${x}</th>`).join('')}</tr></thead><tbody>${rows||`<tr><td colspan="${h.length}" style="color:#6B7C8D">${empty}</td></tr>`}</tbody></table></div>`;
 const overlay=html=>{const o=document.createElement('div');o.className='dosOv';o.innerHTML=`<div class="dMd">${html}</div>`;document.body.appendChild(o);o.close=()=>o.remove();return o;};
 const copy=async(t,b)=>{try{await navigator.clipboard.writeText(t);const x=b.textContent;b.textContent='TERSALIN';setTimeout(()=>b.textContent=x,1400);}catch(e){prompt('Salin manual:',t);}};
 const showPin=(t,pin)=>{const o=overlay(`<h3>${E(t)}</h3><div class="dPinBig">${E(pin.slice(0,3)+' '+pin.slice(3))}</div><p>PIN hanya tampil sekali. Catat dan sampaikan ke orangnya. Kalau hilang, buat PIN baru.</p><div class="dFt"><button class="dBtn p" id="dCp">SALIN PIN</button><button class="dBtn" id="dOk">TUTUP</button></div>`);o.querySelector('#dCp').onclick=e=>copy(pin,e.target);o.querySelector('#dOk').onclick=o.close;};
 const draw=()=>{
  const aktif=S.scm.filter(a=>a.active).length,last=S.scm.filter(a=>a.last).sort((a,b)=>String(b.last).localeCompare(String(a.last)))[0];
  root.innerHTML=`${msg?`<div class="dMsg">${E(msg)}</div>`:''}
  <div class="dCards"><div class="dCard"><span>Akun SCM aktif</span><b>${aktif}</b><small>dari ${S.scm.length} akun</small></div><div class="dCard"><span>Terakhir masuk</span><b>${last?E(jam(last.last)):'-'}</b><small>${last?E(last.nama):'belum ada'}</small></div><div class="dCard"><span>PIN lihat</span><b>${S.view?'Aktif':'Belum dibuat'}</b><small>${S.view?'dibuat '+E(jam(S.view.at)):'buat di bawah'}</small></div><div class="dCard${S.locks.length?' w':''}"><span>Alamat terkunci</span><b>${S.locks.length}</b><small>otomatis 15 menit</small></div></div>
  <div class="dAddr"><div class="dAd"><div><span>Halaman SCM</span><b>${E(base0)}dos-scm.php</b></div><button class="dBtn s" data-cp="${E(base0)}dos-scm.php">SALIN</button></div><div class="dAd"><div><span>Halaman Lihat (divisi lain)</span><b>${E(base0)}dos-lihat.php</b></div><button class="dBtn s" data-cp="${E(base0)}dos-lihat.php">SALIN</button></div></div>
  <div class="dSec"><h4>Akun tim SCM</h4><p>PIN pribadi 6 angka. Ketik sendiri atau biarkan dibuatkan otomatis.</p></div>
  ${tbl(['NAMA','STATUS','TERAKHIR MASUK','JUMLAH MASUK',''],S.scm.map((a,i)=>`<tr><td>${E(a.nama)}</td><td><span class="dPill ${a.active?'g':'r'}">${a.active?'Aktif':'Nonaktif'}</span></td><td>${E(jam(a.last))}</td><td class="n">${a.count||0}</td><td><button class="dBtn s" data-reset="${i}">PIN BARU</button> <button class="dBtn s${a.active?' w':''}" data-act="${i}">${a.active?'NONAKTIFKAN':'AKTIFKAN'}</button></td></tr>`).join(''),'Belum ada akun SCM.',[3])}
  <div class="dAdd"><input class="dIn" id="dosNew" placeholder="Nama anggota SCM" maxlength="60"><input class="dIn pin" id="dosNewPin" maxlength="6" inputmode="numeric" autocomplete="off" placeholder="PIN 6 angka (opsional)"><button class="dBtn p" id="dosAdd">TAMBAH AKUN SCM</button></div>
  <p class="dHint">Kosongkan kolom PIN kalau mau dibuatkan otomatis. PIN harus unik dan tidak boleh mudah ditebak (123456, 111111, dst).</p>
  <div class="dSec"><h4>PIN lihat (divisi lain)</h4><p>Satu PIN bersama untuk halaman Lihat. Membuat PIN baru langsung mematikan PIN lama.</p></div>
  <div class="dAdd" style="margin-top:0"><input class="dIn pin" id="dosViewPin" maxlength="6" inputmode="numeric" autocomplete="off" placeholder="PIN 6 angka (opsional)"><button class="dBtn" id="dosView">${S.view?'BUAT PIN LIHAT BARU':'BUAT PIN LIHAT'}</button></div>
  <div class="dSec"><h4>Alamat terkunci</h4><p>Terkunci 15 menit setelah 5 kali salah PIN (per alamat IP, bukan per orang).</p></div>
  ${tbl(['ALAMAT IP','SISA',''],S.locks.map(l=>`<tr><td>${E(l.ip)}</td><td class="n">${l.sisa} menit</td><td><button class="dBtn s" data-un="${E(l.ip)}">BUKA KUNCI</button></td></tr>`).join(''),'Tidak ada yang terkunci.',[1])}
  <div class="dSec"><h4>Catatan aktivitas</h4><p>80 kejadian terakhir.</p></div>
  ${tbl(['WAKTU','PELAKU','AKSI','KETERANGAN'],S.log.map(l=>`<tr><td>${E(jam(l.at))}</td><td>${E(l.who)}</td><td>${E(l.act)}</td><td>${E(l.note)}</td></tr>`).join(''),'Kosong.')}`;
  const act=async(inp,t)=>{try{const r=await rpc('apiDosAdminSave',TOKEN,inp);msg=r.custom?'PIN tersimpan.':'Tersimpan.';if(r.pin)showPin(t,r.pin);await load();return true;}catch(e){alert(e.message||String(e));return false;}};
  root.querySelectorAll('[data-cp]').forEach(b=>b.onclick=()=>copy(b.dataset.cp,b));
  root.querySelector('#dosAdd').onclick=()=>{const n=root.querySelector('#dosNew').value.trim(),p=root.querySelector('#dosNewPin').value.trim();if(n.length<2)return alert('Isi nama minimal 2 huruf.');if(p&&!/^\d{6}$/.test(p))return alert('PIN harus 6 angka, atau kosongkan.');act({op:'add',nama:n,pin:p},'PIN '+n);};
  root.querySelector('#dosView').onclick=()=>{const p=root.querySelector('#dosViewPin').value.trim();if(p&&!/^\d{6}$/.test(p))return alert('PIN harus 6 angka, atau kosongkan.');if(S.view&&!confirm('PIN lihat lama langsung tidak berlaku. Lanjut?'))return;act({op:'viewReset',pin:p},'PIN lihat baru');};
  root.querySelectorAll('[data-reset]').forEach(b=>b.onclick=()=>{const a=S.scm[+b.dataset.reset];const o=overlay(`<h3>PIN baru · ${E(a.nama)}</h3><p>PIN lama langsung tidak berlaku.</p><input class="dIn" id="dRp" style="width:100%" maxlength="6" inputmode="numeric" autocomplete="off" placeholder="PIN 6 angka (kosongkan = otomatis)"><div class="dFt"><button class="dBtn" id="dNo">BATAL</button><button class="dBtn p" id="dYes">SIMPAN PIN</button></div>`);o.querySelector('#dRp').focus();o.querySelector('#dNo').onclick=o.close;o.querySelector('#dYes').onclick=async()=>{const p=o.querySelector('#dRp').value.trim();if(p&&!/^\d{6}$/.test(p))return alert('PIN harus 6 angka, atau kosongkan.');o.close();act({op:'reset',id:a.id,pin:p},'PIN baru '+a.nama);};});
  root.querySelectorAll('[data-act]').forEach(b=>b.onclick=()=>{const a=S.scm[+b.dataset.act];if(a.active&&!confirm('Nonaktifkan '+a.nama+'? Dia tidak bisa masuk lagi sampai diaktifkan.'))return;act({op:'active',id:a.id,active:!a.active});});
  root.querySelectorAll('[data-un]').forEach(b=>b.onclick=()=>act({op:'unlock',ip:b.dataset.un}));
 };
 const load=async()=>{try{S=await rpc('apiDosAdmin',TOKEN);draw();}catch(e){root.innerHTML=`<p class="dHint" style="color:#B42318">${E(e.message||String(e))}</p>`;}};
 load();
}
window.dsmDosAdminPanel=mount;
})();
