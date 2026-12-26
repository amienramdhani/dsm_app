/* DSM Koreksi Transaksi — antrean Perlu Ditinjau, pencarian transaksi, koreksi Sales efektif satu transaksi. Khusus Admin/Super Admin. */
(function(){
'use strict';
const E=s=>(typeof esc==='function'?esc(s):String(s??'').replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c])));
const N=n=>Number(n||0).toLocaleString('id-ID',{maximumFractionDigits:0});
const ID='txcPageApp';
let S={sel:new Map(),tab:'REVIEW',period:'',region:'',company:'',brand:'',date:'',q:'',page:1,size:25,boot:null,data:null,items:[],busy:false,msg:null};
let timer=null,seq=0;

const css=`
.txcWrap{grid-template-columns:minmax(0,1fr);display:grid;gap:12px}
.txcHero{display:flex;gap:12px;align-items:center;background:linear-gradient(135deg,#fff8ef,#fff);border:1px solid #f3dcc0;border-radius:16px;padding:12px 14px;box-shadow:0 6px 18px rgba(240,122,12,.08)}
.txcHero i{width:40px;height:40px;border-radius:12px;background:linear-gradient(135deg,#f07a0c,#ff9a3c);color:#fff;display:grid;place-items:center;font-style:normal;font-size:19px;flex:none}
.txcHero b{display:block;font-size:14px}.txcHero small{color:#6b7a90;font-weight:600;font-size:11.5px;line-height:1.4}
.txcTabs{display:flex;gap:6px;flex-wrap:wrap}.txcTabs button{border:1px solid #d7e0eb;background:#fff;color:#51647d;border-radius:99px;padding:8px 14px;font:800 12px system-ui;cursor:pointer}.txcTabs button.on{background:linear-gradient(135deg,#f07a0c,#ff9a3c);color:#fff;border-color:transparent;box-shadow:0 4px 10px rgba(240,122,12,.3)}
.txcTools{display:flex;gap:8px;flex-wrap:wrap;align-items:center}.txcTools .grow{flex:1 1 260px;min-width:180px}
.txcTools input,.txcTools select,.txcForm select,.txcForm textarea,.txcForm input{border:1px solid #d6e2ee;background:#fff;border-radius:11px;padding:9px 11px;font:600 12.5px system-ui;color:#16202e;max-width:100%;box-sizing:border-box}
.txcTools input.grow{width:100%}.txcForm textarea{width:100%;min-height:62px;resize:vertical}.txcForm select{width:100%}
.txcBtn{border:0;border-radius:11px;padding:10px 16px;font:800 12.5px system-ui;cursor:pointer;color:#fff;background:linear-gradient(135deg,#0A5BC4,#2B7BE0);box-shadow:0 5px 12px rgba(43,123,224,.28)}.txcBtn.warn{background:linear-gradient(135deg,#d94d65,#ef7388);box-shadow:0 5px 12px rgba(217,77,101,.25)}.txcBtn.ghost{background:#fff;color:#51647d;border:1px solid #d7e0eb;box-shadow:none}.txcBtn:disabled{opacity:.55;cursor:not-allowed}
.txcBox{border:1px solid #e0e7ef;border-radius:14px;overflow:auto;background:#fff;max-height:min(560px,62vh)}
.txcTbl{width:100%;border-collapse:collapse;font-size:12.5px}.txcTbl th{position:sticky;top:0;background:#f3f7fc;border-bottom:2px solid #cfdcec;text-align:left;font:800 10.5px system-ui;letter-spacing:.05em;color:#0A2E57;padding:9px 10px;white-space:nowrap}.txcTbl td{padding:9px 10px;border-bottom:1px solid #eef2f7;vertical-align:top}.txcTbl tr[data-i]{cursor:pointer}.txcTbl tr[data-i]:hover td{background:#fff8ef}.txcTbl .r{text-align:right;white-space:nowrap}
.txcTbl small{display:block;color:#7c8899;font-size:10.5px}
.txcTag{display:inline-block;border-radius:5px;padding:3px 7px;font:700 10px Inter,system-ui,sans-serif;white-space:nowrap}.txcTag.WAIT{background:#E3EEF9;color:#0B5CAD}.txcSrc{display:inline-block;margin-top:3px;border-radius:5px;padding:1px 6px;font:700 9.5px Inter,system-ui,sans-serif;white-space:nowrap;background:#EEF1F5;color:#48606F}.txcSrc.m{background:#DFF3EE;color:#0E7C6B}.txcSrc.k{background:#FFF1D6;color:#9A6400}.txcTag.KOREKSI{background:#f1eafc;color:#6d3fd8}.txcTag.TRANSFER{background:#e8f4ff;color:#1f6fc2}.txcTag.ST_BERBEDA{background:#fff1d6;color:#b86a00}.txcTag.none{background:#f1f3f6;color:#8a97a8}
.txcWhy{display:block;color:#b24259;font-size:10.5px;font-weight:700;margin-top:3px}
.txcPager{display:flex;gap:8px;align-items:center;justify-content:space-between;flex-wrap:wrap;font-size:12px;color:#51647d;font-weight:700}
.txcMsg{border-radius:12px;padding:10px 12px;font-size:12.5px;font-weight:700}.txcMsg.ok{background:#e8f7f0;color:#0e7a52;border:1px solid #bfe7d4}.txcMsg.bad{background:#fdecef;color:#b24259;border:1px solid #f4c6cf}.txcMsg.warn{background:#fff6e5;color:#8a5a00;border:1px solid #f1d9a5}
.txcOv{position:fixed;inset:0;background:rgba(15,25,40,.45);display:flex;align-items:center;justify-content:center;z-index:9000;padding:14px}
.txcModal{background:#fff;border-radius:20px;box-shadow:0 24px 60px rgba(20,40,80,.3);width:min(720px,100%);max-height:92vh;overflow:auto;padding:18px}
.txcModal h3{margin:0 0 4px;font-size:16px}.txcModal .sub{color:#7c8899;font-size:11.5px;font-weight:600;margin-bottom:12px}
.txcInfo{display:grid;grid-template-columns:repeat(3,minmax(0,1fr));gap:8px;margin-bottom:12px}.txcInfo div{background:#f8fafc;border:1px solid #e3e9f1;border-radius:10px;padding:8px}.txcInfo small{display:block;color:#7b889a;font:800 9.5px system-ui;text-transform:uppercase;letter-spacing:.05em}.txcInfo b{font-size:12.5px;word-break:break-word}
.txcChain{display:grid;grid-template-columns:1fr auto 1fr auto 1fr;gap:6px;align-items:stretch;margin-bottom:12px}.txcChain .c{border:1px solid #e1e7ef;border-radius:12px;padding:9px;background:#fff}.txcChain .c.eff{border-color:#f07a0c;background:#fff8ef}.txcChain small{display:block;color:#7b889a;font:800 9.5px system-ui;text-transform:uppercase;letter-spacing:.05em}.txcChain b{font-size:12.5px;display:block;margin-top:2px}.txcChain .ar{align-self:center;color:#9aa6b5;font-weight:800}
.txcForm label{display:block;font:800 10px system-ui;text-transform:uppercase;letter-spacing:.05em;color:#66778f;margin:10px 0 4px}
.txcHist{margin-top:12px;border-top:1px solid #eef2f7;padding-top:8px;font-size:11.5px;color:#51647d}.txcHist div{padding:4px 0}
.txcAct{display:flex;gap:8px;justify-content:flex-end;margin-top:14px;flex-wrap:wrap}
.txcCk{width:20px;height:20px;accent-color:#1E5FB8;cursor:pointer;vertical-align:middle}.txcTbl tr.sel td{background:#F2F7FE}
.txcBulk{position:sticky;bottom:8px;z-index:5;margin-top:10px;background:#15303F;color:#fff;border-radius:10px;padding:10px 12px}
.txcBulk .t{display:flex;justify-content:space-between;gap:8px;align-items:center;font-size:11.5px;margin-bottom:8px}.txcBulk .t a{color:#fff;font-weight:500;cursor:pointer;text-decoration:underline}
.txcBulk .b{display:grid;grid-template-columns:1fr 1fr;gap:8px}.txcBulk button{min-height:42px;border:0;border-radius:7px;background:#fff;color:#15303F;font:700 11px/1.35 Inter,system-ui,sans-serif;cursor:pointer;padding:5px 8px}.txcBulk button small{display:block;font-size:10px;font-weight:500;color:#48606F;text-transform:none!important}.txcBulk button:disabled{opacity:.5;cursor:not-allowed}
.txcToast{position:fixed;left:50%;top:18px;transform:translateX(-50%);z-index:9500;background:#fff;color:#15303F;border:1px solid #9FCDBF;border-left:5px solid #12866A;border-radius:9px;box-shadow:0 10px 28px rgba(15,60,120,.22);padding:11px 16px;font:500 12px/1.45 Inter,system-ui,sans-serif;max-width:min(560px,calc(100vw - 24px));box-sizing:border-box;cursor:pointer}.txcToast.warn{border-color:#EFCB86;border-left-color:#D98A00}.txcToast.bad{border-color:#F4C6CF;border-left-color:#B3261E}.txcToast b{display:block;margin-bottom:2px}
@media(max-width:760px){.txcToast{width:calc(100vw - 24px)}}
@media(max-width:760px){
 .txcBox{max-height:none;border:0;overflow:visible;background:transparent}
 .txcTbl thead{display:none}.txcTbl,.txcTbl tbody{display:block}.txcTbl tr[data-i]{display:grid;grid-template-columns:1fr 1fr;gap:4px 10px;background:#fff;border:1px solid #e0e7ef;border-radius:13px;padding:10px;margin-bottom:8px}
 .txcTbl td.ckc::before{display:none}.txcTbl td.ckc{grid-column:1/-1}
 .txcTbl td{display:block;border:0;padding:0}.txcTbl td::before{content:attr(data-l);display:block;color:#7b889a;font:800 9px system-ui;text-transform:uppercase;letter-spacing:.05em}.txcTbl td.wide{grid-column:1/-1}.txcTbl .r{text-align:left}
 .txcInfo{grid-template-columns:1fr 1fr}.txcChain{grid-template-columns:1fr}.txcChain .ar{display:none}
}`;
function addCss(){if(document.getElementById('txcStyle'))return;const s=document.createElement('style');s.id='txcStyle';s.textContent=css;document.head.appendChild(s)}
const root=()=>document.getElementById(ID);
const who=p=>p&&p.nik?`${E(p.nama||p.nik)}<small>${E(p.nik)}</small>`:'<small>—</small>';
const whoLine=p=>p&&p.nik?`${E(p.nama||p.nik)} (${E(p.nik)})`:'—';
const tag=it=>it.pending?'<span class="txcTag WAIT">MENUNGGU DIPROSES</span>':it.marker?`<span class="txcTag ${E(it.marker)}">${E(it.markerLabel)}</span>`:'<span class="muted">—</span>';
/* asal Sales efektif */
const src=it=>{const r=it.raw.nik,o=it.owner.nik,e=it.eff.nik,x=it.corrected?['k','HASIL KOREKSI']:r===e&&o===e?['','SAMA SEMUA']:e===r?['','IKUT FILE ST']:e===o?['m','IKUT MAINTAIN']:null;return x?`<span class="txcSrc ${x[0]}">${x[1]}</span>`:''};
/* pesan hasil di atas layar, terlihat dari posisi scroll mana pun */
let toastT=null;
function toast(t,h,m){document.querySelectorAll('.txcToast').forEach(x=>x.remove());clearTimeout(toastT);const e=document.createElement('div');e.className='txcToast '+t;e.setAttribute('role','status');e.innerHTML=`<b>${E(h)}</b>${E(m)}`;e.onclick=()=>e.remove();document.body.appendChild(e);toastT=setTimeout(()=>e.remove(),t==='ok'?7000:12000)}
/* setelah simpan: muat ulang diam-diam, lalu pantau antrean sampai koreksinya dipakai semua halaman */
let waitT=null;
const LATER='Sedang diproses, angka di menu lain menyusul.',NOW='Semua halaman sudah memakai Sales efektif yang baru.';
function after(queued){refresh();if(window.pqRefresh)window.pqRefresh();if(queued)watch()}
function refresh(){return S.tab==='SEARCH'?(S.date||S.q.trim().length>=3?search(true):null):S.tab==='DIFF'?null:load(true)}
function watch(){clearTimeout(waitT);waitT=setTimeout(async()=>{if(!root())return;let p=null;try{p=await rpc('apiPublishStatus',TOKEN)}catch(e){return watch()}
 if(p.status==='err'){toast('bad','Koreksi belum diproses','Publikasi gagal, koreksinya tetap tersimpan dan dicoba lagi otomatis.');return}
 if(p.status==='run'||(p.queue||[]).length)return watch();
 await refresh();try{S.boot.orphans=(await rpc('apiTxCorrBoot',TOKEN)).orphans;renderOrph()}catch(e){}if(root())toast('ok','Selesai diproses',NOW)},5000)}
