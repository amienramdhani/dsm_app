/* KPI Monitoring: tampilan. Rumus ada di domain.js. */
(()=>{'use strict';
/* ================= util ================= */
const $=q=>document.querySelector(q);
const esc=x=>String(x??'').replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
const idr=n=>'Rp '+new Intl.NumberFormat('id-ID').format(Number(n||0));
const MON=['Jan','Feb','Mar','Apr','Mei','Jun','Jul','Agu','Sep','Okt','Nov','Des'];
const MONF=['Januari','Februari','Maret','April','Mei','Juni','Juli','Agustus','September','Oktober','November','Desember'];
const nice=d=>d?`${+d.slice(8,10)} ${MON[+d.slice(5,7)-1]} ${d.slice(0,4)}`:'—';
const niceT=t=>t?`${nice(t.slice(0,10))} ${t.slice(11,16)}`:'—';
const monF=ym=>MONF[+ym.slice(5,7)-1]+' '+ym.slice(0,4);
const Dm=Domain,dates=Dm.dates,dow=Dm.dow,mins=Dm.mins;
const pct=n=>n==null?'N/A':(Math.round(n*10)/10).toLocaleString('id-ID')+'%';
const pt=n=>n==null?'—':(Math.round(n*10)/10).toLocaleString('id-ID');
const AVC=['#2f6bf0','#17a34a','#e8920c','#6d5bd0','#dc3f55','#0ea5b7','#d9467a'];
const av=(name,sz=34)=>{const n=String(name||'?');const i=[...n].reduce((a,c)=>a+c.charCodeAt(0),0)%AVC.length;return`<span class="av" style="background:${AVC[i]};width:${sz}px;height:${sz}px;font-size:${Math.round(sz*.4)}px">${esc(n.charAt(0))}</span>`};
const colr=v=>v==null?'#9aa6bd':v>=90?'#17a34a':v>=75?'#e8920c':'#dc3f55';
const ring=(v,color,size=84,label)=>{const r=size/2-8,c=2*Math.PI*r,p=v==null?0:Math.max(0,Math.min(100,v));return`<div class="ring" style="width:${size}px;height:${size}px"><svg width="${size}" height="${size}"><circle cx="${size/2}" cy="${size/2}" r="${r}" fill="none" stroke="#e9edf5" stroke-width="8"/><circle cx="${size/2}" cy="${size/2}" r="${r}" fill="none" stroke="${color}" stroke-width="8" stroke-linecap="round" stroke-dasharray="${c*p/100} ${c}" transform="rotate(-90 ${size/2} ${size/2})"/></svg><b style="font-size:${size>90?22:size>74?16:14}px">${label??(v==null?'N/A':Math.round(v)+'%')}</b></div>`};
/* ---------- ICON (Opsi B: gradient tile + icon putih duotone) ---------- */
const IP={dash:['M3 3h7v9H3z','M14 3h7v5h-7z','M14 12h7v9h-7z','M3 16h7v5H3z'],
rep:['M6 6h12a1 1 0 0 1 1 1v13a1 1 0 0 1-1 1H6a1 1 0 0 1-1-1V7a1 1 0 0 1 1-1z','M9 4h6a1 1 0 0 1 1 1v1H8V5a1 1 0 0 1 1-1z','m9 14 2 2 4-4'],
inc:['M12 3a9 9 0 1 0 0 18 9 9 0 0 0 0-18z','M14.6 9.3c-.4-.8-1.4-1.3-2.6-1.3-1.5 0-2.6.8-2.6 1.9 0 2.7 5.2 1.3 5.2 3.9 0 1.1-1.1 1.9-2.6 1.9-1.2 0-2.2-.5-2.6-1.3','M12 6.5V8M12 16v1.5'],
dsm:['m12 15-3-3a22 22 0 0 1 2-3.95A12.88 12.88 0 0 1 22 2c0 2.72-.78 7.5-6 11a22.35 22.35 0 0 1-4 2z','M4.5 16.5c-1.5 1.26-2 5-2 5s3.74-.5 5-2c.71-.84.7-2.13-.09-2.91a2.18 2.18 0 0 0-2.91-.09z','M9 12H4s.55-3.03 2-4c1.62-1.08 5 0 5 0','M12 15v5s3.03-.55 4-2c1.08-1.62 0-5 0-5'],
kpi:['M12 3a9 9 0 1 0 0 18 9 9 0 0 0 0-18z','M12 7a5 5 0 1 0 0 10 5 5 0 0 0 0-10z','M12 11a1 1 0 1 0 0 2 1 1 0 0 0 0-2z'],
his:['M12 3a9 9 0 1 0 0 18 9 9 0 0 0 0-18z','M12 7v5l3 2'],
lnk:['M10 13a5 5 0 0 0 7.54.54l3-3a5 5 0 0 0-7.07-7.07l-1.72 1.71','M14 11a5 5 0 0 0-7.54-.54l-3 3a5 5 0 0 0 7.07 7.07l1.71-1.71'],
doc:['M14 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V8z','M14 2v6h6','M8 13h8M8 17h8M8 9h2'],
ok:['M12 3a9 9 0 1 0 0 18 9 9 0 0 0 0-18z','m9 12 2 2 4-4'],
hg:['M7 2v4.2a2 2 0 0 0 .6 1.4L12 12l4.4-4.4A2 2 0 0 0 17 6.2V2z','M17 22v-4.2a2 2 0 0 0-.6-1.4L12 12l-4.4 4.4A2 2 0 0 0 7 17.8V22z','M6 2h12M6 22h12'],
cal:['M5 4h14a2 2 0 0 1 2 2v14a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V6a2 2 0 0 1 2-2z','M16 2v4M8 2v4M3 10h18'],
cl:['M6 6h12a1 1 0 0 1 1 1v13a1 1 0 0 1-1 1H6a1 1 0 0 1-1-1V7a1 1 0 0 1 1-1z','M9 4h6a1 1 0 0 1 1 1v1H8V5a1 1 0 0 1 1-1z','M9 12h6M9 16h4'],
calc:['M6 2h12a1 1 0 0 1 1 1v18a1 1 0 0 1-1 1H6a1 1 0 0 1-1-1V3a1 1 0 0 1 1-1z','M8 6h8','M8 11h.01M12 11h.01M16 11h.01M8 15h.01M12 15h.01M16 15h.01'],
flag:['M4 4h13l-2 4 2 4H4z','M4 22V4'],
warn:['M10.3 3.9 1.8 18a2 2 0 0 0 1.7 3h17a2 2 0 0 0 1.7-3L13.7 3.9a2 2 0 0 0-3.4 0z','M12 9v4M12 17h.01'],
plus:['M12 5v14','M5 12h14'],
more:['M4 7h16','M4 12h16','M4 17h16'],
grid:['M3 3h7v7H3z','M14 3h7v7h-7z','M14 14h7v7h-7z','M3 14h7v7H3z']};
const IEM={'📄':'doc','💰':'inc','💸':'inc','🚀':'dsm','🌴':'cal','⏳':'hg','⚠️':'warn','🧮':'calc','🚩':'flag','🏁':'flag','📋':'cl','✅':'ok','🧩':'grid','⏰':'his'};
const ICOL={'ic-b':['#4f8cff','#2f6bf0','#e6efff','#2f6bf0'],'ic-g':['#34c27a','#17a34a','#e3f6ea','#127a3e'],'ic-a':['#f5a524','#e8860c','#fff3df','#c47a05'],'ic-r':['#ff7a8a','#e0405a','#ffecef','#c8283f'],'ic-v':['#8b7bf0','#6d5bd0','#efeaff','#6d5bd0']};
const NCOL={dashboard:['#4f8cff','#2f6bf0','#e6efff','#2f6bf0'],reporting:['#8b7bf0','#6d5bd0','#efeaff','#6d5bd0'],insentif:['#f5a524','#e8860c','#fff3df','#c47a05'],dsm:['#ff6b9a','#e0407a','#ffe9f1','#d6336c'],kpi:['#34c27a','#17a34a','#e3f6ea','#127a3e'],history:['#7c8aa3','#5b6b86','#eef1f6','#475569'],settings:['#2cc3d4','#13a3b5','#e0f6f8','#0e8a9a']};
const NIC={dashboard:'dash',reporting:'rep',insentif:'inc',dsm:'dsm',kpi:'kpi',history:'his',settings:'lnk'};
const svgI=(n,sz)=>{const a=IP[n]||[];return`<svg width="${sz}" height="${sz}" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.9" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">${a.map((d,i)=>`<path d="${d}"${i===0?' fill="currentColor" fill-opacity=".25"':''}/>`).join('')}</svg>`};
const gtile=(n,c,sz,cls='')=>`<span class="gi ${cls}" style="--c1:${c[0]};--c2:${c[1]};--p:${c[2]};--f:${c[3]}">${svgI(n,sz)}</span>`;
const ico=(e,cls,sz=19)=>IEM[e]?gtile(IEM[e],ICOL[cls]||ICOL['ic-b'],sz,'ico'):`<div class="ico ${cls}">${e}</div>`;
const statc=(ic,cls,lbl,val,sub='')=>`<div class="card"><div class="stat">${ico(ic,cls)}<div><div class="lbl">${lbl}</div><div class="num">${val}</div>${sub?`<div class="hint">${sub}</div>`:''}</div></div></div>`;
function toast(m){const t=$('#toast');t.textContent=m;t.classList.add('on');clearTimeout(toast.k);toast.k=setTimeout(()=>t.classList.remove('on'),3500)}

/* ================= waktu (WIB, patokan jam server) ================= */
let skew=0;
const FMT=new Intl.DateTimeFormat('en-CA',{timeZone:'Asia/Jakarta',year:'numeric',month:'2-digit',day:'2-digit',hour:'2-digit',minute:'2-digit',second:'2-digit',hourCycle:'h23'});
const wib=ms=>{const p={};FMT.formatToParts(new Date(ms)).forEach(x=>p[x.type]=x.value);return`${p.year}-${p.month}-${p.day}T${p.hour}:${p.minute}:${p.second}`};
const NOW=()=>wib(Date.now()+skew).slice(0,16),hm=()=>NOW().slice(11,16);
let TODAY=NOW().slice(0,10);

/* ================= server ================= */
let INIT=null;try{INIT=JSON.parse(document.getElementById('init').textContent)}catch(e){}
/* ---------- indikator loading: bar atas + pil "Memuat…" (muncul jika proses > 180 ms, anti-kedip) ---------- */
let pend=0,ldT=null,ldLoad=0;
const LDTXT={load:'Memuat data…','att.get':'Membuka file…','export.csv':'Menyiapkan CSV…','att.upload':'Mengunggah file…'};
function ldOn(a,bg){pend++;if(a==='load'&&!bg)ldLoad++;
 const e=document.getElementById('ld');if(e){e.querySelector('b').textContent=LDTXT[a]||'Menyimpan…';e.classList.toggle('bg',!!bg)}
 if(pend===1){clearTimeout(ldT);ldT=setTimeout(()=>{const x=document.getElementById('ld');if(x)x.classList.add('on');if(ldLoad&&S)document.body.classList.add('ldload')},180)}}
function ldOff(a,bg){pend=Math.max(0,pend-1);if(a==='load'&&!bg)ldLoad=Math.max(0,ldLoad-1);
 if(!ldLoad)document.body.classList.remove('ldload');
 if(!pend){clearTimeout(ldT);const x=document.getElementById('ld');if(x)x.classList.remove('on')}}
let BUNDLE=null;const NOSTATE=new Set(['load','att.get','export.csv','pj.sisa','me.pin','me.logout']);
function call(action,payload,opts){
 const bg=!!(opts&&opts.bg);
 return new Promise((res,rej)=>{
  const p=Object.assign({},payload||{});if(!NOSTATE.has(action))p._m=month;     // server membalas dengan data terbaru sekalian
  ldOn(action,bg);
  fetch('api.php',{method:'POST',credentials:'same-origin',headers:{'Content-Type':'application/json','X-KPI':'1'},body:JSON.stringify({a:action,p})})
   .then(async h=>{const t=await h.text();let r;try{r=JSON.parse(t)}catch(_){throw new Error(h.status===413?'Kiriman terlalu besar untuk server.':'Server tidak menjawab dengan benar ('+h.status+'). Coba lagi.')}return r})
   .then(r=>{ldOff(action,bg);if(r&&r.ok){if(r.state)BUNDLE={d:r.state,t:Date.now()};res(r.data)}else{const e=new Error((r&&r.error)||'Gagal.');e.code=r&&r.code;rej(e)}},
    e=>{ldOff(action,bg);rej(e instanceof TypeError?new Error('Koneksi gagal. Cek internet, lalu coba lagi.'):e)})})}

/* ================= state ================= */
let rrOpen=false,moreOpen=false;
let S=null,page='dashboard',month=NOW().slice(0,7),tab={rep:'mx',inc:'Bulanan',incv:'k',dsm:'tl',set:'link'},fMember='all',fHist='all',loading=true;
const pending=new Set();
const isA=()=>S.me.role==='admin',isV=()=>S.me.role==='viewer'||S.me.role==='management',isM=()=>S.me.role==='member',isAtasan=()=>S.me.role==='viewer';   /* isV = hanya lihat (Atasan & Management); isAtasan = satu-satunya yang boleh adjustment */
const canNom=()=>!!S.me.nominal;
const uname=id=>(S.users.find(u=>u.id===id)||{}).name||'—';
const ST=()=>({tasks:S.tasks,checkins:S.checkins,leaves:S.leaves,holidays:S.holidays,incentives:S.incentives,miles:S.miles,feats:S.feats,weights:S.weights||{rep:40,inc:35,dsm:25},adj:S.adjCur||{},policy:S.policy,nokpi:S.nokpi||[],cfg:S.cfg,today:TODAY,hm:hm(),month});
const leaveOn=(o,d,a)=>Dm.leaveOn(ST(),o,d,a),sched=(t,d)=>Dm.sched(ST(),t,d),cin=(tid,d)=>Dm.cin(ST(),tid,d),stat=c=>Dm.stat(ST(),c),susulan=Dm.susulan;
const repStats=o=>Dm.repStats(ST(),o),incStats=()=>Dm.incStats(ST()),dsmStats=()=>Dm.dsmStats(ST());
const snapF=()=>S.snaps.find(s=>s.p===month&&s.final);
const lamaK=d=>{if(d.items)return d;const W=d.weights||{},N=[['rep','Reporting'],['inc','Insentif'],['dsm','Project DSM']];d.items=d.rows.map((r,x)=>({id:N[x][0],k:N[x][0],n:String(r[0]).replace(/ \([^)]+\)$/,''),s:N[x][1],w:r[2],rules:[],hz:0,v:[],err:x?0:(d.r||{}).err||0,own:0,pi:0,pt:0,hang:false,base:r[1]}));d.rows=d.rows.map((r,x)=>[r[0],r[1],r[2],N[x][0],r[4]===undefined?r[1]:r[4],!!r[5]]);d.pot=0;d.weights=W;if(d.sysTotal==null)d.sysTotal=d.total;return d};
const K=()=>{const s=snapF();return s&&s.detail&&s.detail.rows?lamaK(s.detail):Dm.kpi(ST())};

async function refresh(bg){
 try{let d;
  if(BUNDLE&&Date.now()-BUNDLE.t<5000&&BUNDLE.d.month===month){d=BUNDLE.d;BUNDLE=null}     // data sudah ikut dari aksi tulis barusan
  else d=await call('load',{month},{bg:!!bg&&!!S});
  S=d;skew=Date.parse(d.now+'+07:00')-Date.now();TODAY=NOW().slice(0,10);loading=false;
  if(!S.users.some(u=>u.id===fMember))fMember='all';shell()}
 catch(e){loading=false;fatal(e)}}
function fatal(e){
 if(e&&e.code==='AUTH'){toast(e.message);setTimeout(()=>location.replace(BASIS),900);return}
 if(!S){$('#view').innerHTML=`<div class="card empty">⚠️ ${esc(e.message)}<br><br><button class="btn p" data-act="reload">Coba lagi</button></div>`}
 toast(e.message)}
const fail=e=>{if(e&&e.code==='AUTH')fatal(e);else toast(e.message||'Gagal.')};

/* ================= shell ================= */
const MENU={admin:[['dashboard','⌂','Dashboard'],['reporting','▤','Reporting'],['insentif','◉','Insentif'],['dsm','◈','Project'],['kpi','◎','KPI & Target'],['history','◷','Riwayat'],['settings','⚙','Pengaturan']],
 viewer:[['dashboard','⌂','Dashboard'],['reporting','▤','Reporting'],['insentif','◉','Insentif'],['dsm','◈','Project']],
 management:[['dashboard','⌂','Dashboard'],['reporting','▤','Reporting'],['insentif','◉','Insentif'],['dsm','◈','Project']],
 member:[['reporting','▤','Reporting Saya']]};
const TT={dashboard:['Dashboard KPI','Ringkasan indikator dan total poin'],reporting:['Reporting','Matriks checklist, master task, task tambahan, izin & cuti'],insentif:['Insentif','Weekly & bulanan: nominal, deadline, realisasi, lampiran'],dsm:['Project','Target dan pekerjaan per bulan'],kpi:['KPI & Target','Bobot, capaian, poin per indikator'],history:['Riwayat','Jejak audit perubahan'],settings:['Pengaturan','Pengguna, PIN, dan kebijakan']};
function shell(){
 if(!S){$('#view').innerHTML='<div class="skel"><i></i><i></i><i></i></div>';return}
 const role=S.me.role;
 if(!MENU[role].some(m=>m[0]===page))page=MENU[role][0][0];
 const mk=cls=>MENU[role].map(m=>`<button class="${cls} ${page===m[0]?'on':''}" data-pg="${m[0]}"><i>${gtile(NIC[m[0]]||'dash',NCOL[m[0]]||NCOL.dashboard,17)}</i><span>${m[2]}</span></button>`).join('');
 const MORE=role==='admin'?['kpi','history','settings']:[],mainM=MENU[role].filter(m=>!MORE.includes(m[0])),moreM=MENU[role].filter(m=>MORE.includes(m[0]));
 const mm=mainM.map(m=>`<button class="mn ${page===m[0]?'on':''}" data-pg="${m[0]}">${svgI(NIC[m[0]]||'dash',22)}<span>${m[2].split(' ')[0]}</span></button>`).join('')+(moreM.length?`<button class="mn ${moreM.some(m=>m[0]===page)?'on':''}" data-act="more">${svgI('more',22)}<span>Lainnya</span></button>`:'');
 $('#nav').innerHTML=mk('nav');$('#mnav').innerHTML=mm;
 $('#mmore').innerHTML=moreM.length?`<div class="mdim${moreOpen?' on':''}" data-act="moreclose"></div><div class="mdr${moreOpen?' on':''}"><div class="mgt">Menu lainnya · Admin</div><div class="mgr">${moreM.map(m=>`<button class="mit ${page===m[0]?'on':''}" data-pg="${m[0]}" style="--a:${NCOL[m[0]][0]};--c:${NCOL[m[0]][1]}"><i>${svgI(NIC[m[0]],15)}</i>${m[2]}</button>`).join('')}</div><button class="mtup" data-act="moreclose">Tutup</button></div>`:'';
 document.body.classList.toggle('solo',MENU[role].length===1);
 $('#ttl').textContent=isM()&&page==='reporting'?'Reporting Saya':TT[page][0];$('#sub').textContent=TT[page][1];
 const rl={admin:'Admin',viewer:'Atasan',management:'Management (hanya lihat)',member:'Anggota tim'}[role];
 $('#who').innerHTML=`<div style="display:flex;gap:10px;align-items:center">${av(S.me.name,36)}<div><b style="color:var(--ink)">${esc(S.me.name)}</b><br>${rl}</div></div>`;
 $('#month').innerHTML=monB(month,'');
 const op3x=new Set([...document.querySelectorAll('.kc2.open')].map(e=>e.dataset.id));const old=$('#mxw'),sl=old?old.scrollLeft:null,stp=old?old.scrollTop:0;
 const fn={dashboard:vDash,reporting:vRep,insentif:vInc,dsm:vDsm,kpi:vKpi,history:vHist,settings:vSet}[page];
 $('#view').innerHTML=fn();op3x.forEach(i=>{const e=document.querySelector('.kc2[data-id="'+i+'"]');if(e)e.classList.add('open')});
 document.documentElement.style.setProperty('--sth',(($('.top')||{}).offsetHeight||0)+'px');
 const cs=$('#chs');if(cs&&page==='reporting')cs.scrollLeft=cs.scrollWidth;
 const w=$('#mxw');if(w&&page==='reporting'&&tab.rep==='mx'&&mxSpan==='mo'){if(sl!=null&&shell.mx===month){w.scrollLeft=sl;w.scrollTop=stp}else{const el=w.querySelector('th.td');if(el)w.scrollLeft=Math.max(0,el.offsetLeft-300);shell.mx=month}}
}
const sec=(h,p,a='')=>`<div class="sec"><div><h2>${h}</h2>${p?`<p>${p}</p>`:''}</div><div class="ctl">${a}</div></div>`;
const bt=(t,a,k='',x='')=>`<button class="btn ${k}" data-act="${a}" ${x}>${t}</button>`;
const ro=()=>isV()?'<span class="badge b-x">🔒 Mode lihat saja</span>':'';

/* ================= modal & dialog ================= */
let mIconX='';const mIcon=t=>{if(mIconX){const r=mIconX;mIconX='';return r}t=String(t).toLowerCase();return/insentif/.test(t)?'💰':/milestone/.test(t)?'🚩':/fitur/.test(t)?'🧩':/task|checklist|report/.test(t)?'📝':/izin|cuti/.test(t)?'🌴':/pengguna|nama|link|qr/.test(t)?'👤':/bobot|adjust/.test(t)?'⚖️':/libur/.test(t)?'🎌':/lampiran/.test(t)?'📎':'✨'};
function modal(title,body,onSave,label='Simpan',noSave=false){
 $('#mm').innerHTML=`<div class="mbg" data-act="mclose"><div class="modal" data-stop="1"><div class="mh"><div class="mtt"><span class="mi">${mIcon(title)}</span><h2>${title}</h2></div><button class="x" data-act="xclose">×</button></div><form id="mf"><div class="mb">${body}<div class="merr" id="merr"></div></div><div class="mf"><button type="button" class="btn" data-act="xclose">${noSave?'Tutup':'Batal'}</button>${noSave?'':`<button class="btn p" type="submit" id="msv">${label}</button>`}</div></form></div></div>`;
 $('#mf').onsubmit=async e=>{e.preventDefault();const b=$('#msv');b.disabled=true;const t0=b.textContent;b.innerHTML='<span class="sp w"></span>Menyimpan…';$('#merr').textContent='';
  try{const r=await onSave(new FormData(e.target));if(r==='tetap')return;if(r!==false){$('#mm').innerHTML='';await refresh()}else{b.disabled=false;b.textContent=t0}}
  catch(er){if(er&&er.code==='AUTH'){fatal(er);return}b.disabled=false;b.textContent=t0;$('#merr').textContent=er.message;toast(er.message)}}}
const close=()=>{$('#mm').innerHTML=''};
function dlg(html,btns){return new Promise(res=>{const el=$('#cf');el.innerHTML=`<div class="mbg" style="z-index:80"><div class="modal" style="max-width:420px"><div class="mb">${html}</div><div class="mf">${btns.map((b,i)=>`<button class="btn ${b.k||''}" data-i="${i}">${b.t}</button>`).join('')}</div></div></div>`;
 el.onclick=e=>{const b=e.target.closest('button[data-i]');if(!b)return;const v=btns[+b.dataset.i];const f=el.querySelector('textarea');const val=f?f.value.trim():'';if(v.need&&!val){f.focus();f.style.borderColor='var(--red)';return}el.innerHTML='';res(v.v===true?(f?val:true):v.v)}})}
const confirmBox=(msg,ok='Ya, lanjut')=>dlg(`<p style="margin:4px 0;font-weight:600">${esc(msg)}</p>`,[{t:'Batal',v:false},{t:ok,k:'p',v:true}]);
const askNote=(title,label,required)=>dlg(`<p style="margin:4px 0 8px;font-weight:700">${esc(title)}</p><div class="ff"><label>${esc(label)}</label><textarea style="width:100%"></textarea></div>`,[{t:'Batal',v:null},{t:'Lanjut',k:'p',v:true,need:!!required}]);
const inp=(n,l,t='text',v='',x='')=>t==='month'?`<div class="ff"><label>${l}</label><input type="hidden" name="${n}" value="${esc(v)}"/>${monB(v||month,'data-inp="1"')}</div>`:`<div class="ff"><label>${l}</label><input name="${n}" type="${t}" value="${esc(v)}" ${x}/></div>`;
const sel=(n,l,o,v)=>`<div class="ff"><label>${l}</label><select name="${n}">${o.map(a=>{a=Array.isArray(a)?a:[a,a];return`<option value="${esc(a[0])}" ${a[0]===v?'selected':''}>${esc(a[1])}</option>`}).join('')}</select></div>`;
const ta=(n,l,v='')=>`<div class="ff w"><label>${l}</label><textarea name="${n}">${esc(v)}</textarea></div>`;
const isOth=id=>(S.nokpi||[]).includes(id),allMem=()=>S.users.filter(u=>u.role==='member'&&u.active!==false);
const members=()=>allMem().filter(u=>!isOth(u.id)),others=()=>allMem().filter(u=>isOth(u.id));   /* members() = Tim KPI; others() = Divisi lain (ikut ceklis, tidak dihitung KPI) */
async function act(fn){try{return await fn()}catch(e){fail(e);return false}}

/* ================= dashboard ================= */
function capGauge(v,TG,na){
 const CX=120,CY=120,R=100,P=(p,r=R)=>{const a=Math.PI*(1-p/100);return[CX+r*Math.cos(a),CY-r*Math.sin(a)]};
 const arc=(p0,p1,c,w,cap)=>{if(p1<=p0)return'';const[a,b]=P(p0),[x,y]=P(p1);return`<path d="M${a.toFixed(1)} ${b.toFixed(1)}A${R} ${R} 0 0 1 ${x.toFixed(1)} ${y.toFixed(1)}" fill="none" stroke="${c}" stroke-width="${w}" stroke-linecap="${cap||'round'}"/>`};
 const vv=Math.max(0,Math.min(100,v)),ok=v>=TG,col=ok?'#16a34a':v>=70?'#d97706':'#e11d48',g=ok?['#34d399','#16a34a']:v>=70?['#fcd34d','#d97706']:['#fb7185','#e11d48'];
 const[px,py]=P(vv),[ix,iy]=P(TG,R-15),[ox,oy]=P(TG,R+15),[lx,ly]=P(TG,R+27),lo=Math.min(70,TG-1);
 const need=Math.round((TG-v)*10)/10;
 return`<div class="gw"><svg viewBox="0 0 240 135"><defs><linearGradient id="cgq" x1="0" x2="1"><stop offset="0" stop-color="${g[0]}"/><stop offset="1" stop-color="${g[1]}"/></linearGradient></defs>${arc(0,lo-1,'#fde1e6',16,'butt')}${arc(lo+1,TG-1,'#fdecc6',16,'butt')}${arc(TG+1,100,'#c9f3da',16,'butt')}${arc(0,vv,'url(#cgq)',16)}<circle cx="${px.toFixed(1)}" cy="${py.toFixed(1)}" r="10" fill="#fff" stroke="${col}" stroke-width="5"/><line x1="${ix.toFixed(1)}" y1="${iy.toFixed(1)}" x2="${ox.toFixed(1)}" y2="${oy.toFixed(1)}" stroke="#1b2438" stroke-width="2.5" stroke-linecap="round"/><text x="${lx.toFixed(1)}" y="${ly.toFixed(1)}" font-size="9.5" font-weight="800" fill="#1b2438" text-anchor="middle">${TG}</text></svg><div class="v"><b style="color:${col}">${pt(v)}%</b><small>${pt(v)} / 100 poin${na?' · sementara':''}</small></div></div><div class="msg">${ok?'Target minimal sudah tercapai':`Butuh <b>${pt(need)} poin lagi</b> untuk mencapai target`}</div>`}
function vDash(){
 const k=K(),r=k.r,i=k.i,d=k.d,wts=k.weights||S.weights,ex=S.extras;
 const sn=snapF(),tot=k.total,tc=colr(tot);
 const gl=d.gl?Math.round((new Date(d.gl.planned)-new Date(TODAY))/864e5):null;
 const rows=k.rows.map((r,x)=>({name:k.items[x].s,w:r[2],cap:r[1],p:k.pts[x],dsm:k.items[x].k==='dsm'}));
 const stOf=x=>{if(x.cap==null)return['N/A','b-x','na'];if(x.dsm&&x.cap<95)return sn?['Tidak Tercapai','b-r','bad']:['On Progress','b-a','prog'];if(x.cap>=95)return['Tercapai','b-g','ok'];if(x.cap>=70)return['On Progress','b-a','prog'];return['Tidak Tercapai','b-r','bad']};
 const sts=rows.map(stOf),cnt=b=>sts.filter(s=>s[2]===b).length;
 const pm=new Date(+month.slice(0,4),+month.slice(5,7)-2,1),pk=pm.getFullYear()+'-'+String(pm.getMonth()+1).padStart(2,'0'),ps=S.snaps.find(x=>x.p===pk&&x.final),delta=ps?tot-ps.total:null;
 const sumW=rows.reduce((a,x)=>a+x.w,0);
 const TG=(S.policy&&S.policy.target)||85,adjB=k.sysTotal!=null&&Math.abs(tot-k.sysTotal)>=.05?`<div class="cgadj"><span class="badge b-v">✎ ${tot-k.sysTotal>0?'+':''}${Math.round((tot-k.sysTotal)*10)/10} dari sistem (adjustment atasan)</span></div>`:'';
 const gauge=capGauge(tot,TG,k.na)+adjB;
 const SR=[['#16a34a','#4ade80','#e3f6ea','#f6fcf8','✓','ok','TERCAPAI'],['#d97706','#fbbf24','#fff0d6','#fffaf2','!','prog','ON PROGRESS'],['#8a95ad','#c3cbdc','#f0f2f8','#fafbfe','✕','bad','TIDAK TERCAPAI']],NM=k.items.map(i=>i.s);
 const stat3=`<div class="cgs"><div class="cgt">STATUS INDIKATOR</div>${SR.map(x=>{const n=cnt(x[5]),nm=sts.map((q,ix)=>q[2]===x[5]?NM[ix]:null).filter(Boolean);return`<div class="sr" style="background:linear-gradient(90deg,${x[2]},${x[3]})"><div class="ic" style="background:linear-gradient(135deg,${x[1]},${x[0]});box-shadow:0 5px 12px ${x[0]}55">${x[4]}</div><div class="l"><div style="color:${x[0]}">${x[6]}</div><span>${nm.length?nm.join(' · '):'Tidak ada'}</span></div><b style="color:${n?'#1b2438':'#8a95ad'}">${n}</b></div>`}).join('')}${sts.some(q=>q[2]==='na')?'<div class="cgf">'+sts.map((q,ix)=>q[2]==='na'?NM[ix]:null).filter(Boolean).join(', ')+' belum dinilai (tidak dihitung)</div>':''}</div>`;
 const att=[],cur=month===TODAY.slice(0,7);
 const pend=S.leaves.filter(l=>l.status==='Pending').length;if(pend)att.push(['🌴','ic-v',pend+' pengajuan izin/cuti menunggu persetujuan',isA()?'Perlu diproses Admin':'Menunggu Admin','go-leave']);
 if(cur){const due=S.tasks.filter(t=>t.active&&sched(t,TODAY)&&hm()>=Dm.cutoffAt(t,TODAY)&&!cin(t.id,TODAY)&&!leaveOn(t.owner,TODAY,true)).length;if(due)att.push(['⏳','ic-r',due+' report lewat cutoff hari ini belum dicentang','Cek matriks reporting','go-rep'])}
 const nc=S.incentives.filter(x=>!x.calcAt&&x.calcDue>=TODAY).sort((a,b)=>a.calcDue.localeCompare(b.calcDue))[0];if(nc)att.push(['🧮','ic-a','Hitung '+nc.label+' · batas '+nice(nc.calcDue),'Belum selesai dihitung','go-inc']);
 const nl=S.incentives.filter(x=>!x.calcAt&&x.calcDue<TODAY)[0];if(nl)att.push(['⚠️','ic-r',nl.label+' lewat batas hitung ('+nice(nl.calcDue)+')','Belum selesai dihitung','go-inc']);
 const np=S.incentives.filter(x=>!x.paidAt&&x.payDue>=TODAY).sort((a,b)=>a.payDue.localeCompare(b.payDue))[0];if(np)att.push(['💸','ic-g','Cair '+np.label+' · target '+nice(np.payDue),'Belum cair','go-inc']);
 const nm=[...S.miles].filter(m=>m.status!=='Selesai'&&m.status!=='Dibatalkan').sort((a,b)=>a.planned.localeCompare(b.planned))[0];if(nm)att.push(['🚩','ic-b',nm.title+' · '+nice(nm.planned),d.late?d.late+' pekerjaan lewat deadline':'Milestone berikutnya','go-dsm']);
 const dot=c=>`<i style="background:${c}"></i>`;
 return`${sn?`<div class="call v" style="margin-bottom:12px">🔒 Periode ${monF(month)} sudah <b>ditutup</b> — angka KPI di bawah adalah snapshot beku (${niceT(sn.at)}).</div>`:''}<div class="dg1">
 <div class="card cg"><div class="cgg"><div class="cgt">CAPAIAN KPI</div>${gauge}</div>${stat3}</div>
 <div class="card"><div class="lbl" style="margin-bottom:6px">Informasi KPI periode</div>
  <div class="imob"><div class="ig"><div><span>Periode</span><b>${monF(month)}</b></div><div><span>Total bobot</span><b style="color:${sumW===100?'inherit':'var(--red)'}">${sumW} poin</b></div><div><span>Capaian</span><b>${pt(tot)} poin (${pt(tot)}%)</b></div><div><span>Vs periode lalu</span><b style="color:${delta==null?'var(--mut)':delta>=0?'var(--green)':'var(--red)'}">${delta==null?'—':(delta>=0?'▲ +':'▼ ')+pt(delta)+' poin'}</b></div></div><div class="ifoot"><span class="badge ${tot>=90?'b-g':tot>=70?'b-a':'b-r'}">${tot>=90?'On Track':tot>=70?'Perlu Dikejar':'Di Bawah Target'}</span><span class="hint">· ${sn?'Periode ditutup':'Periode masih berjalan'}</span></div></div>
  <div class="idesk"><div class="ir"><span>Periode</span><b>${monF(month)}</b></div>
  <div class="ir"><span>Total bobot</span><b style="color:${sumW===100?'inherit':'var(--red)'}">${sumW} poin</b></div>
  <div class="ir"><span>Capaian</span><b>${pt(tot)} poin (${pt(tot)}%)</b></div>
  <div class="ir"><span>Vs periode lalu</span><b style="color:${delta==null?'var(--mut)':delta>=0?'var(--green)':'var(--red)'}">${delta==null?'—':(delta>=0?'▲ +':'▼ ')+pt(delta)+' poin'}</b></div>
  <div class="ir"><span>Status periode</span><b>${sn?'Ditutup':'Masih berjalan'}</b></div>
  <div style="margin-top:8px"><span class="badge ${tot>=90?'b-g':tot>=70?'b-a':'b-r'}">${tot>=90?'On Track':tot>=70?'Perlu Dikejar':'Di Bawah Target'}</span></div></div></div></div>
 <div class="card mt"><div class="sec"><div><h2>Pencapaian per indikator KPI</h2><p>Poin = capaian % × bobot${isAtasan()&&!sn?' · ketuk tab ADJUST di samping kartu untuk menyesuaikan skor':''}</p></div><div class="ctl">${bt('Rincian KPI','go-kpi','s')}</div></div>
 <div class="kp2">${k.items.map((_,x)=>kCard(k,x,sn)).join('')}</div>${pot3(k)}
 <div class="ktot2"><span>Total · bobot ${sumW}%</span><b>${pt(tot)} / 100</b></div></div>
 <div class="g g3 mt">
 <div class="card">${sec('Perlu perhatian')}${att.length?att.map(a=>`<div class="att" data-act="${a[4]}">${ico(a[0],a[1],17)}<div><b>${esc(a[2])}</b><small>${esc(a[3])}</small></div><span class="ar">›</span></div>`).join(''):'<div class="empty">Semua aman ✅</div>'}</div>
 <div class="card rrc${rrOpen?' open':''}"><div class="rrh" data-act="rrtoggle">${sec('Rincian reporting','Bulan ini, hanya report rutin')}<span class="rrar">▾</span></div>
  <div class="rrb"><div class="rr">${dot('#2f6bf0')}Terjadwal<b>${r.el}</b></div><div class="rr">${dot('#17a34a')}Selesai<b>${r.done}</b></div><div class="rr">${dot('#17a34a')}Lolos (selesai, tanpa error/revisi)<b>${r.q}</b></div><div class="rr">${dot('#e8920c')}Terlambat (info, tidak mengurangi skor)<b>${r.late}</b></div><div class="rr">${dot('#dc3f55')}Error / revisi<b>${r.err}</b></div><div class="rr">${dot('#dc3f55')}Belum<b>${r.miss}</b></div><div class="rr">${dot('#6d5bd0')}Dikecualikan izin/cuti<b>${r.skip}</b></div><div class="rr">${dot('#e8920c')}Komplain belum diverifikasi<b>${r.cmpOpen}</b></div>
  <div style="border-top:1px solid var(--line);margin-top:8px;padding-top:8px" class="rr">${dot('#7a69da')}Task Tambahan selesai <span class="hint">(terpisah)</span><b>${ex.filter(e=>e.status==='Selesai').length}/${ex.length}</b></div></div></div>
 <div class="card">${sec('Reporting Tim Data')}${members().map(u=>{const s=repStats([u.id]);return`<div class="mrow">${av(u.name,30)}<b class="mn" title="${esc(u.name)}">${esc(u.name)}</b><div class="bar"><span style="width:${s.cap||0}%;background:${colr(s.cap)}"></span></div><span class="badge ${s.cap==null?'b-x':s.cap>=90?'b-g':s.cap>=75?'b-a':'b-r'}" style="min-width:48px;justify-content:center">${pct(s.cap)}</span></div>`}).join('')||'<div class="empty">Belum ada anggota tim.</div>'}</div></div>`}

/* ================= reporting ================= */
let cmode='line',mxSpan='wk',mxView='mx',mOff={},mxWk=null,mxWkM='';
const MC=[['#6366f1','#eef0ff'],['#ec4899','#fdeef6'],['#0ea5e9','#e8f6fd'],['#8b5cf6','#f3eeff'],['#0891b2','#e5f6f9'],['#d946ef','#fbeefe']];
const OC=[['#0d9488','#e6f8f5'],['#0891b2','#e5f6f9'],['#059669','#e6f7ee']];
const mcol=id=>{if(isOth(id)){const j=others().findIndex(u=>u.id===id);return OC[(j<0?0:j)%OC.length]}const i=members().findIndex(u=>u.id===id);return MC[(i<0?0:i)%MC.length]};
function repTabs(){const pend=S.leaves.filter(l=>l.status==='Pending').length;
 const t=[['mx','Checklist Harian','grid'],...(isV()?[]:[['master','Master Task','cl']]),['extra','Task Tambahan','plus'],['leave','Izin & Cuti','cal',pend],...(isM()?[['mine','Riwayat Saya','his']]:[])];
 return`<div class="rtb" style="--n:${t.length}">${t.map(x=>`<button class="${tab.rep===x[0]?'on':''}" data-rt="${x[0]}"><i>${svgI(x[2],18)}</i><span>${x[1]}</span>${x[3]?'<b class="rd"></b>':''}</button>`).join('')}</div>`}
function memberPick(){if(isM())return`<span class="badge b-b">👤 ${esc(S.me.name)}</span>`;
 const chip=u=>{const c=mcol(u.id),off=mOff[u.id];return`<button class="${off?'off':''}" data-act="mfl" data-id="${u.id}" style="${off?'':`border-color:${c[0]};background:${c[1]}`}"><i style="background:${c[0]}"></i>${esc(u.name)}</button>`};
 return`<div class="mfl">${members().map(chip).join('')}${others().length?`<em class="mfd">Divisi lain</em>${others().map(chip).join('')}`:''}</div>`}
function vRep(){if(isV()&&tab.rep==='master')tab.rep='mx';return`<div class="card">${repTabs()}${({mx:vMx,master:vMaster,extra:vExtra,leave:vLeave,mine:vMine})[tab.rep]()}</div>`}
const owners=()=>{if(isM())return[S.me.id];const am=allMem(),on=am.filter(u=>!mOff[u.id]);return on.length===am.length?null:on.map(u=>u.id)};
const visTasks=()=>{const ow=owners();return S.tasks.filter(t=>t.status!=='Disembunyikan'&&(!ow||ow.includes(t.owner))&&t.from<=month+'-31'&&(!t.to||t.to>=month+'-01'))};
const monOf=d=>Dm.addDays(d,-((dow(d)+6)%7));
function mxWeek(){if(mxWkM!==month||!mxWk){mxWkM=month;mxWk=monOf(month===TODAY.slice(0,7)?TODAY:month+'-01')}return mxWk}
const rstat=(k,ic,ci,lbl,val,vc,sub,bar)=>`<div class="rs ${k}"><div class="h">${ico(ic,ci,17)}<small>${lbl}</small></div><b style="color:${vc}">${val}</b><em>${sub}</em>${bar!=null?`<div class="rmb"><span style="width:${bar}%"></span></div>`:''}</div>`;
const isDaily=t=>{const s=t.sch;if(!s)return true;if(s.type==='dom'||t.cat==='Mingguan')return false;return(s.days||[]).length>=5};
const fqChip=t=>{const s=t.sch;if(!s||isDaily(t))return'';if(s.type==='dom')return`<span class="fq m">🗓 Tgl ${(s.dom||[]).join(' · ')}</span>`;return`<span class="fq s">📅 ${DORD.filter(x=>(s.days||[]).includes(x)).map(x=>DN[x]).join(' · ')}</span>`};
function vMx(){
 const ow=owners(),kOw=isM()||!ow?ow:ow.filter(id=>!isOth(id)),st=repStats(kOw),all=dates(month),tasks=visTasks().sort((a,b)=>a.owner.localeCompare(b.owner)||a.ord-b.ord);
 const kt=isM()?tasks:tasks.filter(t=>!isOth(t.owner)),hasOth=!isM()&&tasks.some(t=>isOth(t.owner));   /* total, statistik & grafik hanya Tim KPI */
 const cnt=d=>kt.filter(t=>cin(t.id,d)).length,tgt=d=>kt.filter(t=>sched(t,d)&&!leaveOn(t.owner,d,true)).length;
 const showDs=all.filter(d=>d<=TODAY),vals=showDs.map(cnt),tg=showDs.map(tgt);
 const leaveDays=all.reduce((n,d)=>n+S.users.filter(u=>u.role==='member'&&(isM()||!isOth(u.id))&&(!ow||ow.includes(u.id))&&leaveOn(u.id,d,true)).length,0);
 const closed=!!snapF();
 let h=closed?'<div class="call v" style="margin-bottom:12px">🔒 Periode ini sudah ditutup'+(isM()?'. Hubungi Admin untuk koreksi.':'.')+'</div>':'';
 h+=`<div class="rst">${rstat('s1','📋','ic-b','Terjadwal',st.el,'#2250c8','report rutin bulan ini')}${rstat('s2','✅','ic-g','Selesai',st.done,'#15803d',st.late+' telat · tidak dinilai',st.el?Math.round(st.done/st.el*100):0)}${rstat('s3','⏳','ic-r','Belum',st.miss,'#c8203f','lewat cutoff')}${rstat('s4','🌴','ic-v','Izin / Cuti',leaveDays,'#5b3fc4','hari bulan ini')}</div>`;
 h+=`<div class="card" style="box-shadow:none;margin-bottom:14px">${sec('Report rutin selesai per tanggal','Ketuk batang / titik untuk detail',`<div class="seg"><button class="${cmode==='bar'?'on':''}" data-act="cmode" data-v="bar">Batang</button><button class="${cmode==='line'?'on':''}" data-act="cmode" data-v="line">Garis</button></div>`)}${chart(showDs,vals,tg)}</div>`;
 h+=`<div class="mdl"><div class="seg"><button class="${mxView==='mx'?'on':''}" data-act="mview" data-v="mx">Matriks</button><button class="${mxView==='tim'?'on':''}" data-act="mview" data-v="tim">Per Tim</button></div>${mxView==='mx'?`<div class="seg"><button class="${mxSpan==='wk'?'on':''}" data-act="mspan" data-v="wk">Minggu</button><button class="${mxSpan==='mo'?'on':''}" data-act="mspan" data-v="mo">Sebulan</button></div>`:''}${isV()?ro():''}${bt('⬇ CSV','exp','s','data-k="routine"')}</div>`;
 h+=memberPick();
 if(mxView==='tim')return h+vTim(ow,st);
 let ds=all;
 if(mxSpan==='wk'){const w0=mxWeek();ds=[0,1,2,3,4,5,6].map(i=>Dm.addDays(w0,i)).filter(d=>d.slice(0,7)===month);
  const a=ds[0]||month+'-01',b=ds[ds.length-1]||a;
  h+=`<div class="wkn"><b>${nice(a)} – ${nice(b)}</b><div><button data-act="wkp" data-v="-1" ${monOf(month+'-01')>=w0?'disabled':''}>‹</button><button data-act="wkp" data-v="1" ${Dm.addDays(w0,7)>month+'-'+Dm.pad(Dm.dim(month))?'disabled':''}>›</button></div></div>`}
 const ncol=ds.length+1;
 h+=`<div class="mx-wrap" id="mxw"><table class="mx mx2 ${mxSpan}"><thead><tr><th class="nm">Nama report</th>${ds.map(d=>`<th class="${d===TODAY?'td':''} ${[0,6].includes(dow(d))?'we':''} ${dow(d)===0?'sun':''}"><button class="dbtn" data-act="day" data-d="${d}"><small>${DN[dow(d)]}</small><b>${+d.slice(8)}</b></button></th>`).join('')}</tr></thead><tbody>`;
 const trow=(t,c)=>`<tr class="rrow" style="background:${c[1]}66"><td class="nm" data-act="tinfo" data-id="${t.id}" style="border-left:3px solid ${c[0]};background:${c[1]}" title="${esc(t.name)} — klik untuk detail"><span class="nt">${esc(t.name)}${t.active?'':' <span class="badge b-x">nonaktif</span>'}</span>${fqChip(t)}</td>${ds.map(d=>cell(t,d)).join('')}</tr>`;
 const owIds=[...new Set(tasks.map(t=>t.owner))].sort((a,b)=>(isOth(a)&&!isM()?1:0)-(isOth(b)&&!isM()?1:0));
 h+=owIds.map(o=>{const c=mcol(o),rs=tasks.filter(t=>t.owner===o),hr=rs.filter(isDaily),ot=rs.filter(t=>!isDaily(t)),nm=uname(o);
  const sg=(l)=>`<tr class="sgr" style="--sb:${c[1]};--sc:${c[0]}"><td class="nm"><span>${l}</span></td><td colspan="${ds.length}"></td></tr>`;
  return`<tr class="ghr"><td class="nm" style="background:${c[0]}"><i>${esc(nm.slice(0,2).toUpperCase())}</i>${esc(nm)}<span>${rs.length} report${isOth(o)&&!isM()?' · <b class="dlt">DIVISI LAIN</b> tidak masuk KPI':''}</span></td><td colspan="${ds.length}" style="background:${c[0]}"></td></tr>`+(hr.length?sg('Harian')+hr.map(t=>trow(t,c)).join(''):'')+(ot.length?sg('Hari tertentu')+ot.map(t=>trow(t,c)).join(''):'')}).join('')||`<tr><td class="nm empty" colspan="${ncol}">Belum ada master task. Buat dulu di tab Master Task.</td></tr>`;
 h+=`<tr class="tot"><td class="nm">TOTAL RUTIN SELESAI</td>${ds.map(d=>{const n=cnt(d);return`<td class="${d===TODAY?'td':''}">${d>TODAY||(!n&&([0,6].includes(dow(d))||!tgt(d)))?'':n}</td>`}).join('')}</tr></tbody></table></div>`;
 h+=`<div class="legend"><span><i style="background:var(--green)"></i>Tepat waktu</span><span><i style="background:var(--amber)"></i>Terlambat</span><span><i style="background:var(--red)"></i>Error/revisi</span><span><i class="lmi"></i>Belum dicentang</span><span><span class="lv">IZ</span> Izin</span><span><span class="lv">CT</span> Cuti</span><span><span class="lv p">?</span> Pengajuan pending</span><span><span class="dash">—</span> Tidak dijadwalkan (diarsir)</span></div>`+(hasOth?'<div class="hint" style="margin-top:8px">ⓘ Total rutin, statistik, dan grafik hanya menghitung Tim KPI. Divisi lain dipantau terpisah dan tidak masuk hitungan KPI.</div>':'');
 return h}
function dayState(u,d){const ts=S.tasks.filter(t=>t.owner===u&&t.status!=='Disembunyikan'&&sched(t,d)&&!leaveOn(u,d,true));if(!ts.length)return'no';if(d>TODAY)return'fu';let lt=0,er=0,mi=0;ts.forEach(t=>{const c=cin(t.id,d);if(!c){if(d<TODAY)mi++;return}const s=stat(c);if(s==='late')lt++;else if(s!=='ok')er++});return er?'er':mi?'mi':lt?'lt':(d===TODAY&&ts.some(t=>!cin(t.id,d))?'fu':'ok')}
function vTim(ow,st){
 const ds=dates(month),us=(isM()?allMem():members()).filter(u=>!ow||ow.includes(u.id));
 return`<div class="rgc"><div style="flex:1"><small>TIM DATA · ${monF(month).toUpperCase()}</small><div class="big">${st.done} <span>/ ${st.el} selesai</span></div></div><div class="rt">${st.cap==null?'N/A':Math.round(st.cap)+'% lengkap'}<br>${st.late} telat · ${st.miss} belum</div></div>
 <div class="lgd"><span><i style="background:#4ade80"></i>Lengkap</span><span><i style="background:#fbbf24"></i>Ada telat</span><span><i style="background:#f87171"></i>Error/revisi</span><span><i class="lmi"></i>Belum dicentang</span></div>
 <div class="tmg">${us.map(u=>{const s=repStats([u.id]),c=mcol(u.id);return`<div class="rcd" style="background:${c[1]};border-color:${c[0]}33;box-shadow:inset 4px 0 0 ${c[0]},0 3px 12px #2a3a6a0d"><div class="t"><div class="avm" style="background:${c[0]}">${esc(u.name.slice(0,2).toUpperCase())}</div><div><b>${esc(u.name)}</b><small>${s.done} selesai</small></div><div class="pc" style="color:${s.cap==null?'#8a95ad':s.cap>=95?'#15803d':'#a85d00'}">${s.cap==null?'N/A':Math.round(s.cap)+'%'}</div></div><div class="hm">${ds.map(d=>`<i class="${dayState(u.id,d)}${d===TODAY?' td':''}" data-act="day" data-d="${d}" data-u="${u.id}">${+d.slice(8)}</i>`).join('')}</div><div class="chips"><span style="background:#e3f6ea;color:#15803d">✓ ${s.done}</span><span style="background:#fff0dc;color:#a85d00">⏱ ${s.late} telat</span><span style="background:#ffe9ee;color:#c8203f">✕ ${s.err} error</span><span style="background:#eef1f8;color:#5b6784">○ ${s.miss} belum</span></div></div>`}).join('')||'<div class="empty">Belum ada anggota tim.</div>'}</div>`}
function cell(t,d){
 const we=([0,6].includes(dow(d))?'we':'')+(dow(d)===0?' sun':''),td=d===TODAY?'td':'',w=`class="${we} ${td}"`;
 if(!sched(t,d))return`<td class="${we} ${td} ns"><span class="dash">—</span></td>`;
 const c=cin(t.id,d),lv=leaveOn(t.owner,d,true);
 if(c){const s=stat(c);return`<td ${w}><button class="ck ${s==='ok'?'ok':s==='late'?'lt':'er'}" title="Jam klik ${c.checkedAt.slice(11,16)} · klik untuk detail" data-act="cin" data-id="${c.id}">✓</button></td>`}
 if(pending.has(t.id+d))return`<td ${w}><button class="ck sv" disabled title="Menyimpan…">…</button></td>`;
 if(lv)return`<td ${w}><span class="lv">${lv.type==='Cuti'?'CT':'IZ'}</span></td>`;
 const pd=leaveOn(t.owner,d,false);if(pd)return`<td ${w}><span class="lv p" title="Pending">?</span></td>`;
 if(d>TODAY)return`<td ${w}><span class="dash">·</span></td>`;
 const can=isA()||(isM()&&t.owner===S.me.id);
 return`<td ${w}><button class="ck${d<TODAY?' mi':''}" ${can?'':'disabled'} data-act="chk" data-t="${t.id}" data-d="${d}" title="${can?'Centang':'Tidak ada akses'}"></button></td>`}
function chart(ds,vals,tg){
 if(!ds.length)return'<div class="empty">Belum ada tanggal berjalan.</div>';
 const n=ds.length,W=Math.max(300,n*44+30),H=176,B=28,T0=24,base=H-B,mx=Math.max(5,Math.ceil(Math.max(...vals,...tg,1)/5)*5),Y=v=>base-(base-T0)*v/mx,X=i=>24+i*44,last=n-1;
 let g='';
 if(cmode==='bar')g=ds.map((d,i)=>{const v=vals[i],T=tg[i],lt=i===last;return`<g class="pt" data-act="day" data-d="${d}"><rect x="${X(i)-20}" y="0" width="40" height="${H}" fill="transparent"/><rect x="${X(i)-13}" y="${Y(T)}" width="26" height="${base-Y(T)}" rx="7" fill="#eef1f8"/><rect x="${X(i)-13}" y="${Y(v)}" width="26" height="${Math.max(0,base-Y(v))}" rx="7" fill="${lt?'url(#gb)':'#9db8f7'}"/><text x="${X(i)}" y="${Y(Math.max(v,T))-6}" font-size="11" font-weight="800" fill="${lt?'#2250c8':'#3a4766'}" text-anchor="middle">${v}</text></g>`}).join('');
 else{const pts=vals.map((v,i)=>X(i)+','+Y(v)).join(' ');g=`<polygon points="${X(0)},${base} ${pts} ${X(last)},${base}" fill="url(#ga)"/><polyline points="${tg.map((v,i)=>X(i)+','+Y(v)).join(' ')}" fill="none" stroke="#c3cce2" stroke-width="1.6" stroke-dasharray="4 4"/><polyline points="${pts}" fill="none" stroke="#4f6df0" stroke-width="2.5" stroke-linejoin="round"/>${ds.map((d,i)=>`<g class="pt" data-act="day" data-d="${d}"><rect x="${X(i)-20}" y="0" width="40" height="${H}" fill="transparent"/><circle class="dot" cx="${X(i)}" cy="${Y(vals[i])}" r="4" fill="#fff" stroke="#4f6df0" stroke-width="2"/><text x="${X(i)}" y="${Y(vals[i])-10}" font-size="11" font-weight="800" fill="#3a4766" text-anchor="middle">${vals[i]}</text></g>`).join('')}`}
 const lb=ds.map((d,i)=>`<text x="${X(i)}" y="${H-8}" font-size="10.5" font-weight="${i===last?800:600}" fill="${i===last?'#2250c8':'#8a95ad'}" text-anchor="middle">${+d.slice(8)}</text>`).join('');
 return`<div class="chart" id="chs"><svg width="${W}" height="${H}" viewBox="0 0 ${W} ${H}"><defs><linearGradient id="gb" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#3b82f6"/><stop offset="1" stop-color="#6366f1"/></linearGradient><linearGradient id="ga" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#6366f1" stop-opacity=".3"/><stop offset="1" stop-color="#6366f1" stop-opacity="0"/></linearGradient></defs><line x1="10" x2="${W}" y1="${base}" y2="${base}" stroke="#e8edf6"/>${g}${lb}</svg></div><div class="legend"><span><i style="background:#9db8f7"></i>Selesai</span><span><i style="background:#eef1f8;border:1px solid #d6dcec"></i>Target rutin</span><span><i style="background:#3b82f6"></i>Hari ini</span></div>`}

/* --- check / detail --- */
async function doChk(tid,date){
 const key=tid+date;if(pending.has(key))return;pending.add(key);shell();
 let backdated=null;
 try{const r=await call('checkin.add',{taskId:tid,date});S.checkins.push(r.checkin);toast('✓ Tersimpan. Jam klik '+r.checkin.checkedAt.slice(11,16)+' WIB');if(r.backdated)backdated=r.checkin.id}
 catch(e){fail(e)}
 finally{pending.delete(key);shell()}
 if(backdated)openCin(backdated,true)}
function openCin(id,hintSusulan){
 const c=S.checkins.find(x=>x.id===id);if(!c)return;
 const t=S.tasks.find(x=>x.id===c.task),cut=Dm.cutoffAt(t,c.date),s=stat(c),w=(isA()||(isM()&&c.owner===S.me.id))&&!(isM()&&snapF());
 const bd=s==='ok'?'<span class="badge b-g">Tepat waktu</span>':s==='late'?`<span class="badge b-a">Terlambat ${mins(c.actualAt,c.date+'T'+cut)} mnt</span>`:'<span class="badge b-r">Error/revisi</span>';
 const cmpFlag=Dm.cmpOpen(c)?'<span class="badge b-a">Komplain terbuka</span>':'';
 const body=`${hintSusulan?'<div class="call w" style="margin-bottom:12px">Kamu mencentang tanggal yang sudah lewat. Atur <b>jam aktual</b> report yang sebenarnya, lalu Simpan.</div>':''}<div class="fg">
 <div class="ff"><label>Report</label><div class="lock">${esc(t.name)} · ${esc(uname(c.owner))}</div></div><div class="ff"><label>Untuk tanggal · cutoff</label><div class="lock">${nice(c.date)} · ${cut}</div></div>
 <div class="ff"><label>Jam checklist (server, terkunci)</label><div class="lock">🔒 ${niceT(c.checkedAt)}</div></div>
 ${w?inp('actual','Jam aktual report (boleh direvisi)','datetime-local',c.actualAt,`max="${NOW()}" required`):`<div class="ff"><label>Jam aktual report</label><div class="lock">${niceT(c.actualAt)}</div></div>`}
 <div class="ff"><label>Status</label><div>${bd} ${cmpFlag} ${susulan(c)?'<span class="badge b-v">Input susulan</span>':''} ${c.edited?'<span class="badge b-x">Jam direvisi</span>':''}</div></div>
 ${w?`<div class="ff"><label>Catatan ubah jam (opsional)</label><input name="reason" placeholder="Boleh dikosongkan"/></div>`:'<div></div>'}
 ${w?sel('cmp','Komplain',[['0','Tidak ada'],['1','Ada komplain']],c.cmp?'1':'0')+sel('err','Error terverifikasi',[['0','Tidak'],['1','Ya']],c.err?'1':'0')+sel('rev','Revisi / kirim ulang',[['0','Tidak'],['1','Ya']],c.rev?'1':'0')+(isA()?sel('cmpRes','Status komplain',[['','—'],['Terbuka','Terbuka'],['Selesai','Selesai (terverifikasi)']],c.cmpRes||''):'<div></div>'):''}
 ${w?ta('note','Catatan',c.note):`<div class="ff w"><label>Catatan</label><div class="lock">${esc(c.note||'—')}</div></div>`}</div>
 <div class="hint" style="margin-top:10px">ⓘ Hanya error / revisi yang menurunkan skor. Komplain tampil sebagai risiko.${isM()?' Tanda error/revisi hanya bisa dihapus Admin.':''}</div>
 <div style="margin-top:12px"><div class="lbl">Riwayat perubahan jam</div>${(c.hist||[]).length?c.hist.map(h=>`<div class="hist"><b>${esc(h.by)}</b> · ${niceT(h.at)}<br>${niceT(h.old)} → ${niceT(h.nw)}<br><span class="hint">${esc(h.why)}</span></div>`).join(''):'<div class="hint">Belum ada revisi jam.</div>'}</div>
 ${w?`<div style="margin-top:12px">${bt('Batalkan checklist (void)','void','d s',`data-id="${c.id}"`)}</div>`:''}`;
 modal('Detail checklist',body,async f=>{
  const na=f.get('actual');if(!na)throw new Error('Jam aktual wajib diisi.');
  const r=await call('checkin.update',{id:c.id,actualAt:na,reason:f.get('reason')||'',cmp:f.get('cmp')==='1',err:f.get('err')==='1',rev:f.get('rev')==='1',note:f.get('note')||'',cmpRes:f.get('cmpRes')||''});
  Object.assign(c,r.checkin);toast('Tersimpan. Jam checklist asli tidak berubah.')},'Simpan',!w)}
function openDay(date,only){
 const ow=only?[only]:owners(),tasks=S.tasks.filter(t=>(!ow||ow.includes(t.owner))&&sched(t,date)).sort((a,b)=>Dm.cutoffAt(a,date).localeCompare(Dm.cutoffAt(b,date))||a.owner.localeCompare(b.owner));
 const rows=tasks.map(t=>{const c=cin(t.id,date),lv=leaveOn(t.owner,date,true),cut=Dm.cutoffAt(t,date);let st,tm='—',cl='—';
  if(lv)st=`<span class="lv">${lv.type==='Cuti'?'CT':'IZ'}</span>`;
  else if(c){const s=stat(c);st=s==='ok'?'<span class="badge b-g">Tepat</span>':s==='late'?`<span class="badge b-a">Telat ${mins(c.actualAt,date+'T'+cut)} mnt</span>`:'<span class="badge b-r">Error/revisi</span>';tm=c.actualAt.slice(11,16);cl=c.checkedAt.slice(11,16)+(susulan(c)?' · susulan':'')}
  else st=date>TODAY?'<span class="badge b-x">Belum waktunya</span>':'<span class="badge b-x">Belum</span>';
  return`<tr><td><b>${esc(t.name)}</b>${!ow||ow.length>1?`<div class="hint">${esc(uname(t.owner))}</div>`:''}</td><td>${cut}</td><td>${st}</td><td><b>${tm}</b></td><td>${cl}</td><td>${c?`<button class="link" data-act="cin" data-id="${c.id}">Detail</button>`:''}</td></tr>`}).join('');
 modal('Detail report — '+nice(date)+(only?' · '+esc(uname(only)):''),`<div class="tw"><table class="t"><thead><tr><th>Report</th><th>Cutoff</th><th>Status</th><th>Jam aktual</th><th>Jam checklist</th><th></th></tr></thead><tbody>${rows||'<tr><td colspan="6" class="empty">0 report terjadwal pada tanggal ini.</td></tr>'}</tbody></table></div>`,()=>true,'',true)}
async function doVoid(id){
 const c=S.checkins.find(x=>x.id===id);if(!c)return;
 if(!await confirmBox('Batalkan checklist ini? Riwayatnya tetap tersimpan di audit.','Ya, batalkan'))return;
 await act(async()=>{await call('checkin.void',{id});S.checkins=S.checkins.filter(x=>x.id!==id);close();shell();toast('Checklist di-void. Riwayat tetap tersimpan.')})}

/* --- master task --- */
const DN=['Min','Sen','Sel','Rab','Kam','Jum','Sab'];
const DORD=[1,2,3,4,5,6,0];
function schChip(t){const s=t.sch;if(!s)return'';
 if(s.type==='dom')return`<span class="sch w">Tgl ${(s.dom||[]).join(',')}</span>`;
 const ds=DORD.filter(x=>(s.days||[]).includes(x));
 if(t.cat==='Mingguan')return`<span class="sch w">Mingguan · ${ds.map(x=>DN[x]).join(' · ')}</span>`;
 if(ds.length>=6)return`<span class="sch h">Harian</span>`;
 const idx=ds.map(x=>DORD.indexOf(x)),run=ds.length>=3&&idx.every((v,i)=>i===0||v===idx[i-1]+1);
 if(run)return`<span class="sch h">${DN[ds[0]]}–${DN[ds[ds.length-1]]}</span>`;
 return`<span class="sch w">${ds.map(x=>DN[x]).join(' · ')}</span>`}
const schText=s=>!s?'—':s.type==='dom'?'Tgl '+(s.dom||[]).join(', '):(s.days||[]).map(d=>DN[d]).join(', ');
let msort={k:'owner',d:1};
function vMaster(){
 const ow=owners(),SK={name:t=>t.name,owner:t=>uname(t.owner),cat:t=>t.cat,sch:t=>schText(t.sch),cutoff:t=>t.cutoff,from:t=>t.from||'',status:t=>t.status},sk=SK[msort.k]||SK.owner;
 const list=S.tasks.filter(t=>!ow||ow.includes(t.owner)).sort((a,b)=>msort.d*String(sk(a)).localeCompare(String(sk(b)),'id',{numeric:true,sensitivity:'base'})||uname(a.owner).localeCompare(uname(b.owner))||a.ord-b.ord);
 const th=(k,l)=>`<th class="sr${msort.k===k?' on':''}" data-act="msort" data-k="${k}" title="Klik untuk mengurutkan">${l}<span class="ar">${msort.k===k?(msort.d>0?'▲':'▼'):'↕'}</span></th>`;
 return sec('Master task rutin','Daftar report rutin per anggota',`${memberPick()}${isV()?ro():bt('+ Tambah task','task','p')}`)+
 `<div class="tw"><table class="t"><thead><tr>${th('name','Report')}${th('owner','Anggota')}${th('cat','Kategori')}${th('sch','Jadwal')}${th('cutoff','Cutoff')}${th('from','Aktif')}${th('status','Status')}<th></th></tr></thead><tbody>${list.map(t=>`<tr><td><b>${esc(t.name)}</b>${t.versions&&t.versions.length>1?` <span class="badge b-x" title="Jadwal/cutoff pernah berubah (ber-versi)">${t.versions.length} versi</span>`:''}</td><td><span class="who">${av(uname(t.owner),26)}${esc(uname(t.owner))}</span></td><td>${esc(t.cat)}</td><td>${schText(t.sch)}</td><td>${t.cutoff}</td><td>${nice(t.from)}${t.to?' → '+nice(t.to):''}</td><td>${t.status==='Disembunyikan'?`<span class="badge b-x">Disembunyikan</span>`:t.status==='Nonaktif'&&t.active?`<span class="badge b-a" title="Masih dihitung sampai ${nice(t.to)}">Nonaktif mulai ${nice(Dm.addDays(t.to,1))}</span>`:`<span class="badge ${t.active?'b-g':'b-x'}" ${!t.active&&t.to?`title="Tidak dihitung sejak ${nice(Dm.addDays(t.to,1))}"`:''}>${t.active?'Aktif':'Nonaktif'}</span>`}</td><td>${isV()?'':`${t.status==='Disembunyikan'?`<button class="link" data-act="tshow" data-id="${t.id}">Tampilkan</button>`:`<button class="link" data-act="task" data-id="${t.id}">Edit</button> <button class="link mut2" data-act="thide" data-id="${t.id}">Sembunyikan</button>`} <button class="link dng" data-act="tdel" data-id="${t.id}">Hapus</button>`}</td></tr>`).join('')||'<tr><td colspan="8" class="empty">Belum ada task. Klik “+ Tambah task”.</td></tr>'}</tbody></table></div>`}
async function hideTask(id){const t=S.tasks.find(x=>x.id===id);if(!t)return;
 if(!await confirmBox(`Sembunyikan "${t.name}"? Selama disembunyikan, task ini tidak muncul di matriks/dashboard dan tidak ikut hitungan sama sekali (termasuk bulan yang belum ditutup). Datanya tidak hilang — bisa ditampilkan lagi kapan saja.`,'Ya, sembunyikan'))return;
 await act(async()=>{await call('task.hide',{id});await refresh();toast('Task disembunyikan.')})}
function showTask(id){const t=S.tasks.find(x=>x.id===id);if(!t)return;const g=(t.gaps||[]).slice(-1)[0]||{};
 modal('Tampilkan lagi — '+esc(t.name),`<div class="fg">${inp('from','Dihitung lagi mulai tanggal','date',TODAY,`min="${g.from||''}" max="${TODAY}" required`)}</div><div class="hint" style="margin-top:8px">ⓘ Disembunyikan sejak ${nice(g.from||TODAY)}. Periode sejak itu sampai sehari sebelum tanggal di atas <b>tidak dihitung</b> (tidak jadi "belum dicentang"). Riwayat sebelum disembunyikan kembali ikut dihitung.</div>`,
 async f=>{await call('task.show',{id,from:f.get('from')});toast('Task ditampilkan kembali.')},'Tampilkan')}
async function delTask(id){const t=S.tasks.find(x=>x.id===id);if(!t)return;
 if(!await confirmBox(`Hapus master task "${t.name}"? Task ini hilang dari matriks & tidak ikut KPI sama sekali, termasuk bulan-bulan sebelumnya yang belum ditutup. Tidak bisa dibatalkan dari aplikasi. Kalau cuma mau berhenti dihitung mulai tanggal tertentu, pakai Edit → Nonaktif.`,'Ya, hapus'))return;
 await act(async()=>{await call('task.delete',{id});await refresh();toast('Master task dihapus.')})}
async function delMs(id){const m=S.miles.find(x=>x.id===id);if(!m)return;
 if(!await confirmBox(`Hapus milestone "${m.title}"${m.gl?' (milestone Go Live utama)':''}? Hilang dari timeline dan hitungan DSM. Tercatat di audit.`,'Ya, hapus'))return;
 await act(async()=>{await call('ms.delete',{id});toast('Milestone dihapus.')})}
async function delFt(id){const f=S.feats.find(x=>x.id===id);if(!f)return;
 if(!await confirmBox(`Hapus pekerjaan "${f.name}"? Hilang dari daftar dan progres DSM. Tercatat di audit.`,'Ya, hapus'))return;
 await act(async()=>{await call('ft.delete',{id});toast('Pekerjaan dihapus.')})}
function openTaskInfo(id){
 const t=S.tasks.find(x=>x.id===id);if(!t)return;
 const st={...ST(),tasks:[t]},r=Dm.repStats(st,null);
 const cut=Dm.cutoffAt(t,TODAY<month+'-01'?month+'-01':TODAY>month+'-31'?month+'-28':TODAY);
 modal(esc(t.name),`<div class="kv2"><span>Pemilik</span><b>${esc(uname(t.owner))}</b><span>Jadwal</span><b>${schText(t.sch)}</b><span>Cutoff</span><b>${cut}</b><span>Bulan ini</span><b>${r.done} dari ${r.el} selesai${r.late?` · <span class="badge b-a">${r.late} telat</span>`:''}${r.err?` · <span class="badge b-r">${r.err} error/revisi</span>`:''}</b>${t.active?'':'<span>Status</span><b>Nonaktif</b>'}</div>`,()=>{},'',true)}
function openTask(id){
 const t=S.tasks.find(x=>x.id===id),own=t?.owner||(isM()?S.me.id:(fMember==='all'?(members()[0]||{}).id:fMember));
 if(!own)return toast('Belum ada anggota tim. Tambah dulu di Pengaturan > Manajemen Link.');
 const sc=t?.sch||{type:'dow',days:[1,2,3,4,5]};
 modal(t?'Edit master task':'Tambah master task rutin',`<div class="fg">${isA()&&!t?sel('owner','Anggota',allMem().map(u=>[u.id,u.name+(isOth(u.id)?' (Divisi lain)':'')]),own):`<input type="hidden" name="owner" value="${own}"/>`}${inp('name','Nama report','text',t?.name||'','required maxlength="100"')}${sel('cat','Kategori',['Harian','Reguler','Mingguan'],t?.cat||'Harian')}${inp('cutoff','Cutoff (WIB)','time',t?.cutoff||'09:00','required')}${t?`<div class="ff"><label>Aktif sejak</label><div class="lock">${nice(t.from)}</div></div><input type="hidden" name="from" value="${t.from}"/>`:inp('from','Aktif sejak','date',TODAY,'required')}${t?sel('status','Status',[['Aktif','Aktif'],['Nonaktif','Nonaktif']],t?.status||'Aktif'):''}${t?`<div class="ff" id="offbox" style="${(t?.status||'Aktif')==='Nonaktif'?'':'display:none'}"><label>Nonaktif mulai tanggal</label><input type="date" name="offFrom" value="${t&&t.to?Dm.addDays(t.to,1):TODAY}"/><div class="hint">Mulai tanggal ini report tidak lagi dihitung (tanggal ini ikut tidak dihitung). Riwayat sebelum tanggal ini tetap.</div></div>`:''}
 ${sel('stype','Pola jadwal',[['dow','Hari dalam minggu'],['dom','Tanggal tertentu dalam bulan']],sc.type)}${t?inp('effFrom','Perubahan jadwal/cutoff berlaku mulai','date',TODAY):''}
 <div class="ff w" id="dowbox"><label>Hari wajib</label><div class="hr5">${DN.map((d,i)=>`<label><input type="checkbox" name="d${i}" ${(sc.type==='dow'?sc.days:[1,2,3,4,5]).includes(i)?'checked':''}/> ${d}</label>`).join('')}</div></div>
 <div class="ff w"><label>…atau tanggal dalam bulan (pisah koma, mis. 1, 15, 28) — dipakai jika pola “Tanggal tertentu”</label><input name="dom" value="${esc((sc.type==='dom'?sc.dom:[]).join(', '))}" placeholder="1, 15"/></div>
 ${ta('desc','Deskripsi (opsional)',t?.desc||'')}</div>
 ${t?'<div class="hint" style="margin-top:8px">ⓘ Ubah jadwal/cutoff hanya berlaku mulai tanggal efektif; riwayat sebelumnya tidak berubah.</div>':''}`,
 async f=>{const type=f.get('stype');const sch=type==='dom'?{type:'dom',dom:String(f.get('dom')).split(/[,\s]+/).filter(Boolean).map(Number)}:{type:'dow',days:[0,1,2,3,4,5,6].filter(i=>f.get('d'+i))};
  await call('task.save',{id:t?.id,owner:f.get('owner'),name:f.get('name'),cat:f.get('cat'),cutoff:f.get('cutoff'),from:f.get('from'),offFrom:f.get('offFrom')||'',status:f.get('status'),sch,effFrom:f.get('effFrom')||'',desc:f.get('desc')});toast('Master task tersimpan.')})}

/* --- task tambahan --- */
function vExtra(){
 const ow=owners(),list=S.extras.filter(e=>(!ow||ow.includes(e.owner))).sort((a,b)=>b.date.localeCompare(a.date)),ds=dates(month).filter(d=>d<=TODAY),vals=ds.map(d=>list.filter(e=>e.date===d&&e.status==='Selesai').length),mx=Math.max(2,...vals);
 return`<div class="g g3" style="margin-bottom:14px">${statc('🧩','ic-v','Total task',list.length,'Terpisah dari matriks & skor')}${statc('✅','ic-g','Selesai',list.filter(e=>e.status==='Selesai').length)}${statc('⏳','ic-a','Berjalan',list.filter(e=>e.status!=='Selesai').length)}</div>
 <div class="card" style="box-shadow:none;margin-bottom:14px">${sec('Task Tambahan per Hari','Selesai per tanggal (grafik sendiri)')}<div class="chart"><svg width="${Math.max(640,ds.length*34)}" height="92">${ds.map((d,i)=>{const h=vals[i]/mx*52;return`<rect x="${14+i*34}" y="${64-h}" width="20" height="${Math.max(h,2)}" rx="4" fill="${vals[i]?'#7a69da':'#e4e8f2'}"/><text x="${24+i*34}" y="82" font-size="10" fill="#8a95aa" text-anchor="middle">${+d.slice(8)}</text>${vals[i]?`<text x="${24+i*34}" y="${58-h}" font-size="10" font-weight="800" fill="#4f3fa5" text-anchor="middle">${vals[i]}</text>`:''}`}).join('')}</svg></div></div>
 ${sec('Daftar Task Tambahan','',`${memberPick()}${bt('⬇ CSV','exp','s','data-k="extra"')}${isV()?ro():bt('+ Tambah task','extra','p')}`)}
 <div class="tw"><table class="t"><thead><tr><th>Tanggal</th><th>Anggota</th><th>Judul</th><th>Prioritas</th><th>Status</th><th>Selesai pada</th><th>Lampiran</th><th></th></tr></thead><tbody>${list.map(e=>`<tr><td>${nice(e.date)}</td><td><span class="who">${av(uname(e.owner),26)}${esc(uname(e.owner))}</span></td><td><b>${esc(e.title)}</b></td><td>${e.prio}</td><td><span class="badge ${e.status==='Selesai'?'b-g':e.status==='Proses'?'b-a':'b-x'}">${e.status}</span></td><td>${e.doneAt?e.doneAt.slice(11,16):'—'}</td><td>${attChips('extra',e.id,isA()||(isM()&&e.owner===S.me.id))}</td><td>${isV()||(isM()&&e.owner!==S.me.id)?'':`<button class="link" data-act="extra" data-id="${e.id}">Edit</button>`}</td></tr>`).join('')||'<tr><td colspan="8" class="empty">Belum ada task tambahan pada periode ini.</td></tr>'}</tbody></table></div>`}
function openExtra(id){
 const e=S.extras.find(x=>x.id===id),own=e?.owner||(isM()?S.me.id:(fMember==='all'?(members()[0]||{}).id:fMember));
 if(!own)return toast('Belum ada anggota tim.');
 modal(e?'Edit Task Tambahan':'Tambah Task Tambahan',`<div class="fg">${isA()&&!e?sel('owner','Anggota',allMem().map(u=>[u.id,u.name+(isOth(u.id)?' (Divisi lain)':'')]),own):`<input type="hidden" name="owner" value="${own}"/>`}${inp('date','Tanggal pekerjaan','date',e?.date||TODAY,'required')}${inp('title','Judul','text',e?.title||'','required maxlength="150"')}${sel('prio','Prioritas',['Low','Medium','High'],e?.prio||'Medium')}${sel('status','Status',['Belum','Proses','Selesai'],e?.status||'Belum')}${inp('doneAt','Jam selesai aktual (opsional)','datetime-local',e?.doneAt||'',`max="${NOW()}"`)}${ta('desc','Deskripsi',e?.desc||'')}${ta('note','Catatan',e?.note||'')}</div><div class="hint" style="margin-top:8px">ⓘ Task Tambahan tidak masuk matriks, grafik rutin, total, maupun skor KPI.${e?'':' Lampiran bisa ditambah setelah disimpan.'}</div>`,
 async f=>{await call('extra.save',{id:e?.id,owner:f.get('owner'),date:f.get('date'),title:f.get('title'),prio:f.get('prio'),status:f.get('status'),doneAt:f.get('doneAt')||'',desc:f.get('desc'),note:f.get('note')});toast('Task Tambahan tersimpan.')})}

/* --- izin cuti --- */
function vLeave(){
 const ow=owners(),list=S.leaves.filter(l=>!ow||ow.includes(l.owner)).sort((a,b)=>b.from.localeCompare(a.from));
 return sec('Izin & Cuti','Yang disetujui dikecualikan dari KPI',`${memberPick()}${isV()?ro():bt('+ Ajukan','leave','p')}`)+
 `<div class="tw"><table class="t"><thead><tr><th>Anggota</th><th>Jenis</th><th>Mulai</th><th>Selesai</th><th>Alasan</th><th>Status</th><th>Diproses</th><th>Lampiran</th><th></th></tr></thead><tbody>${list.map(l=>`<tr><td><span class="who">${av(uname(l.owner),26)}<b>${esc(uname(l.owner))}</b></span></td><td>${l.type}</td><td>${nice(l.from)}</td><td>${nice(l.to)}</td><td>${esc(l.reason)}</td><td><span class="badge ${l.status==='Disetujui'?'b-g':l.status==='Ditolak'?'b-r':l.status==='Dibatalkan'?'b-x':'b-a'}">${l.status}</span></td><td class="hint">${l.by?esc(l.by)+(l.note?' · '+esc(l.note):''):'—'}</td><td>${attChips('leave',l.id,isA()||(isM()&&l.owner===S.me.id))}</td><td>${l.status==='Pending'?(isA()?`<button class="link" data-act="lv-ok" data-id="${l.id}">Setujui</button> · <button class="link" data-act="lv-no" data-id="${l.id}">Tolak</button>`:isM()&&l.owner===S.me.id?`<button class="link" data-act="lv-cx" data-id="${l.id}">Tarik</button>`:''):''}</td></tr>`).join('')||'<tr><td colspan="9" class="empty">Belum ada pengajuan.</td></tr>'}</tbody></table></div>`}
function openLeave(){
 const own=isM()?S.me.id:(fMember==='all'?(members()[0]||{}).id:fMember);if(!own)return toast('Belum ada anggota tim.');
 modal('Ajukan izin / cuti',`<div class="fg">${isA()?sel('owner','Anggota',allMem().map(u=>[u.id,u.name+(isOth(u.id)?' (Divisi lain)':'')]),own):`<input type="hidden" name="owner" value="${own}"/>`}${sel('type','Jenis',['Izin','Cuti'],'Izin')}${inp('from','Mulai','date',TODAY,'required')}${inp('to','Selesai','date',TODAY,'required')}${ta('reason','Keterangan')}</div><div class="hint" style="margin-top:10px">ⓘ ${isA()?'Langsung berstatus Disetujui.':'Berstatus Pending sampai Admin menyetujui. Lampiran bisa ditambah setelah diajukan (kolom Lampiran).'} Satu hari penuh per tanggal.</div>`,
 async f=>{await call('leave.submit',{owner:f.get('owner'),type:f.get('type'),from:f.get('from'),to:f.get('to'),reason:f.get('reason')});toast('Pengajuan tersimpan.')})}
async function setLeave(id,st){
 const l=S.leaves.find(x=>x.id===id);if(!l)return;
 await act(async()=>{
  if(st==='Dibatalkan'){if(!await confirmBox('Tarik pengajuan ini?','Ya, tarik'))return;await call('leave.cancel',{id})}
  else{const n=await askNote(st==='Disetujui'?'Setujui pengajuan?':'Tolak pengajuan?','Catatan (opsional)',false);if(n===null||n===false)return;await call('leave.review',{id,status:st,note:n===true?'':n})}
  await refresh();toast('Status: '+st)})}
function vMine(){return sec('Riwayat saya','Perubahan di Reporting milikmu')+histTable(S.audit)}

/* ================= lampiran ================= */
const attOf=(et,eid)=>S.atts.filter(a=>a.et===et&&a.eid===eid);
function attChips(et,eid,canW){
 if(et==='incentive'&&!canNom())return'🔒';
 const l=attOf(et,eid);
 if(et==='incentive'){const mg=`data-act="att-mgr" data-et="${et}" data-eid="${eid}"`;return l.length?`<button class="atp" ${mg} title="Lihat semua lampiran">📎 Lampiran <em>${l.length}</em></button>`+(canW?` <button class="atx" ${mg} title="Tambah lampiran">＋</button>`:''):(canW?`<button class="atad" ${mg}>＋ Lampiran</button>`:'<span class="hint">—</span>')}
 return(l.length?l.map(a=>`<button class="chip" data-act="att-open" data-id="${a.id}" title="${esc(a.name)}">📎 ${esc(a.name.length>16?a.name.slice(0,14)+'…':a.name)}</button>`).join(' '):'<span class="hint">—</span>')+(canW?` <button class="link" data-act="att-mgr" data-et="${et}" data-eid="${eid}">＋</button>`:'')}
const readB64=f=>new Promise((res,rej)=>{const r=new FileReader();r.onload=()=>res(String(r.result).split(',')[1]||'');r.onerror=()=>rej(new Error('Gagal membaca file.'));r.readAsDataURL(f)});
function blobOf(b64,mime){const bin=atob(b64),u=new Uint8Array(bin.length);for(let i=0;i<bin.length;i++)u[i]=bin.charCodeAt(i);return new Blob([u],{type:mime})}
async function openAtt(id){
 const a=S.atts.find(x=>x.id===id);toast('Membuka lampiran…');
 await act(async()=>{const r=await call('att.get',{id});const url=URL.createObjectURL(blobOf(r.b64,r.mime));const isImg=/^image\//.test(r.mime);
  modal('Lampiran — '+esc(r.name),`${isImg?`<img src="${url}" style="max-width:100%;border-radius:10px;border:1px solid var(--line)"/>`:'<div class="call">Pratinjau tidak tersedia untuk tipe ini.</div>'}<p style="margin-top:12px"><a class="btn p" href="${url}" download="${esc(r.name)}" target="_blank" rel="noopener">⬇ Unduh / buka ${esc(r.name)}</a></p><div class="hint">File dibuka lewat server (bukan link publik).</div>`,()=>true,'',true)})}
function openAttMgr(et,eid){
 const canW=et==='incentive'?isA():et==='extra'||et==='leave'?true:isA();
 const isImg=n=>/\.(png|jpe?g|webp)$/i.test(n),ext=n=>((n.match(/\.([a-z0-9]+)$/i)||[])[1]||'file').toUpperCase().slice(0,4);
 const inc=et==='incentive'?S.incentives.find(x=>x.id===eid):null,l=attOf(et,eid);
 const fcard=a=>`<div class="afl"><div class="afh"><div class="afi ${isImg(a.name)?'i':/pdf/i.test(a.name)?'p':'x'}">${isImg(a.name)?'IMG':ext(a.name)}</div><div class="afn"><b>${esc(a.name)}</b><span>${Math.round(a.size/1024)} KB · ${esc(a.by)} · ${niceT(a.at)}</span></div><button type="button" class="link" data-act="att-open" data-id="${a.id}">Buka</button>${canW?`<button type="button" class="link" style="color:var(--red)" data-act="att-del" data-id="${a.id}">Hapus</button>`:''}</div>${isImg(a.name)?`<div class="apv" id="apv-${a.id}">Memuat pratinjau…</div>`:''}</div>`;
 const body=`${inc?`<div class="hint" style="margin-bottom:10px">${esc(inc.label)}</div>`:''}<div id="attlist" class="afs">${l.length?l.map(fcard).join(''):'<div class="empty">Belum ada lampiran.</div>'}</div>${canW?`<label class="aadd" for="attf">＋ Tambah file<small>maks. ${S.policy.maxAttachMb} MB · pdf, gambar, xlsx, xls, csv, docx, doc, txt</small></label><input type="file" id="attf" hidden accept=".pdf,.png,.jpg,.jpeg,.webp,.xlsx,.xls,.csv,.docx,.doc,.txt"/><div class="hint" id="attst"></div>`:''}`;
 mIconX='📎';modal('Lampiran · '+(l.length?l.length+' file':'belum ada'),body,()=>true,'',true);
 (async()=>{for(const a of l.filter(x=>isImg(x.name))){const box=document.getElementById('apv-'+a.id);if(!box)return;
  try{const r=await call('att.get',{id:a.id});if(!document.getElementById('apv-'+a.id))return;box.innerHTML=`<img src="${URL.createObjectURL(blobOf(r.b64,r.mime))}" alt="${esc(a.name)}"/>`;box.classList.add('ok')}catch(e){box.textContent='Pratinjau tidak tersedia.'}}})();
 const f=$('#attf');if(f)f.onchange=async()=>{const file=f.files[0];if(!file)return;const st=$('#attst');
  if(file.size>S.policy.maxAttachMb*1024*1024){st.textContent='❌ Ukuran melebihi '+S.policy.maxAttachMb+' MB.';f.value='';return}
  st.textContent='⏳ Mengunggah…';f.disabled=true;
  try{const b64=await readB64(file);const r=await call('att.upload',{et,eid,name:file.name,b64});S.atts.push({id:r.id,et,eid,name:r.name,size:r.size,by:r.by,at:r.at});shell();openAttMgr(et,eid);toast('Lampiran tersimpan: '+r.name)}
  catch(e){st.textContent='❌ '+e.message;if(e.code==='AUTH')fatal(e);f.disabled=false;f.value=''}}}
async function delAtt(id){
 if(!await confirmBox('Hapus lampiran ini? (hapus logis, tercatat di audit)','Ya, hapus'))return;
 const a0=S.atts.find(a=>a.id===id);await act(async()=>{await call('att.remove',{id});S.atts=S.atts.filter(a=>a.id!==id);close();shell();toast('Lampiran dihapus.');if(a0&&a0.et==='incentive')openAttMgr(a0.et,a0.eid)})}

/* ================= insentif ================= */
const visAmt=a=>canNom()?idr(a):'Rp •••••';
const INC_ST=['Draft','Dihitung','Proses Validasi','Diajukan','Disetujui','Cair'];
const incB=s=>`<span class="badge ${({Draft:'b-x',Dihitung:'b-b','Proses Validasi':'b-a',Diajukan:'b-v',Disetujui:'b-g',Cair:'b-g'})[s]||'b-x'}">${esc(s)}</span>`;
function vInc(){
 const s=incStats(),list=S.incentives.filter(i=>i.type===tab.inc).sort((a,b)=>b.calcDue.localeCompare(a.calcDue));
 return`<div class="g g4 ist">${statc('💰','ic-b','Terjadwal ('+monF(month).split(' ')[0]+')','<span class="amt">'+visAmt(s.sched)+'</span>')}${statc('✅','ic-g','Sudah cair','<span class="amt">'+visAmt(s.paid)+'</span>')}<div class="card"><div class="kc">${ring(s.cap,colr(s.cap),56)}<div><div class="lbl">Hitung tepat waktu</div><div class="hint">${s.q}/${s.el} periode · info</div></div></div></div><div class="card"><div class="kc">${ring(s.pcap,colr(s.pcap),56)}<div><div class="lbl">Cair tepat waktu · KPI</div><div class="hint">${s.pq}/${s.pel+(s.pend||0)} terjadwal${s.pend?' · '+s.pend+' belum realisasi':''}${s.pel?'':' · belum dinilai'}</div></div></div></div></div>
 <div class="card mt">${sec('Perhitungan & pencairan insentif','Hitung & cair dilacak terpisah',`<div class="ivt"><button class="${tab.incv==='k'?'on':''}" data-iv="k">▦ Kartu</button><button class="${tab.incv==='t'?'on':''}" data-iv="t">☰ Tabel</button></div>`+(isA()?bt('+ Tambah periode','inc','p')+(canNom()?bt('⬇ CSV','exp','s','data-k="incentive"'):''):ro()))}
 <div class="tabs">${['Bulanan','Weekly'].map(t=>`<button class="tab ${tab.inc===t?'on':''}" data-it="${t}">${t}</button>`).join('')}</div>
 ${tab.inc==='Bulanan'?'<div style="margin-bottom:10px"><span class="badge b-a">⏰ Target cair maks. tanggal 15 bulan pencairan</span></div>':''}
 <div class="hint" style="margin-bottom:8px">Skor & kartu di atas memakai bulan terpilih (${monF(month)}); tabel menampilkan semua periode.</div>
 <div class="tw itw ${tab.incv==='k'?'hide':''}"><table class="t"><thead><tr><th>Periode</th><th>Batas hitung</th><th>Selesai hitung</th><th>Target cair</th><th>Realisasi cair</th><th>Nominal</th><th>Revisi</th><th>Status</th><th>Lampiran</th><th></th></tr></thead><tbody>${list.map(i=>{const ct=i.calcAt?(i.calcAt<=i.calcDue?'<span class="badge b-g">Hitung ✓</span>':'<span class="badge b-r">Hitung telat</span>'):(i.calcDue<TODAY?'<span class="badge b-r">Hitung lewat</span>':'<span class="badge b-a">Menunggu</span>');const pc=i.paidAt?(i.paidAt<=i.payDue?'<span class="badge b-g">Cair ✓</span>':'<span class="badge b-r">Cair telat</span>'):'<span class="badge b-x">Belum cair</span>';
  return`<tr class="clk" data-act="incinfo" data-id="${i.id}" title="Klik untuk lihat rincian"><td><b>${esc(i.label)}</b><div class="hint">Cair di ${i.pm}</div></td><td>${nice(i.calcDue)}</td><td>${nice(i.calcAt)}</td><td>${nice(i.payDue)}</td><td>${nice(i.paidAt)}</td><td><b>${visAmt(i.amt)}</b></td><td><span class="badge ${i.rev||i.err?'b-r':'b-g'}" title="${esc((i.revLog||[]).map(r=>r.note).join('; ')||i.errNote||'')}">${i.rev}×${i.err?' · error':''}</span></td><td><div class="stl">${incB(i.status)}${ct}${pc}</div></td><td>${attChips('incentive',i.id,isA())}</td><td>${isA()?`<button class="link" data-act="inc" data-id="${i.id}">Edit</button> <button class="link" style="color:var(--red)" data-act="incdel" data-id="${i.id}">Hapus</button>`:''}</td></tr>`}).join('')||'<tr><td colspan="10" class="empty">Belum ada data.</td></tr>'}</tbody></table></div>
 <div class="icm ${tab.incv==='k'?'show':''}">${list.map(incCard).join('')||'<div class="empty">Belum ada data.</div>'}</div>
 </div>`}
/* ---- kartu insentif: header gradient status + nominal, riwayat 4 titik tipis, footer (revisi + target cair) ---- */
const INC_G={Draft:'gDraft','Dihitung':'gHit','Proses Validasi':'gVal',Diajukan:'gAj',Disetujui:'gSet',Cair:'gCair'};
const INC_C={Draft:['#64748b','#eef1f6'],Dihitung:['#2563eb','#e6efff'],'Proses Validasi':['#ea7a0a','#fff1de'],Diajukan:['#6d4ae0','#efeaff'],Disetujui:['#10a374','#e1f7ef'],Cair:['#15803d','#e3f6ea']};
function incCard(i){
 const sd=x=>x?nice(x).replace(/ 20\d\d$/,''):'—',c=INC_C[i.status]||INC_C.Draft,t=TODAY;
 const steps=[['Batas hitung',sd(i.calcDue),!!i.calcAt||i.calcDue<=t],['Selesai hitung',sd(i.calcAt),!!i.calcAt],['Target cair',sd(i.payDue),!!i.paidAt||i.payDue<=t],['Cair',sd(i.paidAt),!!i.paidAt]];
 const cur=steps.findIndex(x=>!x[2]);
 const dl=Math.round((new Date(i.payDue)-new Date(t))/864e5);
 const chip=i.paidAt?`<span class="icc cg">Cair ${sd(i.paidAt)}${i.paidAt>i.payDue?' · telat':''}</span>`:i.payDue<t?`<span class="icc cr">Lewat target ${sd(i.payDue)}</span>`:`<span class="icc ${dl<=2?'cw':'cb'}">Target cair ${sd(i.payDue)} · ${dl===0?'hari ini':'H-'+dl}</span>`;
 const mn=isA()?`<span class="icdots" data-act="incmenu" data-id="${i.id}" title="Menu">⋯</span>`:'';
 return`<div class="icg" data-act="incinfo" data-id="${i.id}" style="--sc:${c[0]};--sl:${c[1]}"><div class="ich ${INC_G[i.status]||'gDraft'}"><div class="icr"><span class="icgl">${esc(i.type==='Bulanan'?'Bulanan':'Weekly')}</span><div style="display:flex;gap:7px;align-items:center"><span class="icgl">${esc(i.status)}</span>${mn}</div></div><div class="icn"><small>Nominal · cair ${monF(i.pm)}</small>${visAmt(i.amt)}</div></div>
 <div class="icb"><div class="ict">${esc(i.label)}</div><div class="ictl">${steps.map((x,k)=>`<div class="s ${x[2]?'d':''} ${k===cur?'n':''}"><i></i>${x[0]}<b>${x[1]}</b></div>`).join('')}</div>
 <div class="icf"><span class="icc ${i.rev||i.err?'cr':'cg'}">Revisi ${i.rev}×${i.err?' · error':''}</span>${chip}${attChips('incentive',i.id,isA())}</div></div></div>`}
async function incMenu(id){
 const i=S.incentives.find(x=>x.id===id);if(!i)return;
 const r=await dlg(`<p style="margin:4px 0 2px;font-weight:800">${esc(i.label)}</p><p class="hint" style="margin:0">${esc(i.status)} · ${visAmt(i.amt)}</p>`,[{t:'Lihat rincian',v:'info'},{t:'Edit',v:'edit'},{t:'Hapus',k:'d',v:'del'},{t:'Batal',v:false}]);
 if(r==='info')openIncInfo(id);else if(r==='edit')openInc(id);else if(r==='del')delInc(id)}
async function delInc(id){
 const i=S.incentives.find(x=>x.id===id);if(!i)return;close();
 const warn=i.paidAt?`<div class="call w" style="margin:6px 0">⚠ Periode ini <b>sudah cair</b> (${nice(i.paidAt)}). Menghapusnya mengubah penilaian KPI insentif bulan ${monF(i.payDue.slice(0,7))}.</div>`:'';
 const r=await dlg(`<p style="margin:4px 0 6px;font-weight:800">Hapus periode "${esc(i.label)}"?</p><p class="hint" style="margin:0 0 6px">Data tidak hilang permanen: ditandai terhapus dan tercatat di Riwayat.</p>${warn}<div class="ff"><label>Alasan (opsional)</label><textarea style="width:100%"></textarea></div>`,[{t:'Batal',v:null},{t:'Ya, hapus',k:'d',v:true}]);
 if(r===null)return;
 await act(async()=>{await call('inc.delete',{id,reason:r===true?'':r});await refresh();toast('Periode insentif dihapus (tercatat di Riwayat).')})}
function openIncInfo(id){
 const i=S.incentives.find(x=>x.id===id);if(!i)return;
 const pi=(l,v,full,st)=>`<div class="${full?'full':''}"><small>${l}</small><b${st?` style="${st}"`:''}>${v}</b></div>`;
 const dd=(a,b)=>Math.round((new Date(a)-new Date(b))/864e5);
 const ontime=(act,due)=>!act?'':act<=due?` <span class="badge b-g">Tepat waktu${act<due?` (${dd(due,act)} hari lebih awal)`:''}</span>`:` <span class="badge b-r">Telat ${dd(act,due)} hari</span>`;
 const lg=i.stLog||[],dOf=s=>{const e=[...lg].reverse().find(x=>x.st===s);return e&&e.d?nice(e.d).replace(/ 20\d\d$/,''):''};
 const cur=INC_ST.indexOf(i.status),stp=INC_ST.map((s,k)=>`<span class="stp ${k<cur?'d':k===cur?'n':''}">${k<cur?'✓ ':''}${s}${dOf(s)?`<small>${dOf(s)}</small>`:''}</span>`).join('<span class="sa">›</span>');
 const hist=lg.length?`<div class="revl"><b>Riwayat status</b>${[...lg].reverse().map(e=>`<div class="hl">${incB(e.st)} <span>${e.d?nice(e.d):'<i>tanggal belum tercatat</i>'}${e.by?' · '+esc(e.by):''}</span></div>`).join('')}</div>`:'';
 const revs=(i.revLog||[]).length?`<div class="revl">${i.revLog.map((r,k)=>`<div><b>Revisi ${k+1}</b> · ${nice(String(r.at||'').slice(0,10))}${r.by?' · '+esc(r.by):''}<div class="hint">${esc(r.note||'—')}</div></div>`).join('')}</div>`:'';
 modal(esc(i.label),`<div class="stps">${stp}</div>
 <div class="pg">${pi('Tipe',esc(i.type))}${pi('Bulan pencairan',monF(i.pm))}${pi('Nominal','<span style="font-size:15px">'+visAmt(i.amt)+'</span>')}${pi('Status',incB(i.status))}
 ${pi('Batas selesai hitung',nice(i.calcDue))}${pi('Target tanggal cair',nice(i.payDue))}
 ${pi('Selesai hitung (aktual)',i.calcAt?nice(i.calcAt)+ontime(i.calcAt,i.calcDue):'Belum'+(i.calcDue<TODAY?' <span class="badge b-r">Lewat batas</span>':''),1)}
 ${pi('Realisasi cair',i.paidAt?nice(i.paidAt)+ontime(i.paidAt,i.payDue):'Belum cair',1)}
 ${pi('Revisi',i.rev+'×'+(i.rev?'':' (tidak ada)'))}${pi('Error terverifikasi',i.err?'<span class="badge b-r">Ya</span>':'Tidak')}
 ${i.err&&i.errNote?pi('Catatan error',esc(i.errNote),1):''}
 ${pi('Catatan',i.note?esc(i.note):'—',1,'white-space:pre-wrap;font-weight:600')}${pi('Lampiran',attChips('incentive',i.id,false)||'—',1)}</div>${hist}${revs}
 ${isA()?`<div style="margin-top:12px;display:flex;gap:8px"><button type="button" class="btn" data-act="inc" data-id="${i.id}">✎ Edit periode ini</button><button type="button" class="btn d" data-act="incdel" data-id="${i.id}">Hapus</button></div>`:''}`,()=>{},'',true);
 setTimeout(()=>{const n=document.querySelector('.stps .stp.n'),b=document.querySelector('.stps');if(n&&b)b.scrollLeft=Math.max(0,n.offsetLeft-b.clientWidth/2+n.offsetWidth/2)},40)}
const gsec=(ic,t,c,b)=>`<div class="gs ${c}"><div class="gh"><i>${ic}</i><b>${t}</b></div><div class="gg">${b}</div></div>`;
function openInc(id){
 const i=S.incentives.find(x=>x.id===id);
 modal(i?'Edit periode insentif':'Tambah periode insentif',`${gsec('💰','INFO PERIODE','b',sel('type','Tipe',['Bulanan','Weekly'],i?.type||tab.inc)+inp('pm','Bulan pencairan','month',i?.pm||month,'required')+inp('label','Label periode','text',i?.label||'','required maxlength="80"').replace('class="ff"','class="ff w"')+`<div class="ff"><label>Nominal (Rp)</label><div class="rp"><span>Rp</span><input name="amt" type="number" value="${esc(i?.amt??0)}" min="0" step="1" required/></div></div>`+sel('status','Status',['Draft','Dihitung','Proses Validasi','Diajukan','Disetujui','Cair'],i?.status||'Draft')+inp('stAt','Tanggal status','date',TODAY,`max="${TODAY}"`))}${gsec('📅','TAHAPAN','gn',inp('calcDue','Batas hitung','date',i?.calcDue||'','required')+inp('calcAt','Selesai hitung','date',i?.calcAt||'',`max="${TODAY}"`)+inp('payDue','Target cair','date',i?.payDue||'','required')+inp('paidAt','Realisasi cair','date',i?.paidAt||'',`max="${TODAY}"`))}${gsec('✏️','REVISI & ERROR','o',inp('rev','Jumlah revisi','number',i?.rev||0,`min="${i?.rev||0}" step="1"`)+sel('err','Error terverifikasi',[['0','Tidak'],['1','Ya']],i?.err?'1':'0')+inp('revNote','Alasan revisi (wajib)','text','').replace('class="ff"','class="ff w"')+inp('errNote','Catatan error (wajib)','text',i?.errNote||'').replace('class="ff"','class="ff w"')+ta('note','Catatan',i?.note||''))}<div class="hint" style="margin-top:8px">ⓘ Bulanan: target cair harus di bulan pencairan & maks. tgl 15. ${i?'':'Lampiran bisa ditambah setelah disimpan.'}${i&&(i.revLog||[]).length?'<br>Riwayat revisi: '+i.revLog.map(r=>esc(r.note)+' ('+niceT(r.at)+')').join('; '):''}</div>`,
 async f=>{await call('inc.save',{id:i?.id,type:f.get('type'),label:f.get('label'),pm:f.get('pm'),amt:f.get('amt'),calcDue:f.get('calcDue'),calcAt:f.get('calcAt')||'',payDue:f.get('payDue'),paidAt:f.get('paidAt')||'',rev:f.get('rev'),revNote:f.get('revNote'),err:f.get('err')==='1',errNote:f.get('errNote'),status:f.get('status'),stAt:f.get('stAt')||'',note:f.get('note')});toast('Insentif tersimpan.')});
 {const mf=$('#mf'),q=n=>mf.querySelector('[name='+n+']'),row=n=>q(n).closest('.ff'),upd=()=>{row('revNote').style.display=+q('rev').value>(i?.rev||0)?'':'none';row('errNote').style.display=q('err').value==='1'?'':'none';row('stAt').style.display=q('status').value!==(i?.status||'Draft')?'':'none'};['rev','err','status'].forEach(n=>q(n).addEventListener('input',upd));upd()}}

/* ================= dsm ================= */
const stb=s=>`<span class="badge ${s==='Selesai'?'b-g':s==='On Progress'?'b-a':s==='Tertunda'?'b-r':s==='Dibatalkan'?'b-x':'b-b'}">${s}</span>`;
function vDsm(){
 const d=dsmStats(),j=(S.cfg&&S.cfg.pj)||{t:'',d:''},L=st3(),adm=isA()&&L!=='done',P=S.pjs||[],me=P.find(p=>p.m===month),st=me?me.st:'',tw=sum3(S.feats.filter(f=>f.status!=='Dibatalkan'));
 const sb=s=>`<span class="badge ${s==='Tercapai'?'b-g':s==='Tidak Tercapai'?'b-r':s==='Berjalan'?'b-a':'b-x'}">${s}</span>`,n=j.d?Math.round((new Date(j.d)-new Date(TODAY))/864e5):null;
 const head=j.t?`<div class="card"><div class="pj4">${ring(d.prog,colr(d.prog),84)}<div><small class="l3">TARGET PROJECT ${monF(month).toUpperCase()}</small><h2>${esc(j.t)}</h2><div class="pjb">${sb(st)}<span class="hint">Target ${nice(j.d)}${L==='done'||st==='Tercapai'?'':n>=0?' · '+n+' hari lagi':' · lewat '+Math.abs(n)+' hari'}</span></div></div></div>
 <div class="vs" style="margin-top:14px"><div><small>PEKERJAAN</small><b>${d.done}<u>/${d.total}</u></b><em>selesai</em></div><div><small>MILESTONE</small><b>${S.miles.filter(m=>m.status==='Selesai').length}<u>/${S.miles.filter(m=>m.status!=='Dibatalkan').length}</u></b><em>selesai</em></div><div><small>TERLAMBAT</small><b>${d.late}</b><em>pekerjaan</em></div></div>
 ${L==='done'?`<div class="call ${st==='Tercapai'?'g3o':'v'}" style="margin-top:12px">Bulan ini sudah ditutup. Skor project beku di ${pct(d.prog)}.</div>`:''}${adm?`<div class="k3f">${b3('UBAH TARGET','pj','','s')}${b3('AMBIL SISA BULAN LALU','sisa','','s')}</div>`:''}</div>`
 :`<div class="card empty"><b>Belum ada target project ${monF(month)}</b><p class="hint">Tiap bulan mulai dari nol. Isi targetnya dulu, lalu tambah pekerjaannya.</p>${adm?`<div class="k3f">${b3('AMBIL SISA BULAN LALU','sisa','','s')}${b3('ISI TARGET','pj','','s p')}</div>`:''}</div>`;
 const ed=(a,b,i)=>adm?`<button class="link" data-act="${a}" data-id="${i}">Edit</button><button class="link dng" data-act="${b}" data-id="${i}">Hapus</button>`:'';
 const ft=S.feats.map(f=>`<div class="w4" data-act="ftinfo" data-id="${f.id}"><span class="w4c ${f.status==='Selesai'?'on':''}">${f.status==='Selesai'?'✓':''}</span><div><b>${esc(f.name)}</b><div class="hint">Bobot ${pt(f.w)}%${f.due?' · deadline '+nice(f.due):''}${f.pic?' · '+esc(f.pic):''}</div><div class="w4b">${stb(f.status)}${f.src?'<span class="badge b-v">Lanjutan</span>':''}${f.status!=='Selesai'&&f.status!=='Dibatalkan'&&f.due&&f.due<TODAY?'<span class="badge b-r">Lewat</span>':''}${ed('ft','ftdel',f.id)}</div></div></div>`).join('')||'<div class="empty">Belum ada pekerjaan bulan ini.</div>';
 const ml=[...S.miles].sort((a,b)=>a.planned.localeCompare(b.planned)).map(m=>`<div class="mile mrow" data-act="msinfo" data-id="${m.id}"><span class="dt ${m.gl?'g':m.status==='Selesai'?'d':m.status==='On Progress'?'p':''}"></span><div><div class="w4b" style="margin:0"><b>${esc(m.title)}</b>${stb(m.status)}${ed('ms','msdel',m.id)}</div><div class="hint">Target ${nice(m.planned)} · Aktual ${nice(m.actual)}</div></div></div>`).join('')||'<div class="empty">Belum ada milestone bulan ini.</div>';
 const hi=P.map(p=>`<div class="w4" data-act="k3" data-f="gom" data-n="${p.m}"><div style="flex:1"><small class="l3">${monF(p.m).toUpperCase()}</small><b>${esc(p.t)}</b><div class="w4b">${sb(p.st)}<span class="hint">${p.done} dari ${p.total} pekerjaan selesai</span></div></div><b class="w4p" style="color:${colr(p.prog)}">${p.prog==null?'—':Math.round(p.prog)+'%'}</b></div>`).join('')||'<div class="empty">Belum ada.</div>';
 const T=tab.dsm==='tl'?'ft':tab.dsm==='ms'||tab.dsm==='hi'?tab.dsm:'ft';
 return head+`<div class="card mt"><div class="tabs t4">${[['ft','Pekerjaan'],['ms','Milestone'],['hi','Riwayat']].map(t=>`<button class="tab ${T===t[0]?'on':''}" data-dt="${t[0]}">${t[1]}</button>`).join('')}</div>${adm&&T!=='hi'?`<div class="k3f" style="margin:0 0 6px">${T==='ft'?(S.feats.length?b3('BOBOT PEKERJAAN','feat','','s'):'')+bt('+ PEKERJAAN','ft','s p'):bt('+ MILESTONE','ms','s p')}</div>`:''}${T==='ft'&&S.feats.length&&tw!==100?`<div class="call w">Total bobot ${pt(tw)}%. Rapikan lewat BOBOT PEKERJAAN supaya pas 100%.</div>`:''}${T==='ft'?ft:T==='ms'?ml:hi}</div>`}
const fcb=(l,v,st='')=>`<div><small>${l}</small><b${st?` style="${st}"`:''}>${v}</b></div>`;
function dueTxt(d,done){if(!d)return['—',''];if(done)return['Selesai',''];const n=Math.round((new Date(d)-new Date(TODAY))/864e5);return n>=0?[n===0?'Hari ini':n+' hari lagi',n<=3?'color:#d97706':'']:[Math.abs(n)+' hari terlambat','color:#d03b3b']}
function infoPop(title,badges,pic,boxes,note,att,btns,ic){
 mIconX=ic||'';modal(title,`<div class="bdg">${badges}${pic?`<span class="hint" style="margin-left:auto;align-self:center">PIC ${esc(pic)}</span>`:''}</div><div class="fc3">${boxes}</div>${note?`<div class="gs o" style="margin:8px 0 0"><div class="gh"><i>📝</i><b>CATATAN</b></div><div class="cd"><div class="nt">${esc(note)}</div></div></div>`:''}${att&&att.replace(/<[^>]*>/g,'').trim().length>1?`<div style="margin-top:8px">${att}</div>`:''}${btns?`<div class="inb">${btns}</div>`:''}`,()=>true,'',true)}
function openMsInfo(id){
 const m=S.miles.find(x=>x.id===id);if(!m)return;const dt=dueTxt(m.planned,m.status==='Selesai');
 infoPop(esc(m.title),stb(m.status)+(m.gl?'<span class="badge b-v">Go Live</span>':''),m.pic,fcb('TARGET',nice(m.planned))+fcb('AKTUAL',m.actual?nice(m.actual):'—')+fcb('SISA WAKTU',dt[0],dt[1])+fcb('FASE',esc(m.phase||'—'))+fcb('PRIORITAS',esc(m.prio||'—'))+fcb('BOBOT',m.w??'—'),m.note,attChips('milestone',m.id,isA()&&wrt3()),isA()&&wrt3()?`<button type="button" class="btn d" data-act="msdel" data-id="${m.id}">Hapus</button><button type="button" class="btn" data-act="ms" data-id="${m.id}">Edit</button>`:'')}
function openFtInfo(id){
 const f=S.feats.find(x=>x.id===id);if(!f)return;const dt=dueTxt(f.due,f.status==='Selesai');
 infoPop(esc(f.name),stb(f.status)+(f.rel?`<span class="badge b-b">${esc(f.rel)}</span>`:''),f.pic,fcb('DEADLINE',nice(f.due))+fcb('MULAI',f.start?nice(f.start):'—')+fcb('SISA WAKTU',dt[0],dt[1])+fcb('MODUL',esc(f.mod||'—'))+fcb('PRIORITAS',esc(f.prio||'—'))+fcb('BOBOT',f.w??'—'),f.note,attChips('feature',f.id,isA()&&wrt3()),isA()&&wrt3()?`<button type="button" class="btn d" data-act="ftdel" data-id="${f.id}">Hapus</button><button type="button" class="btn" data-act="ft" data-id="${f.id}">Edit</button>`:'','🧩')}
function openMs(id){
 const m=S.miles.find(x=>x.id===id);
 modal(m?'Edit milestone':'Tambah milestone',`<div class="fg">${inp('title','Judul','text',m?.title||'','required')}${sel('status','Status',['Rencana','On Progress','Selesai','Tertunda','Dibatalkan'],m?.status||'Rencana')}${inp('planned','Target tanggal','date',m?.planned||TODAY,'required')}${inp('actual','Realisasi (wajib jika Selesai)','date',m?.actual||'',`max="${TODAY}"`)}${sel('gl','Milestone utama Go Live?',[['0','Bukan'],['1','Ya']],m?.gl?'1':'0')}${inp('phase','Fase','text',m?.phase||'')}${inp('pic','PIC','text',m?.pic||'')}${sel('prio','Prioritas',['Low','Medium','High'],m?.prio||'Medium')}${ta('note','Catatan',m?.note||'')}</div>`,
 async f=>{await call('ms.save',{id:m?.id,title:f.get('title'),status:f.get('status'),planned:f.get('planned'),actual:f.get('actual')||'',gl:f.get('gl')==='1',phase:f.get('phase'),pic:f.get('pic'),prio:f.get('prio'),note:f.get('note')});toast('Milestone tersimpan.')})}
function openFt(id){
 const x=S.feats.find(y=>y.id===id);
 modal(x?'Edit pekerjaan':'Tambah pekerjaan',`<div class="fg">${inp('name','Nama pekerjaan','text',x?.name||'','required')}${inp('mod','Modul','text',x?.mod||'')}${inp('w','Bobot','number',x?.w||1,'min="1" step="1"')}${inp('start','Mulai','date',x?.start||'')}${inp('due','Deadline','date',x?.due||TODAY)}${sel('status','Status',['Rencana','On Progress','Selesai','Tertunda','Dibatalkan'],x?.status||'Rencana')}${inp('pic','PIC','text',x?.pic||'')}${sel('prio','Prioritas',['Low','Medium','High'],x?.prio||'Medium')}${inp('rel','Versi/release','text',x?.rel||'')}${ta('note','Catatan / changelog',x?.note||'')}</div>`,
 async f=>{await call('ft.save',{id:x?.id,name:f.get('name'),mod:f.get('mod'),w:f.get('w'),start:f.get('start'),due:f.get('due'),status:f.get('status'),pic:f.get('pic'),prio:f.get('prio'),rel:f.get('rel'),note:f.get('note')});toast('Pekerjaan tersimpan.')})}

/* ================= kpi ================= */
/* ================= pemilih bulan ================= */
const monB=(v,x)=>`<button type="button" class="mb4" data-act="mp" ${x} aria-label="Pilih bulan, sekarang ${monF(v)}"><span class="mp">${monF(v)}</span><span class="mk5">${MON[+v.slice(5,7)-1]} ${v.slice(0,4)}</span>${svgI('cal',16)}</button>`;
let MP=null;
function mpDraw(){let e=$('#mp4');if(!e){e=document.createElement('div');e.id='mp4';document.body.appendChild(e)}
 const nx=new Date(+TODAY.slice(0,4),+TODAY.slice(5,7)+(MP.inp?11:0),1),mx=nx.getFullYear()+'-'+String(nx.getMonth()+1).padStart(2,'0');
 e.innerHTML=`<div class="mp4d" data-mp="x"></div><div class="mp4" role="dialog" aria-label="Pilih bulan"><div class="mp4h"><button type="button" data-mp="y-1" aria-label="Tahun sebelumnya">‹</button><b>${MP.y}</b><button type="button" data-mp="y1" aria-label="Tahun berikutnya" ${MP.y>=+mx.slice(0,4)?'disabled':''}>›</button></div><div class="mp4g">${MON.map((n,i)=>{const v=MP.y+'-'+String(i+1).padStart(2,'0');return`<button type="button" data-mp="${v}" class="${v===MP.v?'on':''}" ${v>mx?'disabled':''}>${n}</button>`}).join('')}</div><div class="mp4f"><button type="button" data-mp="x">TUTUP</button><button type="button" class="p" data-mp="${TODAY.slice(0,7)}">BULAN INI</button></div></div>`;
 if(innerWidth>760){const r=MP.el.getBoundingClientRect(),p=e.querySelector('.mp4');p.style.top=Math.min(r.bottom+6,innerHeight-350)+'px';p.style.left=Math.max(10,Math.min(r.right-320,innerWidth-330))+'px'}}
function mpOpen(el){const h=el.dataset.inp?el.parentNode.querySelector('input'):null;MP={el,inp:h,v:h?h.value:month};MP.y=+MP.v.slice(0,4);mpDraw()}
document.addEventListener('click',e=>{const b=e.target.closest('[data-mp]');if(!b||!MP||b.disabled)return;e.stopPropagation();const a=b.dataset.mp;if(a[0]==='y'){MP.y+=+a.slice(1);mpDraw();return}
 const m=MP;$('#mp4').remove();MP=null;if(a==='x')return;if(m.inp){m.inp.value=a;m.el.querySelector('span').textContent=monF(a)}else{month=a;refresh()}},true);
/* ================= KPI per bulan ================= */
const cl3=x=>JSON.parse(JSON.stringify(x)),C3=[['#2f6bf0','#e9f0ff'],['#c47a05','#fff3df'],['#d6336c','#ffe9f1'],['#0e8a9a','#e0f6f8'],['#6d5bd0','#efeaff']],IC3={rep:'rep',inc:'inc',dsm:'dsm',proj:'flag',task:'cl',num:'kpi'},TY3={rep:'Otomatis dari Reporting',inc:'Otomatis dari Insentif',dsm:'Dari menu Project',proj:'Project · tahap',task:'Custom · daftar tugas',num:'Custom · target vs aktual'};
const KI=new Proxy([],{get:(t,p)=>{const i=K().items[p];return i?{key:i.id,ic:'',u:i.u||'',n:i.n}:undefined}});
const kTag=row=>{const m=String(row[0]).match(/\(([^)]+)\)$/);return m?m[1]:''},adjHist=key=>(S.adjLog||[]).filter(a=>a.k===key);
const cut3=r=>'−'+pt(r.p)+(r.f==='i'?' skor':' poin KPI'),sum3=a=>a.reduce((x,y)=>x+(+y.w||0),0),b3=(t,f,x='',k='')=>`<button type="button" class="btn ${k}" data-act="k3" data-f="${f}" ${x}>${t}</button>`;
const st3=()=>S.cfg?S.cfg.st:'done',wrt3=()=>st3()!=='done';
function kCard(k,x,sn,full){
 const it=k.items[x],row=k.rows[x],v=row[1],sys=row[4],ad=row[5],w=row[2],p=k.pts[x],c=ad?'#5b3bc7':colr(v),q=C3[x%5],i=k.i,d=k.d,done=(it.ts||[]).filter(t=>t.d).length;
 const s=(l,b,u)=>`<div><small>${l}</small><b>${b}</b><em>${esc(u)}</em></div>`,ms=S.miles.filter(m=>m.status!=='Dibatalkan'),msd=ms.filter(m=>m.status==='Selesai').length;
 const two=it.k==='rep'?s('TARGET',k.r.el,'laporan')+s('AKTUAL',k.r.q,'laporan'):it.k==='inc'?s('TARGET',i.pel+(i.pend||0),'insentif')+s('AKTUAL',i.pq,'insentif'):it.k==='dsm'?s('PEKERJAAN',d.done+'<u>/'+d.total+'</u>','selesai')+s('MILESTONE',msd+'<u>/'+ms.length+'</u>','selesai'):it.k==='num'?s('TARGET',pt(it.tv),it.u)+s('AKTUAL',pt(it.av),it.u):s('TARGET',it.ts.length,it.k==='proj'?'tahap':'tugas')+s('AKTUAL',done,'selesai');
 const G='#16a34a',AM='#f59e0b',RD='#e11d48',BL='#3b82f6',GY='#8a95ad',kr=(l,v,c,vc)=>`<div class="rl"><i style="background:${c}"></i><span>${l}</span><b${vc?` style="color:${vc}"`:''}>${v}</b></div>`;
 const V=it.v||[],R=it.rules||[],sc=it.hang?'Hangus, skor 0':[it.own?'−'+pt(Math.min(w,it.own))+' poin':'',it.pi?'−'+pt(it.pi)+' skor':'',it.pt?'−'+pt(it.pt)+' total KPI':''].filter(Boolean).join(' · ');
 const rd=it.k==='rep'?kr('Dikerjakan',`${k.r.done} dari ${k.r.el} terjadwal`,G)+kr('Error berat',k.r.err,k.r.err?RD:G,k.r.err?RD:G)+kr('Belum dikerjakan',k.r.miss,AM)+kr('Izin / cuti dikecualikan',k.r.skip,GY)+(k.r.cap==null?'':kr('Kelengkapan (info)',Math.round(k.r.cap)+'%',BL))
  :it.k==='inc'?kr('Insentif terjadwal',i.pel+(i.pend||0),BL)+kr('Cair tepat waktu',i.pq,G)+kr('Belum realisasi',i.pend||0,GY)+kr('Melebihi batas pencairan',i.pel-i.pq,i.pel-i.pq?RD:G,i.pel-i.pq?RD:null)
  :it.k==='dsm'?kr('Pekerjaan selesai',`${d.done} dari ${d.total}`,G)+kr('Milestone selesai',`${msd} dari ${ms.length}`,'#8b5cf6')+kr('Target tanggal',S.cfg&&S.cfg.pj&&S.cfg.pj.d?nice(S.cfg.pj.d):'—',RD)+kr('Progres berbobot',d.prog==null?'N/A':Math.round(d.prog)+'%',BL)
  :it.k==='num'?kr('Target',pt(it.tv)+' '+esc(it.u),BL)+kr('Aktual',pt(it.av)+' '+esc(it.u),G)+kr('Kurang',pt(Math.max(0,it.tv-it.av))+' '+esc(it.u),GY)
  :it.ts.map(t=>kr(esc(t.n),`${t.d?'Selesai':'Belum'} · ${pt(t.w)}%`,t.d?G:GY,t.d?G:null)).join('');
 const calc=it.base==null?'':(it.pi||it.own||it.hang)?kr('Perhitungan',it.hang?'Lewat batas, skor 0':it.own?`${w} − ${pt(it.own)} = ${pt(Math.max(0,w-it.own))} poin`+(it.pi?` · −${pt(it.pi)} skor`:''):`${pt(it.base)}% − ${pt(it.pi)} = ${pt(sys)}%`,RD,RD):'';
 const note={rep:'',inc:'Skor = insentif cair tepat waktu ÷ semua insentif terjadwal bulan ini. Lolos = cair sebelum atau tepat target cair.',dsm:'Skor = bobot pekerjaan selesai bulan ini. Kalau belum selesai saat ditutup, skor berhenti di progres terakhir.'}[it.k]||'';
 const adm=isA()&&wrt3()&&!sn,at=isAtasan()&&wrt3()&&!sn;
 const pen=`<div class="p3"><div class="p3h"><b>ATURAN POTONGAN</b>${adm?b3('ATUR','rules',`data-id="${it.id}"`,'s'):''}</div>${R.map(r=>`<div class="p3r"><span>${esc(r.n)}${r.auto?' <em>otomatis</em>':''}</span><b>${cut3(r)}</b></div>`).join('')||'<div class="p3e">Belum ada aturan.</div>'}${it.hz?`<div class="p3e">Skor jadi 0 kalau lebih dari ${it.hz} kejadian.</div>`:''}
 ${V.length?`<div class="p3h t"><b>PELANGGARAN TERCATAT</b></div>${V.map(e=>{const r=e.free?e:R.find(z=>z.id===e.rid)||e;return`<div class="p3r"><span>${esc(r.n)}<small>${nice(e.d)} · ${esc(e.by)}${e.c?' · '+esc(e.c):''}</small></span><b class="r">${cut3(r)}</b>${e.byId===S.me.id&&wrt3()&&!sn?`<button class="p3x" data-act="k3" data-f="vdel" data-id="${it.id}" data-v="${e.id}" aria-label="Hapus catatan">×</button>`:''}</div>`}).join('')}`:''}</div>`;
 const au=R.find(r=>r.auto),hz=it.hz||4,rp3=it.k==='rep'&&au?`<div class="rpot"><div class="rph">⚠ Potongan error berat</div><div class="rpt">Tiap error / komplain berat <b>${cut3(au)}</b>.${it.hz?` Lebih dari ${it.hz} error = 0 poin.`:''}</div><div class="pks">${Array.from({length:Math.min(5,hz+2)},(_,n)=>{const z=it.hz&&n>it.hz,on=n===Math.min(5,hz+2)-1?k.r.err>=n:k.r.err===n;return`<span class="pk${on?' on':''}"><small>${z?'>'+it.hz:n} error</small><b>${pt(z?0:Math.max(0,au.f==='t'?w-au.p*n:w*(1-au.p*n/100)))}</b></span>`}).join('')}</div></div>`:'';
 const h=adjHist(it.id),last=h.find(z=>!z.revert);
 const btn=[(at||adm&&R.some(r=>!r.auto))&&b3('CATAT PELANGGARAN','vio',`data-id="${it.id}"`,'s d3'),adm&&['num','proj','task'].includes(it.k)&&b3('UPDATE PROGRES','prog',`data-id="${it.id}"`,'s'),adm&&it.k==='dsm'&&b3('BOBOT PEKERJAAN','feat','','s')].filter(Boolean).join('');
 const ex=`<div class="kex"><div class="rls">${rd}${calc}</div>${note?`<div class="rnote">ⓘ ${note}</div>`:''}${rp3}${pen}${ad&&last?`<div class="kab"><b>Disesuaikan atasan</b> · ${esc(last.by)}<br>Sistem ${pct(sys)} → ${pct(v)} · ${esc(last.reason)}<small>${niceT(last.at)}</small></div>`:''}${h.length?`<div class="khs"><b>RIWAYAT ADJUSTMENT</b>${h.map(z=>`<div class="kh"><i></i><div><b>${z.revert?'Dikembalikan ke sistem':pct(z.score)}</b> · ${esc(z.by)} · ${niceT(z.at)}<small>${esc(z.reason)}</small></div></div>`).join('')}</div>`:''}</div>`;
 const tg=(kTag(row)?`<span class="vt a">${esc(kTag(row))}</span>`:'')+(it.n&&k.items[x]&&(it.err||V.length)&&sc?`<span class="vt r">${it.err?it.err+' error':V.length+' pelanggaran'} · ${sc}</span>`:'')+(ad?`<span class="vt v">Disesuaikan atasan · sistem ${pct(sys)}</span>`:'');
 return`<div class="kc2 v2 ${ad?'adj':''}" data-x="${x}" data-id="${it.id}"><div class="kw3"><div class="kbd" data-act="kx"><div class="vh"><span class="vi" style="--a:${q[0]};--b:${q[1]}">${svgI(IC3[it.k],19)}</span><div class="vn">${esc(row[0].replace(/ \([^)]+\)$/,''))}</div><div class="vp" style="color:${c}">${v==null?'—':Math.round(v)+'%'}</div><svg class="vc" width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.4" stroke-linecap="round" stroke-linejoin="round"><path d="m6 9 6 6 6-6"/></svg></div>
 <div class="vb"><i style="width:${v==null?0:Math.max(0,Math.min(100,v))}%;background:${ad?'#6d5bd0':c}"></i></div><div class="vs">${two}${s('POIN',p==null?'—':pt(p)+'<u>/'+w+'</u>','bobot '+w+'%')}</div>${tg?`<div class="vtg">${tg}</div>`:''}</div><div class="k3b">${ex}${btn?`<div class="k3f">${btn}</div>`:''}</div></div>${isAtasan()&&!sn&&wrt3()?`<button class="ktab ${ad?'on':''}" data-act="kadj" data-x="${x}" title="Adjustment skor"><span>ADJUST</span></button>`:''}</div>`}
