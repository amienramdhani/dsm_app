/* Dropdown yang bisa dicari: ketik nama/jabatan, daftar menyaring otomatis. Nilai & event select asli tetap dipakai. */
function dsmSearchable(sel,placeholder){
 if(!sel||sel.dataset.ss)return;sel.dataset.ss='1';
 const wrap=document.createElement('div');wrap.className='ss';sel.parentNode.insertBefore(wrap,sel);wrap.appendChild(sel);sel.classList.add('ss-native');sel.tabIndex=-1;
 const inp=document.createElement('input');inp.type='text';inp.className='fi ss-in';inp.autocomplete='off';const ph=placeholder||'Ketik untuk mencari…';inp.placeholder=ph;
 const list=document.createElement('div');list.className='ss-list';list.hidden=true;wrap.append(inp,list);
 const E=s=>String(s).replace(/[&<>\"]/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','\"':'&quot;'}[c]));
 const label=()=>sel.options[sel.selectedIndex]?.text||'';
 const sync=()=>{inp.value=label();};
 const draw=q=>{const k=(q||'').trim().toLowerCase(),opts=[...sel.options].filter(o=>!k||o.text.toLowerCase().includes(k));list.innerHTML=opts.length?opts.map(o=>`<button type="button" tabindex="-1" class="ss-opt${o.selected?' on':''}" data-i="${o.index}" ${o.disabled?'disabled':''}>${E(o.text)}</button>`).join(''):'<div class="ss-none">Tidak ditemukan</div>';};
 const place=()=>{const r=inp.getBoundingClientRect(),below=window.innerHeight-r.bottom;Object.assign(list.style,{position:'fixed',left:r.left+'px',width:Math.max(r.width,180)+'px',right:'auto',zIndex:9999,top:(below<250&&r.top>below)?'auto':(r.bottom+4)+'px',bottom:(below<250&&r.top>below)?(window.innerHeight-r.top+4)+'px':'auto'});};
 const open=()=>{draw('');list.hidden=false;place();inp.placeholder=label()||ph;inp.value='';const on=list.querySelector('.on');if(on)list.scrollTop=on.offsetTop-40;};
 const close=()=>{list.hidden=true;inp.placeholder=ph;sync();};
 const pick=(i,tetap)=>{sel.selectedIndex=+i;sel.dispatchEvent(new Event('change',{bubbles:true}));close();if(!tetap)inp.blur();}; /* tetap: dipilih lewat keyboard, fokus tidak dilepas supaya Tab berikutnya tetap berurutan */
 inp.addEventListener('focus',open);inp.addEventListener('click',()=>{if(list.hidden)open();});
 inp.addEventListener('input',()=>{list.hidden=false;draw(inp.value);place();});window.addEventListener('scroll',()=>{if(!list.hidden)place();},true);window.addEventListener('resize',()=>{if(!list.hidden)place();});
 inp.addEventListener('keydown',e=>{if(e.key==='Escape'){close();inp.blur();}else if(e.key==='Enter'){e.preventDefault();const f=list.querySelector('.ss-opt:not([disabled])');if(f&&!list.hidden)pick(f.dataset.i,1);}});
 list.addEventListener('mousedown',e=>{const b=e.target.closest('.ss-opt');if(b&&!b.disabled){e.preventDefault();pick(b.dataset.i);}else e.preventDefault();});
 inp.addEventListener('blur',()=>setTimeout(close,120));
 sel.addEventListener('change',sync);sync();
}

/* Progressive enhancement approved 2026-10-17. Kept here so index.php tetap tidak perlu disentuh. */
(function dsmApprovedRevisionLoader(){
 if(document.getElementById('dsmAdminRevisionCss'))return;
 const css=document.createElement('link');css.id='dsmAdminRevisionCss';css.rel='stylesheet';css.href='assets/admin_revision.css?v=20261222a';document.head.appendChild(css);const kit=document.createElement('link');kit.id='dsmMobileKitCss';kit.rel='stylesheet';kit.href='assets/mobile_kit.css?v=20261019b';document.head.appendChild(kit);const dense=document.createElement('link');dense.id='dsmTableDenseCss';dense.rel='stylesheet';dense.href='assets/table_dense.css?v=20261130a';document.head.appendChild(dense);const kon=document.createElement('link');kon.id='dsmKonsistenCss';kon.rel='stylesheet';kon.href='assets/konsisten.css?v=20261222a';document.head.appendChild(kon);const uiR=document.createElement('link');uiR.id='dsmUiRulesCss';uiR.rel='stylesheet';uiR.href='assets/ui_rules.css?v=20261223a';document.head.appendChild(uiR);if(!document.getElementById('dsmUiRulesJs')){const uj=document.createElement('script');uj.id='dsmUiRulesJs';uj.src='assets/ui_rules.js?v=20261226a';document.head.appendChild(uj);}const hero=document.createElement('link');hero.id='dsmMobileHeroCss';hero.rel='stylesheet';hero.href='assets/mobile_hero.css?v=20261226b';document.head.appendChild(hero);const bst=document.createElement('link');bst.id='dsmBerandaStyleCss';bst.rel='stylesheet';bst.href='assets/beranda_style.css?v=20261226a';document.head.appendChild(bst);
 {const t=document.createElement('link');t.id='dsmTampilanCss';t.rel='stylesheet';t.href='assets/tampilan_admin.css?v=20261226b';document.head.appendChild(t);}
 /* 29 Des 2026: dimuat bersamaan dan tetap dijalankan sesuai urutan. Dulu berantai satu per satu: satu file gagal/lambat membuat semua
    file sesudahnya tidak ada (mis. "dsmExportHub is not defined" di EXPORT DATA). File yang gagal dicoba sekali lagi. */
 const load=(src,id,ulang)=>{if(!ulang&&document.getElementById(id))return;const s=document.createElement('script');s.id=id;s.async=false;s.src=src+(ulang?'&r=1':'');s.onerror=()=>{console.error('[DSM] gagal memuat',src);if(!ulang){s.remove();setTimeout(()=>load(src,id,1),800);}};document.head.appendChild(s);};
 [
  ['assets/person_picker.js?v=20261029a','dsmPersonPickerJs'],
  ['assets/portfolio_transfer.js?v=20261207a','dsmPortfolioTransferJs'],
  ['assets/dealer_transfer_direct.js?v=20261223a','dsmDealerTransferDirectJs'],
  ['assets/transfer_ui_hotfix.js?v=20261020a','dsmTransferUiHotfixJs'],
  ['assets/tx_correction.js?v=20261226a','dsmTxCorrectionJs'],
  ['assets/region_diff.js?v=20261223a','dsmRegionDiffJs'],
  ['assets/nosale.js?v=20261222a','dsmNoSaleJs'],
  ['assets/dealer_target.js?v=20261223a','dsmDealerTargetJs'],
  ['assets/keep_seller.js?v=20261226a','dsmKeepSellerJs'],
  ['assets/extra_region.js?v=20261128a','dsmExtraRegionJs'],
  ['assets/region_check.js?v=20261222a','dsmRegionCheckJs'],
  ['assets/dos_admin.js?v=20261222a','dsmDosAdminJs'],
  ['assets/owner_history.js?v=20261222a','dsmOwnerHistoryJs'],
  ['assets/telegram_agent.js?v=20261116a','dsmTelegramAgentJs'],
  ['assets/aksi.js?v=20261226c','dsmAksiJs'],
  ['assets/admin_revision.js?v=20261227a','dsmAdminRevisionJs'],
  ['assets/admin_portfolio_guard.js?v=20261019a','dsmAdminPortfolioGuardJs'],
  ['assets/tampilan.js?v=20261226a','dsmTampilanJs'],
  ['assets/mobile_hero.js?v=20261226a','dsmMobileHeroJs'],
  ['assets/holiday_popup.js?v=20261225a','dsmHolidayPopupJs'],
  ['assets/tampilan_admin.js?v=20261226c','dsmTampilanAdminJs'],
  ['assets/summary_split.js?v=20261019a','dsmSummarySplitJs'],
  ['assets/cell_inline.js?v=20261019c','dsmCellInlineJs'],
  ['assets/kpikhusus_period.js?v=20261017i','dsmKpiKhususPeriodJs'],
  ['assets/export_hub.js?v=20261226a','dsmExportHubJs'],
  ['assets/program.js?v=20261224b','dsmProgramJs']
 ].forEach(x=>load(x[0],x[1]));
})();

/* Menunggu fungsi dari file yang dimuat belakangan (paling lama 12 detik) supaya halaman yang dibuka langsung tidak gagal. */
window.dsmTunggu=function(nama){return new Promise((ok,no)=>{const t=Date.now(),cek=()=>{if(typeof window[nama]==='function')return ok(window[nama]);if(Date.now()-t>12000)return no(new Error('Halaman belum selesai dimuat. Periksa koneksi, lalu muat ulang halaman.'));setTimeout(cek,80);};cek();});};
