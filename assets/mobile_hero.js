/* Hero Beranda HP. Pace = capaian SELL THRU / time gone (hari kerja). Data dari V6X (apiExec), tanpa request baru.
   Foto, tulisan, tingkat pencapaian, efek, dan jadwal: assets/tampilan.js (diatur di Admin › Sistem › Hari Libur). */
(function(){
 if(window.dsmMobileHero)return;window.dsmMobileHero=1;
 function calc(){
  try{
   if(typeof V6X==='undefined'||!V6X||!V6X.data||V6X.drill)return null;
   const d=V6X.data,node=(d.level==='ASM'||d.level==='SALES')?d.nodes.O:d.nodes.N;if(!node)return null;
   const m=v6XM(node,'ALL','st');if(!(m.t>0)||!(d.days>0))return {normal:true,run:d.run,days:d.days};
   const cap=m.a/m.t*100,tg=d.run/d.days*100,pace=tg>0?cap/tg*100:100;
   return {cap,tg,pace,run:d.run,days:d.days};
  }catch(e){return null;}
 }
 const f1=v=>String(Math.round(v*10)/10).replace('.',',');
 function build(){
  if(window.dsmTrHold)return;/* halaman lama masih ditahan transisi; dibangun saat halaman baru ditampilkan */
  const main=document.getElementById('main'),view=document.getElementById('view');
  document.body.classList.toggle('dsmBerandaPage',typeof PAGE!=='undefined'&&PAGE==='beranda');
  const off=()=>{const o=document.getElementById('dsmHero');if(o)o.remove();if(main)main.classList.remove('dsmHeroOn');page(false);};
  if(!main||!view||typeof PAGE==='undefined'||PAGE!=='beranda')return off();
  const c=calc(),old=document.getElementById('dsmHero');
  if(!c||!window.dsmTamp)return off();
  const o=window.dsmTamp.hero(c),sig=[o.sapa,o.im,o.ch,o.ef,o.judul,o.nilai,o.label,o.gelap,c.cap==null?'':Math.round(c.cap*10),c.run].join('|');
  if(old&&old.dataset.sig===sig&&main.firstElementChild===old&&main.classList.contains('dsmHeroOn'))return;
  if(old)old.remove();
  main.classList.remove('dsmHeroOn');
  const cs=getComputedStyle(main);main.style.setProperty('--hsPx',(parseFloat(cs.paddingLeft)||0)+'px');
  const el=document.createElement('section');el.id='dsmHero';el.dataset.sig=sig;el.setAttribute('aria-label','Ringkasan suasana pencapaian');
  el.className=(o.malam?'malam':'')+(o.gelap?' t'+o.gelap:'');
  const nm=(BOOT&&BOOT.user&&BOOT.user.nama)||'';
  const ach=c.cap==null?'—':f1(c.cap)+'%',tg=c.tg==null?'—':f1(c.tg)+'%',pc=o.nilai==null?'':o.nilai+'%';
  const e=s=>String(s).replace(/[&<>"]/g,x=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;'}[x]));
  el.innerHTML='<div class="hsScene" style="background-image:url(\''+window.dsmTamp.url(o.im)+'\')"></div>'
   +'<div class="hsHi"><small>'+(o.sapa?e(o.sapa)+',':'')+'</small><b>'+e(nm)+'</b></div>'
   +(o.ch?'<div class="hsMood">'+e(o.ch)+'</div>':'')
   +'<div class="hsSum">'+(pc?'<div class="hsPace">'+pc+'<small>'+o.label+'</small></div>':'')+'<div><b>'+e(o.judul)+'</b><span>Sell Thru '+ach+' · Time Gone '+tg+'</span></div></div>';/* 26 Des 2026: performa di panel biru, menyatu dengan tab (gambar tidak tertutup) */
  main.insertBefore(el,main.firstChild);main.classList.add('dsmHeroOn');page(true);gs();
  window.dsmTamp.efek(el.querySelector('.hsScene'),o.ef);
 }
 function page(on){
  on=!!on&&matchMedia('(max-width:760px)').matches;
  document.body.classList.toggle('dsmHeroPage',!!on);
  let b=document.getElementById('dsmBand');
  if(on&&!b){b=document.createElement('div');b.id='dsmBand';b.setAttribute('aria-hidden','true');document.body.appendChild(b);}
  if(!on&&b)b.remove();
 }
 /* Kartu Cakupan & Periode di menu Lainnya (HP). Select asli tetap dipakai: pilihan diteruskan ke #scopeSelect/#periodSelect. */
 function moreCard(m){
  const panel=m.querySelector('.mmPanel');if(!panel||panel.querySelector('.hsCard'))return;
  const sc=document.getElementById('scopeSelect'),pe=document.getElementById('periodSelect');if(!sc||!pe)return;
  const e=s=>String(s).replace(/[&<>"]/g,x=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;'}[x]));
  const mk=(src,label)=>{const opts=[...src.options].map((o,i)=>'<option value="'+i+'"'+(i===src.selectedIndex?' selected':'')+'>'+e(o.text)+'</option>').join('');
   return '<label class="hsRow"><span><small>'+label+'</small></span><select class="hsSel" data-for="'+src.id+'"'+(src.disabled?' disabled':'')+'>'+opts+'</select></label>';};
  const upd=(document.getElementById('updData')||{}).textContent||'';
  const d=document.createElement('div');d.className='hsCard';
  d.innerHTML='<h4>CAKUPAN &amp; PERIODE</h4>'+mk(sc,'Cakupan')+mk(pe,'Periode')+(upd.trim()&&upd.trim()!=='—'?'<p class="hsUpd"><i></i>Data lengkap s.d. <b>'+e(upd.trim())+'</b></p>':'');
  const me=panel.querySelector('.mmMe');if(me)me.after(d);else panel.prepend(d);
  d.addEventListener('change',ev=>{const t=ev.target.closest('.hsSel');if(!t)return;const src=document.getElementById(t.dataset.for);if(!src)return;src.selectedIndex=+t.value;src.dispatchEvent(new Event('change',{bubbles:true}));try{if(typeof closeMobileMore==='function'){closeMobileMore();if(typeof syncMobileNav==='function')syncMobileNav();}}catch(x){}});
 }
 new MutationObserver(ms=>{for(const r of ms)for(const n of r.addedNodes){if(n.nodeType===1&&n.id==='mobileMore')moreCard(n);}}).observe(document.body,{childList:true,subtree:true});
 function geo(){
  const h=document.getElementById('dsmHero');if(!h||h.offsetParent===null)return;
  const tb=document.querySelector('.topbar'),H=h.offsetHeight,HF=H/2+24,T=tb?tb.offsetHeight:0;document.body.style.setProperty('--hsT',T+'px');
  h.style.setProperty('--hsTop',(tb&&getComputedStyle(tb).position==='sticky'?tb.offsetHeight:0)+'px');
  h.style.setProperty('--hsHalf',HF+'px');{const m=document.getElementById('main');if(m){m.style.setProperty('--hsTop',h.style.getPropertyValue('--hsTop'));m.style.setProperty('--hsHalf',HF+'px');m.style.setProperty('--hsVis',(H-HF)+'px');}}
  const st=parseFloat(h.style.getPropertyValue('--hsTop'))||0,r=h.getBoundingClientRect().top;
  const k=Math.max(0,Math.min(1,(st-r)/HF));h.style.setProperty('--k',k.toFixed(3));
  const band=document.getElementById('dsmBand'),tabs=document.querySelector('#main .v7btabs');
  if(band){if(tabs){let bg='';for(const el of [document.getElementById('main'),document.getElementById('app'),document.body,document.documentElement]){const c=el&&getComputedStyle(el).backgroundColor;if(c&&c!=='rgba(0, 0, 0, 0)'&&c!=='transparent'){bg=c;break;}}band.style.cssText='top:'+st+'px;height:'+(H-HF+6+tabs.offsetHeight+10)+'px;background:'+(bg||'#F3F6FC');band.hidden=false;}else band.hidden=true;}
 }
 let gr=0;const gs=()=>{cancelAnimationFrame(gr);gr=requestAnimationFrame(geo);};
 addEventListener('scroll',gs,{passive:true});addEventListener('resize',gs);
 let raf=0;const sched=()=>{cancelAnimationFrame(raf);raf=requestAnimationFrame(()=>{try{build();}catch(e){}});};
 function watch(){const main=document.getElementById('main');if(!main){setTimeout(watch,400);return;}new MutationObserver(sched).observe(main,{childList:true,subtree:true});sched();}
 watch();setInterval(sched,60000);/* ganti jam / jadwal selagi aplikasi terbuka */window.dsmHeroBuild=()=>{build();geo();};
})();