const pot3=k=>k.pot?`<div class="pot3"><span>Potongan total KPI</span><b>−${pt(k.pot)} poin</b></div>`:'';
function vKpi(){
 const k=K(),sn=snapF(),its=k.items,sum=sum3(its),L=st3(),mf=monF(month),mn=monF(month).split(' ')[0];
 const T={done:['SUDAH DITUTUP','Nilai dan bobot beku.','v'],lock:['TERKUNCI SEJAK TANGGAL 5 '+mn.toUpperCase(),'Indikator, bobot, dan aturan masih bisa diubah, wajib isi alasan.','w'],open:['MASIH TERBUKA','Bebas diatur sampai tanggal 5 '+mn+'.','g3o']}[L];
 return`<div class="call ${T[2]}" style="margin-bottom:12px"><b>${T[0]}</b><br>${T[1]}</div>
 <div class="g g2"><div class="card hero"><div class="kc">${ring(k.total,'#2f6bf0',104,pt(k.total))}<div><div class="lbl">Total poin KPI</div><div class="pts" style="font-size:28px">${pt(k.total)}<small> / 100</small></div>${k.na?'<span class="badge b-a">Skor sementara · ada indikator belum dinilai</span>':'<span class="badge b-g">Semua indikator terukur</span>'}</div></div></div>
 <div class="card"><div class="p3h"><h2 class="h3">BOBOT ${mf.toUpperCase()}</h2><b style="color:${sum===100?'var(--green)':'var(--red)'}">${sum}%${sum<100?' · kurang '+(100-sum)+'%':''}</b></div><div class="stk">${its.map((i,x)=>`<span style="width:${i.w}%;background:${C3[x%5][0]}"></span>`).join('')}</div><div class="lg3">${its.map((i,x)=>`<span><i style="background:${C3[x%5][0]}"></i>${esc(i.s)} ${i.w}%</span>`).join('')}</div>
 ${isA()&&L!=='done'?`<div class="k3f">${L==='open'||(S.cfg&&S.cfg.baru)?b3('SALIN BULAN LALU','copy','','s'):''}${b3('ATUR INDIKATOR','edit','','s p')}</div>`:''}</div></div>
 <div class="card mt">${sec('Poin per indikator','Ketuk kartu untuk rincian, aturan potongan, dan pelanggaran',isA()?(sn?bt('Buka kembali periode','reopen','s'):L==='lock'?bt('Tutup periode','snap','s'):''):'')}<div class="kp2">${its.map((_,x)=>kCard(k,x,sn)).join('')}</div>${pot3(k)}</div>
 <div class="card mt">${sec('Riwayat perubahan','Bobot, aturan, progres, dan pelanggaran bulan ini')}${((S.cfg&&S.cfg.h)||[]).map(h=>`<div class="h3r">${esc(h.t)}<small>${niceT(h.at)} · ${esc(h.by)}${h.why?' · '+esc(h.why):''}</small></div>`).join('')||'<div class="p3e">Belum ada perubahan bulan ini.</div>'}</div>`}
