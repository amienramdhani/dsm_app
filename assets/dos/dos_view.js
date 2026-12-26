/* DOS Internal · tampilan hasil (dipakai halaman Lihat dan menu LIHAT HASIL di halaman SCM). */
(function (W) {
'use strict';
const D = W.DOS, E = D.E, fmt = D.fmt;
const rpM = n => 'Rp ' + (n / 1e9).toFixed(1).replace('.', ',') + ' M';
const jam = iso => { if (!iso) return ''; const d = new Date(iso); if (isNaN(d)) return ''; const p = n => String(n).padStart(2, '0'); return `${D.tgl(`${d.getFullYear()}-${p(d.getMonth() + 1)}-${p(d.getDate())}`)} ${p(d.getHours())}.${p(d.getMinutes())}`; };
D.toast = (t, ms) => { const e = document.createElement('div'); e.className = 'toast'; e.textContent = t; document.body.appendChild(e); setTimeout(() => e.remove(), ms || 2600); };

D.mountView = (root, data) => {
  const B = D.build(data), c = data.cur || {}, S = { brand: '', q: '', company: '', kat: '', tab: 'type', kol: 'g', mob: 'ALL', groups: null };
  const allowedList = B.groups.filter(g => !B.allowed.length || B.allowed.includes(g));
  const defs = Object.keys((data.settings || {}).groups || {}).filter(g => data.settings.groups[g].show && data.settings.groups[g].def && allowedList.includes(g));
  S.groups = defs.length ? defs : allowedList.slice(0, 2);
  const narrow = () => W.innerWidth < 760;
  const stokD = c.stok && c.stok.date, st = c.st;
  const lines = () => [`Data stok per ${D.tgl(stokD, true)}${c.po && c.po.date ? ' · Incoming PO per ' + D.tgl(c.po.date) : ''} · ST 30 hari: ${st ? D.tgl(st.from) + ' – ' + D.tgl(st.to) : '-'}`, 'Diupdate ' + (jam(['stok', 'po', 'st'].map(k => c[k] && c[k].at).filter(Boolean).sort().pop()) || '-') + (c.stok && c.stok.by ? ' oleh ' + c.stok.by : '')];
  if (!c.stok || !B.recs.length) { root.innerHTML = `<div class="panel"><h2>DOS Internal</h2><p class="sub">${c.stok ? 'Master Item belum diunggah, jadi DOS belum bisa dihitung.' : 'Data belum tersedia. Tim SCM belum mengunggah stok.'}</p></div>`; return; }
  root.innerHTML = `<div class="panel"><h2>DOS PER ${E(D.tgl(stokD).toUpperCase())}</h2><p class="sub" id="dvSub"></p><div class="cards" id="dvK"></div></div>
  <div class="panel"><div class="ph"><div><h2 id="dvJ"></h2><p class="sub">Baris merah: DOS lebih dari 60 hari atau belum terjual</p></div><div class="phb"><button class="btn" id="dvXls">EXPORT EXCEL</button><button class="btn" id="dvCopy">SALIN FOTO</button><button class="btn p" id="dvPng">SIMPAN FOTO</button></div></div>
  <div class="bar"><div class="sg"><button class="on" data-tab="type">PER TYPE</button><button data-tab="warna">PER WARNA DAN GUDANG</button><button data-tab="ringkas">LEBIH DARI 60 HARI</button></div>
  <div class="sg" id="dvKol" style="display:none"><button class="on" data-kol="g">KOLOM GUDANG</button><button data-kol="t">KOLOM TYPE</button></div>
  <span class="ssw" id="dvBw"><select class="fi" id="dvBrand"></select></span><span class="ssw" id="dvFw"><select class="fi" id="dvKat"></select></span><span class="ssw" id="dvCw"><select class="fi" id="dvCo"></select></span><input class="fi" id="dvQ" placeholder="Cari type">
  <span class="pgw"><button class="btn" id="dvPg"></button><div class="pgl" id="dvPgl"></div></span></div>
  <div class="bar" id="dvMob" style="display:none"><div class="sg"><button class="on" data-mob="ALL">ALL</button><button data-mob="OFFLINE">OFFLINE</button><button data-mob="ONLINE">ONLINE</button></div></div>
  <div class="wrap"><table id="dvT"></table></div><p class="hint" id="dvNote"></p></div>`;
  const $ = id => root.querySelector('#' + id);
  const fillSel = (sel, opts, cur) => { sel.innerHTML = opts.map(o => `<option value="${E(o[0])}"${o[0] === cur ? ' selected' : ''}>${E(o[1])}</option>`).join(''); };
  fillSel($('dvBrand'), [['', 'Semua Brand']].concat(B.brands.map(b => [b, b])), ''); fillSel($('dvCo'), [['', 'Semua Company']].concat(B.companies.map(b => [b, b])), '');
  fillSel($('dvKat'), [['', 'Semua Kategori']].concat(B.kats.map(b => [b, b])), '');
  D.searchable($('dvBrand'), 'Cari brand'); D.searchable($('dvKat'), 'Cari kategori'); D.searchable($('dvCo'), 'Cari company'); $('dvFw').hidden = !B.kats.length; $('dvCw').hidden = !B.companies.length;
  $('dvSub').innerHTML = lines().map(E).join('<br>');
  const pgDraw = () => { $('dvPg').textContent = 'PRODUCT GROUP: ' + (S.groups.join(', ') || 'PILIH') + ' ▾'; $('dvPgl').innerHTML = allowedList.map(g => `<label><input type="checkbox" value="${E(g)}"${S.groups.includes(g) ? ' checked' : ''}> ${E(g)}</label>`).join('') || '<span class="hint">Belum ada Product Group.</span>'; };
  pgDraw();
  $('dvPg').onclick = e => { e.stopPropagation(); $('dvPgl').classList.toggle('on'); };
  $('dvPgl').onclick = e => e.stopPropagation();
  $('dvPgl').onchange = () => { S.groups = [...$('dvPgl').querySelectorAll('input:checked')].map(i => i.value); $('dvPg').textContent = 'PRODUCT GROUP: ' + (S.groups.join(', ') || 'PILIH') + ' ▾'; draw(); };
  document.addEventListener('click', () => $('dvPgl') && $('dvPgl').classList.remove('on'));
  const flt = () => ({ brand: S.brand, q: S.q, company: S.company, kat: S.kat, groups: S.groups });
  const model = (rs, mode) => S.tab === 'type' ? D.modelType(rs, mode || (narrow() ? S.mob : 'all')) : S.tab === 'warna' ? D.modelWarna(B, rs, S.kol) : D.modelRingkas(B, D.pick(B, Object.assign({}, flt(), { brand: '' })));
  function draw() {
    const rs = D.pick(B, flt()), K = D.kpi(rs), isN = narrow();
    $('dvMob').style.display = isN && S.tab === 'type' ? 'flex' : 'none'; $('dvKol').style.display = S.tab === 'warna' ? 'inline-flex' : 'none'; $('dvJ').textContent = { type: 'DOS PER TYPE', warna: 'STOK PER WARNA DAN GUDANG', ringkas: 'RINGKASAN LEBIH DARI 60 HARI' }[S.tab];
    const dos = K.t > 0 ? Math.round(D.dosv(K.s, K.p, K.t)) : '-';
    const cards = [['STOK', fmt(K.s), B.transit.s ? 'unit, tanpa transit' : 'unit'], ['INCOMING PO', fmt(K.p), 'unit'], ['ST 30 HARI', fmt(K.t), 'unit'], ['DOS', dos + (dos === '-' ? '' : ' hari'), S.brand || 'semua brand'], ['NILAI STOK', rpM(K.nilai), 'stok + incoming PO'], ['LEBIH DARI 60 HARI', fmt(K.lebih) + ' unit', 'termasuk belum terjual']];
    $('dvK').innerHTML = cards.map((k, i) => `<div class="card${i === 5 ? ' w' : ''}"><span>${k[0]}</span><b>${E(k[1])}</b><small>${E(k[2])}</small></div>`).join('');
    const m = model(rs); $('dvT').innerHTML = D.html(m);
    const luar = []; if (B.transit.s) luar.push(`${fmt(B.transit.s)} unit di ${B.transit.gud.size} gudang transit`); if (B.miss.kode.size) luar.push(`${fmt(B.unk.s)} unit stok dari ${B.miss.kode.size} kode yang belum ada di Master Item`);
    $('dvNote').textContent = (luar.length ? 'Tidak dihitung: ' + luar.join(' dan ') + '. ' : '') + (B.miss.gudang.size ? `${B.miss.gudang.size} gudang belum ada di Master Gudang, hanya terhitung di ALL.` : '');
    $('dvCopy').textContent = 'SALIN FOTO'; return m;
  }
  const title = brand => S.tab === 'warna' ? `${brand} · STOK PER WARNA & GUDANG` : S.tab === 'ringkas' ? 'RINGKASAN LEBIH DARI 60 HARI' : `MONITORING DOS ${brand}`;
  const foot = brand => [title(brand) + (S.company ? ' · ' + S.company : '') + (S.kat ? ' · ' + S.kat : '') + (S.q ? ' · ' + S.q.toUpperCase() : '') + ' · ' + D.tgl(stokD, true).toUpperCase()];
  const photos = async () => {
    const brands = S.tab === 'ringkas' ? [''] : S.brand ? [S.brand] : B.brands.filter(b => D.pick(B, Object.assign({}, flt(), { brand: b })).length);
    const out = [];
    for (const b of brands) {
      const rs = D.pick(B, Object.assign({}, flt(), { brand: b })); if (!rs.length && S.tab !== 'ringkas') continue;
      const m = S.tab === 'type' ? D.modelType(rs, 'all') : S.tab === 'warna' ? D.modelWarna(B, rs, S.kol) : D.modelRingkas(B, rs);
      out.push({ name: D.safeName(`DOS_${S.tab}_${b || 'ALL'}_${stokD}`) + '.png', blob: await D.png(m, { title: foot(b)[0], lines: lines() }) });
    }
    return out;
  };
  const busy = (btn, f) => async () => { const t = btn.textContent; btn.disabled = true; btn.textContent = 'MEMPROSES…'; try { await f(); } catch (e) { D.toast(e.message || 'Gagal.'); } btn.disabled = false; btn.textContent = btn.dataset.l || t; };
  ['dvXls', 'dvCopy', 'dvPng'].forEach(i => $(i).dataset.l = $(i).textContent);
  $('dvPng').onclick = busy($('dvPng'), async () => { const p = await photos(); if (!p.length) return D.toast('Tidak ada data untuk difoto.'); if (p.length === 1) D.download(p[0].blob, p[0].name); else D.download(await D.zip(p), D.safeName(`DOS_${S.tab}_semua_brand_${stokD}`) + '.zip'); });
  $('dvCopy').onclick = busy($('dvCopy'), async () => { const p = await photos(); if (!p.length) return D.toast('Tidak ada data untuk difoto.'); if (p.length > 1) { D.download(await D.zip(p), D.safeName(`DOS_${S.tab}_semua_brand_${stokD}`) + '.zip'); return D.toast('Banyak brand tidak bisa disalin sekaligus. File ZIP diunduh.'); } if (await D.copyImage(p[0].blob)) D.toast('Foto disalin. Tinggal tempel (paste).'); else { D.download(p[0].blob, p[0].name); D.toast('Browser tidak mengizinkan menyalin. Foto diunduh.'); } });
  $('dvXls').onclick = busy($('dvXls'), async () => { const rs = D.pick(B, flt()); const m = S.tab === 'type' ? D.modelType(rs, 'all') : S.tab === 'warna' ? D.modelWarna(B, rs, S.kol) : D.modelRingkas(B, D.pick(B, Object.assign({}, flt(), { brand: '' }))); D.saveXlsx([{ name: S.tab === 'type' ? 'PER TYPE' : S.tab === 'warna' ? 'PER WARNA GUDANG' : 'RINGKASAN', model: m }], D.safeName(`DOS_${S.tab}_${S.brand || 'SEMUA_BRAND'}_${stokD}`) + '.xlsx'); });
  $('dvBrand').onchange = e => { S.brand = e.target.value; draw(); };
  $('dvKat').onchange = e => { S.kat = e.target.value; draw(); };
  $('dvCo').onchange = e => { S.company = e.target.value; draw(); };
  $('dvQ').oninput = e => { S.q = e.target.value.trim(); draw(); };
  root.querySelectorAll('[data-tab]').forEach(b => b.onclick = () => { S.tab = b.dataset.tab; root.querySelectorAll('[data-tab]').forEach(x => x.classList.toggle('on', x === b)); draw(); });
  root.querySelectorAll('[data-kol]').forEach(b => b.onclick = () => { S.kol = b.dataset.kol; root.querySelectorAll('[data-kol]').forEach(x => x.classList.toggle('on', x === b)); draw(); });
  root.querySelectorAll('[data-mob]').forEach(b => b.onclick = () => { S.mob = b.dataset.mob; root.querySelectorAll('[data-mob]').forEach(x => x.classList.toggle('on', x === b)); draw(); });
  let lastN = narrow(); W.addEventListener('resize', () => { if (narrow() !== lastN) { lastN = narrow(); draw(); } });
  draw();
  return { B, draw };
};
D.jam = jam;
})(window);
