/* DSM · Admin > Data & Upload > DOS Internal (Super Admin). Kelola PIN tim SCM, PIN lihat, kunci IP, dan log.
   Halaman DOS sendiri berdiri sendiri (assets/dos/scm.html dan lihat.html), tanpa login DSM. */
(function(){
'use strict';
const E=s=>(typeof esc==='function'?esc(s):String(s??'').replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c])));
const jam=i=>{if(!i)return'-';const d=new Date(i);return isNaN(d)?'-':d.toLocaleString('id-ID',{day:'numeric',month:'short',year:'numeric',hour:'2-digit',minute:'2-digit'});};
function mount(v){
 v.insertAdjacentHTML('beforeend',`<section class="panel"><div class="ph" style="display:block!important"><h3>DOS Internal · Super Admin</h3><span class="hint" style="display:block!important;margin:2px 0 0!important;text-align:left!important">PIN tim SCM (halaman update) dan PIN lihat (divisi lain). Data DOS disimpan sebagai file di server, bukan di database.</span></div><div id="dosAdm"><p class="hint">Memuat…</p></div></section>`);
 const root=v.querySelector('#dosAdm');let S=null,msg='';
 const base0=location.origin+location.pathname.replace(/[^\/]*$/,'');
 const T=(h,rows,empty)=>`<div style="overflow:auto;border:1px solid #D5DCE4;border-radius:8px;margin:6px 0 12px"><table style="border-collapse:collapse;width:100%;font-size:11px"><thead><tr>${h.map(x=>`<th style="background:#E6EBF1;text-align:left;padding:6px 9px;border-right:1px solid #D5DCE4;white-space:nowrap">${x}</th>`).join('')}</tr></thead><tbody>${rows||`<tr><td colspan="${h.length}" style="padding:8px 9px;color:#6B7C8D">${empty}</td></tr>`}</tbody></table></div>`;
 const td='style="padding:5px 9px;border-right:1px solid #E2E8EF;border-top:1px solid #E2E8EF;white-space:nowrap"';
 const B='style="height:28px;border:1px solid #33475B;border-radius:6px;background:#fff;color:#33475B;padding:0 10px;font:700 10.5px Inter,system-ui,sans-serif;text-transform:uppercase;cursor:pointer"';
 const show=(t,pin)=>{const o=document.createElement('div');o.style.cssText='position:fixed;inset:0;background:rgba(15,30,45,.45);z-index:9000;display:flex;align-items:center;justify-content:center;padding:12px';o.innerHTML=`<div style="background:#fff;border-radius:12px;padding:16px;width:380px;max-width:100%;text-align:center"><h3 style="margin:0 0 6px">${E(t)}</h3><div style="font:800 30px Inter,sans-serif;letter-spacing:8px;color:#10394E;margin:10px 0">${E(pin)}</div><p class="hint">PIN hanya tampil sekali ini. Catat dan sampaikan ke orangnya. Kalau hilang, buat PIN baru.</p><button ${B} id="dosOk">TUTUP</button></div>`;document.body.appendChild(o);o.querySelector('#dosOk').onclick=()=>o.remove();};
 const draw=()=>{
  root.innerHTML=`${msg?`<div style="font-size:11.5px;font-weight:700;color:#0E7C6B;margin:4px 0 8px">${E(msg)}</div>`:''}
  <div style="font-size:11.5px;margin-bottom:8px">Alamat halaman: <b>SCM</b> <code>${E(base0)}dos-scm.php</code> · <b>Lihat</b> <code>${E(base0)}dos-lihat.php</code></div>
  <h4 style="margin:6px 0 4px;font-size:12px;text-transform:uppercase;color:#33475B">Akun tim SCM</h4>
  ${T(['NAMA','STATUS','TERAKHIR MASUK','JUMLAH MASUK',''],S.scm.map((a,i)=>`<tr><td ${td}>${E(a.nama)}</td><td ${td}>${a.active?'Aktif':'Nonaktif'}</td><td ${td}>${E(jam(a.last))}</td><td ${td}>${a.count||0}</td><td ${td}><button ${B} data-reset="${i}">PIN BARU</button> <button ${B} data-act="${i}">${a.active?'NONAKTIFKAN':'AKTIFKAN'}</button></td></tr>`).join(''),'Belum ada akun SCM.')}
  <div style="display:flex;gap:6px;flex-wrap:wrap;margin-bottom:12px"><input class="fi" id="dosNew" placeholder="Nama anggota SCM" maxlength="60" style="min-width:200px"><button ${B} id="dosAdd">TAMBAH AKUN SCM</button></div>
  <h4 style="margin:6px 0 4px;font-size:12px;text-transform:uppercase;color:#33475B">PIN lihat (divisi lain)</h4>
  <p class="hint">Satu PIN bersama untuk halaman Lihat. ${S.view?`Dibuat ${E(jam(S.view.at))}${S.view.by?' oleh '+E(S.view.by):''}.`:'Belum dibuat.'}</p><button ${B} id="dosView">${S.view?'BUAT PIN LIHAT BARU':'BUAT PIN LIHAT'}</button>
  <h4 style="margin:14px 0 4px;font-size:12px;text-transform:uppercase;color:#33475B">Alamat terkunci</h4>
  <p class="hint">Terkunci otomatis 15 menit setelah 5 kali salah PIN (per alamat IP, bukan per orang).</p>
  ${T(['ALAMAT IP','SISA','' ],S.locks.map(l=>`<tr><td ${td}>${E(l.ip)}</td><td ${td}>${l.sisa} menit</td><td ${td}><button ${B} data-un="${E(l.ip)}">BUKA KUNCI</button></td></tr>`).join(''),'Tidak ada yang terkunci.')}
  <h4 style="margin:6px 0 4px;font-size:12px;text-transform:uppercase;color:#33475B">Catatan aktivitas</h4>
  ${T(['WAKTU','PELAKU','AKSI','KETERANGAN'],S.log.map(l=>`<tr><td ${td}>${E(jam(l.at))}</td><td ${td}>${E(l.who)}</td><td ${td}>${E(l.act)}</td><td ${td}>${E(l.note)}</td></tr>`).join(''),'Kosong.')}`;
  const act=async(inp,t)=>{try{const r=await rpc('apiDosAdminSave',TOKEN,inp);msg='';if(r.pin)show(t,r.pin);else msg='Tersimpan.';await load();}catch(e){alert(e.message||String(e));}};
  root.querySelector('#dosAdd').onclick=()=>{const n=root.querySelector('#dosNew').value.trim();if(n.length<2)return alert('Isi nama minimal 2 huruf.');act({op:'add',nama:n},'PIN '+n);};
  root.querySelector('#dosView').onclick=()=>{if(S.view&&!confirm('PIN lihat lama langsung tidak berlaku. Lanjut?'))return;act({op:'viewReset'},'PIN lihat baru');};
  root.querySelectorAll('[data-reset]').forEach(b=>b.onclick=()=>{const a=S.scm[+b.dataset.reset];if(!confirm('Buat PIN baru untuk '+a.nama+'? PIN lama langsung tidak berlaku.'))return;act({op:'reset',id:a.id},'PIN baru '+a.nama);});
  root.querySelectorAll('[data-act]').forEach(b=>b.onclick=()=>{const a=S.scm[+b.dataset.act];act({op:'active',id:a.id,active:!a.active});});
  root.querySelectorAll('[data-un]').forEach(b=>b.onclick=()=>act({op:'unlock',ip:b.dataset.un}));
 };
 const load=async()=>{try{S=await rpc('apiDosAdmin',TOKEN);draw();}catch(e){root.innerHTML=`<p class="hint" style="color:#B42318">${E(e.message||String(e))}</p>`;}};
 load();
}
window.dsmDosAdminPanel=mount;
})();
