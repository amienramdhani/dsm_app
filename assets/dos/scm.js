/* DOS Internal · halaman SCM (7 menu). PIN pribadi, tanpa login DSM. */
(function (W) {
'use strict';
const D = W.DOS, E = D.E, fmt = D.fmt, app = document.getElementById('app'), KEY = 'dosScmTok';
D.endpoint = '../../dos.php';
const S = { data: null, tab: 'update', up: {}, mup: {}, nama: '' };
const TABS = [['update', 'UPDATE DATA'], ['lihat', 'LIHAT HASIL'], ['isi', 'PERLU DIISI'], ['master', 'MASTER'], ['riwayat', 'RIWAYAT'], ['setelan', 'SETELAN TAMPILAN'], ['akun', 'AKUN & BANTUAN']];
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
  app.innerHTML = `<div class="top"><div class="lg"><i>DSM</i><div><b>DOS Internal · SCM</b><small>Halo, ${E(S.nama)}</small></div></div><button class="btn s" id="out">KELUAR</button></div>
  <div class="tabs">${TABS.map(t => `<button data-t="${t[0]}" class="${S.tab === t[0] ? 'on' : ''}">${t[1]}${t[0] === 'isi' && m.n ? `<span class="bd">${m.n}</span>` : ''}</button>`).join('')}</div><div id="body"></div>`;
  app.querySelectorAll('[data-t]').forEach(b => b.onclick = () => { S.tab = b.dataset.t; frame(); });
  document.getElementById('out').onclick = () => { try { sessionStorage.removeItem(KEY); } catch (x) {} D.token = ''; gate(''); };
  const el = document.getElementById('body'); ({ update: tUpdate, lihat: tLihat, isi: tIsi, master: tMaster, riwayat: tRiwayat, setelan: tSetelan, akun: tAkun })[S.tab](el, m);
}

/* ---------- 1 UPDATE DATA ---------- */
function statusCard(k) {
  const c = S.data.cur[k], today = hariIni();
  if (!c) return `<div class="slot"><div class="hd"><b>${D.NAMA[k]}</b><span class="pill r">BELUM ADA</span></div><p class="hint">Belum pernah diunggah.</p></div>`;
  const dt = k === 'st' ? `${D.tgl(c.from)} – ${D.tgl(c.to)}` : D.tgl(c.date), fresh = k !== 'st' && c.date === today;
  return `<div class="slot"><div class="hd"><b>${D.NAMA[k]}</b><span class="pill ${k === 'st' ? 'g' : fresh ? 'g' : 'y'}">${k === 'st' ? 'AKTIF' : fresh ? 'HARI INI' : 'BUKAN HARI INI'}</span></div><div class="kv"><span>Tanggal</span><b>${E(dt)}</b><span>Baris</span><b>${fmt(c.count)}</b><span>Total</span><b>${fmt(c.total)} unit</b><span>Update</span><b>${E(D.jam(c.at))} · ${E(c.by || '')}</b></div></div>`;
}
function tUpdate(el) {
  el.innerHTML = `<div class="panel"><h2>Status data</h2><p class="sub">Tiga data harian yang dipakai menghitung DOS. Unggah ulang kapan saja, versi lama tersimpan 30 hari di RIWAYAT.</p><div class="slots">${['stok', 'po', 'st'].map(statusCard).join('')}</div></div>
  <div class="panel"><h2>Unggah data harian</h2><p class="sub">File dari ringkasan ERP (.xlsx / .csv). Kolom tanggal diisi manual di file; isian di bawah dipakai kalau kolom kosong.</p><div class="slots" id="slots"></div></div>`;
  const box = el.querySelector('#slots');
  ['stok', 'po', 'st'].forEach(k => { const d = document.createElement('div'); d.className = 'slot'; box.appendChild(d); slot(d, k); });
}
function slot(d, k) {
  const U = S.up[k] || (S.up[k] = { fb: {} }), isSt = k === 'st';
  const cols = { stok: 'Kode Gudang · Kode Barang · Qty · Tanggal Stok', po: 'Kode Gudang · Kode Barang · Qty · Tanggal Data', st: 'Kode Gudang · Kode Barang · Qty · Periode Dari · Periode Sampai' }[k];
  const fbHtml = isSt ? `<div class="dt">Periode dari <input class="fi" type="date" data-f="from" value="${U.fb.from || ''}"> sampai <input class="fi" type="date" data-f="to" value="${U.fb.to || ''}"></div>` : `<div class="dt">Tanggal <input class="fi" type="date" data-f="date" value="${U.fb.date || ''}"></div>`;
  const p = U.parsed, ok = p && !p.block, hasWn = p && p.notes.some(n => n.lv === 'wn');
  d.innerHTML = `<div class="hd"><b>${D.NAMA[k]}</b></div><p class="hint">${E(cols)}</p>
  <label class="drop${U.name ? ' has' : ''}"><input type="file" accept=".xlsx,.xls,.csv">${U.name ? `<b>${E(U.name)}</b><span>klik untuk ganti file</span>` : '<b>Pilih atau tarik file ke sini</b><span>.xlsx / .csv</span>'}</label>
  <p class="hint" style="margin:0">Isian cadangan jika kolom tanggal kosong:</p>${fbHtml}${p ? lisNotes(p.notes) : ''}
  <div class="bar" style="margin:10px 0 0"><button class="btn p" data-s ${ok ? '' : 'disabled'}>${hasWn ? 'SIMPAN DENGAN CATATAN' : 'SIMPAN'}</button>${U.name ? '<button class="btn" data-x>BATAL</button>' : ''}</div>`;
  const inp = d.querySelector('input[type=file]');
  const reparse = () => { if (!U.aoa) return; U.parsed = D.parse(k, U.aoa, U.fb); if (!U.parsed.block) U.parsed.notes = U.parsed.notes.concat(D.checkAgainst(k, U.parsed, S.data)); slot(d, k); };
  inp.onchange = async () => { const f = inp.files[0]; if (!f) return; try { U.aoa = await D.readFile(f, k); U.name = f.name; reparse(); } catch (e) { D.toast(e.message, 4000); } };
  d.querySelectorAll('[data-f]').forEach(i => i.onchange = () => { U.fb[i.dataset.f] = i.value; if (U.aoa) reparse(); });
  const x = d.querySelector('[data-x]'); if (x) x.onclick = () => { delete S.up[k]; slot(d, k); };
  const sv = d.querySelector('[data-s]');
  sv.onclick = async () => {
    sv.disabled = true; sv.textContent = 'MENYIMPAN…';
    try { const body = { kind: k, rows: p.rows, fname: U.name, warn: p.notes.filter(n => n.lv === 'wn').map(n => n.t) }; if (isSt) { body.from = p.from; body.to = p.to; } else body.date = p.date;
      const r = await D.api('save', body); D.toast(`${D.NAMA[k]} tersimpan: ${fmt(r.count)} baris, ${fmt(r.total)} unit.`); delete S.up[k]; await refresh();
    } catch (e) { fail(e); sv.disabled = false; sv.textContent = hasWn ? 'SIMPAN DENGAN CATATAN' : 'SIMPAN'; }
  };
}

/* ---------- 2 LIHAT HASIL ---------- */
function tLihat(el) { const h = document.createElement('div'); el.appendChild(h); D.mountView(h, S.data); }

/* ---------- 3 PERLU DIISI ---------- */
function tIsi(el, m) {
  const B = m.B, rows = (mp, lab) => [...mp.entries()].map(([k, v]) => `<tr><td>${E(k)}</td><td>${Object.keys(v).map(x => D.NAMA[x === 'item' ? 'harga' : x] || x).join(', ')}</td></tr>`).join('');
  const stokKode = new Map(); (S.data.cur.stok ? S.data.cur.stok.rows : []).forEach(r => stokKode.set(r[1], (stokKode.get(r[1]) || 0) + r[2]));
  if (!m.n) { el.innerHTML = '<div class="panel"><h2>Perlu diisi</h2><p class="sub">Daftar kode/gudang/harga yang belum ada di master.</p><div class="okb">Semua kode barang, gudang, dan harga modal sudah lengkap.</div></div>'; return; }
  const sect = (ttl, sub, mp, hd, extra) => mp.size ? `<div class="panel"><h2>${ttl}</h2><p class="sub">${sub}</p><div class="wrap" style="max-height:340px"><table><thead><tr><th>${hd}</th>${extra ? '<th class="n">STOK (UNIT)</th>' : ''}<th>DITEMUKAN DI</th></tr></thead><tbody>${[...mp.entries()].sort((a, b) => (stokKode.get(b[0]) || 0) - (stokKode.get(a[0]) || 0)).map(([k, v]) => `<tr><td>${E(k)}</td>${extra ? `<td class="n">${fmt(stokKode.get(k) || 0)}</td>` : ''}<td>${Object.keys(v).map(x => x === 'item' ? 'Master Item' : D.NAMA[x]).join(', ')}</td></tr>`).join('')}</tbody></table></div></div>` : '';
  el.innerHTML = `<div class="bar"><button class="btn p" id="dlK">UNDUH TEMPLATE ITEM TERISI KODE</button><button class="btn" id="dlG">UNDUH TEMPLATE GUDANG TERISI KODE</button></div>` +
    sect('Kode barang belum ada di Master Item', `${B.miss.kode.size} kode. Unit-nya tetap dihitung di "${D.MISSING}". Lengkapi di Master Item.`, B.miss.kode, 'KODE BARANG', true) +
    sect('Gudang belum ada di Master Gudang', `${B.miss.gudang.size} gudang. Unit hanya terhitung di ALL sampai gudangnya diisi (Region, Company, Devisi).`, B.miss.gudang, 'KODE GUDANG') +
    sect('Type belum punya Harga Modal', `${B.miss.harga.size} kombinasi Brand|Type. Nilai stoknya tampil "-" sampai diisi di Harga Modal.`, B.miss.harga, 'BRAND | TYPE');
  const dl = (k, rows) => () => { const wb = XLSX.utils.book_new(); XLSX.utils.book_append_sheet(wb, XLSX.utils.aoa_to_sheet([D.TEMPLATE[k][0]].concat(rows)), 'MASTER'); XLSX.writeFile(wb, `master_${k}_terisi_kode.xlsx`); };
  el.querySelector('#dlK').onclick = dl('item', [...B.miss.kode.keys()].map(k => [k, '', '', '', '', '', '', '']));
  el.querySelector('#dlG').onclick = dl('gudang', [...B.miss.gudang.keys()].map(k => [k, '', '', '', '']));
}

/* ---------- 4 MASTER ---------- */
function tMaster(el) {
  const defs = { item: 'KODE · ITEM · BRAND · PRODUCT GROUP · PRODUCT CATEGORY · TYPE · WARNA · KATEGORI (CONTINUE / NEW / EOL)', gudang: 'Kode Gudang · Nama Gudang · Region · Company · Devisi (OFFLINE / ONLINE)', harga: 'Brand · Type · Harga Modal' };
  el.innerHTML = `<div class="info">Upload master mengganti seluruh isi master yang lama (sinkron penuh). Pastikan file berisi semua baris, bukan hanya yang baru.</div><div class="mgrid" id="mg"></div>`;
  ['item', 'gudang', 'harga'].forEach(k => { const d = document.createElement('div'); d.className = 'slot'; el.querySelector('#mg').appendChild(d); mslot(d, k, defs[k]); });
}
function mslot(d, k, def) {
  const c = S.data.masters[k], U = S.mup[k] || (S.mup[k] = {}), p = U.parsed, ok = p && !p.block;
  let diff = '';
  if (ok && c) { const key = r => k === 'harga' ? r[0].toUpperCase() + '|' + r[1].toUpperCase() : r[0].toUpperCase(), old = new Set(c.rows.map(key)), nw = new Set(p.rows.map(key)); let add = 0, gone = 0; nw.forEach(x => { if (!old.has(x)) add++; }); old.forEach(x => { if (!nw.has(x)) gone++; });
    diff = `<div class="${gone > old.size * .5 ? 'warn' : 'info'}">Baru ${fmt(add)} · Hilang ${fmt(gone)} · Total ${fmt(nw.size)} (sekarang ${fmt(old.size)})${gone > old.size * .5 ? '<br><b>Lebih dari separuh baris lama hilang. Cek lagi sebelum menyimpan.</b>' : ''}</div>`; }
  d.innerHTML = `<div class="hd"><b>${D.NAMA[k]}</b>${c ? `<span class="pill g">${fmt(c.count)} BARIS</span>` : '<span class="pill r">BELUM ADA</span>'}</div><p class="hint">${E(def)}</p>${c ? `<p class="hint">Update ${E(D.jam(c.at))} · ${E(c.by || '')}${c.fname ? ' · ' + E(c.fname) : ''}</p>` : ''}
  <label class="drop${U.name ? ' has' : ''}"><input type="file" accept=".xlsx,.xls,.csv">${U.name ? `<b>${E(U.name)}</b><span>klik untuk ganti file</span>` : '<b>Pilih file master</b><span>.xlsx / .csv</span>'}</label>${p ? lisNotes(p.notes) : ''}${diff}
  <div class="bar" style="margin:10px 0 0"><button class="btn p" data-s ${ok ? '' : 'disabled'}>SIMPAN MASTER</button>${U.name ? '<button class="btn" data-x>BATAL</button>' : ''}<button class="btn s" data-t>TEMPLATE</button></div>`;
  d.querySelector('input').onchange = async e => { const f = e.target.files[0]; if (!f) return; try { const aoa = await D.readFile(f, k); U.name = f.name; U.parsed = D.parse(k, aoa); mslot(d, k, def); } catch (x) { D.toast(x.message, 4000); } };
  const x = d.querySelector('[data-x]'); if (x) x.onclick = () => { delete S.mup[k]; mslot(d, k, def); };
  d.querySelector('[data-t]').onclick = () => { const wb = XLSX.utils.book_new(); XLSX.utils.book_append_sheet(wb, XLSX.utils.aoa_to_sheet(D.TEMPLATE[k]), 'MASTER'); XLSX.writeFile(wb, `template_master_${k}.xlsx`); };
  const sv = d.querySelector('[data-s]'); sv.onclick = async () => { sv.disabled = true; sv.textContent = 'MENYIMPAN…'; try { const r = await D.api('master', { kind: k, rows: p.rows, fname: U.name }); D.toast(`${D.NAMA[k]} tersimpan: ${fmt(r.count)} baris${r.dup ? ', ' + r.dup + ' dobel digabung' : ''}.`); delete S.mup[k]; await refresh(); } catch (e) { fail(e); sv.disabled = false; sv.textContent = 'SIMPAN MASTER'; } };
}

/* ---------- 5 RIWAYAT ---------- */
function tRiwayat(el) {
  const H = S.data.hist || [], L = S.data.log || [];
  const dt = e => e.kind === 'st' ? `${D.tgl(e.from)} – ${D.tgl(e.to)}` : e.date ? D.tgl(e.date) : '-';
  el.innerHTML = `<div class="panel"><h2>Riwayat unggahan</h2><p class="sub">Versi lama tersimpan 30 hari (3 versi terakhir tiap jenis selalu disimpan). PULIHKAN menjadikan versi itu data aktif.</p>
  <div class="wrap" style="max-height:420px"><table><thead><tr><th>WAKTU</th><th>JENIS</th><th>TANGGAL / PERIODE</th><th class="n">BARIS</th><th class="n">TOTAL</th><th>OLEH</th><th>STATUS</th><th></th></tr></thead><tbody>${H.map(e => { const act = S.data.cur[e.kind] && S.data.cur[e.kind].id === e.id; return `<tr><td>${E(D.jam(e.at))}</td><td>${E(D.NAMA[e.kind] || e.kind)}</td><td>${E(dt(e))}</td><td class="n">${fmt(e.count || 0)}</td><td class="n">${e.total != null ? fmt(e.total) : '-'}</td><td>${E(e.by || '')}</td><td>${act ? '<span class="pill g">AKTIF</span>' : ''}${e.warn ? ` <span class="pill y">${e.warn} CATATAN</span>` : ''}</td><td>${act ? '' : `<button class="btn s" data-r="${E(e.id)}" data-n="${E((D.NAMA[e.kind] || '') + ' ' + dt(e))}">PULIHKAN</button>`}</td></tr>`; }).join('') || '<tr><td colspan="8">Belum ada riwayat.</td></tr>'}</tbody></table></div></div>
  <div class="panel"><h2>Catatan aktivitas</h2><p class="sub">80 kejadian terakhir.</p><div class="wrap" style="max-height:300px"><table><thead><tr><th>WAKTU</th><th>PELAKU</th><th>AKSI</th><th>KETERANGAN</th></tr></thead><tbody>${L.map(l => `<tr><td>${E(D.jam(l.at))}</td><td>${E(l.who)}</td><td>${E(l.act)}</td><td>${E(l.note)}</td></tr>`).join('') || '<tr><td colspan="4">Kosong.</td></tr>'}</tbody></table></div></div>`;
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
  <b>Alur harian:</b> UPDATE DATA → unggah Stok, Incoming PO, ST 30 hari → baca catatan validasi → SIMPAN. Lalu cek menu PERLU DIISI kalau ada angka merah di tab.<br>
  <b>Master:</b> Master Item, Master Gudang (Company dan Devisi dari sini), Harga Modal. Upload master mengganti seluruh isi lama.<br>
  <b>Salah unggah?</b> RIWAYAT → PULIHKAN versi sebelumnya (tersimpan 30 hari).<br>
  <b>Halaman Lihat untuk divisi lain:</b> <a href="../../dos-lihat.php" target="_blank">dos-lihat.php</a> (PIN lihat dikelola Super Admin DSM).</div></div>`;
  el.querySelector('#pg').onclick = async () => { const o = el.querySelector('#po').value, n = el.querySelector('#pn').value, c = el.querySelector('#pc').value; if (!/^\d{6}$/.test(n)) return D.toast('PIN baru harus 6 angka.'); if (n !== c) return D.toast('PIN baru dan pengulangannya beda.'); try { await D.api('pin', { old: o, new: n }); try { sessionStorage.removeItem(KEY); } catch (x) {} D.token = ''; gate('PIN diganti. Masuk dengan PIN baru.'); } catch (e) { fail(e); } };
  el.querySelectorAll('[data-tp]').forEach(b => b.onclick = () => { const k = b.dataset.tp, wb = XLSX.utils.book_new(); XLSX.utils.book_append_sheet(wb, XLSX.utils.aoa_to_sheet(D.TEMPLATE[k]), 'TEMPLATE'); XLSX.writeFile(wb, `template_${k}.xlsx`); });
}

let t = ''; try { t = sessionStorage.getItem(KEY) || ''; } catch (e) {}
if (t) { D.token = t; load(); } else gate('');
})(window);
