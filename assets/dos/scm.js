/* DOS Internal · halaman SCM (6 menu). PIN pribadi, tanpa login DSM. */
(function (W) {
'use strict';
const D = W.DOS, E = D.E, fmt = D.fmt, app = document.getElementById('app'), KEY = 'dosScmTok';
D.endpoint = '../../dos.php';
const S = { data: null, tab: 'update', F: null, baru: false, nama: '' };
const TABS = [['update', 'UPDATE DATA'], ['lihat', 'LIHAT HASIL'], ['isi', 'PERLU DIISI'], ['riwayat', 'RIWAYAT'], ['setelan', 'SETELAN'], ['akun', 'AKUN & BANTUAN']];
const hariIni = () => { const d = new Date(); return `${d.getFullYear()}-${String(d.getMonth() + 1).padStart(2, '0')}-${String(d.getDate()).padStart(2, '0')}`; };
const lisNotes = ns => '<ul class="chk">' + ns.map(n => `<li class="${n.lv}">${E(n.t)}</li>`).join('') + '</ul>';
const modal = (html, foot) => { const o = document.createElement('div'); o.className = 'ov'; o.innerHTML = `<div class="md">${html}<div class="ft">${foot || ''}</div></div>`; document.body.appendChild(o); o.close = () => o.remove(); return o; };
const fail = e => { if (e && e.expired) { try { sessionStorage.removeItem(KEY); } catch (x) {} gate('Sesi habis. Masukkan PIN lagi.'); } else D.toast(e && e.message || 'Gagal.', 4000); };

function gate(msg) {
  app.innerHTML = '<div class="gate"><div class="logo">DSM</div><h2>DOS Internal · SCM</h2><p class="sub">Masukkan PIN pribadi tim SCM.</p><input id="pin" inputmode="numeric" maxlength="6" autocomplete="off" placeholder="••••••"><div class="err" id="err">' + E(msg || '') + '</div><button class="btn p" id="go" style="width:100%">MASUK</button></div>';
  const pin = document.getElementById('pin'), go = document.getElementById('go'); pin.focus();
  const run = () => { const v = pin.value.trim(); if (!/^\d{6}$/.test(v)) { document.getElementById('err').textContent = 'PIN harus 6 angka.'; return; }
    go.disabled = true; go.textContent = 'MEMERIKSA…';
    D.api('login', { pin: v }, '').then(r => { if (r.role !== 'scm') throw new Error('PIN ini hanya untuk melihat. Buka halaman Lihat.'); S.nama = r.nama; try { sessionStorage.setItem(KEY, r.t); } catch (x) {} D.token = r.t; load(); }).catch(e => gate(e.message)); };
  go.onclick = run; pin.onkeydown = e => { if (e.key === 'Enter') run(); };
}
async function load(keepTab) {
  app.innerHTML = '<div class="panel"><div class="ld">Memuat data…</div></div>';
  try { S.data = await D.api('data', {}); S.nama = S.data.nama; if (!keepTab) S.tab = 'update'; frame(); } catch (e) { fail(e); if (!e.expired) gate(e.message); }
}
async function refresh() { try { S.data = await D.api('data', {}); frame(); } catch (e) { fail(e); } }
const miss = () => { const B = D.build(S.data); return { B, n: B.miss.kode.size + B.miss.gudang.size + B.miss.harga.size }; };
function frame() {
  const m = miss();
  app.innerHTML = `<div class="hdr"><div class="in"><div class="top"><div><b>DOS INTERNAL</b><small>SCM · ${E(S.nama)}</small></div><button class="btn" id="out">KELUAR</button></div>
  <div class="tabs" role="tablist">${TABS.map(t => `<button role="tab" data-t="${t[0]}" class="${S.tab === t[0] ? 'on' : ''}">${t[1]}${t[0] === 'isi' && m.n ? `<span class="bd">${m.n}</span>` : ''}</button>`).join('')}</div></div></div><div class="in isi" id="body"></div>`;
  app.querySelectorAll('[data-t]').forEach(b => b.onclick = () => { S.tab = b.dataset.t; frame(); });
  document.getElementById('out').onclick = () => { try { sessionStorage.removeItem(KEY); } catch (x) {} D.token = ''; gate(''); };
  const el = document.getElementById('body'); ({ update: tUpdate, lihat: tLihat, isi: tIsi, riwayat: tRiwayat, setelan: tSetelan, akun: tAkun })[S.tab](el, m);
}

/* ---------- 1 UPDATE DATA: satu file harian, atau satu jenis data saja ---------- */
const URUT = ['stok', 'po', 'st', 'item', 'gudang', 'harga'], HARIAN = ['stok', 'po', 'st'];
const NM = { stok: 'STOK', po: 'INCOMING PO', st: 'ST 30 HARI', item: 'MASTER ITEM', gudang: 'MASTER GUDANG', harga: 'HARGA MODAL DAN KATEGORI' };
const periode = (k, c) => !c || !HARIAN.includes(k) ? '—' : k === 'st' ? (c.from ? `${D.tgl(c.from)} – ${D.tgl(c.to)}` : '—') : D.tgl(c.date);
const pill = (c, t) => `<span class="pill ${c}">${E(t)}</span>`;

/* Periksa isi file. F: {name, only, aoa:{jenis: baris}, fb:{date,from,to}} -> F.P (hasil baca) dan F.V (gabungan data lama + baru). */
function periksa() {
  const F = S.F, P = F.P = {}, cur = S.data.cur || {}; F.catat = (F.asing || []).map(n => `Sheet "${n}" tidak dikenali dan tidak dibaca. Beri nama Stock, Incoming PO, atau ST 30D lalu unggah lagi.`);
  URUT.forEach(k => {
    const a = F.aoa[k]; if (!a) return;
    const fb = k === 'st' ? { from: F.fb.from, to: F.fb.to } : k === 'po' ? { date: (P.stok && P.stok.date) || (cur.stok && cur.stok.date) } : { date: F.fb.date };
    P[k] = D.parse(k, a, fb);
  });
  const V = F.V = { cur: Object.assign({}, cur), masters: Object.assign({}, S.data.masters), settings: S.data.settings };
  URUT.forEach(k => { if (P[k] && !P[k].block) (HARIAN.includes(k) ? V.cur : V.masters)[k] = Object.assign({ count: P[k].rows.length }, P[k]); });
  F.B = D.build(V); F.blok = URUT.some(k => P[k] && P[k].block);
  HARIAN.forEach(k => { const o = cur[k], p = P[k]; if (!p || p.block || !o || !o.total) return; const x = (p.total - o.total) / o.total * 100; if (Math.abs(x) > 30) F.catat.push(`${NM[k]} ${x > 0 ? 'naik' : 'turun'} ${Math.abs(x).toFixed(0)}% dibanding data aktif (${fmt(o.total)} jadi ${fmt(p.total)} unit). Pastikan filenya benar.`); });
  ['item', 'gudang', 'harga'].forEach(k => { const o = S.data.masters[k], p = P[k]; if (!p || p.block || !o) return; const key = r => (k === 'harga' ? r[0] + '|' + r[1] : r[0]).toUpperCase().replace(/\s+/g, ' '), nw = new Set(p.rows.map(key)), gone = o.rows.filter(r => !nw.has(key(r))).length; if (gone > o.rows.length * .5) F.catat.push(`${NM[k]}: ${fmt(gone)} dari ${fmt(o.rows.length)} baris lama hilang. Unggahan ini mengganti seluruh isi lama.`); });
  HARIAN.forEach(k => { const p = P[k]; if (p && !p.block) p.notes.filter(n => n.lv === 'wn' && !/kosong, memakai isian/.test(n.t)).forEach(n => F.catat.push(`${NM[k]}: ${n.t}`)); });
}
function barisData(k, V, B, P, only) {
  const M = HARIAN.includes(k) ? V.cur[k] : V.masters[k], p = P && P[k], baru = !!p;
  if (p && p.block) return [k, p.sheet, '—', '—', '—', pill('r', 'PERLU DIPERBAIKI'), 'Lihat catatan merah di bawah'];
  if (!M) return [k, '—', '—', '—', '—', pill('y', 'BELUM ADA'), 'Belum pernah diunggah'];
  let st = P ? (baru ? pill('g', 'SIAP') : pill('a', 'DATA LAMA')) : pill('g', 'AKTIF'), ket = P && !baru ? 'Tidak ada di file, tetap memakai data lama' : '';
  if (baru || !P) {
    if (k === 'stok' && B.transit.s) ket = `Gudang transit ${fmt(B.transit.s)} unit tidak dihitung`;
    if (k === 'po' && p && p.ikut) ket = 'Tanggal ikut tanggal stok';
    if (k === 'item' && B.miss.kode.size) { st = pill('y', `${B.miss.kode.size} KODE BELUM ADA`); ket = 'Dilengkapi di PERLU DIISI'; }
    if (k === 'gudang' && B.miss.gudang.size) { st = pill('y', `${B.miss.gudang.size} GUDANG BELUM ADA`); ket = 'Dilengkapi di PERLU DIISI'; }
    if (k === 'harga') { if (B.miss.harga.size) { st = pill('y', `${B.miss.harga.size} TYPE BELUM ADA HARGA`); ket = 'Dilengkapi di PERLU DIISI'; } if (B.miss.kat.size) ket = `${B.miss.kat.size} type belum ada KATEGORI`; }
  }
  return [k, (p && p.sheet) || '', periode(k, M), fmt(M.count != null ? M.count : M.rows.length), HARIAN.includes(k) ? fmt(M.total) + ' unit' : '—', st, ket];
}
function tabelData(V, B, P, only) {
  const rows = URUT.filter(k => !only || k === only).map(k => barisData(k, V, B, P));
  return `<div class="wrap bebas"><table class="cek"><thead><tr><th>DATA</th>${P ? '<th class="hd">SHEET DIBACA</th>' : ''}<th>TANGGAL</th><th class="n">BARIS</th><th class="n">TOTAL</th><th>STATUS</th><th class="hd">KETERANGAN</th></tr></thead><tbody>${rows.map(r => `<tr><td><b>${NM[r[0]]}</b></td>${P ? `<td class="hd">${E(r[1] || '—')}</td>` : ''}<td>${E(r[2])}</td><td class="n">${E(r[3])}</td><td class="n">${E(r[4])}</td><td>${r[5]}</td><td class="hd">${E(r[6])}</td></tr>`).join('')}</tbody></table></div>`;
}
async function bukaFile(f, only) {
  if (!f || S.sibuk) return; S.sibuk = true;
  const el = document.getElementById('body'); el.innerHTML = `<div class="panel"><h2>Memeriksa file</h2><p class="sub">${E(f.name)}</p><div class="ld">Membaca dan memeriksa isi file…</div></div>`;
  await new Promise(r => setTimeout(r, 40));
  try {
    const wb = await D.readWorkbook(f), F = { name: f.name, only: only || '', fb: {}, aoa: {} };
    if (only) F.aoa[only] = D.pickSheet(wb, only); else { F.aoa = D.splitWorkbook(wb); F.asing = F.aoa.asing; }
    if (!Object.keys(F.aoa).length) throw new Error('Isi file tidak dikenali. Pakai file harian dengan sheet Stock, Incoming PO, ST 30D, Master Item, Master Gudang, dan Harga, atau pakai UNGGAH TERPISAH.');
    S.F = F; periksa(); URUT.forEach(k => { if (F.P[k]) { F.P[k].sheet = F.aoa[k].sheet || ''; if (k === 'po') F.P[k].ikut = F.P[k].notes.some(n => /memakai isian/.test(n.t)); } });
  } catch (e) { S.F = null; D.toast(e.message || 'File tidak bisa dibaca.', 6000); }
  S.sibuk = false; if (S.tab === 'update') frame();
}
function tUpdate(el) {
  if (S.F) return tPeriksa(el);
  const ada = URUT.some(k => HARIAN.includes(k) ? S.data.cur[k] : S.data.masters[k]);
  if (ada && !S.baru) {
    const semua = URUT.map(k => HARIAN.includes(k) ? S.data.cur[k] : S.data.masters[k]).filter(Boolean).sort((a, b) => a.at < b.at ? 1 : -1)[0];
    el.innerHTML = `<div class="panel"><div class="ph"><div><h2>Data aktif</h2><p class="sub">Disimpan ${E(D.jam(semua.at))} oleh ${E(semua.by || '-')}</p></div></div>${tabelData(S.data, D.build(S.data), null)}<div class="bar kn"><button class="btn" id="gt">UNGGAH FILE BARU</button><button class="btn p" id="lh">LIHAT HASIL</button></div></div>`;
    el.querySelector('#gt').onclick = () => { S.baru = true; frame(); }; el.querySelector('#lh').onclick = () => { S.tab = 'lihat'; frame(); }; return;
  }
  el.innerHTML = `<div class="panel"><div class="ph"><div><h2>Unggah data harian</h2><p class="sub">Tiap sheet dikenali dan dibagi otomatis</p></div><div class="phb"><button class="btn" id="tp">UNDUH TEMPLATE</button>${ada ? '<button class="btn" id="kb">KEMBALI</button>' : ''}</div></div>
  <label class="drop besar" id="dr"><input type="file" accept=".xlsx,.xls,.csv"><b>Pilih atau tarik file harian ke sini</b><span>Satu file Excel berisi Stock, Incoming PO, ST 30D, Master Item, Master Gudang, dan Harga</span></label></div>
  <div class="panel"><h2>Unggah terpisah</h2><p class="sub">Kalau hanya satu data yang berubah. Master mengganti seluruh isi lama.</p><div class="bar tp">${URUT.map(k => `<label class="btn">${NM[k]}<input type="file" accept=".xlsx,.xls,.csv" data-k="${k}"></label>`).join('')}</div></div>`;
  const dr = el.querySelector('#dr'); dr.querySelector('input').onchange = e => bukaFile(e.target.files[0]);
  ['dragover', 'dragleave', 'drop'].forEach(n => dr.addEventListener(n, e => { e.preventDefault(); dr.classList.toggle('di', n === 'dragover'); if (n === 'drop') bukaFile(e.dataTransfer.files[0]); }));
  el.querySelectorAll('[data-k]').forEach(i => i.onchange = () => bukaFile(i.files[0], i.dataset.k));
  if (el.querySelector('#kb')) el.querySelector('#kb').onclick = () => { S.baru = false; frame(); };
  el.querySelector('#tp').onclick = () => unduhTemplate();
}
function unduhTemplate() { const wb = XLSX.utils.book_new(); URUT.forEach(k => XLSX.utils.book_append_sheet(wb, XLSX.utils.aoa_to_sheet(D.TEMPLATE[k]), D.SHEETNAME[k])); XLSX.writeFile(wb, 'template_dos_harian.xlsx'); }
function tPeriksa(el) {
  const F = S.F, er = []; URUT.forEach(k => { const p = F.P[k]; if (p && p.block) p.notes.filter(n => n.lv === 'er').forEach(n => er.push(`${NM[k]}: ${n.t}`)); });
  const tglStok = F.P.stok && (F.fb.date || F.P.stok.notes.some(n => n.lv === 'er' && /Tanggal/.test(n.t) && /kosong/.test(n.t))), tglSt = F.P.st && (F.fb.from || F.fb.to || F.P.st.notes.some(n => n.lv === 'er' && /Periode/.test(n.t) && /kosong/.test(n.t)));
  const isian = (tglStok ? `<label>TANGGAL STOK <input class="fi" type="date" data-f="date" value="${F.fb.date || ''}"></label>` : '') + (tglSt ? `<label>PERIODE DARI <input class="fi" type="date" data-f="from" value="${F.fb.from || ''}"></label><label>SAMPAI <input class="fi" type="date" data-f="to" value="${F.fb.to || ''}"></label>` : '');
  el.innerHTML = `<div class="panel"><h2>Hasil pemeriksaan file</h2><p class="sub">${E(F.name)}</p>${tabelData(F.V, F.B, F.P, F.only)}
  ${isian ? `<div class="dt">${isian}</div>` : ''}${er.length ? `<div class="bad">${er.map(E).join('<br>')}</div>` : ''}${F.catat.length ? `<div class="warn">${F.catat.map(E).join('<br>')}</div>` : ''}
  <div class="bar kn"><p>${F.blok ? 'Perbaiki catatan merah dulu. Belum ada yang disimpan.' : 'Catatan kuning boleh disimpan dan dilengkapi belakangan.'}</p><button class="btn" id="bt">BATAL</button><button class="btn p" id="sv" ${F.blok ? 'disabled' : ''}>${F.only ? 'SIMPAN' : 'SIMPAN SEMUA'}</button></div></div>`;
  el.querySelectorAll('[data-f]').forEach(i => i.onchange = () => { F.fb[i.dataset.f] = i.value; const sh = {}; URUT.forEach(k => { if (F.P[k]) sh[k] = F.P[k].sheet; }); periksa(); URUT.forEach(k => { if (F.P[k]) { F.P[k].sheet = sh[k]; if (k === 'po') F.P[k].ikut = F.P[k].notes.some(n => /memakai isian/.test(n.t)); } }); tPeriksa(el); });
  el.querySelector('#bt').onclick = () => { S.F = null; frame(); };
  const sv = el.querySelector('#sv'), bt = el.querySelector('#bt');
  sv.onclick = async () => {
    sv.disabled = bt.disabled = true; const l = sv.textContent; sv.textContent = 'MENYIMPAN…';
    const items = URUT.filter(k => F.P[k]).map(k => { const p = F.P[k], x = { kind: k, rows: p.rows, warn: p.notes.filter(n => n.lv === 'wn').map(n => n.t) }; if (k === 'st') { x.from = p.from; x.to = p.to; } else if (HARIAN.includes(k)) x.date = p.date; return x; });
    try { const r = await D.api('saveAll', { items, fname: F.name }), sama = Object.keys(r.saved).filter(k => r.saved[k].same).length; S.F = null; S.baru = false; await refresh(); D.toast('Data tersimpan.' + (sama ? ` ${sama} master tidak berubah.` : '')); }
    catch (e) { sv.disabled = bt.disabled = false; sv.textContent = l; fail(e); }
  };
}

/* ---------- 2 LIHAT HASIL ---------- */
function tLihat(el) { const h = document.createElement('div'); el.appendChild(h); D.mountView(h, S.data); }

/* ---------- 3 PERLU DIISI ---------- */
function tIsi(el, m) {
  const B = m.B, rows = (mp, lab) => [...mp.entries()].map(([k, v]) => `<tr><td>${E(k)}</td><td>${Object.keys(v).map(x => D.NAMA[x] || x).join(', ')}</td></tr>`).join('');
  const stokKode = new Map(); (S.data.cur.stok ? S.data.cur.stok.rows : []).forEach(r => stokKode.set(r[1], (stokKode.get(r[1]) || 0) + r[2]));
  if (!m.n && !B.miss.kat.size) { el.innerHTML = '<div class="panel"><h2>Perlu diisi</h2><p class="sub">Daftar kode/gudang/harga yang belum ada di master.</p><div class="okb">Semua kode barang, gudang, dan harga modal sudah lengkap.</div></div>'; return; }
  const sect = (ttl, sub, mp, hd, extra) => mp.size ? `<div class="panel"><h2>${ttl}</h2><p class="sub">${sub}</p><div class="wrap" style="max-height:340px"><table><thead><tr><th>${hd}</th>${extra ? '<th class="n">STOK (UNIT)</th>' : ''}<th>DITEMUKAN DI</th></tr></thead><tbody>${[...mp.entries()].sort((a, b) => (stokKode.get(b[0]) || 0) - (stokKode.get(a[0]) || 0)).map(([k, v]) => `<tr><td>${E(k)}</td>${extra ? `<td class="n">${fmt(stokKode.get(k) || 0)}</td>` : ''}<td>${Object.keys(v).map(x => x === 'item' ? 'Master Item' : D.NAMA[x]).join(', ')}</td></tr>`).join('')}</tbody></table></div></div>` : '';
  el.innerHTML = `<div class="bar"><button class="btn p" id="dlK">UNDUH KODE BARANG YANG KURANG</button><button class="btn" id="dlG">UNDUH GUDANG YANG KURANG</button><button class="btn" id="dlH">UNDUH HARGA DAN KATEGORI</button></div>` +
    sect('Kode barang belum ada di Master Item', `${B.miss.kode.size} kode. ${fmt(B.unk.s)} unit stok belum dihitung. Tambahkan ke sheet Master Item.`, B.miss.kode, 'KODE BARANG', true) +
    sect('Gudang belum ada di Master Gudang', `${B.miss.gudang.size} gudang. Unit hanya terhitung di ALL sampai gudangnya diisi (Region, Company, Devisi).`, B.miss.gudang, 'KODE GUDANG') +
    sect('Type belum punya Harga Modal', `${B.miss.harga.size} kombinasi Brand|Type. Nilai stoknya tampil "-" sampai diisi di sheet Harga.`, B.miss.harga, 'BRAND | TYPE') +
    sect('Type belum punya Kategori', `${B.miss.kat.size} type. Isi kolom KATEGORI di sheet Harga dengan CONTINUE, NEW, atau EOL.`, B.miss.kat, 'BRAND | TYPE');
  const dl = (k, rows) => () => { const wb = XLSX.utils.book_new(); XLSX.utils.book_append_sheet(wb, XLSX.utils.aoa_to_sheet([D.TEMPLATE[k][0]].concat(rows)), 'MASTER'); XLSX.writeFile(wb, `master_${k}_terisi_kode.xlsx`); };
  el.querySelector('#dlK').onclick = dl('item', [...B.miss.kode.keys()].map(k => [k, '', '', '', '', '', '', '']));
  el.querySelector('#dlH').onclick = () => { // seluruh isi harga + type yang belum punya harga, jadi aman dipakai menggantikan sheet Harga
    const dipakai = new Set(D.pick(B, {}).map(r => r.brand + '|' + r.type)), ada = new Map([...B.harga.entries()].map(([k, v]) => [k, [...k.split('|'), v.h || '', v.k]])); B.miss.harga.forEach((v, k) => { if (!ada.has(k)) ada.set(k, [...k.split('|'), '', '']); });
    const rows = [...ada.entries()].sort((a, b) => (dipakai.has(b[0]) - dipakai.has(a[0])) || a[0].localeCompare(b[0])).map(x => x[1]), wb = XLSX.utils.book_new(); XLSX.utils.book_append_sheet(wb, XLSX.utils.aoa_to_sheet([D.TEMPLATE.harga[0]].concat(rows)), 'Harga'); XLSX.writeFile(wb, 'harga_dan_kategori.xlsx');
  };
  el.querySelector('#dlG').onclick = dl('gudang', [...B.miss.gudang.keys()].map(k => [k, '', '', '', '']));
}

/* ---------- 5 RIWAYAT ---------- */
function tRiwayat(el) {
  const H = S.data.hist || [], L = S.data.log || [];
  const dt = e => e.kind === 'st' ? `${D.tgl(e.from)} – ${D.tgl(e.to)}` : e.date ? D.tgl(e.date) : '-';
  el.innerHTML = `<div class="panel"><h2>Riwayat unggahan</h2><p class="sub">Versi lama tersimpan 30 hari (3 versi terakhir tiap jenis selalu disimpan). PULIHKAN menjadikan versi itu data aktif.</p>
  <div class="wrap" style="max-height:420px"><table><thead><tr><th>WAKTU</th><th>JENIS</th><th>TANGGAL / PERIODE</th><th class="n">BARIS</th><th class="n">TOTAL</th><th>OLEH</th><th>STATUS</th><th></th></tr></thead><tbody>${H.map(e => { const ak = S.data.cur[e.kind] || S.data.masters[e.kind], act = ak && ak.id === e.id; return `<tr><td>${E(D.jam(e.at))}</td><td>${E(D.NAMA[e.kind] || e.kind)}</td><td>${E(dt(e))}</td><td class="n">${fmt(e.count || 0)}</td><td class="n">${e.total != null ? fmt(e.total) : '-'}</td><td>${E(e.by || '')}</td><td>${act ? '<span class="pill g">AKTIF</span>' : ''}${e.warn ? ` <span class="pill y">${e.warn} CATATAN</span>` : ''}</td><td>${act ? '' : `<button class="btn s" data-r="${E(e.id)}" data-n="${E((D.NAMA[e.kind] || '') + ' ' + dt(e))}">PULIHKAN</button>`}</td></tr>`; }).join('') || '<tr><td colspan="8">Belum ada riwayat.</td></tr>'}</tbody></table></div></div>
  <div class="panel"><h2>Catatan aktivitas</h2><p class="sub">80 kejadian terakhir.</p><div class="wrap" style="max-height:300px"><table><thead><tr><th>WAKTU</th><th>PELAKU</th><th>AKSI</th><th>KETERANGAN</th></tr></thead><tbody>${L.map(l => `<tr><td>${E(D.jam(l[0]))}</td><td>${E(l[1])}</td><td>${E(l[2])}</td><td>${E(l[3])}</td></tr>`).join('') || '<tr><td colspan="4">Kosong.</td></tr>'}</tbody></table></div></div>`;
  el.querySelectorAll('[data-r]').forEach(b => b.onclick = () => { const o = modal(`<h3>Pulihkan versi?</h3><p>${E(b.dataset.n)} akan menjadi data aktif. Data aktif sekarang tetap ada di riwayat.</p>`, '<button class="btn" data-n>BATAL</button><button class="btn p" data-y>PULIHKAN</button>'); o.querySelector('[data-n]').onclick = o.close; o.querySelector('[data-y]').onclick = async () => { try { await D.api('restore', { id: b.dataset.r }); o.close(); D.toast('Versi dipulihkan.'); await refresh(); } catch (e) { o.close(); fail(e); } }; });
}

/* ---------- 6 SETELAN TAMPILAN ---------- */
function tSetelan(el) {
  const cur = S.data.settings.groups || {}, cnt = new Map();
  ((S.data.masters.item || {}).rows || []).forEach(r => { const g = String(r[3] || '').toUpperCase(); if (g) cnt.set(g, (cnt.get(g) || 0) + 1); });
  Object.keys(cur).forEach(g => { if (!cnt.has(g)) cnt.set(g, 0); });
  const gs = [...cnt.keys()].sort((a, b) => (cur[b] ? 1 : 0) - (cur[a] ? 1 : 0) || cnt.get(b) - cnt.get(a));
  const sw = (on, a, g) => `<label class="sw"><input type="checkbox" data-${a}="${E(g)}" ${on ? 'checked' : ''}><i></i></label>`;
  el.innerHTML = `<div class="panel"><h2>Setelan tampilan</h2><p class="sub">Menentukan Product Group yang boleh dilihat. Berlaku untuk halaman Lihat (PIN divisi lain) dan LIHAT HASIL di sini. Group yang disembunyikan tidak muncul di tabel, kartu, foto, export, maupun total.</p>
  ${S.data.settings.default ? '<div class="info">Belum pernah disimpan. Sementara berlaku bawaan: HANDPHONE dan TABLET tampil dan terpilih.</div>' : ''}
  <div class="wrap" style="max-height:420px"><table><thead><tr><th>PRODUCT GROUP</th><th class="n">JUMLAH ITEM</th><th class="c">TAMPIL</th><th class="c">TERPILIH SECARA BAWAAN</th></tr></thead><tbody>${gs.map(g => `<tr><td>${E(g)}</td><td class="n">${fmt(cnt.get(g))}</td><td style="text-align:center">${sw(cur[g] ? cur[g].show : false, 'sh', g)}</td><td style="text-align:center">${sw(cur[g] ? cur[g].def : false, 'df', g)}</td></tr>`).join('') || '<tr><td colspan="4">Unggah Master Item dulu supaya daftar Product Group muncul.</td></tr>'}</tbody></table></div>
  <div class="bar" style="margin-top:10px"><button class="btn p" id="sv">SIMPAN SETELAN</button><span class="hint">Minimal satu group tampil dan satu terpilih bawaan. Bawaan hanya berlaku untuk group yang tampil.</span></div></div>`;
  el.querySelectorAll('[data-df]').forEach(i => i.onchange = () => { if (i.checked) el.querySelector(`[data-sh="${CSS.escape(i.dataset.df)}"]`).checked = true; });
  el.querySelectorAll('[data-sh]').forEach(i => i.onchange = () => { if (!i.checked) el.querySelector(`[data-df="${CSS.escape(i.dataset.sh)}"]`).checked = false; });
  el.querySelector('#sv').onclick = async () => { const g = {}; el.querySelectorAll('[data-sh]').forEach(i => { g[i.dataset.sh] = { show: i.checked, def: el.querySelector(`[data-df="${CSS.escape(i.dataset.sh)}"]`).checked }; }); if (!gs.length) return D.toast('Belum ada Product Group.'); try { await D.api('settings', { groups: g }); D.toast('Setelan tersimpan.'); await refresh(); } catch (e) { fail(e); } };
}

/* ---------- 7 AKUN & BANTUAN ---------- */
function tAkun(el) {
  const T = [['stok', 'Stok'], ['po', 'Incoming PO'], ['st', 'ST 30 hari'], ['item', 'Master Item'], ['gudang', 'Master Gudang'], ['harga', 'Harga Modal']];
  el.innerHTML = `<div class="panel"><h2>Ganti PIN saya</h2><p class="sub">PIN 6 angka, pribadi. Setelah diganti, masuk lagi dengan PIN baru.</p>
  <div class="bar"><input class="fi" id="po" type="password" inputmode="numeric" maxlength="6" placeholder="PIN lama" autocomplete="off"><input class="fi" id="pn" type="password" inputmode="numeric" maxlength="6" placeholder="PIN baru" autocomplete="off"><input class="fi" id="pc" type="password" inputmode="numeric" maxlength="6" placeholder="Ulangi PIN baru" autocomplete="off"><button class="btn p" id="pg">GANTI PIN</button></div></div>
  <div class="panel"><h2>Template Excel</h2><p class="sub">Format kolom yang dibaca. Header boleh beda sedikit (huruf besar/kecil, spasi), urutan kolom bebas.</p><div class="bar">${T.map(t => `<button class="btn" data-tp="${t[0]}">${t[1]}</button>`).join('')}</div></div>
  <div class="panel"><h2>Bantuan singkat</h2><div class="hint" style="font-size:12px;line-height:1.7">
  <b>DOS</b> = (stok + incoming PO) ÷ (ST 30 hari ÷ 30). Baris merah: DOS lebih dari 60 hari, atau ada stok tapi ST 30 hari = 0 (DOS tampil "-").<br>
  <b>Alur harian:</b> UPDATE DATA → unggah satu file harian → baca hasil pemeriksaan → SIMPAN SEMUA. Lalu cek PERLU DIISI kalau ada angka di tab.<br>
  <b>Kategori:</b> kolom KATEGORI di sheet Harga, diisi CONTINUE, NEW, atau EOL per type.<br>
  <b>Tidak dihitung:</b> gudang transit dan kode barang yang belum ada di Master Item.<br>
  <b>Salah unggah?</b> RIWAYAT → PULIHKAN versi sebelumnya (tersimpan 30 hari).<br>
  <b>Halaman Lihat untuk divisi lain:</b> <a href="../../dos-lihat.php" target="_blank">dos-lihat.php</a> (PIN lihat dikelola Super Admin DSM).</div></div>`;
  el.querySelector('#pg').onclick = async () => { const o = el.querySelector('#po').value, n = el.querySelector('#pn').value, c = el.querySelector('#pc').value; if (!/^\d{6}$/.test(n)) return D.toast('PIN baru harus 6 angka.'); if (n !== c) return D.toast('PIN baru dan pengulangannya beda.'); try { await D.api('pin', { old: o, new: n }); try { sessionStorage.removeItem(KEY); } catch (x) {} D.token = ''; gate('PIN diganti. Masuk dengan PIN baru.'); } catch (e) { fail(e); } };
  el.querySelectorAll('[data-tp]').forEach(b => b.onclick = () => { const k = b.dataset.tp, wb = XLSX.utils.book_new(); XLSX.utils.book_append_sheet(wb, XLSX.utils.aoa_to_sheet(D.TEMPLATE[k]), 'TEMPLATE'); XLSX.writeFile(wb, `template_${k}.xlsx`); });
}

let t = ''; try { t = sessionStorage.getItem(KEY) || ''; } catch (e) {}
if (t) { D.token = t; load(); } else gate('');
})(window);
