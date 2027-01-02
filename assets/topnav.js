/* =====================================================================
   DSM · Menu atas desktop (opsi B, disetujui 17 Nov 2026)
   - Khusus desktop (lebar >= 821px). HP tidak disentuh.
   - Tidak membuat daftar menu sendiri: semua diambil dari tombol asli di
     #navigation (sudah disaring hak akses role oleh dsm.js). Klik di bar
     ini hanya memanggil .click() pada tombol asli, jadi navigateTo, kunci
     navigasi, dan aturan role tetap satu sumber.
   - 22 Des 2026 (mockup dsm-menu-desktop-A-v5): menu yang sering dipakai tampil langsung
     di bar (ikon di atas, tulisan di bawah), sisanya di LAINNYA. Kalau layar sempit, menu
     turun ke LAINNYA satu per satu (urutan DROP) supaya bar tidak pernah melebar.
     PERINGKAT & PROGRAM hanya naik ke bar bila layarnya lega. Cari menu: ikon atau Ctrl K.
   ===================================================================== */
(function () {
  'use strict';
  var mq = window.matchMedia('(min-width:821px)');
  var $q = function (s, r) { return (r || document).querySelector(s); };
  var $$ = function (s, r) { return Array.prototype.slice.call((r || document).querySelectorAll(s)); };
  var esc = function (s) { return String(s).replace(/[&<>"']/g, function (c) { return { '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]; }); };
  var SV = function (p) { return '<svg viewBox="0 0 24 24" aria-hidden="true">' + p + '</svg>'; };

  var IC = {
    beranda: '<path d="M3 11 12 3l9 8M5 10v11h5v-7h4v7h5V10"/>',
    customer: '<path d="M3 9l1.5-5h15L21 9M4 9v11h16V9M3 9h18M9 20v-6h6v6"/>',
    brand: '<rect x="7" y="2" width="10" height="20" rx="2"/><path d="M11 18h2"/>',
    tim: '<circle cx="9" cy="8" r="3.5"/><path d="M2 20c.6-4 3.4-6 7-6s6.4 2 7 6M16 4.5a3.5 3.5 0 0 1 0 7M22 20c-.4-2.6-1.8-4.4-4-5.3"/>',
    dos: '<path d="M21 8 12 3 3 8v8l9 5 9-5zM3 8l9 5 9-5M12 13v8"/>',
    transaksi: '<path d="M6 3h12v18l-3-2-3 2-3-2-3 2zM9 8h6M9 12h6"/>',
    analisa: '<path d="M3 3v18h18M7 15l4-4 3 3 5-6"/>',
    kpi: '<circle cx="12" cy="12" r="9"/><circle cx="12" cy="12" r="5"/><circle cx="12" cy="12" r="1"/>',
    peringkat: '<path d="M8 21h8M12 17v4M7 4h10v5a5 5 0 0 1-10 0zM17 6h3v2a3 3 0 0 1-3 3M7 6H4v2a3 3 0 0 0 3 3"/>',
    ai: '<path d="M12 3l2 5 5 2-5 2-2 5-2-5-5-2 5-2z"/>',
    presentasi: '<rect x="3" y="4" width="18" height="12" rx="2"/><path d="M8 20h8M12 16v4"/>',
    klaim: '<path d="M9 3h6l1 3h3v15H5V6h3zM9 13l2 2 4-4"/>',
    transfer: '<path d="M7 7h11l-3-3M17 17H6l3 3"/>',
    koreksi: '<path d="M12 20h9M16.5 3.5a2.1 2.1 0 0 1 3 3L7 19l-4 1 1-4z"/>',
    export: '<path d="M12 3v12M7 10l5 5 5-5M5 20h14"/>',
    targetso: '<circle cx="12" cy="12" r="9"/><path d="M12 8v4l3 2"/>',
    program: '<path d="M4 21V4M4 4h12l-2 4 2 4H4"/>',
    informasi: '<circle cx="12" cy="12" r="9"/><path d="M12 8h.01M11 12h1v5h1"/>',
    admin: '<circle cx="12" cy="12" r="3"/><path d="M19.4 15a1.7 1.7 0 0 0 .3 1.8l.1.1a2 2 0 1 1-2.8 2.8l-.1-.1a1.7 1.7 0 0 0-1.8-.3 1.7 1.7 0 0 0-1 1.5V21a2 2 0 1 1-4 0v-.1a1.7 1.7 0 0 0-1.1-1.5 1.7 1.7 0 0 0-1.8.3l-.1.1a2 2 0 1 1-2.8-2.8l.1-.1a1.7 1.7 0 0 0 .3-1.8 1.7 1.7 0 0 0-1.5-1H3a2 2 0 1 1 0-4h.1a1.7 1.7 0 0 0 1.5-1.1 1.7 1.7 0 0 0-.3-1.8l-.1-.1a2 2 0 1 1 2.8-2.8l.1.1a1.7 1.7 0 0 0 1.8.3H9a1.7 1.7 0 0 0 1-1.5V3a2 2 0 1 1 4 0v.1a1.7 1.7 0 0 0 1 1.5 1.7 1.7 0 0 0 1.8-.3l.1-.1a2 2 0 1 1 2.8 2.8l-.1.1a1.7 1.7 0 0 0-.3 1.8V9a1.7 1.7 0 0 0 1.5 1H21a2 2 0 1 1 0 4h-.1a1.7 1.7 0 0 0-1.5 1z"/>',
    tmactivity: '<path d="M5 4h4l2 5-2.5 1.5a11 11 0 0 0 5 5L15 13l5 2v4a2 2 0 0 1-2 2A16 16 0 0 1 3 6a2 2 0 0 1 2-2z"/>',
    tmorder: '<path d="M6 3h12v18H6zM9 8h6M9 12h6M9 16h3"/>',
    panduan: '<path d="M4 4h7a3 3 0 0 1 3 3v13a2 2 0 0 0-2-2H4zM20 4h-6M20 8h-6"/>',
    perangkat: '<rect x="5" y="2" width="14" height="20" rx="2"/><path d="M11 18h2"/>',
    telegram: '<path d="M21 4 3 11l6 2 2 6 3-4 5 4 2-15zM9 13l8-6"/>',
    tampilan: '<path d="M12 3a9 9 0 1 0 0 18c1.1 0 1.6-.9 1.2-1.8l-.4-.9c-.5-1 .2-2.3 1.4-2.3H17a4 4 0 0 0 4-4c0-5-4-9-9-9z"/>',
    pin: '<rect x="5" y="11" width="14" height="10" rx="2"/><path d="M8 11V7a4 4 0 0 1 8 0v4"/>',
    keluar: '<path d="M9 21H5a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h4M16 17l5-5-5-5M21 12H9"/>',
    demo: '<rect x="3" y="4" width="18" height="13" rx="2"/><path d="M10 9l4 2.5-4 2.5zM8 21h8"/>',
    cari: '<circle cx="11" cy="11" r="7"/><path d="M20 20l-3.5-3.5"/>',
    caret: '<path d="M7 10l5 5 5-5"/>',
    lain: '<path d="M5 5h5v5H5zM14 5h5v5h-5zM5 14h5v5H5zM14 14h5v5h-5z"/>',
    user: '<circle cx="12" cy="8" r="4"/><path d="M4 21c0-4 4-6 8-6s8 2 8 6"/>'
  };
  var DESC = {
    customer: 'Daftar & status dealer', brand: 'Performa per brand', tim: 'Pencapaian tim sales', dos: 'Stok & hari cukup',
    transaksi: 'Rincian penjualan', analisa: 'Tren & perbandingan', kpi: 'Nilai & bobot KPI', peringkat: 'Ranking sales',
    presentasi: 'Bahan rapat', transfer: 'Pindah pemilik dealer', koreksi: 'Perbaiki data transaksi', targetso: 'Target sell out', program: 'Program dealer', export: 'Semua download',
    tmactivity: 'Aktivitas telemarketing', tmorder: 'Form order telemarketing', ai: 'Tanya data', informasi: 'Pengumuman',
    klaim: 'Ajukan & approval', admin: 'Pengaturan sistem', beranda: 'Ringkasan'
  };
  var LABEL = { tmactivity: 'Telemarketing', tmorder: 'Form Order' };
  /* isi LAINNYA; menu yang sedang tampil di bar disembunyikan dari sini */
  var GROUPS = [
    ['PANTAU', ['customer', 'brand', 'tim', 'kpi', 'analisa', 'transaksi', 'dos', 'program', 'peringkat', 'presentasi', 'tmactivity', 'tmorder']],
    ['KERJA', ['transfer', 'koreksi', 'targetso', 'export']],
    ['LAIN', ['ai', 'informasi', 'klaim']]
  ];
  var MAIN = {
    SALES: ['beranda', 'customer', 'brand', 'kpi', 'analisa', 'transaksi', 'dos', 'tmorder', 'peringkat', 'program'],
    TELEMARKETING: ['beranda', 'customer', 'tmactivity', 'tmorder', 'brand', 'kpi', 'analisa', 'transaksi', 'dos', 'peringkat', 'program'],
    '': ['beranda', 'customer', 'brand', 'tim', 'kpi', 'analisa', 'transaksi', 'dos', 'peringkat', 'program', 'admin']
  };
  var DROP = {
    TELEMARKETING: ['program', 'peringkat', 'dos', 'transaksi', 'brand', 'kpi', 'analisa', 'tmorder', 'tmactivity'],
    '': ['program', 'peringkat', 'dos', 'transaksi', 'tmorder', 'tim', 'brand', 'kpi', 'analisa']
  };
  window.dsmIkonMenu = function (p) { return SV(IC[p] || IC.user); };
  function role() { try { return BOOT.user.role || ''; } catch (e) { return ''; } }
  var ACCT = ['perangkat', 'telegram', 'panduan'];

  var klaimN = 0;

  function srcBtn(p) { return $q('#navigation button[data-page="' + p + '"]'); }
  function label(p) {
    if (LABEL[p]) return LABEL[p];
    var b = srcBtn(p); var t = b ? (b.textContent || '').trim() : p;
    return t;
  }
  function go(p) { var b = srcBtn(p); if (b && !b.disabled) b.click(); }
  function cur() { var b = $q('#navigation button.on'); return b ? b.dataset.page : ''; }

  function ico(p, cls) { return '<span class="' + (cls || 'tnI') + '">' + SV(IC[p] || IC.user) + '</span>'; }

  function groupsFor(pages) {
    var placed = {}, cols = [];
    GROUPS.forEach(function (g) {
      var items = g[1].filter(function (p) { return pages.indexOf(p) > -1; });
      items.forEach(function (p) { placed[p] = 1; });
      cols.push([g[0], items]);
    });
    var rest = pages.filter(function (p) {
      return !placed[p] && p !== 'beranda' && p !== 'admin' && p !== 'tmfu' && ACCT.indexOf(p) < 0;
    });
    if (rest.length) cols[2][1] = cols[2][1].concat(rest);
    return cols.filter(function (c) { return c[1].length; });
  }

  function badgeN(p) { return p === 'klaim' ? klaimN : p === 'admin' ? (+window.dsmApprovalPending || 0) : 0; }
  function setBadge(b, n) {
    if (!b) return; var e = $q('.tnBd', b);
    if (n > 0) { if (!e) { e = document.createElement('em'); e.className = 'tnBd'; b.appendChild(e); } var t = n > 99 ? '99+' : String(n); if (e.textContent !== t) e.textContent = t; }
    else if (e) e.remove();
  }

  var built = '';
  function build() {
    var bar = $q('#tnBar'), root = document.documentElement;
    if (!mq.matches) { if (bar) bar.remove(); root.classList.remove('tnOn'); built = ''; return; }
    var app = $q('#app'); if (!app || app.hidden) return;
    var src = $$('#navigation button[data-page]'); if (!src.length) return;
    var pages = src.map(function (b) { return b.dataset.page; });
    var sig = role() + '|' + pages.join(',');
    if (bar && built === sig) { sync(); return; }
    built = sig;
    var cols = groupsFor(pages);
    var has = function (p) { return pages.indexOf(p) > -1; };
    var h = '<a class="tnLogo" href="#" data-go="beranda" aria-label="Beranda"><img src="assets/dsm-logo-crop.jpg" alt="DSM"></a>';
    main = (MAIN[role()] || MAIN['']).filter(has);
    main.forEach(function (p) { h += '<button type="button" class="tnTab" data-m="' + p + '" data-go="' + p + '">' + SV(IC[p]) + '<span>' + esc(label(p)) + '</span></button>'; });
    if (cols.length) {
      h += '<i class="tnVs"></i><div class="tnDd tnMore"><button type="button" class="tnTab" id="tnMenuBtn" aria-haspopup="true" aria-expanded="false"><i class="tnMb"></i>' + SV(IC.caret).replace('<svg', '<svg class="tnCar"') + '</button>';
      h += '<div class="tnMega" id="tnMega" role="menu" hidden>';
      cols.forEach(function (c) {
        h += '<div class="tnCol"><div class="tnGl">' + c[0] + '</div>';
        c[1].forEach(function (p) {
          h += '<button type="button" role="menuitem" class="tnMi" title="' + esc(DESC[p] || '') + '" data-go="' + p + '">' + SV(IC[p] || IC.user) + '<b>' + esc(label(p)) + '</b></button>';
        });
        h += '</div>';
      });
      h += '</div></div>';
    }
    h += '<div class="tnSp"></div>';
    h += '<div class="tnWarnWrap" id="tnWarnWrap" hidden><button type="button" class="tnWarn" id="tnWarn" aria-expanded="false"></button><div class="tnWarnPop" id="tnWarnPop" hidden></div></div>';
    h += '<button type="button" class="tnScope' + (subOpen() ? ' on' : '') + '" id="tnScope" aria-expanded="' + subOpen() + '" aria-label="Cakupan dan periode"><span class="tnScT">' + esc(scopeText()) + '</span><span class="tnScS">' + esc(scopeText(1)) + '</span><b aria-hidden="true">▾</b></button>';
    h += '<div class="tnFind"><button type="button" class="tnFb" id="tnFindBtn" title="Cari menu (Ctrl K)" aria-label="Cari menu" aria-expanded="false">' + SV(IC.cari) + '</button><div class="tnFp" id="tnFp" hidden><label class="tnFi">' + SV(IC.cari) + '<input id="tnSearch" type="search" autocomplete="off" placeholder="Cari menu…" aria-label="Cari menu"><kbd>Ctrl K</kbd></label><div class="tnRes" id="tnRes" role="listbox"></div></div></div>';
    h += '<div class="tnDd tnAcc"><button type="button" class="tnAv" id="tnAcc" aria-haspopup="true" aria-expanded="false" aria-label="Menu akun"></button><div class="tnPop" id="tnPop" role="menu" hidden></div></div>';
    if (!bar) { bar = document.createElement('header'); bar.id = 'tnBar'; app.insertBefore(bar, app.firstChild); bar.addEventListener('click', onClick); }
    bar.dataset.sig = sig; bar.innerHTML = h;
    root.classList.add('tnOn');
    wireSearch();
    fitKey = ''; sync();
    if (has('klaim')) loadKlaim();
  }

  /* Tampilkan menu di bar sebanyak yang muat; sisanya pindah ke LAINNYA. cut = berapa menu dari DROP yang diturunkan. */
  var main = [], fitKey = '';
  function place(bar, cut) {
    var off = {}, c = cur(), inBar = {};
    (DROP[role()] || DROP['']).filter(function (p) { return main.indexOf(p) > -1; }).slice(0, cut).forEach(function (p) { off[p] = 1; });
    $$('[data-m]', bar).forEach(function (b) { b.hidden = !!off[b.dataset.m]; if (!b.hidden) inBar[b.dataset.m] = 1; });
    $$('.tnMi', bar).forEach(function (b) { b.hidden = !!inBar[b.dataset.go]; });
    $$('.tnCol', bar).forEach(function (d) { d.hidden = !$q('.tnMi:not([hidden])', d); });
    var mb = $q('#tnMenuBtn', bar), more = $q('.tnMore', bar), any = $q('.tnMi:not([hidden])', bar); if (!mb) return;
    more.hidden = !any; var vs = $q('.tnVs', bar); if (vs) vs.hidden = !any;
    var here = $q('.tnMi:not([hidden])[data-go="' + c + '"]', bar), t = here ? c : '', m = $q('.tnMb', mb);
    mb.classList.toggle('on', !!here);
    if (m.dataset.p !== t || !m.firstChild) { m.dataset.p = t; m.innerHTML = SV(t ? IC[t] || IC.user : IC.lain) + '<span>' + (t ? esc(label(t)) : 'Lainnya') + '</span>'; }
    var kl = $q('.tnMi:not([hidden])[data-go="klaim"]', bar); setBadge(mb, kl ? klaimN : 0);
  }
  function fit(force) {
    var bar = $q('#tnBar'); if (!bar || !main.length) return;
    var w = $q('#tnWarnWrap'), key = [bar.clientWidth, cur(), w && !w.hidden ? w.dataset.k : '', scopeText(), klaimN, badgeN('admin'), bar.dataset.sig].join('|');
    if (force !== true && key === fitKey) return; fitKey = key;
    for (var c = 0; c < 12; c++) { place(bar, c); if (bar.scrollWidth <= bar.clientWidth + 1) break; }
  }

  function sync() {
    var bar = $q('#tnBar'); if (!bar) return;
    var c = cur();
    $$('[data-go]', bar).forEach(function (b) {
      if (b.classList.contains('tnTab') || b.classList.contains('tnMi')) b.classList.toggle('on', b.dataset.go === c);
    });
    var av = $q('#tnAcc');
    if (av) {
      var nm = ($q('#namaTop') && $q('#namaTop').textContent || '').trim();
      var t = ($q('#avatarTop') && $q('#avatarTop').textContent || '').trim() || (nm ? nm.slice(0, 1) : '?');
      if (av.textContent !== t) av.textContent = t;
    }
    ['klaim', 'admin'].forEach(function (p) { $$('.tnTab[data-go="' + p + '"],.tnMi[data-go="' + p + '"]', bar).forEach(function (b) { setBadge(b, badgeN(p)); }); });
    fit();
    laterCrumb();
  }

  function closeAll() {
    var m = $q('#tnMega'), p = $q('#tnPop'), r = $q('#tnFp');
    if (m) m.hidden = true; if (p) p.hidden = true; if (r) r.hidden = true;
    var fb = $q('#tnFindBtn'); if (fb) fb.setAttribute('aria-expanded', 'false');
    var mb = $q('#tnMenuBtn'); if (mb) { mb.setAttribute('aria-expanded', 'false'); mb.classList.remove('open'); }
    var a = $q('#tnAcc'); if (a) a.setAttribute('aria-expanded', 'false');
    var wp = $q('#tnWarnPop'); if (wp) wp.hidden = true; var wb = $q('#tnWarn'); if (wb) wb.setAttribute('aria-expanded', 'false');
  }

  function openAcct() {
    var pop = $q('#tnPop'); if (!pop) return;
    var nm = ($q('#namaTop') && $q('#namaTop').textContent || '').trim();
    var rl = ($q('#roleChip') && $q('#roleChip').textContent || '').trim();
    var items = '';
    ACCT.forEach(function (p) {
      var b = srcBtn(p);
      if (b) items += '<button type="button" role="menuitem" class="tnPi" data-go="' + p + '">' + ico(p, 'tnPic') + esc(label(p)) + '</button>';
    });
    var outs = $$('.topbar .who > button.out').filter(function (b) { return !b.hidden && b.style.display !== 'none' && (b.textContent || '').trim(); });
    var rest = '', exit = '';
    outs.forEach(function (b, i) {
      var t = b.textContent.trim();
      var k = /keluar/i.test(t) ? 'keluar' : /pin/i.test(t) ? 'pin' : /tampilan/i.test(t) ? 'tampilan' : /demo|super admin/i.test(t) ? 'demo' : 'user';
      var html = '<button type="button" role="menuitem" class="tnPi' + (k === 'keluar' ? ' out' : '') + '" data-out="' + i + '">' + ico(k, 'tnPic') + esc(t) + '</button>';
      if (k === 'keluar') exit = html; else rest += html;
    });
    pop._outs = outs;
    pop.innerHTML = '<div class="tnMe"><b>' + esc(nm || '—') + '</b><small>' + esc(rl) + '</small></div>' + items + rest + (exit ? '<hr>' + exit : '');
    pop.hidden = false; $q('#tnAcc').setAttribute('aria-expanded', 'true');
  }

  /* panel LAINNYA selalu di dalam layar */
  function dock(m) {
    m.style.left = '0px'; var r = m.getBoundingClientRect(), W = document.documentElement.clientWidth, x = Math.min(0, W - 8 - r.right);
    m.style.left = Math.max(x, 8 - r.left) + 'px';
  }
  function openFind() {
    var fp = $q('#tnFp'), i = $q('#tnSearch'); if (!fp || !i) return; closeAll(); fp.hidden = false; $q('#tnFindBtn').setAttribute('aria-expanded', 'true'); i.focus(); i.select();
  }

  function onClick(e) {
    var t = e.target;
    var go_ = t.closest('[data-go]');
    if (go_) { e.preventDefault(); closeAll(); go(go_.dataset.go); return; }
    var out = t.closest('[data-out]');
    if (out) { var pop = $q('#tnPop'); var b = pop && pop._outs && pop._outs[+out.dataset.out]; closeAll(); if (b) b.click(); return; }
    if (t.closest('#tnMenuBtn')) {
      var m = $q('#tnMega'), was = m.hidden; closeAll();
      if (was) { m.hidden = false; $q('#tnMenuBtn').setAttribute('aria-expanded', 'true'); $q('#tnMenuBtn').classList.add('open'); dock(m); }
      return;
    }
    if (t.closest('#tnWarn')) { var wp = $q('#tnWarnPop'), ww = wp.hidden; closeAll(); if (ww) { wp.hidden = false; $q('#tnWarn').setAttribute('aria-expanded', 'true'); } return; }
    if (t.closest('#tnFindBtn')) { if ($q('#tnFp').hidden) openFind(); else closeAll(); return; }
    if (t.closest('#tnScope')) { closeAll(); setSub(!subOpen()); return; }
    if (t.closest('#tnAcc')) { var p = $q('#tnPop'), w = p.hidden; closeAll(); if (w) openAcct(); return; }
  }

  /* ---------- peringatan ST belum lengkap (khusus Admin/Super Admin) ---------- */
  function warnData() {
    try {
      if (!['ADMIN', 'SUPER ADMIN'].includes(BOOT.user.role)) return null;
      var cut = REPORT && REPORT.coverage && REPORT.coverage.cutoff, rs = (REPORT && REPORT.regionStatus) || [];
      var lag = rs.filter(function (r) { return !r.st || (cut && r.st < cut); });
      return lag.length && cut ? { cut: cut, n: lag.length, rs: rs, lag: lag } : null;
    } catch (e) { return null; }
  }
  function updWarn() {
    var w = $q('#tnWarnWrap'), b = $q('#tnWarn'), pop = $q('#tnWarnPop'); if (!w) return;
    var d = warnData(), skip = ['admin', 'perangkat', 'telegram', 'panduan', 'transfer', 'koreksi', 'targetso'].indexOf(cur()) >= 0;
    if (!d || skip) { w.hidden = true; return; }
    var key = d.cut + '|' + d.n + '|' + d.rs.length; if (w.dataset.k === key) { w.hidden = false; return; }
    w.dataset.k = key; w.hidden = false;
    var T = function (x) { try { return typeof tgl === 'function' ? tgl(x) : (x || '—'); } catch (e) { return x || '—'; } };
    b.innerHTML = '<span aria-hidden="true">⚠︎</span><span>ST<span class="tnWt"> BELUM LENGKAP</span> · ' + d.n + ' REGION</span><b aria-hidden="true">▾</b>';
    pop.innerHTML = '<div class="tnWh">ST belum lengkap s.d. ' + esc(T(d.cut)) + '</div><table><thead><tr><th>Region induk</th><th>ST sampai</th><th>SO sampai</th></tr></thead><tbody>' +
      d.rs.map(function (r) { var lag = !r.st || r.st < d.cut; return '<tr' + (lag ? ' class="lag"' : '') + '><td>' + esc(r.region) + '</td><td>' + esc(T(r.st)) + '</td><td>' + esc(T(r.so)) + '</td></tr>'; }).join('') +
      '</tbody></table><p>Region yang belum lengkap ditandai, bukan dianggap nol. Perbandingan mingguan ST–SO dan DOS memakai tanggal yang sejajar.</p>';
  }
  var cq = 0;
  function laterCrumb() { if (cq) return; cq = requestAnimationFrame(function () { cq = 0; try { updWarn(); fit(); } catch (e) { } }); }
  document.addEventListener('dsm-pageheader', laterCrumb);

  /* ---------- bar Cakupan & Periode: bisa dibuka/tutup (bawaan tertutup) ---------- */
  function subOpen() { return document.documentElement.classList.contains('tnSubOpen'); }
  function setSub(on) {
    document.documentElement.classList.toggle('tnSubOpen', !!on);
    try { localStorage.setItem('dsm_tn_sub', on ? '1' : '0'); } catch (e) { }
    var b = $q('#tnScope'); if (b) { b.classList.toggle('on', !!on); b.setAttribute('aria-expanded', String(!!on)); }
  }
  function scopeText(short) {
    var sel = document.getElementById('periodSelect'), o = sel && sel.options[sel.selectedIndex];
    var t = o && o.textContent.trim() ? o.textContent.trim() : 'Periode';
    return short ? t.replace(/^([A-Za-z]{3})[a-z]*(\s+\d{4})$/, '$1$2') : t;
  }
  function updScope() { var t = $q('#tnScope .tnScT'); if (t) { t.textContent = scopeText(); $q('#tnScope .tnScS').textContent = scopeText(1); fit(); } }
  try { if (localStorage.getItem('dsm_tn_sub') === '1') document.documentElement.classList.add('tnSubOpen'); } catch (e) { }

  /* ---------- cari menu ---------- */
  function wireSearch() {
    var inp = $q('#tnSearch'), box = $q('#tnRes'); if (!inp) return;
    var idx = -1;
    function items() {
      var q = inp.value.trim().toLowerCase();
      var all = $$('#navigation button[data-page]').map(function (b) { return b.dataset.page; }).filter(function (p) { return p !== 'tmfu'; });
      var out = all.map(function (p) { return { p: p, l: label(p), d: DESC[p] || '' }; });
      if (!q) return out.filter(function (x) { return x.p !== 'beranda'; }).slice(0, 8);
      return out.filter(function (x) { return (x.l + ' ' + x.d).toLowerCase().indexOf(q) > -1; }).slice(0, 8);
    }
    function render() {
      var list = items(); idx = list.length ? 0 : -1;
      box.innerHTML = list.length ? list.map(function (x, i) { return '<button type="button" role="option" class="tnRi' + (i === 0 ? ' on' : '') + '" data-go="' + x.p + '">' + ico(x.p, 'tnPic') + '<span><b>' + esc(x.l) + '</b><small>' + esc(x.d) + '</small></span></button>'; }).join('') : '<div class="tnNo">Menu tidak ditemukan</div>';
    }
    inp.addEventListener('focus', render);
    inp.addEventListener('input', render);
    inp.addEventListener('keydown', function (e) {
      var rows = $$('.tnRi', box);
      if (e.key === 'Escape') { inp.value = ''; closeAll(); $q('#tnFindBtn').focus(); }
      else if (e.key === 'ArrowDown' || e.key === 'ArrowUp') {
        e.preventDefault(); if (!rows.length) return;
        idx = (idx + (e.key === 'ArrowDown' ? 1 : -1) + rows.length) % rows.length;
        rows.forEach(function (r, i) { r.classList.toggle('on', i === idx); });
      } else if (e.key === 'Enter') {
        e.preventDefault(); var r = rows[idx] || rows[0];
        if (r) { var p = r.dataset.go; inp.value = ''; closeAll(); inp.blur(); go(p); }
      }
    });
  }

  document.addEventListener('keydown', function (e) {
    if ((e.ctrlKey || e.metaKey) && (e.key === 'k' || e.key === 'K') && $q('#tnSearch')) {
      e.preventDefault(); openFind();
    } else if (e.key === 'Escape') closeAll();
  });
  document.addEventListener('mousedown', function (e) {
    if (!e.target.closest('#tnBar')) closeAll();
    else if (!e.target.closest('.tnFind')) { var r = $q('#tnFp'); if (r) r.hidden = true; }
  }, true);

  /* ---------- badge Klaim (sama dengan badge HP: klaim/api.php todo_count) ---------- */
  var klaimT = 0;
  function loadKlaim() {
    if (Date.now() - klaimT < 60000) return; klaimT = Date.now();
    try {
      fetch('klaim/api.php', { method: 'POST', headers: { 'Content-Type': 'application/json', 'X-DSM-Token': (typeof TOKEN !== 'undefined' ? TOKEN : '') }, body: JSON.stringify({ a: 'todo_count' }) })
        .then(function (r) { return r.json(); })
        .then(function (j) { if (j && j.ok) { klaimN = +j.n || 0; sync(); } })
        .catch(function () { });
    } catch (e) { }
  }
  setInterval(function () { if (document.visibilityState === 'visible' && srcBtn('klaim')) loadKlaim(); }, 300000);
  window.addEventListener('dsm-approval-badge', sync);

  /* ---------- pantau perubahan ---------- */
  var q = false;
  function later() { if (q) return; q = true; requestAnimationFrame(function () { q = false; try { build(); } catch (e) { } }); }
  function boot() {
    var nav = $q('#navigation');
    if (nav) new MutationObserver(later).observe(nav, { childList: true, subtree: true, attributes: true, attributeFilter: ['class', 'hidden'] });
    var app = $q('#app');
    if (app) new MutationObserver(later).observe(app, { attributes: true, attributeFilter: ['hidden'] });
    var mn = $q('#main'); if (mn) new MutationObserver(laterCrumb).observe(mn, { childList: true });
    var ps = $q('#periodSelect'); if (ps) { ps.addEventListener('change', updScope); new MutationObserver(updScope).observe(ps, { childList: true, attributes: true, subtree: true }); }
    var who = $q('#namaTop'); if (who) new MutationObserver(later).observe(who, { childList: true, characterData: true, subtree: true });
    var role = $q('#roleChip'); if (role) new MutationObserver(later).observe(role, { childList: true, characterData: true, subtree: true });
    var rt = 0; window.addEventListener('resize', function () { clearTimeout(rt); rt = setTimeout(function () { fit(true); }, 120); });
    if (document.fonts && document.fonts.ready) document.fonts.ready.then(function () { fit(true); });
    if (mq.addEventListener) mq.addEventListener('change', later); else if (mq.addListener) mq.addListener(later);
    later();
  }
  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', boot); else boot();
})();