/* ---- form ---- */
let E3=null;
const step3=(p,v,n=5,l='Bobot')=>`<div class="stp9"><button type="button" data-act="k3" data-f="stp" data-p="${p}" data-n="${-n}" aria-label="Kurangi ${l}">−</button><input type="number" inputmode="decimal" data-k3i="${p}" value="${v}" aria-label="${esc(l)}"/><button type="button" data-act="k3" data-f="stp" data-p="${p}" data-n="${n}" aria-label="Tambah ${l}">+</button></div>`;
const path3=(p,v)=>{const a=p.split('.'),l=a.pop();let o=E3;a.forEach(z=>o=o[z]);if(v!==undefined)o[l]=v;return o[l]};
const why3=()=>st3()==='lock'?`<div class="ff w3"><label>ALASAN PERUBAHAN (WAJIB)</label><textarea data-k3i="why" placeholder="Contoh: sesuai arahan atasan">${esc(E3.why||'')}</textarea></div>`:'';
const tf3=(p,v,ph,l)=>`<input class="i3" data-k3i="${p}" value="${esc(v)}" placeholder="${ph}" aria-label="${l||ph}"/>`;
const op3=(on,f,x,t,s)=>`<button type="button" class="o3 ${on?'on':''}" data-act="k3" data-f="${f}" ${x}><b>${t}</b><small>${s}</small></button>`;
const tot3=(a,z)=>{const t=sum3(a);return`<div class="t3 ${t===100&&!z?'ok':''}" id="t3">TOTAL BOBOT <b>${pt(t)}%${t<100?' · kurang '+pt(100-t)+'%':t>100?' · lebih '+pt(t-100)+'%':z?' · ada bobot 0%':' · pas'}</b></div>`};
const V3={
 pj:()=>`<small class="l3">TARGET PROJECT ${monF(month).toUpperCase()}</small>${tf3('n0',E3.n0,'Contoh: Program Dealer DSM','Target project')}<div class="ff w3"><label>TARGET TANGGAL</label><input type="date" data-k3i="d" value="${E3.d}"/></div>${why3()}`,
 sisa:()=>`<div class="p3e">Pilih yang mau dilanjut. Yang sudah selesai bulan lalu tidak dibawa.</div>${E3.ts.map((t,x)=>`<button type="button" class="o3 ck3 ${t.d?'on':''}" data-act="k3" data-f="tick" data-n="${x}"><i>${t.d?'✓':''}</i><b>${esc(t.n)}</b><small>bobot lama ${pt(t.w)}%</small></button>`).join('')||'<div class="empty">Tidak ada sisa pekerjaan bulan lalu.</div>'}${why3()}`,
 edit:()=>E3.nw?new3():`${E3.a.map((i,x)=>`<div class="e3" style="background:${C3[x%5][1]}"><div>${esc(i.s||i.n)}<small>${TY3[i.k]}</small></div>${step3('a.'+x+'.w',i.w,5,'Bobot '+(i.s||i.n))}${['rep','inc'].includes(i.k)?'<span class="x3" title="Selalu ada">🔒</span>':`<button type="button" class="x3 r" data-act="k3" data-f="rm" data-p="a" data-n="${x}" aria-label="Hapus">×</button>`}</div>${['num','proj','task'].includes(i.k)&&i.id?`<div class="r3 u3">${tf3('a.'+x+'.n',i.n,'Nama indikator')}${i.k==='num'?`<input class="i3 k" type="number" data-k3i="a.${x}.tv" value="${i.tv}" aria-label="Target"/>${tf3('a.'+x+'.u',i.u,'Satuan')}`:''}</div>`:''}`).join('')}${E3.a.length<5?`<button type="button" class="a3" data-act="k3" data-f="addi">+ TAMBAH INDIKATOR</button>`:'<div class="p3e">Maksimal 5 indikator per bulan.</div>'}${why3()}${tot3(E3.a,E3.a.some(i=>!+i.w))}`,
 rules:()=>`${E3.r.map((r,x)=>`<div class="c3"><div class="r3">${r.auto?`<b>${esc(r.n)} <em>otomatis dari ceklis</em></b>`:tf3('r.'+x+'.n',r.n,'Nama pelanggaran')}${r.auto?'':`<button type="button" class="x3 r" data-act="k3" data-f="rm" data-p="r" data-n="${x}" aria-label="Hapus">×</button>`}</div><div class="r3"><span>Potongan per kejadian</span>${step3('r.'+x+'.p',r.p,1,'Potongan')}</div><small class="l3">DIPOTONG DARI</small><div class="sg3">${[['i','SKOR INDIKATOR'],['t','TOTAL KPI']].map(o=>`<button type="button" class="${r.f===o[0]?'on':''}" data-act="k3" data-f="set" data-p="r.${x}.f" data-n="${o[0]}">${o[1]}</button>`).join('')}</div><div class="p3e">1 kejadian = total KPI turun ${pt(r.f==='i'?r.p*E3.w/100:+r.p)} poin</div></div>`).join('')}<button type="button" class="a3" data-act="k3" data-f="addr">+ TAMBAH ATURAN</button><div class="c3 r3"><span>Skor jadi 0 kalau lebih dari<small>Isi 0 kalau tidak dipakai</small></span>${step3('hz',E3.hz,1,'Batas kejadian')}</div>${why3()}`,
 vio:()=>{const at=isAtasan(),R=E3.rl;return`<small class="l3">JENIS PELANGGARAN</small>${R.map(r=>op3(E3.rid===r.id,'vr',`data-n="${r.id}"`,esc(r.n),cut3(r))).join('')}${at?op3(E3.rid==='x','vr','data-n="x"','Lainnya','Belum ada di aturan, isi sendiri'):''}
 ${at&&E3.rid==='x'?tf3('n',E3.n,'Nama pelanggaran'):''}${at?`<div class="c3"><div class="r3"><span>Besar potongan<small>Bebas ditentukan atasan</small></span>${step3('p',E3.p,1,'Potongan')}</div><small class="l3">DIPOTONG DARI</small><div class="sg3">${[['i','SKOR INDIKATOR'],['t','TOTAL KPI']].map(o=>`<button type="button" class="${E3.f===o[0]?'on':''}" data-act="k3" data-f="set" data-p="f" data-n="${o[0]}">${o[1]}</button>`).join('')}</div><div class="p3e">Total KPI turun ${pt(E3.f==='i'?E3.p*E3.w/100:+E3.p)} poin</div></div>`:''}
 <div class="ff w3"><label>TANGGAL</label><input type="date" data-k3i="d" value="${E3.d}" max="${TODAY}"/></div><div class="ff w3"><label>CATATAN${at?' (WAJIB)':''}</label><textarea data-k3i="c" placeholder="Contoh: terlambat 2 hari">${esc(E3.c)}</textarea></div>${E3.adj?'<div class="call v">Skor indikator ini sedang di-ADJUST. Potongan skor indikator tidak dihitung selama adjustment berlaku, potongan TOTAL KPI tetap jalan.</div>':''}`},
 prog:()=>E3.k==='num'?`<div class="c3 r3"><span>Aktual<small>Target ${pt(E3.tv)} ${esc(E3.u)}</small></span>${step3('av',E3.av,1,'Aktual')}</div>`:E3.ts.map((t,x)=>`<button type="button" class="o3 ck3 ${t.d?'on':''}" data-act="k3" data-f="tick" data-n="${x}"><i>${t.d?'✓':''}</i><b>${esc(t.n)}</b><small>${pt(t.w)}%</small></button>`).join(''),
 feat:()=>`<div class="p3e">Isi 0 kalau pekerjaannya tidak dihitung bulan ini.</div>${E3.a.map((f,x)=>`<div class="e3"><div>${f.id?esc(f.n)+`<small>${f.d?'Selesai':'Belum selesai'}</small>`:tf3('a.'+x+'.n',f.n,'Nama pekerjaan baru')}</div>${step3('a.'+x+'.w',f.w,5,'Bobot')}${f.id?'':`<button type="button" class="x3 r" data-act="k3" data-f="rm" data-p="a" data-n="${x}" aria-label="Hapus">×</button>`}</div>`).join('')}<button type="button" class="a3" data-act="k3" data-f="addf">+ TAMBAH PEKERJAAN</button>${why3()}${tot3(E3.a)}`};
