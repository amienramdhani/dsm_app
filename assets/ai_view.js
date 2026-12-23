/* DSM - Tampilan jawaban AI (2026-12-23). Mockup: doc/mockup/2026-12-23/dsm-ai-jawaban-v2.html
   Kalimat inti, 3 kartu, tabel, KONDISI / PENGARUH TERBESAR / LANGKAH. Isi dari lib/api_ai_view.php.
   Memakai AI_HISTORY, AI_OPTIONS, aiCtx, aiTime, aiHStore, aiHRender dari dsm.js. Gaya: assets/ai_view.css. */
'use strict';
let AI_LAIN=false; /* daftar PERTANYAAN LAIN terbuka */
const aiPct=t=>{const m=String(t??'').trim().match(/^-?[\d.]+(?:,\d+)?(?=\s*%$)/);return m?parseFloat(m[0].replace(/\./g,'').replace(',','.')):null;};
const aiPcl=n=>n==null?'':n<30?'r':n<60?'y':'g';
const aiIsNum=t=>/^[+\-−▲▼]?\s*(Rp\s*)?[\d.]+(,\d+)?\s*(%|jt|M|rb|hari|hr|unit)?$|^>365( hari)?$|^—$|^-$/i.test(String(t??'').trim());
/* satu sel: persen berwarna, growth hijau/merah, tanggal mentah dirapikan */
function aiCell(v,k){const t=String(v??'');if(/^\d{4}-\d{2}-\d{2}$/.test(t))return esc(tgl(t));
 if(k==='p')return `<span class="${aiPcl(aiPct(t))}">${esc(t)}</span>`;
 if(k==='g'){const n=aiPct(t);return n==null?esc(t):`<span class="${n<0?'r':'g'}">${n<0?'▼':'▲'} ${esc(t.replace('-',''))}</span>`;}
 return esc(t);}
/* blok lama (table) -> bentuk baru, supaya semua jawaban satu gaya */
function aiOldTable(b){const hx=new Set(b.html||[]),strip=(c,i)=>hx.has(i)?String(c??'').replace(/<[^>]+>/g,''):c;const rows=b.rows.map(r=>r.map(strip)),kode=b.cols.findIndex(c=>/^kode$/i.test(c));
 const cols=b.cols.map((h,i)=>{const vs=rows.map(r=>r[i]).filter(x=>String(x??'')!=='');const num=i>0&&i!==kode&&vs.length>0&&vs.every(aiIsNum);return {h:String(h).toUpperCase(),k:num?(/CAPAI|PROYEKSI|SKOR|% /i.test(h)&&vs.some(x=>aiPct(x)!=null)?'p':/GROWTH/i.test(h)?'g':'n'):''};});
 /* HP: maksimal 5 kolom (tabel dealer: kode, nama + sales, 3 angka); sisanya di tombol LIHAT KOLOM LAIN */
 let n=0,x=0;cols.forEach((c,i)=>{if(kode>=0&&c.h==='REGION')c.v='d';else if(kode>=0&&c.h==='SALES')c.v='s';else if(++n>5){c.v='x';x++;}});
 return {t:'tb',more:x?'KOLOM LAIN':'',title:b.title,cols,rows:rows.map(r=>({c:r,d:kode>=0&&/dealer|nama/i.test(b.cols[kode+1]||'')?String(r[kode]):''})),fold:b.fold};}
