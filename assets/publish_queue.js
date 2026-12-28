/* ANTREAN PUBLIKASI (Tahap 3, 2026-11-18) — mockup doc/mockup/2026-11-18/dsm-publikasi-data.html
 * - Banner status (biru proses / kuning ditahan / merah gagal) untuk Admin & Super Admin, di atas halaman.
 * - Tombol PUBLIKASIKAN di bar atas (desktop) / header (HP), KHUSUS Super Admin, muncul bila ada antrean.
 * - Panel Admin › Data Harian › Publikasi Data.
 * Server: lib/publish_queue.php. */
(function () {
  let PQ = null, RP = { job: null, stuck: [] }, timer = null, pop = false, busy = false;
  const G = () => { try { return { B: typeof BOOT !== 'undefined' ? BOOT : null, T: typeof TOKEN !== 'undefined' ? TOKEN : '' }; } catch (x) { return { B: null, T: '' }; } };
  const role = () => (G().B?.user?.role || '');
  const isAdm = () => ['ADMIN', 'SUPER ADMIN'].includes(role());
  const isSA = () => role() === 'SUPER ADMIN';
  const e = s => String(s ?? '').replace(/[&<>"']/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]));
  const jam = t => t ? new Date(t).toLocaleTimeString('id-ID', { hour: '2-digit', minute: '2-digit' }).replace('.', ':') : '—';
  const dur = ms => { if (ms == null) return '—'; const s = Math.round(ms / 1000); return s < 60 ? s + ' dtk' : Math.floor(s / 60) + ' mnt ' + (s % 60) + ' dtk'; };
  const pct = () => { if (!PQ || PQ.status !== 'run') return 0; const el = Date.now() - (PQ.started || Date.now()); return Math.max(3, Math.min(95, Math.round(el / (PQ.avgMs || 120000) * 100))); };
  const ICON = { master: '🗂️', import: '📤' };

  async function load() {
    if (!isAdm() || typeof rpc !== 'function' || !G().T) return;
    try { PQ = await rpc('apiPublishStatus', G().T); } catch (x) { return; }
    try { RP = await rpc('apiRegionPending', G().T) || { job: null, stuck: [] }; RP.stuck = RP.stuck || []; } catch (x) { RP = { job: null, stuck: [] }; }
    draw(); schedule();
  }
  function schedule() { clearTimeout(timer); timer = setTimeout(load, (PQ && (PQ.status === 'run' || PQ.queue.length)) || rpRun() ? 6000 : 30000); }
  window.pqRefresh = load;
  /* 2026-12-03 indikator langsung muncul setelah upload/simpan yang masuk antrean (dulu menunggu polling 30 dtk → publikasi cepat tidak pernah terlihat) */
  function hookRpc() {
    if (typeof window.rpc !== 'function' || window.rpc.__pq) return;
    const orig = window.rpc, W = /^api(Commit|Import|Upload|Save|Set|Apply|Transfer|Portfolio|Dealer|Bulk|Region|Stage|Publish|Master|Delete|Add|Update)/;
    const wrapped = function (name, ...args) {
      const p = orig.call(this, name, ...args);
      if (W.test(String(name)) && name !== 'apiPublishStatus' && name !== 'apiRegionPending') p.then(r => { if (r && (r.queued || r.background)) { setTimeout(load, 400); setTimeout(load, 4000); } else setTimeout(load, 1500); }).catch(() => {});
      return p;
    };
    wrapped.__pq = true; window.rpc = wrapped;
  }
  hookRpc();
  /* 2026-12-03 koreksi region di antrean (mockup dsm-koreksi-region-antrean.html A) */
  const rpRun = () => !!(RP.job && RP.job.state === 'RUN');
  const rpN = () => (RP.stuck || []).length + (rpRun() ? 1 : 0);
  const tgl = d => d ? new Date(d + 'T00:00:00').toLocaleDateString('id-ID', { day: 'numeric', month: 'short', year: 'numeric' }) : '—';
  function rpHtml() {
    let h = '';
    const j = RP.job;
    if (j) {
      const st = j.state, el = Math.max(0, Math.round(Date.now() / 1000 - (+j.at || 0)));
      const lab = st === 'RUN' ? 'KOREKSI REGION · sedang diproses' : st === 'DONE' ? 'KOREKSI REGION · selesai' : st === 'FAIL' ? 'KOREKSI REGION · gagal' : 'KOREKSI REGION · status belum jelas';
      const col = st === 'RUN' ? '#0B5CAB' : st === 'DONE' ? '#0E7C6B' : '#B42318';
      h += `<div class="rpIt${st === 'RUN' ? ' run' : ''}"><i>🗺️</i><div><b style="color:${col}">${lab}</b><br>${e(j.dealer || '')}${j.msg ? ' · ' + e(j.msg) : ''}<span> · ${st === 'RUN' ? dur(el * 1000) : jam((+j.at || 0) * 1000)}</span>${st === 'RUN' ? `<div class="rpBar"><i style="width:${Math.min(92, Math.max(6, el / 3))}%"></i></div>` : ''}</div></div>`;
    }
    (RP.stuck || []).forEach((x, i) => { h += `<div class="rpIt warn"><i>⚠</i><div><b style="color:#9A3412">PERUBAHAN REGION NYANGKUT</b><br>${e(x.customer)} ${e(x.nama)} → ${e(x.region)} mulai ${tgl(x.from)} · belum terpublikasi, tanggal mundur → semua publish tertahan${x.by ? `<span> · ${e(x.by)}</span>` : ''}<div class="rpAct"><button type="button" class="rpB p" data-rpapply="${i}">TERAPKAN (KOREKSI)</button><button type="button" class="rpB d" data-rpdrop="${i}">HAPUS</button></div></div></div>`; });
    return h;
  }
  (function css() { if (document.getElementById('rpStyle')) return; const st = document.createElement('style'); st.id = 'rpStyle'; st.textContent = '.rpIt{display:flex;gap:8px;padding:7px 0;border-bottom:1px solid #EEF2F6;font-size:11.5px;text-align:left;line-height:1.4}.rpIt>i{font-style:normal;width:18px;text-align:center}.rpIt span{color:#64748b}.rpIt.run{background:#EEF6FF;margin:0 -12px;padding:7px 12px}.rpIt.warn{background:#FFF7ED;margin:0 -12px;padding:8px 12px;border-left:3px solid #F07A0C}.rpBar{height:4px;background:#DCE6F2;border-radius:3px;margin-top:4px;overflow:hidden}.rpBar i{display:block;height:100%;background:#0B5CAB}.rpAct{display:flex;gap:6px;margin-top:6px}.rpB{font:inherit;font-size:10.5px;font-weight:700;text-transform:uppercase;border:1px solid #C9D3DF;background:#fff;color:#0A2E57;border-radius:6px;padding:5px 9px;cursor:pointer}.rpB.p{background:#0B5CAB;color:#fff;border-color:#0B5CAB}.rpB.d{color:#B42318;border-color:#F3C6C6}.rpB:disabled{opacity:.5}'; document.head.appendChild(st); })();

  function banner() {
    if (!PQ) return '';
    if (PQ.status === 'run') return `<div class="pqBan run"><span class="pqSp"></span><div>Data sedang diperbarui (mulai ${jam(PQ.started)}${PQ.queue.length ? ' · ' + PQ.queue.length + ' perubahan' : ''}). Data lama tetap tampil sampai selesai.</div></div>`;
    if (PQ.hold && PQ.queue.length) return `<div class="pqBan hold">⏸<div><b>Publikasi ditahan</b> oleh ${e(PQ.hold.by)} sejak ${jam(PQ.hold.at)} · ${PQ.queue.length} perubahan menunggu. Sales masih melihat data lama.</div></div>`;
    if (PQ.status === 'err') return `<div class="pqBan err">⚠<div><b>Publikasi gagal</b> ${jam(PQ.errAt)} · data lama tetap aktif. Buka Admin › Publikasi Data untuk detail.</div></div>`;
    return '';
  }
  function topBtn(hp) {
    if (!PQ || !isSA()) return '';
    if (PQ.status === 'run') return `<button type="button" class="pqTop run" data-pqpop><span class="pqSp"></span>${hp ? '' : 'MEMPERBARUI DATA…'}<em>${pct()}%</em></button>`;
    if (!PQ.queue.length && PQ.status !== 'err' && !rpN()) return '';
    const cls = PQ.status === 'err' ? 'err' : PQ.hold ? 'hold' : '';
    const lab = PQ.status === 'err' ? 'PUBLIKASI GAGAL' : PQ.hold ? 'DITAHAN' : 'PUBLIKASIKAN';
    return `<button type="button" class="pqTop ${cls}" data-pqpop>${hp ? (PQ.status === 'err' ? '⚠' : '⇪') : '⇪ ' + lab}<em>${PQ.status === 'err' ? 'ULANG' : PQ.queue.length + rpN()}</em></button>`;
  }
  function popHtml() {
    if (!pop || !PQ || !isSA()) return '';
    const t = PQ.status === 'err' ? 'Publikasi gagal ' + jam(PQ.errAt) : PQ.status === 'run' ? 'Sedang diproses · ' + pct() + '%' : (PQ.queue.length + rpN()) + ' perubahan menunggu';
    const s = PQ.hold ? 'Ditahan sejak ' + jam(PQ.hold.at) : PQ.status === 'run' ? e(PQ.label) : 'Diproses otomatis ≤1 menit';
    return `<div class="pqPop" id="pqPop"><b>${t}</b><small>${s}</small>${rpHtml()}${PQ.queue.slice(0, 6).map(q => `<div>${ICON[q.kind] || '•'} ${e(q.label)} <span>· ${e(q.nama)} ${jam(q.at)}</span></div>`).join('')}${PQ.queue.length > 6 ? `<div><span>+${PQ.queue.length - 6} lainnya</span></div>` : ''}
      <button type="button" class="pqBtn" data-pqnow ${PQ.status === 'run' || !PQ.queue.length ? 'disabled' : ''}>${PQ.status === 'run' ? 'SEDANG DIPROSES…' : 'PUBLIKASIKAN SEKARANG'}</button><a href="#" data-pqopen>Buka Publikasi Data ›</a></div>`;
  }
  function place() {
    const desk = window.matchMedia('(min-width:821px)').matches;
    // banner: tepat sebelum #view supaya tidak hilang saat halaman dirender ulang
    const v = document.getElementById('view');
    let b = document.getElementById('pqBanWrap');
    if (v) { if (!b) { b = document.createElement('div'); b.id = 'pqBanWrap'; } if (b.nextSibling !== v) v.parentNode.insertBefore(b, v); b.innerHTML = banner(); }
    // tombol atas (Super Admin)
    let t = document.getElementById('pqTopWrap');
    const host = desk ? document.getElementById('tnWarnWrap') : document.querySelector('#app .topbar');
    if (!host) { if (t) t.remove(); return; }
    if (!t) { t = document.createElement('div'); t.id = 'pqTopWrap'; }
    if (desk) { if (t.nextSibling !== host) host.parentNode.insertBefore(t, host); } else if (t.parentNode !== host) host.appendChild(t);
    t.className = desk ? 'pqTW' : 'pqTW hp';
    t.innerHTML = topBtn(!desk) + popHtml();
  }
  function draw() { try { place(); adm(); } catch (x) { } }

  /* ---------- Panel Admin ---------- */
  window.pqAdminPanel = function (v) {
    if (!isAdm()) return;
    v.insertAdjacentHTML('beforeend', panel('Publikasi Data', '<div id="pqAdm"><p class="hint v6load">Memuat…</p></div>'));
    load();
  };
  /* 2026-12-03 durasi per tahap publish penuh (10 terakhir) */
  function timingCard() {
    const L = (PQ && PQ.timing) || []; if (!L.length) return '<div class="pqCard"><div class="pqH">DURASI PER TAHAP <small>belum ada publikasi penuh tercatat</small></div></div>';
    const last = L[0], keys = Object.keys(last.steps || {}), tot = Math.max(1, last.ms || 1), C = ['#0B5CAB', '#0E7C6B', '#B45309', '#6D3FD8', '#C2410C', '#1E5FB8', '#B42318', '#64748b', '#0F4C3A', '#9A6400', '#334155'];
    const avg = k => { const v = L.map(x => (x.steps || {})[k]).filter(x => x != null); return v.length ? v.reduce((a, b) => a + b, 0) / v.length : null; };
    const order = keys.slice().sort((a, b) => (last.steps[b] || 0) - (last.steps[a] || 0));
    return `<div class="pqCard"><div class="pqH">DURASI PER TAHAP <small>publikasi penuh terakhir · ${jam(last.at)} · total ${dur(last.ms)} · ${Number(last.rows || 0).toLocaleString('id-ID')} baris ST</small></div>
      <div style="display:flex;height:12px;border-radius:4px;overflow:hidden;margin:6px 0 8px">${keys.map((k, i) => `<i title="${e(k)} ${dur(last.steps[k])}" style="flex:${Math.max(.5, last.steps[k] / tot * 100)};background:${C[i % C.length]}"></i>`).join('')}</div>
      <table style="width:100%;border-collapse:collapse;font-size:11px"><thead><tr><th style="text-align:left;padding:4px 6px;background:#E6EBF1">TAHAP</th><th style="text-align:right;padding:4px 6px;background:#E6EBF1">TERAKHIR</th><th style="text-align:right;padding:4px 6px;background:#E6EBF1">PORSI</th><th style="text-align:right;padding:4px 6px;background:#E6EBF1">RATA-RATA ${L.length}×</th></tr></thead><tbody>${order.map(k => `<tr><td style="padding:3px 6px;border-bottom:1px solid #EEF2F6"><i style="display:inline-block;width:8px;height:8px;border-radius:2px;background:${C[keys.indexOf(k) % C.length]};margin-right:6px"></i>${e(k)}</td><td style="padding:3px 6px;text-align:right;border-bottom:1px solid #EEF2F6">${dur(last.steps[k])}</td><td style="padding:3px 6px;text-align:right;border-bottom:1px solid #EEF2F6">${Math.round(last.steps[k] / tot * 100)}%</td><td style="padding:3px 6px;text-align:right;border-bottom:1px solid #EEF2F6">${dur(avg(k))}</td></tr>`).join('')}</tbody></table>
      <small style="color:#64748b">Alasan: ${e(last.reason || '—')}</small></div>`;
  }
  function adm() {
    const box = document.getElementById('pqAdm'); if (!box || !PQ) return;
    const run = PQ.status === 'run', pend = PQ.queue.length, sa = isSA();
    if (window.dsmIsi && dsmIsi.on()) { dsmIsi.publikasi(box, { PQ, run, pend, sa, e, jam, dur, pct, timing: timingCard }); return; }
    const hist = (PQ.hist || []).map(h => `<div class="pqHi"><i style="background:${h.ok ? '#12866A' : '#B4332E'}"></i><div>${e(h.label)}${h.ok ? '' : ' <b style="color:#B4332E">(gagal, data lama tetap aktif)</b>'}<small>${e(h.by || '')} · ${jam(h.at)}${h.err ? ' · ' + e(h.err) : ''}</small></div><em>${dur(h.ms)}</em></div>`).join('') || '<div class="pqEmpty">Belum ada riwayat.</div>';
    box.innerHTML = `<div class="pqGrid"><div>
      <div class="pqCard"><div class="pqH">STATUS DATA <small>diperbarui otomatis</small></div><div class="pqSt">
        <div><small>DATA AKTIF</small><b class="${PQ.status === 'err' || pend ? '' : 'ok'}">${pend ? 'Menunggu publikasi' : '✓ Terbaru'}</b><em>dipublikasi ${jam(PQ.last)}</em></div>
        <div><small>ANTREAN</small><b>${pend ? pend + ' perubahan' : 'Kosong'}</b><em>${PQ.hold ? 'ditahan' : run ? 'sedang diproses' : pend ? 'diproses ≤1 menit' : '—'}</em></div>
        <div><small>PUBLIKASI TERAKHIR</small><b>${dur(PQ.lastMs)}</b><em>${e(PQ.lastLabel || '—')}</em></div>
        <div><small>MODE</small><b style="color:${PQ.hold ? '#8A5A00' : '#12866A'}">${!PQ.on ? 'Langsung (antrean mati)' : PQ.hold ? '⏸ Ditahan' : 'Otomatis'}</b><em>${PQ.hold ? 'sejak ' + jam(PQ.hold.at) + ' · lepas otomatis ' + jam(PQ.hold.until) : 'cron tiap menit'}</em></div></div>
        ${run ? `<div class="pqProg"><div class="bar"><i style="width:${pct()}%"></i></div><div class="pqStep"><span>${e(PQ.label)}</span><span>${pct()}% · perkiraan ${dur(PQ.avgMs)}</span></div></div>` : ''}
        ${PQ.status === 'err' ? `<div class="pqWarn"><b>Gagal:</b> ${e(PQ.err)}. Perubahan masih di antrean, dicoba lagi otomatis ${jam(PQ.retryAt)}.${sa ? ' Bisa juga tekan PUBLIKASIKAN SEKARANG.' : ''}</div>` : ''}
        ${sa ? `<button type="button" class="pqBtn" data-pqnow ${pend && !run ? '' : 'disabled'}>${run ? 'SEDANG DIPROSES…' : 'PUBLIKASIKAN SEKARANG' + (pend ? ' (' + pend + ')' : '')}</button>` : '<p class="hint">Antrean diproses otomatis. Tombol publikasi manual khusus Super Admin.</p>'}</div>
      ${sa ? `<div class="pqCard"><div class="pqH">TAHAN PUBLIKASI <span class="pqSA">SUPER ADMIN</span></div><div class="pqHold"><div><b>Tahan publikasi otomatis</b><small>Nyalakan saat mau edit banyak sekaligus (transfer, region, dealer). Matikan = semua perubahan dipublikasi sekali jalan.</small></div><button type="button" class="pqSw${PQ.hold ? ' on' : ''}" data-pqhold aria-label="Tahan publikasi"></button></div>${PQ.hold ? '<div class="pqWarn">Selama ditahan, sales &amp; atasan masih melihat data lama. Ditahan lebih dari <b>2 jam</b> → otomatis dilepas supaya tidak lupa.</div>' : ''}</div>` : ''}
      </div><div>
      <div class="pqCard"><div class="pqH">PERUBAHAN MENUNGGU <small>${pend > 1 ? 'digabung jadi 1 publikasi' : ''}</small></div>${pend ? PQ.queue.map(q => `<div class="pqQ"><div class="ic">${ICON[q.kind] || '•'}</div><div><b>${e(q.label)}</b><small>${e(q.nama)} · ${jam(q.at)}</small></div><span>${q.kind === 'import' ? 'UPLOAD' : 'BERAT'}</span></div>`).join('') : '<div class="pqEmpty">Tidak ada perubahan yang menunggu.<br>Simpan ringan (KPI, target, kontak, PIN) langsung tampil tanpa antre.</div>'}</div>
      <div class="pqCard"><div class="pqH">RIWAYAT PUBLIKASI <small>10 terakhir</small></div>${hist}</div>${timingCard()}</div></div>`;
  }

  document.addEventListener('click', async ev => {
    const t = ev.target;
    if (t.closest('[data-pqpop]')) { pop = !pop; draw(); return; }
    if (t.closest('[data-pqopen]')) { ev.preventDefault(); pop = false; draw(); try { const b = document.querySelector('#navigation button[data-page="admin"]'); if (b) b.click(); let n = 0; const tryOpen = () => { const p = [...document.querySelectorAll('details.adminFeature')].find(d => /publikasi data/i.test(d.dataset.feature || '')); const w = document.querySelector('.dsmAdm8'); if (p && w && w._dsmGoPanel) { w._dsmGoPanel(p); setTimeout(() => p.scrollIntoView({ behavior: 'smooth' }), 150); } else if (p) { p.open = true; p.scrollIntoView({ behavior: 'smooth' }); } else if (n++ < 12) setTimeout(tryOpen, 400); }; setTimeout(tryOpen, 500); } catch (x) { } return; }
    const dr = t.closest('[data-rpdrop]'), ap = t.closest('[data-rpapply]');
    if (dr || ap) {
      if (busy) return; const x = (RP.stuck || [])[+(dr || ap).dataset[dr ? 'rpdrop' : 'rpapply']]; if (!x) return;
      const q = dr ? `Hapus perubahan region ${x.customer} → ${x.region} mulai ${tgl(x.from)}? Baris ini dibuang dan tidak dipublikasi.` : `Terapkan sebagai Koreksi Region: ${x.customer} → ${x.region} mulai ${tgl(x.from)}? Angka bulan sejak tanggal itu dihitung ulang (bisa beberapa menit).`;
      if (!await dsmConfirm(q)) return;
      busy = true; (dr || ap).disabled = true;
      try {
        await rpc('apiRegionStuckDrop', G().T, x.customer, x.region, x.from);
        if (ap) await rpc('apiDealerRegionFixSave', G().T, { dealer: x.customer, big: x.region, date: x.from, kind: 'KOREKSI' }, 'Terapkan perubahan region yang nyangkut' + (x.note ? ' · ' + x.note : ''));
      } catch (err) { (typeof fail === 'function' ? fail : alert)(err); }
      finally { busy = false; load(); }
      return;
    }
    if (t.closest('[data-pqnow]')) {
      if (busy) return; if (!await dsmConfirm('Publikasikan semua perubahan sekarang? Data aktif akan dihitung ulang di belakang layar.')) return;
      busy = true; try { PQ = await rpc('apiPublishNow', G().T); pop = false; draw(); schedule(); } catch (x) { (typeof fail === 'function' ? fail : alert)(x); } finally { busy = false; } return;
    }
    if (t.closest('[data-pqhold]')) {
      if (busy) return; const on = !PQ?.hold; if (!on && PQ.queue.length && !await dsmConfirm('Lepas tahan? ' + PQ.queue.length + ' perubahan akan langsung dipublikasi.')) return;
      busy = true; try { PQ = await rpc('apiPublishHold', G().T, on); draw(); schedule(); } catch (x) { (typeof fail === 'function' ? fail : alert)(x); } finally { busy = false; } return;
    }
    if (pop && !t.closest('#pqTopWrap')) { pop = false; draw(); }
  });
  // mulai setelah aplikasi siap (BOOT terisi), lalu pasang ulang tiap ada render
  let tries = 0;
  (function wait() { if (G().B?.user) { hookRpc(); load(); setInterval(() => { if (PQ) place(); }, 2000); } else if (tries++ < 120) setTimeout(wait, 1000); })();
})();