function new3(){const n=E3.nw,pj=n.g==='p',hs=E3.a.some(i=>i.k==='dsm');
 return`<small class="l3">JENIS</small><div class="sg3">${[['p','PROJECT'],['c','CUSTOM']].map(o=>`<button type="button" class="${n.g===o[0]?'on':''}" data-act="k3" data-f="ng" data-n="${o[0]}">${o[1]}</button>`).join('')}</div>
 ${pj?`${hs?'':op3(n.k==='dsm','nk','data-n="dsm"','Dari menu Project','Target dan pekerjaan diisi di menu Project')}${op3(n.k==='proj','nk','data-n="proj"','Project baru','Isi tahap dan bobotnya sendiri')}`:op3(n.k==='num','nk','data-n="num"','Target vs aktual','Contoh: target 3 SOP, aktual 2')+op3(n.k==='task','nk','data-n="task"','Daftar tugas','Tiap tugas punya bobot, tinggal dicentang')}
 ${n.k==='dsm'?'':`<small class="l3">NAMA INDIKATOR</small>${tf3('nw.n',n.n,pj?'Contoh: Project Klaim':'Contoh: SOP Tim Data','Nama indikator')}`}${n.k==='num'?`<div class="r3 h2"><div><small class="l3">TARGET</small><input class="i3" type="number" data-k3i="nw.tv" value="${n.tv}" placeholder="3" aria-label="Target"/></div><div><small class="l3">SATUAN</small>${tf3('nw.u',n.u,'dokumen','Satuan')}</div></div>`:''}
 ${n.k==='proj'||n.k==='task'?`<small class="l3">${n.k==='proj'?'TAHAP':'TUGAS'} DAN BOBOT</small>${n.ts.map((t,x)=>`<div class="r3">${tf3('nw.ts.'+x+'.n',t.n,'Nama '+(n.k==='proj'?'tahap ':'tugas ')+(x+1))}${step3('nw.ts.'+x+'.w',t.w,5,'Bobot')}<button type="button" class="x3 r" data-act="k3" data-f="rm" data-p="nw.ts" data-n="${x}" aria-label="Hapus">×</button></div>`).join('')}<button type="button" class="a3" data-act="k3" data-f="addt">+ TAMBAH ${n.k==='proj'?'TAHAP':'TUGAS'}</button>${tot3(n.ts)}`:''}
 <div class="k3f">${b3('KEMBALI','back')}${b3('TAMBAHKAN','addok','','p')}</div>`}
