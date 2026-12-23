(()=>{'use strict';
const box=document.getElementById('mk');if(!box)return;
const N=JSON.parse(document.getElementById('nama').textContent),esc=x=>String(x).replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c])),BASIS=new URL('./',location.href).href.split(/[?#]/)[0];
const W=['#2f6bf0','#17a34a','#c47a05','#6d5bd0','#dc3f55','#0e8a9a','#d6336c'],av=n=>`<span class="mka" style="background:${W[[...n].reduce((a,c)=>a+c.charCodeAt(0),0)%W.length]}">${esc(n.charAt(0).toUpperCase())}</span>`;
async function kirim(a,p){let r;try{const h=await fetch('api.php',{method:'POST',credentials:'same-origin',headers:{'Content-Type':'application/json','X-KPI':'1'},body:JSON.stringify({a,p})});r=await h.json()}catch(_){throw new Error('Koneksi gagal. Cek internet, lalu coba lagi.')}if(!r.ok)throw new Error(r.error);return r.data}
const beres=()=>location.replace(BASIS),q=s=>box.querySelector(s),galat=m=>{const e=q('.mke');if(e)e.textContent=m||''};
const sibuk=(b,on)=>{if(b){b.disabled=on;b.style.opacity=on?.6:1}};
function pilih(){const g=(t,l)=>l.length?`<div class="mkg">${t}</div><div class="mkn">${l.map(u=>`<button type="button" data-id="${esc(u.id)}">${av(u.name)}<span>${esc(u.name)}</span></button>`).join('')}</div>`:'';
 const a=N.filter(u=>!u.other&&!u.adm),b=N.filter(u=>u.other),c=N.filter(u=>u.adm);
 box.innerHTML=N.length?`<h2>Pilih nama kamu</h2><p class="hint">Atasan dan Management masuk lewat link khusus masing-masing.</p>${g('TIM DATA',a)+g('DIVISI LAIN',b)+g('ADMIN',c)}`:'<h2>Belum ada anggota</h2><p class="hint">Minta Admin menambahkan nama kamu. Atasan dan Management masuk lewat link khusus.</p>';
 box.querySelectorAll('[data-id]').forEach(b=>b.onclick=()=>pin(N.find(u=>u.id===b.dataset.id)))}
/* satu kotak PIN 4 angka; selesai(pin) dipanggil saat lengkap */
function kotak(judul,ket,selesai,kembali){box.innerHTML=`<h2>${esc(judul)}</h2><p class="hint">${esc(ket)}</p><div class="pin4"><i></i><i></i><i></i><i></i><input type="tel" inputmode="numeric" maxlength="4" autocomplete="off" aria-label="PIN 4 angka"/></div><div class="mke" role="alert"></div><button type="button" class="bk">‹ Kembali</button>`;
 const i=q('input'),w=q('.pin4'),k=[...w.querySelectorAll('i')],lukis=()=>k.forEach((e,z)=>{e.textContent=z<i.value.length?'●':'';e.classList.toggle('on',z===Math.min(3,i.value.length))});
 i.onfocus=()=>w.classList.add('fk');i.onblur=()=>w.classList.remove('fk');i.oninput=async()=>{i.value=i.value.replace(/\D/g,'').slice(0,4);lukis();if(i.value.length<4){return}galat('');i.disabled=true;const v=i.value;try{await selesai(v)}catch(e){if(!i.isConnected)return;i.disabled=false;i.value='';lukis();galat(e.message);i.focus()}};
 q('.bk').onclick=kembali;lukis();i.focus()}
function pin(u){kotak('Halo, '+u.name,'Isi PIN 4 angka.',async v=>{const r=await kirim('masuk.pin',{id:u.id,pin:v});if(r.ganti)baru(u,v);else beres()},pilih)}
function baru(u,lama,pesan){kotak('Buat PIN sendiri','PIN awal hanya untuk sekali masuk. Pilih 4 angka baru.',async v=>{if(v===lama)throw new Error('PIN baru harus beda dari PIN awal.');
 kotak('Ulangi PIN baru','Isi 4 angka yang sama.',async x=>{if(x!==v){baru(u,lama,'Ulangannya tidak sama. Buat lagi.');return}try{await kirim('masuk.pin',{id:u.id,pin:lama,baru:v});beres()}catch(e){baru(u,lama,e.message)}},()=>baru(u,lama))},pilih);if(pesan)galat(pesan)}
function link(k){box.innerHTML=`<h2>Link khusus</h2><p class="hint">Setelah masuk, perangkat ini diingat sampai kamu logout.</p><button type="button" class="btn p">MASUK</button><div class="mke" role="alert"></div>`;const b=q('.btn');b.onclick=async()=>{sibuk(b,1);galat('');try{await kirim('masuk.link',{k});beres()}catch(e){sibuk(b,0);galat(e.message)}}}
function pulih(c){box.innerHTML=`<h2>Pulihkan akses Admin</h2><p class="hint">Kunci ini hanya bisa dipakai sekali. PIN Admin lama dan semua perangkat Admin lama langsung keluar, lalu perangkat ini masuk sebagai Admin.</p><button type="button" class="btn p">PULIHKAN AKSES</button><div class="mke" role="alert"></div>`;const b=q('.btn');b.onclick=async()=>{sibuk(b,1);galat('');try{const r=await kirim('masuk.pulih',{c});
 const X=[['PIN AWAL BARU',r.pin],['KUNCI CADANGAN BARU',BASIS+'#c='+r.kunci]];history.replaceState(null,'',location.pathname);
 box.innerHTML=`<h2>Akses sudah pulih</h2><div class="call w">Keduanya hanya tampil sekali. PIN awal dipakai saat masuk berikutnya, lalu kamu buat PIN sendiri. Simpan kunci cadangan di luar HP ini.</div>${X.map(x=>`<div class="rh5"><small class="l3">${x[0]}</small><div><code${x[1].length===4?' class="pin"':''}>${esc(x[1])}</code><button type="button" class="btn s" data-v="${esc(x[1])}">SALIN</button></div></div>`).join('')}<button type="button" class="btn p" id="lanjut">SUDAH DISIMPAN, LANJUT</button>`;
 box.querySelectorAll('[data-v]').forEach(b=>b.onclick=async()=>{try{await navigator.clipboard.writeText(b.dataset.v);b.textContent='TERSALIN'}catch(_){const s=getSelection(),g=document.createRange();g.selectNodeContents(b.parentNode.querySelector('code'));s.removeAllRanges();s.addRange(g);b.textContent=document.execCommand('copy')?'TERSALIN':'TEKAN LAMA'}});q('#lanjut').onclick=beres}catch(e){sibuk(b,0);galat(e.message)}}}
function mulai(){const m=location.hash.match(/^#([kc])=([a-f0-9]{48})$/);if(m)(m[1]==='k'?link:pulih)(m[2]);else pilih()}
addEventListener('hashchange',mulai);mulai();
})();