function aiTable(b){const C=b.cols,sub=C.findIndex(c=>c.v==='s'),nm=C.findIndex(c=>/^(NAMA|DEALER$)/.test(c.h)),ky=Math.max(0,nm),ck=b.rows.some(r=>r.d);
 const cl=c=>[c.k?'n':'',c.h==='KODE'?'kd':'',c.v==='d'||c.v==='x'||c.v==='s'?'aqD':''].filter(Boolean).join(' '),th=c=>`<th class="${cl(c)}">${esc(c.h)}</th>`;
 const body=b.rows.map(r=>`<tr class="${r.hl?'hl':''}${r.d?' dk':''}"${r.d?` data-aidl="${esc(r.d)}" tabindex="0"`:''}>${r.c.map((v,i)=>`<td class="${cl(C[i])}">${r.d&&i===nm?`<span class="nd">${aiCell(v,C[i].k)}</span>`:aiCell(v,C[i].k)}${i===nm&&sub>=0&&r.c[sub]?`<small class="aqM">${esc(r.c[sub])}</small>`:''}</td>`).join('')}</tr>`).join('');
 const tot=b.tot?`<tr class="tot">${b.tot.map((v,i)=>`<td class="${cl(C[i])}">${esc(v??'')}</td>`).join('')}</tr>`:'';
 let more='';if(b.more){const X=C.map((c,i)=>c.v==='x'?i:-1).filter(i=>i>=0);if(X.length){const row=(c,cls)=>`<tr class="${cls}"><td>${esc(c[ky])}</td>${X.map(i=>`<td class="n">${esc(c[i]??'')}</td>`).join('')}</tr>`;more=`<div class="aqM"><div class="aqX" hidden><table class="aqT"><thead><tr><th>${esc(C[ky].h)}</th>${X.map(i=>`<th class="n">${esc(C[i].h)}</th>`).join('')}</tr></thead><tbody>${b.rows.map(r=>row(r.c,'')).join('')}${b.tot?row(b.tot.map((v,i)=>i===ky?b.tot[0]:v),'tot'):''}</tbody></table></div><button type="button" class="aqMore" data-aimore="${esc(b.more)}">▾ LIHAT ${esc(b.more)}</button></div>`;}}
 const t=`<div class="aqSc"><table class="aqT"><thead><tr>${C.map(th).join('')}</tr></thead><tbody>${body||`<tr><td colspan="${C.length}">Tidak ada data.</td></tr>`}${tot}</tbody></table></div>`;
 if(b.fold)return `<details class="aqTw aqFold"><summary>${esc(b.title||'')} · LIHAT RINCIAN (${b.rows.length} BARIS)</summary>${t}</details>`;
 return `<div class="aqTw">${b.title?`<div class="aqTt">${esc(isoTgl(b.title))}${ck?' · KLIK BARIS UNTUK DETAIL':''}</div>`:''}${t}${more}</div>`;}
function aiBlock(b){if(!b)return '';
 if(b.t==='k3'||b.t==='kpi')return `<div class="aqK">${b.items.map(k=>`<div class="aqKc"><small>${esc(k.l)}</small><b>${esc(k.v)}</b><em>${k.s?esc(k.s):'&nbsp;'}</em></div>`).join('')}</div>`;
 if(b.t==='tb')return aiTable(b);if(b.t==='table')return aiTable(aiOldTable(b));
 if(b.t==='bars'||b.t==='cols')return `<div class="aqTw"><div class="aqTt">${esc(b.title||'')}</div><div class="aqBr">${b.rows.map(x=>`<div><span>${esc(x.l)}</span><i><s style="width:${Math.max(2,Math.min(100,+x.v||0))}%"></s></i><b>${esc(x.txt??'')}</b></div>`).join('')}</div></div>`;
 if(b.t==='note')return `<div class="aqNote">${esc(b.text)}</div>`;
 if(b.t==='chips')return `<div class="aqNx">${b.items.map(aiQBtn).join('')}</div>`;
 return '';}