const draw3=()=>{const b=$('#b3');if(!b)return;b.innerHTML=V3[E3.t]();const f=$('#mm .mf');if(f)f.style.display=E3.nw?'none':''};
function open3(t,title,o,send){E3=Object.assign({t,why:''},o);modal(title,`<div id="b3"></div>`,async()=>{await send();toast('Tersimpan.')});draw3()}
const need3=()=>{if(st3()==='lock'&&!E3.why.trim())throw new Error('Alasan wajib diisi karena sudah lewat tanggal 5.')},i3=id=>S.cfg.items.find(i=>i.id===id);
const F3={
 gom:e=>{month=e.dataset.n;tab.dsm='ft';refresh()},
 pj:()=>{const j=S.cfg.pj||{};open3('pj','ATUR TARGET',{tt:0,n0:j.t||'',x:0,d:j.d||month+'-'+String(new Date(+month.slice(0,4),+month.slice(5),0).getDate()).padStart(2,'0')},async()=>{need3();await call('pj.save',{month,t:E3.n0,d:E3.d,why:E3.why})})},
 sisa:()=>act(async()=>{const l=await call('pj.sisa',{month});open3('sisa','SISA BULAN LALU',{ts:l.map(x=>({...x,d:1}))},async()=>{need3();await call('pj.take',{month,why:E3.why,ids:E3.ts.filter(t=>t.d).map(t=>t.id)})})}),
 edit:()=>open3('edit','ATUR INDIKATOR',{a:cl3(S.cfg.items)},async()=>{need3();await call('cfg.save',{month,why:E3.why,items:E3.a})}),
 copy:async()=>{let why='';if(st3()==='lock'){why=await askNote('Salin susunan bulan lalu?','Alasan (wajib, sudah lewat tanggal 5)',true);if(!why||why===true)return}else if(S.cfg&&!S.cfg.baru&&!await confirmBox('Timpa susunan '+monF(month)+' dengan salinan bulan lalu?','Ya, salin'))return;await act(async()=>{await call('cfg.copy',{month,why});await refresh();toast('Indikator, bobot, dan aturan disalin.')})},
 rules:e=>{const i=i3(e.dataset.id);open3('rules','ATURAN POTONGAN · '+esc(i.s),{r:cl3(i.rules),hz:i.hz,w:i.w},async()=>{need3();await call('cfg.rules',{month,id:i.id,rules:E3.r.map(r=>({...r,p:+r.p})),hz:E3.hz,why:E3.why})})},
 vio:e=>{const i=i3(e.dataset.id),R=i.rules.filter(r=>!r.auto),r=R[0];open3('vio','CATAT PELANGGARAN · '+esc(i.s),{rl:R,rid:r?r.id:'x',n:'',p:r?r.p:5,f:r?r.f:'i',w:i.w,d:TODAY.slice(0,7)===month?TODAY:month+'-01',c:'',adj:(S.adjCur||{})[i.id]!=null},async()=>{await call('vio.add',{month,id:i.id,rid:E3.rid,n:E3.n,p:E3.p,f:E3.f,d:E3.d,c:E3.c})})},
 vdel:async e=>{const x={month,id:e.dataset.id,vid:e.dataset.v};if(!await confirmBox('Hapus catatan pelanggaran ini?','Ya, hapus'))return;await act(async()=>{await call('vio.del',x);await refresh();toast('Catatan dihapus.')})},
 prog:e=>{const i=i3(e.dataset.id);open3('prog','UPDATE PROGRES · '+esc(i.s),cl3({k:i.k,tv:i.tv,av:i.av,u:i.u,ts:i.ts||[]}),async()=>{await call('cfg.prog',{month,id:i.id,av:E3.av,d:E3.ts.map((t,x)=>t.d?x:-1)})})},
 feat:()=>open3('feat','BOBOT PEKERJAAN',{a:S.feats.filter(f=>f.status!=='Dibatalkan').map(f=>({id:f.id,n:f.name,w:f.w,d:f.status==='Selesai'}))},async()=>{need3();await call('cfg.feat',{month,why:E3.why,f:E3.a})}),
 stp:e=>{const p=e.dataset.p;path3(p,Math.max(0,Math.round(((+path3(p)||0)+ +e.dataset.n)*10)/10));draw3()},set:e=>{path3(e.dataset.p,e.dataset.n);draw3()},
 rm:e=>{path3(e.dataset.p).splice(+e.dataset.n,1);draw3()},addr:()=>{E3.r.push({id:'r'+Date.now(),n:'',p:10,f:'i'});draw3()},addf:()=>{E3.a.push({n:'',w:Math.max(0,100-sum3(E3.a))});draw3()},
 addi:()=>{E3.nw={g:'p',k:'proj',n:'',tv:'',u:'',ts:[{n:'',w:50},{n:'',w:50}]};draw3()},addt:()=>{E3.nw.ts.push({n:'',w:Math.max(0,100-sum3(E3.nw.ts))});draw3()},ng:e=>{E3.nw.g=e.dataset.n;E3.nw.k=e.dataset.n==='p'?'proj':'num';draw3()},nk:e=>{E3.nw.k=e.dataset.n;draw3()},back:()=>{E3.nw=null;draw3()},
 addok:()=>{const n=E3.nw,L=n.k==='proj'||n.k==='task';if(n.k!=='dsm'&&!n.n.trim())return toast('Nama indikator wajib diisi.');if(n.k==='num'&&!(+n.tv>0))return toast('Target wajib diisi.');if(L&&(sum3(n.ts)!==100||n.ts.some(t=>!t.n.trim())))return toast('Isi semua nama, total bobot harus 100%.');E3.a.push({k:n.k,n:n.k==='dsm'?'Project':n.n.trim(),w:Math.max(0,100-sum3(E3.a)),tv:+n.tv,u:n.u,ts:n.ts});E3.nw=null;draw3()},
 vr:e=>{E3.rid=e.dataset.n;const r=E3.rl.find(z=>z.id===E3.rid);if(r){E3.p=r.p;E3.f=r.f}draw3()},tick:e=>{const t=E3.ts[+e.dataset.n];t.d=t.d?0:1;draw3()}};
