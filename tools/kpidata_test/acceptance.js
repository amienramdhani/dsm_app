/* Skenario Tests.gs (Apps Script) yang diarahkan ke server PHP. Perbedaan yang disengaja: akses (masuk.js), migrasi Google Sheets (dihapus), bobot per bulan (cfg.save). */
function runAll_() {
  var R = [], at = function (iso) { APP.clock = new Date(iso); };
  var WIB = function (s) { return new Date(s.replace(' ', 'T') + ':00+07:00'); };      // 'YYYY-MM-DD HH:mm' WIB → Date
  at(WIB('2026-11-11 17:00'));
  function T(id, name, fn) { try { fn(); R.push({ id: id, name: name, ok: true }); } catch (e) { R.push({ id: id, name: name, ok: false, err: String(e && e.message || e) }); } }
  function eq(a, b, m) { if (JSON.stringify(a) !== JSON.stringify(b)) throw new Error((m || 'nilai') + ': diharapkan ' + JSON.stringify(b) + ' tapi ' + JSON.stringify(a)); }
  function yes(c, m) { if (!c) throw new Error(m || 'kondisi harus benar'); }
  function ok(tok, action, p) { var r = api(tok, action, p || {}); if (!r.ok) throw new Error(action + ' gagal: ' + r.error); return r.data; }
  function no(tok, action, p, code) { var r = api(tok, action, p || {}); if (r.ok) throw new Error(action + ' seharusnya DITOLAK'); if (code && r.code !== code) throw new Error(action + ' ditolak dengan kode ' + r.code + ', harapan ' + code + ' (' + r.error + ')'); return r; }
  function mkUser(name, role, nominal) { var u = Db.insert('USERS', { id: newId('u'), name: name, email: '', role: role, active: true, joined: '2026-11-01', token: newToken(), nominal: !!nominal, last: '' }); return u; }
  function load(tok, month) { return ok(tok, 'load', { month: month || '2026-11' }); }
  function st(tok, month, extra) { var d = load(tok, month), now = nowIso(); var s = { nokpi: d.nokpi || [], tasks: d.tasks, checkins: d.checkins, leaves: d.leaves, holidays: d.holidays, incentives: d.incentives, miles: d.miles, feats: d.feats, weights: d.weights || { rep: 40, inc: 35, dsm: 25 }, cfg: d.cfg, policy: d.policy, today: now.slice(0, 10), hm: now.slice(11, 16), month: d.month }; return s; }
  function b64(txt) { return Utilities.base64Encode(Utilities.newBlob(txt, 'text/plain', 'x.txt').getBytes()); }

  // ---- fixture ----
  Db.insert('KPI_CONFIG', { id: newId('k'), from: '2000-01', to: '', wr: 40, wi: 35, wd: 25, policy: null, status: 'Aktif', by: 'test' });
  var adm = mkUser('Ary', 'admin', true), v1 = mkUser('Atasan', 'viewer', true), v2 = mkUser('Atasan2', 'viewer', false), A = mkUser('Rizal', 'member'), B = mkUser('Dina', 'member');
  var sch5 = { type: 'dow', days: [1, 2, 3, 4, 5] };
  var taskA, cinA;

  T('AC-01', 'Master Report ST Senin–Jumat cutoff 09:00 → muncul hanya di hari kerja', function () {
    var r = ok(A.token, 'task.save', { name: 'Report ST', cat: 'Harian', cutoff: '09:00', from: '2026-11-01', sch: { type: 'dow', days: [1, 2, 3, 4, 5] } });
    taskA = r.id; var s = st(A.token); var t = s.tasks.filter(function (x) { return x.id === taskA; })[0];
    yes(t, 'task tidak muncul'); eq(t.owner, A.id, 'owner dari server, bukan payload');
    D().dates('2026-11').forEach(function (d) { var wd = D().dow(d); eq(D().sched(s, t, d), wd >= 1 && wd <= 5, 'jadwal ' + d); });
  });
  T('AC-02', 'Centang 11 Nov 17:00 → checked_at=17:00, actual default 17:00', function () {
    var r = ok(A.token, 'checkin.add', { taskId: taskA, date: '2026-11-11' }); cinA = r.checkin.id;
    eq(r.checkin.checkedAt, '2026-11-11T17:00:00'); eq(r.checkin.actualAt, '2026-11-11T17:00'); eq(r.checkin.owner, A.id);
  });
  T('AC-03', 'Ubah jam aktual 08:15 → checked_at tetap, ada audit before/after/actor/waktu', function () {
    ok(A.token, 'checkin.update', { id: cinA, actualAt: '2026-11-11T08:15', reason: 'Dikirim pagi', cmp: false, err: false, rev: false, note: '' });
    var c = Db.get('ROUTINE_CHECKINS', cinA); eq(c.checkedAt, '2026-11-11T17:00:00', 'checked_at harus tetap'); eq(c.actualAt, '2026-11-11T08:15'); yes(c.edited, 'flag edited'); eq(c.hist.length, 1);
    var a = Db.all('AUDIT_LOG').filter(function (x) { return x.eid === cinA && x.act === 'Ubah jam aktual'; })[0]; yes(a, 'audit tidak ada');
    eq(a.before.actualAt, '2026-11-11T17:00'); eq(a.after.actualAt, '2026-11-11T08:15'); eq(a.byId, A.id); yes(a.at.length === 19, 'timestamp server');
    ok(A.token, 'checkin.update', { id: cinA, actualAt: '2026-11-11T08:15', note: 'catatan saja' });  // jam sama → tanpa alasan juga boleh
  });
  T('AC-03b', 'Jam aktual masa depan / kosong ditolak; alasan opsional', function () {
    no(A.token, 'checkin.update', { id: cinA, actualAt: '2026-11-11T17:30' }); no(A.token, 'checkin.update', { id: cinA, actualAt: '' });
    ok(A.token, 'checkin.update', { id: cinA, actualAt: '2026-11-11T08:20' }); ok(A.token, 'checkin.update', { id: cinA, actualAt: '2026-11-11T08:15' });
  });
  T('AC-04', 'Tepat waktu dinilai dari jam aktual 08:15 (cutoff 09:00) + tanda input susulan', function () {
    var s = st(A.token), c = s.checkins.filter(function (x) { return x.id === cinA; })[0];
    eq(D().stat(s, c), 'ok'); yes(D().susulan(c), 'harus ditandai input susulan');
  });
  T('AC-05', 'Detail tanggal: data jam aktual, jam checklist, status tersedia untuk UI', function () {
    var s = st(A.token), c = D().cin(s, taskA, '2026-11-11'); yes(c.actualAt && c.checkedAt && D().cutoffAt(s.tasks[0], '2026-11-11') === '09:00');
  });
  T('AC-06', 'Checklist ganda pada task+tanggal sama ditolak (satu aktif)', function () {
    no(A.token, 'checkin.add', { taskId: taskA, date: '2026-11-11' }, 'DUP');
    eq(Db.all('ROUTINE_CHECKINS').filter(function (c) { return c.task === taskA && c.date === '2026-11-11' && !c.void; }).length, 1);
  });
  T('AC-08', 'Anggota B tak bisa baca/ubah data A lewat payload', function () {
    no(B.token, 'checkin.add', { taskId: taskA, date: '2026-11-10' }, 'FORBID'); no(B.token, 'checkin.update', { id: cinA, actualAt: '2026-11-11T08:00' }, 'FORBID');
    no(B.token, 'checkin.void', { id: cinA }, 'FORBID'); no(B.token, 'task.save', { id: taskA, name: 'x', cat: 'Harian', cutoff: '09:00', from: '2026-11-01', sch: sch5 }, 'FORBID');
    var d = load(B.token); eq(d.tasks.length, 0); eq(d.checkins.length, 0); eq(d.leaves.length, 0); eq(d.incentives.length, 0); eq(d.audit.length, 0);
    var r = ok(B.token, 'task.save', { owner: A.id, name: 'Punya B', cat: 'Harian', cutoff: '09:00', from: '2026-11-01', sch: sch5 });   // owner dari payload DIABAIKAN
    eq(Db.get('TASK_MASTER', r.id).owner, B.id, 'owner harus B');
  });
  T('AC-09', 'Total bertambah 1 saat centang; uncheck mengembalikan + audit (alasan opsional)', function () {
    var n0 = load(A.token).checkins.length; var r = ok(A.token, 'checkin.add', { taskId: taskA, date: '2026-11-10' }); eq(load(A.token).checkins.length, n0 + 1);
    ok(A.token, 'checkin.void', { id: r.checkin.id }); eq(load(A.token).checkins.length, n0);
    var a = Db.all('AUDIT_LOG').filter(function (x) { return x.eid === r.checkin.id && x.act === 'Void'; })[0]; yes(a, 'audit void'); yes(Db.get('ROUTINE_CHECKINS', r.checkin.id).void, 'baris tetap ada (void)');
    ok(A.token, 'checkin.add', { taskId: taskA, date: '2026-11-10' });   // centang ulang = record aktif baru, riwayat lama tetap
    eq(Db.all('ROUTINE_CHECKINS').filter(function (c) { return c.task === taskA && c.date === '2026-11-10'; }).length, 2);
  });
  T('AC-05b', 'Tidak bisa centang tanggal depan / non-jadwal (Sabtu 14 Nov... & 12 Nov belum datang)', function () {
    no(A.token, 'checkin.add', { taskId: taskA, date: '2026-11-12' }); no(A.token, 'checkin.add', { taskId: taskA, date: '2026-11-08' });
  });
  var rutinBefore;
  T('AC-10', 'Task Tambahan hanya di tab Task Tambahan, bukan baris matriks', function () {
    rutinBefore = { tasks: load(A.token).tasks.length, cins: load(A.token).checkins.filter(function (c) { return c.date === '2026-11-11'; }).length, rep: D().repStats(st(A.token), null), kpi: D().kpi(st(adm.token)).total };
    var r = ok(A.token, 'extra.save', { date: '2026-11-11', title: 'Monitoring Promo', status: 'Proses', prio: 'High' });
    var d = load(A.token); eq(d.extras.length, 1); eq(d.tasks.length, rutinBefore.tasks, 'tidak boleh jadi master'); window_ = r;
  });
  var window_;
  T('AC-11', 'TOTAL matriks & titik grafik rutin 11 Nov tidak berubah oleh Task Tambahan', function () {
    eq(load(A.token).checkins.filter(function (c) { return c.date === '2026-11-11'; }).length, rutinBefore.cins);
  });
  T('AC-12', 'Numerator/denominator KPI Reporting tidak berubah', function () { eq(D().repStats(st(A.token), null), rutinBefore.rep); });
  T('AC-13', 'Task Tambahan bisa diberi status, jam selesai, catatan, lampiran', function () {
    ok(A.token, 'extra.save', { id: window_.id, date: '2026-11-11', title: 'Monitoring Promo', status: 'Selesai', doneAt: '2026-11-11T15:10', prio: 'High', note: 'ok' });
    var x = Db.get('EXTRA_TASKS', window_.id); eq(x.status, 'Selesai'); eq(x.doneAt, '2026-11-11T15:10'); eq(x.note, 'ok');
    no(A.token, 'extra.save', { id: window_.id, date: '2026-11-11', title: 'x', status: 'Selesai', doneAt: '2026-11-11T18:00' });
    ok(A.token, 'att.upload', { et: 'extra', eid: window_.id, name: 'bukti.txt', b64: b64('bukti') });
    no(B.token, 'att.upload', { et: 'extra', eid: window_.id, name: 'x.txt', b64: b64('x') }, 'FORBID');
  });
  T('AC-14', 'Master rutin bernama sama dengan task tambahan: histori tambahan tetap terpisah', function () {
    ok(A.token, 'task.save', { name: 'Monitoring Promo', cat: 'Reguler', cutoff: '12:00', from: '2026-11-11', sch: { type: 'dow', days: [3] } });
    var d = load(A.token); eq(d.extras.length, 1); eq(d.extras[0].title, 'Monitoring Promo'); eq(d.checkins.filter(function (c) { return c.task !== taskA; }).length, 0);
  });
  T('AC-07', 'Nonaktifkan master mulai tanggal depan tidak menghapus histori; jadwal ber-versi', function () {
    var r = ok(A.token, 'task.save', { id: taskA, name: 'Report ST', cat: 'Harian', cutoff: '09:00', from: '2026-11-01', sch: sch5, status: 'Nonaktif', to: '2026-11-20' });
    var s = st(A.token), t = s.tasks.filter(function (x) { return x.id === taskA; })[0];
    eq(D().sched(s, t, '2026-11-10'), true); eq(D().sched(s, t, '2026-11-20'), true); eq(D().sched(s, t, '2026-11-23'), false); eq(D().cin(s, taskA, '2026-11-11').id, cinA);
    ok(A.token, 'task.save', { id: taskA, name: 'Report ST', cat: 'Harian', cutoff: '09:00', from: '2026-11-01', sch: sch5, status: 'Aktif', to: '' });
    // ubah cutoff berlaku 2026-11-16 → hari lampau tetap memakai 09:00
    ok(A.token, 'task.save', { id: taskA, name: 'Report ST', cat: 'Harian', cutoff: '07:30', from: '2026-11-01', sch: sch5, effFrom: '2026-11-16' });
    var s2 = st(A.token), t2 = s2.tasks.filter(function (x) { return x.id === taskA; })[0];
    eq(D().cutoffAt(t2, '2026-11-11'), '09:00', 'histori'); eq(D().cutoffAt(t2, '2026-11-17'), '07:30', 'ke depan'); eq(Db.all('TASK_MASTER_VERSIONS').filter(function (v) { return v.task === taskA; }).length, 2);
    ok(A.token, 'task.save', { id: taskA, name: 'Report ST', cat: 'Harian', cutoff: '09:00', from: '2026-11-01', sch: sch5, effFrom: '2026-11-16' }); // kembalikan
  });
  T('AC-15/16', 'Cuti 12–13 Nov: Pending tetap wajib; setelah Disetujui tampil CT & denominator turun', function () {
    at(WIB('2026-11-14 18:00'));
    var base = D().repStats(st(A.token), [A.id]);
    var l = ok(A.token, 'leave.submit', { type: 'Cuti', from: '2026-11-12', to: '2026-11-13', reason: 'Acara' });
    eq(Db.get('LEAVE_REQUESTS', l.id).status, 'Pending'); var pend = D().repStats(st(A.token), [A.id]); eq(pend.el, base.el, 'pending tidak mengurangi'); eq(pend.skip, base.skip);
    no(A.token, 'leave.review', { id: l.id, status: 'Disetujui' }, 'FORBID');
    ok(adm.token, 'leave.review', { id: l.id, status: 'Disetujui', note: 'oke' });
    var s = st(A.token), after = D().repStats(s, [A.id]); eq(after.el, base.el - 2, 'denominator -2'); eq(after.skip, base.skip + 2); eq(after.miss, base.miss - 2, 'bukan terlewat');
    eq(D().leaveOn(s, A.id, '2026-11-12', true).type, 'Cuti'); var lv = Db.get('LEAVE_REQUESTS', l.id); eq(lv.reviewerId, adm.id); yes(lv.reviewedAt);
    window_ = l;
  });
  T('AC-17', 'Izin ditolak tidak mengurangi denominator; ada reviewer & audit; tarik hanya saat Pending', function () {
    var base = D().repStats(st(A.token), [A.id]);
    var l = ok(A.token, 'leave.submit', { type: 'Izin', from: '2026-11-09', to: '2026-11-09', reason: 'Bank' }); ok(adm.token, 'leave.review', { id: l.id, status: 'Ditolak', note: 'Tidak bisa' });
    eq(D().repStats(st(A.token), [A.id]).el, base.el); yes(Db.all('AUDIT_LOG').some(function (a) { return a.eid === l.id && a.act === 'Ditolak' && a.byId === adm.id; }));
    no(A.token, 'leave.cancel', { id: l.id }); no(A.token, 'leave.submit', { type: 'Cuti', from: '2026-11-13', to: '2026-11-15', reason: 'tabrakan' });
    var l2 = ok(A.token, 'leave.submit', { type: 'Izin', from: '2026-11-25', to: '2026-11-25', reason: 'x' }); ok(A.token, 'leave.cancel', { id: l2.id }); eq(Db.get('LEAVE_REQUESTS', l2.id).status, 'Dibatalkan');
    no(B.token, 'leave.cancel', { id: l2.id });
  });
  at(WIB('2026-11-11 17:00'));
  var incW;
  T('AC-18', 'Insentif weekly 2.500.000 + dua file bukti tersimpan & bisa dibuka Admin', function () {
    incW = ok(adm.token, 'inc.save', { type: 'Weekly', label: 'Week 2 Nov', pm: '2026-11', amt: 2500000, calcDue: '2026-11-09', calcAt: '2026-11-09', payDue: '2026-11-11', paidAt: '2026-11-11', rev: 0, status: 'Cair' });
    var f1 = ok(adm.token, 'att.upload', { et: 'incentive', eid: incW.id, name: 'hitung.txt', b64: b64('isi-1') }), f2 = ok(adm.token, 'att.upload', { et: 'incentive', eid: incW.id, name: 'approval.pdf', b64: b64('isi-2') });
    var g = ok(adm.token, 'att.get', { id: f1.id }); eq(Utilities.newBlob(Utilities.base64Decode(g.b64)).getDataAsString(), 'isi-1'); eq(g.name, 'hitung.txt');
    eq(load(adm.token).atts.filter(function (a) { return a.eid === incW.id; }).length, 2); eq(load(adm.token).incentives[0].amt, 2500000);
    window_ = { f1: f1, f2: f2 };
  });
  T('AC-19', 'Anggota & atasan tanpa izin nominal tak bisa akses nominal/lampiran (UI maupun fungsi server)', function () {
    var m = load(A.token); eq(m.incentives.length, 0); eq(m.atts.filter(function (a) { return a.et === 'incentive'; }).length, 0);
    no(A.token, 'att.get', { id: window_.f1.id }, 'FORBID'); no(A.token, 'inc.save', { type: 'Weekly' }, 'FORBID'); no(A.token, 'export.csv', { kind: 'incentive', month: '2026-11' }, 'FORBID');
    var s = load(v2.token); eq(s.incentives[0].amt, null, 'nominal harus disembunyikan'); eq(s.atts.filter(function (a) { return a.et === 'incentive'; }).length, 0); no(v2.token, 'att.get', { id: window_.f1.id }, 'FORBID'); no(v2.token, 'export.csv', { kind: 'incentive', month: '2026-11' }, 'FORBID');
    eq(load(v1.token).incentives[0].amt, 2500000); ok(v1.token, 'att.get', { id: window_.f1.id });
    no(v1.token, 'att.upload', { et: 'incentive', eid: incW.id, name: 'a.txt', b64: b64('a') }, 'FORBID');
    var viewerUsers = load(v1.token).users; yes(viewerUsers.every(function (u) { return u.token === undefined; }), 'token tidak boleh bocor ke non-admin');
  });
  T('AC-20', 'Bulanan bulan cair Nov: target 16 ditolak, 15 diterima; di luar bulan cair ditolak', function () {
    var base = { type: 'Bulanan', label: 'Kinerja Oktober', pm: '2026-11', amt: 8100000, calcDue: '2026-11-05' };
    no(adm.token, 'inc.save', Object.assign({ payDue: '2026-11-16' }, base)); no(adm.token, 'inc.save', Object.assign({ payDue: '2026-10-14' }, base));
    ok(adm.token, 'inc.save', Object.assign({ payDue: '2026-11-15' }, base)); no(adm.token, 'inc.save', Object.assign({}, base, { payDue: '2026-11-15', amt: -5 }));
  });
  T('AC-21', 'Selesai hitung vs cair dinilai terpisah dengan deadline masing-masing', function () {
    var s = st(adm.token); var i = D().incStats(s);     // W2: hitung 09 ok, cair ok. Bulanan: belum hitung, calcDue 5 Nov lewat
    eq(i.el, 2); eq(i.q, 1); eq(i.pel, 1, 'target cair bulanan tgl 15 belum jatuh tempo'); eq(i.pq, 1);
    ok(adm.token, 'inc.save', { type: 'Weekly', label: 'Week 1 Nov', pm: '2026-11', amt: 1000000, calcDue: '2026-11-02', calcAt: '2026-11-04', payDue: '2026-11-04', paidAt: '2026-11-04', status: 'Cair' });  // hitung telat, cair tepat
    var j = D().incStats(st(adm.token)); eq(j.el, 3); eq(j.q, 1, 'hitung telat tidak lolos'); eq(j.pq, 2, 'cair tepat tetap tercatat');
  });
  T('AC-22', 'Tambah revisi wajib alasan, mengubah akurasi, tercatat di audit', function () {
    var q0 = D().incStats(st(adm.token)).q; var cur = Db.get('INCENTIVES', incW.id);
    var base = { id: incW.id, type: 'Weekly', label: 'Week 2 Nov', pm: '2026-11', amt: 2500000, calcDue: '2026-11-09', calcAt: '2026-11-09', payDue: '2026-11-11', paidAt: '2026-11-11', status: 'Cair' };
    no(adm.token, 'inc.save', Object.assign({ rev: 1 }, base)); no(adm.token, 'inc.save', Object.assign({ rev: 0 }, base, { rev: -1 }));
    ok(adm.token, 'inc.save', Object.assign({ rev: 1, revNote: 'Salah rate' }, base)); eq(D().incStats(st(adm.token)).q, q0 - 1);
    yes(Db.all('AUDIT_LOG').some(function (a) { return a.eid === incW.id && a.act === 'Revisi +'; })); eq(Db.get('INCENTIVES', incW.id).revLog.length, 1); no(adm.token, 'inc.save', Object.assign({ rev: 0 }, base));
  });
  T('AC-23', 'Tambah fitur & milestone; ubah status memperbarui progres', function () {
    var f1 = ok(adm.token, 'ft.save', { name: 'Heatmap', mod: 'Dash', w: 3, due: '2026-11-07', status: 'Selesai' }), f2 = ok(adm.token, 'ft.save', { name: 'Validasi', mod: 'KPI', w: 1, due: '2026-11-10', status: 'On Progress' });
    ok(adm.token, 'ms.save', { title: 'Go Live DSM', planned: '2026-11-30', status: 'Rencana', gl: true });
    eq(D().dsmStats(st(adm.token)).prog, 75); ok(adm.token, 'ft.save', { id: f2.id, name: 'Validasi', w: 1, due: '2026-11-10', status: 'Selesai' }); eq(D().dsmStats(st(adm.token)).prog, 100); window_ = f2;
    eq(D().dsmStats(st(adm.token)).late, 0); no(A.token, 'ft.save', { name: 'x' }, 'FORBID'); no(v1.token, 'ms.save', { title: 'x' }, 'FORBID');
  });
  T('AC-24', 'Progres 100% ≠ Go Live; Go Live Selesai ditolak bila masih ada fitur aktif', function () {
    var d = D().dsmStats(st(adm.token)); eq(d.prog, 100); eq(d.live, false);
    var f3 = ok(adm.token, 'ft.save', { name: 'Baru', w: 1, due: '2026-11-20', status: 'Rencana' }); var gl = Db.all('DSM_MILESTONES').filter(function (m) { return m.gl; })[0];
    no(adm.token, 'ms.save', { id: gl.id, title: 'Go Live DSM', planned: '2026-11-30', status: 'Selesai', actual: '2026-11-11', gl: true }); no(adm.token, 'ms.save', { title: 'Go Live 2', planned: '2026-12-01', status: 'Rencana', gl: true });
    ok(adm.token, 'ft.save', { id: f3.id, name: 'Baru', w: 1, due: '2026-11-20', status: 'Dibatalkan' });
    ok(adm.token, 'ms.save', { id: gl.id, title: 'Go Live DSM', planned: '2026-11-30', status: 'Selesai', actual: '2026-11-11', gl: true }); eq(D().dsmStats(st(adm.token)).live, true);
    ok(adm.token, 'ms.save', { id: gl.id, title: 'Go Live DSM', planned: '2026-11-30', status: 'Rencana', gl: true });
  });
  T('AC-25', 'Bobot 40/35/25 diterima; 40/35/30 ditolak; poin dari data sumber', function () {
    var W = function (r, i, d, m) { return { month: m, why: 'uji', items: [{ id: 'rep', w: r }, { id: 'inc', w: i }, { id: 'dsm', k: 'dsm', w: d }] }; }; ok(adm.token, 'cfg.save', W(40, 35, 25, '2026-11')); no(adm.token, 'cfg.save', W(40, 35, 30, '2026-11')); no(adm.token, 'cfg.save', W(40.5, 34.5, 25, '2026-11')); no(adm.token, 'cfg.save', { month: '2026-11', items: W(40, 35, 25).items }); window.W = W;
    var k = D().kpi(st(adm.token)); yes(Math.abs(k.total - (k.pts[0] || 0) - (k.pts[1] || 0) - (k.pts[2] || 0)) < 1e-9); eq(k.pts[2], 25, 'DSM 100% × 25');
    no(A.token, 'cfg.save', W(40, 35, 25, '2026-11'), 'FORBID');
  });
  T('AC-26', 'Task Tambahan tak mengubah skor; izin disetujui hanya mengubah Reporting', function () {
    var t0 = D().kpi(st(adm.token)).total; ok(B.token, 'extra.save', { date: '2026-11-10', title: 'Tambahan lain', status: 'Selesai', doneAt: '2026-11-10T10:00' }); eq(D().kpi(st(adm.token)).total, t0);
  });
  T('AC-27', 'Tutup periode → snapshot beku; ubah bobot bulan depan tak mengubah snapshot; tidak bisa dobel tutup', function () {
    var c = ok(adm.token, 'kpi.close', { month: '2026-11' }); var snap = Db.all('KPI_SNAPSHOTS').filter(function (s) { return s.p === '2026-11' && s.final; })[0]; yes(snap); eq(snap.detail.weights.rep, 40);
    no(adm.token, 'kpi.close', { month: '2026-11' }); no(adm.token, 'cfg.save', window.W(50, 30, 20, '2026-11'), 'CLOSED');
    ok(adm.token, 'cfg.save', window.W(50, 30, 20, '2026-12')); eq(Db.get('KPI_SNAPSHOTS', snap.id).detail.weights.rep, 40, 'snapshot tak berubah'); eq(load(adm.token, '2026-12').weights.rep, 50); eq(load(adm.token, '2026-11').weights.rep, 40);
    no(adm.token, 'kpi.reopen', { month: '2026-11' }); no(A.token, 'checkin.add', { taskId: taskA, date: '2026-11-09' }, 'CLOSED'); ok(adm.token, 'kpi.reopen', { month: '2026-11', reason: 'Koreksi data' }); eq(finalSnap('2026-11'), null);
    eq(Db.get('KPI_SNAPSHOTS', snap.id).final, false); yes(Db.all('AUDIT_LOG').some(function (a) { return a.act === 'Buka kembali periode' && a.reason === 'Koreksi data'; })); ok(adm.token, 'cfg.save', window.W(40, 35, 25, '2026-12'));
  });
  T('AC-28', 'Matriks hak akses: anggota & atasan tak bisa aksi admin; atasan read-only', function () {
    var adminOnly = ['inc.save', 'inc.delete', 'leave.review', 'ms.save', 'ft.save', 'ms.delete', 'ft.delete', 'cfg.save', 'kpi.close', 'kpi.reopen', 'user.add', 'user.update', 'user.link', 'user.pin', 'user.awal', 'user.dev.del', 'key.new', 'cfg.copy', 'cfg.rules', 'cfg.prog', 'cfg.feat', 'pj.save', 'pj.take', 'user.active', 'user.nominal', 'holiday.add', 'holiday.remove', 'settings.save'];
    adminOnly.forEach(function (a) { no(A.token, a, {}, 'FORBID'); no(v1.token, a, {}, 'FORBID'); });
    ['checkin.add', 'checkin.update', 'checkin.void', 'task.save', 'extra.save', 'leave.submit', 'leave.cancel', 'att.upload', 'att.remove'].forEach(function (a) { no(v1.token, a, {}, 'FORBID'); });
    var dv = load(v1.token); yes(dv.users.some(function (u) { return u.name === 'Rizal'; }) && dv.users.some(function (u) { return u.name === 'Dina'; }), 'atasan melihat semua anggota'); eq(load(A.token).weights, null); eq(load(A.token).miles.length, 0); eq(load(A.token).feats.length, 0); eq(load(A.token).snaps.length, 0);
    no('zzz', 'user.add', {}, 'AUTH'); no(A.token, 'aksi.gaib', {});
  });
  T('AC-29', 'Dua akun berbeda melihat data yang sama lewat Sheets (tanpa localStorage)', function () {
    ok(B.token, 'checkin.add', { taskId: Db.all('TASK_MASTER').filter(function (t) { return t.owner === B.id; })[0].id, date: '2026-11-11' });
    var a = load(adm.token), v = load(v1.token); yes(a.checkins.some(function (c) { return c.owner === B.id; })); yes(v.checkins.some(function (c) { return c.owner === B.id; }));
    eq(load(A.token).checkins.filter(function (c) { return c.owner === B.id; }).length, 0);
  });
  T('AC-31', 'Upload gagal/ditolak tidak meninggalkan data setengah jadi; error server tak membocorkan detail', function () {
    var n0 = Db.all('ATTACHMENTS').length;
    no(adm.token, 'att.upload', { et: 'incentive', eid: incW.id, name: 'virus.exe', b64: b64('x') }); no(adm.token, 'att.upload', { et: 'incentive', eid: incW.id, name: 'a.txt', b64: '' });
    no(adm.token, 'att.upload', { et: 'incentive', eid: incW.id, name: 'besar.txt', b64: 'QUJD'.repeat(2 * 1024 * 1024) });   // ± 6 MB
    var tutup = rusakkanFolder(); var r = no(adm.token, 'att.upload', { et: 'incentive', eid: incW.id, name: 'a.txt', b64: b64('a') }); tutup(); yes(!/files|kpit/.test(r.error), 'detail teknis bocor');
    eq(Db.all('ATTACHMENTS').length, n0, 'tidak boleh ada metadata'); var h = no(adm.token, 'inc.save', { id: 'tidak-ada', type: 'Weekly' }); yes(h.error.length > 0);
  });
  T('AC-32', 'Ekspor rutin tidak mencampur Task Tambahan; ekspor tambahan terpisah; CSV aman dari injeksi rumus', function () {
    var r = ok(adm.token, 'export.csv', { kind: 'routine', month: '2026-11' }); yes(r.csv.indexOf('Monitoring Promo') < 0 || r.csv.indexOf('Reguler') >= 0, 'ekspor rutin');
    yes(r.csv.indexOf('Tambahan lain') < 0); var e = ok(adm.token, 'export.csv', { kind: 'extra', month: '2026-11' }); yes(e.csv.indexOf('Tambahan lain') >= 0); yes(e.csv.indexOf('Report ST') < 0);
    ok(A.token, 'extra.save', { date: '2026-11-10', title: '=HYPERLINK("x")', status: 'Belum' }); var e2 = ok(adm.token, 'export.csv', { kind: 'extra', month: '2026-11' }); yes(e2.csv.indexOf('"\'=HYPERLINK') >= 0, 'harus di-escape');
    yes(r.csv.indexOf('waktu_checklist_asli') > 0 && r.csv.indexOf('jam_aktual') > 0); eq(load(B.token).extras.length >= 1, true); var mine = ok(B.token, 'export.csv', { kind: 'routine', month: '2026-11' }); yes(mine.csv.indexOf('Rizal') < 0, 'anggota hanya miliknya');
  });
  T('AC-33', 'Nonaktif: mulai tanggal nonaktif tidak dihitung; hapus master: hilang dari hitungan, aman hak akses', function () {
    var tk = ok(A.token, 'task.save', { name: 'Uji Nonaktif', cat: 'Harian', cutoff: '09:00', from: '2026-11-02', sch: sch5 }).id;
    ok(A.token, 'task.save', { id: tk, name: 'Uji Nonaktif', cat: 'Harian', cutoff: '09:00', from: '2026-11-02', sch: sch5, status: 'Nonaktif', offFrom: '2026-11-11' });
    var s = st(A.token), t = s.tasks.filter(function (x) { return x.id === tk; })[0];
    eq(D().sched(s, t, '2026-11-10'), true, 'sehari sebelum nonaktif masih dihitung'); eq(D().sched(s, t, '2026-11-11'), false, 'tanggal nonaktif tidak dihitung'); eq(D().sched(s, t, '2026-11-12'), false);
    eq(t.to, '2026-11-10'); eq(t.active, false);
    no(A.token, 'task.save', { id: tk, name: 'Uji Nonaktif', cat: 'Harian', cutoff: '09:00', from: '2026-11-02', sch: sch5, status: 'Aktif' });   // sudah berhenti: tak bisa diaktifkan lagi
    no(A.token, 'task.save', { id: tk, name: 'Uji Nonaktif', cat: 'Harian', cutoff: '09:00', from: '2026-11-02', sch: sch5, status: 'Nonaktif', offFrom: '2026-11-02' });  // nonaktif di tanggal mulai ditolak
    // hapus: hak akses
    no(B.token, 'task.delete', { id: tk }); no(v1.token, 'task.delete', { id: tk }, 'FORBID');
    var before = Db.all('TASK_MASTER').length;
    ok(A.token, 'task.delete', { id: tk });
    yes(load(A.token).tasks.every(function (x) { return x.id !== tk; }), 'task terhapus tidak muncul');
    eq(Db.all('TASK_MASTER').length, before, 'baris tidak dihapus fisik'); eq(Db.get('TASK_MASTER', tk).status, 'Dihapus');
    no(A.token, 'checkin.add', { taskId: tk, date: '2026-11-10' }); no(A.token, 'task.delete', { id: tk });
    yes(Db.all('AUDIT_LOG').some(function (a) { return a.ent === 'Master task' && a.act === 'Hapus'; }), 'audit hapus tercatat');
  });
  T('AC-34', 'Sembunyikan: hilang dari hitungan, bisa ditampilkan lagi; masa sembunyi tidak dihitung; hak akses', function () {
    var tk = ok(A.token, 'task.save', { name: 'Uji Sembunyi', cat: 'Harian', cutoff: '09:00', from: '2026-11-02', sch: sch5 }).id;
    ok(A.token, 'checkin.add', { taskId: tk, date: '2026-11-03' });
    var s0 = st(A.token), t0 = s0.tasks.filter(function (x) { return x.id === tk; })[0];
    eq(D().sched(s0, t0, '2026-11-03'), true); var el0 = D().repStats(s0, [A.id]).el;
    no(B.token, 'task.hide', { id: tk }); no(v1.token, 'task.hide', { id: tk }, 'FORBID');
    ok(A.token, 'task.hide', { id: tk });
    var s1 = st(A.token), t1 = s1.tasks.filter(function (x) { return x.id === tk; })[0];
    eq(t1.status, 'Disembunyikan'); eq(t1.active, false); eq(D().sched(s1, t1, '2026-11-03'), false, 'riwayat lama ikut tidak dihitung selama disembunyikan');
    yes(D().repStats(s1, [A.id]).el < el0, 'penyebut berkurang');
    no(A.token, 'task.hide', { id: tk }); no(A.token, 'task.save', { id: tk, name: 'X', cat: 'Harian', cutoff: '09:00', from: '2026-11-02', sch: sch5 }); no(A.token, 'checkin.add', { taskId: tk, date: '2026-11-09' });
    no(B.token, 'task.show', { id: tk }); no(A.token, 'task.show', { id: tk, from: '2026-11-30' });
    at(WIB('2026-11-13 10:00'));
    ok(A.token, 'task.show', { id: tk, from: '2026-11-13' });
    var s2 = st(A.token), t2 = s2.tasks.filter(function (x) { return x.id === tk; })[0];
    eq(t2.status, 'Aktif'); eq(D().sched(s2, t2, '2026-11-10'), true, 'sebelum disembunyikan dihitung lagi'); eq(D().sched(s2, t2, '2026-11-11'), false, 'masa sembunyi dikecualikan'); eq(D().sched(s2, t2, '2026-11-12'), false); eq(D().sched(s2, t2, '2026-11-13'), true);
    eq(D().cin(s2, tk, '2026-11-03').date, '2026-11-03', 'centang lama utuh');
    at(WIB('2026-11-11 17:00'));
    ok(A.token, 'task.hide', { id: tk }); ok(A.token, 'task.delete', { id: tk });   // task tersembunyi boleh dihapus
  });
  T('AC-35', 'Hapus milestone/fitur (soft delete) + cegah data dobel', function () {
    var m1 = ok(adm.token, 'ms.save', { title: 'Uji Hapus', planned: '2026-12-01', status: 'Rencana' }).id;
    no(adm.token, 'ms.save', { title: ' uji hapus ', planned: '2026-12-01', status: 'Rencana' });
    ok(adm.token, 'ms.save', { title: 'Uji Hapus', planned: '2026-12-02', status: 'Rencana' });
    var f1 = ok(adm.token, 'ft.save', { name: 'Fitur Hapus', w: 1, due: '2026-12-05', status: 'Rencana' }).id;
    no(adm.token, 'ft.save', { name: 'fitur hapus', w: 1, due: '2026-12-05', status: 'Rencana' });
    no(B.token, 'ms.delete', { id: m1 }); no(v1.token, 'ft.delete', { id: f1 });
    ok(adm.token, 'ms.delete', { id: m1 }); ok(adm.token, 'ft.delete', { id: f1 });
    yes(!load(adm.token).miles.some(function (x) { return x.id === m1; }), 'milestone terhapus hilang dari data'); yes(!load(adm.token).feats.some(function (x) { return x.id === f1; }), 'fitur terhapus hilang dari data');
    no(adm.token, 'ms.delete', { id: m1 }); no(adm.token, 'ms.save', { id: m1, title: 'X', planned: '2026-12-01', status: 'Rencana' });
    ok(adm.token, 'ms.save', { title: 'Uji Hapus', planned: '2026-12-01', status: 'Rencana' });   // setelah dihapus, boleh dibuat lagi
  });
  T('AC-36', 'Skor KPI Reporting: tiap error −10 poin, >3 error = 0, kelengkapan hanya informasi', function () {
    var sc = function (el, err, w) { return D().repScore({ el: el, err: err }, w); };
    eq(sc(20, 0, 40), 100); eq(sc(20, 1, 40), 75); eq(sc(20, 2, 40), 50); eq(sc(20, 3, 40), 25); eq(sc(20, 4, 40), 0); eq(sc(20, 9, 40), 0);
    eq(sc(0, 0, 40), null); eq(sc(20, 2, 0), 100);
    var k = D().kpi(st(adm.token)), r = k.r;
    eq(k.rows[0][1], D().repScore(r, k.weights.rep)); eq(Math.round(k.pts[0] * 100) / 100, Math.round(Math.max(0, r.err > 3 ? 0 : k.weights.rep - 10 * r.err) * 100) / 100);
  });
  T('AC-37', 'Nama report seragam Capitalize Each Word (singkatan tetap kapital)', function () {
    eq(D().title('MONITORING KPI TIM WJ'), 'Monitoring KPI Tim WJ'); eq(D().title('compile data penjualan CSA'), 'Compile Data Penjualan CSA');
    eq(D().title('REPORT HARIAN - ST BY TYPE, DA, DOS, DAQ MEGAPAD BY DCR'), 'Report Harian - ST By Type, DA, DOS, DAQ Megapad By DCR'); eq(D().title(''), '');
    var id = ok(adm.token, 'task.save', { owner: A.id, name: 'UPDATE STOCK tecno SUMATERA', cat: 'Harian', cutoff: '09:00', from: '2026-11-02', sch: sch5 }).id;
    eq(load(adm.token).tasks.filter(function (x) { return x.id === id; })[0].name, 'Update Stock Tecno Sumatera');
  });
  T('AC-38', 'Status insentif "Proses Validasi" tersedia setelah Dihitung & butuh tanggal selesai hitung', function () {
    yes(INC_STATUS.indexOf('Proses Validasi') === INC_STATUS.indexOf('Dihitung') + 1, 'urutan setelah Dihitung');
    var base = { type: 'Bulanan', label: 'Uji Validasi', pm: '2026-11', amt: 1000, calcDue: '2026-11-13', payDue: '2026-11-15', status: 'Proses Validasi' };
    no(adm.token, 'inc.save', base);
    var r = ok(adm.token, 'inc.save', Object.assign({}, base, { calcAt: '2026-11-10' })); eq(load(adm.token).incentives.filter(function (i) { return i.id === r.id; })[0].status, 'Proses Validasi');
  });
  T('AC-39', 'Insentif yang selesai dihitung sebelum batas langsung dinilai (tidak N/A)', function () {
    var s = { incentives: [{ calcDue: '2026-11-13', calcAt: '2026-11-10', payDue: '2026-11-15', paidAt: '' }, { calcDue: '2026-11-13', calcAt: '', payDue: '2026-11-15', paidAt: '' }], month: '2026-11', today: '2026-11-11', policy: {} };
    var r = D().incStats(s); eq(r.el, 1); eq(r.q, 1); eq(r.cap, 100); eq(r.pel, 0); eq(r.pcap, null);
    s.today = '2026-11-14'; r = D().incStats(s); eq(r.el, 2); eq(r.q, 1); eq(r.cap, 50);
  });
  T('AC-40', 'Riwayat status insentif: tiap perubahan tercatat dengan tanggal', function () {
    var base = { type: 'Bulanan', label: 'Uji Riwayat', pm: '2026-11', amt: 1000, calcDue: '2026-11-13', payDue: '2026-11-15', calcAt: '2026-11-10', status: 'Dihitung', stAt: '2026-11-08' };
    var id = ok(adm.token, 'inc.save', base).id, get = function () { return load(adm.token).incentives.filter(function (i) { return i.id === id; })[0]; };
    eq(get().stLog.length, 1); eq(get().stLog[0].st, 'Dihitung'); eq(get().stLog[0].d, '2026-11-08');
    ok(adm.token, 'inc.save', Object.assign({}, base, { id: id }));                       // status sama → tidak menambah riwayat
    eq(get().stLog.length, 1);
    ok(adm.token, 'inc.save', Object.assign({}, base, { id: id, status: 'Diajukan', stAt: '2026-11-09' }));
    ok(adm.token, 'inc.save', Object.assign({}, base, { id: id, status: 'Disetujui', stAt: '2026-11-10' }));
    var lg = get().stLog; eq(lg.length, 3); eq(lg[2].st, 'Disetujui'); eq(lg[2].d, '2026-11-10'); eq(lg[1].d, '2026-11-09');
    no(adm.token, 'inc.save', Object.assign({}, base, { id: id, status: 'Cair', paidAt: '2026-11-14', stAt: '2099-01-01' }));
  });
  T('DIVLAIN', 'Anggota Divisi lain: bisa ceklis & bikin task sendiri, tapi tidak masuk hitungan KPI', function () {
    var base = D().kpi(st(adm.token)), baseRep = JSON.stringify(base.r);
    var u = ok(adm.token, 'user.add', { name: 'Dini Divisi Lain', role: 'member', other: true }); var nu = Db.get('USERS', u.id);
    eq(!!nu.other, true, 'tersimpan sebagai Divisi lain'); eq(Db.get('USERS', ok(adm.token, 'user.add', { name: 'Atasan X', role: 'viewer', other: true }).id).other === true, false, 'other hanya untuk Anggota');
    var t = ok(nu.token, 'task.save', { name: 'Monitoring Divisi Lain', cat: 'Harian', cutoff: '09:00', from: '2026-11-01', sch: sch5 });
    ok(nu.token, 'checkin.add', { taskId: t.id, date: '2026-11-10' });
    var d = load(adm.token); yes(d.nokpi.indexOf(u.id) >= 0, 'nokpi ikut di payload'); eq(d.users.find(function (x) { return x.id === u.id; }).other, true);
    var k2 = D().kpi(st(adm.token)); eq(JSON.stringify(k2.r), baseRep, 'statistik Reporting KPI tidak berubah'); eq(k2.total, base.total, 'total poin KPI tidak berubah');
    var own = D().repStats(Object.assign(st(adm.token), { nokpi: [] }), [u.id]); yes(own.el > 0, 'datanya tetap tersimpan & bisa dihitung untuk dipantau');
    no(nu.token, 'user.update', { id: u.id, name: 'x' }, 'FORBID');
    ok(adm.token, 'user.update', { id: u.id, name: 'Dini Divisi Lain', other: false }); eq(!!Db.get('USERS', u.id).other, false, 'bisa dipindah ke Tim KPI');
    ok(adm.token, 'user.update', { id: u.id, name: 'Dini Divisi Lain', other: true }); eq(!!Db.get('USERS', u.id).other, true);
  });
  T('LIBUR', 'Hari libur dikecualikan dari jadwal; hapus libur aman', function () {
    var h = ok(adm.token, 'holiday.add', { d: '2026-11-18', l: 'Libur uji' }); var s = st(A.token), t = s.tasks.filter(function (x) { return x.id === taskA; })[0]; eq(D().sched(s, t, '2026-11-18'), false);
    ok(adm.token, 'holiday.remove', { id: h.id }); var s2 = st(A.token); eq(D().sched(s2, t, '2026-11-18'), true); eq(load(adm.token).holidays.some(function (x) { return x.id === h.id; }), false);
  });
  T('AUDIT', 'Audit append-only & anggota hanya melihat riwayat Reporting miliknya', function () {
    var n = Db.all('AUDIT_LOG').length; yes(n > 20); var d = load(A.token); yes(d.audit.length > 0); yes(d.audit.every(function (a) { return ['Checklist', 'Master task', 'Task Tambahan', 'Izin/Cuti'].indexOf(a.ent) >= 0; }));
    yes(load(adm.token).audit.some(function (a) { return a.ent === 'Insentif'; }));
  });
  /* ================= PAKET: Management, hapus insentif, KPI insentif per pembayaran, adjustment ================= */
  var mg = mkUser('Manajemen', 'management', true), mg2 = mkUser('Manajemen2', 'management', false);
  T('ROLE-MGT', 'Management: lihat saja (sama seperti Atasan), tidak bisa menulis/adjust, tanpa audit', function () {
    var d = load(mg.token); eq(d.me.role, 'management'); eq(d.me.nominal, true); yes(d.audit.length === 0, 'audit tidak tampil'); yes(d.users.every(function (u) { return u.token === undefined; }));
    eq(load(mg2.token).incentives.every(function (i) { return i.amt === null; }), true, 'tanpa izin nominal → disembunyikan');
    ['inc.save', 'task.save', 'checkin.add', 'leave.review', 'ms.save', 'cfg.save', 'kpi.close', 'user.add', 'settings.save', 'inc.delete', 'kpi.adjust', 'kpi.adjust.revert'].forEach(function (a) { no(mg.token, a, {}, 'FORBID'); });
    no(mg.token, 'att.upload', { et: 'incentive', eid: 'x', name: 'a.txt', b64: b64('a') }, 'FORBID');
    ok(mg.token, 'export.csv', { kind: 'incentive', month: '2026-11' }); no(mg2.token, 'export.csv', { kind: 'incentive', month: '2026-11' }, 'FORBID');
    ok(adm.token, 'user.nominal', { id: mg2.id, value: true }); eq(Db.get('USERS', mg2.id).nominal, true); ok(adm.token, 'user.nominal', { id: mg2.id, value: false });
    var nu = ok(adm.token, 'user.add', { name: 'Mgmt Baru', role: 'management' }); eq(Db.get('USERS', nu.id).nominal, true, 'management baru boleh lihat nominal secara default');
  });
  T('INC-DEL', 'Hapus insentif = hapus logis + audit; hilang dari load/KPI/CSV; hanya Admin; peringatan jika sudah cair', function () {
    var r = ok(adm.token, 'inc.save', { type: 'Weekly', label: 'Uji Hapus', pm: '2026-11', amt: 1000000, calcDue: '2026-11-03', calcAt: '2026-11-02', payDue: '2026-11-06', paidAt: '2026-11-06', status: 'Cair' });
    yes(load(v1.token).incentives.some(function (i) { return i.id === r.id; }));
    ['viewer', 'management', 'member'].forEach(function (x) { var t = { viewer: v1, management: mg, member: A }[x].token; no(t, 'inc.delete', { id: r.id }, 'FORBID'); });
    no(adm.token, 'inc.delete', { id: 'nope' });
    ok(adm.token, 'inc.delete', { id: r.id, reason: 'Salah input' });
    [adm, v1, mg].forEach(function (u) { eq(load(u.token).incentives.some(function (i) { return i.id === r.id; }), false, 'masih tampil untuk ' + u.name); });
    eq(st(adm.token).incentives.some(function (i) { return i.id === r.id; }), false);
    var row = Db.get('INCENTIVES', r.id); yes(row && row.deleted === true, 'baris tetap ada (hapus logis)');
    var au = Db.all('AUDIT_LOG').filter(function (a) { return a.eid === r.id && a.act === 'Hapus'; })[0]; yes(au, 'audit hapus'); yes(/SUDAH CAIR/.test(au.txt), 'peringatan sudah cair'); eq(au.reason, 'Salah input');
    no(adm.token, 'inc.delete', { id: r.id }); no(adm.token, 'inc.save', { id: r.id, type: 'Weekly', label: 'x', pm: '2026-11', amt: 1, calcDue: '2026-11-03', payDue: '2026-11-06' });
    var csv = ok(adm.token, 'export.csv', { kind: 'incentive', month: '2026-11' }).csv; eq(csv.indexOf('Uji Hapus'), -1);
  });
  T('INC-KPI', 'KPI insentif berbasis pembayaran: lolos jika cair ≤ target; gagal jika target lewat; belum dinilai jika belum jatuh tempo / tidak ada periode; error & revisi bukan syarat', function () {
    var base = { month: '2026-11', today: '2026-11-11', policy: {}, weights: { rep: 40, inc: 35, dsm: 25 } };
    var mk = function (arr) { return Object.assign({ incentives: arr }, base); };
    var a = D().incStats(mk([{ payDue: '2026-11-10', paidAt: '2026-11-10', rev: 3, err: true, calcDue: '2026-11-01', calcAt: '' }])); eq(a.pel, 1); eq(a.pq, 1); eq(a.pcap, 100, 'error/revisi bukan syarat');
    var b = D().incStats(mk([{ payDue: '2026-11-10', paidAt: '2026-11-12' }, { payDue: '2026-11-05', paidAt: '2026-11-05' }])); eq(b.pcap, 50, 'telat cair = gagal');
    var c = D().incStats(mk([{ payDue: '2026-11-08', paidAt: '' }])); eq(c.pel, 1); eq(c.pcap, 0, 'target lewat & belum cair = gagal');
    var d = D().incStats(mk([{ payDue: '2026-11-11', paidAt: '' }, { payDue: '2026-11-20', paidAt: '' }])); eq(d.pel, 0); eq(d.pend, 2); eq(d.pcap, null, 'belum jatuh tempo = belum dinilai (hari-H belum gagal)');
    var e = D().incStats(mk([{ payDue: '2026-10-30', paidAt: '2026-10-30' }])); eq(e.pel, 0); eq(e.pcap, null, 'tanpa periode di bulan ini = belum dinilai');
    var f2 = D().incStats(mk([{ payDue: '2026-11-05', paidAt: '2026-11-05' }, { payDue: '2026-11-25', paidAt: '' }])); eq(f2.pcap, 50, 'penyebut = semua insentif bulan ini (1 cair dari 2)'); eq(f2.pend, 1);
    var f3 = D().incStats(mk([{ payDue: '2026-11-05', paidAt: '2026-11-05' }, { payDue: '2026-11-06', paidAt: '2026-11-06' }, { payDue: '2026-11-20', paidAt: '' }, { payDue: '2026-11-21', paidAt: '' }, { payDue: '2026-11-22', paidAt: '' }, { payDue: '2026-11-23', paidAt: '' }])); eq(Math.round(f3.pcap * 10) / 10, 33.3, '2 cair dari 6 = 33,3%');
    var k = D().kpi(Object.assign({ tasks: [], checkins: [], leaves: [], holidays: [], miles: [], feats: [] }, mk([{ payDue: '2026-11-11', paidAt: '' }]))); eq(k.rows[1][1], null); yes(/Belum Dinilai/.test(k.rows[1][0]));
    var k2 = D().kpi(Object.assign({ tasks: [], checkins: [], leaves: [], holidays: [], miles: [], feats: [] }, mk([{ payDue: '2026-11-05', paidAt: '2026-11-05' }, { payDue: '2026-11-25', paidAt: '' }]))); eq(k2.rows[1][1], 50); yes(/Sementara/.test(k2.rows[1][0]));
  });
  T('ADJ', 'Adjustment: hanya Atasan, alasan wajib, skor 0–100, riwayat, kembalikan ke sistem, total KPI pakai skor adjust', function () {
    var m = '2026-11', sys0 = D().kpi(st(v1.token, m));
    ['admin', 'management', 'member'].forEach(function (x) { var t = { admin: adm, management: mg, member: A }[x].token; no(t, 'kpi.adjust', { month: m, key: 'dsm', score: 100, reason: 'tes alasan' }, 'FORBID'); no(t, 'kpi.adjust.revert', { month: m, key: 'dsm', reason: 'tes alasan' }, 'FORBID'); });
    no(v1.token, 'kpi.adjust', { month: m, key: 'dsm', score: 100, reason: '' }); no(v1.token, 'kpi.adjust', { month: m, key: 'dsm', score: 100, reason: 'abc' });
    no(v1.token, 'kpi.adjust', { month: m, key: 'dsm', score: 101, reason: 'melebihi batas' }); no(v1.token, 'kpi.adjust', { month: m, key: 'dsm', score: -1, reason: 'negatif' }); no(v1.token, 'kpi.adjust', { month: m, key: 'dsm', score: 'abc', reason: 'bukan angka' });
    no(v1.token, 'kpi.adjust', { month: m, key: 'xyz', score: 50, reason: 'indikator salah' }); no(v1.token, 'kpi.adjust', { month: '2027-01', key: 'dsm', score: 50, reason: 'masa depan' });
    no(v1.token, 'kpi.adjust.revert', { month: m, key: 'dsm', reason: 'belum ada adjustment' });
    var sysDsm = sys0.rows[2][1]; var target = sysDsm === 100 ? 60 : 100;
    ok(v1.token, 'kpi.adjust', { month: m, key: 'dsm', score: target, reason: 'Fitur utama sudah live', _m: m });
    var dv = load(v1.token, m); eq(dv.adjCur.dsm, target); eq(dv.adjLog.length >= 1, true, 'adjLog'); eq(dv.adjLog[0].by, 'Atasan'); eq(dv.adjLog[0].reason, 'Fitur utama sudah live');
    eq(load(adm.token, m).adjCur.dsm, target, 'admin melihat nilai adjust'); eq(load(mg.token, m).adjCur.dsm, target, 'management melihat nilai adjust'); eq(load(adm.token, m).adjLog.length, dv.adjLog.length);
    eq(load(A.token, m).adjCur, {}); eq(load(A.token, m).adjLog, []);
    var s2 = st(v1.token, m); s2.adj = load(v1.token, m).adjCur; var k = D().kpi(s2);
    eq(k.rows[2][1], target); eq(k.rows[2][4], sysDsm); eq(k.rows[2][5], true, 'flag adj dsm'); eq(k.rows[0][5], false, 'flag adj rep');
    eq(Math.round(k.total * 1000), Math.round((k.sysTotal + (target - sysDsm) / 100 * 25) * 1000), 'total = skor sistem + selisih adjust × bobot');
    no(v1.token, 'kpi.adjust', { month: m, key: 'dsm', score: target, reason: 'skor sama dengan berlaku' });
    ok(v1.token, 'kpi.adjust', { month: m, key: 'dsm', score: 55.55, reason: 'koreksi kedua' }); eq(adjCurrent(m).dsm, 55.6); eq(adjLog(m).filter(function (x) { return x.k === 'dsm'; }).length, 2, 'riwayat bertambah, tidak ditimpa');
    // skor adjust tetap walau data sistem berubah
    var ft = ok(adm.token, 'ft.save', { name: 'Fitur uji adjust', status: 'Rencana', w: 5, due: '2026-12-30' }); eq(adjCurrent(m).dsm, 55.6);
    var s3 = st(adm.token, m); s3.adj = adjCurrent(m); eq(D().kpi(s3).rows[2][1], 55.6, 'tetap 55.6 walau progres sistem berubah'); ok(adm.token, 'ft.delete', { id: ft.id });
    // adjust insentif saat "belum dinilai" (N/A) tetap boleh
    ok(v1.token, 'kpi.adjust', { month: m, key: 'inc', score: 80, reason: 'Pencairan sesuai kesepakatan' });
    // kembalikan ke sistem
    no(v1.token, 'kpi.adjust.revert', { month: m, key: 'dsm', reason: '' }); ok(v1.token, 'kpi.adjust.revert', { month: m, key: 'dsm', reason: 'Data sistem sudah benar' });
    eq(adjCurrent(m).dsm, undefined); yes(adjCurrent(m).inc === 80); var lg = adjLog(m).filter(function (x) { return x.k === 'dsm'; }); eq(lg.length, 3); eq(lg[0].revert, true);
    ok(v1.token, 'kpi.adjust.revert', { month: m, key: 'inc', reason: 'Batal' }); eq(adjCurrent(m), {});
    var au = Db.all('AUDIT_LOG').filter(function (a) { return a.ent === 'KPI' && /Adjustment|Kembalikan/.test(a.act); }); yes(au.length >= 5, 'semua tercatat di audit'); yes(au.every(function (a) { return a.reason; }), 'alasan tercatat');
  });
  T('ADJ-CLOSE', 'Snapshot tutup periode memakai skor adjust; adjust ditolak setelah periode ditutup', function () {
    var m = '2026-11'; ok(v1.token, 'kpi.adjust', { month: m, key: 'rep', score: 77, reason: 'Penyesuaian atasan uji' });
    var sysRep = D().kpi((function () { var x = st(adm.token, m); x.adj = {}; return x; })()).rows[0][1];
    ok(adm.token, 'kpi.close', { month: m }); var snap = finalSnap(m); eq(Math.round(snap.rs * 1000), Math.round(77 / 100 * 40 * 1000), 'poin reporting snapshot = 77% × bobot 40'); eq(snap.detail.rows[0][5], true); eq(snap.detail.rows[0][4], sysRep);
    no(v1.token, 'kpi.adjust', { month: m, key: 'rep', score: 50, reason: 'periode sudah ditutup' }); no(v1.token, 'kpi.adjust.revert', { month: m, key: 'rep', reason: 'periode sudah ditutup' });
    ok(adm.token, 'kpi.reopen', { month: m, reason: 'Uji adjustment' }); ok(v1.token, 'kpi.adjust.revert', { month: m, key: 'rep', reason: 'Kembali ke sistem' }); eq(adjCurrent(m), {});
  });
  return R;
}
module.exports = null;
