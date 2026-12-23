/* STANDAR FORM POP-UP (2026-11-18) — mockup doc/mockup/2026-11-18/dsm-form-standar.html
 * - Pop-up yang berisi form (tanpa tabel/tab) diberi kelas .mForm → gaya form standar (form_kit.css).
 * - Tombol simpan dipindah ke kaki form yang menempel + tombol BATAL. Simpan mati sampai kolom wajib terisi.
 * - alert() diganti notifikasi kecil di bawah layar.
 * Isi & proses form TIDAK diubah (tombol asli dipindah, bukan dibuat ulang). */
(function () {
  const busyText = t => /simpan|tambah|ubah|perbarui|kirim|ajukan/i.test(t) ? 'Menyimpan…' : /periksa|cek|pratinjau/i.test(t) ? 'Memeriksa…' : 'Memproses…', isBusyText = t => /^(Menyimpan|Memeriksa|Memproses)…$/.test(t);
  /* Tombol simpan di panel Admin (bukan pop-up): tulisan berubah selama tombol dikunci kode aslinya. */
  let last = null, lastAt = 0;
  document.addEventListener('click', e => { const b = e.target.closest && e.target.closest('.admWrap .pb button'); if (b && /^\s*(simpan|proses|pulihkan|kembalikan|terapkan|hapus|gabung|mulai backup)/i.test(b.textContent)) { last = b; lastAt = Date.now(); } }, true);
  new MutationObserver(ms => ms.forEach(m => {
    const b = m.target; if (b.dataset && b.dataset.dsmLbl != null) { if (!b.disabled) { if (isBusyText(b.textContent)) b.textContent = b.dataset.dsmLbl; delete b.dataset.dsmLbl; } return; }
    if (b === last && b.disabled && b.isConnected && Date.now() - lastAt < 120000 && !b.childElementCount) { b.dataset.dsmLbl = b.textContent; b.textContent = /^\s*simpan/i.test(b.dataset.dsmLbl) ? 'Menyimpan…' : 'Memproses…'; }
  })).observe(document.documentElement, { subtree: true, attributes: true, attributeFilter: ['disabled'] });
  function isFormModal(body) {
    if (!body) return false;
    const forms = body.querySelectorAll('form'); if (forms.length !== 1) return false;
    if (body.querySelector('table, .dealerTabs, .modalTab, .kpis, canvas, svg.chart')) return false;
    return true;
  }
  function enhance() {
    const mask = document.getElementById('mask'), body = document.getElementById('mbody');
    if (!mask || !body) return; const box = mask.querySelector('.modal'); if (!box) return;
    const old = box.querySelector(':scope>.mfoot');
    /* 22 Des 2026: dibandingkan ELEMEN form-nya, bukan id. Tambah & Edit user sama-sama ber-id "userEditor", jadi kaki lama (tombol simpan mati) ikut terbawa ke form berikutnya. */
    if (old) { if (old._form && old._form.isConnected && body.contains(old._form)) return; old.remove(); }
    if (!isFormModal(body)) { box.classList.remove('mForm'); return; }
    box.classList.add('mForm');
    // keterangan di bawah judul: dealer yang sedang dibuka (bila form dibuka dari detail dealer < 15 menit)
    const head = box.querySelector('.mhead'), h3 = head && head.querySelector('h3'); head?.querySelector('.mfSub')?.remove();
    const L = window.__ddLast, tt = (h3?.textContent || '');
    if (h3 && L && L.nama && Date.now() - L.at < 900000 && /kontak|dealer|pic|tutup|order|transfer/i.test(tt) && tt.indexOf(L.nama) < 0) { const sb = document.createElement('small'); sb.className = 'mfSub'; sb.textContent = L.nama + (L.info ? ' · ' + L.info : ''); h3.appendChild(sb); }
    const form = body.querySelector('form');
    const subs = [...form.querySelectorAll('button:not([type=button]):not([type=reset]), input[type=submit]')];
    if (subs.length !== 1) return; // banyak tombol (mis. pratinjau + simpan) → biarkan di tempat
    const btn = subs[0];
    if (!form.id) form.id = 'mf' + Math.random().toString(36).slice(2, 8);
    // Tombol asli dipindah ke kaki, jadi kode lama yang mencari tombol lewat form.querySelector('button') (mis. untuk
    // b.disabled=true saat menyimpan) tidak menemukannya dan error diam-diam. Penanda posisi asli + pencarian form
    // dilengkapi agar tombol tetap ditemukan di urutan DOM aslinya.
    const ph = document.createComment('mf'); btn.parentNode.insertBefore(ph, btn);
    const nq = Element.prototype.querySelectorAll;
    const findAll = function (sel) {
      const r = Array.prototype.slice.call(nq.call(form, sel)); let hit = false;
      try { hit = btn.matches(sel); } catch (e) { hit = false; }
      if (hit && r.indexOf(btn) < 0) { const i = r.findIndex(x => ph.compareDocumentPosition(x) & Node.DOCUMENT_POSITION_FOLLOWING); r.splice(i < 0 ? r.length : i, 0, btn); }
      return r;
    };
    form.querySelectorAll = findAll; form.querySelector = sel => findAll(sel)[0] || null;
    btn.setAttribute('form', form.id); btn.classList.add('mfP'); if (/hapus|tutup dealer|gabung|nonaktif/i.test(btn.textContent)) btn.classList.add('danger');
    const foot = document.createElement('div'); foot.className = 'mfoot'; foot._form = form;
    /* 21 Des 2026: jangan dobel — bila form sudah punya tombol Batal/Tutup sendiri, tombol itu disembunyikan (kaki punya Batal), dan wadah tombol simpan bawaan (.dsmSaveBar) yang jadi kosong ikut disembunyikan. */
    nq.call(form, 'button[type=button]').forEach(b => { if (/^\s*(batal|tutup)\s*$/i.test(b.textContent || '')) b.style.setProperty('display', 'none', 'important'); });
    const oldBar = btn.closest('.dsmSaveBar');
    const cancel = document.createElement('button'); cancel.type = 'button'; cancel.className = 'mfB'; cancel.textContent = 'Batal'; cancel.onclick = () => { try { closeModal(); } catch (e) { mask.classList.remove('on'); } };
    /* 22 Des 2026: pesan galat form (role=alert) pindah ke kaki → selalu terlihat, termasuk di layar pendek & HP. Kolom wajib yang kosong disebut namanya. */
    const need = document.createElement('div'); need.className = 'mfNeed'; const errs = [...nq.call(form, '[role=alert]')];
    foot.append(...errs, need, cancel, btn); box.appendChild(foot);
    if (oldBar && !oldBar.querySelector('button,input')) oldBar.style.setProperty('display', 'none', 'important');
    const nameOf = el => { const l = el.closest('label'), t = l && [...l.childNodes].find(n => n.nodeType === 3 && n.textContent.trim()); return ((t && t.textContent.trim()) || el.placeholder || el.name || 'kolom wajib').replace(/\s*\(.*$/, '').toUpperCase(); };
    const check = () => {
      if (btn.dataset.busy) return; const bad = [...form.elements].filter(el => el.willValidate && !el.validity.valid); btn.disabled = bad.length > 0;
      const cust = bad.find(el => el.validity.customError), names = [...new Set(bad.map(nameOf))]; need.textContent = cust ? nameOf(cust) + ': ' + cust.validationMessage : names.length ? 'Belum diisi: ' + names.slice(0, 3).join(', ') + (names.length > 3 ? ' +' + (names.length - 3) : '') : '';
    };
    const edited = () => { errs.forEach(x => { if (x.textContent) x.textContent = ''; }); check(); };
    form.addEventListener('input', edited); form.addEventListener('change', edited); check();
    // tombol yang di-disable kode lama saat menyimpan tetap dihormati
    // + tulisan MENYIMPAN… selama server bekerja (satu gaya untuk semua form pop-up)
    let label = null;
    new MutationObserver(() => {
      const busy = btn.disabled && form.checkValidity(); btn.dataset.busy = busy ? '1' : ''; foot.classList.toggle('busy', busy);
      if (busy && label === null) { label = btn.textContent; btn.textContent = busyText(label); } else if (!busy && label !== null) { if (isBusyText(btn.textContent)) btn.textContent = label; label = null; }
    }).observe(btn, { attributes: true, attributeFilter: ['disabled'] });
  }
  function hook() {
    if (typeof window.modal !== 'function' || window.modal.__fk) return false;
    const orig = window.modal;
    window.modal = function () { const r = orig.apply(this, arguments); try { enhance(); } catch (e) { } return r; };
    window.modal.__fk = true;
    const body = document.getElementById('mbody');
    if (body) new MutationObserver(() => { clearTimeout(hook.t); hook.t = setTimeout(() => { try { enhance(); } catch (e) { } }, 30); }).observe(body, { childList: true });
    return true;
  }
  if (!hook()) document.addEventListener('DOMContentLoaded', hook);
  // ---------- notifikasi kecil ----------
  let tt = null;
  window.dsmToast = function (msg, err) {
    let t = document.getElementById('dsmToast'); if (!t) { t = document.createElement('div'); t.id = 'dsmToast'; t.setAttribute('role', 'status'); document.body.appendChild(t); }
    t.textContent = String(msg ?? ''); t.className = err ? 'err on' : 'on'; clearTimeout(tt); tt = setTimeout(() => t.classList.remove('on'), Math.min(8000, 2500 + String(msg).length * 40));
  };
  window.alert = m => window.dsmToast(m, /gagal|tidak|wajib|harus|error|salah|maks|minimal|belum/i.test(String(m)));
})();
/* ---------- Konfirmasi gaya DSM (pengganti confirm() bawaan browser) ----------
 * await dsmConfirm(pesan) → true/false. Opsi {alasan:true}: ada kolom alasan, hasilnya teks alasan. Opsi {ketik:'PULIHKAN'}: tombol YA baru aktif setelah kata itu diketik (fitur HATI-HATI). Kata berbahaya (hapus, tutup, pulihkan, gabung, nonaktif, timpa) → tombol merah. */
(function () {
  window.dsmConfirm = function (msg, opt) {
    opt = opt || {}; const text = String(msg ?? '');
    const danger = opt.danger ?? /hapus|tutup|pulihkan|gabung|nonaktif|timpa|cabut|batalkan|reset/i.test(text);
    return new Promise(res => {
      const ov = document.createElement('div'); ov.className = 'dcfOv';
      const lines = text.split(/\n+/), title = opt.title || (lines.length > 1 || text.length > 60 ? (danger ? 'Yakin lanjut?' : 'Konfirmasi') : text), body = opt.title || lines.length > 1 || text.length > 60 ? text : '';
      ov.innerHTML = `<div class="dcf${danger ? ' danger' : ''}" role="alertdialog" aria-modal="true"><div class="dcfIc">${danger ? '⚠' : '?'}</div><b></b><p></p>${opt.alasan ? '<label class="dcfK">Alasan (minimal 5 karakter)<input type="text" class="dcfA" maxlength="300" autocomplete="off"></label>' : ''}${opt.ketik ? `<label class="dcfK">Ketik <u>${esc2(opt.ketik)}</u> untuk melanjutkan<input type="text" autocomplete="off" autocapitalize="characters" spellcheck="false"></label>` : ''}<div class="dcfB"><button type="button" class="n">BATAL</button><button type="button" class="y">${esc2(opt.ok || (danger ? 'YA, LANJUTKAN' : 'YA'))}</button></div></div>`;
      ov.querySelector('b').textContent = title; const p = ov.querySelector('p'); if (body) p.textContent = body; else p.remove();
      const done = v => { ov.classList.remove('on'); setTimeout(() => ov.remove(), 150); document.removeEventListener('keydown', key, true); res(v); };
      const key = e => { if (e.key === 'Escape') { e.stopPropagation(); done(false); } else if (e.key === 'Enter') { e.preventDefault(); if (!yes.disabled) yes.click(); } };
      const yes = ov.querySelector('.y'), kal = ov.querySelector('.dcfA'), kin = ov.querySelector('.dcfK input:not(.dcfA)'); const cek = () => { yes.disabled = !!((kin && kin.value.trim().toUpperCase() !== String(opt.ketik).toUpperCase()) || (kal && kal.value.trim().length < 5)); }; if (kin || kal) { cek(); ov.oninput = cek; }
      ov.querySelector('.n').onclick = () => done(false); yes.onclick = () => done(kal ? kal.value.trim() : true);
      ov.addEventListener('click', e => { if (e.target === ov) done(false); });
      document.addEventListener('keydown', key, true); document.body.appendChild(ov); requestAnimationFrame(() => { ov.classList.add('on'); (kal || kin || yes).focus(); });
    });
  };
  function esc2(s) { return String(s).replace(/[&<>"]/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' }[c])); }
})();
