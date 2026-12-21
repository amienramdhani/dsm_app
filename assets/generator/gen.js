/* 19 Des 2026 (mockup dsm-admin-rapikan no.3): ikon garis pengganti emoji. */
const GI={"prod": "<svg class=\"gico\" viewBox=\"0 0 24 24\" width=\"18\" height=\"18\" fill=\"none\" stroke=\"currentColor\" stroke-width=\"1.8\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><path d=\"M3 7l9-4 9 4-9 4-9-4z\"/><path d=\"M3 7v10l9 4 9-4V7\"/><path d=\"M12 11v10\"/></svg>", "cust": "<svg class=\"gico\" viewBox=\"0 0 24 24\" width=\"18\" height=\"18\" fill=\"none\" stroke=\"currentColor\" stroke-width=\"1.8\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><path d=\"M3 10l2-6h14l2 6\"/><path d=\"M4 10v10h16V10\"/><path d=\"M9 20v-6h6v6\"/></svg>", "sales": "<svg class=\"gico\" viewBox=\"0 0 24 24\" width=\"18\" height=\"18\" fill=\"none\" stroke=\"currentColor\" stroke-width=\"1.8\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><circle cx=\"12\" cy=\"8\" r=\"4\"/><path d=\"M4 21c1-4 4-6 8-6s7 2 8 6\"/></svg>", "tag": "<svg class=\"gico\" viewBox=\"0 0 24 24\" width=\"18\" height=\"18\" fill=\"none\" stroke=\"currentColor\" stroke-width=\"1.8\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><path d=\"M20 12l-8 8-9-9V3h8z\"/><circle cx=\"7.5\" cy=\"7.5\" r=\"1.5\"/></svg>", "div": "<svg class=\"gico\" viewBox=\"0 0 24 24\" width=\"18\" height=\"18\" fill=\"none\" stroke=\"currentColor\" stroke-width=\"1.8\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><rect x=\"4\" y=\"3\" width=\"16\" height=\"18\" rx=\"1\"/><path d=\"M9 7h2M13 7h2M9 11h2M13 11h2M9 15h2M13 15h2\"/></svg>", "map": "<svg class=\"gico\" viewBox=\"0 0 24 24\" width=\"18\" height=\"18\" fill=\"none\" stroke=\"currentColor\" stroke-width=\"1.8\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><path d=\"M9 4L3 6v14l6-2 6 2 6-2V4l-6 2-6-2z\"/><path d=\"M9 4v14M15 6v14\"/></svg>", "bank": "<svg class=\"gico\" viewBox=\"0 0 24 24\" width=\"18\" height=\"18\" fill=\"none\" stroke=\"currentColor\" stroke-width=\"1.8\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><path d=\"M3 9l9-5 9 5\"/><path d=\"M5 9v9M10 9v9M14 9v9M19 9v9M3 20h18\"/></svg>", "hp": "<svg class=\"gico\" viewBox=\"0 0 24 24\" width=\"18\" height=\"18\" fill=\"none\" stroke=\"currentColor\" stroke-width=\"1.8\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><rect x=\"7\" y=\"2\" width=\"10\" height=\"20\" rx=\"2\"/><path d=\"M11 18h2\"/></svg>"};
'use strict';
const $=id=>document.getElementById(id);
const f=n=>Math.round(n||0).toLocaleString('id-ID');
const rp=n=>{const a=Math.abs(n);return 'Rp '+(a>=1e9?(n/1e9).toLocaleString('id-ID',{maximumFractionDigits:2})+' M':a>=1e6?(n/1e6).toLocaleString('id-ID',{maximumFractionDigits:1})+' jt':f(n))};
const esc=s=>String(s??'').replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
const N=v=>String(v??'').trim().toUpperCase().replace(/\s+/g,' ');
function toast(t){const e=$('toast');e.textContent=t;e.classList.add('on');clearTimeout(e._t);e._t=setTimeout(()=>e.classList.remove('on'),2600)}
const HOST=(()=>{try{return window.parent!==window&&window.parent.dsmGen||null}catch(e){return null}})();
const STORE={set:{ver:0,data:null},preset:{ver:0,data:null},dec:{ver:0,data:null},sales:{ver:0,data:null}};
const SKEY={set:'set',preset:'preset',bpdec:'dec'},clone=v=>JSON.parse(JSON.stringify(v));
const LS={get(k,d){if(k in SKEY){const v=STORE[SKEY[k]].data;return v==null?d:clone(v)}if(k==='master')return null;try{const v=localStorage.getItem('dsmgen_'+k);return v==null?d:JSON.parse(v)}catch(e){return d}},
 set(k,v){if(k==='master')return true;if(k in SKEY){pushStore(SKEY[k],v);return true}try{localStorage.setItem('dsmgen_'+k,JSON.stringify(v));return true}catch(e){return false}}};
let SAVING=Promise.resolve(true);const PEND={};
function pushStore(sec,data){STORE[sec].data=clone(data);PEND[sec]=clone(data);
 SAVING=SAVING.then(async()=>{if(!(sec in PEND))return true;const d=PEND[sec];delete PEND[sec];
  try{const r=await HOST.rpc('apiGenSave',sec,d,STORE[sec].ver);STORE[sec].ver=r.ver;if(!(sec in PEND))STORE[sec].data=r.data;return true}
  catch(e){alert('Belum tersimpan di server: '+e.message);return false}});
 return SAVING}

/* ---------- worker (SheetJS) ---------- */
const WORKER_SRC=`
self.onmessage=function(ev){const {id,kind,buf}=ev.data;
 try{
  const wb=XLSX.read(buf,{type:'array',dense:true,cellDates:false});
  if(kind==='master'){const out={};for(const n of wb.SheetNames){out[n]=XLSX.utils.sheet_to_json(wb.Sheets[n],{header:1,raw:true,defval:null,blankrows:false})}
   self.postMessage({id,ok:true,sheets:out});return}
  let name=wb.SheetNames.find(n=>n.trim().toUpperCase()==='RAW DATA')||wb.SheetNames[0];
  const ws=wb.Sheets[name];const off=ws['!ref']?XLSX.utils.decode_range(ws['!ref']).s.r:0;const rows=XLSX.utils.sheet_to_json(ws,{header:1,raw:true,defval:null,blankrows:true});
  let h=-1;for(let i=0;i<Math.min(40,rows.length);i++){const r=(rows[i]||[]).map(x=>String(x??'').trim().toUpperCase());if(r.includes('KODE BARANG')&&r.some(x=>x.startsWith('NO TRANS'))){h=i;break}}
  if(h<0)throw new Error('Header tidak ketemu di sheet "'+name+'" (cari kolom NO TRANS. dan KODE BARANG).');
  const heads=rows[h].map(x=>String(x??'').trim().toUpperCase());
  const idx=k=>heads.indexOf(k), last=k=>heads.lastIndexOf(k);
  const C={tgl:idx('TANGGAL'),doc:heads.findIndex(x=>x.startsWith('NO TRANS')),sj:idx('NOMOR SJ'),gd:idx('KODE GUDANG'),cust:idx('KODE CUSTOMER'),custName:idx('CUSTOMER'),sku:idx('KODE BARANG'),skuName:idx('NAMA BARANG'),qty:idx('QTY'),amt:idx('DPP+PPN'),brand:idx('BRAND'),kat:idx('KATEGORI PRODUK')>=0?idx('KATEGORI PRODUK'):idx('KATEGORI'),div:idx('DIVISI'),reg:idx('REGION'),regInd:idx('REGION INDUK'),sales:last('SALES PERSON'),bu:idx('BADAN USAHA'),status:idx('STATUS'),type:idx('TYPE'),indukCode:idx('KODE INDUK CUSTOMER')>=0?idx('KODE INDUK CUSTOMER'):idx('KODE INDUK CUTOMER'),indukName:idx('NAMA INDUK CUSTOMER')>=0?idx('NAMA INDUK CUSTOMER'):idx('NAMA INDUK CUTOMER'),kota:idx('KOTA')};
  const miss=['tgl','doc','cust','sku','qty','amt','sales','bu'].filter(k=>C[k]<0);
  if(miss.length)throw new Error('Kolom wajib tidak ada: '+miss.join(', '));
  const keys=Object.keys(C),out=[];let imei=0;
  for(let i=h+1;i<rows.length;i++){const r=rows[i];if(!r)continue;if(r[C.doc]==null&&r[C.sku]==null&&r[C.qty]==null)continue;if(r[C.qty]==null||r[C.qty]===''){imei++;continue}
   const o=new Array(keys.length+1);for(let j=0;j<keys.length;j++){const c=C[keys[j]];o[j]=c<0?null:r[c]}o[keys.length]=i+off+1;out.push(o)}
  self.postMessage({id,ok:true,sheet:name,headRow:h+off+1,keys,rows:out,imei,ncol:heads.length});
 }catch(e){self.postMessage({id,ok:false,err:e.message||String(e)})}
};`;
let worker=null,wid=0;const pend={};
function getWorker(){if(worker)return worker;const blob=new Blob(['importScripts('+JSON.stringify(new URL('xlsx.lib.js?g=1',location.href).href)+');\n'+WORKER_SRC],{type:'text/javascript'});worker=new Worker(URL.createObjectURL(blob));worker.onmessage=e=>{const p=pend[e.data.id];delete pend[e.data.id];e.data.ok?p.res(e.data):p.rej(new Error(e.data.err))};worker.onerror=e=>{Object.values(pend).forEach(p=>p.rej(new Error(e.message||'Worker error')))};return worker}
function parse(kind,buf){return new Promise((res,rej)=>{const id=++wid;pend[id]={res,rej};getWorker().postMessage({id,kind,buf},[buf])})}

/* ---------- helpers ---------- */
function code(v){if(v==null)return '';if(typeof v==='number'){if(Number.isInteger(v))return v.toFixed(0);return String(v)}return String(v).trim().replace(/\.0$/,'')}
function serialToISO(v){if(v==null||v==='')return null;let d;if(typeof v==='number'){d=new Date(Math.round((v-25569)*86400000))}else{const s=String(v).trim();let m=s.match(/^(\d{4})-(\d{1,2})-(\d{1,2})/);if(m)return m[1]+'-'+m[2].padStart(2,'0')+'-'+m[3].padStart(2,'0');m=s.match(/^(\d{1,2})[\/\-.](\d{1,2})[\/\-.](\d{4})/);if(m)return m[3]+'-'+m[2].padStart(2,'0')+'-'+m[1].padStart(2,'0');return null}
 if(isNaN(d))return null;return d.toISOString().slice(0,10)}
function num(v){if(typeof v==='number')return v;if(v==null||v==='')return NaN;const s=String(v).replace(/[^\d,.\-]/g,'');return Number(s.replace(/\.(?=\d{3}(\D|$))/g,'').replace(',','.'))}
function median(a){if(!a.length)return 0;a=a.slice().sort((x,y)=>x-y);const m=a.length>>1;return a.length%2?a[m]:(a[m-1]+a[m])/2}

/* ---------- state ---------- */
const DEF_SET={price:60,qty:20,drop:30,max:150000,regions:'GROSS NAS, JABODETABEK, JAWA BARAT, JAWA TENGAH, JAWA TIMUR, KALIMANTAN, ONLINE TECNO, SULAWESI SELATAN, SULAWESI TENGAH, SULAWESI UTARA, SUMATERA BAG. SELATAN, SUMATERA BAG. TENGAH, SUMATERA BAG. UTARA'};
let SET=Object.assign({},DEF_SET,LS.get('set',{}));
let MASTER=LS.get('master',null);let RAW=null;let RES=null;let cur=0;
const S=['Master','Raw Data','Filter','Hasil'];
function drawSteps(){const can=[true,masterReady(),!!RAW,!!RES];$('steps').innerHTML=S.map((s,i)=>`<div class="step ${i<cur?'done':i===cur?'on':''} ${can[i]?'':'dis'}" onclick="${can[i]?'go('+i+')':''}"><i>${i<cur?'✓':i+1}</i>${s}</div>`).join('')}
function go(i){cur=i;drawSteps();document.querySelectorAll('.sec').forEach(s=>s.classList.toggle('on',+s.dataset.s===i));window.scrollTo({top:0,behavior:'smooth'});if(i===2)drawF()}

/* ---------- master ---------- */
function findHead(rows,need){for(let i=0;i<Math.min(15,rows.length);i++){const r=(rows[i]||[]).map(N);if(need.every(k=>r.includes(k)))return i}return -1}
function sheetObjs(rows,need){const h=findHead(rows,need);if(h<0)return null;const heads=rows[h].map(N);const out=[];for(let i=h+1;i<rows.length;i++){const r=rows[i];if(!r||r.every(x=>x==null||x===''))continue;const o={};heads.forEach((k,j)=>{if(k&&!(k in o))o[k]=r[j]});out.push(o)}return out}
const MP={prod:['Master Product','KODE BARANG, BRAND, TYPE',GI.prod,['KODE BARANG','BRAND']],cust:['Master Customer','ID_DEALER, KODE CUSTOMER, REGION, NIK SALES',GI.cust,['ID_DEALER','KODE CUSTOMER']],sales:['Master Sales','SALES PERSON, NIK SALES',GI.sales,['SALES PERSON','NIK SALES']],brand:['Master Brand (opsional)','BRAND, BRAND_UTAMA, AKTIF',GI.tag,['BRAND','AKTIF']]};
function emptyMaster(){return {prod:{},cust:{},induk:{},sales:{},brand:{},parts:{}}}
function detectPart(rows){for(const k of ['cust','prod','sales','brand'])if(findHead(rows,MP[k][3])>=0)return k;return null}
function applyPart(m,k,rows){const O=sheetObjs(rows,MP[k][3]);
 if(k==='prod'){m.prod={};O.forEach(o=>{const c=code(o['KODE BARANG']);if(c)m.prod[c]=[N(o['BRAND']),N(o['KATEGORI PRODUK']),N(o['TYPE']),N(o['STATUS'])]});return Object.keys(m.prod).length}
 if(k==='cust'){m.cust={};m.induk={};O.forEach(o=>{const id=code(o['ID_DEALER']),ind=code(o['KODE CUSTOMER']);const v=[ind,N(o['REGION']),N(o['SUB REGION']),code(o['NIK SALES']),N(o['NAMA SALES']),N(o['NAMA CUSTOMER']||o['NAMA INDUK CUSTOMER'])];if(id)m.cust[id]=v;if(ind&&!m.induk[ind])m.induk[ind]=v});m.custCols=Object.keys(O[0]||{}).filter(Boolean);{const h=findHead(rows,MP.cust[3]),oh={};(rows[h]||[]).forEach(x=>{const t=String(x??'').trim();if(t&&!(N(t) in oh))oh[N(t)]=t});m.custHead=m.custCols.map(c=>oh[c]||c)}m.custRaw=O.map(o=>m.custCols.map(c=>o[c]??''));return Object.keys(m.cust).length}
 if(k==='sales'){m.sales={};m.salesReg={};m.listed={};O.forEach(o=>{const s=N(o['SALES PERSON']);if(s&&s!=='-')m.listed[s]=1});let n=0;O.forEach(o=>{const s=N(o['SALES PERSON']),c=code(o['NIK SALES']);if(c&&c!=='-'&&N(o['REGION']))m.salesReg[c]=N(o['REGION']);if(s&&s!=='-'){n++;if(c&&c!=='-'&&N(c)!==s)m.sales[s]=c}});return n}
 if(k==='brand'){m.brand={};O.forEach(o=>{const b=N(o['BRAND']);if(b)m.brand[b]=[N(o['BRAND_UTAMA']),String(o['AKTIF']??'').toUpperCase()==='TRUE']});return Object.keys(m.brand).length}}
let mErr='';
async function loadMaster(files,want){files=[...files];if(!files.length)return;mErr='';$('mInfo').innerHTML=files.map(fl=>fileRow(fl.name,'Membaca…',true)).join('');const m=MASTER||emptyMaster();const got=[];
 for(const fl of files){try{const r=await parse('master',await fl.arrayBuffer());let hit=0;
   const isRaw=Object.values(r.sheets).some(rows=>rows.slice(0,40).some(x=>{const u=(x||[]).map(N);return u.includes('KODE BARANG')&&u.some(y=>y.startsWith('NO TRANS'))}));
   if(isRaw){mErr+=`<div class="errbox"><b>${esc(fl.name)}</b> itu file raw data penjualan, bukan master. Taruh di langkah 2 (Raw Data).</div>`;continue}
   for(const sn in r.sheets){const rows=r.sheets[sn];/* 11 Des 2026: judul baru export DSM */const AL={'KODE_DEALER':'ID_DEALER','KODE DEALER':'ID_DEALER','KODE_DEALER_INDUK':'KODE CUSTOMER','KODE DEALER INDUK':'KODE CUSTOMER'};rows.slice(0,40).forEach(x=>{if(Array.isArray(x))x.forEach((c,i)=>{const a=AL[N(c)];if(a)x[i]=a;})});const k=detectPart(rows);if(!k)continue;
        const n=applyPart(m,k,rows);m.parts[k]={name:fl.name,sheet:sn,at:new Date().toISOString(),n};got.push(MP[k][0]);hit++}
   if(hit===0)mErr+=`<div class="errbox"><b>${esc(fl.name)}</b>: tidak ketemu kolom master (contoh Master Product butuh KODE BARANG + BRAND, Master Customer butuh KODE_DEALER + KODE_DEALER_INDUK, Master Sales butuh SALES PERSON + NIK SALES).</div>`}
  catch(e){mErr+=`<div class="errbox"><b>${esc(fl.name)}</b>: ${esc(e.message)}</div>`}}
 const lack=['prod','cust','sales'].filter(k=>!m.parts[k]).map(k=>MP[k][0]);if(got.length&&lack.length)mErr+=`<div class="warnbox">Sheet belum ketemu: ${lack.join(', ')}. Cek nama kolomnya.</div>`;
 if(got.length){if(m._idx)delete m._idx;MASTER=m;if(!LS.set('master',m))toast('Master terlalu besar untuk disimpan di browser, upload ulang tiap buka.');RES=null;toast(got.join(', ')+' tersimpan ✓')}
 showMaster()}
function fileRow(name,txt,loading){return `<div class="file"><div class="fi">${esc((name.split('.').pop()||'').toUpperCase())}</div><div><b>${esc(name)}</b><br><span>${txt}</span>${loading?`<div class="bar"><i style="width:60%"></i></div>`:''}</div>${loading?'':'<span class="ok">✓</span>'}</div>`}
function masterReady(){return !!(MASTER&&MASTER.parts&&MASTER.parts.prod&&MASTER.parts.cust&&MASTER.parts.sales)}
function showMaster(){const m=MASTER,P=(m&&m.parts)||{};
 $('mgrid').innerHTML=Object.entries(MP).map(([k,[l,cols,ic]])=>{const x=P[k];const age=x?(Date.now()-new Date(x.at))/864e5:0;
  return `<div class="mslot ${x?'has':''} ${x&&age>=2?'old':''}"><div class="mi">${ic}</div><div class="mt"><b>${String(l).toUpperCase()}</b>${x?`<small>${cols}</small><span class="mst ${age>=2?'wait':'ok'}">${f(x.n)} BARIS · ${new Date(x.at).toLocaleString('id-ID',{day:'numeric',month:'short',hour:'2-digit',minute:'2-digit'})}${age>=2?' · '+Math.floor(age)+' HARI LALU':''}</span>`:`<small>${cols}</small><span class="mst wait">BELUM ADA</span>`}</div></div>`}).join('');

 const st=$('mstat'),ready=masterReady();
 if(!ready){const miss=['prod','cust','sales'].filter(k=>!P[k]).map(k=>MP[k][0].replace('Master ',''));st.className='mstat';st.innerHTML=`<span class="dot"></span><span>${Object.keys(P).length?'Master kurang: '+miss.join(', '):'Master belum dimasukkan'}</span>`}
 else{const old=Math.max(...['prod','cust','sales'].map(k=>(Date.now()-new Date(P[k].at))/864e5));st.className='mstat'+(old<2?' ok':'');st.innerHTML=`<span class="dot"></span><span>Master siap · ${f(Object.keys(m.cust).length)} dealer · ${f(Object.keys(m.prod).length)} produk</span>`}
 const old=Object.entries(P).filter(([,x])=>(Date.now()-new Date(x.at))/864e5>=2).map(([k])=>MP[k][0]);
 $('mInfo').innerHTML=mErr+(old.length?`<div class="warnbox">${old.join(', ')} sudah lebih dari 2 hari. Export ulang dari DSM supaya cek dealer/produk/pemegang akurat.</div>`:'')+'';
 $('toRaw').disabled=!ready;drawSteps()}