document.addEventListener('input',e=>{const p=e.target.dataset&&e.target.dataset.k3i;if(!p||!E3)return;path3(p,e.target.type==='number'?Math.max(0,+e.target.value||0):e.target.value);const t=$('#t3');if(t&&/\.w$/.test(p)){const d=document.createElement('div');d.innerHTML=tot3(E3.nw?E3.nw.ts:E3.a);t.replaceWith(d.firstChild)}});
function openAdj(x){
 const k=K(),row=k.rows[x],key=KI[x].key,sys=row.length>4?row[4]:row[1],ad=row.length>5?row[5]:false,w=row[2],cur=row[1];
 const sysR=sys==null?null:Math.round(sys*10)/10,start=cur==null?0:Math.round(cur*10)/10,pts0=cur==null?0:cur/100*w,tot0=k.total,hist=adjHist(key);
 modal('Adjust · '+KI[x].n+(kTag(row)?' ('+esc(kTag(row))+')':''),`<div class="ajc"><div><small>SISTEM</small><b>${sysR==null?'—':pt(sysR)+'%'}</b></div><div class="ajar">→</div><div class="ajn"><small>SKOR BARU</small><b id="ajv">${pt(start)}%</b></div></div>
 <div class="ajd" id="ajd"></div>
 <input type="range" id="ajr" min="0" max="100" step="1" value="${start}" style="width:100%;accent-color:#6d4ae0"/>
 <div class="ajrow"><button type="button" class="ajs" data-d="-5">−</button><input class="ajnum" name="score" id="ajnum" type="number" min="0" max="100" step="0.1" value="${start}" required/><button type="button" class="ajs" data-d="5">+</button></div>
 <div class="ajch">${sysR==null?'':`<span data-v="${sysR}">Sistem</span>`}${[70,90,100].map(v=>`<span data-v="${v}">${v}</span>`).join('')}</div>
 <div class="ajlb">DAMPAK</div><div class="ajim"><div class="r"><span>Poin ${esc(K().items[x].s)} (bobot ${w}%)</span><b id="ajp"></b></div><div class="r"><span>Total KPI</span><b id="ajt"></b></div></div>
 <div class="ajlb">ALASAN (WAJIB)</div><div class="ff w"><textarea name="reason" id="ajre" maxlength="300" required minlength="5" placeholder="Kenapa skor ini disesuaikan?"></textarea></div>
 <div class="ajch" id="ajrc">${['Data sistem belum update','Kondisi di luar kendali','Pencapaian di luar sistem'].map(t=>`<span data-t="${esc(t)}">${esc(t)}</span>`).join('')}</div>
 ${ad?`<div style="margin-top:8px"><button type="button" class="link" style="color:var(--red);font-weight:800" data-act="kadjrv" data-x="${x}">↺ Kembalikan ke sistem</button> <span class="hint">(alasan wajib diisi di atas)</span></div>`:''}
 ${hist.length?`<div class="khs"><b>Riwayat</b>${hist.map(h=>`<div class="kh"><i></i><div><b>${h.revert?'Dikembalikan ke sistem':pct(h.score)}</b> · ${esc(h.by)} · ${niceT(h.at)}<small>${esc(h.reason)}</small></div></div>`).join('')}</div>`:''}`,
 async f=>{await call('kpi.adjust',{month,key,score:f.get('score'),reason:f.get('reason')});toast('Adjustment tersimpan.')},'Simpan adjustment');
 const R=$('#ajr'),N=$('#ajnum'),upd=()=>{let v=parseFloat(N.value);if(!isFinite(v))v=0;v=Math.max(0,Math.min(100,v));const np=v/100*w,dl=sysR==null?null:Math.round((v-sysR)*10)/10;
  $('#ajv').textContent=pt(v)+'%';$('#ajp').textContent=pt(pts0)+' → '+pt(np);$('#ajt').textContent=pt(tot0)+' → '+pt(tot0-pts0+np);
  const e=$('#ajd');e.className='ajd'+(dl==null||dl===0?' z':dl<0?' dn':'');e.textContent=dl==null?'Belum ada nilai sistem':dl===0?'Sama dengan sistem':(dl>0?'▲ +':'▼ −')+Math.abs(dl)+' poin skor dari sistem'};
 const setv=v=>{v=Math.max(0,Math.min(100,v));N.value=Math.round(v*10)/10;R.value=Math.round(v);upd()};
 R.oninput=()=>setv(+R.value);N.oninput=()=>{R.value=Math.round(Math.max(0,Math.min(100,parseFloat(N.value)||0)));upd()};
 $('#mm').querySelectorAll('.ajs').forEach(b=>b.onclick=()=>setv((parseFloat(N.value)||0)+(+b.dataset.d)));
 $('#mm').querySelectorAll('.ajch span[data-v]').forEach(b=>b.onclick=()=>setv(+b.dataset.v));
 $('#mm').querySelectorAll('#ajrc span').forEach(b=>b.onclick=()=>{$('#ajre').value=b.dataset.t});
 upd()}
