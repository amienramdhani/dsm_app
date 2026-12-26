/* ATURAN STATUS DEALER (Paket 2, 2026-11-17)
 * - Ringkasan atas halaman Dealer: kunci status + MTD, SUDAH ORDER = DA KPI, 6 kartu status, Bangkit bulan ini.
 * - Penanda bulan berjalan OPSI B di kotak brand: ✓ NOV · 4u / ½ NOV · 1u / BELUM NOV.
 * - Layar Admin › Brand & Produk › Aturan Status Dealer (Super Admin): pola, coba pola, dampak sebelum simpan.
 * Status dihitung server (lib/dealer_status.php). File ini hanya tampilan. Tidak menyentuh KPI. */
(function () {
  const MON = ['JAN', 'FEB', 'MAR', 'APR', 'MEI', 'JUN', 'JUL', 'AGU', 'SEP', 'OKT', 'NOV', 'DES'];
  const DSCOL = { 'ACTIVE': ['#E4F4E8', '#237A36', '●'], 'PASSIVE': ['#FDF3DC', '#9A6400', '◐'], 'INACTIVE': ['#FBE6E5', '#B4332E', '○'], 'PROSPECT': ['#E3EEF9', '#1E6FBF', '+'], 'AKTIF': ['#E2F5EA', '#0E6E48', '●'], 'DI BAWAH MIN': ['#FFF4D6', '#8A5A00', '½'], 'BANGKIT': ['#E3F4F6', '#0E7C8C', '↗'], 'TURUN': ['#FDE8D4', '#B4530E', '↘'],
    'IDLE': ['#FCEBDC', '#C24F0C', 'Ⅱ'], 'PASIF': ['#FBE3E1', '#A3201B', 'Ⅱ'], 'NONAKTIF': ['#E5E7EB', '#374151', '○'], 'LAINNYA': ['#EEF1F5', '#5B6778', '?'],
    'BELUM ORDER': ['#EEF2F7', '#62798B', '–'], 'NOO': ['#ECE6FB', '#6D3FD8', '★'], 'TUTUP': ['#E4E8EE', '#4D5A6B', '✕'] };
  const EXTRA = [['#E6EEFA', '#0B5CAD'], ['#EEE8FB', '#6D3FD8'], ['#E3F4F6', '#0E7C8C'], ['#FFF1DC', '#C25A12']];
  window.dsCol = s => DSCOL[s] || EXTRA[[...String(s)].reduce((a, c) => a + c.charCodeAt(0), 0) % EXTRA.length].concat('•');
  window.dsMon = p => MON[(+String(p || '').slice(5, 7) || 1) - 1];
  const ORDER = ['ACTIVE', 'PASSIVE', 'IDLE', 'INACTIVE', 'PROSPECT'];
  const DESC = { 'ACTIVE': 'Order minimal 2 dari 3 bulan closing terakhir.', 'PASSIVE': 'Order hanya 1 dari 3 bulan closing terakhir.', 'IDLE': 'Tidak order 3–5 bulan berturut-turut.', 'INACTIVE': 'Tidak order 6 bulan atau lebih berturut-turut.',
    'PROSPECT': 'Belum pernah order di 2026 (per brand: belum pernah ambil brand ini).', 'AKTIF': 'Order (minimal unit) di bulan terakhir pola.', 'DI BAWAH MIN': 'Bulan terakhir order, tapi di bawah minimal unit.', 'BANGKIT': 'Sempat berhenti beberapa bulan, lalu order lagi di bulan terakhir pola.',
    'TURUN': 'Dua bulan order berturut-turut, lalu berhenti dua bulan.', 'PASIF': 'Dua bulan terakhir tanpa order.', 'NONAKTIF': 'Enam bulan tanpa order.',
    'LAINNYA': 'Pola tidak cocok dengan aturan mana pun.', 'BELUM ORDER': 'Belum pernah order sampai bulan lalu.', 'NOO': 'Order pertama brand ini terjadi bulan ini.' };
  window.dsDesc = s => DESC[s] || 'Status buatan Super Admin. Lihat Admin › Brand & Produk › Aturan Status Dealer.';
  const pill = (s, txt) => { const c = dsCol(s); return `<span class="dsPill" style="background:${c[0]};color:${c[1]}">${esc(txt || s)}</span>`; };
  window.dsPill = pill;
  // ---------- mode ringkasan: TOTAL atau per brand ----------
  window.DSV = window.DSV || { brand: 'TOTAL' };
  function mode() { const bs = (REPORT.brands || []).map(b => b.brand); if (DSV.brand !== 'TOTAL' && !bs.includes(DSV.brand)) DSV.brand = 'TOTAL'; return DSV.brand; }
  // TUTUP tidak dihitung; dealer yang sedang DIAJUKAN tutup tidak dihitung sebagai PROSPECT (keputusan user 2026-11-19).
  function stOf(c, b) { if (c.status === 'TUTUP') return null; const s = b === 'TOTAL' ? c.status : (c.bs || {})[b] || 'PROSPECT';
    if (s === 'PROSPECT' && typeof V6TUTUP !== 'undefined' && V6TUTUP && V6TUTUP.pend && V6TUTUP.pend[c.id]) return null; return s; }
  function nooOf(c, b) { const d = c.ds; if (!d) return false; return b === 'TOTAL' ? !!d.noo : !!(d.bc || {})[b]?.noo; }
  // Rumus status terbaru dari Admin (jendela, ambang) untuk teks keterangan.
  function rule() { const r = REPORT.statusInfo?.rule || {}; return { win: r.win || 3, act: r.act || 2, inact: r.inact || 6 }; }
  function orderOf(c, b) { const d = c.ds; if (!d) return { q: 0, da: false }; if (b === 'TOTAL') return { q: d.order?.q || 0, da: (d.order?.nda || 0) > 0, nda: d.order?.nda || 0 }; const x = (d.bc || {})[b]; return x ? { q: x.q || 0, da: !!x.da } : { q: 0, da: false }; }

  /* ---------- Bagian atas menu Dealer (mockup 2026-12-26 dsm-dealer-menu-v3.html) ----------
   * Desktop: STATUS DEALER baris batang + BULAN INI. HP: judul biru + tab brand, BULAN INI satu baris, 6 kartu status.
   * Klik kartu disimpan di customerFilter.kartu supaya isi Daftar Dealer sama persis dengan angka yang diklik. */
  const WARNA = { ACTIVE: ['#1F8A4C', '#CDE8D8'], PASSIVE: ['#D28A00', '#F8E3B4'], IDLE: ['#E2703A', '#F9D9C9'], INACTIVE: ['#C23030', '#F3CCCC'], PROSPECT: ['#2478CC', '#CBE0F5'] };
  const warna = s => WARNA[s] || [dsCol(s)[1], dsCol(s)[0]];
  const lebar = window.matchMedia('(min-width:821px)'); /* sama dengan page_header.js */
  lebar.addEventListener?.('change', () => { if (typeof PAGE !== 'undefined' && PAGE === 'customer' && REPORT && document.querySelector('.dla')) gambar(); });
  const pct = (a, b) => (b ? a / b * 100 : 0).toLocaleString('id-ID', { minimumFractionDigits: 1, maximumFractionDigits: 1 }) + '%';
  const cap = m => m.charAt(0) + m.slice(1).toLowerCase();
  /* pilihan kartu hanya berlaku selama filter Daftar Dealer belum diubah dari tempat lain */
  window.dsKartu = function () {
    const k = customerFilter.kartu; if (!k) return null;
    return customerFilter.statuses.length === 1 && customerFilter.statuses[0] === k.s && customerFilter.order === (k.o || 'ALL') && customerFilter.brand === (k.b === 'TOTAL' ? 'ALL' : k.b) ? k : null;
  };
  window.dsKartuOk = (c, k) => stOf(c, k.b) === k.s && (!k.o || (orderOf(c, k.b).q > 0) === (k.o === 'YES'));
  const tutupIni = () => (REPORT.customers || []).filter(c => c.v6tutup && String(c.v6tutup.date).slice(0, 7) === REPORT.period);

  window.dsTopSummary = function (cs) {
    const info = REPORT.statusInfo; if (!info) return '';
    const b = mode(), all = b === 'TOTAL', M = dsMon(REPORT.period), hp = !lebar.matches, k = dsKartu(), hr = +String(REPORT.coverage?.cutoff || '').slice(8, 10) || 0;
    const by = {}, ord = {}; let nOrder = 0, nMod = 0, nAll = 0;
    cs.forEach(c => { const s = stOf(c, b); if (!s) return; nAll++; const o = orderOf(c, b); by[s] = (by[s] || 0) + 1; if (o.q > 0) { ord[s] = (ord[s] || 0) + 1; nOrder++; } nMod += all ? (o.nda || 0) : (o.da ? 1 : 0); });
    const list = ORDER.concat(Object.keys(by).filter(s => !ORDER.includes(s) && by[s] > 0)), mx = Math.max(1, ...list.map(s => by[s] || 0));
    const m0 = cap(dsMon(info.months?.[0])), m1 = cap(dsMon(info.months?.[info.months.length - 1])), nNoo = all ? REPORT.total.noo : (REPORT.brands || []).find(x => x.brand === b)?.current?.noo;
    const kunci = info.locked ? `dikunci 1 ${cap(M)}` : `sementara, ${m1} belum ditutup`, jd = all ? '' : ' · ' + esc(b), nT = REPORT.v6tutupNow || 0;
    const lock = `<div class="dsChips"><span class="dsChip ${info.locked ? 'lock' : 'temp'}"><em>STATUS</em>${kunci}</span></div>`;
    const seg = `<div class="dsSeg" role="tablist">${['TOTAL'].concat((REPORT.brands || []).map(x => x.brand)).map(x => `<button type="button" role="tab" aria-selected="${b === x}" class="${b === x ? 'on' : ''}" data-dsb="${esc(x)}">${esc(x)}</button>`).join('')}</div>`;
    const sq = s => `<i class="dla-q" style="background:${warna(s)[0]}"></i>`, ii = t => `<button type="button" class="dla-i" data-dsi="${t}" aria-label="Keterangan">i</button>`;
    const attr = s => `class="${hp ? 'dla-c' : 'dla-r'}${k && k.s === s ? ' on' : ''}" role="button" tabindex="0" data-dss="${esc(s)}" style="--c:${warna(s)[0]};--l:${warna(s)[1]}"`;
    const kol = (s, o) => k && k.s === s && k.o === o ? ' class="on"' : '';
    const pn = (t, sub, isi, cls) => `<section class="dla-p ${cls || ''}"><header><b>${t}</b><small>${sub}</small></header><div class="dla-b">${isi}</div></section>`;
    const kpi = (c, l, v, n) => `<div class="dla-k" style="--c:${c}"><span>${l}</span><b>${v}</b><small>${n}</small></div>`;
    const bulan = pn('BULAN INI' + jd, `${hr ? '1–' + hr + ' ' : ''}${cap(M)} ${REPORT.period.slice(0, 4)}`, `<div class="dla-ks">${kpi('#0B5CAD', hp ? 'SUDAH ORDER' : 'SUDAH ORDER ' + M, num(nOrder), pct(nOrder, nAll) + ' dari ' + num(nAll) + (hp ? '' : ' dealer'))}${kpi('#0E7C6B', 'MOD ' + ii(all ? 'total' : 'brand'), num(nMod), all ? 'Per dealer-brand' : 'Sama dengan KPI')}${kpi('#6D3FD8', 'NOO', num(nNoo || 0), all ? 'Per dealer-brand' : 'Dealer baru')}</div>`, 'dla-bln');
    let isi;
    if (hp) {
      isi = `<div class="dla-s${k ? ' dim' : ''}">${list.filter(s => by[s]).map(s => `<i class="${k && k.s === s ? 'on' : ''}" style="flex:${by[s]} 1 0;background:${warna(s)[0]}"></i>`).join('')}</div><div class="dla-g">${list.map(s => { const n = by[s] || 0, o = ord[s] || 0; return `<div ${attr(s)}><div class="a"><div class="n">${sq(s)}<span>${esc(s)}</span><b>${num(n)}</b></div><div class="dla-br"><u style="width:${n ? o / n * 100 : 0}%"></u></div></div><div class="f"><button type="button" data-dso="YES"${kol(s, 'YES')}>SUDAH ORDER<b>${num(o)}</b></button><button type="button" data-dso="NO"${kol(s, 'NO')}>BELUM ORDER<b>${num(n - o)}</b></button></div></div>`; }).join('')}
        <div class="dla-c tt"><div class="a"><div class="n"><i class="dla-q" style="background:#7B8794"></i><span>TUTUP</span><b>${num(nT)}</b></div><small>Tidak masuk total</small></div><div class="f"><button type="button" data-dstutup ${nT ? '' : 'disabled'}>${nT ? 'LIHAT' : 'TIDAK ADA'}</button></div></div></div>`;
    } else {
      isi = `<div class="dla-r h"><span>STATUS</span><span class="r">DEALER</span><span>SUDAH ORDER DARI TOTAL</span><span class="r">SUDAH ORDER ${M}</span><span class="r">BELUM ORDER</span></div>${list.map(s => { const n = by[s] || 0, o = ord[s] || 0; return `<div ${attr(s)}><span class="n">${sq(s)}${esc(s)}</span><span class="r">${num(n)}</span><span class="dla-br"><i style="width:${n / mx * 100}%"></i><u style="width:${o / mx * 100}%"></u></span><span class="r"><button type="button" data-dso="YES"${kol(s, 'YES')}>${num(o)} <small>${pct(o, n)}</small></button></span><span class="r"><button type="button" data-dso="NO"${kol(s, 'NO')}>${num(n - o)} <small>${pct(n - o, n)}</small></button></span></div>`; }).join('')}
        <div class="dla-r t"><span>TOTAL</span><span class="r">${num(nAll)}</span><span></span><span class="r">${num(nOrder)} <small>${pct(nOrder, nAll)}</small></span><span class="r">${num(nAll - nOrder)} <small>${pct(nAll - nOrder, nAll)}</small></span></div>${nT ? `<div class="dla-t"><span>${num(nT)} dealer tutup bulan ini, tidak dihitung di atas.</span><button type="button" data-dstutup>LIHAT</button></div>` : ''}`;
    }
    const st = pn('STATUS DEALER' + jd + ' ' + ii('status'), `Pola ${m0}–${m1}, ${kunci} · ${hp ? 'ketuk untuk menyaring' : 'klik status, sudah order, atau belum order untuk menyaring daftar'}`, isi, 'dla-st');
    return `<div class="dla${hp ? ' hp' : ''}">${lock}${seg}<div class="dla-2">${hp ? bulan + st : st + bulan}</div></div>`;
  };
  /* HP: judul, periode, dan tab brand disatukan di panel biru (desktop sudah diurus page_header.js dan tab_panel.js) */
  window.dsKepala = function () {
    const main = document.getElementById('main'), box = main && main.querySelector('.dla.hp'); if (!box || main.querySelector(':scope>.dla-h')) return;
    const t = main.querySelector(':scope>.ptitle'), p = main.querySelector(':scope>.psub'), seg = box.querySelector('.dsSeg'); if (!t || !p || !seg) return;
    const h = document.createElement('div'), a = document.createElement('div'), sub = document.createElement('div'); h.className = 'dla-h'; a.className = 'dla-ha'; sub.className = 'dla-hs'; sub.textContent = 'Daftar dan status dealer sesuai cakupan Anda';
    t.before(h); a.append(t, sub, p); h.append(a, seg);
    p.querySelectorAll('.v6c').forEach(x => x.childNodes.forEach(n => { if (n.nodeType === 3) n.nodeValue = n.nodeValue.replace(/([A-Za-z]{3})[a-z]*\s+\d{4}/, '$1'); }));
    const l = document.createElement('span'); l.className = 'dla-l'; l.textContent = box.querySelector('.dsChip').textContent.replace('STATUS', 'STATUS '); p.append(l);
    const on = seg.querySelector('.on'); if (on) seg.scrollLeft = on.offsetLeft - seg.offsetLeft - (seg.clientWidth - on.offsetWidth) / 2;
  };
  function tutupBuka() {
    const L = tutupIni().sort((a, b) => a.v6tutup.date < b.v6tutup.date ? 1 : -1);
    modal('DEALER TUTUP BULAN INI', `<div class="table-scroll"><table><thead><tr><th>KODE</th><th>NAMA DEALER</th><th>SUB REGION</th><th>TANGGAL TUTUP</th><th>ALASAN</th></tr></thead><tbody>${L.map(c => `<tr><td>${esc(c.id)}</td><td>${esc(c.nama)}</td><td>${esc(c.subRegion || c.region || '—')}</td><td>${esc(tgl(c.v6tutup.date))}</td><td style="white-space:normal">${esc(c.v6tutup.alasan || '—')}</td></tr>`).join('')}</tbody></table></div>`);
  }
  function lepasKartu() { customerFilter.kartu = null; customerFilter.statuses = []; customerFilter.order = 'ALL'; customerFilter.brand = 'ALL'; customerFilter.grade = 'ALL'; }
  function gambar() { const y = window.scrollY; customerPage = 0; Promise.resolve(render()).finally(() => { window.scrollTo(0, y); requestAnimationFrame(() => window.scrollTo(0, y)); }); }
  const INFO = {
    total: 'Angka MOD di KPI dihitung per pasangan dealer-brand (1 dealer yang order 2 brand = 2 MOD). Di mode TOTAL, kartu ini menghitung DEALER, jadi angkanya berbeda. Pilih brand di atas untuk melihat angka yang sama persis dengan MOD KPI brand itu.',
    brand: 'Sama persis dengan angka MOD di KPI brand ini: minimal unit, tipe wajib, dan aturan promotor mengikuti editor KPI periode ini.',
    get status() { const r = rule(); return `Status dihitung dari jumlah bulan order dalam ${r.win} bulan closing terakhir (data ST qty, basis 2026) dan dikunci tiap tanggal 1. ACTIVE = order min ${r.act} dari ${r.win} bulan · PASSIVE = order 1 bulan · IDLE = tidak order ${r.win}–${r.inact - 1} bulan berturut-turut · INACTIVE = tidak order ≥ ${r.inact} bulan · PROSPECT = belum pernah order di 2026 (per brand: belum pernah ambil brand itu). Bulan berjalan hanya untuk monitoring progres. Hanya untuk analisa, tidak mempengaruhi KPI. Aturan diatur Super Admin di Admin › Brand & Produk › Aturan Status Dealer.`; } };
  document.addEventListener('click', e => {
    const s = e.target.closest('[data-dsb]'); if (s) { if (dsKartu()) lepasKartu(); DSV.brand = s.dataset.dsb; gambar(); return; }
    if (e.target.closest('[data-dstutup]')) { tutupBuka(); return; }
    const i = e.target.closest('[data-dsi]'); if (i) { e.stopPropagation(); dsSheet('Keterangan', `<p class="hint" style="font-size:13px;line-height:1.55">${esc(INFO[i.dataset.dsi])}</p>`); return; }
    const c = e.target.closest('[data-dss]'); if (c) {
      const st = c.dataset.dss, o = e.target.closest('[data-dso]')?.dataset.dso || '', k = dsKartu();
      if (k && k.s === st && (k.o || '') === o) lepasKartu();
      else { customerFilter.kartu = { b: DSV.brand, s: st, o }; customerFilter.statuses = [st]; customerFilter.order = o || 'ALL'; customerFilter.brand = DSV.brand === 'TOTAL' ? 'ALL' : DSV.brand; customerFilter.grade = 'ALL'; }
      gambar();
    }
  });
  document.addEventListener('keydown', e => { if ((e.key === 'Enter' || e.key === ' ') && e.target.matches?.('.dla [data-dss]')) { e.preventDefault(); e.target.click(); } });
  window.dsSheet = function (title, html) {
    let o = document.getElementById('dsOv'); if (!o) { o = document.createElement('div'); o.id = 'dsOv'; document.body.appendChild(o); o.addEventListener('click', ev => { if (ev.target === o || ev.target.closest('[data-dsx]')) o.classList.remove('on'); }); }
    o.innerHTML = `<div class="dsSheet"><div class="dsSh"><b>${esc(title)}</b><button type="button" data-dsx aria-label="Tutup">✕</button></div><div class="dsSb">${html}</div></div>`; o.classList.add('on'); return o;
  };
  // ---------- penanda OPSI B ----------
  window.dsStrip = function (c, b) {
    const x = c.ds?.bc?.[b]; if (!x) return ''; const M = dsMon(REPORT.period);
    if (x.noo) return `<div class="dsStrip ok">★ NOO ${M} · ${num(x.q)}u</div>`;
    if (!(x.q > 0)) return `<div class="dsStrip no">BELUM ${M}</div>`;
    return x.da ? `<div class="dsStrip ok">✓ ${M} · ${num(x.q)}u</div>` : `<div class="dsStrip h">½ ${M} · ${num(x.q)}u</div>`;
  };
  // ---------- pola 6 bulan (detail dealer) ----------
  const SYM = { y: '✓', h: '½', n: '✕', a: '•' };
  window.dsPola = function (pola, months) { return `<div class="dsPola">${String(pola || 'nnnnnn').split('').map((v, i) => `<div><small>${dsMon(months?.[i])}</small><i class="dsc ${v}">${SYM[v]}</i></div>`).join('')}</div>`; };
  window.dsDetailHtml = function (d) {
    const ds = d.ds; if (!ds) return ''; const M = dsMon(REPORT.period);
    const bs = Object.keys(ds.bs || {});
    const head = `<div class="dsDetHead"><span></span><span></span><div class="dsPola">${(ds.months || []).map(m => `<small>${dsMon(m)}</small>`).join('')}</div><small>KETERANGAN</small></div>`;
    const leg = `<div class="dsLeg"><span><i class="dsc y"></i>Order (qty &gt; 0)</span><span><i class="dsc n"></i>Tidak order</span><span><i class="dsc a"></i>Sebelum basis</span></div>`;
    return `<section class="dsDet${ds.p12 ? ' has12' : ''}"><h4>Status dealer ${ds.locked ? '· 🔒 dikunci 1 ' + M.charAt(0) + M.slice(1).toLowerCase() : '· ⏳ sementara'}</h4>${head}<div class="dsDetRow dsTot"><b>TOTAL</b>${pill(ds.status)}${dsPola(ds.pola, ds.months)}<small>${esc(dsDesc(ds.status))}${ds.noo ? ' · NOO bulan ini' : ''}${ds.order?.q > 0 ? ` · order ${M}: ${num(ds.order.q)} unit` : ` · belum order ${M}`}</small></div>
      ${bs.map(b => { const x = ds.bc[b] || {}; return `<div class="dsDetRow"><b>${esc(b)}</b>${pill(ds.bs[b])}${dsPola(x.pola, ds.months)}<small>${x.q > 0 ? `${M}: ${num(x.q)} unit${x.da ? ' · memenuhi MOD' : ' · di bawah minimal MOD'}${x.last ? ' · terakhir ' + esc(tgl(x.last)) : ''}` : 'Belum order ' + M}</small></div>`; }).join('')}${leg}${ds.p12 ? dsP12Html(ds, M) : ''}</section>`;
  };
  // ---------- HP: kartu baris 12 bulan (mockup 2026-11-19) ----------
  const d12 = p => `<div class="ds12">${String(p || '').padEnd(12, 'n').split('').map((c, i) => `<i class="${c === 'b' ? 'b' : c === 'y' ? 'y' : ''}${i >= 9 ? ' w' : ''}"></i>`).join('')}</div>`;
  window.dsP12Html = function (ds, M) {
    const P = ds.p12, ms = P.months || [], y0 = (ms[0] || '').slice(0, 4), y1 = (ms[11] || '').slice(0, 4), cut = ms.findIndex(m => m.slice(0, 4) !== y0);
    const yr = cut > 0 ? `<div class="ds12y" style="grid-template-columns:${cut}fr ${12 - cut}fr"><span>BULAN · ${y0}</span><span>${y1} →</span></div>` : `<div class="ds12y"><span>BULAN · ${y0}</span></div>`;
    const mn = `<div class="ds12m">${ms.map((m, i) => `<span class="${i >= 9 ? 'w' : ''}">${['Des', 'Jan', 'Feb', 'Mar', 'Apr', 'Mei', 'Jun', 'Jul', 'Agu', 'Sep', 'Okt', 'Nov'][+m.slice(5, 7) % 12]}</span>`).join('')}</div>`;
    const card = (nm, st, q, pola, info, tot) => `<div class="ds12r${tot ? ' tot' : ''}"><div class="n"><b>${esc(nm)}</b>${pill(st)}</div><div class="q">${q > 0 ? num(q) + ' <small>unit ' + M + '</small>' : '<small>belum order ' + M + '</small>'}</div><div class="p">${tot ? yr + mn : ''}${d12(pola)}</div><div class="t">${info}</div></div>`;
    const bs = Object.keys(ds.bs || {});
    const hd = `<div class="ds12h"><span>BRAND · STATUS</span><div>${yr}${mn}</div><span>UNIT ${M}</span><span>KETERANGAN</span></div>`;
    return `<div class="ds12x">12 bulan terakhir · <b>garis bawah = jendela status</b> · kotak putus-putus = sebelum basis</div>` + hd +
      card('TOTAL', ds.status, ds.order?.q, P.total, esc(dsDesc(ds.status)) + (ds.noo ? ' · NOO bulan ini' : ''), 1) +
      bs.map(b => { const x = ds.bc[b] || {}; return card(b, ds.bs[b], x.q, P.brand?.[b] || String(P.total || '').replace(/y/g, 'n'), x.q > 0 ? (x.da ? 'memenuhi MOD' : 'di bawah minimal MOD') + (x.last ? ' · terakhir ' + esc(tgl(x.last)) : '') : (x.last ? 'terakhir ' + esc(tgl(x.last)) : 'belum order ' + M)); }).join('') +
      `<div class="ds12l"><span><i class="y"></i>order</span><span><i></i>tidak order</span><span><i class="b"></i>sebelum basis</span></div>`;
  };
  // ---------- ganti tampilan status lama ----------
  window.badge = function (status) {
    if (status === 'TUTUP') return '<span class="statusBadge v6st-tutup">DEALER TUTUP</span>';
    const c = dsCol(status); const label = ['AKTIF', 'IDLE', 'PASIF', 'TURUN', 'NONAKTIF', 'BANGKIT', 'ACTIVE', 'PASSIVE', 'INACTIVE'].includes(status) ? 'DEALER ' + status : status;
    return `<span ${v6TipShort(dsDesc(status))} class="v6tipD statusBadge" style="background:${c[0]};color:${c[1]}">${esc(label)}</span>`;
  };
  window.v6BsBadge = function (c, b) { const s = c.bs && c.bs[b]; return s ? pill(s) + dsStrip(c, b) : ''; };
  window.v6BsMatch = function (c, sel) { const bs = c.bs || {}, f = customerFilter.brand; if (f && f !== 'ALL') return sel.includes(bs[f] || 'PROSPECT'); return Object.values(bs).some(x => sel.includes(x)); };
  window.v6BsSummary = function (c) {
    const bs = c.bs || {}, f = customerFilter.brand; if (f && f !== 'ALL') return bs[f] ? [bs[f], f + ' · ' + bs[f]] : null;
    const vals = Object.entries(bs); if (!vals.length) return null;
    for (const k of ['INACTIVE', 'IDLE', 'PASSIVE', 'NONAKTIF', 'PASIF', 'TURUN', 'DI BAWAH MIN', 'NOO']) { const n = vals.filter(x => x[1] === k); if (n.length) return [k, n.length > 1 ? k + ' di ' + n.length + ' brand' : k + ' di ' + n[0][0]]; }
    return ['ACTIVE', 'ACTIVE di semua brand'];
  };
  window.v6BsDetail = function (c) { return c.ds ? dsDetailHtml({ ds: window.__dsLast = Object.assign({ status: c.status, bs: c.bs, months: REPORT.statusInfo?.months, locked: REPORT.statusInfo?.locked }, c.ds) }) : ''; };
  // Detail dealer: Status Dealer pindah ke tab sendiri (urutan ke-2, nomor tab 5 supaya logika tab lama tidak bergeser).
  if (typeof window.dealerTabs === 'function' && !window.dealerTabs.__ds) {
    const orig = window.dealerTabs;
    window.dealerTabs = function (id, period, selection) {
      const r = orig.apply(this, arguments);
      try {
        const body = document.getElementById('mbody'), tabs = body && body.querySelector('.dealerTabs'), det = body && body.querySelector('#dealerSummary .dsDet');
        if (tabs && det && !tabs.querySelector('[data-dtab="5"]')) {
          const pane = document.createElement('div'); pane.id = 'dealerStatusTab'; pane.hidden = true; pane.append(det); body.append(pane);
          const b = document.createElement('button'); b.type = 'button'; b.setAttribute('role', 'tab'); b.setAttribute('aria-selected', 'false'); b.className = 'chip modalTab'; b.dataset.dtab = '5';
          b.innerHTML = `${menuIcon('analisa')}<span>Status</span>`; tabs.children[0].after(b); tabs.classList.add('ds6');
          const hs = tabs.querySelector('[data-dtab="1"] span'); if (hs) hs.textContent = 'Histori';
          tabs.addEventListener('click', e => { const sel = e.target.closest('[data-dtab]'); if (sel) pane.hidden = sel.dataset.dtab !== '5'; if (sel && sel.dataset.dtab === '5') loadP12(); });
          /* HP & desktop: pola 12 bulan diambil saat tab STATUS dibuka (data daftar Dealer tidak membawa p12) */
          const ds0 = window.__dsLast, tok = typeof TOKEN !== 'undefined' ? TOKEN : null; let p12req = false;
          const loadP12 = () => {
            if (p12req || !ds0 || det.classList.contains('has12')) return; p12req = true;
            det.classList.add('ld12'); det.insertAdjacentHTML('beforeend', '<div class="ds12w">Memuat pola 12 bulan…</div>');
            rpc('apiDealerP12', tok, period, selection, id).then(p12 => {
              det.querySelector('.ds12w')?.remove(); det.classList.remove('ld12'); if (!p12 || !det.isConnected) { p12req = false; return; }
              det.insertAdjacentHTML('beforeend', dsP12Html(Object.assign({}, ds0, { p12 }), dsMon(REPORT.period))); det.classList.add('has12');
            }).catch(() => { det.querySelector('.ds12w')?.remove(); det.classList.remove('ld12'); p12req = false; });
          };
          const bd = body.querySelector('#dealerSummary .detailstatus .statusBadge');
          if (bd) { bd.classList.add('dsGo'); bd.title = 'Lihat status dealer'; bd.onclick = () => b.click(); }
        }
      } catch (e) { /* tab tambahan gagal: isi tetap di Ringkasan */ }
      return r;
    };
    window.dealerTabs.__ds = true;
  }
  window.dsStatusList = () => ORDER.concat(['TUTUP']);

  /* ---------- Admin › Brand & Produk › Aturan Status Dealer (Super Admin) ----------
   * Mockup dsm-admin-aturan-status-hp.html: 3 tab RUMUS STATUS / BRAND / CEK DAMPAK. */
  let ST = null; // {data, cfg, tab, dirty, imp}
  const isSA = () => (BOOT?.user?.role || '') === 'SUPER ADMIN';
  const PCOL = { ACTIVE: '#2E9E45', PASSIVE: '#E89A00', IDLE: '#E2570F', INACTIVE: '#C62E2E', PROSPECT: '#1E7FD6' };
  window.v6BrandThrPanel = function (v) {
    if (!isSA()) return;
    v.insertAdjacentHTML('beforeend', panel('Aturan Status Dealer', `<div id="dsAdm"><p class="hint v6load">Memuat…</p></div>`, '<span class="dsSA">SUPER ADMIN</span>'));
    rpc('apiDealerStatusRules', TOKEN).then(r => { ST = { data: r, cfg: JSON.parse(JSON.stringify(r.config)), tab: 'rumus', dirty: false, imp: null }; dsAdm(); })
      .catch(e => { const b = document.getElementById('dsAdm'); if (b) b.innerHTML = '<div class="banner bad">' + esc(e.message || e) + '</div>'; });
  };
  const nx = (k, v, min, max) => `<span class="dsNum"><button type="button" data-dsn="${k}" data-dv="-1"${v <= min ? ' disabled' : ''}>−</button><b>${v}</b><button type="button" data-dsn="${k}" data-dv="1"${v >= max ? ' disabled' : ''}>+</button></span>`;
  const pl = s => `<span class="dsAp" style="background:${PCOL[s]}">${s}</span>`;
  function dsAdm() {
    const box = document.getElementById('dsAdm'); if (!box) return; const d = ST.data, c = ST.cfg, M = dsMon(d.period), mon = M.charAt(0) + M.slice(1).toLowerCase();
    const nxt = (() => { const i = (+d.period.slice(0, 4)) * 12 + (+d.period.slice(5, 7)); return dsMon(`${Math.floor(i / 12)}-${String(i % 12 + 1).padStart(2, '0')}`); })();
    const tabs = [['rumus', 'RUMUS STATUS'], ['brand', 'BRAND'], ['dampak', 'CEK DAMPAK'], ['cek', 'CEK DEALER']].map(([k, t]) => `<span class="${ST.tab === k ? 'on' : ''}" data-dst="${k}">${t}</span>`).join('');
    let body = '';
    if (ST.tab === 'rumus') {
      const yrs = []; for (let y = 2024; y <= new Date().getFullYear(); y++) yrs.push(y);
      const since = yrs.flatMap(y => MON.map((m, i) => [`${y}-${String(i + 1).padStart(2, '0')}`, `${m.charAt(0) + m.slice(1).toLowerCase()} ${y}`]));
      body = `<div class="dsAl">🔒 <div>Status <b>dikunci tiap tanggal 1</b>. Simpan aturan = status ${esc(mon)} dihitung ulang dengan aturan baru; periode lampau yang sudah dikunci tidak berubah.</div></div>
        <div class="dsAc"><div class="dsAh">DASAR HITUNG</div>
          <div class="dsAg"><label><small>DATA</small><div class="fi ro">ST qty</div></label>
          <label><small>BASIS DATA MULAI</small><select class="fi" data-dssince>${since.map(([v, t]) => `<option value="${v}"${v === c.since ? ' selected' : ''}>${t}</option>`).join('')}</select></label>
          <label><small>JENDELA (BLN CLOSING)</small>${nx('win', c.win, 1, 12)}</label>
          <label><small>DIHITUNG ORDER BILA</small><div class="fi ro">qty &gt; 0 / bulan</div></label></div>
          <ul class="dsAk"><li>✓ Banyak invoice dalam 1 bulan = 1 bulan order</li><li>✓ Retur tidak dihitung (qty bersih bulan itu)</li><li>✓ Bulan berjalan (MTD) hanya monitoring progres</li></ul></div>
        <div class="dsAc"><div class="dsAh">ATURAN STATUS <small>dicek dari atas ke bawah</small></div>
          <div class="dsAr">${pl('ACTIVE')}<span>Order min ${nx('act', c.act, 1, c.win)} dari ${c.win} bulan</span></div>
          <div class="dsAr">${pl('PASSIVE')}<span>Order 1${c.act > 2 ? '–' + (c.act - 1) : ''} dari ${c.win} bulan${c.act <= 1 ? ' <em>(tidak terpakai)</em>' : ''}</span></div>
          <div class="dsAr">${pl('IDLE')}<span>Tidak order ${c.win}–${c.inact - 1} bln berturut-turut</span></div>
          <div class="dsAr">${pl('INACTIVE')}<span>Tidak order ≥ ${nx('inact', c.inact, c.win + 1, 36)} bln berturut-turut</span></div>
          <div class="dsAr">${pl('PROSPECT')}<span>Belum pernah ambil brand ini sejak basis data (TOTAL: brand apa pun)</span></div></div>`;
    } else if (ST.tab === 'brand') {
      const on = d.brands.filter(b => !c.off.includes(b)).length, extra = c.off.filter(b => !d.brands.includes(b));
      body = `<div class="dsAc"><div class="dsAh">BRAND DI "ALL BRAND" <small>${on} dari ${d.brands.length} brand</small></div>
        ${d.brands.concat(extra).map(b => { const off = c.off.includes(b); return `<div class="dsAb${off ? ' off' : ''}" data-dsbr="${esc(b)}"><b>${esc(b)}</b><small>${off ? 'tidak ikut TOTAL' : ''}</small><span class="dsSw${off ? ' off' : ''}"></span></div>`; }).join('')}</div>
        <div class="dsAl">ⓘ <div>Per brand: dealer yang belum pernah ambil brand itu sejak basis data = <b>PROSPECT</b>. ALL BRAND = order brand mana pun yang dinyalakan. Status untuk <b>analisa</b>, tidak mempengaruhi KPI.</div></div>`;
    } else if (ST.tab === 'cek') {
      const g = ST.dg || {}, r = g.r;
      const cell = (q, i) => { const inWin = i >= r.months.length - r.win; return `<td style="text-align:center;padding:3px 4px;${inWin ? 'border-bottom:2px solid #15303F;' : ''}${q > 0 ? 'background:#d9f2e6;' : 'color:#94a3b8;'}" title="${esc(r.months[i])}">${num(q)}</td>`; };
      body = `<div class="dsAc"><div class="dsAh">CEK DEALER <small>qty per bulan yang dipakai rumus status</small></div>
        <div class="toolbar"><input class="fi" id="dsDgK" placeholder="Kode dealer (KODE CUSTOMER)" value="${esc(g.kode || '')}" style="max-width:240px"><button type="button" class="chip primary" data-dsdg>CEK</button></div>
        ${g.load ? '<p class="hint v6load">Menghitung…</p>' : g.err ? `<div class="banner bad">${esc(g.err)}</div>` : !r ? '<p class="hint">Isi kode dealer lalu tekan CEK.</p>' : `
        <p class="hint"><b>${esc(r.kode)}</b> ${esc(r.nama || '(tidak ada di master)')} · periode ${esc(r.period)} · jendela ${r.win} bulan (garis bawah), ACTIVE bila order min ${r.act} · basis ${esc(r.since)} · status ${r.locked ? 'terkunci' : 'belum terkunci'}${r.lockAt ? ' (' + esc(String(r.lockAt).slice(0, 16)) + ')' : ''} · riwayat penuh ${r.adaHistory ? 'ada' : 'TIDAK ada'} · bulan berisi data ${r.bulanAdaData}/${r.months.length}</p>
        <div class="table-scroll"><table style="font-size:10.5px"><thead><tr><th>BRAND</th>${r.months.map(m => `<th style="text-align:center">${esc(m.slice(5))}</th>`).join('')}<th>BULAN ORDER</th><th>HITUNG ULANG</th><th>TERSIMPAN</th></tr></thead><tbody>${r.rows.map(x => { const bad = x.hitung !== x.tersimpan; return `<tr style="${bad ? 'box-shadow:inset 4px 0 #D2453F;' : ''}"><td><b>${esc(x.brand)}</b></td>${x.qty.map(cell).join('')}<td style="text-align:center">${x.cnt}/${r.win}</td><td>${esc(x.hitung)}</td><td style="${bad ? 'color:#b91c1c;' : ''}">${esc(x.tersimpan)}${bad ? ' ≠' : ''}</td></tr>`; }).join('')}</tbody></table></div>
        <p class="hint">Baris merah = status tersimpan beda dengan hitung ulang dari data sekarang. Kalau qty di jendela sudah terisi tapi tetap beda, kirim screenshot ini ke Claude.</p>`}</div>`;
    } else {
      const im = ST.imp;
      body = `<div class="dsAc"><div class="dsAh">CEK DAMPAK SEBELUM SIMPAN <small>status ${esc(mon)} · ALL BRAND</small></div>
        ${!im ? `<p class="hint">${ST.dirty ? 'Tekan HITUNG DAMPAK untuk melihat perubahan dari data asli.' : 'Belum ada perubahan aturan.'}</p><button type="button" class="chip" data-dsimp ${ST.dirty ? '' : 'disabled'}>HITUNG DAMPAK</button>`
          : im.err ? `<div class="banner bad">${esc(im.err)}</div>` : im.load ? '<p class="hint v6load">Menghitung dari data asli…</p>'
          : im.r.statuses.map(s => { const a = im.r.before.total[s] || 0, b = im.r.after.total[s] || 0, x = b - a; return `<div class="dsAd"><i style="background:${PCOL[s]}"></i><span>${s}</span><b>${num(b)}</b><em class="${x > 0 ? 'up' : x < 0 ? 'dn' : ''}">${x > 0 ? '+' : ''}${x ? num(x) : '–'}</em></div>`; }).join('') + `<p class="hint">Selisih dibanding status yang terkunci sekarang. KPI tidak terpengaruh.</p>`}</div>
        <div class="dsAc"><div class="dsAh">BERLAKU</div><p class="hint">Status ${esc(mon)} dihitung ulang dengan aturan baru, lalu dikunci lagi. Bulan depan (${esc(nxt)}) otomatis ikut aturan ini.</p>
          <label><small class="dsAlb">ALASAN PERUBAHAN (WAJIB)</small><input class="fi" id="dsWhy" placeholder="Contoh: ikut briefing RGM klasifikasi ST…" value="${esc(ST.why || '')}"></label>
          <p class="hint">${d.config.by ? 'Terakhir diubah ' + esc(d.config.by) + ' · ' + esc(String(d.config.at || '').slice(0, 10)) + '. ' : ''}Riwayat perubahan tersimpan di log aktivitas (siapa, kapan, alasan).</p></div>`;
    }
    box.innerHTML = `<div class="dsAt">${tabs}</div>${body}<div class="dsAbar"><button type="button" class="chip" data-dsreset>RESET</button><button type="button" class="chip primary" data-dssave ${ST.dirty ? '' : 'disabled'}>SIMPAN ATURAN</button></div><p class="hint" id="dsMsg" role="alert"></p>`;
  }
  const touch = () => { ST.dirty = true; ST.imp = null; };
  document.addEventListener('change', e => { if (!ST || !e.target.closest('#dsAdm')) return; if (e.target.matches('[data-dssince]')) { ST.cfg.since = e.target.value; touch(); dsAdm(); } });
  document.addEventListener('input', e => { if (ST && e.target.id === 'dsWhy') ST.why = e.target.value; });
  document.addEventListener('click', async e => {
    if (!ST || !e.target.closest('#dsAdm')) return; const t = e.target, c = ST.cfg;
    let x;
    if ((x = t.closest('[data-dst]'))) { ST.tab = x.dataset.dst; return dsAdm(); }
    if (t.closest('[data-dsdg]')) { const k = (document.getElementById('dsDgK')?.value || '').trim(); ST.dg = { kode: k, load: true }; dsAdm();
      try { ST.dg = { kode: k, r: await rpc('apiDealerStatusDiag', TOKEN, k) }; } catch (err) { ST.dg = { kode: k, err: err.message || String(err) }; }
      return dsAdm(); }
    if ((x = t.closest('[data-dsn]'))) { const k = x.dataset.dsn, dv = +x.dataset.dv; c[k] += dv;
      if (k === 'win') { c.win = Math.max(1, Math.min(12, c.win)); c.act = Math.min(c.act, c.win); c.inact = Math.max(c.inact, c.win + 1); }
      if (k === 'act') c.act = Math.max(1, Math.min(c.win, c.act)); if (k === 'inact') c.inact = Math.max(c.win + 1, Math.min(36, c.inact));
      touch(); return dsAdm(); }
    if ((x = t.closest('[data-dsbr]'))) { const b = x.dataset.dsbr; c.off = c.off.includes(b) ? c.off.filter(y => y !== b) : c.off.concat(b); touch(); return dsAdm(); }
    if (t.closest('[data-dsreset]')) { ST.cfg = JSON.parse(JSON.stringify(ST.data.config)); ST.dirty = false; ST.imp = null; return dsAdm(); }
    if (t.closest('[data-dsimp]')) { ST.imp = { load: true }; dsAdm();
      try { ST.imp = { r: await rpc('apiDealerStatusImpact', TOKEN, ST.cfg) }; } catch (err) { ST.imp = { err: err.message || String(err) }; }
      return dsAdm(); }
    if (t.closest('[data-dssave]')) {
      const msg = () => document.getElementById('dsMsg'), why = (ST.why || '').trim();
      if (!ST.imp?.r) { ST.tab = 'dampak'; dsAdm(); msg().textContent = 'Tekan HITUNG DAMPAK dulu sebelum menyimpan.'; return; }
      if (why.length < 5) { ST.tab = 'dampak'; dsAdm(); msg().textContent = 'Isi alasan perubahan (minimal 5 huruf).'; return; }
      if (!await dsmConfirm('Simpan aturan status dealer? Status bulan ini dihitung ulang dengan aturan baru.')) return;
      try { await rpc('apiDealerStatusSave', TOKEN, ST.cfg, why); const r = await rpc('apiDealerStatusRules', TOKEN); ST = { data: r, cfg: JSON.parse(JSON.stringify(r.config)), tab: 'rumus', dirty: false, imp: null }; dsAdm(); msg().textContent = 'Tersimpan. Buka ulang halaman Dealer untuk melihat status terbaru.'; }
      catch (err) { msg().textContent = err.message || err; }
    }
  });
})();