function clearMaster(){if(!confirm('Hapus semua master yang tersimpan di browser ini?'))return;MASTER=null;try{localStorage.removeItem('dsmstg_master')}catch(e){}RES=null;mErr='';showMaster()}

/* ---------- raw ---------- */
async function loadRaw(files){files=[...files];if(!files.length)return;$('rInfo').innerHTML=files.map(fl=>fileRow(fl.name,'Membaca… (file besar bisa beberapa detik)',true)).join('');$('toF').disabled=true;
 try{let all=[],keys=null,info=[];for(const fl of files){const t0=performance.now();const r=await parse('raw',await fl.arrayBuffer());keys=r.keys;const fi=info.length;r.rows.forEach(x=>{x.push(fi)});all=all.concat(r.rows);info.push({name:fl.name,sheet:r.sheet,head:r.headRow,n:r.rows.length,imei:r.imei,ms:performance.now()-t0})}
  const K={};keys.forEach((k,i)=>K[k]=i);K.row=keys.length;K.file=keys.length+1;
  RAW={K,rows:all,info,dupMode:'drop'};RES=null;findDup();
  const dates=new Set(),bu=new Set(),sales=new Set(),bS=new Map(),mS=new Map(),rS=new Map();all.forEach(r=>{const d=serialToISO(r[K.tgl]);if(d)dates.add(d);bu.add(N(r[K.bu]));sales.add(N(r[K.sales]));const q=+r[K.qty]||0,inc=(M,k)=>M.set(k,(M.get(k)||0)+q);inc(bS,N(r[K.brand])||'(TANPA BRAND)');if(d)inc(mS,d.slice(0,7));const mc=MASTER&&MASTER.cust&&MASTER.cust[code(r[K.cust])];inc(rS,(mc&&mc[1])||((N(r[K.reg])||'(TANPA REGION)')+' *'))});const ds=[...dates].sort();
  $('rInfo').innerHTML=info.map(x=>`<div class="file"><div class="fi">${esc(x.name.split('.').pop().toUpperCase())}</div><div><b>${esc(x.name)}</b><br>Sheet "${esc(x.sheet)}" · header baris ${x.head} · ${f(x.n)} baris transaksi${x.imei?' (+'+f(x.imei)+' baris rincian IMEI tanpa QTY dilewati)':''} · ${(x.ms/1000).toFixed(1)} dtk</div><span class="ok">✓ Terbaca</span></div>`).join('')+
  `<div class="mini"><div>Baris transaksi<b>${f(all.length)}</b></div><div>Badan usaha<b>${bu.size}</b></div><div>Sales person<b>${sales.size}</b></div><div>Tanggal<b>${ds.length?fmtD(ds[0])+' – '+fmtD(ds[ds.length-1]):'—'}</b></div></div><div class="rsum" style="margin-top:12px;background:#fff;border:1px solid var(--line);border-radius:14px;padding:12px 14px;font-size:12px;line-height:1.5"><b style="display:block;margin-bottom:6px">Isi file · cocokkan dengan centangan di Upload Regional DSM</b>${[['Brand',[...bS].sort((a,b)=>b[1]-a[1]).map(([k,v])=>[k,v])],['Bulan',[...mS].sort().map(([k,v])=>[['JAN','FEB','MAR','APR','MEI','JUN','JUL','AGU','SEP','OKT','NOV','DES'][+k.slice(5)-1]+' '+k.slice(0,4),v])],['Region',[...rS].sort((a,b)=>b[1]-a[1])]].map(([t,a])=>`<div style="display:flex;gap:8px;align-items:flex-start;margin-top:6px"><span style="width:56px;flex:none;color:var(--mut);font-weight:700">${t}</span><div style="display:flex;flex-wrap:wrap;gap:5px">${a.map(([k,v])=>`<span class="chip on" style="cursor:default;padding:3px 9px;font-size:11px">${esc(k)} <em>${f(v)} qty</em></span>`).join('')}</div></div>`).join('')}${[...rS.keys()].some(k=>k.endsWith(' *'))?'<div style="margin-top:6px;font-size:11px;color:#b45309">* region diambil dari raw karena dealer belum ada di master</div>':''}<div style="margin-top:6px;font-size:11px;color:#b91c1c">Di DSM, centang brand di atas. Brand kosong = SEMUA brand ikut diganti.</div></div>`;
  $('rInfo').insertAdjacentHTML('beforeend','<div id="dupBox"></div>');drawDup();
  $('toF').disabled=false;drawSteps();toast('Raw data terbaca ✓')}catch(e){$('rInfo').innerHTML=`<div class="errbox">${esc(e.message)}</div>`}}
function findDup(){const K=RAW.K,first={},dup=new Set(),pair={};if(RAW.info.length<2){RAW.dup=dup;RAW.dupPair=pair;return}
 RAW.rows.forEach(r=>{const k=[N(r[K.bu]),code(r[K.doc]),code(r[K.sku]),code(r[K.cust]),r[K.qty]].join('|'),fi=r[K.file];if(!(k in first)){first[k]=fi;return}if(first[k]!==fi){dup.add(r);const pk=first[k]+'|'+fi;const o=pair[pk]=pair[pk]||{a:first[k],b:fi,n:0,m:new Set(),br:new Set()};o.n++;const d=serialToISO(r[K.tgl]);if(d)o.m.add(d.slice(0,7));if(r[K.brand])o.br.add(N(r[K.brand]))}});RAW.dup=dup;RAW.dupPair=pair}
function drawDup(){const el=$('dupBox');if(!el)return;const D=RAW.dup;if(!D||!D.size){el.innerHTML='';return}const BLN=['JAN','FEB','MAR','APR','MEI','JUN','JUL','AGU','SEP','OKT','NOV','DES'],ml=m=>BLN[+m.slice(5)-1]+' '+m.slice(0,4);
 el.innerHTML=`<div class="errbox" style="line-height:1.6"><b>${f(D.size)} baris dobel</b> ditemukan antar file (transaksi yang sama ada di 2 file). Kalau ikut di-upload, ST di DSM jadi dobel.
 <table style="margin-top:8px;background:#fff"><tr><th>File A</th><th>File B</th><th class="n">Baris dobel</th><th>Periode</th><th>Brand</th></tr>${Object.values(RAW.dupPair).map(o=>{const ms=[...o.m].sort();return `<tr><td>${esc(RAW.info[o.a].name)}</td><td>${esc(RAW.info[o.b].name)}</td><td class="n">${f(o.n)}</td><td>${ms.length?ml(ms[0])+(ms.length>1?' – '+ml(ms[ms.length-1]):''):'—'}</td><td>${[...o.br].map(esc).join(', ')}</td></tr>`}).join('')}</table>
 <div class="dup-r"><label class="${RAW.dupMode==='drop'?'on':''}"><input type="radio" name="dupm" ${RAW.dupMode==='drop'?'checked':''} onchange="setDup('drop')"> Buang yang dobel (pakai 1 saja) · <b>disarankan</b></label><label class="${RAW.dupMode==='keep'?'on':''}"><input type="radio" name="dupm" ${RAW.dupMode==='keep'?'checked':''} onchange="setDup('keep')"> Tetap pakai semua (memang beda transaksi)</label><button class="btn gh" onclick="dlDup()">⬇ Daftar baris dobel</button></div></div>`}
function setDup(m){RAW.dupMode=m;RES=null;drawDup();if(typeof calc==='function'&&$('keep'))calc();toast(m==='drop'?'Baris dobel dibuang':'Semua baris dipakai')}
function dlDup(){const K=RAW.K,a=[['FILE','BARIS ASLI','TANGGAL','BADAN USAHA','NO TRANS','KODE CUSTOMER','KODE BARANG','NAMA BARANG','QTY','DPP+PPN']];RAW.dup.forEach(r=>a.push([RAW.info[r[K.file]].name,r[K.row],serialToISO(r[K.tgl])||'',String(r[K.bu]??''),code(r[K.doc]),code(r[K.cust]),code(r[K.sku]),String(r[K.skuName]??''),r[K.qty],r[K.amt]]));const wb=XLSX.utils.book_new();XLSX.utils.book_append_sheet(wb,txtSheet(a),'DOBEL');XLSX.writeFile(wb,'BARIS_DOBEL.xlsx')}
const fmtD=d=>{const x=new Date(d+'T00:00:00');return x.toLocaleDateString('id-ID',{day:'numeric',month:'short'})};

