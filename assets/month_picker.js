/* PEMILIH BULAN & TANGGAL DSM (11 Des 2026, mockup doc/mockup/2026-12-11/dsm-upload-pilih-bulan.html).
   Semua <input type="month"> dan <input type="date"> otomatis diganti tampilan DSM yang sama di semua laptop/HP:
   - bulan: kotak "Desember 2026" + popover tahun ‹ › dan grid 12 bulan, tombol BULAN INI / KOSONGKAN
   - tanggal: kotak "9 Des 2026" + kalender Sen–Min, tombol HARI INI / KOSONGKAN
   Input asli tetap ada (disembunyikan) dan tetap memegang nilai YYYY-MM / YYYY-MM-DD, jadi kode lama tidak berubah.
   min/max pada input dihormati. Opt-out: data-native="1". Select bulan berisi YYYY-MM ikut diberi label "Desember 2026". */
(function(){
if(window.__dsmMp)return;window.__dsmMp=1;
const BL=['Januari','Februari','Maret','April','Mei','Juni','Juli','Agustus','September','Oktober','November','Desember'],BS=['Jan','Feb','Mar','Apr','Mei','Jun','Jul','Agu','Sep','Okt','Nov','Des'];
const pad=n=>String(n).padStart(2,'0');
const today=()=>{const d=new Date(Date.now()+7*36e5);return d.toISOString().slice(0,10);}; // Asia/Jakarta
const monLabel=v=>/^\d{4}-\d{2}$/.test(v||'')?BL[+v.slice(5,7)-1]+' '+v.slice(0,4):(v||'');
const dateLabel=v=>/^\d{4}-\d{2}-\d{2}$/.test(v||'')?(+v.slice(8))+' '+BS[+v.slice(5,7)-1]+' '+v.slice(0,4):(v||'');
window.dsmMonLabel=monLabel;window.dsmDateLabel=dateLabel;
const css=`html body .dmp{position:relative!important;display:inline-block!important;vertical-align:bottom!important;min-width:150px}
html body .dmp>input.dmpIn{position:absolute!important;left:0!important;bottom:0!important;width:1px!important;height:1px!important;min-height:0!important;opacity:0!important;pointer-events:none!important;padding:0!important;border:0!important;margin:0!important}
html body .dmp>.dmpBox{height:32px!important;min-height:32px!important;width:100%!important;box-sizing:border-box!important;border:1px solid #cfd8e3!important;border-radius:6px!important;background:#fff!important;padding:0 32px 0 10px!important;display:flex!important;align-items:center!important;font:400 12px Inter,system-ui,-apple-system,'Segoe UI',Arial,sans-serif!important;color:#1b2733!important;cursor:pointer!important;text-align:left!important;position:relative!important;text-transform:none!important;letter-spacing:0!important;box-shadow:none!important;margin:0!important;white-space:nowrap!important;overflow:hidden!important}
html body .dmp>.dmpBox.ph{color:#94a3b8!important}html body .dmp>.dmpBox:disabled{background:#f1f5f9!important;cursor:default!important}
html body .dmp>.dmpBox:after{content:''!important;position:absolute!important;right:11px!important;top:9px!important;width:11px!important;height:11px!important;border:1.5px solid #64748b!important;border-radius:2px!important;border-top-width:3px!important;box-sizing:border-box!important}
html body .dmp.open>.dmpBox{border-color:#1557a6!important;box-shadow:0 0 0 3px #1557a622!important}
html body .dmpPop{position:fixed!important;z-index:100000!important;width:256px!important;background:#fff!important;border:1px solid #d3dbe4!important;border-radius:10px!important;box-shadow:0 10px 28px rgba(16,57,78,.18)!important;padding:10px!important;font:400 12px Inter,system-ui,-apple-system,'Segoe UI',Arial,sans-serif!important;color:#1b2733!important;box-sizing:border-box!important}
html body .dmpPop *{box-sizing:border-box!important;font-family:Inter,system-ui,-apple-system,'Segoe UI',Arial,sans-serif!important}
html body .dmpPop .h{display:flex!important;align-items:center!important;justify-content:space-between!important;margin-bottom:8px!important}
html body .dmpPop .h b{font-size:12.5px!important;font-weight:800!important;color:#10394E!important}
html body .dmpPop .nv{width:28px!important;height:28px!important;min-height:0!important;border:1px solid #d3dbe4!important;border-radius:6px!important;background:#fff!important;color:#334155!important;font-size:15px!important;line-height:1!important;cursor:pointer!important;padding:0!important;box-shadow:none!important}
html body .dmpPop .nv:disabled{opacity:.35!important;cursor:default!important}
html body .dmpPop .g{display:grid!important;gap:4px!important}html body .dmpPop .g.m{grid-template-columns:repeat(3,1fr)!important}html body .dmpPop .g.d{grid-template-columns:repeat(7,1fr)!important;gap:2px!important}
html body .dmpPop .c{height:34px!important;min-height:0!important;border:1px solid transparent!important;border-radius:6px!important;background:#f6f8fb!important;color:#1b2733!important;font-size:11.5px!important;font-weight:600!important;cursor:pointer!important;padding:0!important;box-shadow:none!important;text-transform:none!important}
html body .dmpPop .g.d .c{height:30px!important;background:#fff!important;font-weight:500!important}
html body .dmpPop .c:hover:not(:disabled){border-color:#9fb6d6!important}
html body .dmpPop .g .c.now{border-color:#1557a6!important;color:#1557a6!important}
html body .dmpPop .g .c.on.on{background:#1557a6!important;color:#fff!important;border-color:#1557a6!important}
html body .dmpPop .g .c:disabled{color:#cbd5e1!important;background:#fff!important;cursor:default!important}
html body .dmpPop .c.x{visibility:hidden!important}
html body .dmpPop .wd{font-size:9.5px!important;font-weight:700!important;color:#64748b!important;text-align:center!important;padding:2px 0!important;text-transform:uppercase!important}
html body .dmpPop .f{display:flex!important;justify-content:space-between!important;gap:6px!important;margin-top:8px!important}
html body .dmpPop .f button{height:28px!important;min-height:0!important;padding:0 10px!important;border:1px solid #d3dbe4!important;border-radius:6px!important;background:#fff!important;color:#334155!important;font-size:10px!important;font-weight:800!important;text-transform:uppercase!important;cursor:pointer!important;box-shadow:none!important}
html body .dmpPop .f button.p{background:#10394E!important;border-color:#10394E!important;color:#fff!important}`;
function addCss(){if(document.getElementById('dmpCss'))return;const s=document.createElement('style');s.id='dmpCss';s.textContent=css;document.head.appendChild(s);}
const nativeSet=Object.getOwnPropertyDescriptor(HTMLInputElement.prototype,'value').set,nativeGet=Object.getOwnPropertyDescriptor(HTMLInputElement.prototype,'value').get;
let POP=null,CUR=null;
function close(){if(POP){POP.remove();POP=null;}if(CUR){CUR.w.classList.remove('open');CUR=null;}}
function place(box){const r=box.getBoundingClientRect(),w=256,h=POP.offsetHeight;let x=Math.min(r.left,innerWidth-w-8),y=r.bottom+4;if(y+h>innerHeight-8&&r.top-h-4>8)y=r.top-h-4;POP.style.left=Math.max(8,x)+'px';POP.style.top=Math.max(8,y)+'px';}
function commit(inp,v){nativeSet.call(inp,v);refresh(inp);inp.dispatchEvent(new Event('input',{bubbles:true}));inp.dispatchEvent(new Event('change',{bubbles:true}));}
function refresh(inp){const w=inp.__dmp;if(!w)return;const v=nativeGet.call(inp),m=inp.__dmpType==='month';w.box.textContent=v?(m?monLabel(v):dateLabel(v)):(inp.getAttribute('placeholder')||(m?'Pilih bulan':'Pilih tanggal'));w.box.classList.toggle('ph',!v);w.box.disabled=inp.disabled;}
function lim(inp,len){const mn=(inp.getAttribute('min')||'').slice(0,len),mx=(inp.getAttribute('max')||'').slice(0,len);return {mn,mx,ok:v=>(!mn||v>=mn)&&(!mx||v<=mx)};}
function openMonth(inp){const L=lim(inp,7),v=nativeGet.call(inp)||'',t=today().slice(0,7);let y=+(v||t).slice(0,4);
 const draw=()=>{POP.innerHTML=`<div class="h"><button type="button" class="nv" data-y="-1" ${L.mn&&y<=+L.mn.slice(0,4)?'disabled':''}>‹</button><b>${y}</b><button type="button" class="nv" data-y="1" ${L.mx&&y>=+L.mx.slice(0,4)?'disabled':''}>›</button></div><div class="g m">${BS.map((b,i)=>{const k=y+'-'+pad(i+1);return `<button type="button" class="c ${k===v?'on':''} ${k===t?'now':''}" data-v="${k}" ${L.ok(k)?'':'disabled'}>${b}</button>`}).join('')}</div><div class="f">${inp.required?'<span></span>':'<button type="button" data-v="">KOSONGKAN</button>'}<button type="button" class="p" data-v="${t}" ${L.ok(t)?'':'disabled'}>BULAN INI</button></div>`;};
 draw();POP.onclick=e=>{e.stopPropagation();const b=e.target.closest('button');if(!b||b.disabled)return;if(b.dataset.y){y+=+b.dataset.y;draw();return;}if(b.dataset.v!=null){commit(inp,b.dataset.v);close();}};}
function openDate(inp){const L=lim(inp,10),v=nativeGet.call(inp)||'',t=today();let y=+(v||t).slice(0,4),m=+(v||t).slice(5,7)-1;
 const draw=()=>{const first=new Date(Date.UTC(y,m,1)),days=new Date(Date.UTC(y,m+1,0)).getUTCDate(),off=(first.getUTCDay()+6)%7,cells=[];for(let i=0;i<off;i++)cells.push('<button type="button" class="c x" disabled></button>');
  for(let d=1;d<=days;d++){const k=y+'-'+pad(m+1)+'-'+pad(d);cells.push(`<button type="button" class="c ${k===v?'on':''} ${k===t?'now':''}" data-v="${k}" ${L.ok(k)?'':'disabled'}>${d}</button>`);}
  const ym=y+'-'+pad(m+1);POP.innerHTML=`<div class="h"><button type="button" class="nv" data-m="-1" ${L.mn&&ym<=L.mn.slice(0,7)?'disabled':''}>‹</button><b>${BL[m]} ${y}</b><button type="button" class="nv" data-m="1" ${L.mx&&ym>=L.mx.slice(0,7)?'disabled':''}>›</button></div><div class="g d">${['Sen','Sel','Rab','Kam','Jum','Sab','Min'].map(x=>`<span class="wd">${x}</span>`).join('')}${cells.join('')}</div><div class="f">${inp.required?'<span></span>':'<button type="button" data-v="">KOSONGKAN</button>'}<button type="button" class="p" data-v="${t}" ${L.ok(t)?'':'disabled'}>HARI INI</button></div>`;};
 draw();POP.onclick=e=>{e.stopPropagation();const b=e.target.closest('button');if(!b||b.disabled)return;if(b.dataset.m){m+=+b.dataset.m;if(m<0){m=11;y--;}if(m>11){m=0;y++;}draw();return;}if(b.dataset.v!=null){commit(inp,b.dataset.v);close();}};}
function open(inp){const w=inp.__dmp;if(CUR&&CUR.inp===inp){close();return;}close();if(inp.disabled||inp.readOnly)return;POP=document.createElement('div');POP.className='dmpPop';document.body.appendChild(POP);CUR={inp,w};w.classList.add('open');
 (inp.__dmpType==='month'?openMonth:openDate)(inp);place(w.box);}
function enhance(inp){if(inp.__dmp||inp.dataset.native==='1'||!inp.isConnected)return;const ty=(inp.getAttribute('type')||'').toLowerCase();if(ty!=='month'&&ty!=='date')return;
 addCss();const w=document.createElement('span');w.className='dmp';const box=document.createElement('button');box.type='button';box.className='dmpBox';box.style.setProperty('text-transform','none','important');box.style.setProperty('font-weight','400','important');w.box=box;
 const cs=getComputedStyle(inp);if(inp.style.width)w.style.width=inp.style.width;else if(inp.style.minWidth)w.style.minWidth=inp.style.minWidth;else if(cs.display==='block'||/100%/.test(inp.getAttribute('style')||''))w.style.width='100%';
 inp.parentNode.insertBefore(w,inp);w.appendChild(box);w.appendChild(inp);inp.__dmp=w;inp.__dmpType=ty;
 // input tetap type aslinya (value tetap YYYY-MM / YYYY-MM-DD), hanya disembunyikan
 inp.classList.add('dmpIn');inp.tabIndex=-1;
 try{Object.defineProperty(inp,'value',{configurable:true,get(){return nativeGet.call(this);},set(v){nativeSet.call(this,v);refresh(this);}});}catch(e){}
 inp.addEventListener('change',()=>refresh(inp));
 box.addEventListener('click',e=>{e.preventDefault();e.stopPropagation();open(inp);});
 if(inp.id){document.querySelectorAll('label[for="'+CSS.escape(inp.id)+'"]').forEach(l=>l.addEventListener('click',e=>{e.preventDefault();open(inp);}));}
 if(inp.hidden)w.hidden=true;refresh(inp);}
function relabelSelect(sel){if(sel.__dmpRel)return;const o=[...sel.options];if(!o.length||!o.some(x=>/^\d{4}-\d{2}$/.test(x.text.trim())))return;
 if(!o.every(x=>!/^\d{4}-\d{2}$/.test(x.text.trim())||x.hasAttribute('value')))return; // option tanpa value: teks = nilai, jangan diubah
 o.forEach(x=>{const t=x.text.trim();if(/^\d{4}-\d{2}$/.test(t)&&x.value===t)x.text=monLabel(t);});sel.__dmpRel=1;
 const ss=sel.closest('.ss'),w=ss&&ss.querySelector('input.ss-in');if(w&&sel.selectedOptions[0])w.value=sel.selectedOptions[0].text;}
function scan(root){(root.querySelectorAll?root:document).querySelectorAll('input[type=month],input[type=date]').forEach(enhance);(root.querySelectorAll?root:document).querySelectorAll('select').forEach(relabelSelect);
 if(root.matches&&root.matches('input[type=month],input[type=date]'))enhance(root);}
let pend=false;const mo=new MutationObserver(ms=>{if(pend)return;pend=true;requestAnimationFrame(()=>{pend=false;scan(document);});});
function start(){scan(document);mo.observe(document.body,{childList:true,subtree:true});}
document.addEventListener('click',e=>{if(POP&&!POP.contains(e.target))close();},true);
addEventListener('resize',close);addEventListener('scroll',e=>{if(POP&&!POP.contains(e.target))close();},true);
document.addEventListener('keydown',e=>{if(e.key==='Escape')close();});
if(document.readyState==='loading')document.addEventListener('DOMContentLoaded',start);else start();
window.dsmMonthPickerScan=scan;
})();