const aiQBtn=q=>`<button type="button" class="aqQ" data-v6ask="${esc(q)}">${esc(q)}</button>`;
const aiConcHtml=c=>`<div class="aqC">${c.map(r=>`<div><b>${esc(r[0])}</b><span>${esc(isoTgl(r[1]))}</span></div>`).join('')}</div>`;
function aiFollowList(k){const m=AI_HISTORY[k];if(!m||m.thinking||m.wait||m.meta==='ERROR')return '';const asked=new Set(AI_HISTORY.filter(x=>x.role==='user').map(x=>x.text));const L=(m.follow&&m.follow.length?m.follow:V6AI_FOLLOW[m.intent]||(AI_OPTIONS&&AI_OPTIONS.main)||[]).filter(q=>!asked.has(q)).slice(0,2);return L.length?`<div class="aqNx">${L.map(aiQBtn).join('')}</div>`:'';}
function aiAnswerHtml(m,k,adm){
 if(m.thinking)return '<div class="aqW"><span class="aqSp"></span>Mengambil data…</div>';
 const bl=(m.blocks||[]).map(aiBlock).join(''),ok=m.meta!=='ERROR';
 const wait=m.wait?'<div class="aqC aqCw"><div class="aqW"><span class="aqSp"></span>AI menyusun kesimpulan…</div><i></i><i style="width:82%"></i><i style="width:64%"></i></div>':'';
 const inf=[m.cutoff?'Data s.d. '+tgl(m.cutoff):'',m.src==='ai'?'kesimpulan oleh AI':m.src==='dsm'?'langsung dari DSM':''].filter(Boolean).join(' · ');
 const act=ok&&!m.wait?`<div class="aqF"><button type="button" class="aqB" data-aicopy="${k}">SALIN</button><button type="button" class="aqB" data-airetry="${k}">ULANGI</button>${m.src?`<button type="button" class="aqB" data-aibad="${k}"${m.bad?' disabled':''}>JAWABAN SALAH</button>`:''}</div>`:'';
 const bad=m.badOpen?`<div class="aqS"><b>Apa yang salah?</b><div class="aqF">${['ANGKANYA SALAH','TIDAK SESUAI PERTANYAAN','KURANG LENGKAP'].map(r=>`<button type="button" class="aqB${m.badR===r?' on':''}" data-aibadr="${k}" data-r="${r}">${r}</button>`).join('')}</div><textarea maxlength="300" data-aibadn="${k}" placeholder="Catatan (boleh kosong)">${esc(m.badN||'')}</textarea><div class="aqF"><button type="button" class="aqB" data-aibad="${k}">BATAL</button><button type="button" class="aqB pr" data-aibads="${k}"${m.badR&&!m.badW?'':' disabled'}>${m.badW?'MENGIRIM…':'KIRIM'}</button></div>${m.badE?`<p class="aqE">${esc(m.badE)}</p>`:''}</div>`:m.bad?'<div class="aqOk">Terkirim ke menu Ajari AI. Terima kasih.</div>':'';
 return `<div class="aqH">${esc(isoTgl(m.text))}</div>${bl}${wait||(m.conc?aiConcHtml(m.conc):'')}${inf&&!m.wait&&ok?`<div class="aqI">${esc(inf)}</div>`:''}${m.meta&&adm&&!m.wait?`<div class="aqI">${esc(m.meta)}</div>`:''}${act}${bad}`;}
