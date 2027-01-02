/* Notifikasi khusus & otomatis (Paket 24): panel Kirim / Aturan Otomatis / Riwayat.
   Dipasang di halaman Perangkat (semua role yang punya bawahan) dan di Admin. Memakai helper global (rpc, esc, panel, $, TOKEN). */
(function () {
  'use strict';
  const css = `
.ntW{display:flex;flex-direction:column;gap:12px}
.ntTabs{display:flex;gap:8px;flex-wrap:wrap}.ntTabs button{border:0;border-radius:99px;padding:8px 15px;font:800 12px Inter,system-ui,sans-serif;background:#fff;color:#5a6b80;cursor:pointer;box-shadow:0 2px 8px rgba(99,102,241,.12)}.ntTabs button.on{background:linear-gradient(135deg,#6366f1,#06b6d4)!important;color:#fff!important}
.ntGrid{display:grid;grid-template-columns:minmax(0,1fr) 300px;gap:16px;align-items:start}@media(max-width:860px){.ntGrid{grid-template-columns:1fr}}
.ntLbl{font:800 11px Inter,system-ui,sans-serif;letter-spacing:.06em;text-transform:uppercase;color:#64748b;margin:4px 0}
.ntW .fi,.ntW textarea{width:100%;border:1px solid #cbd5e1;border-radius:10px;padding:8px 10px;font:inherit;background:#fff;box-sizing:border-box}.ntW textarea{min-height:76px;resize:vertical}
.ntChips{display:flex;gap:6px;flex-wrap:wrap}.ntChips button{border:1px solid #cbd5e1;background:#fff;border-radius:99px;padding:6px 12px;font:700 12px Inter,system-ui,sans-serif;color:#475569;cursor:pointer}.ntChips button.on{background:#eef2ff!important;border-color:#6366f1!important;color:#4338ca!important}
.ntMulti{display:flex;gap:6px;align-items:center;flex-wrap:wrap;margin-top:8px}.ntMulti small{font-size:11px;color:#64748b;margin-right:4px}.ntMulti button{border:1px solid #cbd5e1;background:#fff;border-radius:6px;padding:5px 9px;font:700 10px Inter,system-ui,sans-serif;text-transform:uppercase;color:#334155;cursor:pointer}
.ntInfo{background:#ecfeff;border:1px solid #a5f3fc;border-radius:12px;padding:9px 12px;font-size:12.5px;color:#155e75}.ntWarn{background:#fffbeb;border:1px solid #fde68a;border-radius:12px;padding:9px 12px;font-size:12.5px;color:#92400e}.ntBad{background:#fee2e2;border:1px solid #fecaca;border-radius:12px;padding:9px 12px;font-size:12.5px;color:#991b1b}.ntOk{background:#dcfce7;border:1px solid #bbf7d0;border-radius:12px;padding:9px 12px;font-size:12.5px;color:#166534}
.ntW .ntBtn{border:0!important;border-radius:99px!important;padding:9px 16px!important;font:800 13px Inter,system-ui,sans-serif!important;cursor:pointer;background:linear-gradient(135deg,#6366f1,#06b6d4)!important;color:#fff!important;box-shadow:0 4px 12px rgba(99,102,241,.3)}.ntW .ntBtn.g{background:#fff!important;color:#475569!important;border:1px solid #cbd5e1!important;box-shadow:none}.ntBtn:disabled{opacity:.55;cursor:default}
.ntDrop{display:block;border:2px dashed #a5b4fc;border-radius:14px;padding:12px;text-align:center;color:#6366f1;background:#f5f7ff;font-weight:700;cursor:pointer}.ntDrop img{max-width:100%;max-height:120px;border-radius:10px;display:block;margin:6px auto 0}
.ntPh{width:290px;max-width:100%;margin:0 auto;border:8px solid #1e293b;border-radius:28px;background:linear-gradient(#cbd5e1,#e2e8f0);padding:12px 9px;box-sizing:border-box}.ntToast{background:rgba(255,255,255,.96);border-radius:16px;padding:10px 12px;box-shadow:0 6px 18px rgba(15,23,42,.18);display:flex;flex-direction:column;gap:5px;font-size:13px}.ntToast .h{font-size:11px;color:#64748b}.ntToast img{width:100%;max-height:130px;object-fit:cover;border-radius:10px}
.ntRule{display:flex;gap:10px;align-items:center;flex-wrap:wrap;padding:10px;border:1px solid #e2e8f0;border-radius:12px;background:#fff}.ntRule>div{flex:1 1 220px}.ntRule small{display:block;color:#64748b}
.ntPeople{max-height:180px;overflow:auto;border:1px solid #e2e8f0;border-radius:10px;background:#fff;padding:4px 8px}.ntPeople label{display:flex;gap:8px;align-items:center;padding:3px 0;font-size:13px}
.ntTb{width:100%;border-collapse:collapse;font-size:12px;background:#fff;border-radius:8px;overflow:hidden}.ntTb th{background:#E6EBF1;color:#1f2d3d;text-align:left;padding:7px 10px;font:700 11px Inter,system-ui,sans-serif;text-transform:uppercase;white-space:nowrap}.ntTb td{padding:7px 10px;border-top:1px solid #e6ebf1;vertical-align:top}.ntTb td.nw{white-space:nowrap;font-variant-numeric:tabular-nums}.ntTb td small{color:#6b7c8d;font-size:11px}
.ntB{display:inline-block;border-radius:4px;padding:2px 7px;text-transform:uppercase;font:800 10px Inter,system-ui,sans-serif}.ntB.k{background:#ede9fe;color:#5b21b6}.ntB.o{background:#fef3c7;color:#92400e}.ntB.s{background:#dcfce7;color:#166534}.ntB.j{background:#e0f2fe;color:#075985}.ntB.x{background:#e2e8f0;color:#475569}
.ntCards{display:none}.ntCd{border:1px solid #e1e7ee;border-left:4px solid #6663c4;border-radius:8px;padding:9px 10px;margin-bottom:8px;background:#fff}.ntCd.o{border-left-color:#f0a400}.ntCd .r1{display:flex;justify-content:space-between;align-items:center;gap:6px;font-size:11px;color:#6b7c8d}.ntCd .t{font-weight:700;margin:5px 0 2px;font-size:13px}.ntCd .d{font-size:11.5px;color:#5a6b7c;display:-webkit-box;-webkit-line-clamp:2;-webkit-box-orient:vertical;overflow:hidden}.ntCd .m{display:grid;grid-template-columns:repeat(3,1fr);gap:4px;margin-top:8px;background:#f3f6fa;border-radius:6px;padding:6px 8px}.ntCd .m span{display:block;font-size:9.5px;color:#6b7c8d;text-transform:uppercase;font-weight:700}.ntCd .m b{font-size:12px;font-weight:600}.ntW .ntCd .ntSq{width:100%;margin-top:8px;height:30px}
@media(max-width:700px){.ntTb{display:none}.ntCards{display:block}}
.ntChk{display:flex;gap:9px;align-items:flex-start;border:1px solid #c6ced8;border-left:4px solid #f0a400;border-radius:6px;padding:9px;background:#fff;cursor:pointer}.ntChk.n{border-left-color:#c6ced8}.ntChk input{width:18px;height:18px;margin:1px 0 0;flex:0 0 18px}.ntChk b{display:block;font-size:12px;text-transform:uppercase}.ntChk small{display:block;color:#5b6b7c;font-size:11px}
.ntW .ntSq{border:1px solid #c6ced8!important;border-radius:6px!important;background:#fff!important;color:#33475b!important;height:32px;padding:0 10px!important;font:700 11.5px Inter,system-ui,sans-serif!important;text-transform:uppercase;cursor:pointer;box-shadow:none!important}.ntW .ntSq.on{background:#10394e!important;border-color:#10394e!important;color:#fff!important}.ntW .ntSq.red{color:#d2453f!important}
.ntKpi{display:grid;grid-template-columns:repeat(3,1fr);gap:6px}.ntKpi div{background:#e5f6ef;border-radius:8px;text-align:center;padding:8px 2px}.ntKpi b{display:block;font-size:18px;font-variant-numeric:tabular-nums}.ntKpi span{font-size:10px;text-transform:uppercase}
.ntRd{max-height:55vh;overflow:auto;border:1px solid #e6ebf1;border-radius:8px;background:#fff}#ntApp .ntRd table{width:100%;min-width:0!important;border-collapse:collapse;font-size:11px;table-layout:auto}#ntApp .ntRd th,#ntApp .ntRd td{text-align:left;padding:5px 7px;vertical-align:top;border-bottom:1px solid #e6ebf1;white-space:normal}#ntApp .ntRd th{background:#e6ebf1;color:#16222f;position:sticky;top:0;font-weight:700}#ntApp .ntRd tfoot td{background:#e6ebf1;font-weight:700;position:sticky;bottom:0}#ntApp .ntRd small{display:block;color:#64748b;font-size:9.5px}#ntApp .ntRd td.ok{color:#12866a!important}#ntApp .ntRd td.no{color:#d2453f!important}
#ntPop{position:fixed;inset:0;z-index:100000;background:rgba(12,24,36,.55);display:flex;align-items:flex-end;justify-content:center}
#ntPop .box{background:#fff;width:100%;max-width:480px;max-height:90vh;max-height:90dvh;border-radius:14px 14px 0 0;display:flex;flex-direction:column;overflow:hidden;color:#16222f;text-align:left}
#ntPop .h{background:#e6ebf1;border-left:4px solid #f0a400;padding:10px 12px}#ntPop .h b{display:block;font-size:14px;overflow-wrap:anywhere}#ntPop .h small{display:block;color:#5b6b7c;font-size:11px}
#ntPop .c{padding:12px;overflow:auto;flex:1 1 auto;min-height:0}#ntPop .c img{display:block;max-width:100%;max-height:40vh;margin:0 auto 10px;border-radius:8px}#ntPop .c p{margin:0;white-space:pre-wrap;overflow-wrap:anywhere;font-size:13.5px;line-height:1.5}
#ntPop .f{padding:10px 12px calc(10px + env(safe-area-inset-bottom));border-top:1px solid #e6ebf1}#ntPop .f button{display:block;width:100%;height:42px;border:0;border-radius:6px;background:#10394e;color:#fff;font:700 13px Inter,system-ui,sans-serif;cursor:pointer}#ntPop .f button:disabled{opacity:.6}#ntPop .f small{display:block;text-align:center;color:#5b6b7c;font-size:11px;margin-top:6px}
@media(min-width:861px){#ntPop{align-items:center;padding:24px}#ntPop .box{border-radius:14px}}`;
  const st = document.createElement('style'); st.textContent = css; document.head.appendChild(st);

  const E = s => esc(String(s ?? ''));
  const PAGES = { '': 'Tanpa tujuan', beranda: 'Beranda', customer: 'Dealer', brand: 'Brand', tim: 'Tim', kpi: 'KPI', dos: 'DOS', peringkat: 'Peringkat', transaksi: 'Transaksi', analisa: 'Analisa' };
  let NT = null, S = { tab: 'kirim', ttype: 'all', roles: new Set(), regions: new Set(), niks: new Set(), q: '', title: '', body: '', link: 'dos', important: false, when: false, at: '', image: '', imageName: '', popup: true, hp: false, until: '', rd: null, rdf: '', rfR: '', rfS: '', rfP: '', msg: null, busy: false, cnt: null }, HIS = null, timer = null;

  window.ntPanel = async function (v) {
    if (!v || !v.isConnected || v.querySelector('#ntApp')) return;
    let st; try { st = await rpc('apiNotifState', TOKEN); } catch (e) { return; }
    if (!v.isConnected || v.querySelector('#ntApp')) return;
    if (!st.canSend && !st.admin) return;
    NT = st; if (!st.canSend && S.tab === 'kirim') S.tab = 'oto';
    v.insertAdjacentHTML('beforeend', panel('Notifikasi Khusus', '<div id="ntApp" class="ntW"></div>', 'Kirim pesan ke tim dan atur notifikasi otomatis'));
    const box = $('ntApp'); if (!box) return;
    box.onclick = onClick; box.onchange = onChange; box.oninput = onInput;
    draw(); preview();
  };

  function tabs() { const t = []; if (NT.canSend) t.push(['kirim', 'Kirim Notifikasi']); if (NT.admin) t.push(['oto', 'Aturan Otomatis']); t.push(['riw', 'Riwayat']); return t; }
  function draw() {
    const box = $('ntApp'); if (!box || !NT) return;
    box.innerHTML = `<div class="ntTabs">${tabs().map(([k, l]) => `<button type="button" data-nt="${k}" class="${S.tab === k ? 'on' : ''}">${l}</button>`).join('')}</div><div id="ntBody">${S.tab === 'kirim' ? kirim() : S.tab === 'oto' ? oto() : riw()}</div>`;
    if (S.tab === 'riw' && !HIS) loadHis();
    if (S.rd && window.dsmSearchable) [['rfR', 'Cari region'], ['rfS', 'Cari sub region'], ['rfP', 'Cari posisi']].forEach(([i, p]) => { const el = $(i); if (el) window.dsmSearchable(el, p); });
  }
  const tglID = s => String(s || '').replace(/^(\d{4})-(\d{2})-(\d{2})/, (m, y, b, h) => `${+h} ${['Jan', 'Feb', 'Mar', 'Apr', 'Mei', 'Jun', 'Jul', 'Agu', 'Sep', 'Okt', 'Nov', 'Des'][+b - 1]} ${y}`);
  const maxLen = () => S.popup ? 500 : 160;
  const usePush = () => !S.popup || S.hp;
  const startDay = () => (S.when && S.at ? String(S.at).slice(0, 10) : plusDays(0));
  const addDay = (d, n) => { const x = new Date(d + 'T00:00:00'); x.setDate(x.getDate() + n); const p = v => String(v).padStart(2, '0'); return `${x.getFullYear()}-${p(x.getMonth() + 1)}-${p(x.getDate())}`; };
  const untilVal = () => (S.until && S.until >= startDay() ? S.until : startDay());
  const plusDays = n => { const d = new Date(Date.now() + n * 86400000), p = x => String(x).padStart(2, '0'); return `${d.getFullYear()}-${p(d.getMonth() + 1)}-${p(d.getDate())}`; };
  function targetObj() { return S.ttype === 'all' ? { type: 'all' } : S.ttype === 'role' ? { type: 'role', roles: [...S.roles] } : S.ttype === 'region' ? { type: 'region', regions: [...S.regions] } : { type: 'nik', niks: [...S.niks] }; }
  function kirim() {
    const roles = Object.entries(NT.roles), regs = Object.entries(NT.regions);
    const people = NT.people.filter(p => !S.q || (p.nama + ' ' + p.nik + ' ' + p.role).toLowerCase().includes(S.q.toLowerCase())).slice(0, 120);
    const sel = `<div class="ntChips" id="ntSas"><button type="button" data-tt="all" class="${S.ttype === 'all' ? 'on' : ''}">Semua tim saya (${NT.total})</button><button type="button" data-tt="role" class="${S.ttype === 'role' ? 'on' : ''}">Per role</button>${regs.length ? `<button type="button" data-tt="region" class="${S.ttype === 'region' ? 'on' : ''}">Per region</button>` : ''}<button type="button" data-tt="nik" class="${S.ttype === 'nik' ? 'on' : ''}">Orang tertentu</button></div>`;
    const sub = S.ttype === 'role' ? `<div class="ntChips">${roles.map(([r, n]) => `<button type="button" data-role="${E(r)}" class="${S.roles.has(r) ? 'on' : ''}">${S.roles.has(r) ? '✓ ' : ''}${E(r)} (${n})</button>`).join('')}</div>${multiAct('role', roles.length)}`
      : S.ttype === 'region' ? `<div class="ntChips">${regs.map(([r, n]) => `<button type="button" data-region="${E(r)}" class="${S.regions.has(r) ? 'on' : ''}">${S.regions.has(r) ? '✓ ' : ''}${E(r)} (${n})</button>`).join('')}</div>${multiAct('region', regs.length)}`
      : S.ttype === 'nik' ? `<button type="button" class="ppField" data-act="pickppl">${S.niks.size ? `<span class="ppAv">${S.niks.size}</span><span class="ppTx"><b>${S.niks.size} orang dipilih</b><small>${E(NT.people.filter(p => S.niks.has(p.nik)).slice(0, 3).map(p => p.nama).join(', '))}${S.niks.size > 3 ? ' +' + (S.niks.size - 3) : ''}</small></span>` : '<span class="ppPh">Pilih orang…</span>'}<span class="ppCh">▾</span></button>` : '';
    const warns = (usePush() && !NT.pushOn ? '<div class="ntWarn">Notifikasi belum diaktifkan di server (DSM_PUSH_ON). Pesan akan tercatat di riwayat tetapi belum bisa terkirim.</div>' : '') + (S.when && !NT.cronOk ? '<div class="ntWarn">Pengatur jadwal (cron notif_cli.php) belum terdeteksi aktif. Pesan terjadwal baru terkirim setelah cron berjalan.</div>' : '');
    return `<div class="ntGrid"><div class="ntW">
      <div class="ntLbl">Sasaran (sesuai cakupan Anda)</div>${sel}${sub}
      <div class="ntInfo" id="ntCnt">${cntText()}</div>
      <div><div class="ntLbl">Judul</div><input class="fi" id="ntTitle" maxlength="60" value="${E(S.title)}" placeholder="Contoh: Target DOS minggu ini"></div>
      <div><div class="ntLbl">Isi pesan</div><textarea id="ntBody2" maxlength="${maxLen()}" placeholder="Maks. ${maxLen()} karakter">${E(S.body)}</textarea><small id="ntLen">${S.body.length}/${maxLen()}</small></div>
      <div><div class="ntLbl">Gambar (opsional)</div><label class="ntDrop" for="ntFile">${S.image ? '✓ ' + E(S.imageName) + ' · klik untuk ganti' : '+ Pilih gambar (JPG/PNG, otomatis dikecilkan ≤ 1 MB)'}${S.image ? `<img src="${S.image}" alt="">` : ''}</label><input type="file" id="ntFile" accept="image/jpeg,image/png" hidden>${S.image ? '<button type="button" class="ntBtn g" data-act="rmimg" style="margin-top:6px">Hapus gambar</button>' : ''}</div>
      <label class="ntChk"><input type="checkbox" id="ntPopOn" ${S.popup ? 'checked' : ''}><span><b>Tampilkan sebagai popup</b><small>Muncul saat penerima membuka DSM, sampai diklik SUDAH BACA atau lewat tanggal berlaku.</small></span></label>
      ${S.popup ? `<div><div class="ntLbl">Popup berlaku sampai</div><input class="fi" type="date" id="ntUntil" value="${E(untilVal())}" min="${startDay()}"><div class="ntChips" style="margin-top:6px">${[[0, 'Hari ini'], [1, 'Besok'], [3, '3 hari'], [7, '7 hari']].map(([n, l]) => `<button type="button" data-until="${n}" class="${untilVal() === addDay(startDay(), n) ? 'on' : ''}">${l}</button>`).join('')}</div><small>Hari ini = popup hilang sendiri mulai besok, tidak perlu klik HENTIKAN POPUP. Maksimal 90 hari.</small></div>
      <label class="ntChk n"><input type="checkbox" id="ntHp" ${S.hp ? 'checked' : ''}><span><b>Kirim notifikasi HP juga</b><small>Aktif kalau push sudah dinyalakan di server. Isi dipotong 160 karakter.</small></span></label>` : ''}
      ${!usePush() ? '' : `<div><div class="ntLbl">Buka halaman saat diketuk</div><select class="fi" id="ntLink">${Object.entries(PAGES).map(([k, l]) => `<option value="${k}" ${S.link === k ? 'selected' : ''}>${l}</option>`).join('')}</select></div>`}
      <div><div class="ntLbl">Kirim</div><div class="ntChips"><button type="button" data-when="0" class="${!S.when ? 'on' : ''}">Sekarang</button><button type="button" data-when="1" class="${S.when ? 'on' : ''}">Jadwalkan…</button></div>${S.when ? `<input class="fi" type="datetime-local" id="ntAt" value="${E(S.at)}" style="margin-top:6px;max-width:260px">` : ''}</div>
      ${NT.important && usePush() ? `<label class="ntLbl" style="display:flex;gap:8px;align-items:center;text-transform:none;letter-spacing:0"><input type="checkbox" id="ntImp" ${S.important ? 'checked' : ''}> Tandai Penting (menembus jam tenang pengguna)</label>` : ''}
      ${warns}<div id="ntMsg">${S.msg || ''}</div>
      <div class="ntChips"><button type="button" class="ntBtn" data-act="send" ${S.busy ? 'disabled' : ''}>${S.when ? 'Jadwalkan Notifikasi' : 'Kirim Notifikasi'}</button>${usePush() ? `<button type="button" class="ntBtn g" data-act="test" ${S.busy ? 'disabled' : ''}>Kirim tes ke saya</button>` : ''}</div>
    </div><div ${usePush() ? '' : 'hidden'}><div class="ntLbl">Pratinjau HP</div><div class="ntPh"><div class="ntToast"><div class="h"><b>DSM</b> · sekarang</div><b id="ntPT">${E(S.title || 'Judul notifikasi')}</b><span id="ntPB">${E(S.body || 'Isi pesan akan tampil di sini.')}</span>${S.image ? `<img src="${S.image}" alt="">` : ''}</div></div><p class="hint" style="font-size:11.5px;color:#64748b">Gambar besar tampil di Android/Chrome. iPhone hanya menampilkan judul dan isi.</p></div></div>`;
  }
  /* 2026-12-07 sasaran per role / per region boleh lebih dari satu (mockup dsm-notif-multi-role.html) */
  const multiAct = (k, n) => `<div class="ntMulti"><small>Boleh pilih lebih dari satu.</small><button type="button" data-multi="all:${k}">Pilih semua ${k}</button><button type="button" data-multi="clr:${k}">Kosongkan</button></div>`;
  const selTxt = () => { const a = S.ttype === 'role' ? [...S.roles] : S.ttype === 'region' ? [...S.regions] : []; return a.length > 1 ? ` (${a.map(E).join(' + ')})` : ''; };
  function cntText() {
    if (!S.cnt) return 'Memeriksa penerima…';
    if (!usePush()) return `Popup akan muncul untuk <b>${S.cnt.count} orang</b>${selTxt()} saat mereka membuka DSM.`;
    if (S.popup) return `Popup untuk <b>${S.cnt.count} orang</b> · notifikasi HP hanya sampai ke ${S.cnt.active} orang yang sudah mengaktifkan.`;
    return `Akan dikirim ke <b>${S.cnt.count} orang</b> · ${S.cnt.active} sudah mengaktifkan notifikasi, ${S.cnt.count - S.cnt.active} belum (tidak menerima).`;
  }
  function preview() {
    if (S.tab !== 'kirim') return; clearTimeout(timer);
    timer = setTimeout(async () => { try { S.cnt = await rpc('apiNotifPreview', TOKEN, targetObj()); } catch (e) { S.cnt = { count: 0, active: 0 }; } const c = $('ntCnt'); if (c) c.innerHTML = cntText(); }, 250);
  }
  function oto() {
    return `<div class="ntInfo">Aturan otomatis dijalankan pengatur jadwal (cron <code>notif_cli.php</code>) dan hanya terkirim ke orang yang sudah mengaktifkan notifikasi. ${NT.cronOk ? '<b>Cron terdeteksi aktif.</b>' : '<b>Cron belum terdeteksi.</b>'}</div>` + NT.rules.map(r => `<div class="ntRule"><div><b>${E(r.label)}</b><small>${E(r.desc)}</small>${r.lastRun ? `<small>Terakhir jalan: ${E(r.lastRun)}</small>` : ''}</div>${r.freq === 'EVENT' ? '' : `<input class="fi" type="time" style="width:110px" data-rt="${r.key}" value="${E(r.time)}">`}<label style="display:flex;gap:6px;align-items:center;font-weight:700"><input type="checkbox" data-ro="${r.key}" ${r.on ? 'checked' : ''}> Aktif</label><button type="button" class="ntBtn g" data-act="rule" data-key="${r.key}">Simpan</button></div>`).join('') + '<div id="ntMsg"></div>';
  }
  async function loadHis() {
    try { HIS = (await rpc('apiNotifHistory', TOKEN, 60)).rows; } catch (e) { HIS = []; S.msg = `<div class="ntBad">${E(e.message || e)}</div>`; }
    if (S.tab === 'riw') draw();
  }
  function readers() {
    const R = S.rd, base = R.rows, U = a => [...new Set(a.filter(Boolean))].sort();
    const regs = U(base.map(r => r.region)), subs = U(base.filter(r => !S.rfR || r.region === S.rfR).map(r => r.sub)), poss = U(base.map(r => r.role));
    const all = base.filter(r => (!S.rfR || r.region === S.rfR) && (!S.rfS || r.sub === S.rfS) && (!S.rfP || r.role === S.rfP)), done = all.filter(r => r.read).length;
    const list = all.filter(r => !S.rdf || (S.rdf === 'ok') === !!r.read);
    const sel = (id, v, ph, opts) => `<select class="fi" id="${id}" style="height:32px;min-width:170px">${[`<option value="">${ph}</option>`, ...opts.map(o => `<option ${o === v ? 'selected' : ''}>${E(o)}</option>`)].join('')}</select>`;
    const head = all.every(r => r.role === 'SALES') ? 'SALES' : 'NAMA';
    const state = R.stopped ? 'popup dihentikan' : R.until < plusDays(0) ? 'sudah berakhir ' + tglID(R.until) : 'berlaku s/d ' + tglID(R.until);
    return `<div class="ntW"><div class="ntChips"><button type="button" class="ntSq" data-act="rdback">&#8249; Riwayat</button></div>
      <div data-nolabel><b>${E(R.title)}</b><small style="display:block;color:#64748b">${R.status === 'JADWAL' ? 'Dijadwalkan' : 'Dikirim'} ${E(tglID(R.at))} · ${E(state)}</small></div>
      <div class="ntKpi"><div><b>${all.length}</b><span>Penerima</span></div><div><b style="color:#12866a">${done}</b><span>Sudah baca</span></div><div><b style="color:#d2453f">${all.length - done}</b><span>Belum baca</span></div></div>
      <div class="ntChips" data-nolabel style="flex-wrap:wrap;gap:6px">${sel('rfR', S.rfR, 'Semua Region', regs)}${sel('rfS', S.rfS, 'Semua Sub Region', subs)}${sel('rfP', S.rfP, 'Semua Posisi', poss)}${S.rfR || S.rfS || S.rfP ? '<button type="button" class="ntSq" data-act="rfreset">RESET</button>' : ''}</div>
      <div class="ntChips">${[['', 'Semua'], ['no', 'Belum baca'], ['ok', 'Sudah baca']].map(([k, l]) => `<button type="button" class="ntSq ${S.rdf === k ? 'on' : ''}" data-act="rdf" data-key="${k}">${l}</button>`).join('')}</div>
      <div class="ntRd"><table><thead><tr><th>${head}</th><th>ASM</th><th>STATUS</th></tr></thead><tbody>${list.map(r => `<tr><td>${E(r.nama)}<small>${E([r.role, r.region, r.sub !== r.region ? r.sub : ''].filter(Boolean).join(' · '))}</small></td><td>${E(r.asm || '-')}</td><td class="${r.read ? 'ok' : 'no'}">${r.read ? 'SUDAH BACA<small>' + E(tglID(r.read)) + '</small>' : 'BELUM BACA'}</td></tr>`).join('') || '<tr><td colspan="3">Tidak ada.</td></tr>'}</tbody><tfoot><tr><td colspan="2">TOTAL SUDAH BACA</td><td>${done} dari ${all.length}</td></tr></tfoot></table></div>
      ${!R.stopped && R.until >= plusDays(0) ? `<button type="button" class="ntSq red" data-act="rdstop">Hentikan popup</button>` : ''}<div id="ntMsg">${S.msg || ''}</div></div>`;
  }
  function riw() {
    if (S.rd) return readers();
    if (!HIS) return '<p class="v6load">Memuat riwayat…</p>';
    const badge = r => r.status === 'JADWAL' ? '<span class="ntB j">JADWAL ' + E(r.sendAt) + '</span>' : r.status === 'BATAL' ? '<span class="ntB x">BATAL</span>' : r.status === 'MENGIRIM' ? '<span class="ntB j">MENGIRIM</span>' : '<span class="ntB s">TERKIRIM</span>';
    const jenis = r => (r.kind === 'KHUSUS' ? '<span class="ntB k">KHUSUS</span>' : '<span class="ntB o">OTOMATIS</span>') + ' ' + badge(r);
    const terkirim = r => (r.popup && !r.push ? 'Popup' : r.sent + '/' + r.recipients);
    const bodyTxt = r => E(r.body.length > 90 ? r.body.slice(0, 90) + '…' : r.body);
    const readBtn = r => (r.popup && r.status === 'TERKIRIM' ? `<button type="button" class="ntSq" data-act="readers" data-id="${r.id}">Sudah baca ${r.dibaca}/${r.recipients}</button>` : '') + (r.popup && r.kind === 'KHUSUS' ? ` <button type="button" class="ntSq" data-act="pview" data-id="${r.id}" style="border-color:#1E5FB8;color:#1E5FB8;background:#eef4fb">Lihat tampilan</button>` : '');
    const cancelBtn = r => (r.status === 'JADWAL' ? `<button type="button" class="ntSq" data-act="cancel" data-id="${r.id}">Batalkan</button>` : '');
    const cards = HIS.map(r => `<div class="ntCd ${r.kind === 'KHUSUS' ? '' : 'o'}"><div class="r1"><span>${E(r.at.slice(0, 16))}</span><span>${jenis(r)}</span></div><div class="t">${E(r.title)}</div><div class="d">${bodyTxt(r)}</div><div class="m"><div><span>Pengirim</span><b>${E(r.sender)}</b></div><div><span>Terkirim</span><b>${terkirim(r)}</b></div><div><span>Dibuka</span><b>${r.opened}</b></div></div>${readBtn(r)}${cancelBtn(r)}</div>`).join('') || '<p>Belum ada notifikasi.</p>';
    return `<table class="ntTb"><thead><tr><th>Waktu</th><th>Judul</th><th>Pengirim</th><th>Terkirim</th><th>Dibuka</th><th>Jenis</th><th></th></tr></thead><tbody>${HIS.map(r => `<tr><td class="nw">${E(r.at.slice(0, 16))}</td><td data-nolabel style="min-width:260px"><b>${E(r.title)}</b><small style="display:block;margin-top:2px">${bodyTxt(r)}</small>${readBtn(r) ? `<div style="margin-top:5px">${readBtn(r)}</div>` : ''}</td><td>${E(r.sender)}</td><td class="nw">${terkirim(r)}</td><td>${r.opened}</td><td>${jenis(r)}</td><td>${cancelBtn(r)}</td></tr>`).join('') || '<tr><td colspan="7">Belum ada notifikasi.</td></tr>'}</tbody></table><div class="ntCards">${cards}</div><div id="ntMsg">${S.msg || ''}</div>`;
  }
  const flash = (h, bad) => { S.msg = h ? `<div class="${bad ? 'ntBad' : 'ntOk'}">${h}</div>` : ''; const m = $('ntMsg'); if (m) m.innerHTML = S.msg; };
  function atFmt() { return S.at ? S.at.replace('T', ' ') : ''; }

  function shrink(file) {
    return new Promise((res, rej) => {
      const fr = new FileReader(); fr.onerror = () => rej(new Error('Gagal membaca gambar.'));
      fr.onload = () => { const im = new Image(); im.onerror = () => rej(new Error('File bukan gambar yang valid.')); im.onload = () => {
        let w = im.width, h = im.height; const mx = 1200; if (w > mx) { h = Math.round(h * mx / w); w = mx; }
        const c = document.createElement('canvas'); c.width = w; c.height = h; const x = c.getContext('2d'); x.fillStyle = '#fff'; x.fillRect(0, 0, w, h); x.drawImage(im, 0, 0, w, h);
        let q = 0.88, d = c.toDataURL('image/jpeg', q); while (d.length > 1300000 && q > 0.4) { q -= 0.1; d = c.toDataURL('image/jpeg', q); }
        if (d.length > 1300000) return rej(new Error('Gambar masih terlalu besar. Pilih gambar lain.')); res(d); }; im.src = fr.result; };
      fr.readAsDataURL(file);
    });
  }
  function payload() { return { title: S.title.trim(), body: S.body.trim(), popup: S.popup, push: S.hp, until: S.popup ? untilVal() : '', link: usePush() ? S.link : '', important: usePush() && S.important, image: S.image || '', target: targetObj(), sendAt: S.when ? atFmt() : '' }; }

  async function onClick(e) {
    const t = e.target; if (!$('ntApp') || !$('ntApp').contains(t)) return;
    const pv = t.closest('[data-act="pview"]'); if (pv) { const m = (HIS || []).find(x => String(x.id) === pv.dataset.id); if (m) popPreview(m); return; }
    const tab = t.closest('[data-nt]'); if (tab) { S.tab = tab.dataset.nt; S.msg = null; S.rd = null; if (S.tab === 'riw') HIS = null; draw(); preview(); return; }
    const tt = t.closest('[data-tt]'); if (tt) { S.ttype = tt.dataset.tt; S.cnt = null; draw(); preview(); return; }
    const mu = t.closest('[data-multi]'); if (mu) { const [ac, k] = mu.dataset.multi.split(':'), set = k === 'role' ? S.roles : S.regions; set.clear(); if (ac === 'all') Object.keys(k === 'role' ? NT.roles : NT.regions).forEach(x => set.add(x)); S.cnt = null; draw(); preview(); return; }
    const ro = t.closest('[data-role]'); if (ro) { const v = ro.dataset.role; S.roles.has(v) ? S.roles.delete(v) : S.roles.add(v); S.cnt = null; draw(); preview(); return; }
    const rg = t.closest('[data-region]'); if (rg) { const v = rg.dataset.region; S.regions.has(v) ? S.regions.delete(v) : S.regions.add(v); S.cnt = null; draw(); preview(); return; }
    const un = t.closest('[data-until]'); if (un) { S.until = addDay(startDay(), +un.dataset.until); draw(); return; }
    const wh = t.closest('[data-when]'); if (wh) { S.when = wh.dataset.when === '1'; if (S.when && !S.at) { const d = new Date(Date.now() + 3600000); d.setMinutes(0, 0, 0); const p = n => String(n).padStart(2, '0'); S.at = `${d.getFullYear()}-${p(d.getMonth() + 1)}-${p(d.getDate())}T${p(d.getHours())}:00`; } draw(); return; }
    const b = t.closest('[data-act]'); if (!b) return; const a = b.dataset.act;
    try {
      if (a === 'rmimg') { S.image = ''; S.imageName = ''; draw(); }
      else if (a === 'pickppl') { try { window.dsmPersonCss && window.dsmPersonCss(); } catch (er) {} if (window.dsmPersonSheet) window.dsmPersonSheet({ title: 'Pilih penerima', multi: true, items: NT.people.map(p => ({ value: p.nik, nik: p.nik, nama: p.nama, role: p.role, region: p.region || '' })), selected: [...S.niks], done: v => { S.niks = new Set(v); S.cnt = null; draw(); preview(); } }); }
      else if (a === 'send') {
        const p = payload(); if (!p.title) return flash('Judul wajib diisi.', true); if (!p.body) return flash('Isi pesan wajib diisi.', true);
        if (S.ttype === 'role' && !S.roles.size) return flash('Pilih minimal satu role sasaran.', true); if (S.ttype === 'region' && !S.regions.size) return flash('Pilih minimal satu region sasaran.', true); if (S.ttype === 'nik' && !S.niks.size) return flash('Pilih minimal satu orang.', true);
        if (S.when && !S.at) return flash('Isi tanggal dan jam jadwal.', true);
        if (p.body.length > maxLen()) return flash('Tanpa popup, isi pesan maksimal 160 karakter.', true);
        S.busy = true; flash('Mengirim…'); b.disabled = true;
        const r = await rpc('apiNotifSend', TOKEN, p); S.busy = false; HIS = null;
        const done = r.status === 'JADWAL' ? `Dijadwalkan ${E(r.sendAt)} untuk ${r.recipients} orang.` : r.popup && !r.push ? `Popup terkirim ke ${r.recipients} orang. Muncul saat mereka membuka DSM.` : `Selesai: ${r.sent} dari ${r.recipients} penerima menerima notifikasi${r.pushOn ? '' : ' (notifikasi server belum aktif)'}.`;
        S.title = ''; S.body = ''; S.image = ''; S.imageName = ''; S.important = false; S.when = false; S.until = ''; S.msg = `<div class="ntOk">${done}</div>`; draw(); preview();
      }
      else if (a === 'test') { S.busy = true; b.disabled = true; const r = await rpc('apiNotifTest', TOKEN, { title: S.title, body: S.body, link: S.link, image: S.image || '' }); S.busy = false; draw(); flash(E(r.hasil)); }
      else if (a === 'cancel') { await rpc('apiNotifCancel', TOKEN, +b.dataset.id); HIS = null; await loadHis(); flash('Jadwal dibatalkan.'); }
      else if (a === 'readers') { b.disabled = true; b.textContent = 'Memuat…'; const id = +b.dataset.id; const r = await rpc('apiNotifReaders', TOKEN, id); S.rd = Object.assign({ id }, r); S.rdf = ''; S.rfR = S.rfS = S.rfP = ''; S.msg = null; draw(); }
      else if (a === 'rdback') { S.rd = null; S.msg = null; draw(); }
      else if (a === 'rdf') { S.rdf = b.dataset.key; draw(); }
      else if (a === 'rfreset') { S.rfR = S.rfS = S.rfP = ''; draw(); }
      else if (a === 'rdstop') { if (!await dsmConfirm('Hentikan popup ini? Yang belum membaca tidak akan melihatnya lagi.')) return; b.disabled = true; await rpc('apiNotifPopupStop', TOKEN, S.rd.id); S.rd.stopped = true; HIS = null; draw(); flash('Popup dihentikan.'); loadHis(); }
      else if (a === 'rule') {
        const k = b.dataset.key, on = !!$('ntApp').querySelector(`[data-ro="${k}"]`).checked, tm = $('ntApp').querySelector(`[data-rt="${k}"]`); await rpc('apiNotifRuleSave', TOKEN, k, on, tm ? tm.value : '');
        NT = await rpc('apiNotifState', TOKEN); draw(); flash('Aturan tersimpan.');
      }
    } catch (err) { S.busy = false; draw(); flash(E(err.message || err), true); }
  }
  async function onChange(e) {
    const t = e.target;
    if (t.id === 'ntFile') { const f = t.files && t.files[0]; if (!f) return; try { S.image = await shrink(f); S.imageName = f.name; draw(); } catch (err) { flash(E(err.message || err), true); } return; }
    if (t.id === 'ntLink') S.link = t.value; if (t.id === 'ntAt') S.at = t.value; if (t.id === 'ntImp') S.important = t.checked;
    if (t.id === 'ntUntil') S.until = t.value;
    if (t.id === 'rfR' || t.id === 'rfS' || t.id === 'rfP') { const y = scrollY; if (t.id === 'rfR') { S.rfR = t.value; S.rfS = ''; } else if (t.id === 'rfS') S.rfS = t.value; else S.rfP = t.value; draw(); scrollTo(0, y); return; }
    if (t.id === 'ntPopOn' || t.id === 'ntHp') { if (t.id === 'ntPopOn') S.popup = t.checked; else S.hp = t.checked; S.msg = null; draw(); return; }
    if (t.dataset.nik) { t.checked ? S.niks.add(t.dataset.nik) : S.niks.delete(t.dataset.nik); S.cnt = null; const c = $('ntCnt'); if (c) c.innerHTML = cntText(); preview(); }
  }
  function onInput(e) {
    const t = e.target;
    if (t.id === 'ntTitle') { S.title = t.value; const p = $('ntPT'); if (p) p.textContent = t.value || 'Judul notifikasi'; }
    else if (t.id === 'ntBody2') { S.body = t.value; const p = $('ntPB'); if (p) p.textContent = t.value || 'Isi pesan akan tampil di sini.'; const l = $('ntLen'); if (l) l.textContent = t.value.length + '/' + maxLen(); }
    else if (t.id === 'ntQ') { S.q = t.value; const pos = t.selectionStart; draw(); const n = $('ntQ'); if (n) { n.focus(); n.setSelectionRange(pos, pos); } }
  }

  /* Popup di dalam aplikasi: dicek saat aplikasi dibuka dan saat kembali ke aplikasi. */
  let popQ = [], popToken = '', popAt = 0;
  const popClose = () => { const o = document.getElementById('ntPop'); if (o) o.remove(); };
  /* Satu sumber tampilan popup: dipakai penerima dan pratinjau di Riwayat (9 Des 2026). */
  function popHtml(m, n, pv) { return `<div class="box" role="dialog" aria-modal="true" aria-labelledby="ntPopT" data-nolabel>${pv ? '<div style="background:#fff7e0;color:#7a4b00;font-size:10.5px;font-weight:700;padding:6px 14px">PRATINJAU · tampilan penerima (tidak tercatat dibaca)</div>' : ''}<div class="h"><b id="ntPopT">${E(m.title)}</b><small>Dari ${E(m.sender)} · ${E(tglID(m.at))}${n > 1 ? ' · 1 dari ' + n : ''}</small></div><div class="c">${m.image ? `<img src="notif_img.php?f=${encodeURIComponent(m.image)}" alt="">` : ''}<p>${E(m.body)}</p></div><div class="f"><button type="button">SUDAH BACA</button><small>${pv ? 'Pratinjau: klik tombol untuk menutup.' : 'Kalau aplikasi ditutup tanpa klik, popup muncul lagi.'}</small></div></div>`; }
  function popPreview(m) { popClose(); const o = document.createElement('div'); o.id = 'ntPop'; o.innerHTML = popHtml(m, 1, true); document.body.appendChild(o); o.querySelector('button').onclick = popClose; o.addEventListener('click', e => { if (e.target === o) popClose(); }); }
  function popShow() {
    popClose(); const m = popQ[0]; if (!m || popToken !== TOKEN) return;
    const o = document.createElement('div'); o.id = 'ntPop';
    o.innerHTML = popHtml(m, popQ.length);
    document.body.appendChild(o);
    const btn = o.querySelector('button');
    btn.onclick = async () => {
      btn.disabled = true; btn.textContent = 'MENYIMPAN…';
      try { await rpc('apiNotifPopupRead', popToken, m.id); popQ.shift(); window.dsmRasa?.lencana(popQ.length); popShow(); }
      catch (e) { btn.disabled = false; btn.textContent = 'SUDAH BACA'; o.querySelector('.f small').textContent = 'Gagal menyimpan, coba lagi. ' + (e.message || ''); }
    };
  }
  window.ntPopupCheck = async function () {
    if (!TOKEN) return;
    const token = TOKEN; popAt = Date.now();
    let r; try { r = await rpc('apiNotifPopups', token); } catch (e) { return; }
    if (token !== TOKEN) return;
    popQ = r.rows || []; popToken = token; window.dsmRasa?.lencana(popQ.length); popShow();
  };
  document.addEventListener('visibilitychange', () => { if (document.visibilityState === 'visible' && popToken && popToken === TOKEN && !document.getElementById('ntPop') && Date.now() - popAt > 300000) window.ntPopupCheck(); });
})();