/* ---------- filter ---------- */
const G=[['div','DIVISI',GI.div,'#7c3aed'],['brand','BRAND',GI.tag,'#2563eb'],['regInd','REGION INDUK',GI.map,'#0891b2'],['bu','BADAN USAHA',GI.bank,'#059669'],['kat','KATEGORI PRODUK',GI.hp,'#d97706']];
const SALES_C='#db2777';
const DEF_OFF={brand:['HADIAH','LDU REALME','LDU TECNO','LDU MOTOROLA','LDU ITEL','LDU HONOR'],regInd:['HO'],sales:[]};
const isLock=r=>N(r[RAW.K.sales])==='MIGRASI STOCK'||N(r[RAW.K.regInd])==='MIGRASI STOCK';
let PRE=LS.get('preset',null)||JSON.parse(JSON.stringify(DEF_OFF));
function cnt(k){const m={},i=RAW.K[k];RAW.rows.forEach(r=>{const v=N(r[i])||'(KOSONG)';m[v]=(m[v]||0)+1});return Object.entries(m).sort((a,b)=>b[1]-a[1])}
function offOf(k){return new Set(PRE[k]||[])}
const jsq=s=>String(s).replace(/\\/g,'\\\\').replace(/'/g,"\\'");
let salesQ='';
const FK=()=>[...G.map(g=>[g[0],g[1]]),['sales','SALES PERSON']];
function cover(rows){const o=[];while(rows.length){const c={};rows.forEach(h=>h.forEach(w=>c[w]=(c[w]||0)+1));const w=Object.keys(c).sort((a,b)=>c[b]-c[a])[0];o.push(w);rows=rows.filter(h=>!h.includes(w))}return o}
function autoOf(k){const m={},keys=FK(),off={};keys.forEach(([j])=>off[j]=offOf(j));RAW.rows.forEach(r=>{if(isLock(r))return;const v=N(r[RAW.K[k]])||'(KOSONG)';const o=m[v]||(m[v]={n:0,left:0,hit:[]});o.n++;const h=keys.filter(([j])=>j!==k&&off[j].has(N(r[RAW.K[j]])||'(KOSONG)')).map(([j,l])=>l+' '+(N(r[RAW.K[j]])||'(KOSONG)'));h.length?o.hit.push(h):o.left++});
 const out=new Map();for(const v in m)if(!off[k].has(v)&&!m[v].left)out.set(v,{n:m[v].n,why:cover(m[v].hit).join(', ')});return out}
const auChip=(v,o)=>`<span class="xc au" onclick="toast('${esc(jsq(v))} ikut terbuang karena ${esc(jsq(o.why))} dibuang')">${esc(v)} <i>${f(o.n)} · ikut ${esc(o.why)}</i></span>`;
function drawF(){if(!RAW)return;
 // pita dibuang, dikelompokkan per kategori
 let nOff=0;const grp=G.map(([k,l,ic,c])=>{const all=cnt(k),off=offOf(k);const L=all.filter(([v])=>off.has(v)&&v!=='MIGRASI STOCK').map(([v,n])=>{nOff++;return `<span class="xc" onclick="tg('${k}','${esc(jsq(v))}')" title="Klik untuk membawa lagi">${esc(v)} <i>${f(n)} ✕</i></span>`});
  autoOf(k).forEach((o,v)=>{nOff++;L.push(auChip(v,o))});
  if(k==='regInd'&&all.some(([v])=>v==='MIGRASI STOCK'))L.unshift(`<span class="xc lk">MIGRASI STOCK · internal</span>`);
  return L.length?`<div class="grp" style="--c:${c}"><span class="gl">${ic} ${l.charAt(0)+l.slice(1).toLowerCase()}</span>${L.join('')}</div>`:''}).join('');
 const so=offOf('sales');const sL=[...so].map(v=>`<span class="xc" onclick="tgS('${esc(jsq(v))}')">${esc(v)} <i>✕</i></span>`);nOff+=so.size;autoOf('sales').forEach((o,v)=>{nOff++;sL.push(auChip(v,o))});
 $('pita').innerHTML=`<div class="sum"><b>Dibuang (${nOff+1})</b>${grp}<div class="grp" style="--c:${SALES_C}"><span class="gl">Sales person</span>${sL.length?sL.join(''):'<span class="xc lk">MIGRASI STOCK · internal</span>'}</div></div>`;
 // kartu per kategori: hanya yang dibawa
 const cards=G.map(([k,l,ic,c])=>{const all=cnt(k),off=offOf(k);const au=autoOf(k);const on=all.filter(([v])=>!off.has(v)&&!au.has(v)&&v!=='MIGRASI STOCK');const tot=all.reduce((a,b)=>a+b[1],0),kept=on.reduce((a,b)=>a+b[1],0);const nO=all.length-on.length-au.size;
  return `<div class="fsec ${k==='bu'||k==='kat'?'':'full'}" style="--c:${c}"><div class="fsh"><div class="fai">${ic}</div><div class="t"><b>${l} <span class="cnt">${on.length}/${all.length} dibawa</span>${nO?`<span class="cnt r">${nO} dibuang</span>`:''}</b><small>${f(kept)} dari ${f(tot)} baris dibawa${nO?' · yang dibuang ada di pita atas':''}</small><div class="meter"><i style="width:${tot?kept/tot*100:0}%"></i></div></div><div class="fact"><a onclick="allF('${k}',1)">Pilih semua</a><a onclick="allF('${k}',0)">Kosongkan</a></div></div>
  <div class="fsb">${on.length?on.map(([v,n])=>`<span class="chip on" data-k="${k}" data-v="${esc(v)}">${esc(v)} <em>${f(n)}</em></span>`).join(''):'<div class="empty" style="padding:6px 0;text-align:left">Semua dibuang. Aktifkan lewat pita Dibuang di atas atau Pilih semua.</div>'}</div></div>`}).join('');
 $('filters').innerHTML=cards+`<div class="fsec full" style="--c:${SALES_C}"><div class="fsh"><div class="fai">${GI.sales}</div><div class="t"><b>SALES PERSON</b><small id="shead"></small></div><div class="fact"><a id="onlyEx"></a></div></div><div class="fsb"><input class="search" id="sq" placeholder="Cari nama sales, centang untuk mengecualikan…" value="${esc(salesQ)}"><div class="sl" id="slist"></div></div></div>`;
 $('filters').querySelectorAll('.chip[data-k]').forEach(c=>c.onclick=()=>tg(c.dataset.k,c.dataset.v));
 $('sq').oninput=e=>{salesQ=e.target.value;drawSales()};drawSales();calc();
 $('pinfo').textContent=JSON.stringify(PRE)===JSON.stringify(LS.get('preset',DEF_OFF))?'tersimpan di DSM':'berubah · belum disimpan'}
let onlyEx=false;
function salesStat(){const K=RAW.K,st={};RAW.rows.forEach(r=>{const s=N(r[K.sales])||'(KOSONG)';if(s==='MIGRASI STOCK')return;const o=st[s]||(st[s]={n:0,left:0});o.n++;let ok=!isLock(r);if(ok)for(const[k]of G){const off=PRE[k];if(off&&off.length&&off.includes(N(r[K[k]])||'(KOSONG)')){ok=false;break}}if(ok)o.left++});return st}
function drawSales(){const off=offOf('sales'),q=N(salesQ),st=salesStat();
 let list=Object.entries(st).map(([v,o])=>({v,n:o.n,left:o.left,man:off.has(v),auto:!off.has(v)&&o.left===0,part:!off.has(v)&&o.left>0&&o.left<o.n}));
 const rank=x=>x.man?0:x.auto?1:x.part?2:3;list.sort((a,b)=>rank(a)-rank(b)||b.left-a.left||b.n-a.n||a.v.localeCompare(b.v));
 const nMan=list.filter(x=>x.man).length,nAuto=list.filter(x=>x.auto).length,nPart=list.filter(x=>x.part).length;
 if(q)list=list.filter(x=>x.v.includes(q));if(onlyEx)list=list.filter(x=>x.man||x.auto||x.part);
 $('shead').textContent=`${nMan} manual · ${nAuto} ikut terbuang · ${nPart} sebagian`;
 $('onlyEx').textContent=onlyEx?'Tampilkan semua':'Tampilkan yang dikecualikan saja';$('onlyEx').onclick=()=>{onlyEx=!onlyEx;drawSales()};
 $('slist').innerHTML=`<label class="x" style="cursor:not-allowed"><input type="checkbox" checked disabled>MIGRASI STOCK <span class="tag">INTERNAL</span><em>selalu dibuang</em></label>`+list.slice(0,300).map(x=>x.auto?`<label class="auto" title="Semua barisnya sudah terbuang oleh filter lain"><input type="checkbox" checked disabled>${esc(x.v)}<span class="atag">ikut terbuang · filter lain</span><em>0 dari ${f(x.n)}</em></label>`:`<label class="${x.man?'x':''}"><input type="checkbox" data-s="${esc(x.v)}" ${x.man?'checked':''}>${esc(x.v)}${x.man?'<span class="mtag">manual</span>':''}<em class="${x.part?'pt':''}">${x.man?f(x.n):x.part?'sisa '+f(x.left)+' dari '+f(x.n):f(x.n)}</em></label>`).join('')+(list.length>300?`<label>… ${list.length-300} lainnya, ketik nama untuk mencari</label>`:'')+(!list.length?'<label style="color:#94a3b8">Tidak ada yang cocok</label>':'');
 $('slist').querySelectorAll('input[data-s]').forEach(c=>c.onchange=()=>{tgS(c.dataset.s)})}
function tgS(v){const s=offOf('sales');s.has(v)?s.delete(v):s.add(v);PRE.sales=[...s];savePreset();drawF()}
function tg(k,v){const s=offOf(k);s.has(v)?s.delete(v):s.add(v);PRE[k]=[...s];savePreset();drawF()}
function allF(k,on){const vals=cnt(k).map(x=>x[0]).filter(v=>v!=='MIGRASI STOCK');PRE[k]=on?[]:vals;savePreset();drawF()}
function savePreset(t){if(t){LS.set('preset',PRE);drawF();toast('Menyimpan setelan filter…');SAVING.then(ok=>{if(ok)toast('Setelan filter tersimpan untuk semua Admin ✓')})}}
function resetPreset(){PRE=JSON.parse(JSON.stringify(DEF_OFF));drawF();toast('Filter kembali ke default · belum disimpan')}
function passFilter(r){if(RAW.dupMode==='drop'&&RAW.dup&&RAW.dup.has(r))return false;if(isLock(r))return false;for(const k of [...G.map(g=>g[0]),'sales']){const off=PRE[k];if(off&&off.length&&off.includes(N(r[RAW.K[k]])||'(KOSONG)'))return false}return true}
function calc(){let n=0;RAW.rows.forEach(r=>{if(passFilter(r))n++});$('keep').textContent=f(n);$('tot').textContent=f(RAW.rows.length)}

/* ---------- screening ---------- */
const TOL={T1:['Tanggal tidak terbaca','Kolom TANGGAL kosong / formatnya tidak dikenali'],T2:['NO TRANSAKSI kosong','Kolom NO TRANS. kosong'],T3:['Kode produk tidak ada di Master Product','Masuk paket Lengkapi master (Master_Product)'],T4:['Kode dealer tidak ada di Master Customer','Masuk paket Lengkapi master (Template_Dealer)'],T5:['NIK sales tidak bisa ditentukan','Sales belum punya NIK dan dealer tidak punya pemegang'],T6:['QTY 0 / bukan bilangan bulat','DSM menolak QTY 0 atau desimal'],T7:['Tanda QTY dan AMOUNT tidak sama','Contoh QTY minus tapi AMOUNT plus'],T8:['RETUR tapi QTY positif','Baris retur harus minus'],T9:['Sales person belum ada di master sales','Tambahkan dulu di SALES PERSON → NIK, lalu screening ulang']};
const ANA={A1:['Penjualan lintas region','Region induk transaksi ≠ region dealer di master','py'],A3:['Sales external / tanpa NIK DSM','Penjualan masuk ke pemegang dealer (sama seperti DSM)','py'],A4:['Harga jauh di bawah normal type','','py'],A5:['Harga 0 (bukan HADIAH)','AMOUNT 0 padahal QTY ada','pr'],A6:['QTY besar per baris','','py'],A7:['Brand tidak aktif / tidak ada di Master Brand','Cek Master_Brand DSM','py'],A8:['Brand file ≠ brand master produk','Klasifikasi brand berbeda antara file mentah dan DSM','pb'],A9:['ORDER tapi QTY minus','Status ORDER dengan angka minus','py'],A10:['Transaksi RETUR','Info: retur ikut dihitung minus','pb']};
let DEC=LS.get('bpdec',{p:{},d:{}});if(!DEC.p)DEC={p:{},d:{}};if(!DEC.m)DEC.m={};
/* 10 Des 2026 (mockup dsm-gen-pilihan-kemarin opsi B): riwayat pilihan per SALES + DEALER (tidak tergantung pemegang) supaya besok tetap terbawa walau pemegang berubah. Disimpan di server bersama pilihan lain. */
function saveDec(){if(!DEC.h)DEC.h={};if(typeof RES!=='undefined'&&RES&&RES.pairs)RES.pairs.forEach(p=>{if(!(p.key in DEC.p)&&!p.dealers.some(d=>DEC.d[p.key+'|'+d.k]))return;const [sn,pn]=p.key.split('|'),at=(DEC.m[p.key]&&DEC.m[p.key].at)||Date.now();p.dealers.forEach(d=>{DEC.h[sn+'|'+d.k]={a:dact(p,d),pem:pn,pn:p.pemn,at}})});
 const cut=Date.now()-120*864e5;Object.keys(DEC.h||{}).forEach(k=>{if((DEC.h[k].at||0)<cut)delete DEC.h[k]});LS.set('bpdec',DEC)}
function carryDec(){if(!RES||!RES.pairs||RES._carried)return;RES._carried=1;if(!DEC.h)DEC.h={};const cur=new Set(RES.pairs.map(p=>p.key));let n=0;
 RES.pairs.forEach(p=>{if((p.key in DEC.p)||p.dealers.some(d=>DEC.d[p.key+'|'+d.k]))return;const [sn,pn]=p.key.split('|');
  const H=p.dealers.map(d=>DEC.h[sn+'|'+d.k]).filter(Boolean);let a=null,from=null,at=0,chg=false;
  if(H.length){const c={};H.forEach(h=>c[h.a]=(c[h.a]||0)+1);a=Object.entries(c).sort((x,y)=>y[1]-x[1])[0][0];H.forEach(h=>{at=Math.max(at,h.at||0);if(h.pem!==pn){chg=true;from=h.pn||h.pem}});
   p.dealers.forEach(d=>{const h=DEC.h[sn+'|'+d.k];if(h&&h.a!==a)DEC.d[p.key+'|'+d.k]=h.a});}
  else{const old=Object.keys(DEC.p).filter(k=>k.startsWith(sn+'|')&&!cur.has(k));if(old.length!==1)return;a=DEC.p[old[0]];at=(DEC.m[old[0]]&&DEC.m[old[0]].at)||0;chg=true;from=old[0].split('|')[1];}
  DEC.p[p.key]=a;DEC.m[p.key]={at:at||Date.now(),per:RES.pLbl,mst:mAt()};p._carry={at,chg,from};n++;});
 if(n)saveDec();}
let bpScn='mine',bpFlt='all',mpTab='user',lastRun=null,DELTA=null;const OPEN=new Set();
function masterIndex(){const M=MASTER;if(M._idx)return M._idx;const reg={},name={};for(const id in M.cust){const c=M.cust[id];if(!c[3])continue;(reg[c[3]]=reg[c[3]]||{})[c[1]]=((reg[c[3]]||{})[c[1]]||0)+1;if(c[4])name[c[3]]=c[4]}
 for(const s in M.sales)if(!name[M.sales[s]])name[M.sales[s]]=s;const top=o=>Object.entries(o).sort((a,b)=>b[1]-a[1])[0][0];const nikReg={};for(const k in reg)nikReg[k]=top(reg[k]);
 Object.defineProperty(M,'_idx',{value:{nikReg,name},enumerable:false,configurable:true});return M._idx}
/* ---------- cek region ---------- */
function regOK(){return new Set(String(SET.regions||'').split(',').map(N).filter(Boolean))}
function regionIndex(){const M=MASTER,OK=regOK(),cnt={};const id=M.custCols?M.custCols.indexOf('ID_DEALER'):-1;
 for(const k in M.cust){const c=M.cust[k];if(OK.has(c[1])&&c[2]){const o=cnt[c[2]]=cnt[c[2]]||{};o[c[1]]=(o[c[1]]||0)+1}}
 const sub={};for(const k in cnt)sub[k]=Object.entries(cnt[k]).sort((a,b)=>b[1]-a[1])[0][0];
 const fix={},bad=[];for(const k in M.cust){const c=M.cust[k];if(OK.has(c[1])){fix[k]=c[1];continue}
  let reg='',sb=c[2],how='';
  if(OK.has(c[2])){reg=c[2];sb=c[1];how='REGION & SUB REGION tertukar'}
  else if(sub[c[1]]){reg=sub[c[1]];sb=c[2]&&c[2]!==c[1]&&!OK.has(c[2])?c[2]:c[1];how=`"${c[1]}" adalah sub region dari ${reg}`}
  else if(sub[c[2]]){reg=sub[c[2]];how=`sub region "${c[2]}" ada di ${reg}`}
  else how='tidak bisa ditebak, isi manual';
  fix[k]=reg||c[1];bad.push({k,c,reg,sb,how})}
 const sreg={};const hold={};for(const k in M.cust){const c=M.cust[k];if(!c[3])continue;const o=hold[c[3]]=hold[c[3]]||{};o[fix[k]]=(o[fix[k]]||0)+1}
 for(const n in hold)sreg[n]=[Object.entries(hold[n]).sort((a,b)=>b[1]-a[1])[0][0],'dealer'];
 const SR=M.salesReg||{};for(const n in SR)if(OK.has(SR[n]))sreg[n]=[SR[n],'master'];
 return {OK,fix,bad,sreg,useSR:Object.keys(SR).length>0}}
function runScreen(stay){if(!RAW||!masterReady())return;const K=RAW.K,M=MASTER,t0=performance.now();const IX=masterIndex();
 const prev=RES?{tol:RES.tolN,lolos:RES.out.length,pairs:RES.pairs.length,miss:RES.miss.user.length+RES.miss.dealer.length+RES.miss.prod.length}:null;
 const kept=[];let excl=0;RAW.rows.forEach(r=>passFilter(r)?kept.push(r):excl++);
 const mcount={};kept.forEach(r=>{const d=serialToISO(r[K.tgl]);if(d){const p=d.slice(0,7);mcount[p]=(mcount[p]||0)+1}});const months=Object.keys(mcount).sort(),period=months[0]||'',pEnd=months[months.length-1]||'',pLbl=period===pEnd?period:period+' s.d. '+pEnd;
 const tol={},ana={},out=[],seq={},prices={};const add=(o,k,r,x)=>{(o[k]=o[k]||[]).push([r,x])};
 const mU={},mD={},mP={};
 kept.forEach(r=>{const sku=code(r[K.sku]),cust=code(r[K.cust]),qty=num(r[K.qty]),amt=Math.round(num(r[K.amt])),d=serialToISO(r[K.tgl]),doc=code(r[K.doc]),st=N(r[K.status]);
  const p=M.prod[sku],c=ownerRow(M,M.cust[cust]||M.induk[cust],p,serialToISO(r[K.tgl])),sn=N(r[K.sales]);let nik=M.sales[sn]||'';if(nik&&!DSM_NIK.has(nik))nik='';const e=[];const unl=!!(sn&&sn!=='-'&&!(M.listed||{})[sn]);if(unl)e.push('T9');
  if(unl){const u=mU[sn]||(mU[sn]={n:0,q:0,reg:{}});u.n++;u.q+=isFinite(qty)?qty:0;const rg=N(r[K.regInd]);u.reg[rg]=(u.reg[rg]||0)+1}
  if(!d)e.push('T1');if(!doc)e.push('T2');
  if(!p){e.push('T3');const o=mP[sku]||(mP[sku]={nama:N(r[K.skuName]),brand:N(r[K.brand]),kat:N(r[K.kat]),type:N(r[K.type]),q:0,n:0});o.q+=isFinite(qty)?qty:0;o.n++}
  if(!c){e.push('T4');const o=mD[cust]||(mD[cust]={induk:code(r[K.indukCode])||cust,nama:N(r[K.indukName])||N(r[K.custName]),kota:N(r[K.kota]),sub:N(r[K.reg]),big:N(r[K.regInd]),s:{},q:0,n:0});o.q+=isFinite(qty)?qty:0;o.n++;o.s[sn]=(o.s[sn]||0)+(isFinite(qty)?qty:0)}
  if(!unl&&!nik&&!(c&&c[3]))e.push('T5');if(!isFinite(qty)||qty===0||Math.floor(qty)!==qty)e.push('T6');if(isFinite(qty)&&((qty<0&&amt>0)||(qty>0&&amt<0)))e.push('T7');if(st==='RETUR'&&qty>0)e.push('T8');
  const x={sku,cust,qty,amt,d,doc,nik,c,p,sn,st};
  if(e.length){e.forEach(k=>add(tol,k,r,x));return}
  if(!nik){nik=c[3];x.nik=nik;x.fb=1;add(ana,'A3',r,x)}
  const k2=N(r[K.bu])+'|'+doc+'|'+sku;seq[k2]=(seq[k2]||0)+1;x.line=sku+'-'+seq[k2];
  const rawReg=N(r[K.regInd]);if(c[1]&&rawReg&&rawReg!==c[1])add(ana,'A1',r,x);
  const mb=M.brand[p[0]];if(Object.keys(M.brand).length&&(!mb||!mb[1]))add(ana,'A7',r,x);
  const rb=N(r[K.brand]);if(rb&&p[0]&&rb!==p[0])add(ana,'A8',r,x);
  if(st==='ORDER'&&qty<0)add(ana,'A9',r,x);if(st==='RETUR')add(ana,'A10',r,x);
  if(qty>=SET.qty)add(ana,'A6',r,x);
  if(qty>0){if(amt===0){if(!/HADIAH/.test(rb))add(ana,'A5',r,x)}else{const tk=p[2]||sku;(prices[tk]=prices[tk]||[]).push(amt/qty);x.tk=tk}}
  out.push([r,x])});
 const med={};for(const k in prices)med[k]=median(prices[k]);
 out.forEach(([r,x])=>{if(x.tk&&prices[x.tk].length>=3&&x.amt/x.qty<med[x.tk]*SET.price/100){x.med=med[x.tk];add(ana,'A4',r,x)}});
 ANA.A4[1]=`DPP+PPN per unit < ${SET.price}% median type di file ini`;ANA.A6[1]=`QTY ≥ ${SET.qty} unit dalam satu baris`;
 // ---- Beda Pemegang ----
 const pemAct=new Set();out.forEach(([r,x])=>{if(x.c[3]&&x.nik===x.c[3])pemAct.add(x.c[0]+'|'+x.c[3])});
 const rawRegOf={};out.forEach(([r,x])=>{const o=rawRegOf[x.nik]||(rawRegOf[x.nik]={});const g=N(r[K.regInd]);o[g]=(o[g]||0)+1});
 const regOf=nik=>IX.nikReg[nik]||(rawRegOf[nik]?Object.entries(rawRegOf[nik]).sort((a,b)=>b[1]-a[1])[0][0]+' *':'(tidak diketahui)');
 const PM={};out.forEach(([r,x])=>{if(x.fb||!x.c[3]||x.nik===x.c[3])return;const key=x.nik+'|'+x.c[3];x.pk=key;
  const P=PM[key]||(PM[key]={key,sn:x.sn,nik:x.nik,pem:x.c[3],pemn:IX.name[x.c[3]]||x.c[4]||x.c[3],q:0,a:0,rows:0,brand:{},D:{}});P.q+=x.qty;P.a+=x.amt;P.rows++;const bu=ownBrand(M,x.c,x.p);P.brand[bu]=(P.brand[bu]||0)+x.qty;
  const D=P.D[x.c[0]]||(P.D[x.c[0]]={k:x.c[0],n:x.c[5]||N(r[K.custName]),reg:x.c[1],q:0,a:0,tx:0,eff:x.d,br:{}});D.q+=x.qty;D.a+=x.amt;D.tx++;if(x.d<D.eff)D.eff=x.d;const B=D.br[bu]||(D.br[bu]={q:0,eff:x.d});B.q+=x.qty;if(x.d<B.eff)B.eff=x.d});
 const pairs=Object.values(PM).map(P=>{P.dealers=Object.values(P.D).sort((a,b)=>b.q-a.q);delete P.D;P.dealers.forEach(d=>d.act=pemAct.has(d.k+'|'+P.pem));P.guess=P.dealers.some(d=>d.act)?'bantu':'telat';P.sreg=regOf(P.nik);P.preg=regOf(P.pem);return P}).sort((a,b)=>b.q-a.q);
 // ---- master belum lengkap ----
 const miss={user:Object.entries(mU).map(([n,o])=>({n,rows:o.n,q:o.q,reg:Object.entries(o.reg).sort((a,b)=>b[1]-a[1])[0][0]})).sort((a,b)=>b.q-a.q),
  dealer:Object.entries(mD).map(([k,o])=>{const s=Object.entries(o.s).sort((a,b)=>b[1]-a[1])[0][0];const nik=M.sales[s]||'',g=DSM_ORG[nik];return {k,induk:o.induk,nama:o.nama,kota:o.kota,sub:g?g.sub:o.sub,big:g?g.big:o.big,sales:s,nik,q:o.q,n:o.n}}).sort((a,b)=>b.q-a.q),
  prod:Object.entries(mP).map(([k,o])=>Object.assign({k},o)).sort((a,b)=>b.q-a.q)};
 // ---- banners ----
 const banners=[];const buDates={};out.forEach(([r,x])=>{const b=N(r[K.bu]);(buDates[b]=buDates[b]||new Set()).add(x.d)});
 const all=out.map(o=>o[1].d).sort();const maxD=all[all.length-1],minD=all[0];
 let gap=false;if(minD)for(let dd=new Date(period+'-01T00:00:00Z');dd.toISOString().slice(0,10)<minD;dd.setUTCDate(dd.getUTCDate()+1))if(dd.getUTCDay()!==0)gap=true;
 if(gap)banners.push(['warn',`Data mulai ${fmtD(minD)}, bukan tanggal 1. Upload ST DSM menimpa per bulan penuh, pastikan bulan pertama berisi dari tanggal 1.`]);
 if(period&&maxD){for(const b in buDates){const ms=[];for(let dd=new Date(period+'-01T00:00:00Z');dd.toISOString().slice(0,10)<=maxD;dd.setUTCDate(dd.getUTCDate()+1)){const s=dd.toISOString().slice(0,10);if(!buDates[b].has(s)&&dd.getUTCDay()!==0)ms.push(fmtD(s)+(period.slice(0,4)!==pEnd.slice(0,4)?' '+s.slice(2,4):''))}if(ms.length)banners.push(['warn',`${esc(b)}: ${f(ms.length)} hari tanpa transaksi (Minggu tidak dihitung): ${ms.slice(0,20).join(', ')}${ms.length>20?' …':''}. Cek export-nya lengkap.`])}}
 if(out.length>SET.max)banners.push(['err',`File hasil ${f(out.length)} baris, melebihi batas ${f(SET.max)} baris per upload DSM. Upload per region/brand atau minta batas dinaikkan.`]);
 if(months.length>1)banners.push(['info',`Periode ${months.length} bulan: ${pLbl}. Di Upload Regional DSM pilih mode rentang bulan, DARI BULAN ${period} s.d. BULAN ${pEnd}.`]);
 const hm={},cols=new Set();out.forEach(([r,x])=>{const rg=x.c[1]||N(r[K.regInd])||'(KOSONG)',b=x.p[0];cols.add(b);hm[rg]=hm[rg]||{};hm[rg][b]=(hm[rg][b]||0)+x.qty});
 const hist=LS.get('hist',{}),prevH=hist[pLbl];const totReg={};for(const g in hm)totReg[g]=Object.values(hm[g]).reduce((a,b)=>a+b,0);
 if(prevH&&prevH.maxD<=maxD&&prevH.at<Date.now()-60000){for(const g in prevH.reg){const now=totReg[g]||0,was=prevH.reg[g];if(was>0&&now<was*(1-SET.drop/100))banners.push(['err',`${esc(g)}: unit turun ${f(was)} → ${f(now)} dibanding screening ${fmtD(prevH.maxD)}. ST periode yang sama harusnya naik terus, cek file/filter.`])}}
 hist[pLbl]={maxD,reg:totReg,at:Date.now()};LS.set('hist',hist);
 let q=0,a=0;out.forEach(([,x])=>{q+=x.qty;a+=x.amt});const anaRows=new Set();Object.values(ana).forEach(l=>l.forEach(([r])=>anaRows.add(r)));const tolRows=new Set();Object.values(tol).forEach(l=>l.forEach(([r])=>tolRows.add(r)));
 const RG=regionIndex(),LAM={};const rawS={};out.forEach(([r,x])=>{const o=rawS[x.nik]=rawS[x.nik]||{};const g=N(r[K.reg]);if(g)o[g]=(o[g]||0)+1});
 out.forEach(([r,x])=>{let sr=RG.sreg[x.nik],src=sr?sr[1]:'';sr=sr?sr[0]:'';if(!sr&&rawS[x.nik]){const t=Object.entries(rawS[x.nik]).sort((a,b)=>b[1]-a[1])[0][0];if(RG.OK.has(t)){sr=t;src='raw'}}
  const dr=RG.fix[x.c[0]]||x.c[1];if(!sr||!dr||sr===dr)return;const key=x.nik+'|'+dr;const L=LAM[key]||(LAM[key]={key,nik:x.nik,sn:x.sn,sr,src,dr,q:0,a:0,rows:0,D:{}});L.q+=x.qty;L.a+=x.amt;L.rows++;
  const D=L.D[x.c[0]]||(L.D[x.c[0]]={k:x.c[0],n:x.c[5]||N(r[K.custName]),pem:x.c[3],pemn:IX.name[x.c[3]]||x.c[4]||x.c[3],own:x.nik===x.c[3],q:0,a:0,tx:0});D.q+=x.qty;D.a+=x.amt;D.tx++});
 const la=Object.values(LAM).map(L=>{L.dealers=Object.values(L.D).sort((a,b)=>b.q-a.q);delete L.D;return L}).sort((a,b)=>b.q-a.q);
 RES={rg:RG,la,period,pEnd,pLbl,months,maxD,out,tol,ana,hm,cols:[...cols].sort(),prev:prevH,totReg,excl,q,a,banners,anaN:anaRows.size,tolN:tolRows.size,pairs,miss,ms:performance.now()-t0};
 lastRun=new Date();DELTA=stay&&prev?{prev,now:{tol:RES.tolN,lolos:out.length,pairs:pairs.length,miss:miss.user.length+miss.dealer.length+miss.prod.length},newPairs:pairs.filter(p=>!(p.key in DEC.p)&&!prevKeys.has(p.key)).length}:null;
 prevKeys=new Set(pairs.map(p=>p.key));
 showRes();if(!stay)go(3);else drawSteps();toast(`Screening ${stay?'ulang ':''}selesai · ${(RES.ms/1000).toFixed(1)} dtk`)}
let prevKeys=new Set();

/* ---------- hasil ---------- */
const act=p=>DEC.p[p.key]||'biarkan',dact=(p,d)=>DEC.d[p.key+'|'+d.k]||act(p),nOv=p=>p.dealers.filter(d=>DEC.d[p.key+'|'+d.k]&&DEC.d[p.key+'|'+d.k]!==act(p)).length;
const sg=n=>n>0?`<span class="up">+${f(n)}</span>`:n<0?`<span class="dn">−${f(-n)}</span>`:'<span class="zero">0</span>';
const rps=n=>(n>0?'+':'')+rp(n);
function showRes(){const R=RES;
 $('topbar').innerHTML=`<div class="tb-i"><span class="dotg"></span><div><b>Master</b><small>${esc(Object.values(MASTER.parts).map(x=>x.name)[0]||'')} · ${new Date(Math.max(...Object.values(MASTER.parts).map(x=>+new Date(x.at)))).toLocaleString('id-ID',{day:'numeric',month:'short',hour:'2-digit',minute:'2-digit'})}</small></div></div><div class="tb-i"><span class="dotg"></span><div><b>Raw data</b><small>${esc(RAW.info.map(x=>x.name).join(', '))} · ${f(RAW.rows.length)} baris</small></div></div><div class="tb-i"><div><b>Screening terakhir</b><small>${lastRun.toLocaleTimeString('id-ID',{hour:'2-digit',minute:'2-digit'})} · ${LS.get('preset',null)?'preset tersimpan':'preset default'}</small></div></div><div class="tb-a"><button class="btn gh sm" onclick="reloadMaster()">Muat ulang master</button><button class="btn sm" onclick="runScreen(true)">⟳ Screening ulang</button></div>`;
 const D=DELTA;$('delta').innerHTML=D?`<div class="delta glass"><b>✓ Screening ulang selesai</b><span>Ditolak <s>${f(D.prev.tol)}</s> → <b>${f(D.now.tol)}</b> ${dl(D.now.tol-D.prev.tol,true)}</span><span>Lolos <s>${f(D.prev.lolos)}</s> → <b>${f(D.now.lolos)}</b> ${dl(D.now.lolos-D.prev.lolos)}</span><span>Beda Pemegang <s>${f(D.prev.pairs)}</s> → <b>${f(D.now.pairs)}</b> pasangan${D.newPairs?` <em class="nw">${D.newPairs} baru</em>`:''}</span><span>Pilihan lu tetap ✓</span></div>`:'';
 $('kLolos').textContent=f(R.out.length);$('kAna').textContent=f(R.anaN);$('kTol').textContent=f(R.tolN);$('kAmt').textContent=rp(R.a);$('kQty').textContent=f(R.q)+' unit · '+f(R.excl)+' baris difilter';
 $('dlName').textContent=`${stName()} · ${f(R.out.length)} baris · pilihan "Ganti ke pemegang" ikut diterapkan`;
 $('banners').innerHTML=!R.banners.length?'':(()=>{const ne=R.banners.filter(b=>b[0]==='err').length;return `<div class="alert1 ${ne?'e':''}" onclick="bnOpen=!bnOpen;this.parentNode.classList.toggle('open',bnOpen)"><span class="cnt">${R.banners.length}</span>${ne?`<b>${ne} masalah penting</b> · `:''}peringatan data<span class="more">Lihat / tutup</span></div><div class="alist">`})()+R.banners.map(([t,m])=>`<div class="${t==='err'?'errbox':'warnbox'}" style="margin:0 0 6px${t==='info'?';background:#eff6ff;border-color:#bfdbfe;color:#1e40af':''}">${t==='err'?'':t==='info'?'':''} ${m}</div>`).join('')+(R.banners.length?'</div>':'');$('banners').classList.toggle('open',bnOpen);
 $('bpTab').innerHTML=`🔀 Beda Pemegang <span class="bd">${R.pairs.length}</span>`;
 drawStep1();list('tv-tolak',R.tol,TOL,'pr','t');list('tv-analisa',R.ana,ANA,null,'a');drawBP();drawRegion();drawRingkas();drawFlow();drawUp()}
function dl(n,good){if(!n)return '<em class="zero">0</em>';const ok=good?n<0:n>0;return `<em class="${ok?'up':'dn'}">${n>0?'+':'−'}${f(Math.abs(n))}</em>`}
function drawRingkas(){const R=RES,cols=R.cols,rows=Object.keys(R.hm).sort((a,b)=>R.totReg[b]-R.totReg[a]);const mx=Math.max(1,...rows.flatMap(g=>cols.map(c=>R.hm[g][c]||0)));
 $('hm').innerHTML=rows.length?`<table><tr><th>Region</th>${cols.map(c=>`<th>${esc(c)}</th>`).join('')}<th>Total</th><th>vs sebelumnya</th></tr>${rows.map(g=>{const pv=R.prev&&R.prev.reg[g];const ch=pv?(R.totReg[g]-pv)/pv*100:null;return `<tr><td>${esc(g)}</td>${cols.map(c=>{const v=R.hm[g][c]||0;const al=v>0?.06+.7*v/mx:0;return `<td style="background:rgba(37,99,235,${al});color:${al>.45?'#fff':'#0f172a'}">${v?f(v):'·'}</td>`}).join('')}<td><b>${f(R.totReg[g])}</b></td><td>${ch==null?'<span style="color:#94a3b8">—</span>':`<span class="pill ${ch<-SET.drop?'pr':ch<0?'py':'pb'}">${ch>=0?'▲':'▼'}${Math.abs(ch).toFixed(0)}%</span>`}</td></tr>`}).join('')}</table>`:'<div class="empty">Tidak ada baris lolos.</div>'}
/* langkah 1 */
function drawStep1(){const m=RES.miss,n=m.user.length+m.dealer.length+m.prod.length;if(!n){$('step1').innerHTML=`<div class="okbox">Master lengkap: tidak ada dealer, sales, atau produk yang belum terdaftar. Langsung ke Langkah 2.</div>`;return}
 const T={user:['Sales belum terdaftar',m.user.length,'m1','tambahkan di Sales person → NIK'],dealer:['Dealer baru',m.dealer.length,'m2','alamat & HP isi manual'],prod:['Produk baru',m.prod.length,'m3','lengkap dari file mentah']};if(!T[mpTab][1])mpTab=Object.keys(T).find(k=>T[k][1]);
 const Y='<td class="yel mt">isi manual</td>';let title='',tbl='';
 if(mpTab==='user'){title='Sheet Template_User · Tambah user massal';tbl=`<table><tr><th class="yel">NIK</th><th>NAMA</th><th>POSISI</th><th>REGION</th><th class="yel">NIK_ATASAN</th><th>WILAYAH_ADMIN</th><th class="n">Baris trx</th><th class="n">Unit</th></tr>${m.user.map(s=>`<tr>${Y}<td>${esc(s.n)}</td><td>SALES</td><td>${esc(s.reg)}</td>${Y}<td></td><td class="n">${f(s.rows)}</td><td class="n">${f(s.q)}</td></tr>`).join('')}</table>`}
 if(mpTab==='dealer'){title='Sheet Template_Dealer · Tambah dealer baru';tbl=`<table><tr><th>KODE_DEALER</th><th>KODE_DEALER_INDUK</th><th>NAMA INDUK CUSTOMER</th><th>NIK SALES</th><th>KOTA</th><th>ALAMAT</th><th>No. HP</th><th>SUB REGION</th><th>REGION</th><th class="n">Unit</th></tr>${m.dealer.map(d=>`<tr><td>${esc(d.k)}</td><td>${esc(d.induk)}</td><td>${esc(d.nama)}</td>${d.nik?`<td>${esc(d.nik)} <span class="mut2">${esc(d.sales)}</span></td>`:`<td class="yel"><span class="mt">sales belum ada NIK</span> · ${esc(d.sales)}</td>`}<td>${esc(d.kota)}</td><td></td><td></td><td>${esc(d.sub)}</td><td>${esc(d.big)}</td><td class="n">${f(d.q)}</td></tr>`).join('')}</table>`}
 if(mpTab==='prod'){title='Sheet Master_Product';tbl=`<table><tr><th>KODE BARANG</th><th>NAMA BARANG</th><th>BRAND</th><th>KATEGORI PRODUK</th><th>TYPE</th><th>STATUS</th><th class="n">Unit tertahan</th></tr>${m.prod.map(d=>`<tr><td>${esc(d.k)}</td><td>${esc(d.nama)}</td><td>${esc(d.brand)}</td><td>${esc(d.kat)}</td><td>${esc(d.type)}</td><td>ACTIVE</td><td class="n">${f(d.q)}</td></tr>`).join('')}</table>`}
 $('step1').innerHTML=`<div class="card glass step1"><div class="sbadge">LANGKAH 1</div><h2>Lengkapi master dulu</h2><div class="warnbox">Masih ada <b>${f(RES.tolN)} baris ditolak</b>. ${f(m.dealer.length)} dealer, ${f(m.user.length)} sales, dan ${f(m.prod.length)} produk belum terdaftar di DSM. Lengkapi dulu supaya ST dan analisa Beda Pemegang akurat.</div><p class="sub">Format sesuai template upload DSM. Satu file: Template_User, Template_Dealer, Master_Product + PETUNJUK. Kolom kuning wajib lu isi manual.</p>
 <div class="mpk">${Object.entries(T).map(([k,[l,c,cl,s]])=>`<div class="mk ${cl} ${mpTab===k?'on':''} ${c?'':'dim'}" onclick="${c?`mpTab='${k}';drawStep1()`:''}"><small>${l.toUpperCase()}</small><b>${f(c)}</b><span>${s}</span></div>`).join('')}</div>
 <div class="box"><h4>${title}</h4><div class="sc" style="max-height:320px">${tbl}</div></div>
 <div class="steps"><b>Urutan upload:</b><span>1. User baru</span><span>2. Dealer baru</span><span>3. Produk</span><span>4. Sales person → NIK</span><span>5. Muat ulang master</span></div>
 <div class="s1grid"><button class="btn gh" onclick="openSales()">Sales person → NIK</button><button class="btn gh" onclick="reloadMaster()">Muat ulang master</button><button class="btn" onclick="dlMaster()">⬇ Download paket lengkapi master</button></div></div>`;
}
async function masterRefresh(files){if(!files||!files.length)return;const keep=RES;await loadMaster(files);if(RAW&&masterReady()&&!mErr){if(MASTER._idx)delete MASTER._idx;RES=keep;runScreen(true)}else{RES=keep;toast('Master gagal dibaca, cek file-nya di langkah Master');}}
/* beda pemegang */
function impact(){const R={},S={};const add=(o,k,q,a)=>{o[k]=o[k]||{q:0,a:0};o[k].q+=q;o[k].a+=a};
 RES.pairs.forEach(p=>p.dealers.forEach(d=>{if(!(bpScn==='all'||dact(p,d)==='transfer'))return;add(R,p.sreg,d.q,d.a);add(R,p.preg,-d.q,-d.a);add(S,p.sn,d.q,d.a);add(S,p.pemn,-d.q,-d.a)}));return {R,S}}
let bpQ='',bpGrp='dreg',bpSort='q',bpFoc=false;const GCL=new Set(),GOP=new Set();
function hl(t){t=String(t??'');const q=bpQ.trim();if(!q)return esc(t);const i=N(t).indexOf(N(q));if(i<0)return esc(t);return esc(t.slice(0,i))+'<span class="hit">'+esc(t.slice(i,i+q.length))+'</span>'+esc(t.slice(i+q.length))}
function pReg(p){const c={},fx=RES.rg?RES.rg.fix:{};p.dealers.forEach(d=>{const r=fx[d.k]||d.reg||'(TANPA REGION)';c[r]=(c[r]||0)+d.q});return Object.entries(c).sort((a,b)=>b[1]-a[1])[0][0]}
function mAt(){const P=(MASTER&&MASTER.parts)||{};return Math.max(0,...Object.values(P).map(x=>+new Date(x.at)||0))}
function stamp(key,k){if(!k){delete DEC.m[key];return}DEC.m[key]={at:Date.now(),per:RES.pLbl,mst:mAt()}}
function isOld(p){const has=DEC.p[p.key]||p.dealers.some(d=>DEC.d[p.key+'|'+d.k]);if(!has)return false;const m=DEC.m[p.key];return !m||m.per!==RES.pLbl||m.mst<mAt()}
function resetOld(){RES.pairs.filter(isOld).forEach(p=>clrP(p));saveDec();drawBP();drawFlow();toast('Pilihan lama di-reset')}
function clrP(p){delete DEC.p[p.key];delete DEC.m[p.key];p.dealers.forEach(d=>delete DEC.d[p.key+'|'+d.k])}
function decTxt(p){const m=DEC.m[p.key];if(!m)return 'tanpa tanggal';const d=new Date(m.at);return d.getDate()+' '+['Jan','Feb','Mar','Apr','Mei','Jun','Jul','Agu','Sep','Okt','Nov','Des'][d.getMonth()]+' · '+m.per}
function kemInfo(p){if(p._carry)return {at:p._carry.at,chg:p._carry.chg,from:p._carry.from};if((p.key in DEC.p)&&DEC.m[p.key])return {at:DEC.m[p.key].at,chg:false};return null}
function kemCol(p){const k=kemInfo(p),M=['JAN','FEB','MAR','APR','MEI','JUN','JUL','AGU','SEP','OKT','NOV','DES'],L={biarkan:'Biarkan',ganti:'Ganti ke pemegang',transfer:'Transfer'};
 if(!k)return '<div class="kem" style="padding-left:9px;min-width:120px;font-size:9px;color:#64748b">KEMARIN<b style="display:block;font-size:11px;color:#94a3b8">— baru</b></div>';
 const d=new Date(k.at||Date.now()),td=new Date().toDateString()===d.toDateString(),lbl=td?'HARI INI':'KEMARIN '+d.getDate()+' '+M[d.getMonth()],c=k.chg?'#F0A400':'#12866A',tc=k.chg?'#8a5a00':'#0b6b4f';
 return `<div class="kem" style="border-left:3px solid ${c};padding-left:6px;min-width:120px;max-width:170px;font-size:9px;color:#64748b">${lbl}<b style="display:block;font-size:11px;color:${tc}">${esc(L[act(p)]||act(p))}</b>${k.chg?`<span>pemegang dulu ${esc(k.from||'-')}</span>`:''}</div>`}
function bpGroups(L,card){const so={q:(a,b)=>b.q-a.q,a:(a,b)=>b.a-a.a,d:(a,b)=>b.dealers.length-a.dealers.length,n:(a,b)=>String(a.sn).localeCompare(String(b.sn))}[bpSort];L=L.slice().sort(so);
 if(!L.length)return '<div class="empty">Tidak ada pasangan yang cocok.</div>';
 if(bpGrp==='none')return L.map(card).join('');
 const G={};L.forEach(p=>{const k=bpGrp==='dreg'?pReg(p):(String(p.sreg||'').endsWith('*')||!p.sreg?'(REGION SALES TIDAK DIKETAHUI)':p.sreg);(G[k]=G[k]||[]).push(p)});
 const ks=Object.keys(G).sort((a,b)=>G[b].reduce((s,p)=>s+p.q,0)-G[a].reduce((s,p)=>s+p.q,0));const srch=!!bpQ.trim();
 return `<div class="mut2" style="margin:-4px 0 8px;display:flex;gap:10px">${f(L.length)} pasangan · ${ks.length} kelompok<a style="margin-left:auto;color:#2563eb;font-weight:700;cursor:pointer" onclick="GCL.clear();GOP.clear();Object.keys(window._G||{}).forEach(k=>GOP.add(k));drawBP()">Buka semua</a><a style="color:#2563eb;font-weight:700;cursor:pointer" onclick="GOP.clear();Object.keys(window._G||{}).forEach(k=>GCL.add(k));drawBP()">Tutup semua</a></div>`+ks.map((k,gi)=>{const A=G[k],dn=A.filter(p=>DEC.p[p.key]||p.dealers.some(d=>DEC.d[p.key+'|'+d.k])).length;const open=srch||GOP.has(k)||(!GCL.has(k)&&gi===0);
  return `<div class="bgrp ${FOC&&A.some(p=>p.key===FOC)?'fg':''}"><div class="bgh" onclick="tgG(${JSON.stringify(k).replace(/"/g,'&quot;')},${open})"><span class="ar">${open?'▾':'▸'}</span><b>${esc(k)}</b><span class="chip2 ${dn===A.length?'ok':''}">${dn} / ${A.length} dipilih${dn===A.length?' ✓':''}</span>${(()=>{const cr=A.filter(p=>p._carry).length,cg=A.filter(p=>p._carry&&p._carry.chg).length;return cr?`<span style="font-size:10.5px;color:#64748b;font-weight:600;margin-left:6px">↺ ${cr} dari kemarin${cg?` · <b style="color:#8a5a00">${cg} pemegang berubah</b>`:''}</span>`:''})()}<div class="n"><span><b>${f(A.length)}</b>pasangan</span><span><b>${f(A.reduce((s,p)=>s+p.q,0))}</b>unit</span><span><b>${rp(A.reduce((s,p)=>s+p.a,0))}</b>omset</span></div></div>${open?`<div class="bgm">${(()=>{const un=A.filter(p=>!(DEC.p[p.key]||p.dealers.some(d=>DEC.d[p.key+'|'+d.k]))),ut=un.filter(p=>p.guess==='telat').length,ks=JSON.stringify(k).replace(/"/g,'&quot;');return `<span>${un.length?'Isi '+un.length+' yang belum dipilih:':'Semua sudah dipilih'}</span>${un.length?`<button class="btn gh" onclick="massG(${ks},'biarkan')">Biarkan semua</button><button class="btn gh" onclick="massG(${ks},'ganti')">Ganti ke pemegang semua</button>${ut?`<button class="btn tv" onclick="massG(${ks},'transfer')">Transfer semua "master telat" (${ut})</button>`:''}`:''}<button class="btn gh" style="margin-left:auto" onclick="resetG(${ks})">↺ Reset grup ini</button>`})()}</div><div class="bgb">${A.map(card).join('')}</div>`:''}</div>`}).join('')+(window._G=G,'')}
function massG(k,a){const A=(window._G||{})[k]||[];let L=A.filter(p=>!(DEC.p[p.key]||p.dealers.some(d=>DEC.d[p.key+'|'+d.k])));if(a==='transfer')L=L.filter(p=>p.guess==='telat');if(!L.length)return;
 const nm={biarkan:'Biarkan',ganti:'Ganti ke pemegang',transfer:'Transfer'}[a];if(!confirm(`${nm} ${L.length} pasangan di ${k}?\n\n${L.slice(0,8).map(p=>p.sn).join(', ')}${L.length>8?', …':''}\n${f(L.reduce((s,p)=>s+p.dealers.length,0))} dealer · ${f(L.reduce((s,p)=>s+p.q,0))} unit\n\nPasangan yang sudah dipilih manual tidak berubah.`))return;
 L.forEach(p=>{DEC.p[p.key]=a;stamp(p.key,a)});saveDec();drawBP();drawFlow();toast(`${L.length} pasangan → ${nm}`)}
function resetG(k){const A=(window._G||{})[k]||[];if(!confirm(`Reset semua pilihan di ${k} (${A.length} pasangan)?`))return;A.forEach(clrP);saveDec();drawBP();drawFlow();toast('Grup di-reset')}
function tgG(k,open){if(open){GOP.delete(k);GCL.add(k)}else{GCL.delete(k);GOP.add(k)}drawBP()}
function drawBP(){carryDec();const P=RES.pairs,m=RES.miss,mn=m.user.length+m.dealer.length+m.prod.length;
 if(!P.length){$('tv-bp').innerHTML='<div class="empty">🎉 Tidak ada transaksi yang sales-nya beda dengan pemegang dealer.</div>';drawTR();return}
 const n={t:0,g:0};P.forEach(p=>p.dealers.forEach(d=>{const a=dact(p,d);if(a==='transfer')n.t++;if(a==='ganti')n.g++}));
 const I=impact();const rr=Object.entries(I.R).filter(([,v])=>v.q).sort((a,b)=>b[1].q-a[1].q),mx=Math.max(1,...rr.map(([,v])=>Math.abs(v.q)));const ss=Object.entries(I.S).filter(([,v])=>v.q).sort((a,b)=>b[1].q-a[1].q);
 let L=P;if(bpFlt==='telat'||bpFlt==='bantu')L=P.filter(p=>p.guess===bpFlt);if(bpFlt==='done')L=P.filter(p=>DEC.p[p.key]||nOv(p));if(bpFlt==='old')L=P.filter(isOld);if(bpQ.trim()){const q=N(bpQ);L=L.filter(p=>N(p.sn).includes(q)||N(p.pemn).includes(q)||p.dealers.some(d=>N(d.n).includes(q)||N(d.k).includes(q)))}
 $('tv-bp').innerHTML=`<p class="sub">Dikelompokkan per pasangan penjual → pemegang. Pilihan per pasangan &amp; per dealer diingat untuk hari berikutnya. Di DSM kredit KPI ikut <b>pemegang</b>.</p>
 ${mn?`<div class="warnbox" style="margin-bottom:12px">ℹ️ Master belum lengkap (${f(m.dealer.length)} dealer, ${f(m.user.length)} sales, ${f(m.prod.length)} produk). Angka di bawah <b>bisa berubah</b> setelah master dilengkapi. Tetap bisa dipakai untuk analisa.</div>`:''}
 <div class="kp"><div class="k"><small>PASANGAN</small><b>${f(P.length)}</b><span>${f(P.reduce((a,p)=>a+p.rows,0))} baris</span></div><div class="k"><small>UNIT · OMSET</small><b>${f(P.reduce((a,p)=>a+p.q,0))}</b><span>${rp(P.reduce((a,p)=>a+p.a,0))}</span></div><div class="k"><small>TEBAKAN</small><b>${P.filter(p=>p.guess==='telat').length} <span class="s">telat</span> · ${P.filter(p=>p.guess==='bantu').length} <span class="s">bantu</span></b><span>master telat · bantu jualan</span></div><div class="k"><small>PILIHAN (DEALER)</small><b>${n.t} <span class="s">transfer</span> · ${n.g} <span class="s">ganti</span></b><span>sisanya biarkan</span></div></div>
 <div class="bph"><b>📈 Simulasi dampak</b><div class="seg">${[['mine','Sesuai pilihan saya'],['all','Andai semua kredit ke penjual']].map(([k,l])=>`<span class="${bpScn===k?'on':''}" onclick="bpScn='${k}';drawBP()">${l}</span>`).join('')}</div></div>
 <div class="imp"><div class="box"><h4>Per region tim sales</h4><div class="sc">${rr.length?`<table><tr><th>Region</th><th class="n">Unit</th><th class="n">Omset</th><th></th></tr>${rr.map(([k,v])=>`<tr><td>${esc(k)}</td><td class="n">${sg(v.q)}</td><td class="n ${v.a>0?'up':'dn'}">${rps(v.a)}</td><td><span class="dbar" style="width:${Math.abs(v.q)/mx*90}px;background:${v.q>0?'#34d399':'#f87171'}"></span></td></tr>`).join('')}</table>`:'<p class="note" style="padding:12px">Belum ada perubahan kredit. Pilih <b>Transfer</b>, atau lihat skenario "Andai semua kredit ke penjual".</p>'}</div></div>
 <div class="box"><h4>Per sales (nambah / berkurang)</h4><div class="sc">${ss.length?`<table><tr><th>Sales</th><th class="n">Unit</th><th class="n">Omset</th></tr>${ss.map(([k,v])=>`<tr><td>${esc(k)}</td><td class="n">${sg(v.q)}</td><td class="n ${v.a>0?'up':'dn'}">${rps(v.a)}</td></tr>`).join('')}</table>`:'<p class="note" style="padding:12px">—</p>'}</div></div></div>
 <p class="note">Region = region tim sales (mayoritas region dealer yang dipegang di Master Customer; * = belum pegang dealer, diambil dari file mentah). "Transfer" memindah kredit ke penjual; "Biarkan" &amp; "Ganti ke pemegang" tidak mengubah kredit.</p>
 ${(()=>{const o=P.filter(isOld).length;return o?`<div class="warnbox" style="margin-bottom:10px;display:flex;gap:10px;align-items:center"><span><b>${f(o)} pasangan</b> pakai pilihan lama (periode lain atau dibuat sebelum master terakhir di-upload). Cek lagi sebelum download.</span><button class="btn gh" style="margin-left:auto;padding:7px 12px;font-size:12px" onclick="bpFlt='old';drawBP()">Lihat yang lama</button><button class="btn or" style="padding:7px 12px;font-size:12px" onclick="if(confirm('Reset semua pilihan lama?'))resetOld()">↺ Reset semua pilihan lama</button></div>`:''})()}
 <div class="bp-tool"><div class="bp-s"><svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="#64748b" stroke-width="2"><circle cx="11" cy="11" r="7"/><path d="M20 20l-3.5-3.5"/></svg><input id="bpQ" placeholder="Cari nama sales, pemegang, dealer, atau kode dealer…" value="${esc(bpQ)}" oninput="bpQ=this.value;const c=this.selectionStart;drawBP();const q=$('bpQ');q.focus();q.setSelectionRange(c,c)">${bpQ?`<a onclick="bpQ='';drawBP()">✕</a>`:''}</div><label>KELOMPOKKAN<select onchange="bpGrp=this.value;drawBP()">${[['dreg','Region dealer'],['sreg','Region sales'],['none','Tanpa kelompok']].map(([k,l])=>`<option value="${k}" ${bpGrp===k?'selected':''}>${l}</option>`).join('')}</select></label><label>URUTKAN<select onchange="bpSort=this.value;drawBP()">${[['q','Unit terbanyak'],['a','Omset terbesar'],['d','Jumlah dealer'],['n','Nama sales A–Z']].map(([k,l])=>`<option value="${k}" ${bpSort===k?'selected':''}>${l}</option>`).join('')}</select></label></div>
 <div class="flt"><div class="seg">${[['all','Semua'],['telat','Kemungkinan master telat'],['bantu','Kemungkinan bantu jualan'],['done','Sudah dipilih'],...(P.some(isOld)||bpFlt==='old'?[['old','Pilihan lama']]:[])].map(([k,l])=>`<span class="${bpFlt===k?'on':''}" onclick="bpFlt='${k}';drawBP()">${l}</span>`).join('')}</div><span class="mut2">${L.length} pasangan</span></div>
 ${bpGroups(L,p=>{const i=P.indexOf(p);return `<div class="pair ch-${act(p)} ${OPEN.has(p.key)?'open':''} ${FOC===p.key?'foc':''}">${FOC===p.key?`<div class="fbar">Sedang dilihat<a onclick="closeFoc(${i})">✕ Tutup</a></div>`:''}<div class="ph"><div class="who" onclick="tgOpen(${i})"><b>${hl(p.sn)}</b><span class="ar">→</span><b style="color:#475569">pemegang ${hl(p.pemn)}</b> ${p.guess==='telat'?'<span class="pill pt">kemungkinan master telat</span>':'<span class="pill pb">kemungkinan bantu jualan</span>'}${isOld(p)?`<span class="pill pv">pilihan lama · ${esc(decTxt(p))}</span>`:DEC.p[p.key]?`<span class="pill pg">✓ pilihan tersimpan${DEC.m[p.key]?' · '+esc(decTxt(p).split(' · ')[0]):''}</span>`:''}${nOv(p)?`<span class="pill pv">campuran · ${nOv(p)} dealer beda</span>`:''}<small>${esc(p.sreg)} → ${esc(p.preg)} · ${Object.entries(p.brand).map(([k,v])=>esc(k)+' '+f(v)).join(' · ')} · klik untuk lihat dealer</small></div>
 <div class="nums"><div><b>${p.dealers.length}</b>dealer</div><div><b>${f(p.q)}</b>unit</div><div><b>${rp(p.a)}</b>omset</div></div>${kemCol(p)}
 <div class="act"><div class="seg">${OPTS.map(([k,l,c])=>`<span class="${act(p)===k?'on '+c:''}" onclick="setA(${i},'${k}')">${l}</span>`).join('')}</div></div></div>
 <div class="pd"><table><tr><th>Kode induk</th><th>Dealer</th><th>Region dealer</th><th class="n">Trx</th><th class="n">Unit</th><th class="n">Omset</th><th>Pemegang ikut transaksi?</th><th>Transfer berlaku</th><th>Aksi dealer ini</th></tr>${p.dealers.map((d,j)=>{const ov=DEC.d[p.key+'|'+d.k]&&DEC.d[p.key+'|'+d.k]!==act(p);return `<tr class="${ov?'ov':''}"><td>${hl(d.k)}</td><td>${hl(d.n)}</td><td>${esc(d.reg)}</td><td class="n"><a class="trx-l" onclick="tgTrx(${i},${j})">${OPEN_D.has(p.key+'|'+d.k)?'▾':'▸'} ${f(d.tx)}</a></td><td class="n">${f(d.q)}</td><td class="n">${rp(d.a)}</td><td>${d.act?'<span class="pill pb">ya, aktif</span>':'<span class="pill pt">tidak</span>'}</td><td>${fmtD(d.eff)}</td><td><div class="seg ds">${OPTS.map(([k,l,c])=>`<span class="${dact(p,d)===k?'on '+c:''}" onclick="setD(${i},${j},'${k}')">${l.split(' ')[0]}</span>`).join('')}</div>${ov?`<a class="rs" onclick="setD(${i},${j},'')">↺ ikut pasangan</a>`:'<span class="ip">ikut pasangan</span>'}</td></tr>${OPEN_D.has(p.key+'|'+d.k)?trxDetail(p,d):''}`}).join('')}</table></div></div>`})}`;
 $('tv-bp').classList.toggle('focusing',!!(FOC&&OPEN.has(FOC)&&document.querySelector('#tv-bp .pair.foc')));drawTR()}
const OPTS=[['biarkan','Biarkan',''],['ganti','Ganti ke pemegang','g'],['transfer','Transfer (master telat)','t']];
const OPEN_D=new Set(),OPEN_L=new Set();let rgShowAll=false;
let FLOW={},flSel=null,bnOpen=false;
function flowKey(){return 'flow|'+RES.pLbl}
function tick(k){FLOW[k]=!FLOW[k];LS.set(flowKey(),FLOW);drawFlow()}
function goTab(t){flGo({bp:3,region:1}[t]??6,t)}
function flGo(i,tab){flSel=i;drawFlow();if(tab)tabGo(tab);const f=$('flow');if(f)f.scrollIntoView({behavior:'smooth',block:'start'})}
function showStep(i,S){const TAB={1:['region'],3:['bp'],4:['region'],6:['tolak','analisa','ringkas']};
 document.querySelectorAll('.stp').forEach(el=>el.style.display=el.dataset.p.split(',').includes(String(i))?'':'none');
 const T=TAB[i];if(T){document.querySelectorAll('#tabs .tab').forEach(t=>t.style.display=T.includes(t.dataset.t)?'':'none');$('tabs').style.display=T.length>1?'':'none';
  const on=document.querySelector('#tabs .tab.on');if(!on||!T.includes(on.dataset.t))tabGo(T[0]);
  $('anaBadge').textContent=i===6?'LAMPIRAN · DITOLAK, ANALISA & RINGKASAN':'LANGKAH '+(i+1);$('anaCard').classList.toggle('lamp',i===6);
  if(i===4){const e=document.querySelector('#tv-region .rg-sec:nth-child(2)');if(e)setTimeout(()=>e.scrollIntoView({behavior:'smooth',block:'start'}),50)}}
 const pv=S[i-1],nx=S[i+1];$('stNav').innerHTML=`<div>${pv?`<button class="btn gh" onclick="flGo(${i-1})">‹ Langkah ${i} · ${esc(pv.t.replace(/ \(.*\)/,''))}</button>`:''}</div><div>${nx?`<button class="btn" onclick="flGo(${i+1})">Langkah ${i+2} · ${esc(nx.t.replace(/ \(.*\)/,''))} ›</button>`:''}</div>`}
function goEl(id){flGo({step1:0,trCard:5,dlName:6}[id]??0)}
function lastDay(m){const d=new Date(Date.UTC(+m.slice(0,4),+m.slice(5,7),0));return d.toISOString().slice(0,10)}
function drawSplit(){const R=RES,cnt={},br={};R.out.forEach(([r,x])=>{const m=x.d.slice(0,7);cnt[m]=(cnt[m]||0)+1;(br[m]=br[m]||new Set()).add(x.p[0])});
 const ms=Object.keys(cnt).sort(),C=[];let cur=null;ms.forEach(m=>{if(!cur||cur.n+cnt[m]>SET.max){cur={ms:[],n:0};C.push(cur)}cur.ms.push(m);cur.n+=cnt[m]});
 const dd=d=>d.slice(8)+'/'+d.slice(5,7)+'/'+d.slice(0,4);
 C.forEach(c=>{const a=c.ms[0],b=c.ms[c.ms.length-1];c.cut=b===R.pEnd?R.maxD:lastDay(b);c.name=`ST_UPLOAD_${a.replace('-','')}${a!==b?'-'+b.replace('-',''):''}${b===R.pEnd?'_sd'+R.maxD.replace(/-/g,'').slice(2):''}.xlsx`;c.br=[...new Set(c.ms.flatMap(m=>[...br[m]]))].sort()});R.chunks=C;
 const one=C.length<=1;$('dlOne').style.display=one?'':'none';
 $('dlSplit').innerHTML=one?'':`<div class="warnbox" style="margin:10px 0">Total <b>${f(R.out.length)} baris</b> melebihi batas ${f(SET.max)} per upload DSM. File dipecah jadi ${C.length} per rentang bulan utuh, upload berurutan.${C.some(c=>c.n>SET.max)?' <b style="color:#b91c1c">Ada 1 bulan yang sendirian sudah lewat batas, file itu perlu dipecah per region/brand di filter.</b>':''}</div><div class="spl">${C.map((c,i)=>`<div class="dlc glass" style="display:block"><b>📄 File ${i+1} / ${C.length}</b><span style="display:block">${esc(c.name.replace('.xlsx',''))} · ${f(c.n)} baris</span><div class="spf">Mode: rentang · DARI BULAN <b>${c.ms[0]}</b> · BULAN <b>${c.ms[c.ms.length-1]}</b><br>Lengkap sampai: ${dd(c.cut)} · Brand: ${c.br.map(esc).join(', ')}</div><button class="btn" style="width:100%;margin-top:8px" onclick="dlST(${i})">⬇ Download</button></div>`).join('')}</div>`}
function drawFlow(){drawSplit();const R=RES;FLOW=LS.get(flowKey(),{});const m=R.miss,nMiss=m.user.length+m.dealer.length+m.prod.length,nBad=R.rg.bad.length,nLa=R.la.length,nP=R.pairs.length;
 const nDec=R.pairs.filter(p=>DEC.p[p.key]||p.dealers.some(d=>DEC.d[p.key+'|'+d.k])).length,nTr=trRows().length;
 const S=[
  {t:'Lengkapi master',d:nMiss?`${f(nMiss)} data belum ada di master (dealer/sales/produk) → download paket, upload ke DSM`:'Master lengkap',auto:!nMiss,go:"goEl('step1')",man:nMiss?'m1':null},
  {t:'Rapikan region dealer',d:nBad?`${f(nBad)} dealer region-nya tidak standar → download Edit Field Customer, upload di DSM`:'Semua region dealer standar',auto:!nBad,go:"goTab('region')",man:nBad?'m2':null},
  {t:'Ganti master (export DSM terbaru)',d:'Setelah langkah 1–2 di-upload ke DSM, export master lagi lalu klik Ganti master di atas',auto:!nMiss&&!nBad,man:(nMiss||nBad)?'m3':null,skip:!nMiss&&!nBad},
  {t:'Putuskan Beda Pemegang',d:nP?`${f(nDec)} dari ${f(nP)} pasangan sudah dipilih · sisanya otomatis "Biarkan"`:'Tidak ada beda pemegang',auto:!nP||nDec===nP,go:"goTab('bp')",man:nP&&nDec<nP?'m4':null},
  {t:'Cek sales luar area',d:nLa?`${f(nLa)} sales jual ke dealer luar region-nya · cek, putuskan di Beda Pemegang`:'Tidak ada',auto:!nLa,go:"goTab('region')",man:nLa?'m5':null},
  {t:'Upload Transfer_Dealer',d:nTr?`${f(nTr)} baris transfer → download, upload di DSM › Transfer Dealer`:'Tidak ada dealer yang di-Transfer',auto:!nTr,go:"goEl('trCard')",man:nTr?'m6':null,skip:!nTr},
  {t:'Kirim ST',d:`Upload Regional › SELL THRU · DARI BULAN ${R.period} s.d. ${R.pEnd} · centang brand: ${[...new Set(R.out.map(o=>o[1].p[0]))].sort().map(esc).join(', ')}`,auto:false,go:"goEl('dlName')",man:'m7'}];
 let cur=-1;S.forEach((x,i)=>{x.done=x.auto||(x.man&&FLOW[x.man]);if(cur<0&&!x.done&&!x.skip)cur=i});
 const nd=S.filter(x=>x.done||x.skip).length;const sel=flSel!=null?flSel:(cur<0?S.length-1:cur),X=S[sel];
 const SH=[nMiss?f(nMiss)+' data':'lengkap',nBad?f(nBad)+' dealer':'standar',(nMiss||nBad)?'export DSM':'tidak perlu',nP?f(nDec)+' / '+f(nP):'tidak ada',nLa?f(nLa)+' sales':'tidak ada',nTr?f(nTr)+' baris':'tidak ada',R.period===R.pEnd?R.period:R.period+' – '+R.pEnd];
 $('flow').innerHTML=`<div class="card glass flow"><div class="fl-h"><b>🧭 Urutan kerja</b><span>${nd} dari ${S.length} langkah beres</span></div>
 <div class="st">${S.map((x,i)=>`<div class="s ${x.done||x.skip?'ok':''} ${i&&(S[i-1].done||S[i-1].skip)?'lnk':''} ${i===cur?'now':''} ${i===sel?'sel':''}" onclick="flSel=${i};drawFlow()"><div class="c">${x.done||x.skip?'✓':i+1}</div><b>${x.t.replace(/ \(.*\)/,'')}</b><small>${SH[i]}</small></div>`).join('')}</div>
 <div class="detb ${X.done||X.skip?'ok':''}"><div class="t"><b>Langkah ${sel+1} · ${X.t}${X.done||X.skip?' ✓':''}</b><small>${X.d}</small></div>${X.man?`<button class="btn ${FLOW[X.man]?'gh':''}" onclick="flSel=${FLOW[X.man]?sel:Math.min(sel+1,S.length-1)};tick('${X.man}')">${FLOW[X.man]?'↺ Batal sudah':'✓ Sudah, lanjut ›'}</button>`:''}</div></div>`;showStep(sel,S)}
function drawRegion(){const R=RES,RG=R.rg,B=RG.bad;const nBad=B.length,nLa=R.la.length;
 $('rgTab').innerHTML=`Cek Region <span class="bd">${nBad+nLa}</span>`;
 const BL=rgShowAll?B:B.slice(0,50);
 const s1=`<div class="rg-sec"><div class="rg-h"><b>1 · Region dealer tidak standar</b><span>${f(nBad)} dealer di Master Customer · REGION bukan region resmi</span>${nBad?'<button class="btn tv" onclick="dlRegFix()">⬇ Download file Edit Field Customer</button>':''}</div>
 ${nBad?`<p class="sub">Benerin dulu lewat DSM › Admin › Dealer › Upload dealer (kunci KODE_DEALER atau KODE_DEALER_INDUK, NIK SALES tidak diubah). Selama belum dibenerin, dealer ini bisa kebaca "dijual sales luar area" padahal tidak.</p>
 <div class="rg-tw"><table><tr><th>ID DEALER</th><th>NAMA CUSTOMER</th><th>SALES</th><th>REGION SEKARANG</th><th>SUB REGION SEKARANG</th><th>→ REGION</th><th>→ SUB REGION</th><th>ALASAN</th></tr>${BL.map(b=>`<tr><td>${esc(b.k)}</td><td>${esc(b.c[5])}</td><td>${esc(b.c[4])}</td><td class="o">${esc(b.c[1])}</td><td>${esc(b.c[2])}</td><td class="${b.reg?'g':'o'}">${esc(b.reg||'?')}</td><td>${esc(b.sb)}</td><td class="mut2">${esc(b.how)}</td></tr>`).join('')}</table></div>${nBad>50&&!rgShowAll?`<a class="trx-l" onclick="rgShowAll=true;drawRegion()">tampilkan semua ${f(nBad)} ›</a>`:''}`:'<div class="okbox">Semua region dealer sudah standar.</div>'}
 <p class="note" style="text-align:left">Region resmi: ${[...RG.OK].map(esc).join(', ')} · <a class="trx-l" onclick="openSet()">ubah daftar</a></p></div>`;
 const s2=`<div class="rg-sec"><div class="rg-h"><b>2 · Sales jual ke dealer luar region-nya</b><span>${f(nLa)} sales→region · ${f(R.la.reduce((a,l)=>a+l.q,0))} unit · ${rp(R.la.reduce((a,l)=>a+l.a,0))}</span></div>
 <p class="sub">Region sales: ${RG.useSR?'kolom REGION di Master Sales, kalau kosong ':''}region mayoritas dealer yang dia pegang${RG.useSR?'':' (Master Sales belum punya kolom REGION)'}; * = sales tidak pegang dealer, ditebak dari file mentah. Region dealer sudah pakai hasil perbaikan langkah 1.${nBad?' <b style="color:#b45309">Langkah 1 belum beres, sebagian bisa alarm palsu.</b>':''} Keputusan Transfer / Ganti tetap di langkah 4 <a class="trx-l" onclick="flGo(3)">Beda Pemegang</a>.</p>
 ${nLa?R.la.map((L,i)=>`<div class="pair ${OPEN_L.has(L.key)?'open':''}"><div class="ph"><div class="who" onclick="tgLA(${i})"><b>${esc(L.sn)}</b><span class="ar">→</span><b style="color:#475569">dealer ${esc(L.dr)}</b> <span class="pill pt">region sales ${esc(L.sr)}${L.src==='raw'?' *':''}</span><small>${L.dealers.length} dealer · ${L.dealers.filter(d=>d.own).length} dipegang sendiri · klik untuk lihat dealer</small></div>
 <div class="nums"><div><b>${L.dealers.length}</b>dealer</div><div><b>${f(L.q)}</b>unit</div><div><b>${rp(L.a)}</b>omset</div></div></div>
 <div class="pd"><table><tr><th>Kode induk</th><th>Dealer</th><th>Pemegang</th><th>Status</th><th class="n">Trx</th><th class="n">Unit</th><th class="n">Omset</th></tr>${L.dealers.map((d,j)=>{const ok=OPEN_D.has('LA|'+L.key+'|'+d.k);return `<tr><td>${esc(d.k)}</td><td>${esc(d.n)}</td><td>${esc(d.pemn)}</td><td>${d.own?'<span class="pill pt">dipegang sendiri · cek region dealer / sales</span>':'<span class="pill pb">bukan pemegang · putuskan di Beda Pemegang</span>'}</td><td class="n"><a class="trx-l" onclick="tgLAD(${i},${j})">${ok?'▾':'▸'} ${f(d.tx)}</a></td><td class="n">${f(d.q)}</td><td class="n">${rp(d.a)}</td></tr>${ok?trxDetail({key:'LA',nik:L.nik,sn:L.sn,pem:d.pem},d).replace('colspan="9"','colspan="7"'):''}`}).join('')}</table></div></div>`).join(''):'<div class="okbox">Tidak ada sales yang jual ke dealer luar region-nya.</div>'}</div>`;
 $('tv-region').innerHTML=s1+s2}
function tgLA(i){const k=RES.la[i].key;OPEN_L.has(k)?OPEN_L.delete(k):OPEN_L.add(k);drawRegion()}
function tgLAD(i,j){const L=RES.la[i],k='LA|'+L.key+'|'+L.dealers[j].k;OPEN_D.has(k)?OPEN_D.delete(k):OPEN_D.add(k);OPEN_L.add(L.key);drawRegion()}
function editRegions(){const v=prompt('Daftar region resmi DSM (pisahkan koma):',SET.regions);if(v==null)return;SET.regions=v;LS.set('set',SET);runScreen(true);tabGo('region')}
function dlRegFix(){const M=MASTER,B=RES.rg.bad;if(!M.custRaw){toast('Upload ulang Master Customer dulu (versi lama belum simpan baris lengkap)');return}
 const C=M.custCols,iId=C.indexOf('ID_DEALER'),iR=C.indexOf('REGION'),iS=C.indexOf('SUB REGION');const map={};B.forEach(b=>{if(b.reg)map[b.k]=b});
 const rows=M.custRaw.filter(r=>map[code(r[iId])]).map(r=>{const b=map[code(r[iId])],x=r.slice();x[iR]=b.reg;if(iS>=0)x[iS]=b.sb;return x});
 if(!rows.length){toast('Tidak ada saran yang bisa dibuat');return}
 const wb=XLSX.utils.book_new();XLSX.utils.book_append_sheet(wb,txtSheet([M.custHead||C,...rows]),'Master_Customer');
 XLSX.utils.book_append_sheet(wb,txtSheet([['ID_DEALER','NAMA CUSTOMER','REGION LAMA','SUB REGION LAMA','REGION BARU','SUB REGION BARU','ALASAN'],...B.map(b=>[b.k,b.c[5],b.c[1],b.c[2],b.reg||'(isi manual)',b.sb,b.how])],[12,30,22,22,22,22,40]),'CEK_PERUBAHAN');
 XLSX.writeFile(wb,'EDIT_FIELD_CUSTOMER_REGION.xlsx');toast(`${f(rows.length)} dealer siap di-upload ✓`+(B.length>rows.length?` · ${B.length-rows.length} isi manual`:''))}
function tgTrx(i,j){const p=RES.pairs[i],k=p.key+'|'+p.dealers[j].k;OPEN_D.has(k)?OPEN_D.delete(k):OPEN_D.add(k);OPEN.add(p.key);drawBP()}
function trxDetail(p,d){const K=RAW.K;if(!RES._byD){RES._byD={};RES.out.forEach(([r,x])=>{const k=x.c[0];(RES._byD[k]=RES._byD[k]||[]).push([r,x])})}
 const L=(RES._byD[d.k]||[]).slice().sort((a,b)=>a[1].d<b[1].d?-1:a[1].d>b[1].d?1:String(a[1].doc).localeCompare(String(b[1].doc)));
 const oth=new Set(L.filter(([,x])=>x.nik!==p.nik).map(([,x])=>x.sn));const BLN=['JAN','FEB','MAR','APR','MEI','JUN','JUL','AGU','SEP','OKT','NOV','DES'],bl=d=>BLN[+d.slice(5,7)-1]+' '+d.slice(0,4);
 const SN=[...new Set(L.map(([,x])=>x.sn))],MB={};L.forEach(([,x])=>{const m=x.d.slice(0,7),o=MB[m]=MB[m]||{};o[x.sn]=o[x.sn]||{q:0,a:0};o[x.sn].q+=x.qty;o[x.sn].a+=x.amt});
 const rek=`<table class="trx-r"><tr><th>BULAN</th>${SN.map(n=>`<th class="n">${esc(n)}</th>`).join('')}<th class="n">TOTAL</th></tr>${Object.keys(MB).sort().map(m=>{const o=MB[m];let tq=0,ta=0;SN.forEach(n=>{if(o[n]){tq+=o[n].q;ta+=o[n].a}});return `<tr><td>${bl(m)}</td>${SN.map(n=>`<td class="n ${n===p.sn?'':'o'}">${o[n]?f(o[n].q)+' unit · '+rp(o[n].a):'–'}</td>`).join('')}<td class="n">${f(tq)} unit · ${rp(ta)}</td></tr>`}).join('')}</table>`;
 /* 21 Des 2026 (mockup dsm-generator-transaksi-bermasalah): bawaan hanya transaksi beda pemegang; LIHAT SEMUA menampilkan semua dengan sorot kuning */
 const tk=p.key+'|'+d.k,all=TRX_ALL.has(tk),bad=([,x])=>x.pk===p.key,B=L.filter(bad),bq=B.reduce((a,[,x])=>a+x.qty,0),V=all?L:B;
 return `<tr class="trx-d"><td colspan="9"><div class="trx-w"><div class="trx-h">${all?'Semua transaksi di dealer':'Transaksi beda pemegang ·'} ${esc(d.k)} · ${esc(d.n)} <span>${all?`${f(L.length)} baris · ${f(B.length)} bermasalah`:`${f(B.length)} baris · ${f(bq)} unit`}${oth.size&&all?` · ada sales lain: ${[...oth].map(esc).join(', ')}`:''}</span><button class="trxAll${all?' on':''}" onclick="event.stopPropagation();tgTrxAll('${esc(tk)}')">${all?`HANYA YANG BERMASALAH (${f(B.length)})`:`LIHAT SEMUA TRANSAKSI (${f(L.length)})`}</button></div>${all?rek:''}<table><tr><th>BULAN</th><th>TANGGAL</th><th>NO TRANSAKSI</th><th>SALES</th><th>NAMA BARANG</th><th>KETERANGAN</th><th class="n">QTY</th><th class="n">OMSET</th></tr>${V.map(e=>{const [r,x]=e,b=bad(e);return `<tr class="${b?'trxBad':x.nik===p.nik?'':'oth'}"><td>${bl(x.d)}</td><td>${fmtD(x.d)} ${x.d.slice(0,4)}</td><td>${esc(x.doc)}</td><td>${esc(x.sn)}${x.nik===p.pem?' <em>(pemegang)</em>':''}</td><td>${esc(N(r[K.skuName]))}</td><td>${b?`<span class="trxPill">BEDA PEMEGANG · ${esc(p.pemn)}</span>`:'<span class="trxOk">SESUAI</span>'}</td><td class="n">${f(x.qty)}</td><td class="n">${rp(x.amt)}</td></tr>`}).join('')}</table>${all?'<div class="trxLeg">▮ <b>KUNING</b> = DIHITUNG BEDA PEMEGANG · PUTIH = HANYA KONTEKS (SUDAH SESUAI)</div>':''}</div></td></tr>`}
const TRX_ALL=new Set();function tgTrxAll(k){const y=scrollY;TRX_ALL.has(k)?TRX_ALL.delete(k):TRX_ALL.add(k);drawBP();scrollTo(0,y)}
let FOC=null;function tgOpen(i){const k=RES.pairs[i].key;if(OPEN.has(k)&&FOC!==k&&FOC){FOC=k}else if(OPEN.has(k)){OPEN.delete(k);FOC=null}else{OPEN.add(k);FOC=k}drawBP()}
function closeFoc(i){const k=RES.pairs[i].key;OPEN.delete(k);FOC=null;drawBP()}
function setA(i,k){setTimeout(drawFlow);const p=RES.pairs[i];stamp(p.key,k);DEC.p[p.key]=k;p.dealers.forEach(d=>{const dk=p.key+'|'+d.k;if(DEC.d[dk]===act(p))delete DEC.d[dk]});saveDec();drawBP();toast('Pilihan pasangan disimpan · dealer yang dibedakan tetap')}
function setD(i,j,k){setTimeout(drawFlow);if(k)stamp(RES.pairs[i].key,k);const p=RES.pairs[i],d=p.dealers[j],dk=p.key+'|'+d.k;if(!k||k===act(p))delete DEC.d[dk];else DEC.d[dk]=k;OPEN.add(p.key);saveDec();drawBP();toast(k&&k!==act(p)?'Dealer '+d.k+' dibedakan dari pasangan':'Dealer '+d.k+' ikut pilihan pasangan')}
function trRows(){const M=MASTER,rows=[];RES.pairs.forEach(p=>p.dealers.forEach(d=>{if(dact(p,d)!=='transfer')return;for(const b in d.br)rows.push({k:d.k,n:d.n,brand:b,reg:d.reg,pem:p.pem,pemn:p.pemn,preg:p.preg,nik:p.nik,sn:p.sn,eff:d.br[b].eff,q:d.br[b].q})}));return rows}
function drawTR(){const T=trRows();$('trCard').innerHTML=`<div class="sbadge">LANGKAH 6</div><h2>Transfer dealer</h2><p class="sub">Hanya dealer yang aksinya <b>Transfer</b>, dipecah per brand yang dijual penjual. EFFECTIVE_DATE = tanggal transaksi pertama penjual di dealer + brand itu. Upload lewat Transfer Dealer di DSM; setelah itu tidak perlu screening ulang.</p>
 <div class="box"><h4>Sheet Transfer_Dealer · ${f(T.length)} baris</h4><div class="sc">${T.length?`<table><tr><th>KODE CUSTOMER</th><th>NAMA CUSTOMER</th><th>BRAND</th><th>LOKASI DEALER</th><th>NIK SALES SAAT INI</th><th>NAMA SALES SAAT INI</th><th>NEW_SALES_NIK</th><th>EFFECTIVE_DATE</th><th class="n">Unit</th></tr>${T.map(t=>`<tr><td>${esc(t.k)}</td><td>${esc(t.n)}</td><td>${esc(t.brand)}</td><td>${esc(t.reg)}</td><td>${esc(t.pem)}</td><td>${esc(t.pemn)}</td><td>${esc(t.nik)} <span class="mut2">${esc(t.sn)}</span></td><td>${t.eff}</td><td class="n">${f(t.q)}</td></tr>`).join('')}</table>`:'<p class="note" style="padding:12px">Belum ada. Pilih "Transfer" di pasangan atau dealer pada tab Beda Pemegang.</p>'}</div></div>
 <div style="text-align:right;margin-top:12px"><button class="btn tv" ${T.length?'':'disabled'} onclick="dlTransfer()">⬇ Download Transfer_Dealer</button></div>`}
function list(el,obj,DEF,fixed,id){const ks=Object.keys(DEF).filter(k=>obj[k]);if(!ks.length){$(el).innerHTML='<div class="empty">🎉 Tidak ada temuan.</div>';return}
 const K=RAW.K;$(el).innerHTML=ks.sort((a,b)=>obj[b].length-obj[a].length).map(k=>{const L=obj[k],sev=fixed||DEF[k][2],q=L.reduce((s,[,x])=>s+(isFinite(x.qty)?x.qty:0),0);
  return `<div class="issue" onclick="det('${id}${k}')"><div class="sev" style="background:${sev==='pr'?'#ef4444':sev==='py'?'#f59e0b':'#3b82f6'}"></div><div class="t"><b>${DEF[k][0]}</b><span>${DEF[k][1]}</span></div><div class="n"><b>${f(L.length)}</b>baris · ${f(q)} unit</div></div><div class="det" id="${id}${k}"><table><tr><th>File · baris</th><th>Tanggal</th><th>No. trans</th><th>Kode cust</th><th>Dealer</th><th>Sales</th><th>Kode barang</th><th>Qty</th><th>Amount</th><th>Keterangan</th></tr>${L.slice(0,200).map(([r,x])=>`<tr><td>${RAW.info.length>1?'F'+(r[K.file]+1)+' · ':''}${f(r[K.row])}</td><td>${x.d||esc(r[K.tgl])}</td><td>${esc(x.doc)}</td><td>${esc(x.cust)}</td><td>${esc(N(r[K.custName]))}</td><td>${esc(x.sn)}</td><td>${esc(x.sku)}</td><td>${isFinite(x.qty)?f(x.qty):esc(r[K.qty])}</td><td>${f(x.amt)}</td><td>${esc(why(k,r,x))}</td></tr>`).join('')}${L.length>200?`<tr><td colspan="10" style="color:#64748b">… ${f(L.length-200)} baris lainnya ada di file Download daftar masalah</td></tr>`:''}</table></div>`}).join('')}
function why(k,r,x){const K=RAW.K;switch(k){case 'A1':return N(r[K.regInd])+' → dealer di '+x.c[1];case 'A3':return 'NIK pakai '+(x.c[4]||'')+' ('+x.c[3]+')';case 'A4':return 'Rp '+f(x.amt/x.qty)+'/unit · median Rp '+f(x.med);case 'A7':return x.p[0];case 'A8':return N(r[K.brand])+' vs master '+x.p[0];case 'T1':return x.d?'bulan '+x.d.slice(0,7):'tanggal: '+r[K.tgl];case 'T3':return N(r[K.skuName]);case 'T4':return N(r[K.custName]);case 'T5':return x.sn;default:return x.p?x.p[2]:''}}
function det(id){$(id).classList.toggle('on')}
function tabGo(t){document.querySelectorAll('#tabs .tab').forEach(e=>e.classList.toggle('on',e.dataset.t===t));['tolak','analisa','bp','region','ringkas'].forEach(k=>$('tv-'+k).style.display=k===t?'block':'none')}

/* ---------- download ---------- */
const sfx=()=>`${RES.period.replace('-','')}${RES.pEnd&&RES.pEnd!==RES.period?'-'+RES.pEnd.replace('-',''):''}_sd${(RES.maxD||'').replace(/-/g,'').slice(2)}`;
function stName(){return `ST_UPLOAD_${sfx()}.xlsx`}
function txtSheet(aoa,widths){const ws=XLSX.utils.aoa_to_sheet(aoa);if(widths)ws['!cols']=widths.map(w=>({wch:w}));return ws}
function guide(lines){return XLSX.utils.aoa_to_sheet(lines.map(l=>[l]))}
const refTrx=r=>[RAW.K.div,RAW.K.reg,RAW.K.sales].map(i=>String(r[i]??'').trim()||'-').join(' | ').slice(0,100);
function dlST(part){if(!RES)return;if(part==null&&RES.chunks&&RES.chunks.length>1){toast('File kebesaran, pakai tombol File 1, 2, … di bawah');return}if((part==null||part===0)&&RES.tolN&&!CAPTURE&&!confirm(`${f(RES.tolN)} baris DITOLAK tidak ikut di file ini, jadi ST bisa kurang dari yang sebenarnya.\n\nTetap download?`))return;
 const K=RAW.K,H=['TANGGAL TRANSAKSI','BADAN USAHA','NO TRANSAKSI','NOMOR SJ','KODE GUDANG','KODE PRODUK','KODE CUSTOMER','NIK SALES','NAMA SALES','QTY','AMOUNT','ID_BARIS','REF_TRANSAKSI'];
 const pm={};RES.pairs.forEach(p=>pm[p.key]=p);let gn=0;
 const CH=part!=null?RES.chunks[part]:null,MS=CH?new Set(CH.ms):null;const aoa=[H];RES.out.forEach(([r,x])=>{if(MS&&!MS.has(x.d.slice(0,7)))return;let nik=x.nik;if(x.pk){const p=pm[x.pk];const d=p&&p.dealers.find(d=>d.k===x.c[0]);if(d&&dact(p,d)==='ganti'){nik=x.c[3];gn++}}aoa.push([x.d,String(r[K.bu]??'').trim(),x.doc,code(r[K.sj]),code(r[K.gd]),x.sku,x.cust,nik,(DSM_ORG[nik]||{}).nama||'',x.qty,x.amt,x.line,refTrx(r)])});
 const wb=XLSX.utils.book_new();XLSX.utils.book_append_sheet(wb,txtSheet(aoa,[12,10,14,14,10,14,12,15,26,6,13,16,56]),'Master_Transaksi');if(CAPTURE){CAPTURE(XLSX.write(wb,{type:'array',bookType:'xlsx'}),CH?CH.name:stName());return}XLSX.writeFile(wb,CH?CH.name:stName());toast('File ST diunduh ✓'+(gn?` · ${f(gn)} baris NIK diganti ke pemegang`:''))}
function dlMaster(){const m=RES.miss,wb=XLSX.utils.book_new();
 XLSX.utils.book_append_sheet(wb,guide(['PAKET LENGKAPI MASTER · dibuat ST Generator '+new Date().toLocaleString('id-ID'),'','Urutan upload ke DSM (wajib berurutan):','1. Template_User  → Admin › Tambah user massal. Isi NIK dan NIK_ATASAN dulu (kolom kosong). Hapus baris yang bukan orang (misal ONLINE, VACANT).','2. Template_Dealer → Admin › Dealer › Upload dealer (bisa upload file paket ini langsung). NIK SALES kosong = sales-nya belum punya NIK, isi setelah langkah 1. ALAMAT & No. HP boleh dilengkapi.','3. Master_Product → upload Master Product.','4. Export master DSM lagi, lalu taruh di ST Generator (kotak Langkah 1 atau tombol Ganti master). Screening jalan ulang otomatis.','','Sumber data: '+RAW.info.map(x=>x.name).join(', ')+' · periode '+RES.pLbl+' · data s.d. '+RES.maxD]),'PETUNJUK');
 if(m.user.length)XLSX.utils.book_append_sheet(wb,txtSheet([['NIK','NAMA','POSISI','REGION','NIK_ATASAN','WILAYAH_ADMIN'],...m.user.map(s=>['',s.n,'SALES',s.reg,'',''])],[16,30,10,24,16,16]),'Template_User');
 if(m.dealer.length)XLSX.utils.book_append_sheet(wb,txtSheet([['KODE_DEALER','KODE_DEALER_INDUK','NAMA INDUK CUSTOMER','NIK SALES','NAMA SALES','KOTA','ALAMAT','No. HP','SUB REGION','REGION'],...m.dealer.map(d=>[d.k,d.induk,d.nama,d.nik,(DSM_ORG[d.nik]||{}).nama||d.sales,d.kota,'','',d.sub,d.big])],[16,16,34,16,26,16,30,14,22,24]),'Template_Dealer');
 if(m.prod.length)XLSX.utils.book_append_sheet(wb,txtSheet([['KODE BARANG','NAMA BARANG','BRAND','KATEGORI PRODUK','TYPE','STATUS'],...m.prod.map(d=>[d.k,d.nama,d.brand,d.kat,d.type,'ACTIVE'])],[14,44,12,14,28,8]),'Master_Product');
 XLSX.writeFile(wb,`Lengkapi_Master_${sfx()}.xlsx`);toast('Paket lengkapi master diunduh ✓')}
function dlTransfer(){const T=trRows();if(!T.length)return;const H=['KODE CUSTOMER','NAMA CUSTOMER','BRAND','LOKASI DEALER','BIG REGION PIC','REGION PIC','NIK SALES SAAT INI','NAMA SALES SAAT INI','NEW_SALES_NIK','EFFECTIVE_DATE','NOTE'];
 const wb=XLSX.utils.book_new();XLSX.utils.book_append_sheet(wb,txtSheet([H,...T.map(t=>[t.k,t.n,t.brand,t.reg,t.preg.replace(' *',''),'',t.pem,t.pemn,t.nik,t.eff,'ST Generator: master telat ('+t.sn+')'])],[14,30,10,18,18,12,16,24,16,13,36]),'Transfer_Dealer');
 XLSX.writeFile(wb,`Transfer_Dealer_${sfx()}.xlsx`);toast('Transfer_Dealer diunduh ✓')}
function dlIssue(){if(!RES)return;const K=RAW.K,wb=XLSX.utils.book_new();const H=['JENIS','KATEGORI','FILE','BARIS ASLI','TANGGAL','BADAN USAHA','NO TRANS','KODE CUSTOMER','NAMA CUSTOMER','SALES PERSON','KODE BARANG','NAMA BARANG','QTY','DPP+PPN','REGION INDUK FILE','REGION DEALER MASTER','PEMEGANG DEALER','KETERANGAN'];
 const mk=(obj,DEF,cat)=>{const a=[];for(const k in obj)obj[k].forEach(([r,x])=>a.push([DEF[k][0],cat,RAW.info[r[K.file]].name,r[K.row],x.d||String(r[K.tgl]??''),String(r[K.bu]??''),x.doc,x.cust,N(r[K.custName]),x.sn,x.sku,N(r[K.skuName]),isFinite(x.qty)?x.qty:String(r[K.qty]),x.amt,N(r[K.regInd]),x.c?x.c[1]:'',x.c?(x.c[4]||x.c[3]):'',why(k,r,x)]));return a};
 const t=mk(RES.tol,TOL,'DITOLAK'),a=mk(RES.ana,ANA,'ANALISA');
 const bp=[['PENJUAL','NIK PENJUAL','REGION PENJUAL','PEMEGANG','NIK PEMEGANG','REGION PEMEGANG','TEBAKAN','KODE INDUK','DEALER','REGION DEALER','TRX','UNIT','OMSET','PEMEGANG IKUT TRANSAKSI','TGL TRANSAKSI PERTAMA','AKSI']];
 RES.pairs.forEach(p=>p.dealers.forEach(d=>bp.push([p.sn,p.nik,p.sreg,p.pemn,p.pem,p.preg,p.guess==='telat'?'master telat':'bantu jualan',d.k,d.n,d.reg,d.tx,d.q,d.a,d.act?'YA':'TIDAK',d.eff,dact(p,d).toUpperCase()])));
 const sum=[['JENIS','KATEGORI','BARIS']];for(const k in RES.tol)sum.push([TOL[k][0],'DITOLAK',RES.tol[k].length]);for(const k in RES.ana)sum.push([ANA[k][0],'ANALISA',RES.ana[k].length]);sum.push(['Beda pemegang (pasangan)','BEDA PEMEGANG',RES.pairs.length]);
 XLSX.utils.book_append_sheet(wb,XLSX.utils.aoa_to_sheet(sum),'Ringkasan');XLSX.utils.book_append_sheet(wb,XLSX.utils.aoa_to_sheet([H,...t]),'Ditolak');XLSX.utils.book_append_sheet(wb,XLSX.utils.aoa_to_sheet([H,...a]),'Analisa');XLSX.utils.book_append_sheet(wb,XLSX.utils.aoa_to_sheet(bp),'Beda Pemegang');
 XLSX.writeFile(wb,`Daftar_Masalah_${sfx()}.xlsx`);toast('Daftar masalah diunduh ✓')}


$('tabs').onclick=e=>{const tb=e.target.closest('.tab');if(tb)tabGo(tb.dataset.t)};
/* ---------- settings ---------- */
function openSet(){$('sPrice').value=SET.price;$('sQty').value=SET.qty;$('sDrop').value=SET.drop;$('sMax').value=SET.max;$('setM').classList.add('on')}
function closeSet(){$('setM').classList.remove('on')}
function saveSet(){SET={price:+$('sPrice').value||DEF_SET.price,qty:+$('sQty').value||DEF_SET.qty,drop:+$('sDrop').value||DEF_SET.drop,max:+$('sMax').value||DEF_SET.max};LS.set('set',SET);closeSet();toast('Pengaturan disimpan'+(RES?', jalankan ulang screening':''))}

/* ---------- drop zones ---------- */
function dz(lbl,inp,fn){const L=$(lbl);$(inp).onchange=e=>{fn(e.target.files);e.target.value=''};['dragenter','dragover'].forEach(t=>L.addEventListener(t,e=>{e.preventDefault();L.classList.add('hov')}));['dragleave','drop'].forEach(t=>L.addEventListener(t,e=>{e.preventDefault();L.classList.remove('hov')}));L.addEventListener('drop',e=>fn(e.dataTransfer.files))}
dz('dropM','fileM',fs=>loadMaster(fs));dz('dropR','fileR',loadRaw);
if(MASTER&&!MASTER.parts)MASTER=null;
showMaster();

/* ====== DSM: master dari database, setelan bersama, kirim ke Upload Regional ====== */
let CAPTURE=null,DSM_NIK=new Set(),DSM_ORG={};
const dd2=d=>d.slice(8)+'/'+d.slice(5,7)+'/'+d.slice(0,4);

function modal(h){let m=$('mm');if(!m){m=document.createElement('div');m.id='mm';m.className='modal';document.body.appendChild(m);m.onclick=e=>{if(e.target===m)m.classList.remove('on')}}m.innerHTML='<div class="card">'+h+'</div>';m.classList.add('on')}
const shut=()=>$('mm').classList.remove('on');
const BL=['Januari','Februari','Maret','April','Mei','Juni','Juli','Agustus','September','Oktober','November','Desember'],ml=m=>BL[+m.slice(5)-1]+' '+m.slice(0,4);
const salesRows=()=>STORE.sales.data||[];
// 8 Des 2026: pemegang = pemilik PER BRAND (Dealer_Brand_Assignment hari ini), bukan default dealer. Default hanya untuk brand tanpa PIC.
let DSM_OWN={};
/* 19 Des 2026: (1) pemegang dicari pakai brand barang dulu (mis. MOTOPAD), baru brand utama bila brand itu tidak punya pemegang sendiri; (2) pemegang pada TANGGAL transaksi (riwayat), bukan hari ini. */
function ownBrand(M,c,p){if(!c||!p)return p?p[0]:'';const o=DSM_OWN[c[0]]||{},b=N(p[0]);if(o[b])return b;const bu=N((M.brand[p[0]]&&M.brand[p[0]][0])||p[0]);return o[bu]?bu:(M.brand[p[0]]&&M.brand[p[0]][0])||p[0]}
function ownAt(v,d){if(!v)return '';if(typeof v==='string')return v;const t=d||new Date().toISOString().slice(0,10);let hit='';v.forEach(r=>{if(r[0]<=t&&(!r[1]||r[1]>=t))hit=r[2]});return hit}
function ownerRow(M,c,p,d){if(!c||!p)return c;const o=DSM_OWN[c[0]];const nk=o&&ownAt(o[ownBrand(M,c,p)],d);if(!nk||nk===c[3])return c;const x=c.slice();x[3]=nk;x[4]=(DSM_ORG[nk]&&DSM_ORG[nk].nama)||nk;return x}
function applyServer(d){DSM_OWN=d.owners||{};for(const k of Object.keys(STORE))STORE[k]=d.store[k];DSM_NIK=new Set(d.niks.map(code));DSM_ORG={};(d.people||[]).forEach(p=>DSM_ORG[code(p[0])]={nama:p[1],big:p[2],sub:p[3]});
 const m=emptyMaster(),at=d.at,put=(k,sheet,rows)=>{if(findHead(rows,MP[k][3])<0)return;const n=applyPart(m,k,rows);m.parts[k]={name:'Database DSM',sheet,at,n}};
 put('prod','Master_Product',d.sheets.Master_Product);put('cust','Master_Customer',d.sheets.Master_Customer);put('brand','Master_Brand',d.sheets.Master_Brand);
 const S=salesRows();if(S.length){const n=applyPart(m,'sales',[['SALES PERSON','NIK SALES','REGION'],...S]);m.parts.sales={name:'Sales person → NIK (server)',sheet:'SALES PERSON',at:STORE.sales.at||at,n}}else{m.sales={};m.salesReg={};m.listed={}}
 for(const s in m.sales)if(!DSM_NIK.has(m.sales[s]))delete m.sales[s];
 MASTER=m;mErr=S.length?'':'<div class="warnbox">SALES PERSON → NIK masih kosong. Ketuk <b>Sales person → NIK</b> lalu upload Excel master sales lu dulu.</div>'}
function applySettings(withPreset){const st=LS.get('set',{});SET=Object.assign({},DEF_SET,st);delete SET.off;if(st.off)for(const k in st.off)DEF_OFF[k]=st.off[k];
 if(withPreset)PRE=LS.get('preset',null)||clone(DEF_OFF);for(const k in DEF_OFF)if(!PRE[k])PRE[k]=[];
 DEC=LS.get('bpdec',{p:{},d:{}});if(!DEC.p)DEC.p={};if(!DEC.d)DEC.d={};if(!DEC.m)DEC.m={}}
async function fetchMaster(first){if(!HOST){$('mInfo').innerHTML='<div class="errbox">Halaman ini dibuka dari DSM: Admin › Data Harian › Generator Sell Thru.</div>';return false}
 await SAVING;$('mInfo').innerHTML=fileRow('database.dsm','Mengambil master dari DSM…',true);$('toRaw').disabled=true;
 try{const d=await HOST.rpc('apiGenData');applyServer(d);applySettings(first);showMaster();return true}
 catch(e){$('mInfo').innerHTML=`<div class="errbox">Gagal memuat master: ${esc(e.message)}</div><div class="rowb"><button class="btn" onclick="reloadMaster()">COBA LAGI</button></div>`;return false}}
async function reloadMaster(){const keep=RES,first=!MASTER;if(!(await fetchMaster(first)))return;if(RAW&&keep&&masterReady()){RES=keep;runScreen(true)}else RES=null;drawSteps();toast('Master terbaru dimuat dari DSM')}

/* ---- ringkasan & kirim: region/brand dihitung server dengan aturan yang sama dengan Upload Regional ---- */
function stRows(){const pm={};RES.pairs.forEach(p=>pm[p.key]=p);return RES.out.map(([r,x])=>{let nik=x.nik;if(x.pk){const p=pm[x.pk],d=p&&p.dealers.find(d=>d.k===x.c[0]);if(d&&dact(p,d)==='ganti')nik=x.c[3]}return {cust:x.cust,nik,sku:x.sku,d:x.d,q:x.qty,a:x.amt}})}
let SCOPE=null,SCOPE_SEQ=0;
async function drawUp(){const box=$('upInfo'),R=RES,seq=++SCOPE_SEQ;SCOPE=null;if(!R||!R.out.length){box.innerHTML='';return}
 box.innerHTML='<div class="upbox"><b>YANG AKAN TERUPLOAD</b><p>Menghitung region &amp; brand sesuai aturan Upload Regional…</p></div>';
 const rows=stRows(),pairs=new Map(),skus=new Set();rows.forEach(r=>{const k=r.cust+'\u0001'+r.nik;const o=pairs.get(k);if(!o)pairs.set(k,[r.cust,r.nik,r.d,r.d]);else{if(r.d<o[2])o[2]=r.d;if(r.d>o[3])o[3]=r.d}skus.add(r.sku)});
 let sv;try{sv=await HOST.rpc('apiGenScope',[...pairs.values()],[...skus])}catch(e){if(seq===SCOPE_SEQ)box.innerHTML=`<div class="errbox">Ringkasan upload gagal: ${esc(e.message)}</div><div class="rowb"><button class="btn" onclick="drawUp()">COBA LAGI</button></div>`;return}
 if(seq!==SCOPE_SEQ||R!==RES)return;
 const PR=new Map([...pairs.keys()].map((k,i)=>[k,sv.pairs[i]])),BR=new Map([...skus].map((k,i)=>[k,sv.skus[i]]));
 const parts=(R.chunks&&R.chunks.length>1?R.chunks:[{ms:R.months,cut:R.maxD,name:''}]).map(c=>{const ms=new Set(c.ms),rg=new Set(),br=new Set(),combo=new Set(),odd=new Set(),bad=new Set();let n=0,q=0,a=0,from='',to='';
  rows.forEach(r=>{if(!ms.has(r.d.slice(0,7)))return;n++;q+=r.q;a+=r.a;if(!from||r.d<from)from=r.d;if(r.d>to)to=r.d;const g=PR.get(r.cust+'\u0001'+r.nik),b=BR.get(r.sku)||'';
   g.forEach(x=>{if(x){rg.add(x);combo.add(x+'|'+b)}else odd.add(r.cust)});br.add(b);if(!sv.brands.includes(b))bad.add(b||'(tanpa brand)')});
  const regs=[...rg].sort(),brs=[...br].filter(b=>sv.brands.includes(b)).sort(),zero=[];regs.forEach(g=>brs.forEach(b=>{if(!combo.has(g+'|'+b))zero.push(g+' × '+b)}));
  return {c,months:c.ms,cut:c.cut,regs,brs,zero,odd:[...odd],bad:[...bad],n,q,a,from,to}});
 SCOPE=parts;
 box.innerHTML=parts.map((p,i)=>`<div class="upbox"><b>YANG AKAN TERUPLOAD${parts.length>1?' · FILE '+(i+1)+' DARI '+parts.length:''}</b>
 <table><tr><td>Periode</td><td>${dd2(p.from)} s.d. ${dd2(p.to)}</td></tr><tr><td>Bulan diganti</td><td>${p.months.map(ml).join(', ')}</td></tr><tr><td>Lengkap sampai</td><td>${dd2(p.cut)}</td></tr><tr><td>Brand (${p.brs.length})</td><td>${p.brs.map(esc).join(', ')||'-'}</td></tr><tr><td>Region (${p.regs.length})</td><td>${p.regs.map(esc).join(', ')||'-'}</td></tr><tr><td>Jumlah</td><td>${f(p.n)} baris · ${f(p.q)} unit · ${rp(p.a)}</td></tr><tr><td>Tidak ikut</td><td>${f(R.tolN)} baris ditolak · ${f(R.excl)} baris difilter</td></tr></table>
 ${p.bad.length?`<div class="errbox">Brand ${p.bad.map(esc).join(', ')} tidak ada di ceklis Brand Upload Regional, barisnya akan ditolak. Buang lewat Filter lalu screening ulang.</div>`:''}
 ${p.odd.length?`<div class="errbox">${f(p.odd.length)} dealer belum terpetakan ke region upload: ${p.odd.slice(0,15).map(esc).join(', ')}${p.odd.length>15?', dst.':''}</div>`:''}
 ${p.zero.length?`<div class="warnbox">Kombinasi tanpa transaksi di file: ${p.zero.map(esc).join(', ')}. Data DSM untuk kombinasi ini ikut diganti kosong, cek dulu.</div>`:''}
 <button class="btn wide" ${p.bad.length||p.odd.length?'disabled':''} onclick="sendST(${i})">KIRIM KE PRATINJAU ST</button></div>`).join('')}
function sendST(i){const p=SCOPE&&SCOPE[i];if(!p)return;
 if(RES.tolN&&!confirm(`${f(RES.tolN)} baris DITOLAK tidak ikut, jadi ST bisa kurang dari yang sebenarnya.\n\nTetap kirim?`))return;
 let file=null;CAPTURE=(buf,name)=>{file={buf,name}};try{dlST(SCOPE.length>1?i:null)}finally{CAPTURE=null}
 if(!file)return;
 try{HOST.toUpload({months:p.months,cutoff:p.cut,regions:p.regs,brands:p.brs,buf:file.buf,name:file.name})}catch(e){alert('Gagal membuka Upload Regional: '+e.message+'\nPakai Download ST, lalu upload manual.')}}

/* ---- Sales person → NIK ---- */
let SALES_UP=null;
function openSales(){const L=salesRows();modal(`<h2>Sales person → NIK</h2><p class="sub">${f(L.length)} sales · dipakai bersama semua Admin${STORE.sales.by?' · terakhir diubah '+esc(STORE.sales.by):''}</p><input class="search" placeholder="Cari nama / NIK" oninput="salesFind(this.value)"><div class="sc" id="salesTb"></div><div class="rowb"><button class="btn gh" onclick="dlSales()">DOWNLOAD</button><label class="btn">UPLOAD<input type="file" accept=".xlsx,.xlsb,.xls,.csv" hidden onchange="upSales(this.files[0]);this.value=''"></label></div><div class="rowb"><button class="btn gh" onclick="shut()">TUTUP</button></div>`);salesFind('')}
const stat=nik=>!nik||nik==='-'?'NIK kosong · ikut pemegang':DSM_NIK.has(nik)?'Terdaftar':'External · ikut pemegang';
function salesFind(q){q=N(q);const L=salesRows().filter(r=>!q||N(r[0]+' '+r[1]).includes(q));$('salesTb').innerHTML=`<table><tr><th>SALES PERSON</th><th>NIK SALES</th><th>STATUS</th></tr>${L.slice(0,200).map(r=>`<tr><td>${esc(r[0])}</td><td>${esc(r[1]||'-')}</td><td>${stat(r[1])}</td></tr>`).join('')||'<tr><td colspan="3">Belum ada data.</td></tr>'}</table>${L.length>200?`<p class="sm">Tampil 200 dari ${f(L.length)}. Pakai kolom cari.</p>`:''}`}
function dlSales(){const wb=XLSX.utils.book_new();XLSX.utils.book_append_sheet(wb,txtSheet([['SALES PERSON','NIK SALES','REGION'],...salesRows()],[34,18,24]),'SALES_PERSON');XLSX.writeFile(wb,'SALES_PERSON_NIK.xlsx')}
async function upSales(file){if(!file)return;modal('<h2>Membaca file…</h2>');
 try{const wb=XLSX.read(await file.arrayBuffer(),{type:'array'});let O=null;for(const n of wb.SheetNames){const o=sheetObjs(XLSX.utils.sheet_to_json(wb.Sheets[n],{header:1,raw:true,defval:null,blankrows:false}),['SALES PERSON','NIK SALES']);if(o){O=o;break}}
  if(!O)throw new Error('Kolom SALES PERSON dan NIK SALES tidak ketemu.');
  const old=new Map(salesRows().map(r=>[r[0],r])),inc=new Map();O.forEach(o=>{const s=N(o['SALES PERSON']);if(!s||s==='-')return;let nik=code(o['NIK SALES']);if(N(nik)===s)nik='';const prev=old.get(s);inc.set(s,[s,nik,'REGION' in o?N(o['REGION']):(prev?prev[2]:'')])});
  const add=[],chg=[];let same=0;inc.forEach((r,s)=>{const p=old.get(s);if(!p)add.push(r);else if(p[1]!==r[1]||p[2]!==r[2])chg.push([r,p]);else same++});
  const ext=[...add,...chg.map(c=>c[0])].filter(r=>!DSM_NIK.has(r[1]));SALES_UP=[...add,...chg.map(c=>c[0])];
  const tb=(t,h,a,fn)=>a.length?`<p class="lb">${t} (${f(a.length)})</p><div class="sc"><table><tr>${h.map(x=>`<th>${x}</th>`).join('')}</tr>${a.slice(0,200).map(x=>`<tr>${fn(x).map(v=>`<td>${esc(v||'-')}</td>`).join('')}</tr>`).join('')}</table></div>`:'';
  modal(`<h2>Pratinjau upload</h2><p class="sub">Baru: ${f(add.length)} · Berubah: ${f(chg.length)} · Tetap: ${f(same)}. Baris yang tidak ada di file tidak dihapus.</p>${tb('BARU',['SALES PERSON','NIK SALES','REGION'],add,r=>r)}${tb('BERUBAH',['SALES PERSON','NIK LAMA','NIK BARU','REGION'],chg,c=>[c[0][0],c[1][1],c[0][1],c[0][2]])}${tb('AKAN IKUT PEMEGANG (cek salah ketik NIK)',['SALES PERSON','NIK SALES'],ext,r=>[r[0],r[1]])}<div class="rowb"><button class="btn gh" onclick="openSales()">BATAL</button><button class="btn" ${SALES_UP.length?'':'disabled'} onclick="saveSales(this)">SIMPAN</button></div>`)}
 catch(e){modal(`<h2>Upload gagal</h2><div class="errbox">${esc(e.message)}</div><div class="rowb"><button class="btn gh" onclick="openSales()">KEMBALI</button></div>`)}}
async function saveSales(btn){btn.disabled=true;btn.textContent='MENYIMPAN…';await SAVING;
 try{STORE.sales=await HOST.rpc('apiGenSave','sales',SALES_UP,STORE.sales.ver)}catch(e){btn.disabled=false;btn.textContent='SIMPAN';alert('Gagal simpan: '+e.message);return}
 shut();toast('Sales person tersimpan ✓');reloadMaster()}

/* ---- Setelan ---- */
const FDEF=['div','brand','regInd','bu','kat'];
openSet=function(){const lb={div:'Divisi',brand:'Brand',regInd:'Region induk',bu:'Badan usaha',kat:'Kategori produk'};
 modal(`<h2>Setelan generator</h2><p class="sub">Tersimpan di server, sama untuk semua Admin.</p><p class="lb">FILTER DEFAULT DIKECUALIKAN (pisahkan koma)</p>${FDEF.map(k=>`<p class="sm">${lb[k]}</p><textarea class="search" id="df_${k}" rows="${k==='brand'?3:1}">${esc((DEF_OFF[k]||[]).join(', '))}</textarea>`).join('')}<p class="sm">MIGRASI STOCK selalu dibuang (terkunci).</p><p class="lb">DAFTAR REGION RESMI</p><textarea class="search" id="sRg" rows="5">${esc(SET.regions)}</textarea><p class="lb">BATAS ANALISA</p>${[['price','Harga per unit di bawah (% median type)'],['qty','QTY per baris mulai (unit)'],['drop','Turun dibanding screening sebelumnya (%)'],['max','Batas baris per upload DSM']].map(([k,l])=>`<p class="sm">${l}</p><input class="search" type="number" id="n_${k}" value="${SET[k]}">`).join('')}<div class="rowb"><button class="btn gh" onclick="openSales()">SALES PERSON → NIK</button><label class="btn gh">IMPORT SETELAN LAMA<input type="file" accept=".json" hidden onchange="importOld(this.files[0]);this.value=''"></label></div><div class="rowb"><button class="btn gh" onclick="shut()">BATAL</button><button class="btn" onclick="saveAll()">SIMPAN SETELAN</button></div>`)}
function saveAll(){FDEF.forEach(k=>DEF_OFF[k]=$('df_'+k).value.split(',').map(N).filter(Boolean));SET={price:+$('n_price').value||DEF_SET.price,qty:+$('n_qty').value||DEF_SET.qty,drop:+$('n_drop').value||DEF_SET.drop,max:+$('n_max').value||DEF_SET.max,regions:$('sRg').value.trim()||DEF_SET.regions};
 LS.set('set',Object.assign({},SET,{off:DEF_OFF}));shut();if(RES)runScreen(true);SAVING.then(ok=>{if(ok)toast('Setelan tersimpan ✓')})}
async function importOld(file){if(!file)return;try{const j=JSON.parse(await file.text());if(!j||j.app!=='dsm-st-generator')throw new Error('Bukan file ekspor setelan generator lama.');
  if(!confirm('Timpa setelan, preset filter, dan keputusan beda pemegang di server dengan isi file ini?'))return;
  if(j.set)LS.set('set',Object.assign({},DEF_SET,j.set,{off:DEF_OFF}));if(j.preset)LS.set('preset',j.preset);if(j.bpdec)LS.set('bpdec',j.bpdec);
  SAVING.then(ok=>{if(!ok)return;applySettings(true);shut();if(RES)runScreen(true);else if(RAW)drawF();toast('Setelan lama masuk ✓')})}catch(e){alert('Import gagal: '+e.message)}}

/* ====== v4: alur satu layar satu tugas ====== */
let VIEW='home';
const FOPEN=new Set();
const _drawF=drawF;
drawF=function(){_drawF();document.querySelectorAll('#filters .fsec').forEach((el,i)=>{el.classList.toggle('open',FOPEN.has(i));el.querySelector('.fsh').onclick=e=>{if(e.target.closest('a'))return;FOPEN.has(i)?FOPEN.delete(i):FOPEN.add(i);el.classList.toggle('open')}});
 document.querySelectorAll('#pita .gl').forEach(g=>g.textContent=g.textContent.replace(/^[^A-Za-z]+/,''))};
const BPO={sim:false,fil:false};
const _drawBP=drawBP;
drawBP=function(){_drawBP();const r=$('tv-bp');
 const wrap=(nodes,title,key)=>{if(!nodes.length)return;const d=document.createElement('details');d.className='dx';d.open=BPO[key];d.innerHTML='<summary>'+title+'</summary>';d.ontoggle=()=>BPO[key]=d.open;nodes[0].before(d);nodes.forEach(n=>d.appendChild(n))};
 const q=s=>r.querySelector(':scope>'+s);const sim=[q('.bph'),q('.imp')].filter(Boolean);if(sim.length){const n=sim[sim.length-1].nextElementSibling;if(n&&n.classList.contains('note'))sim.push(n)}wrap(sim,'Simulasi dampak','sim');
 const tool=q('.bp-tool');if(tool){const f=[...tool.querySelectorAll(':scope>label')];const flt=q('.flt');if(flt)f.push(flt);wrap(f,'Filter, kelompok & urutan','fil')}
 r.querySelectorAll('.pd>table').forEach(t=>{const h=[...t.querySelectorAll(':scope>tbody>tr:first-child>th')].map(x=>x.textContent);t.querySelectorAll(':scope>tbody>tr:not(.trx-d)').forEach(tr=>[...tr.children].forEach((td,i)=>td.dataset.l=h[i]||''))})};
function steps(){const R=RES,m=R.miss,nm=m.user.length+m.dealer.length+m.prod.length,nb=R.rg.bad.length,nl=R.la.length,np=R.pairs.length,nd=R.pairs.filter(p=>DEC.p[p.key]||p.dealers.some(d=>DEC.d[p.key+'|'+d.k])).length,nt=trRows().length;
 const S=[
 {t:'Lengkapi master',s:nm?`${m.dealer.length} dealer · ${m.prod.length} produk · ${m.user.length} sales belum ada`:'Lengkap',h:'Download paketnya, lengkapi, lalu upload ke DSM.',auto:!nm,man:'m1'},
 {t:'Rapikan region dealer',s:nb?`${nb} dealer region tidak standar`:'Semua standar',h:'Download file Edit Field Customer, lalu upload di DSM.',auto:!nb,man:'m2'},
 {t:'Muat ulang master',s:(nm||nb)?'Setelah langkah 1 dan 2':'Tidak perlu',h:'Ambil master terbaru, screening jalan ulang. Pilihan lu tetap.',auto:!nm&&!nb,man:'m3'},
 {t:'Putuskan beda pemegang',s:np?`${nd} dari ${np} pasangan dipilih · sisanya BIARKAN`:'Tidak ada',h:'Pilih BIARKAN, GANTI KE PEMEGANG, atau TRANSFER. Bisa per pasangan atau per dealer.',auto:!np||nd===np,man:'m4'},
 {t:'Cek sales luar area',s:nl?`${nl} temuan`:'Tidak ada',h:'Cek saja. Keputusan tetap di Beda Pemegang.',auto:!nl,man:'m5'},
 {t:'Transfer dealer',s:nt?`${nt} baris siap di-download`:'Tidak ada yang di-TRANSFER',h:'Download lalu upload di DSM › Transfer Dealer.',auto:!nt,man:'m6'},
 {t:'Kirim ST',s:'Cek ringkasan, lalu kirim',h:'Baca kotak YANG AKAN TERUPLOAD sebelum kirim.',auto:false,man:'m7'}];
 S.forEach(x=>x.done=x.auto||!!FLOW[x.man]);return S}
drawFlow=function(){drawSplit();FLOW=LS.get(flowKey(),{});const S=steps(),cur=S.findIndex(x=>!x.done);
 const sec=document.querySelector('.sec[data-s="3"]'),show=(el,on)=>{if(el)el.style.display=on?'':'none'};
 const home=VIEW==='home';['#topbar','#delta','.kpis','#banners'].forEach(q=>show(sec.querySelector(q),home));
 const panel={0:'0',2:'2',5:'5',6:'6'}[VIEW];const tab={1:'region',3:'bp',4:'region',tolak:'tolak',analisa:'analisa',ringkas:'ringkas'}[VIEW];
 document.querySelectorAll('.stp').forEach(el=>show(el,el.dataset.p.includes(',')?!!tab:el.dataset.p===panel));
 $('anaCard').classList.add('single');if(tab)tabGo(tab);$('tv-region').classList.toggle('only1',VIEW===1);$('tv-region').classList.toggle('only2',VIEW===4);
 const row=i=>`<div class="tk ${S[i].done?'ok':i===cur?'now':''}" onclick="open_(${i})"><i>${S[i].done?'✓':i+1}</i><div><b>${S[i].t}</b><small>${S[i].s}</small></div><em>›</em></div>`;
 const lamp=(k,t,sub)=>`<div class="tk" onclick="open_('${k}')"><div><b>${t}</b><small>${sub}</small></div><em>›</em></div>`;
 if(home){$('flow').innerHTML=`<div class="sect">1 · Lengkapi data</div><div class="list">${[0,1,2].map(row).join('')}</div><div class="sect">2 · Cek penjualan</div><div class="list">${[3,4,5].map(row).join('')}</div><div class="sect">3 · Kirim</div><div class="list">${row(6)}</div><div class="sect">Laporan screening</div><div class="list">${lamp('tolak','Ditolak',f(RES.tolN)+' baris tidak ikut')}${lamp('analisa','Perlu dilihat',f(RES.anaN)+' baris lolos tapi janggal')}${lamp('ringkas','Ringkasan region × brand','Dibanding screening sebelumnya')}<div class="tk" onclick="dlIssue()"><div><b>Download daftar masalah</b><small>Excel</small></div><em>⬇</em></div></div>`;
  $('stNav').innerHTML=cur<0?'':`<button class="btn" onclick="open_(${cur})">KERJAKAN: ${S[cur].t.toUpperCase()}</button>`}
 else{const n=typeof VIEW==='number';const x=n?S[VIEW]:null;
  $('flow').innerHTML=`<div class="dh"><button class="btn gh" onclick="open_('home')">‹ KEMBALI</button><h3>${n?'Langkah '+(VIEW+1)+' dari 7 · '+x.t:{tolak:'Ditolak',analisa:'Perlu dilihat',ringkas:'Ringkasan region × brand'}[VIEW]}</h3>${n?`<p>${x.h}</p>`:''}</div>`;
  $('stNav').innerHTML=!n?'':(!x.auto&&FLOW[x.man]?`<button class="btn gh" onclick="undo_(${VIEW})">↺ BATAL SELESAI</button>`:'')+(VIEW===6?'':`<button class="btn" onclick="done_(${VIEW})">${x.auto||FLOW[x.man]?'LANJUT':'SELESAI, LANJUT'}</button>`)}
};
function undo_(i){delete FLOW[steps()[i].man];LS.set(flowKey(),FLOW);drawFlow()}
function open_(v){VIEW=v;drawFlow();window.scrollTo(0,0)}
function done_(i){const S=steps();if(!S[i].auto){FLOW[S[i].man]=true;LS.set(flowKey(),FLOW)}let j=i+1;const T=steps();while(j<6&&T[j].auto)j++;open_(j)}
flGo=function(i,t){open_(t&&['tolak','analisa','ringkas'].includes(t)?t:i)};
const _run=runScreen;
runScreen=function(stay){if(!stay)VIEW='home';_run(stay)};

/* v5 */
const AC=i=>i<3?'#F0A400':i<6?'#1E5FB8':'#12866A';
const _flow5=drawFlow;
drawFlow=function(){_flow5();
 document.querySelectorAll('#flow .sect').forEach((el,i)=>el.style.setProperty('--ac',['#F0A400','#1E5FB8','#12866A','#64748b'][i]));
 const h=document.querySelector('#flow .dh');if(!h)return;const h3=h.querySelector('h3');
 if(typeof VIEW==='number'){h.style.setProperty('--ac',AC(VIEW));const t=h3.textContent.split(' · ').slice(1).join(' · ');h3.textContent=t;h3.insertAdjacentHTML('beforebegin',`<div class="st">Langkah ${VIEW+1} dari 7</div>`);h.insertAdjacentHTML('beforeend','<div class="bar">'+[0,1,2,3,4,5,6].map(i=>`<u class="${i<=VIEW?'on':''}"></u>`).join('')+'</div>')}
 else{h.style.setProperty('--ac','#64748b');h3.insertAdjacentHTML('beforebegin','<div class="st">Laporan screening</div>')}};
const _open=open_;open_=function(v){_open(v);if(v===6)drawUp()};
reloadMaster().then(()=>go(masterReady()?1:0));