function aiQuotaText(){const h=$('aiJatah'),q=AI_OPTIONS&&AI_OPTIONS.quota;if(h&&q)h.textContent=AI_OPTIONS.geminiOn?`Sisa jatah AI hari ini: ${q.left} dari ${q.limit}. Pertanyaan contoh tidak memotong jatah.`:'Pertanyaan contoh dijawab langsung dari data DSM.';}
/* keep: pertahankan posisi scroll (kesimpulan menyusul, form JAWABAN SALAH) */
function aiRenderMessages(keep){const box=$('aiMessages');if(!box)return;const ctx=document.querySelector('.aiV7cps');if(ctx)ctx.innerHTML=aiCtx();
 const y=box.scrollTop,busy=AI_HISTORY.some(m=>m.thinking||m.wait),st=$('aiV7st');if(st)st.textContent=busy?'sedang menyiapkan jawaban…':'hanya baca'+(AI_OPTIONS&&AI_OPTIONS.role?' · '+AI_OPTIONS.role:'');aiQuotaText();
 const adm=BOOT&&BOOT.user&&['ADMIN','SUPER ADMIN'].includes(BOOT.user.role);
 if(!AI_HISTORY.length){const nm=((BOOT&&BOOT.user&&(BOOT.user.nama||BOOT.user.name))||'').split(' ')[0],main=(AI_OPTIONS&&AI_OPTIONS.main)||[],g=(AI_OPTIONS&&AI_OPTIONS.groups)||[],seen=new Set(main.map(q=>q.toLowerCase())),last=[];
  aiHLoad().forEach(c=>c.msgs.filter(m=>m.role==='user').forEach(m=>{const k=m.text.trim().toLowerCase();if(!seen.has(k)&&last.length<3){seen.add(k);last.push(m.text);}}));
  const G=(last.length?[{cat:'Terakhir ditanya',items:last}]:[]).concat(g);
  box.innerHTML=`<div class="aiV7w aqOpen"><div class="aqHi">Halo${nm?' '+esc(nm.charAt(0)+nm.slice(1).toLowerCase()):''}, mau cek apa hari ini?</div><div class="aqHs">Pilih pertanyaan atau tulis sendiri di bawah.</div><div class="aqOq">${main.map(aiQBtn).join('')}</div><button type="button" class="aqMore aqLn" data-ailain>${AI_LAIN?'▴ TUTUP PERTANYAAN LAIN':'▾ PERTANYAAN LAIN'}</button>${AI_LAIN?`<div class="aqG">${G.map(x=>`<div><h6>${esc(x.cat)}</h6>${x.items.map(aiQBtn).join('')}</div>`).join('')}</div>`:''}</div>`;
  if(!keep)box.scrollTop=0;return;}
 box.innerHTML='<div class="aiV7w">'+AI_HISTORY.map((m,k)=>m.role==='user'?`<div class="aqU" data-aik="${k}"><div>${esc(m.text)}</div></div>`:`<div class="aqA" data-aik="${k}">${aiAnswerHtml(m,k,adm)}</div>${k===AI_HISTORY.length-1?aiFollowList(k):''}`).join('')+'</div>';
 if(keep){box.scrollTop=y;return;}
 const us=box.querySelectorAll('.aqU'),l=us[us.length-1];box.scrollTop=l?l.offsetTop-box.offsetTop-8:box.scrollHeight;}
const aiMeta=r=>`${r.intent} · ${r.scope} · ${r.model}${r.fallbackReason?' · FALLBACK: '+r.fallbackReason:''}`;
function aiFill(m,r,t0){if(r.quota&&AI_OPTIONS)AI_OPTIONS.quota=r.quota;delete m.thinking;Object.assign(m,{at:Date.now(),intent:r.intent,text:r.answer,blocks:r.blocks||[],conc:r.conc||null,follow:r.follow||[],src:r.src,cutoff:r.cutoff||'',meta:aiMeta(r)});}
async function aiSubmit(e){e.preventDefault();const input=$('aiInput'),btn=$('aiSend'),q=input.value.trim();if(!q||btn.disabled)return;
 const context=AI_HISTORY.filter(m=>!m.thinking).slice(-6).map(m=>({role:m.role,text:m.text})),hist=AI_HISTORY,cid=()=>AI_HISTORY===hist,p=$('periodSelect').value,s=$('scopeSelect').value;
 const m={role:'assistant',text:'Mengambil data…',meta:'',thinking:true};hist.push({role:'user',text:q,at:Date.now()},m);input.value='';input.style.height='';aiRenderMessages();btn.disabled=true;input.disabled=true;
 const done=()=>{if(cid()){aiHStore();aiHRender();}};
 try{const r=await rpc('apiAIChat',TOKEN,p,s,q,context);aiFill(m,r);if(r.pending)m.wait=true;}
 catch(err){delete m.thinking;Object.assign(m,{at:Date.now(),text:'Gagal memproses: '+err.message,blocks:[],meta:'ERROR'});}
 btn.disabled=false;input.disabled=false;if(cid())aiRenderMessages();if(innerWidth>820&&document.body.contains(input))input.focus({preventScroll:true});
 if(!m.wait){done();return;}
 try{const r=await rpc('apiAIConclude',TOKEN,p,s,q,context);if(r.replace)aiFill(m,r.replace);else{if(r.quota&&AI_OPTIONS)AI_OPTIONS.quota=r.quota;if(r.conc)m.conc=r.conc;m.src=r.src;if(r.model)m.meta=`${m.intent} · ${s} · ${r.model}`;else if(r.fallbackReason)m.meta=`${m.intent} · ${s} · kesimpulan dari DSM · ${r.fallbackReason}`;}}
 catch(err){m.src='dsm';}
 delete m.wait;if(cid())aiRenderMessages(true);done();}
