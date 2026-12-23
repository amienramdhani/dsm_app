/* SUMMARY KPI PER BRAND PER REGION (mockup dsm-summary-kpi-brand-region-v2, 23 Des 2026). Tampil untuk jabatan di atas RGM, Admin, dan Super Admin. */
(function(){
const ST={sel:'',ind:'SELL THRU',open:new Set()};
const IC={'SELL THRU':['#1E5FB8','#E3EEFB','#F5F9FE'],MOD:['#0E7C6B','#E2F4F1','#F4FAF8'],NOO:['#6D3FD8','#EEE8FD','#F8F5FE'],'DEALER RECOVERY':['#6D3FD8','#EEE8FD','#F8F5FE'],'DEALER REACTIVATION':['#C25A12','#FDEBDD','#FFF8F2'],'DEALER ACTIVATION':['#9A6400','#FFF0C7','#FFFBEF'],OMZET:['#9A6400','#FFF0C7','#FFFBEF']},DF=['#455A64','#E9EEF1','#F8FAFB'];
const icol=n=>IC[n]||IC[Object.keys(IC).find(k=>n.startsWith(k))]||DF,bcol=b=>{const u=String(b).toUpperCase(),k=Object.keys(V7KC).find(x=>u.includes(x)),c=k?V7KC[k]:DF;return [c[0],c[1],`color-mix(in srgb,${c[1]} 35%,#fff)`];};
const sty=c=>`style="--d:${c[0]};--l:${c[1]};--t:${c[2]}"`,cap=(x,n)=>String(x).replace(/,0$/,'')+(n||''),nf=x=>num(x),chip=x=>v7kChip(x==null?null:Number(x)),dash='<span class="ksNo">—</span>';
/* TOTAL: target dan aktual semua region yang punya target; skor dihitung ulang dari TOTAL, bobot = yang paling banyak dipakai region. */
function total(R){const t={name:'TOTAL',c:{},s:[{},{}],f:[null,null]};
 R.rows.forEach(r=>Object.entries(r.c).forEach(([b,v])=>Object.entries(v).forEach(([n,c])=>{const o=((t.c[b]=t.c[b]||{})[n]=t.c[b][n]||{t:0,a:0,cfg:[[],[]]});if(c.t>0){o.t+=c.t;o.a=o.a==null||c.a==null?null:o.a+Number(c.a);}[0,1].forEach(l=>{if(c.w[l]!=null)o.cfg[l].push([c.w[l],c.m[l],c.cap[l]].join('|'));});})));
 const mode=a=>{const m={};a.forEach(x=>m[x]=(m[x]||0)+1);return Object.keys(m).sort((x,y)=>m[y]-m[x])[0];};
 Object.entries(t.c).forEach(([b,v])=>{[0,1].forEach(l=>{let p=0,w=0;Object.values(v).forEach(o=>{const k=mode(o.cfg[l]);if(!k)return;const [W,M,C]=k.split('|').map(Number);(o.w=o.w||[null,null])[l]=W;(o.m=o.m||[0,0])[l]=M;if(!(o.t>0)||o.a==null||!(W>0))return;const h=o.a/o.t*100;p+=(M>0&&h<M?0:Math.min(h,C))*W;w+=W;});if(w)t.s[l][b]=p/w;});});
 [0,1].forEach(l=>{const a=Object.values(t.s[l]);t.f[l]=a.length?a.reduce((x,y)=>x+y,0)/a.length:null;});return t;}
const lv=()=>ST.ind==='SKOR KPI ASM'?1:0,isS=()=>/^SKOR KPI /.test(ST.ind);
const tri=(c,k)=>c&&c.t>0?`<td class="n g f t" ${sty(k)}>${nf(c.t)}</td><td class="n g" ${sty(k)}>${c.a==null?'—':nf(c.a)}</td><td class="n g" ${sty(k)}>${c.a==null?dash:chip(c.a/c.t*100)}</td>`:`<td class="n g f" ${sty(k)}>${dash}</td><td class="n g" ${sty(k)}>${dash}</td><td class="n g" ${sty(k)}>${dash}</td>`;
const sk=x=>`<td class="k">${x==null?dash:chip(x)}</td>`;
function table(R,T){const sel=ST.sel,I=sel?R.inds.filter(n=>T.c[sel]&&T.c[sel][n]):[];
 const cells=r=>sel?I.map(n=>tri((r.c[sel]||{})[n],icol(n))).join('')+sk(r.s[0][sel])+sk(r.s[1][sel]):isS()?R.brands.map(b=>`<td class="g f c" ${sty(bcol(b))}>${r.s[lv()][b]==null?dash:chip(r.s[lv()][b])}</td>`).join('')+sk(r.f[lv()]):R.brands.map(b=>tri((r.c[b]||{})[ST.ind],bcol(b))).join('');
 const sub=k=>['TARGET','AKTUAL','% CAPAI'].map((x,i)=>`<th class="s${i?'':' f'}" ${sty(k)}>${x}</th>`).join('');
 const pill=o=>{const w=o.w||[],m=Math.max(...(o.m||[0]));return [w[0]!=null?'SALES '+cap(decimal(w[0]),'%'):'',w[1]!=null?'ASM '+cap(decimal(w[1]),'%'):'',m>0?'MIN '+cap(decimal(m),'%'):''].filter(Boolean).join(' · ');};
 const head=sel?`<tr><th class="id" rowspan="2">REGION</th>${I.map(n=>`<th class="h f" colspan="3" ${sty(icol(n))}>${esc(n)}<span class="w">${pill(T.c[sel][n])}</span></th>`).join('')}<th class="k" rowspan="2">SKOR SALES</th><th class="k" rowspan="2">SKOR ASM</th></tr><tr>${I.map(n=>sub(icol(n))).join('')}</tr>`
  :isS()?`<tr><th class="id">REGION</th>${R.brands.map(b=>`<th class="h f" data-ksb="${esc(b)}" ${sty(bcol(b))}>${esc(b)}</th>`).join('')}<th class="k">SKOR AKHIR ${lv()?'ASM':'SALES'}</th></tr>`
  :`<tr><th class="id" rowspan="2">REGION</th>${R.brands.map(b=>`<th class="h f" colspan="3" data-ksb="${esc(b)}" ${sty(bcol(b))}>${esc(b)}</th>`).join('')}</tr><tr>${R.brands.map(b=>sub(bcol(b))).join('')}</tr>`;
 const body=R.rows.map(r=>{const o=ST.open.has(r.name);return `<tr class="r" data-ksr="${esc(r.name)}" tabindex="0" aria-expanded="${o}"><td class="id"><span class="cv">${o?'▾':'▸'}</span>${esc(r.name)}</td>${cells(r)}</tr>${o?r.subs.map(s=>`<tr class="b"><td class="id">${esc(s.name)}</td>${cells(s)}</tr>`).join(''):''}`;}).join('');
 return `<table class="ksT${sel?' sl':''}"><thead>${head}</thead><tbody>${body}<tr class="tot"><td class="id">TOTAL</td>${cells(T)}</tr></tbody></table>`;}
function mount(box,R){
 if(!R.rows.length){box.innerHTML='<div class="empty">Belum ada KPI di periode ini.</div>';return;}
 const T=total(R),TB=[...R.inds,'SKOR KPI SALES',...(Object.keys(T.s[1]).length?['SKOR KPI ASM']:[])];
 if(!R.brands.includes(ST.sel))ST.sel='';if(!TB.includes(ST.ind))ST.ind=TB[0];
 box.innerHTML=`<div class="ksm" data-nolabel><div class="ksBar"><select class="fi" id="ksB"><option value="">Semua Brand</option>${R.brands.map(b=>`<option value="${esc(b)}">${esc(b)}</option>`).join('')}</select><button type="button" class="ksBt" id="ksK">KEMBALI KE SEMUA BRAND</button><div class="ksSeg" id="ksI">${TB.map(n=>`<button type="button" data-ksi="${esc(n)}">${esc(n)}</button>`).join('')}</div><button type="button" class="ksBt" id="ksO"></button></div><div class="ksW"></div></div>`;
 const W=box.querySelector('.ksW'),B=$('ksB');
 const draw=keep=>{const l=W.scrollLeft,t=W.scrollTop;W.innerHTML=table(R,T);W.scrollLeft=keep?l:0;W.scrollTop=keep?t:0;$('ksK').hidden=!ST.sel;$('ksI').hidden=!!ST.sel;$('ksO').textContent=R.rows.every(r=>ST.open.has(r.name))?'TUTUP SUB REGION':'BUKA SUB REGION';
  $('ksI').querySelectorAll('button').forEach(b=>{const o=b.dataset.ksi===ST.ind;b.classList.toggle('on',o);b.setAttribute('aria-pressed',o);if(o){const s=$('ksI');s.scrollLeft=b.offsetLeft-s.offsetLeft-60;}});};
 const pick=b=>{ST.sel=b;if(B.value!==b){B.value=b;B.dispatchEvent(new Event('change',{bubbles:true}));}draw();};
 const flip=n=>{ST.open.has(n)?ST.open.delete(n):ST.open.add(n);draw(true);};
 B.value=ST.sel;window.dsmSearchable&&window.dsmSearchable(B,'Semua Brand');B.addEventListener('change',()=>{ST.sel=B.value;draw();});
 $('ksK').onclick=()=>pick('');$('ksI').onclick=e=>{const b=e.target.closest('[data-ksi]');if(b){ST.ind=b.dataset.ksi;draw();}};
 $('ksO').onclick=()=>{const all=R.rows.every(r=>ST.open.has(r.name));R.rows.forEach(r=>all?ST.open.delete(r.name):ST.open.add(r.name));draw(true);};
 W.onclick=e=>{const b=e.target.closest('[data-ksb]');if(b)return pick(b.dataset.ksb);const r=e.target.closest('[data-ksr]');if(r)flip(r.dataset.ksr);};
 W.onkeydown=e=>{const r=e.target.closest('[data-ksr]');if(r&&(e.key==='Enter'||e.key===' ')){e.preventDefault();const n=r.dataset.ksr;flip(n);[...W.querySelectorAll('[data-ksr]')].find(x=>x.dataset.ksr===n)?.focus();}};
 draw();}
window.kpiSummaryPanel=function(before){
 const token=TOKEN,period=REPORT.period,selection=$('scopeSelect').value;
 before.insertAdjacentHTML('beforebegin',`<details class="panel foldPanel" id="ksmPanel"${isMobile()?'':' open'} data-nolabel><summary data-nolabel>Summary KPI per Brand per Region<small id="ksmSub">Semua indikator Sales dan ASM</small></summary><div class="pb" id="ksmBody"></div></details>`);
 const p=$('ksmPanel'),box=$('ksmBody');let st=0;
 const load=async()=>{if(!p.open||st)return;st=1;box.innerHTML='<span class="v6load">Memuat summary KPI…</span>';
  try{const R=await rpc('apiKpiBrandRegion',token,period,selection);if(token!==TOKEN||!box.isConnected)return;$('ksmSub').textContent=bulan(period)+(R.partial?' · Data sementara':'')+(R.cutoff?' s.d. '+tgl(R.cutoff):'');mount(box,R);}
  catch(e){st=0;if(box.isConnected)box.innerHTML='<p class="hint">Gagal memuat: '+esc(e.message||e)+'. Tutup lalu buka panel untuk mencoba lagi.</p>';}};
 p.addEventListener('toggle',load);load();};
})();
