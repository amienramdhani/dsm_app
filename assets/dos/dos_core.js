/* DOS Internal · mesin hitung di browser (tanpa database). Dipakai halaman SCM dan halaman Lihat.
   Data mentah disimpan server (storage/dos), semua hitungan dikerjakan di sini. */
(function (W) {
'use strict';
const D = {};
const E = s => String(s == null ? '' : s).replace(/[&<>"]/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' }[c]));
const U = s => String(s == null ? '' : s).trim().replace(/\s+/g, ' ').toUpperCase();
const NF = new Intl.NumberFormat('id-ID', { maximumFractionDigits: 0 });
const fmt = n => NF.format(Math.round(n));
const BULAN = ['Jan', 'Feb', 'Mar', 'Apr', 'Mei', 'Jun', 'Jul', 'Agu', 'Sep', 'Okt', 'Nov', 'Des'];
const BULAN_PANJANG = ['JANUARI', 'FEBRUARI', 'MARET', 'APRIL', 'MEI', 'JUNI', 'JULI', 'AGUSTUS', 'SEPTEMBER', 'OKTOBER', 'NOVEMBER', 'DESEMBER'];
D.E = E; D.fmt = fmt;
D.NAMA = { stok: 'Stok', po: 'Incoming PO', st: 'ST 30 hari', item: 'Master Item', gudang: 'Master Gudang', harga: 'Harga Modal' };
D.MISSING = 'BELUM ADA DI MASTER';

/* ---------- tanggal ---------- */
D.tgl = (iso, panjang) => { if (!iso) return '-'; const [y, m, d] = iso.split('-').map(Number); return panjang ? `${d} ${BULAN_PANJANG[m - 1]} ${y}` : `${d} ${BULAN[m - 1]} ${y}`; };
D.toISO = v => {
  if (v == null || v === '') return '';
  if (v instanceof Date) return isNaN(v) ? '' : `${v.getFullYear()}-${String(v.getMonth() + 1).padStart(2, '0')}-${String(v.getDate()).padStart(2, '0')}`;
  if (typeof v === 'number') { if (v < 20000 || v > 80000) return ''; const d = new Date(Math.round((v - 25569) * 86400000)); return `${d.getUTCFullYear()}-${String(d.getUTCMonth() + 1).padStart(2, '0')}-${String(d.getUTCDate()).padStart(2, '0')}`; }
  const s = String(v).trim(); let m;
  if ((m = s.match(/^(\d{4})-(\d{1,2})-(\d{1,2})/))) return `${m[1]}-${m[2].padStart(2, '0')}-${m[3].padStart(2, '0')}`;
  if ((m = s.match(/^(\d{1,2})[\/\-.](\d{1,2})[\/\-.](\d{4})/))) return `${m[3]}-${m[2].padStart(2, '0')}-${m[1].padStart(2, '0')}`;
  if ((m = s.match(/^(\d{1,2})\s+([A-Za-z]{3,})\s+(\d{4})/))) { const i = ['JAN', 'FEB', 'MAR', 'APR', 'MEI', 'JUN', 'JUL', 'AGU', 'SEP', 'OKT', 'NOV', 'DES', 'MAY', 'AUG', 'OCT', 'DEC'].indexOf(m[2].slice(0, 3).toUpperCase()); if (i >= 0) return `${m[3]}-${String((i % 12) + 1).padStart(2, '0')}-${m[1].padStart(2, '0')}`; }
  return '';
};
D.addDays = (iso, n) => { const d = new Date(iso + 'T00:00:00Z'); d.setUTCDate(d.getUTCDate() + n); return d.toISOString().slice(0, 10); };
D.diffDays = (a, b) => Math.round((new Date(b + 'T00:00:00Z') - new Date(a + 'T00:00:00Z')) / 86400000);

/* ---------- baca file (xlsx / csv) ---------- */
const norm = s => U(s).replace(/[^A-Z0-9]/g, '');
const ALIAS = {
  stok: { gudang: ['KODEGUDANG', 'GUDANG', 'KODEGD'], kode: ['KODEBARANG', 'KODEITEM', 'KODE', 'ITEMCODE'], qty: ['QTY', 'QUANTITY', 'JUMLAH', 'STOK'], date: ['TANGGALSTOK', 'TANGGALDATA', 'TANGGAL', 'TGL'] },
  po: { gudang: ['KODEGUDANG', 'GUDANG', 'KODEGD'], kode: ['KODEBARANG', 'KODEITEM', 'KODE', 'ITEMCODE'], qty: ['QTY', 'QUANTITY', 'JUMLAH', 'INCOMINGPO', 'PO'], date: ['TANGGALDATA', 'TANGGALPO', 'TANGGAL', 'TGL'] },
  st: { gudang: ['KODEGUDANG', 'GUDANG', 'KODEGD'], kode: ['KODEBARANG', 'KODEITEM', 'KODE', 'ITEMCODE'], qty: ['QTY', 'QUANTITY', 'JUMLAH', 'ST', 'ST30HARI'], from: ['PERIODEDARI', 'DARI', 'TANGGALDARI'], to: ['PERIODESAMPAI', 'SAMPAI', 'PERIODEHINGGA', 'TANGGALSAMPAI'] },
  item: { kode: ['KODEBARANG', 'KODEITEM', 'KODE', 'ITEMCODE'], item: ['ITEM', 'NAMABARANG', 'NAMAITEM'], brand: ['BRAND'], group: ['PRODUCTGROUP', 'GROUPPRODUK'], cat: ['PRODUCTCATEGORY', 'KATEGORIPRODUK'], type: ['TYPE', 'PRODUCTTYPE'], warna: ['WARNA', 'COLOUR', 'COLOR'], kategori: ['KATEGORI', 'KATEGORY'] },
  gudang: { kode: ['KODEGUDANG', 'GUDANG', 'KODE'], nama: ['NAMAGUDANG', 'NAMAGD', 'NAMA'], region: ['REGION', 'REG'], company: ['COMPANY', 'PT', 'PERUSAHAAN'], devisi: ['DEVISI', 'DIVISI'] },
  harga: { brand: ['BRAND'], type: ['TYPE', 'PRODUCTTYPE'], harga: ['HARGAMODAL', 'HARGA'], kategori: ['KATEGORI', 'KATEGORY'] }
};
const LABEL = {
  stok: { gudang: 'Kode Gudang', kode: 'Kode Barang', qty: 'Qty', date: 'Tanggal Stok' }, po: { gudang: 'Kode Gudang', kode: 'Kode Barang', qty: 'Qty', date: 'Tanggal Data' },
  st: { gudang: 'Kode Gudang', kode: 'Kode Barang', qty: 'Qty', from: 'Periode Dari', to: 'Periode Sampai' },
  item: { kode: 'KODE', item: 'ITEM', brand: 'BRAND', group: 'PRODUCT GROUP', cat: 'PRODUCT CATEGORY', type: 'TYPE', warna: 'WARNA', kategori: 'KATEGORI' },
  gudang: { kode: 'Kode Gudang', nama: 'Nama Gudang', region: 'Region', company: 'Company', devisi: 'Devisi' }, harga: { brand: 'Brand', type: 'Type', harga: 'Harga Modal', kategori: 'Kategori' }
};
const REQUIRED = { stok: ['gudang', 'kode', 'qty'], po: ['gudang', 'kode', 'qty'], st: ['gudang', 'kode', 'qty'], item: ['kode', 'brand', 'type'], gudang: ['kode', 'devisi'], harga: ['brand', 'type', 'harga'] };
D.TEMPLATE = {
  stok: [['Kode Gudang', 'Kode Barang', 'Qty', 'Tanggal Stok'], ['GMJKT', 'FG-0001', 10, '2026-12-08']], po: [['Kode Gudang', 'Kode Barang', 'Qty', 'Tanggal Data'], ['GMJKT', 'FG-0001', 100, '2026-12-08']],
  st: [['Kode Gudang', 'Kode Barang', 'Qty', 'Periode Dari', 'Periode Sampai'], ['GMJKT', 'FG-0001', 40, '2026-11-08', '2026-12-07']],
  item: [['KODE', 'ITEM', 'BRAND', 'PRODUCT GROUP', 'PRODUCT CATEGORY', 'TYPE', 'WARNA', 'KATEGORI'], ['FG-0001', 'ITEL A80 BLACK', 'ITEL', 'HANDPHONE', 'HANDPHONE', 'A80', 'BLACK', 'CONTINUE']],
  gudang: [['Kode Gudang', 'Nama Gudang', 'Region', 'Company', 'Devisi'], ['GMJKT', 'JAKARTA', 'JAKARTA', 'PT MSI', 'OFFLINE'], ['GBO', 'ONLINE', 'ONLINE', 'PT MSI', 'ONLINE']], harga: [['Brand', 'Type', 'Harga Modal', 'Kategori'], ['ITEL', 'A80', 1350000, 'CONTINUE']]
};
const hasCols = (aoa, kind) => aoa.slice(0, 15).some(h => REQUIRED[kind].every(k => colIdx(h || [], ALIAS[kind][k]) >= 0));
const colIdx = (hdr, names, strict) => { const h = hdr.map(norm); for (const n of names) { const i = h.indexOf(n); if (i >= 0) return i; } if (!strict) for (const n of names) { const i = h.findIndex(x => x && x.indexOf(n) === 0); if (i >= 0) return i; } return -1; };
D.SHEETNAME = { stok: 'Stock', po: 'Incoming PO', st: 'ST 30D', item: 'Master Item', gudang: 'Master Gudang', harga: 'Harga' };
/* Kenali isi satu sheet dari judul kolomnya. */
D.detect = aoa => {
  if (!aoa || !aoa.length) return '';
  for (const k of ['item', 'harga', 'gudang']) if (hasCols(aoa, k)) return k;
  if (!hasCols(aoa, 'stok')) return '';
  const h = [].concat(...aoa.slice(0, 15).map(r => (r || []).map(norm)));
  return h.some(x => /^PERIODE(DARI|SAMPAI)/.test(x)) ? 'st' : h.includes('TANGGALSTOK') ? 'stok' : h.includes('TANGGALPO') || h.includes('INCOMINGPO') ? 'po' : '';
};
/* Satu file harian: tiap sheet dibagi ke jenis datanya. Nama sheet dulu, lalu isi judul kolom. */
D.splitWorkbook = wb => {
  const get = n => { const a = XLSX.utils.sheet_to_json(wb.Sheets[n], { header: 1, raw: true, defval: '' }); a.sheet = n; return a; };
  const out = {}, sisa = new Map(wb.SheetNames.map(n => [n, get(n)]));
  if (sisa.size > 1) for (const k of ['stok', 'po', 'st', 'gudang', 'harga', 'item']) {
    const c = [...sisa.keys()].filter(n => SHEET[k].test(norm(n)) && hasCols(sisa.get(n), k));
    if (c.length > 1) throw new Error(`Ada ${c.length} sheet untuk ${D.NAMA[k]} (${c.join(', ')}). Sisakan satu saja.`);
    if (c.length) { out[k] = sisa.get(c[0]); sisa.delete(c[0]); }
  }
  const asing = []; sisa.forEach((a, n) => { const k = D.detect(a); if (k && !out[k]) out[k] = a; else if (hasCols(a, 'stok')) asing.push(n); });
  Object.defineProperty(out, 'asing', { value: asing }); // sheet berisi gudang/kode/qty tetapi jenisnya tidak jelas
  return out;
};
D.readWorkbook = file => new Promise((ok, no) => {
  if (!W.XLSX) return no(new Error('Pustaka Excel belum termuat. Muat ulang halaman.'));
  const fr = new FileReader(); fr.onerror = () => no(new Error('File tidak bisa dibaca.'));
  fr.onload = () => { try { ok(XLSX.read(fr.result, { type: 'array', cellDates: true })); } catch (e) { no(new Error('Format file tidak dikenali (pakai .xlsx atau .csv).')); } };
  fr.readAsArrayBuffer(file);
});
/* Workbook banyak sheet: pilih sheet sesuai jenis data, jangan asal sheet pertama. */
const SHEET = { stok: /^STOC?K/, po: /^(INCOMING|PO($|\d|INCOMING))/, st: /^(ST($|\d|HARI)|SELLTHRU)/, item: /ITEM|BARANG|PRODUK|PRODUCT/, gudang: /GUDANG|WAREHOUSE/, harga: /HARGA|PRICE/ };
D.pickSheet = (wb, kind) => {
  const get = n => { const a = XLSX.utils.sheet_to_json(wb.Sheets[n], { header: 1, raw: true, defval: '' }); a.sheet = n; return a; }, ns = wb.SheetNames;
  if (kind && ns.length === 1 && !SHEET[kind].test(norm(ns[0]))) { const lain = ['stok', 'po', 'st', 'gudang', 'harga', 'item'].find(k => SHEET[k].test(norm(ns[0]))); if (lain) throw new Error(`Sheet "${ns[0]}" adalah data ${D.NAMA[lain]}, bukan ${D.NAMA[kind]}. Unggah lewat tombol ${D.NAMA[lain].toUpperCase()}.`); }
  if (!kind || ns.length === 1) return get(ns[0]);
  const byName = ns.filter(n => SHEET[kind].test(norm(n)));
  if (byName.length === 1) return get(byName[0]);
  const isi = (byName.length ? byName : ns).map(get).filter(a => a.length && hasCols(a, kind));
  if (isi.length === 1) return isi[0];
  throw new Error(`File ini punya ${ns.length} sheet dan sheet ${D.NAMA[kind]} tidak bisa ditentukan. Beri nama sheet "${D.NAMA[kind]}" lalu unggah lagi.`);
};
D.readFile = (file, kind) => new Promise((ok, no) => {
  if (!W.XLSX) return no(new Error('Pustaka Excel belum termuat. Muat ulang halaman.'));
  const fr = new FileReader();
  fr.onerror = () => no(new Error('File tidak bisa dibaca.'));
  fr.onload = () => { let wb; try { wb = XLSX.read(fr.result, { type: 'array', cellDates: true }); } catch (e) { return no(new Error('Format file tidak dikenali (pakai .xlsx atau .csv).')); } try { ok(D.pickSheet(wb, kind)); } catch (e) { no(e); } };
  fr.readAsArrayBuffer(file);
});
const num = v => { if (typeof v === 'number') return v; const s = String(v == null ? '' : v).trim().replace(/\s/g, ''); if (!s) return NaN; const t = /,\d{1,2}$/.test(s) ? s.replace(/\./g, '').replace(',', '.') : s.replace(/,/g, ''); return /^-?\d+(\.\d+)?$/.test(t) ? Number(t) : NaN; };
/* Kategori type: CONTINUE / NEW / EOL. Isian umum dari ERP (FINISHED GOOD dst) dianggap belum diisi. */
D.katOf = s => { const k = U(s); return ['', '-', '0', 'FINISHED GOOD', 'MATERIAL', 'AKTIVA'].includes(k) ? '' : k; };
/* kind: stok|po|st|item|gudang|harga. Hasil: {rows, date|from|to, notes:[{lv,t}], block:bool} */
D.parse = (kind, aoa, fallback) => {
  fallback = fallback || {}; const notes = [], al = ALIAS[kind], req = REQUIRED[kind];
  let hi = -1, map = null;
  for (let i = 0; i < Math.min(aoa.length, 15); i++) {
    const m = {}; Object.keys(al).forEach(k => { m[k] = colIdx(aoa[i] || [], al[k], k === 'qty' ? false : false); });
    if (req.every(k => m[k] >= 0)) { hi = i; map = m; break; }
  }
  if (hi < 0) {
    const miss = req.map(k => LABEL[kind][k]).join(', ');
    return { rows: [], notes: [{ lv: 'er', t: `Kolom wajib tidak ditemukan. Harus ada: ${miss}. Unduh template di AKUN & BANTUAN.` }], block: true };
  }
  const hdr = (aoa[hi] || []).map(norm), salah = kind === 'po' && hdr.includes('TANGGALSTOK') ? 'STOK' : (kind === 'po' || kind === 'stok') && hdr.some(h => /^PERIODE(DARI|SAMPAI)/.test(h)) ? 'ST 30 HARI' : kind === 'stok' && hdr.includes('TANGGALPO') ? 'INCOMING PO' : '';
  if (salah) return { rows: [], notes: [{ lv: 'er', t: `Ini file ${salah}, bukan ${D.NAMA[kind].toUpperCase()}. Unggah di kotak ${salah}.` }], block: true };
  notes.push({ lv: 'ok', t: `Kolom lengkap · ${aoa.sheet ? 'sheet ' + aoa.sheet + ' · ' : ''}header di baris ${hi + 1}` });
  const body = aoa.slice(hi + 1).filter(r => r.some(c => String(c).trim() !== ''));
  const out = { rows: [], notes, block: false };
  if (['item', 'gudang', 'harga'].includes(kind)) {
    const cols = Object.keys(al); let bad = 0;
    out.rows = body.map(r => cols.map(k => { const v = map[k] >= 0 ? r[map[k]] : ''; return v == null ? '' : (k === 'harga' ? (num(v) || 0) : String(v).trim()); })).filter(r => { const ok = r[0] !== '' && r[1] !== ''; if (!ok) bad++; return ok; });
    if (kind === 'harga') {
      const m = new Map(); let nol = 0; out.rows.forEach(r => { const h = r[2] > 0 ? r[2] : 0, k = D.katOf(r[3]), key = U(r[0]) + '|' + U(r[1]), o = m.get(key); if (!h) nol++; if (o) { if (h) o[2] = h; if (k) o[3] = k; } else m.set(key, [r[0], r[1], h, k]); });
      out.rows = [...m.values()].filter(r => r[2] > 0 || r[3]); if (nol) notes.push({ lv: 'wn', t: `${fmt(nol)} baris tanpa harga (kosong, 0, atau #N/A) dilewati` });
    }
    if (kind === 'item') out.rows = out.rows.map(r => r.slice());
    if (bad) notes.push({ lv: 'wn', t: `${fmt(bad)} baris dilewati karena kolom kunci kosong` });
    if (!out.rows.length) { notes.push({ lv: 'er', t: 'Tidak ada baris yang terbaca.' }); out.block = true; }
    notes.push({ lv: 'ok', t: `${fmt(out.rows.length)} baris terbaca` });
    return out;
  }
  let skip = 0, tot = 0;
  body.forEach(r => { const g = U(r[map.gudang]), k = U(r[map.kode]), q = num(r[map.qty]); if (!g || !k || isNaN(q)) { skip++; return; } out.rows.push([g, k, q]); tot += q; });
  if (!out.rows.length) { notes.push({ lv: 'er', t: 'Tidak ada baris yang valid (gudang, kode barang, dan qty wajib terisi).' }); out.block = true; return out; }
  out.total = tot;
  if (skip) notes.push({ lv: 'wn', t: `${fmt(skip)} baris dilewati karena gudang/kode kosong atau qty bukan angka` });
  notes.push({ lv: 'ok', t: `${fmt(out.rows.length)} baris · total ${fmt(tot)} unit` });
  const distinct = col => { if (map[col] == null || map[col] < 0) return []; const s = new Set(); body.forEach(r => { const v = D.toISO(r[map[col]]); if (v) s.add(v); }); return [...s]; };
  const pick = (col, label, fb) => {
    const d = distinct(col);
    if (d.length > 1) { notes.push({ lv: 'er', t: `Kolom ${label} tidak seragam (${d.length} tanggal berbeda: ${d.slice(0, 3).map(x => D.tgl(x)).join(', ')}…). Satu file harus satu tanggal.` }); out.block = true; return ''; }
    if (d.length === 1) { notes.push({ lv: 'ok', t: `${label}: ${D.tgl(d[0])}` }); return d[0]; }
    if (fb) { notes.push({ lv: 'wn', t: `Kolom ${label} kosong, memakai isian di halaman: ${D.tgl(fb)}` }); return fb; }
    notes.push({ lv: 'er', t: `Kolom ${label} kosong dan isian tanggal di halaman belum diisi.` }); out.block = true; return '';
  };
  if (kind === 'st') {
    out.from = pick('from', 'Periode Dari', fallback.from); out.to = pick('to', 'Periode Sampai', fallback.to);
    if (out.from && out.to) {
      const n = D.diffDays(out.from, out.to) + 1;
      if (n < 0 + 1) { notes.push({ lv: 'er', t: 'Periode ST terbalik (dari lebih besar dari sampai).' }); out.block = true; }
      else if (n < 28 || n > 31) notes.push({ lv: 'wn', t: `Periode ST ${n} hari, bukan sebulan. DOS tetap dibagi 30 hari, jadi hasilnya bisa meleset.` });
      else notes.push({ lv: 'ok', t: `Periode ST ${D.tgl(out.from)} – ${D.tgl(out.to)} · DOS dibagi 30 hari` });
    }
  } else out.date = pick('date', LABEL[kind].date, fallback.date);
  return out;
};

/* ---------- validasi silang (stok/PO/ST vs master & data kemarin) ---------- */
D.checkAgainst = (kind, parsed, data) => {
  const notes = [], M = data.masters || {};
  const gs = new Set((M.gudang && M.gudang.rows || []).map(r => U(r[0]))), ks = new Set((M.item && M.item.rows || []).map(r => U(r[0])));
  if (gs.size) { const un = new Set(parsed.rows.filter(r => !gs.has(r[0])).map(r => r[0])); if (un.size) notes.push({ lv: 'wn', t: `${un.size} kode gudang belum ada di Master Gudang (${[...un].slice(0, 4).join(', ')}${un.size > 4 ? '…' : ''}). Unit tetap dihitung di ALL; isi di menu PERLU DIISI.` }); }
  else notes.push({ lv: 'wn', t: 'Master Gudang belum diunggah. ALL/OFFLINE/ONLINE belum bisa dipisah.' });
  if (ks.size) {
    const un = new Map(); parsed.rows.forEach(r => { if (!ks.has(r[1])) un.set(r[1], (un.get(r[1]) || 0) + r[2]); });
    if (un.size) { const q = [...un.values()].reduce((a, b) => a + b, 0); notes.push({ lv: 'wn', t: `${un.size} kode barang (${fmt(q)} unit) belum ada di Master Item dan belum dihitung.` }); }
    else notes.push({ lv: 'ok', t: 'Semua kode barang ada di Master Item' });
  } else notes.push({ lv: 'wn', t: 'Master Item belum diunggah, jadi DOS belum bisa dihitung.' });
  const prev = (data.cur || {})[kind];
  if (prev && prev.total) {
    const d = parsed.total - prev.total, p = d / prev.total * 100;
    notes.push({ lv: Math.abs(p) > 30 ? 'wn' : 'ok', t: `Dibanding data aktif (${fmt(prev.total)} unit): ${d >= 0 ? '+' : ''}${fmt(d)} unit (${p >= 0 ? '+' : ''}${p.toFixed(1).replace('.', ',')}%)${Math.abs(p) > 30 ? ' · selisih besar, cek lagi sebelum menyimpan' : ''}` });
  }
  if (kind === 'st' && parsed.to) {
    const sd = data.cur && data.cur.stok && data.cur.stok.date;
    if (sd && Math.abs(D.diffDays(parsed.to, sd)) > 3) notes.push({ lv: 'wn', t: `Periode ST berakhir ${D.tgl(parsed.to)}, jauh dari tanggal stok ${D.tgl(sd)}.` });
  }
  return notes;
};

/* ---------- hitung ---------- */
D.dosv = (s, p, t) => t > 0 ? (s + p) / (t / 30) : 0;
D.isRed = (s, p, t) => (s + p) > 0 && (t === 0 || D.dosv(s, p, t) > 60);
const dtxt = (s, p, t) => t > 0 ? fmt(D.dosv(s, p, t)) : '-';
/* Gudang transit tidak dihitung (Bro Ary, 26 Des 2026): nama gudang memuat TRANSIT/TRANSIS, atau kode #HPM bila belum ada di master. */
D.isTransit = (kode, nama) => /\bTRANSI[TS]\b/.test(U(nama)) || /^#HPM/.test(U(kode));
/* data: {cur:{stok,po,st}, masters, settings}. Hasil: records per brand|type|kat|warna|gudang. */
D.build = data => {
  const M = data.masters || {}, items = new Map(), guds = new Map(), harga = new Map();
  ((M.item || {}).rows || []).forEach(r => items.set(U(r[0]), { item: r[1], brand: U(r[2]), group: U(r[3]), cat: U(r[4]), type: U(r[5]), warna: U(r[6]), kat: U(r[7]) }));
  ((M.gudang || {}).rows || []).forEach(r => guds.set(U(r[0]), { nama: r[1], region: r[2], company: U(r[3]), dev: U(r[4]) }));
  ((M.harga || {}).rows || []).forEach(r => harga.set(U(r[0]) + '|' + U(r[1]), { h: +r[2] || 0, k: D.katOf(r[3]) }));
  const recs = new Map(), miss = { kode: new Map(), gudang: new Map(), harga: new Map(), kat: new Map() }, unk = { s: 0, p: 0, t: 0 };
  const transit = { s: 0, p: 0, t: 0, gud: new Set() }, show = (data.settings && data.settings.allowed) || [];
  const note = (m, key, src) => { const e = m.get(key) || {}; e[src] = 1; m.set(key, e); };
  ['stok', 'po', 'st'].forEach(kind => {
    const f = kind === 'stok' ? 's' : kind === 'po' ? 'p' : 't', c = (data.cur || {})[kind];
    if (!c) return;
    c.rows.forEach(([g, k, q]) => {
      g = U(g); k = U(k); const it = items.get(k), gd = guds.get(g);
      if (D.isTransit(g, gd && gd.nama)) { if (!show.length || (it && show.includes(it.group))) { transit[f] += q; transit.gud.add(g); } return; }
      if (!gd) note(miss.gudang, g, kind);
      if (!it) { note(miss.kode, k, kind); unk[f] += q; return; } // belum dikenali: tidak dihitung, dicatat di PERLU DIISI
      const brand = it.brand || D.MISSING, type = it.type || k, hk = harga.get(brand + '|' + type), kat = (hk && hk.k) || D.katOf(it.kat), warna = it.warna;
      const key = brand + '\t' + type + '\t' + kat + '\t' + warna + '\t' + g;
      let r = recs.get(key);
      if (!r) { r = { brand, type, kat, warna, gud: g, grp: it ? it.group : '', cat: it ? it.cat : '', dev: gd ? gd.dev : '', company: gd ? gd.company : '', s: 0, p: 0, t: 0, miss: !it }; recs.set(key, r); }
      r[f] += q;
    });
  });
  const list = [...recs.values()], allowed = (data.settings && data.settings.allowed) || [];
  list.forEach(r => { const hk = harga.get(r.brand + '|' + r.type); r.h = (hk && hk.h) || 0; if (allowed.length && !allowed.includes(r.grp)) return; if (!r.h && (r.s || r.p)) note(miss.harga, r.brand + '|' + r.type, 'item'); if (!r.kat) note(miss.kat, r.brand + '|' + r.type, 'item'); });
  return { recs: list, transit, unk, kats: [...new Set(list.filter(r => !allowed.length || allowed.includes(r.grp)).map(r => r.kat).filter(Boolean))].sort(), miss, harga, allowed, groups: [...new Set(list.map(r => r.grp).filter(Boolean))].sort(), brands: [...new Set(list.filter(r => !allowed.length || allowed.includes(r.grp)).map(r => r.brand))].sort((a, b) => a === D.MISSING ? 1 : b === D.MISSING ? -1 : a.localeCompare(b)), companies: [...new Set(list.map(r => r.company).filter(Boolean))].sort() };
};
/* filter: {brand, q, company, groups:[]} */
D.pick = (B, f) => B.recs.filter(r => (r.miss || !B.allowed.length || B.allowed.includes(r.grp)) && (r.miss || !f.groups || !f.groups.length || f.groups.includes(r.grp)) && (!f.brand || r.brand === f.brand) && (!f.q || r.type.toLowerCase().indexOf(f.q.toLowerCase()) >= 0) && (!f.company || r.company === f.company) && (!f.kat || r.kat === f.kat));
const z = () => ({ so: 0, po: 0, to: 0, sn: 0, pn: 0, tn: 0, su: 0, pu: 0, tu: 0 });
D.perType = rs => {
  const m = new Map();
  rs.forEach(r => {
    const key = r.brand + '\t' + r.type + '\t' + r.kat; let x = m.get(key);
    if (!x) { x = Object.assign({ brand: r.brand, type: r.type, kat: r.kat, h: r.h }, z()); m.set(key, x); }
    const sfx = r.dev === 'OFFLINE' ? 'o' : r.dev === 'ONLINE' ? 'n' : 'u';
    x['s' + sfx] += r.s; x['p' + sfx] += r.p; x['t' + sfx] += r.t;
  });
  const a = [...m.values()]; a.forEach(x => { x.sa = x.so + x.sn + x.su; x.pa = x.po + x.pn + x.pu; x.ta = x.to + x.tn + x.tu; });
  return a.sort((p, q) => p.brand === q.brand ? (p.kat === q.kat ? p.type.localeCompare(q.type, 'id', { numeric: true }) : (p.kat || 'ZZ').localeCompare(q.kat || 'ZZ')) : p.brand.localeCompare(q.brand));
};
D.kpi = rs => {
  const t = D.perType(rs), T = { s: 0, p: 0, t: 0, nilai: 0, lebih: 0, lebihNilai: 0 };
  t.forEach(x => { T.s += x.sa; T.p += x.pa; T.t += x.ta; T.nilai += (x.sa + x.pa) * x.h; if (D.isRed(x.sa, x.pa, x.ta)) { T.lebih += x.sa + x.pa; T.lebihNilai += (x.sa + x.pa) * x.h; } });
  return T;
};

/* ---------- model tabel ---------- */
const C = (t, c, o) => Object.assign({ t: String(t), c: c || '' }, o || {});
const N = (v, c, o) => Object.assign({ t: v === 0 ? '-' : fmt(v), v, c: 'n ' + (c || '') }, o || {});
const N0 = (v, c, o) => Object.assign({ t: fmt(v), v, c: 'n ' + (c || '') }, o || {});
D.modelType = (rs, mode) => {  // mode: 'all' (3 kelompok) | 'ALL' | 'OFFLINE' | 'ONLINE'
  const t = D.perType(rs), T = {}; const keys = ['sa', 'pa', 'ta', 'so', 'po', 'to', 'sn', 'pn', 'tn'];
  keys.forEach(k => T[k] = 0); let n0 = 0, n1 = 0, n2 = 0;
  const head = [], body = [];
  if (mode === 'all') {
    head.push([C('BRAND', 'sk', { rs: 2 }), C('TYPE', 'sk sk2', { rs: 2 }), C('KATEGORI', 'kt', { rs: 2 }), C('ALL', 'gA c', { cs: 4 }), C('OFFLINE', 'gO c gb', { cs: 4 }), C('ONLINE', 'gN c gb', { cs: 4 }), C('NILAI', 'c gb', { cs: 5 })]);
    const L = ['STOK', 'INCOMING PO', 'ST 30 HARI', 'DOS'];
    head.push([...L.map(x => C(x, 'n gA')), ...L.map((x, i) => C(x, 'n gO' + (i ? '' : ' gb'))), ...L.map((x, i) => C(x, 'n gN' + (i ? '' : ' gb'))), C('HARGA MODAL', 'n gb'), C('STOK + INCOMING PO', 'n'), C('NILAI STOK ALL', 'n'), C('NILAI STOK OFFLINE', 'n'), C('NILAI STOK ONLINE', 'n')]);
    t.forEach(x => {
      keys.forEach(k => T[k] += x[k]); n0 += (x.so + x.po) * x.h; n1 += (x.sn + x.pn) * x.h; n2 += (x.sa + x.pa) * x.h;
      body.push({ cls: D.isRed(x.sa, x.pa, x.ta) ? 'red' : '', cells: [C(x.brand, 'sk'), C(x.type, 'sk sk2'), C(x.kat, 'kt'),
        N0(x.sa), N(x.pa), N(x.ta), C(dtxt(x.sa, x.pa, x.ta), 'n'),
        N0(x.so, 'gb'), N(x.po), N(x.to), C(dtxt(x.so, x.po, x.to), 'n'),
        N(x.sn, 'gb'), N(x.pn), N(x.tn), C(dtxt(x.sn, x.pn, x.tn), 'n'),
        x.h ? N0(x.h, 'gb') : C('-', 'n gb'), N0(x.sa + x.pa), x.h ? N0((x.sa + x.pa) * x.h) : C('-', 'n'), x.h ? N0((x.so + x.po) * x.h) : C('-', 'n'), x.h && (x.sn + x.pn) ? N0((x.sn + x.pn) * x.h) : C('-', 'n')] });
    });
    const foot = [C('TOTAL', 'sk'), C('', 'sk sk2'), C('', 'kt'), N0(T.sa), N0(T.pa), N0(T.ta), C(dtxt(T.sa, T.pa, T.ta), 'n'), N0(T.so, 'gb'), N0(T.po), N0(T.to), C(dtxt(T.so, T.po, T.to), 'n'), N0(T.sn, 'gb'), N0(T.pn), N0(T.tn), C(dtxt(T.sn, T.pn, T.tn), 'n'), C('', 'n gb'), N0(T.sa + T.pa), N0(n2), N0(n0), N0(n1)];
    return { head, body, foot, sticky: 2, grp: true };
  }
  const f = mode === 'OFFLINE' ? ['so', 'po', 'to'] : mode === 'ONLINE' ? ['sn', 'pn', 'tn'] : ['sa', 'pa', 'ta'];
  head.push([C('TYPE', 'sk'), C('KATEGORI', 'kt'), C('STOK', 'n'), C('INCOMING PO', 'n'), C('ST 30 HARI', 'n'), C('DOS', 'n')]);
  t.forEach(x => { f.forEach((k, i) => T[i] = (T[i] || 0) + x[k]); const s = x[f[0]], p = x[f[1]], tt = x[f[2]]; body.push({ cls: D.isRed(x.sa, x.pa, x.ta) ? 'red' : '', cells: [C(x.type, 'sk'), C(x.kat, 'kt'), N0(s), N(p), N(tt), C(dtxt(s, p, tt), 'n')] }); });
  return { head, body, foot: [C('TOTAL', 'sk'), C('', 'kt'), N0(T[0] || 0), N0(T[1] || 0), N0(T[2] || 0), C(dtxt(T[0] || 0, T[1] || 0, T[2] || 0), 'n')], sticky: 1 };
};
const gudSort = (B, rs) => { const m = new Map(); rs.forEach(r => { if (!r.s) return; const k = r.gud; const e = m.get(k) || { gud: k, dev: r.dev, q: 0 }; e.q += r.s; m.set(k, e); }); return [...m.values()].sort((a, b) => (a.dev === b.dev ? 0 : a.dev === 'OFFLINE' ? -1 : b.dev === 'OFFLINE' ? 1 : a.dev < b.dev ? -1 : 1) || b.q - a.q); };
D.modelWarna = (B, rs, kol) => {
  const st = rs.filter(r => r.s);
  const gl = gudSort(B, st), head = [], body = [];
  if (kol === 'g') {
    const off = gl.filter(g => g.dev === 'OFFLINE'), on = gl.filter(g => g.dev !== 'OFFLINE');
    head.push([C('BRAND', 'sk', { rs: 2 }), C('TYPE', 'sk sk2', { rs: 2 }), C('KATEGORI', 'kt', { rs: 2 }), C('WARNA', '', { rs: 2 }), off.length ? C('STOK OFFLINE', 'gO c', { cs: off.length }) : null, on.length ? C('STOK ONLINE / LAINNYA', 'gN c gb', { cs: on.length }) : null, C('TOTAL', 'n gb', { rs: 2 })].filter(Boolean));
    head.push([...off.map(g => C(g.gud, 'n gO')), ...on.map((g, i) => C(g.gud, 'n gN' + (i ? '' : ' gb')))]);
    const m = new Map(); st.forEach(r => { const k = r.brand + '\t' + r.type + '\t' + r.kat + '\t' + r.warna; let x = m.get(k); if (!x) { x = { brand: r.brand, type: r.type, kat: r.kat, warna: r.warna, g: {} }; m.set(k, x); } x.g[r.gud] = (x.g[r.gud] || 0) + r.s; });
    const rows = [...m.values()].sort((a, b) => a.brand.localeCompare(b.brand) || (a.kat || 'ZZ').localeCompare(b.kat || 'ZZ') || a.type.localeCompare(b.type, 'id', { numeric: true }) || a.warna.localeCompare(b.warna));
    const gt = {}, kt = {}; let lastK = null, kk = null;
    const flush = () => { if (kk === null) return; const tot = gl.reduce((a, g) => a + (kt[g.gud] || 0), 0); body.push({ cls: 'sub', cells: [C((lastK || 'TANPA KATEGORI') + ' TOTAL', 'sk', { cs: 4 }), ...gl.map((g, i) => N(kt[g.gud] || 0, i === off.length && on.length ? 'gb' : '')), N0(tot, 'gb')] }); };
    const cellsFor = (x, acc) => gl.map((g, i) => { const v = x[g.gud] || 0; return N(v, i === off.length && on.length ? 'gb' : ''); });
    rows.forEach(x => {
      if (x.kat !== lastK || kk === null) { flush(); lastK = x.kat; kk = 1; Object.keys(kt).forEach(k => delete kt[k]); }
      let tot = 0; gl.forEach(g => { const v = x.g[g.gud] || 0; tot += v; kt[g.gud] = (kt[g.gud] || 0) + v; gt[g.gud] = (gt[g.gud] || 0) + v; });
      body.push({ cls: '', cells: [C(x.brand, 'sk'), C(x.type, 'sk sk2'), C(x.kat, 'kt'), C(x.warna, ''), ...gl.map((g, i) => N(x.g[g.gud] || 0, i === off.length && on.length ? 'gb' : '')), N0(tot, 'gb')] });
    });
    flush();
    const all = gl.reduce((a, g) => a + (gt[g.gud] || 0), 0);
    return { head, body, foot: [C('TOTAL', 'sk', { cs: 4 }), ...gl.map((g, i) => N0(gt[g.gud] || 0, i === off.length && on.length ? 'gb' : '')), N0(all, 'gb')], sticky: 2, grp: true };
  }
  // KOLOM = TYPE: baris gudang x warna, kolom type
  const types = [...new Set(st.map(r => r.type))].sort((a, b) => a.localeCompare(b, 'id', { numeric: true }));
  head.push([C('GUDANG', 'sk', { rs: 2 }), C('WARNA', 'sk sk2', { rs: 2 }), C('TYPE', 'gO c', { cs: Math.max(1, types.length) }), C('TOTAL', 'n gb', { rs: 2 })]);
  head.push(types.map(t => C(t, 'n gO')));
  const gt = types.map(() => 0);
  gl.forEach(g => {
    const rg = st.filter(r => r.gud === g.gud), ws = [...new Set(rg.map(r => r.warna))].sort(), sub = types.map(() => 0);
    ws.forEach(w => { let tot = 0; const cells = types.map((t, i) => { const v = rg.filter(r => r.warna === w && r.type === t).reduce((a, r) => a + r.s, 0); tot += v; sub[i] += v; gt[i] += v; return N(v); }); body.push({ cls: '', cells: [C(g.gud, 'sk'), C(w, 'sk sk2'), ...cells, N0(tot, 'gb')] }); });
    body.push({ cls: 'sub', cells: [C(g.gud + ' TOTAL', 'sk'), C('', 'sk sk2'), ...sub.map(v => N(v)), N0(sub.reduce((a, b) => a + b, 0), 'gb')] });
  });
  return { head, body, foot: [C('TOTAL', 'sk'), C('', 'sk sk2'), ...gt.map(v => N0(v)), N0(gt.reduce((a, b) => a + b, 0), 'gb')], sticky: 2, grp: true };
};
D.modelRingkas = (B, rs) => {
  const t = D.perType(rs.filter(r => r.brand)), m = new Map();
  t.forEach(x => { if (!D.isRed(x.sa, x.pa, x.ta)) return; const e = m.get(x.brand) || { n: 0, u: 0, v: 0 }; e.n++; e.u += x.sa + x.pa; e.v += (x.sa + x.pa) * x.h; m.set(x.brand, e); });
  const body = [], T = { n: 0, u: 0, v: 0 };
  [...m.entries()].sort((a, b) => b[1].v - a[1].v).forEach(([b, e]) => { T.n += e.n; T.u += e.u; T.v += e.v; body.push({ cls: '', cells: [C(b, 'sk'), N0(e.n), N0(e.u), N0(e.v)] }); });
  return { head: [[C('BRAND', 'sk'), C('JUMLAH TYPE LEBIH DARI 60 HARI', 'n'), C('UNIT LEBIH DARI 60 HARI', 'n'), C('NILAI LEBIH DARI 60 HARI', 'n')]], body, foot: [C('TOTAL', 'sk'), N0(T.n), N0(T.u), N0(T.v)], sticky: 1 };
};

/* ---------- render: HTML ---------- */
const cellHtml = (c, tag) => `<${tag}${c.cs ? ` colspan="${c.cs}"` : ''}${c.rs ? ` rowspan="${c.rs}"` : ''} class="${E(c.c)}">${E(c.t)}</${tag}>`;
D.html = m => '<thead>' + m.head.map(r => '<tr>' + r.map(c => cellHtml(c, 'th')).join('') + '</tr>').join('') + '</thead><tbody>' + m.body.map(r => `<tr class="${r.cls}">` + r.cells.map(c => cellHtml(c, 'td')).join('') + '</tr>').join('') + '</tbody><tfoot><tr>' + m.foot.map(c => cellHtml(c, 'td')).join('') + '</tr></tfoot>';

/* ---------- render: Excel ---------- */
D.aoa = m => {
  const rows = [], merges = [], occ = [];
  m.head.forEach((r, ri) => { rows[ri] = rows[ri] || []; occ[ri] = occ[ri] || []; let ci = 0; r.forEach(c => { while (occ[ri][ci]) ci++; rows[ri][ci] = c.t; const cs = c.cs || 1, rs = c.rs || 1; if (cs > 1 || rs > 1) merges.push({ s: { r: ri, c: ci }, e: { r: ri + rs - 1, c: ci + cs - 1 } }); for (let a = 0; a < rs; a++) for (let b = 0; b < cs; b++) { occ[ri + a] = occ[ri + a] || []; occ[ri + a][ci + b] = 1; } ci += cs; }); });
  const flat = cells => { const o = []; cells.forEach(c => { o.push(c.v != null ? c.v : (c.c.indexOf('n') === 0 && /^\d+$/.test(c.t) ? +c.t : c.t)); for (let i = 1; i < (c.cs || 1); i++) o.push(''); }); return o; };
  m.body.forEach(r => rows.push(flat(r.cells))); rows.push(flat(m.foot));
  return { rows, merges };
};
D.saveXlsx = (sheets, name) => { const wb = XLSX.utils.book_new(); sheets.forEach(s => { const a = D.aoa(s.model), ws = XLSX.utils.aoa_to_sheet(a.rows); ws['!merges'] = a.merges; ws['!cols'] = a.rows[a.rows.length - 1].map((_, i) => ({ wch: Math.min(34, Math.max(8, ...a.rows.map(r => String(r[i] == null ? '' : r[i]).length + 2))) })); XLSX.utils.book_append_sheet(wb, ws, s.name.replace(/[\\\/?*\[\]:]/g, ' ').slice(0, 31) || 'DOS'); }); XLSX.writeFile(wb, name); };

/* ---------- render: foto (canvas, digambar manual) ---------- */
const FILL = { gA: '#DCEBFA', gO: '#DDF1EB', gN: '#ECE4FB' };
D.png = (m, o) => new Promise(ok => {
  const SC = 2, F = '12px Inter, Arial, sans-serif', FB = '700 12px Inter, Arial, sans-serif', RH = 24, PAD = 8;
  const cv = document.createElement('canvas'), cx = cv.getContext('2d'); cx.font = F;
  // grid penempatan
  const nc = Math.max(...m.body.concat([{ cells: m.foot }]).map(r => r.cells.reduce((a, c) => a + (c.cs || 1), 0)), m.head[0].reduce((a, c) => a + (c.cs || 1), 0));
  const w = new Array(nc).fill(40), place = [], occ = [];
  const meas = (c, bold) => { cx.font = bold ? FB : F; return cx.measureText(c.t).width + PAD * 2 + 4; };
  m.head.forEach((r, ri) => { occ[ri] = occ[ri] || []; place[ri] = []; let ci = 0; r.forEach(c => { while (occ[ri][ci]) ci++; const cs = c.cs || 1, rs = c.rs || 1; place[ri].push({ c, ci, cs, rs }); if (cs === 1) w[ci] = Math.max(w[ci], meas(c, true)); for (let a = 0; a < rs; a++) for (let b = 0; b < cs; b++) { occ[ri + a] = occ[ri + a] || []; occ[ri + a][ci + b] = 1; } ci += cs; }); });
  const bp = r => { let ci = 0; return r.cells.map(c => { const o2 = { c, ci, cs: c.cs || 1 }; if (o2.cs === 1) w[ci] = Math.max(w[ci], meas(c, r.cls === 'sub')); ci += o2.cs; return o2; }); };
  const bplace = m.body.map(bp), fplace = bp({ cells: m.foot, cls: 'sub' });
  [...bplace, fplace].forEach(r => r.forEach(p => { if (p.cs > 1) { const need = meas(p.c, true), have = w.slice(p.ci, p.ci + p.cs).reduce((a, b) => a + b, 0); if (need > have) w[p.ci] += need - have; } }));
  const x0 = []; let acc = 0; w.forEach(v => { x0.push(acc); acc += v; }); const TW = acc;
  const titleH = 22 + (o.lines || []).length * 16 + 10, nR = m.head.length + m.body.length + 1;
  const W0 = Math.max(TW + 24, 520), H0 = titleH + nR * RH + 34;
  cv.width = W0 * SC; cv.height = H0 * SC; cx.scale(SC, SC); cx.fillStyle = '#fff'; cx.fillRect(0, 0, W0, H0);
  cx.textBaseline = 'middle'; cx.font = '800 15px Inter, Arial, sans-serif'; cx.fillStyle = '#0B5CAD'; cx.fillText(o.title || '', 12, 20);
  cx.font = '11px Inter, Arial, sans-serif'; cx.fillStyle = '#5b6b7c'; (o.lines || []).forEach((l, i) => cx.fillText(l, 12, 40 + i * 16));
  const ox = 12, oy = titleH, line = '#c9d2dc';
  const box = (x, y, ww, hh, bg, thick) => { if (bg) { cx.fillStyle = bg; cx.fillRect(ox + x, oy + y, ww, hh); } cx.strokeStyle = line; cx.lineWidth = 1; cx.strokeRect(ox + x + .5, oy + y + .5, ww, hh); if (thick) { cx.strokeStyle = '#15303F'; cx.lineWidth = 1.5; cx.beginPath(); cx.moveTo(ox + x, oy + y); cx.lineTo(ox + x, oy + y + hh); cx.stroke(); } };
  const txt = (c, x, y, ww, bold, col, center) => { cx.font = bold ? FB : F; cx.fillStyle = col; const right = c.c.indexOf('n ') === 0 || c.c === 'n'; cx.textAlign = center ? 'center' : right ? 'right' : 'left'; const tx = center ? ox + x + ww / 2 : right ? ox + x + ww - PAD : ox + x + PAD; cx.fillText(c.t, tx, oy + y + RH / 2 + 1); cx.textAlign = 'left'; };
  const fillOf = c => { const k = c.c.split(' ').find(z => FILL[z]); return k ? FILL[k] : '#E6EBF1'; };
  place.forEach((r, ri) => r.forEach(p => { const x = x0[p.ci], ww = w.slice(p.ci, p.ci + p.cs).reduce((a, b) => a + b, 0); box(x, ri * RH, ww, RH * p.rs, fillOf(p.c), /\bgb\b/.test(p.c.c)); txt(p.c, x, ri * RH + (p.rs > 1 ? (p.rs - 1) * RH / 2 : 0), ww, true, '#1f2d3d', /\bc\b/.test(p.c.c)); }));
  bplace.forEach((r, i) => { const y = (m.head.length + i) * RH, row = m.body[i]; r.forEach(p => { const x = x0[p.ci], ww = w.slice(p.ci, p.ci + p.cs).reduce((a, b) => a + b, 0); box(x, y, ww, RH, row.cls === 'sub' ? '#FFF3D6' : '#fff', /\bgb\b/.test(p.c.c)); txt(p.c, x, y, ww, row.cls === 'sub', row.cls === 'red' ? '#b42318' : '#1f2d3d'); }); });
  const fy = (m.head.length + m.body.length) * RH; fplace.forEach(p => { const x = x0[p.ci], ww = w.slice(p.ci, p.ci + p.cs).reduce((a, b) => a + b, 0); box(x, fy, ww, RH, '#E6EBF1', /\bgb\b/.test(p.c.c)); txt(p.c, x, fy, ww, true, '#1f2d3d'); });
  cx.strokeStyle = '#15303F'; cx.lineWidth = 2; cx.beginPath(); cx.moveTo(ox, oy + fy); cx.lineTo(ox + TW, oy + fy); cx.stroke();
  cx.font = '10px Inter, Arial, sans-serif'; cx.fillStyle = '#8795a5'; cx.fillText('DSM · DOS Internal', 12, H0 - 12);
  cv.toBlob(b => ok(b), 'image/png');
});

/* ---------- zip (tanpa kompresi) ---------- */
const CRC = (() => { const t = []; for (let n = 0; n < 256; n++) { let c = n; for (let k = 0; k < 8; k++) c = c & 1 ? 0xEDB88320 ^ (c >>> 1) : c >>> 1; t[n] = c >>> 0; } return t; })();
const crc32 = u8 => { let c = 0xFFFFFFFF; for (let i = 0; i < u8.length; i++) c = CRC[(c ^ u8[i]) & 255] ^ (c >>> 8); return (c ^ 0xFFFFFFFF) >>> 0; };
D.zip = async files => {
  const enc = new TextEncoder(), parts = [], cen = []; let off = 0;
  for (const f of files) {
    const data = new Uint8Array(await f.blob.arrayBuffer()), nm = enc.encode(f.name), crc = crc32(data), h = new DataView(new ArrayBuffer(30));
    h.setUint32(0, 0x04034b50, true); h.setUint16(4, 20, true); h.setUint16(6, 0x0800, true); h.setUint16(8, 0, true); h.setUint32(14, crc, true); h.setUint32(18, data.length, true); h.setUint32(22, data.length, true); h.setUint16(26, nm.length, true);
    parts.push(h.buffer, nm, data);
    const c = new DataView(new ArrayBuffer(46)); c.setUint32(0, 0x02014b50, true); c.setUint16(4, 20, true); c.setUint16(6, 20, true); c.setUint16(8, 0x0800, true); c.setUint32(16, crc, true); c.setUint32(20, data.length, true); c.setUint32(24, data.length, true); c.setUint16(28, nm.length, true); c.setUint32(42, off, true);
    cen.push(c.buffer, nm); off += 30 + nm.length + data.length;
  }
  let cl = 0; cen.forEach(b => cl += b.byteLength || b.length);
  const e = new DataView(new ArrayBuffer(22)); e.setUint32(0, 0x06054b50, true); e.setUint16(8, files.length, true); e.setUint16(10, files.length, true); e.setUint32(12, cl, true); e.setUint32(16, off, true);
  return new Blob([...parts, ...cen, e.buffer], { type: 'application/zip' });
};
D.download = (blob, name) => { const a = document.createElement('a'); a.href = URL.createObjectURL(blob); a.download = name; document.body.appendChild(a); a.click(); setTimeout(() => { URL.revokeObjectURL(a.href); a.remove(); }, 1500); };
D.copyImage = async blob => { if (!navigator.clipboard || !W.ClipboardItem) return false; try { await navigator.clipboard.write([new ClipboardItem({ 'image/png': blob })]); return true; } catch (e) { return false; } };
D.safeName = s => String(s).replace(/[^A-Za-z0-9 ._-]/g, '').trim().replace(/\s+/g, '_') || 'DOS';

/* ---------- dropdown bisa diketik (mandiri, gaya DSM) ---------- */
D.searchable = (sel, ph) => {
  if (!sel || sel.dataset.ss) return; sel.dataset.ss = '1';
  const wrap = document.createElement('span'); wrap.className = 'ssw'; sel.parentNode.insertBefore(wrap, sel); wrap.appendChild(sel); sel.style.display = 'none';
  const inp = document.createElement('input'); inp.className = 'fi ssi'; inp.autocomplete = 'off'; inp.placeholder = ph || 'Ketik untuk mencari…';
  const list = document.createElement('div'); list.className = 'ssl'; list.hidden = true; wrap.append(inp, list);
  const label = () => (sel.options[sel.selectedIndex] || {}).text || '';
  const sync = () => { inp.value = label(); };
  const draw = q => { const k = (q || '').toLowerCase(); list.innerHTML = [...sel.options].filter(o => !k || o.text.toLowerCase().includes(k)).map(o => `<div class="sso${o.selected ? ' on' : ''}" data-i="${o.index}">${E(o.text)}</div>`).join('') || '<div class="sso off">Tidak ada</div>'; };
  const open = () => { draw(''); list.hidden = false; inp.select(); };
  const close = () => { list.hidden = true; sync(); };
  inp.addEventListener('focus', open); inp.addEventListener('click', () => { if (list.hidden) open(); });
  inp.addEventListener('input', () => { list.hidden = false; draw(inp.value); });
  inp.addEventListener('keydown', e => { if (e.key === 'Escape') { close(); inp.blur(); } else if (e.key === 'Enter') { e.preventDefault(); const f = list.querySelector('.sso[data-i]'); if (f) pick(f.dataset.i); } });
  const pick = i => { sel.selectedIndex = +i; sel.dispatchEvent(new Event('change', { bubbles: true })); close(); inp.blur(); };
  list.addEventListener('mousedown', e => { const b = e.target.closest('.sso[data-i]'); e.preventDefault(); if (b) pick(b.dataset.i); });
  inp.addEventListener('blur', () => setTimeout(close, 120)); sel.addEventListener('change', sync); sync();
};
D.resync = sel => { sel.dispatchEvent(new Event('change')); };

/* ---------- panggilan ke dos.php ---------- */
D.api = async (action, body, tok) => {
  const r = await fetch(D.endpoint || '../../dos.php', { method: 'POST', headers: { 'Content-Type': 'application/json' }, body: JSON.stringify(Object.assign({ a: action, t: tok || D.token || '' }, body || {})) });
  let j; try { j = await r.json(); } catch (e) { throw new Error('Server tidak membalas dengan benar (HTTP ' + r.status + ').'); }
  if (!j.ok) { const e = new Error(j.message || 'Gagal.'); e.expired = /Sesi habis/.test(e.message); throw e; }
  if (j.result && j.result.t) D.token = j.result.t;
  return j.result;
};
W.DOS = D;
})(window);