function aiCopyText(m){const L=[m.text];(m.blocks||[]).forEach(b=>{if(b.t==='table')b=aiOldTable(b);if(b.t==='tb')L.push([b.title||'',b.cols.map(c=>c.h).join('\t'),...b.rows.map(r=>r.c.join('\t')),...(b.tot?[b.tot.join('\t')]:[])].join('\n'));else if(b.t==='k3'||b.t==='kpi')L.push(b.items.map(k=>`${k.l}: ${k.v}${k.s?' ('+k.s+')':''}`).join('\n'));else if(b.t==='note')L.push(b.text);});
 if(m.conc)L.push(m.conc.map(r=>r[0]+': '+r[1]).join('\n'));if(m.cutoff)L.push('Data s.d. '+tgl(m.cutoff));return L.join('\n\n');}
document.addEventListener('input',e=>{const k=e.target.dataset&&e.target.dataset.aibadn;if(k!=null&&AI_HISTORY[+k])AI_HISTORY[+k].badN=e.target.value;});
document.addEventListener('keydown',e=>{if(e.key==='Enter'&&e.target.matches&&e.target.matches('tr[data-aidl]'))e.target.click();});
document.addEventListener('click',async e=>{const t=e.target.closest&&e.target.closest('[data-aidl],[data-aimore],[data-ailain],[data-aibad],[data-aibadr],[data-aibads]');if(!t||!t.closest('#view'))return;const D=t.dataset;
 if(D.aidl){detail(D.aidl);return;}
 if('aimore' in D){const x=t.previousElementSibling;x.hidden=!x.hidden;t.textContent=x.hidden?'▾ LIHAT '+D.aimore:'▴ TUTUP';return;}
 if('ailain' in D){AI_LAIN=!AI_LAIN;aiRenderMessages(true);return;}
 const k=+(D.aibad??D.aibadr??D.aibads),m=AI_HISTORY[k];if(!m)return;
 const show=()=>{aiRenderMessages(true);const s=document.querySelector(`.aqA[data-aik="${k}"] :is(.aqS,.aqOk)`);if(s)s.scrollIntoView({block:'nearest'});};
 if('aibad' in D){m.badOpen=!m.badOpen;m.badE='';if(!m.badOpen){m.badR='';m.badN='';}show();return;}
 if('aibadr' in D){m.badR=D.r;show();return;}
 let q='';for(let i=k;i>=0;i--)if(AI_HISTORY[i].role==='user'){q=AI_HISTORY[i].text;break;}
 m.badW=true;m.badE='';show();
 try{await rpc('apiAIFeedback',TOKEN,q,m.badR,m.badN||'',m.intent||'',m.text+(m.conc?' | '+m.conc.map(r=>r[1]).join(' '):''),$('periodSelect').value);m.bad=true;m.badOpen=false;}catch(err){m.badE=err.message;}
 m.badW=false;show();aiHStore();});
