/* Service worker DSM.
   2 Jan 2027 (mockup dsm-rasa-aplikasi-v1): berkas tampilan diambil dari simpanan HP dulu, halaman utama diambil dari server bila cepat
   (di bawah 0,7 detik), selain itu dari simpanan lalu diperbarui di belakang. Data (api.php) TIDAK PERNAH lewat sini; lihat assets/rasa_app.js. */
const V='dsm-v16',CANGKANG='./__cangkang',ANGKA='./__lencana';
const AKAR=new URL('./',self.registration.scope).pathname;
self.addEventListener('install',e=>{self.skipWaiting()});
self.addEventListener('activate',e=>{e.waitUntil(caches.keys().then(k=>Promise.all(k.filter(x=>x!==V).map(x=>caches.delete(x)))).then(()=>self.clients.claim()))});

const kabari=async(pesan,id)=>{const l=id?[await self.clients.get(id)].filter(Boolean):await self.clients.matchAll({type:'window'});l.forEach(c=>c.postMessage(pesan))};
const bersihkan=h=>{const o=new Headers(h);['content-encoding','content-length','transfer-encoding','set-cookie'].forEach(k=>o.delete(k));return o};
/* Halaman utama: hanya disimpan bila benar halaman DSM (bukan halaman login wifi umum atau galat server). Mengembalikan true bila isinya berubah. */
async function simpanCangkang(res){if(!res||res.status!==200||res.type!=='basic'||res.redirected)return false;
 const t=await res.text();if(!t.includes('id="app"')||!t.includes('assets/dsm.js'))return false;
 const c=await caches.open(V),l=await c.match(CANGKANG),lama=l?await l.text():'';if(lama===t)return false;
 await c.put(CANGKANG,new Response(t,{headers:bersihkan(res.headers)}));return !!lama;}
async function halaman(e){const c=await caches.open(V),lama=await c.match(CANGKANG);
 const net=fetch(e.request),olah=net.then(r=>{const s=r.clone();return simpanCangkang(s).catch(()=>false)}).catch(()=>false);
 e.waitUntil(olah);if(!lama)return net;
 const cepat=await Promise.race([net.catch(()=>null),new Promise(r=>setTimeout(r,700,null))]);
 if(cepat&&cepat.status<500)return cepat;
 e.waitUntil(olah.then(beda=>beda&&kabari({t:'versi'},e.resultingClientId)));return lama;}
async function cekVersi(){const r=await fetch('./',{cache:'no-cache',credentials:'same-origin'});if(await simpanCangkang(r))await kabari({t:'versi'});}

/* Berkas tampilan. Versi otomatis (?v=waktu berkas) dan foto (?f=isi berkas) tidak pernah berubah isinya; selain itu dicek ulang di belakang. */
const TETAP=u=>/^\d{10}$/.test(u.searchParams.get('v')||'')||/^[a-f0-9]{20}\./.test(u.searchParams.get('f')||'');
async function simpanAset(r,res){if(res.status!==200||res.type!=='basic'||res.redirected)return;const c=await caches.open(V),u=new URL(r.url||r,self.registration.scope);await c.put(r,res);
 const foto=u.searchParams.has('f'),k=(await c.keys()).filter(x=>new URL(x.url).pathname===u.pathname&&x.url!==u.href);
 await Promise.all((foto?k.slice(0,Math.max(0,k.length-29)):k).map(x=>c.delete(x)));}
async function aset(e,u){const c=await caches.open(V),k=await c.match(e.request,{ignoreVary:true});
 const ambil=()=>fetch(e.request).then(res=>{const s=res.clone();e.waitUntil(simpanAset(e.request,s).catch(()=>{}));return res});
 if(!k)return ambil();if(!TETAP(u))e.waitUntil(ambil().catch(()=>{}));return k;}
/* Halaman lain (Klaim, generator, DOS): tetap ambil dari server dulu seperti semula. */
const lain=r=>fetch(r).then(res=>{if(res.ok&&res.status===200&&new URL(r.url).origin===location.origin){const c=res.clone();caches.open(V).then(x=>x.put(r,c)).catch(()=>{})}return res}).catch(()=>caches.match(r).then(x=>x||Response.error()));

self.addEventListener('fetch',e=>{const r=e.request;if(r.method!=='GET'||r.headers.has('range')||r.destination==='video'||r.destination==='audio'||/api\.php|\/kpidata(\/|$)/.test(r.url))return;
 const u=new URL(r.url);if(u.origin===location.origin){
  if(r.mode==='navigate'&&(u.pathname===AKAR||u.pathname===AKAR+'index.php'))return e.respondWith(halaman(e));
  const p=u.pathname.slice(AKAR.length);
  if(r.mode!=='navigate'&&!/^(klaim|assets\/(dos|generator))\//.test(p)&&(u.searchParams.has('v')||u.searchParams.has('f')||/\.(png|jpe?g|webp|svg|ico|webmanifest|woff2?)$/.test(p)))return e.respondWith(aset(e,u));}
 e.respondWith(lain(r))});

/* Angka di ikon: bertambah saat notifikasi masuk ketika DSM tidak sedang dibuka, disamakan lagi oleh halaman setelah dibuka/dibaca. */
const angkaBaca=async()=>{const c=await caches.open(V),r=await c.match(ANGKA);return r?+(await r.text())||0:0},angkaTulis=async n=>{const c=await caches.open(V);await c.put(ANGKA,new Response(String(n)))};
self.addEventListener('message',e=>{const d=e.data||{};
 if(d.t==='lencana')e.waitUntil(angkaTulis(Math.max(0,+d.n||0)).catch(()=>{}));
 if(d.t==='cek')e.waitUntil(cekVersi().catch(()=>{}));
 if(d.t==='simpan')e.waitUntil((async()=>{const c=await caches.open(V);if(!await c.match(CANGKANG))await cekVersi();for(const a of (d.u||[]).slice(0,260)){const u=new URL(a,self.registration.scope);if(u.origin!==location.origin||await c.match(a,{ignoreVary:true}))continue;try{await simpanAset(u.href,await fetch(u.href,{credentials:'same-origin'}))}catch(x){}}})().catch(()=>{}))});
self.addEventListener('push',e=>{let d={};try{d=e.data.json()}catch(x){}const o={body:d.body||'',icon:'assets/icon-192.png?v=20270102',badge:'assets/badge-96.png',data:{url:d.url||'./'}};if(d.image)o.image=d.image;if(d.tag){o.tag=d.tag;o.renotify=true}
 const lencana=clients.matchAll({type:'window',includeUncontrolled:true}).then(l=>l.some(c=>c.visibilityState==='visible')?0:angkaBaca().then(n=>angkaTulis(n+1).then(()=>self.navigator.setAppBadge?self.navigator.setAppBadge(n+1):0))).catch(()=>{});
 e.waitUntil(Promise.all([self.registration.showNotification(d.title||'DSM',o),lencana]))});
self.addEventListener('notificationclick',e=>{e.notification.close();const u=new URL((e.notification.data&&e.notification.data.url)||'./',self.registration.scope).href;e.waitUntil(clients.matchAll({type:'window',includeUncontrolled:true}).then(l=>{for(const c of l){if('focus' in c){if('navigate' in c){return c.navigate(u).then(x=>(x||c).focus()).catch(()=>c.focus())}return c.focus()}}return clients.openWindow(u)}))});