const money=n=>'Rp '+N(n);

function shell(){
 const b=S.boot,r=root();if(!r)return;
 const tabs=[['REVIEW','Perlu Ditinjau'],['CORRECTED','Sudah Dikoreksi'],['KEEP','Kredit Tetap ke Penjual'],['SEARCH','Cari Transaksi'],['DIFF','Beda Region']];
 r.innerHTML=`<div class="txcWrap">
  <div class="txcHero"><i>✎</i><div><b>Koreksi Sales efektif satu transaksi</b><small>Hanya mengganti Sales penerima transaksi yang dipilih. Data ST mentah, kepemilikan dealer, target, dan transaksi lain tidak berubah. Total company tetap sama.</small></div></div>
  <div id="txcMsg"></div>
  <div id="txcOrph"></div>
  <div class="txcTabs">${tabs.map(t=>`<button type="button" data-tab="${t[0]}" class="${S.tab===t[0]?'on':''}">${t[1]}</button>`).join('')}</div>
  <div class="txcTools"${S.tab==='DIFF'?' style="display:none"':''}>
   <select id="txcPeriod" aria-label="Periode">${b.periods.map(p=>`<option value="${E(p)}"${p===S.period?' selected':''}>${E((window.dsmMonLabel||(x=>x))(p))}</option>`).join('')}</select>
   <select id="txcRegion" aria-label="Region"><option value="">Semua region</option>${b.regions.map(x=>`<option value="${E(x)}"${x===S.region?' selected':''}>${E(x)}</option>`).join('')}</select>
   <select id="txcCo" aria-label="Badan usaha"></select>
   <select id="txcBr" aria-label="Brand"></select>
   <span class="txcDt"><input type="date" id="txcDate" placeholder="Semua tanggal" aria-label="Tanggal transaksi" value="${E(S.date)}" min="${E((b.periods[b.periods.length-1]||S.period)+'-01')}" max="${E([(b.periods[0]||S.period)+'-31',new Date(Date.now()+7*36e5).toISOString().slice(0,10)].sort()[0])}"></span>
   <input id="txcQ" class="grow" placeholder="${S.tab==='SEARCH'?'Cari di semua kolom (min. 3 huruf)…':'Cari di semua kolom…'}" value="${E(S.q)}">
   ${S.tab==='SEARCH'?'<button type="button" class="txcBtn" id="txcGo">Cari</button>':`<select id="txcSize" aria-label="Jumlah baris">${[25,50,100].map(n=>`<option value="${n}"${n===S.size?' selected':''}>${n} baris</option>`).join('')}</select>`}
  </div>
  <div id="txcList"></div>
 </div>`;
 r.querySelectorAll('[data-tab]').forEach(x=>x.onclick=()=>{S.sel.clear();S.tab=x.dataset.tab;S.page=1;S.items=[];S.data=null;shell();renderOrph();if(S.tab==='DIFF')diffMount();else if(S.tab!=='SEARCH')load();else renderList()});
 r.querySelector('#txcPeriod').onchange=e=>{S.period=e.target.value;S.sel.clear();S.page=1;S.company='';S.brand='';S.date='';{const d=r.querySelector('#txcDate');if(d)d.value='';}coFill();S.tab==='SEARCH'?(S.items=[],renderList()):load()};
 r.querySelector('#txcRegion').onchange=e=>{S.region=e.target.value;S.page=1;S.tab==='SEARCH'?(S.items=[],renderList()):load()};
 coFill();[['#txcCo','company'],['#txcBr','brand']].forEach(([id,f])=>r.querySelector(id).onchange=e=>{S[f]=e.target.value;S.sel.clear();S.page=1;S.tab==='SEARCH'?(S.date||S.q.trim().length>=3?search():(S.items=[],renderList())):load()});
 /* tanggal di bulan lain = periode ikut pindah ke bulan itu */
 r.querySelector('#txcDate').onchange=e=>{const v=e.target.value;if(v===S.date)return;S.date=v;S.sel.clear();S.page=1;if(v&&v.slice(0,7)!==S.period&&b.periods.includes(v.slice(0,7))){S.period=v.slice(0,7);S.company='';S.brand='';S.items=[];S.data=null;shell();}S.tab==='SEARCH'?(S.date||S.q.trim().length>=3?search():(S.items=[],S.searched=false,renderList())):load()};
 const q=r.querySelector('#txcQ');q.oninput=()=>{S.q=q.value;if(S.tab==='SEARCH')return;clearTimeout(timer);timer=setTimeout(()=>{S.page=1;load()},380)};
 q.onkeydown=e=>{if(e.key==='Enter'){clearTimeout(timer);S.q=q.value;S.page=1;S.tab==='SEARCH'?search():load()}};
 const sz=r.querySelector('#txcSize');if(sz)sz.onchange=e=>{S.size=Number(e.target.value);S.page=1;load()};
 const go=r.querySelector('#txcGo');if(go)go.onclick=()=>{S.q=q.value;search()};
 showMsg();renderOrph();renderList();
}
/* Pilihan badan usaha & brand: yang ada di bulan terpilih. Tab CARI TRANSAKSI memakai semua yang dikenal + hasil pencarian. */
function coFill(){[['txcCo','companies','company','Semua badan usaha','Ketik badan usaha…'],['txcBr','brands','brand','Semua brand','Ketik brand…']].forEach(([id,k,f,all,ph])=>{const s=document.getElementById(id);if(!s)return;const m=S.boot?.[k]||{},l=new Set(S.tab==='SEARCH'?Object.values(m).flat():(m[S.period]||[]));(S.tab==='SEARCH'&&S.data&&S.data[k]||[]).forEach(x=>l.add(x));if(S[f])l.add(S[f]);
 s.innerHTML=`<option value="">${all}</option>`+[...l].sort().map(x=>`<option value="${E(x)}"${x===S[f]?' selected':''}>${E(x)}</option>`).join('');if(window.dsmSearchable)window.dsmSearchable(s,ph);});}