async function adjRevert(x){
 const re=$('#ajre'),reason=re?re.value.trim():'';if(reason.length<5){toast('Isi alasan dulu (min. 5 karakter).');if(re){re.focus();re.style.borderColor='var(--red)'}return}
 await act(async()=>{await call('kpi.adjust.revert',{month,key:KI[x].key,reason});close();await refresh();toast('Dikembalikan ke nilai sistem.')})}
async function doSnap(){if(!await confirmBox('Tutup periode '+monF(month)+'? Angka KPI dibekukan.'+(()=>{const p=dsmStats().prog;return p!=null&&p<100?' Project baru '+Math.round(p)+'%, jadi ditutup sebagai Tidak Tercapai dengan skor sesuai progres.':''})(),'Ya, tutup'))return;await act(async()=>{await call('kpi.close',{month});await refresh();toast('Periode '+monF(month)+' ditutup.')})}
async function doReopen(){const n=await askNote('Buka kembali periode '+monF(month)+'?','Alasan (wajib)',true);if(!n||n===true)return;await act(async()=>{await call('kpi.reopen',{month,reason:n});await refresh();toast('Periode dibuka kembali.')})}

/* ================= riwayat ================= */
function histTable(list){return`<div class="tw"><table class="t"><thead><tr><th>Waktu</th><th>Oleh</th><th>Entitas</th><th>Aksi</th><th>Rincian</th></tr></thead><tbody>${list.map(a=>`<tr><td>${niceT(a.at)}</td><td>${esc(a.by)}</td><td><span class="badge b-b">${esc(a.ent)}</span></td><td>${esc(a.act)}</td><td>${esc(a.txt)}${a.reason?` <span class="hint">· ${esc(a.reason)}</span>`:''}</td></tr>`).join('')||'<tr><td colspan="5" class="empty">Belum ada riwayat.</td></tr>'}</tbody></table></div>`}
function vHist(){const ents=['all',...new Set(S.audit.map(a=>a.ent))];return`<div class="card">${sec('Audit trail','Tidak bisa dihapus, walau record utamanya dibatalkan · menampilkan 400 terakhir',`<select class="f" id="fhist">${ents.map(e=>`<option value="${esc(e)}" ${fHist===e?'selected':''}>${e==='all'?'Semua entitas':esc(e)}</option>`).join('')}</select>`)}${histTable(S.audit.filter(a=>fHist==='all'||a.ent===fHist))}</div>`}