function diffMount(){const b=document.getElementById('txcList');if(!b)return;if(window.dsmRegionDiff)window.dsmRegionDiff.mount(b,S.period);else b.innerHTML='<div class="txcMsg bad">Modul Beda Region belum termuat. Muat ulang halaman.</div>';}
function showMsg(){const m=document.getElementById('txcMsg');if(!m)return;m.innerHTML=S.msg?`<div class="txcMsg ${E(S.msg.t)}">${E(S.msg.m)}</div>`:''}
/* Koreksi lepas: satu baris, isi dibuka bila perlu. Disembunyikan per perangkat; muncul lagi bila ada koreksi lepas lain. */
const HK='dsmTxcLepasSembunyi',O={open:false,sel:new Set()};
const hidden=()=>{try{return JSON.parse(localStorage.getItem(HK)||'[]')}catch(e){return O.hid||[]}};
const setHidden=l=>{O.hid=l;try{localStorage.setItem(HK,JSON.stringify(l))}catch(e){}};
function renderOrph(){
 const box=document.getElementById('txcOrph');if(!box)return;const o=S.boot?.orphans||[],n=o.length;
 O.sel.forEach(id=>{if(!o.some(x=>x.id===id))O.sel.delete(id)});
 if(!n){box.innerHTML='';return}
 const h=hidden();
 if(o.every(x=>h.includes(x.id))){box.innerHTML=`<div class="txoHid">${N(n)} koreksi lepas disembunyikan · <a data-o="show" role="button" tabindex="0">TAMPILKAN</a></div>`;}
 else{
  const ml=window.dsmMonLabel||(x=>x),dl=d=>d?(window.dsmDateLabel?dsmDateLabel(d):d):'—',per=[...new Set(o.map(x=>x.period))].sort().map(ml).join(', '),k=O.sel.size,dash='<span class="muted">—</span>';
  box.innerHTML=`<div class="txo"><div class="txoH"><span class="txoX"><b>${N(n)} KOREKSI LEPAS</b>${E(per)} · ${o.every(x=>x.why==='Baris tidak ada di data ST')?'transaksinya tidak ditemukan di data ST':'transaksinya berubah atau tidak ditemukan'}, jadi tidak diterapkan</span><button type="button" class="txoB" data-o="open" aria-expanded="${O.open}">${O.open?'TUTUP ▴':'LIHAT ▾'}</button><button type="button" class="txoB" data-o="hide">SEMBUNYIKAN</button></div>${O.open?`<div class="txoL"><table class="txoT"><thead><tr><th class="c"><input type="checkbox" class="txcCk" id="txoAll"${k===n?' checked':''} aria-label="Pilih semua koreksi lepas"></th><th>TANGGAL</th><th>BADAN USAHA</th><th>KODE DEALER</th><th>DOKUMEN</th><th>SKU</th><th class="r">UNIT / OMZET</th><th>DIKOREKSI KE</th><th>ALASAN</th><th></th></tr></thead><tbody>${o.map(x=>`<tr><td class="c"><input type="checkbox" class="txcCk" data-oi="${x.id}"${O.sel.has(x.id)?' checked':''} aria-label="Pilih koreksi"></td><td data-l="TANGGAL">${E(dl(x.date))}</td><td data-l="BADAN USAHA">${E(x.company)||dash}</td><td data-l="KODE DEALER">${E(x.dealer)||dash}${x.dealerNama?`<small>${E(x.dealerNama)}</small>`:''}</td><td data-l="DOKUMEN">${E(x.doc)||dash}${x.sub?`<small>${E(x.sub)}</small>`:''}</td><td data-l="SKU">${E(x.sku)||dash}</td><td class="r" data-l="UNIT / OMZET">${N(x.qty)}<small>${money(x.amount)}</small></td><td data-l="DIKOREKSI KE">${who(x.to)}</td><td data-l="ALASAN">${E(x.reason)}${x.why!=='Baris tidak ada di data ST'?`<small>${E(x.why)}</small>`:''}</td><td class="x"><button type="button" class="txoB" data-os="${x.id}">CARI</button></td></tr>`).join('')}</tbody></table></div><div class="txoF"><span>${k?N(k)+' dipilih':'Pilih koreksi yang mau dicabut'}</span><button type="button" class="txoB d" data-o="drop"${k?'':' disabled'}>CABUT ${k?N(k)+' ':''}TERPILIH</button></div>`:''}</div>`;
 }
 const keep=f=>{const y=window.scrollY,l=box.querySelector('.txoL'),t=l?l.scrollTop:0;f();renderOrph();const m=box.querySelector('.txoL');if(m)m.scrollTop=t;window.scrollTo(0,y)};
 box.querySelectorAll('[data-o]').forEach(b=>b.onclick=()=>{const a=b.dataset.o;a==='drop'?dropDialog():keep(()=>{if(a==='open')O.open=!O.open;else setHidden(a==='hide'?o.map(x=>x.id):[])})});
 box.querySelectorAll('[data-oi]').forEach(c=>c.onchange=()=>keep(()=>{const id=Number(c.dataset.oi);c.checked?O.sel.add(id):O.sel.delete(id)}));
 const al=box.querySelector('#txoAll');if(al){al.indeterminate=O.sel.size>0&&O.sel.size<n;al.onchange=()=>keep(()=>{o.forEach(x=>al.checked?O.sel.add(x.id):O.sel.delete(x.id))})}
 box.querySelectorAll('[data-os]').forEach(b=>b.onclick=()=>{const x=o.find(z=>z.id===Number(b.dataset.os));
  Object.assign(S,{tab:'SEARCH',period:x.period,region:'',company:'',brand:'',date:'',q:x.doc,page:1,items:[],data:null});S.sel.clear();shell();search().then(()=>{const l=document.querySelector('.txcTools');if(l&&l.getBoundingClientRect().bottom>window.innerHeight-160)l.scrollIntoView({block:'center'})})});
}
function dropDialog(){
 const ids=[...O.sel],n=ids.length;if(!n)return;
 const o=overlay(`<h3>Cabut ${N(n)} koreksi lepas</h3><div class="sub">Koreksi ini memang tidak sedang diterapkan, jadi angka tidak berubah. Riwayatnya tetap tersimpan.</div><div class="txcForm"><label for="txoWhy">Alasan (min. 5 karakter)</label><textarea id="txoWhy"></textarea><div id="txcErr"></div></div><div class="txcAct"><button type="button" class="txcBtn ghost" id="txcCancel">Batal</button><button type="button" class="txcBtn" id="txoGo">Cabut ${N(n)} koreksi</button></div>`);
 o.querySelector('#txcCancel').onclick=closeModal;
 o.querySelector('#txoGo').onclick=async()=>{
  const why=o.querySelector('#txoWhy').value.trim(),err=o.querySelector('#txcErr'),btn=o.querySelector('#txoGo');
  if(why.length<5){err.innerHTML='<div class="txcMsg bad">Isi alasan minimal 5 karakter.</div>';return}
  S.saving=true;btn.disabled=true;btn.textContent='Menyimpan…';
  try{const r=await rpc('apiTxCorrDrop',TOKEN,ids,why);S.saving=false;closeModal();O.sel.clear();S.boot.orphans=S.boot.orphans.filter(x=>!ids.includes(x.id));renderOrph();toast('ok',N(r.dropped)+' koreksi lepas dicabut','Angka tidak berubah.');}
  catch(e){S.saving=false;btn.disabled=false;btn.textContent=`Cabut ${N(n)} koreksi`;err.innerHTML=`<div class="txcMsg bad">${E(e.message||String(e))}</div>`}
 };
}
function rowHtml(it,i){
 return `<tr data-i="${i}" class="${S.sel.has(it.key)?'sel':''}"><td data-l="Pilih" class="ckc"><input type="checkbox" class="txcCk" data-ck="${E(it.key)}"${S.sel.has(it.key)?' checked':''} aria-label="Pilih transaksi"></td><td data-l="Tanggal">${E(window.dsmDateLabel?dsmDateLabel(it.date):it.date)}</td>
  <td data-l="Badan usaha" class="txcCoTd">${it.company?E(it.company):'<span class="muted">—</span>'}</td>
  <td data-l="Dealer" class="wide"><b>${E(it.dealer||it.induk)}</b><small>${E(it.customer)} · ${E(it.region)}</small></td>
  <td data-l="Dokumen">${E(it.doc)}${it.line?`<small>baris ${E(it.line)}</small>`:''}</td><td data-l="No. referensi">${it.ref?E(it.ref):'<span class="muted">—</span>'}</td>
  <td data-l="Brand / SKU">${E(it.brand)}<small>${E(it.sku)}</small></td>
  <td data-l="Unit / omzet" class="r">${N(it.qty)}<small>${money(it.amount)}</small></td>
  <td data-l="Sales di file ST">${who(it.raw)}</td>
  <td data-l="Sales maintain">${it.owner.nik?who(it.owner):'<small>Belum tercatat</small>'}</td>
  <td data-l="Sales efektif" class="txcEff">${who(it.eff)}${src(it)}</td>
  <td data-l="Keterangan" class="wide">${tag(it)}${it.review&&it.why&&!it.pending?`<span class="txcWhy">${E(it.why)}</span>`:''}</td></tr>`;
}
function renderList(){
 const box=document.getElementById('txcList');if(!box)return;
 if(S.busy){box.innerHTML='<p class="hint">Memuat…</p>';return}
 if(S.tab==='SEARCH'&&!S.items.length&&!S.searched){box.innerHTML='<div class="txcMsg warn">Cari transaksi mana pun pada periode terpilih untuk dikoreksi, misalnya dari nomor invoice atau kode dealer.</div>';return}
 if(!S.items.length){box.innerHTML=`<div class="txcMsg ok">${S.tab==='REVIEW'?'Tidak ada transaksi yang perlu ditinjau pada filter ini.':S.tab==='CORRECTED'?'Belum ada transaksi yang dikoreksi pada filter ini.':S.tab==='KEEP'?'Tidak ada transaksi penjual kredit-tetap yang pemilik dealernya berbeda pada filter ini.':'Tidak ada transaksi yang cocok.'}</div>`;return}
 const d=S.data||{};
 box.innerHTML=`<div class="txcBox"><table class="txcTbl"><thead><tr><th><input type="checkbox" class="txcCk" id="txcAll" aria-label="Pilih semua di halaman"></th><th>TANGGAL</th><th class="txcCoTd">BADAN USAHA</th><th>DEALER</th><th>DOKUMEN</th><th>NO. REFERENSI</th><th>BRAND / SKU</th><th class="r">UNIT / OMZET</th><th>SALES DI FILE ST</th><th>SALES MAINTAIN</th><th class="txcEff">SALES EFEKTIF</th><th>KETERANGAN</th></tr></thead><tbody>${S.items.map(rowHtml).join('')}</tbody></table></div>
  <div class="txcPager"><span>${S.tab==='SEARCH'?`Menampilkan ${S.items.length} dari ${N(d.total)} transaksi${d.capped?' — persempit pencarian untuk melihat sisanya':''}`:`${N(d.total)} transaksi · halaman ${d.page} dari ${d.pages}`}</span>${S.tab==='SEARCH'?'':`<span><button type="button" class="txcBtn ghost" id="txcPrev"${d.page<=1?' disabled':''}>‹ Sebelumnya</button> <button type="button" class="txcBtn ghost" id="txcNext"${d.page>=d.pages?' disabled':''}>Berikutnya ›</button></span>`}</div>`;
 box.querySelectorAll('tr[data-i]').forEach(tr=>tr.onclick=e=>{if(e.target.closest('.ckc'))return;detail(S.items[Number(tr.dataset.i)])});
 box.querySelectorAll('[data-ck]').forEach(c=>c.onchange=()=>{c.checked?S.sel.set(c.dataset.ck,itemOf(c.dataset.ck)):S.sel.delete(c.dataset.ck);c.closest('tr').classList.toggle('sel',c.checked);bulkBar();syncAll()});
 const all=box.querySelector('#txcAll');if(all)all.onchange=()=>{box.querySelectorAll('[data-ck]').forEach(c=>{c.checked=all.checked;all.checked?S.sel.set(c.dataset.ck,itemOf(c.dataset.ck)):S.sel.delete(c.dataset.ck);c.closest('tr').classList.toggle('sel',all.checked)});bulkBar()};
 syncAll();bulkBar();
 const pv=box.querySelector('#txcPrev'),nx=box.querySelector('#txcNext');if(pv)pv.onclick=()=>{S.page--;load()};if(nx)nx.onclick=()=>{S.page++;load()};
}
const itemOf=k=>S.items.find(x=>x.key===k);
function syncAll(){const a=document.getElementById('txcAll');if(!a)return;const cs=[...document.querySelectorAll('[data-ck]')];a.checked=cs.length>0&&cs.every(c=>c.checked);a.indeterminate=!a.checked&&cs.some(c=>c.checked)}
const LAB={RAW:'SALES DI FILE ST',OWNER:'SALES MAINTAIN'};
/* Rencana koreksi massal: siapa tujuannya dan berapa yang benar-benar berubah (server memeriksa ulang). */
function plan(mode){
 const f=mode==='RAW'?'raw':'owner',A=[...S.sel.values()],keep=A.filter(x=>x.marker==='KREDIT_TETAP').length,B=A.filter(x=>x.marker!=='KREDIT_TETAP'),none=B.filter(x=>!x[f].nik).length,go=B.filter(x=>x[f].nik&&x[f].nik!==x.eff.nik),same=B.length-none-go.length;
 const nm=l=>[...new Map(l.map(x=>[x[f].nik,x[f].nama||x[f].nik])).values()],all=nm(A.filter(x=>x[f].nik));
 const skip=[same&&same+' sudah sesuai',none&&none+' belum tercatat',keep&&keep+' kredit tetap'].filter(Boolean).join(', ');
 return {go,skip,to:nm(go),name:!all.length?'BELUM TERCATAT':all.length===1?all[0]:all.length+' SALES',note:go.length?`${N(go.length)} transaksi berubah${skip?', '+skip:''}`:same===A.length?'Semua sudah sesuai, tidak ada yang berubah':'Tidak ada yang berubah: '+skip};
}
function bulkBar(){
 let b=document.getElementById('txcBulk');const n=S.sel.size;
 if(!n){if(b)b.remove();return}
 if(!b){b=document.createElement('div');b.id='txcBulk';b.className='txcBulk';(document.getElementById('txcList')||root()).appendChild(b)}
 const bt=m=>{const p=plan(m);return `<button type="button" data-bm="${m}"${p.go.length?'':' disabled'}>JADIKAN ${LAB[m]} · ${E(p.name)}<small>${E(p.note)}</small></button>`};
 b.innerHTML=`<div class="t"><b>${N(n)} transaksi dipilih</b><a id="txcClr">Batalkan pilihan</a></div><div class="b">${bt('RAW')}${bt('OWNER')}</div>`;
 b.querySelector('#txcClr').onclick=()=>{S.sel.clear();renderList()};
 b.querySelectorAll('[data-bm]').forEach(x=>x.onclick=()=>bulkDialog(x.dataset.bm));
}
function bulkDialog(mode){
 const pl=plan(mode),n=pl.go.length;if(!n)return;
 const tos=pl.to.length>3?pl.to.slice(0,3).join(', ')+' dan '+(pl.to.length-3)+' lainnya':pl.to.join(', ');
 const o=overlay(`<h3>Koreksi ${N(n)} transaksi</h3><div class="sub">Periode ${E((window.dsmMonLabel||(x=>x))(S.period))} · kredit pindah ke <b>${E(tos)}</b> (${mode==='RAW'?'Sales di file ST':'Sales maintain'}).${pl.skip?' Dilewati: '+E(pl.skip)+'.':''}</div>
  <div class="txcForm"><label for="txcBWhy">Alasan koreksi (min. 5 karakter)</label><textarea id="txcBWhy" placeholder="Contoh: dealer salah kode induk, dikembalikan ke pemilik"></textarea><div id="txcErr"></div></div>
  <div class="txcAct"><button type="button" class="txcBtn ghost" id="txcCancel">Batal</button><button type="button" class="txcBtn" id="txcBGo">Proses ${N(n)} transaksi</button></div>`);
 o.querySelector('#txcCancel').onclick=closeModal;
 o.querySelector('#txcBGo').onclick=async()=>{
  const why=o.querySelector('#txcBWhy').value.trim(),err=o.querySelector('#txcErr'),btn=o.querySelector('#txcBGo');
  if(why.length<5){err.innerHTML='<div class="txcMsg bad">Isi alasan minimal 5 karakter.</div>';return}
  if(n>200){err.innerHTML='<div class="txcMsg bad">Maksimal 200 transaksi per proses. Kurangi pilihan.</div>';return}
  S.saving=true;btn.disabled=true;btn.textContent='Menyimpan…';err.innerHTML='<div class="txcMsg warn">Menyimpan koreksi, jangan tutup halaman.</div>';
  try{const r=await rpc('apiTxCorrBulk',TOKEN,S.period,pl.go.map(x=>x.key),mode,why);S.saving=false;closeModal();S.sel.clear();
   const sk=Object.entries(r.skipped||{}).map(([k,v])=>v+' '+k).join(', ');
   if(r.changed)toast('ok',N(r.changed)+' koreksi tersimpan',`Kredit pindah ke ${tos}.${sk?' Dilewati: '+sk+'.':''} ${r.queued?LATER:NOW}`);else toast('warn','Tidak ada yang diubah',sk?'Dilewati: '+sk+'.':'');after(r.changed&&r.queued);}
  catch(e){S.saving=false;btn.disabled=false;btn.textContent='Proses '+N(n)+' transaksi';err.innerHTML=`<div class="txcMsg bad">${E(e.message||String(e))}</div>`}
 };
}
async function load(quiet){
 const my=++seq;if(!quiet){S.busy=true;renderList();}
 try{const r=await rpc('apiTxCorrList',TOKEN,{period:S.period,status:S.tab,region:S.region,company:S.company,brand:S.brand,date:S.date,q:S.q,page:S.page,size:S.size});if(my!==seq)return;S.data=r;S.items=r.items;S.searched=true;if(quiet!==true&&r.items.some(x=>x.pending))watch();}
 catch(e){if(my!==seq||quiet===true)return;S.items=[];S.msg={t:'bad',m:e.message||String(e)};showMsg();}
 S.busy=false;const q=quiet===true&&document.querySelector('#txcList .txcBox'),y=q?q.scrollTop:0,wy=window.scrollY;S.sel.forEach((v,k)=>{const n=itemOf(k);if(n)S.sel.set(k,n)});renderList();if(quiet===true){const b=document.querySelector('#txcList .txcBox');if(b)b.scrollTop=y;window.scrollTo(0,wy)}
}
async function search(quiet){
 const my=++seq;if(!quiet){S.busy=true;S.msg=null;showMsg();renderList();}
 try{const r=await rpc('apiTxCorrSearch',TOKEN,{period:S.period,region:S.region,company:S.company,brand:S.brand,date:S.date,q:S.q});if(my!==seq)return;S.data=r;S.items=r.items;S.searched=true;if(quiet!==true&&r.items.some(x=>x.pending))watch();coFill();}
 catch(e){if(my!==seq||quiet===true)return;S.items=[];S.searched=false;S.msg={t:'bad',m:e.message||String(e)};showMsg();}
 S.busy=false;const q=quiet===true&&document.querySelector('#txcList .txcBox'),y=q?q.scrollTop:0,wy=window.scrollY;S.sel.forEach((v,k)=>{const n=itemOf(k);if(n)S.sel.set(k,n)});renderList();if(quiet===true){const b=document.querySelector('#txcList .txcBox');if(b)b.scrollTop=y;window.scrollTo(0,wy)}
}
function overlay(html){
 closeModal();const o=document.createElement('div');o.className='txcOv';o.id='txcOv';o.innerHTML=`<div class="txcModal" role="dialog" aria-modal="true">${html}</div>`;
 o.addEventListener('mousedown',e=>{if(e.target===o&&!S.saving)closeModal()});document.body.appendChild(o);return o;
}
function closeModal(){const o=document.getElementById('txcOv');if(o)o.remove()}
async function detail(it){
 if(!it)return;
 const cands=(S.boot.candidates||[]).filter(c=>c.nik!==it.eff.nik);
 const o=overlay(`<h3>Koreksi transaksi</h3><div class="sub">${E(it.doc)}${it.line?' · baris '+E(it.line):''} · ${E(it.date)}</div>
  <div class="txcInfo"><div><small>Badan usaha</small><b>${E(it.company||'—')}</b></div><div><small>Dealer</small><b>${E(it.dealer||it.induk)}</b></div><div><small>Kode / Region</small><b>${E(it.customer)} · ${E(it.region)}</b></div><div><small>Brand / SKU</small><b>${E(it.brand)} · ${E(it.sku)}</b></div><div><small>Unit</small><b>${N(it.qty)}</b></div><div><small>Omzet</small><b>${money(it.amount)}</b></div><div><small>Keterangan</small><b>${tag(it)}</b></div></div>
  <div class="txcChain"><div class="c"><small>Sales di file ST</small><b>${whoLine(it.raw)}</b></div><span class="ar">›</span><div class="c"><small>Sales maintain</small><b>${it.owner.nik?whoLine(it.owner):'Belum tercatat'}</b></div><span class="ar">›</span><div class="c eff"><small>Sales efektif sekarang</small><b>${whoLine(it.eff)}</b></div></div>
  ${it.review&&it.why?`<div class="txcMsg warn">${E(it.why)}</div>`:''}
  <div class="txcForm"><label for="txcTo">Sales efektif yang benar</label><select id="txcTo"><option value="">Pilih Sales…</option>${cands.map(c=>`<option value="${E(c.nik)}" data-nama="${E(c.nama)}" data-role="${E(c.role||'')}" data-region="${E(c.region||'')}" data-nik="${E(c.nik)}">${E(c.nama)} · ${E(c.nik)}${c.region?' · '+E(c.region):''}</option>`).join('')}</select>
  <label for="txcWhyIn">Alasan koreksi (min. 5 karakter)</label><textarea id="txcWhyIn" placeholder="Contoh: transaksi dikerjakan Sales B, tercatat di Sales A pada ST"></textarea>
  <div id="txcErr"></div></div>
  <div class="txcAct">${it.corrId?'<button type="button" class="txcBtn warn" id="txcRev">Cabut koreksi</button>':''}<button type="button" class="txcBtn ghost" id="txcCancel">Tutup</button><button type="button" class="txcBtn" id="txcSave">Simpan koreksi</button></div>
  <div class="txcHist" id="txcHist"><i>Memuat riwayat…</i></div>`);
 try{if(typeof window.dsmPersonSelect==='function')window.dsmPersonSelect(o.querySelector('#txcTo'),{title:'Pilih Sales efektif',ph:'Pilih Sales…'});else if(typeof window.dsmSearchable==='function')window.dsmSearchable(o.querySelector('#txcTo'),'Ketik nama / NIK Sales…')}catch(e){}
 o.querySelector('#txcCancel').onclick=closeModal;
 const rv=o.querySelector('#txcRev');if(rv)rv.onclick=()=>{closeModal();revokeDialog(it.corrId)};
 o.querySelector('#txcSave').onclick=()=>save(it,o);
 try{const h=await rpc('apiTxCorrHistory',TOKEN,it.key);const hb=o.querySelector('#txcHist');if(hb)hb.innerHTML=h.items.length?'<b>Riwayat koreksi</b>'+h.items.map(x=>`<div>${E(x.at.slice(0,16).replace('T',' '))} · ${whoLine(x.from)} → ${whoLine(x.to)} · ${E(x.reason)} · oleh ${E(x.actor)}${x.active?' <b>(aktif)</b>':` · dicabut${x.revokeReason?': '+E(x.revokeReason):''}`}</div>`).join(''):'<i>Belum ada koreksi untuk transaksi ini.</i>'}catch(e){const hb=o.querySelector('#txcHist');if(hb)hb.innerHTML=''}
}
async function save(it,o){
 const to=o.querySelector('#txcTo').value,why=o.querySelector('#txcWhyIn').value.trim(),err=o.querySelector('#txcErr');
 if(!to){err.innerHTML='<div class="txcMsg bad">Pilih Sales yang benar.</div>';return}
 if(why.length<5){err.innerHTML='<div class="txcMsg bad">Isi alasan minimal 5 karakter.</div>';return}
 const btn=o.querySelector('#txcSave');S.saving=true;btn.disabled=true;btn.textContent='Menyimpan…';err.innerHTML='<div class="txcMsg warn">Menyimpan koreksi, jangan tutup halaman.</div>';
 try{const r=await rpc('apiTxCorrSave',TOKEN,it.period,it.key,to,why);S.saving=false;closeModal();S.sel.delete(it.key);toast('ok','1 koreksi tersimpan',`Kredit pindah dari ${r.from.nama||r.from.nik} ke ${r.to.nama||r.to.nik}. ${r.queued?LATER:NOW}`);after(r.queued);}
 catch(e){S.saving=false;btn.disabled=false;btn.textContent='Simpan koreksi';err.innerHTML=`<div class="txcMsg bad">${E(e.message||String(e))}</div>`}
}
function revokeDialog(id){
 const o=overlay(`<h3>Cabut koreksi</h3><div class="sub">Atribusi transaksi kembali ke hasil sebelum koreksi (Sales di file ST atau pemilik dealer-brand pada tanggal itu).</div><div class="txcForm"><label for="txcRevWhy">Alasan pencabutan (min. 5 karakter)</label><textarea id="txcRevWhy"></textarea><div id="txcErr"></div></div><div class="txcAct"><button type="button" class="txcBtn ghost" id="txcCancel">Batal</button><button type="button" class="txcBtn warn" id="txcRevGo">Cabut koreksi</button></div>`);
 o.querySelector('#txcCancel').onclick=closeModal;
 o.querySelector('#txcRevGo').onclick=async()=>{
  const why=o.querySelector('#txcRevWhy').value.trim(),err=o.querySelector('#txcErr'),btn=o.querySelector('#txcRevGo');
  if(why.length<5){err.innerHTML='<div class="txcMsg bad">Isi alasan minimal 5 karakter.</div>';return}
  S.saving=true;btn.disabled=true;btn.textContent='Menyimpan…';err.innerHTML='<div class="txcMsg warn">Menyimpan, jangan tutup halaman.</div>';
  try{const r=await rpc('apiTxCorrRevoke',TOKEN,id,why);S.saving=false;closeModal();toast('ok','Koreksi dicabut','Kredit kembali ke Sales sebelum koreksi. '+(r.queued?LATER:NOW));after(r.queued);S.boot=await rpc('apiTxCorrBoot',TOKEN);renderOrph();}
  catch(e){S.saving=false;btn.disabled=false;btn.textContent='Cabut koreksi';err.innerHTML=`<div class="txcMsg bad">${E(e.message||String(e))}</div>`}
 };
}
async function openPage(id){
 addCss();const r=document.getElementById(id||ID);if(!r)return;
 try{S.boot=await rpc('apiTxCorrBoot',TOKEN)}catch(e){r.innerHTML='<div class="banner bad">'+E(e.message||String(e))+'</div>';return}
 S.sel.clear();S.period=S.period||S.boot.period;S.tab='REVIEW';S.page=1;S.q='';S.region='';S.items=[];S.data=null;S.msg=null;S.searched=false;
 shell();load();
}
window.dsmTxCorrection={openPage};
})();