/* ================= pengaturan: PENGGUNA & PIN ================= */
const BASIS=new URL('./',location.href).href.split(/[?#]/)[0];
function vSet(){
 const T={link:vUsers,hol:vHol,pol:vPol,data:vData};if(!T[tab.set])tab.set='link';
 return`<div class="card"><div class="tabs t5">${[['link','Pengguna & PIN'],['hol','Kalender Libur'],['pol','Kebijakan'],['data','Data']].map(t=>`<button class="tab ${tab.set===t[0]?'on':''}" data-st="${t[0]}">${t[1]}</button>`).join('')}</div>${T[tab.set]()}</div>`}
const RN5={admin:['b-v','Admin'],viewer:['b-b','Atasan · lihat, adjust, catat pelanggaran'],management:['b-a','Management · lihat saja'],member:['b-x','Anggota · Tim KPI']};
function vUsers(){
 const me=S.users.find(u=>u.id===S.me.id)||{},bl=S.users.filter(u=>u.active&&u.id!==S.me.id&&(pakaiPin(u)?!u.hasPin:!u.hasLink)).length;
 const kart=u=>{const pin=pakaiPin(u),r=pin&&u.other?['b-o','Anggota · Divisi lain']:RN5[u.role],st=pin?(!u.hasPin?['b-r','PIN belum dibuat']:u.kunci==='admin'?['b-r','PIN terkunci, perlu reset']:u.kunci?['b-a','Terkunci sampai '+u.kunci]:u.pinTemp?['b-a','Belum ganti PIN awal']:['b-g','PIN aktif']):(u.hasLink?['b-g','Link aktif']:['b-r','Link belum dibuat']);
  return`<div class="card ucard ${u.active?'':'off'}"><div class="uh">${av(u.name,44)}<div><b>${esc(u.name)}</b><div class="ubg"><span class="badge ${r[0]}">${r[1]}</span><span class="badge ${u.active?st[0]:'b-r'}">${u.active?st[1]:'Dimatikan'}</span></div></div></div>
  <div class="hint">${u.last?'Terakhir dibuka '+niceT(u.last):'Belum pernah dibuka'}</div>
  ${u.dev.length?`<div class="dv5">${u.dev.map(d=>`<div><span>${esc(d.label)}<small>terakhir ${niceT(d.last)}</small></span><button class="link dng" data-act="udev" data-id="${d.id}" data-n="${esc(u.name+' · '+d.label)}">Hapus</button></div>`).join('')}${pin?'':`<small>${u.dev.length} dari 2 perangkat</small>`}</div>`:''}
  ${u.role==='viewer'||u.role==='management'?`<label class="tg"><input type="checkbox" data-act="nom" data-id="${u.id}" ${u.nominal?'checked':''}/> Boleh lihat nominal insentif dan lampiran</label>`:''}
  <div class="ub">${pin?`<button class="btn s" data-act="upin" data-id="${u.id}">${u.hasPin?'RESET PIN':'BUAT PIN'}</button>`:`<button class="btn s" data-act="ulink" data-id="${u.id}">${u.hasLink?'BUAT LINK BARU':'BUAT LINK'}</button>`}<button class="btn s" data-act="uedit" data-id="${u.id}">UBAH</button>${u.id===S.me.id?`<button class="btn s" data-act="ukey">${u.hasKey?'GANTI KUNCI CADANGAN':'BUAT KUNCI CADANGAN'}</button>`:`<button class="btn s ${u.active?'d':''}" data-act="uact" data-id="${u.id}">${u.active?'MATIKAN':'AKTIFKAN'}</button>`}</div></div>`};
 const grp=(t,s,f)=>{const l=S.users.filter(f);return l.length?`<div class="g5"><h3>${t}</h3><p>${s}</p></div><div class="g g3">${l.map(kart).join('')}</div>`:''};
 return`${me.hasKey?'':'<div class="call w" style="margin-bottom:12px">Kunci cadangan belum dibuat. Tanpa itu, kalau kamu lupa PIN, akses Admin hanya bisa dipulihkan lewat server.</div>'}
 <div class="lb5"><div><small class="l3">LINK BERSAMA UNTUK TIM</small><code>${esc(BASIS)}</code></div><button class="btn s" data-act="salin" data-v="${esc(BASIS)}">SALIN</button></div>
 <div class="k3f kn" style="margin:0 0 4px">${bl?`<button class="btn s" data-act="uawal">BUAT AKSES UNTUK ${bl} ORANG</button>`:''}<button class="btn s p" data-act="uadd">+ TAMBAH PENGGUNA</button></div>
 ${grp('Link khusus','Atasan dan Management. Langsung masuk tanpa PIN, maksimal 2 perangkat.',u=>!pakaiPin(u))}${grp('Pakai PIN','Admin, Tim, dan Divisi lain. Buka link bersama, pilih nama, isi PIN 4 angka.',pakaiPin)}`}
const vHol=()=>`${sec('Hari libur / non-kerja','Dikecualikan dari kewajiban report (terpisah dari izin/cuti)',bt('+ Tambah','hadd','s p'))}${[...S.holidays].sort((a,b)=>a.d.localeCompare(b.d)).map(h=>`<div class="row"><span><b>${nice(h.d)}</b> · ${esc(h.l)}</span><button class="link dng" data-act="hdel" data-id="${h.id}">Hapus</button></div>`).join('')||'<div class="empty">Belum ada hari libur.</div>'}`;
function vPol(){const p=S.policy;return`<form id="polf"><div class="row"><span>Target minimal capaian KPI (%, 50–100)</span><input class="f" style="width:80px" type="number" name="tg" min="50" max="100" step="1" value="${p.target||85}"/></div><div class="row"><span>Batas ukuran lampiran (MB, maks. 10)</span><input class="f" style="width:80px" type="number" name="mb" min="1" max="10" step="1" value="${p.maxAttachMb}"/></div><div class="row"><span>Report dengan komplain terbuka belum dihitung di angka AKTUAL Reporting<small class="hint" style="display:block">Hanya info, tidak mengubah skor</small></span><input type="checkbox" name="hold" ${p.holdComplaint?'checked':''}/></div><div class="row"><span>Pencairan telat ikut menurunkan angka Hitung Tepat Waktu<small class="hint" style="display:block">Hanya info, tidak mengubah skor</small></span><input type="checkbox" name="pay" ${p.payInScore?'checked':''}/></div><p style="margin-top:12px">${bt('Simpan kebijakan','pol-save','p')}</p></form>`}
const vData=()=>`${sec('Data','Pindahan dari Google Sheets dan salinan cadangan')}<div class="row"><span><b>Impor data lama</b><small class="hint" style="display:block">Unggah file Excel dari Google Sheets, lalu zip lampiran dari Drive</small></span><a class="btn s" href="impor.php">BUKA</a></div><div class="row"><span><b>Unduh cadangan</b><small class="hint" style="display:block">Satu file berisi semua data (tanpa lampiran). Simpan di tempat pribadi. Server juga menyimpan cadangan harian 14 hari terakhir.</small></span><a class="btn s" href="impor.php?cadangan=1">UNDUH</a></div>`;
async function salin(v){let ok=false;try{await navigator.clipboard.writeText(v);ok=true}catch(_){const t=document.createElement('textarea');t.value=v;t.style.cssText='position:fixed;opacity:0';($('#mm .modal')||document.body).appendChild(t);t.select();try{ok=document.execCommand('copy')}catch(_){}t.remove()}toast(ok?'Disalin.':'Tidak bisa menyalin otomatis. Tekan lama teksnya.')}
/* link, PIN, dan kunci hanya bisa dilihat sekali */
const pakaiPin=u=>u.role==='member'||u.role==='admin';
function rahasia(judul,isi,ket){modal(judul,`<div class="call w">Hanya tampil sekali. Salin sekarang, lalu kirim lewat chat pribadi.</div>${isi.map(i=>`<div class="rh5"><small class="l3">${esc(i[0])}</small><div><code class="${i[2]?'pin':''}">${esc(i[1])}</code><button type="button" class="btn s" data-act="salin" data-v="${esc(i[1])}">SALIN</button></div></div>`).join('')}${ket?`<p class="hint">${ket}</p>`:''}`,()=>true,'',true)}
const urlK=t=>BASIS+'#k='+t,urlC=t=>BASIS+'#c='+t;
const hasilAkses=(n,r)=>r.pin?rahasia('PIN awal · '+esc(n),[['PIN AWAL '+n.toUpperCase(),r.pin,1],['LINK BERSAMA',BASIS]],'Saat pertama masuk, '+esc(n)+' diminta membuat PIN sendiri.'):rahasia('Link khusus · '+esc(n),[['LINK KHUSUS '+n.toUpperCase(),urlK(r.link)]],'Siapa pun yang memegang link ini bisa masuk sebagai '+esc(n)+'. Berlaku di maksimal 2 perangkat.');
function openUser(){modal('Tambah pengguna',`<div class="fg">${inp('name','Nama','text','','required maxlength="60"')}${sel('role','Peran',[['member','Anggota · Tim KPI'],['memberO','Anggota · Divisi lain (tidak masuk KPI)'],['viewer','Atasan (lihat, adjust, catat pelanggaran)'],['management','Management (hanya lihat)'],['admin','Admin']],'member')}</div><div class="call w" id="othn" style="margin-top:12px;display:none">Fitur sama seperti Anggota (ceklis, task sendiri, izin/cuti), tapi <b>tidak masuk hitungan KPI</b>.</div><div class="hint" style="margin-top:10px">Setelah disimpan, muncul PIN awal (Anggota, Admin) atau link khusus (Atasan, Management).</div>`,async f=>{const r=f.get('role');const x=await call('user.add',{name:f.get('name'),role:r==='memberO'?'member':r,other:r==='memberO'});await refresh();hasilAkses(x.name,x);return'tetap'});
 const rs=document.querySelector('#mf [name=role]');if(rs)rs.onchange=()=>{$('#othn').style.display=rs.value==='memberO'?'block':'none'}}
function openUserEdit(id){const u=S.users.find(x=>x.id===id);modal('Ubah pengguna · '+esc(u.name),`<div class="fg">${inp('name','Nama','text',u.name,'required maxlength="60"')}${inp('email','Email (opsional, hanya catatan)','email',u.email||'')}${u.role==='member'?sel('grp','Kelompok',[['kpi','Tim KPI'],['oth','Divisi lain (tidak masuk KPI)']],u.other?'oth':'kpi'):''}</div>${u.role==='member'?'<div class="hint" style="margin-top:10px">Pindah kelompok berlaku untuk periode yang masih berjalan. Periode yang sudah ditutup tidak berubah.</div>':''}`,async f=>{const p={id,name:f.get('name'),email:f.get('email')};if(u.role==='member')p.other=f.get('grp')==='oth';await call('user.update',p);toast('Tersimpan.')})}
const keluar=()=>location.replace(BASIS);
function openAkun(){const pin=pakaiPin(S.me);modal('Akun',`<div class="uh" style="margin-bottom:14px">${av(S.me.name,44)}<div><b>${esc(S.me.name)}</b><div class="hint">${pin&&S.me.other?'Anggota · Divisi lain':RN5[S.me.role][1]}</div></div></div><div class="k3f">${pin?b3x('UBAH PIN','mepin',''):''}${b3x('LOGOUT','logout','d')}</div>${pin?'':'<p class="hint">Setelah LOGOUT, masuk lagi lewat link khusus yang sama di perangkat ini.</p>'}`,()=>true,'',true)}
const b3x=(t,a,k)=>`<button type="button" class="btn ${k}" data-act="${a}">${t}</button>`;
function openMePin(){const f=(n,l)=>`<div class="ff w3"><label>${l}</label><input name="${n}" type="password" inputmode="numeric" pattern="[0-9]{4}" maxlength="4" autocomplete="off" required/></div>`;modal('Ubah PIN',f('a','PIN sekarang')+f('b','PIN baru (4 angka)')+f('c','Ulangi PIN baru'),async x=>{if(x.get('b')!==x.get('c'))throw new Error('PIN baru dan ulangannya tidak sama.');await call('me.pin',{pin:x.get('a'),baru:x.get('b')});toast('PIN sudah diganti.')})}
async function doExport(kind){
 await act(async()=>{toast('Menyiapkan CSV…');const r=await call('export.csv',{kind,month,member:fMember});const url=URL.createObjectURL(new Blob([r.csv],{type:'text/csv;charset=utf-8'}));
  const a=document.createElement('a');a.href=url;a.download=r.filename;document.body.appendChild(a);a.click();a.remove();toast('Ekspor '+r.rows+' baris → '+r.filename)})}

/* ================= events ================= */
document.addEventListener('click',e=>{
 const bg=e.target.closest('[data-act="mclose"]');if(bg&&!e.target.closest('[data-stop]')){close();return}
 const pgEl=e.target.closest('[data-pg]');if(pgEl){page=pgEl.dataset.pg;rrOpen=false;moreOpen=false;close();shell();window.scrollTo(0,0);if(page==='history'||page==='dashboard')refresh(true);return}
 const rt=e.target.closest('[data-rt]');if(rt){tab.rep=rt.dataset.rt;shell();return}
 const it=e.target.closest('[data-it]');if(it){tab.inc=it.dataset.it;shell();return}
 const iv=e.target.closest('[data-iv]');if(iv){tab.incv=iv.dataset.iv;shell();return}
 const dt=e.target.closest('[data-dt]');if(dt){tab.dsm=dt.dataset.dt;shell();return}
 const st=e.target.closest('[data-st]');if(st){tab.set=st.dataset.st;shell();return}
 const el=e.target.closest('[data-act]');if(!el)return;
 const a=el.dataset.act,id=el.dataset.id,d=el.dataset.d;
 const find=(arr)=>S[arr].find(x=>x.id===id);
 const m={cmode:()=>{cmode=el.dataset.v;shell()},mview:()=>{mxView=el.dataset.v;shell()},mspan:()=>{mxSpan=el.dataset.v;shell()},wkp:()=>{mxWk=Dm.addDays(mxWeek(),7*(+el.dataset.v));shell()},mfl:()=>{const id=el.dataset.id;mOff[id]=!mOff[id];if(members().every(u=>mOff[u.id]))mOff={};const on=members().filter(u=>!mOff[u.id]);fMember=on.length===1?on[0].id:'all';shell()},more:()=>{moreOpen=true;shell()},moreclose:()=>{moreOpen=false;shell()},xclose:close,mclose:()=>{},reload:()=>refresh(),day:()=>openDay(d,el.dataset.u),cin:()=>openCin(id),chk:()=>doChk(el.dataset.t,d),void:()=>doVoid(id),
  task:()=>openTask(id),tdel:()=>delTask(id),thide:()=>hideTask(id),tshow:()=>showTask(id),tinfo:()=>openTaskInfo(id),incinfo:()=>openIncInfo(id),incmenu:()=>incMenu(id),incdel:()=>delInc(id),kx:()=>el.closest('.kc2').classList.toggle('open'),kadj:()=>openAdj(+el.dataset.x),kadjrv:()=>adjRevert(+el.dataset.x),extra:()=>openExtra(id),leave:openLeave,'lv-ok':()=>setLeave(id,'Disetujui'),'lv-no':()=>setLeave(id,'Ditolak'),'lv-cx':()=>setLeave(id,'Dibatalkan'),
  inc:()=>openInc(id),ms:()=>openMs(id),msinfo:()=>openMsInfo(id),ftinfo:()=>openFtInfo(id),ft:()=>openFt(id),msdel:()=>delMs(id),rrtoggle:()=>{const cd=el.closest('.rrc');rrOpen=!rrOpen;cd.classList.toggle('open',rrOpen)},msort:()=>{const k=el.dataset.k;msort=msort.k===k?{k,d:-msort.d}:{k,d:1};shell()},ftdel:()=>delFt(id),mp:()=>mpOpen(el),k3:()=>F3[el.dataset.f](el),snap:doSnap,reopen:doReopen,uadd:openUser,uedit:()=>openUserEdit(id),
  exp:()=>doExport(el.dataset.k),'att-open':()=>openAtt(id),'att-mgr':()=>openAttMgr(el.dataset.et,el.dataset.eid),'att-del':()=>delAtt(id),
  'go-kpi':()=>{page='kpi';shell()},'go-rep':()=>{page='reporting';tab.rep='mx';shell()},'go-leave':()=>{page='reporting';tab.rep='leave';shell()},'go-inc':()=>{page='insentif';shell()},'go-dsm':()=>{page='dsm';shell()},
  ulink:async()=>{const u=find('users');if(u.hasLink&&!await confirmBox('Buat link baru untuk '+u.name+'? Link lama mati dan semua perangkatnya keluar.','Ya, buat'))return;await act(async()=>{const r=await call('user.link',{id});await refresh();hasilAkses(r.name,r)})},
  upin:async()=>{const u=find('users');if(u.hasPin&&!await confirmBox('Reset PIN '+u.name+'? PIN lama mati'+(u.id===S.me.id?'. Perangkat ini tetap masuk, perangkat lainmu keluar.':' dan semua perangkatnya keluar.'),'Ya, reset'))return;await act(async()=>{const r=await call('user.pin',{id});await refresh();hasilAkses(r.name,r)})},
  uawal:async()=>{if(!await confirmBox('Buat link atau PIN untuk semua orang yang belum punya?','Ya, buat'))return;await act(async()=>{const r=await call('user.awal');await refresh();rahasia('Akses awal',[['LINK BERSAMA UNTUK TIM',BASIS],...r.map(x=>x.pin?['PIN AWAL '+x.name.toUpperCase(),x.pin,1]:['LINK KHUSUS '+x.name.toUpperCase(),urlK(x.link)])],'Kirim ke masing-masing orang lewat chat pribadi, jangan ke grup.')})},
  ukey:async()=>{const u=S.users.find(x=>x.id===S.me.id);if(u.hasKey&&!await confirmBox('Ganti kunci cadangan? Kunci yang lama langsung tidak berlaku.','Ya, ganti'))return;await act(async()=>{const r=await call('key.new');await refresh();rahasia('Kunci cadangan',[['KUNCI CADANGAN ADMIN',urlC(r.kunci)]],'Dipakai sekali saja kalau lupa PIN atau PIN terkunci. Simpan di luar HP ini, misalnya email atau Drive pribadi. Jangan dibagikan.')})},
  udev:async()=>{if(!await confirmBox('Hapus perangkat '+el.dataset.n+'? Perangkat itu langsung keluar.','Ya, hapus'))return;await act(async()=>{await call('user.dev.del',{dev:id});await refresh();toast('Perangkat dihapus.')})},
  salin:()=>salin(el.dataset.v),akun:openAkun,mepin:openMePin,logout:async()=>{if(!await confirmBox('Keluar dari aplikasi di perangkat ini?','Ya, logout'))return;await act(async()=>{await call('me.logout');keluar()})},
  uact:async()=>{const u=find('users');await act(async()=>{if(u.active&&!await confirmBox('Matikan akses '+u.name+'? Semua perangkatnya langsung keluar.','Ya, matikan'))return;await call('user.active',{id,active:!u.active});await refresh()})},
  nom:async()=>{await act(async()=>{await call('user.nominal',{id,value:el.checked});await refresh()})},
  hadd:()=>modal('Tambah hari libur',`<div class="fg">${inp('d','Tanggal','date','','required')}${inp('l','Keterangan','text','','required')}</div>`,async f=>{await call('holiday.add',{d:f.get('d'),l:f.get('l')})}),
  hdel:async()=>{if(!await confirmBox('Hapus hari libur ini?','Ya, hapus'))return;await act(async()=>{await call('holiday.remove',{id});await refresh()})},
  'pol-save':async()=>{const f=new FormData($('#polf'));await act(async()=>{await call('settings.save',{holdComplaint:f.get('hold')==='on',payInScore:f.get('pay')==='on',maxAttachMb:f.get('mb'),target:f.get('tg')});await refresh();toast('Kebijakan tersimpan.')})}
 };(m[a]||(()=>{}))()});
document.addEventListener('change',e=>{
 if(e.target.name==='status'&&$('#offbox'))$('#offbox').style.display=e.target.value==='Nonaktif'?'':'none';
 if(e.target.id==='fmember'){fMember=e.target.value;shell()}
 else if(e.target.id==='fhist'){fHist=e.target.value;shell()}});
document.addEventListener('keydown',e=>{if(e.key==='Escape')close()});
if(INIT&&INIT.me){S=INIT;skew=Date.parse(S.now+'+07:00')-Date.now();TODAY=NOW().slice(0,10);month=S.month;loading=false;if(!S.users.some(u=>u.id===fMember))fMember='all';shell()}else{shell();refresh()}
if(location.hash)history.replaceState(null,'',location.pathname);
})();
