<?php
/* Master task, checklist, task tambahan (terpisah total dari KPI), izin/cuti, ekspor CSV */
function guardOpen($u, $date) { if (!isAdmin($u) && finalSnap(substr($date, 0, 7))) fail('Periode ' . niceM($date) . ' sudah ditutup. Hubungi Admin untuk koreksi.', 'CLOSED'); }
function ownerMustBeMember($id) { $u = Db::get('USERS', $id); if (!$u || $u['role'] !== 'member' || !$u['active']) fail('Pemilik harus anggota tim yang aktif.'); return $u; }
function normSch($s) {
  if (!is_array($s)) fail('Jadwal tidak valid.');
  $ang = function ($a, $lo, $hi) { $o = []; foreach (is_array($a) ? $a : [] as $n) if (is_numeric($n) && $n >= $lo && $n <= $hi) $o[(int)$n] = (int)$n; sort($o); return array_values($o); };
  if (($s['type'] ?? '') === 'dom') { $d = $ang($s['dom'] ?? [], 1, 31); if (!$d) fail('Pilih minimal satu tanggal dalam bulan.'); return ['type' => 'dom', 'dom' => $d]; }
  $d = $ang($s['days'] ?? [], 0, 6); if (!$d) fail('Pilih minimal satu hari wajib.'); return ['type' => 'dow', 'days' => $d];
}
function taskSave($u, $p) {
  $id = s($p, 'id'); $ex = $id ? taskFull($id) : null; if ($id && !$ex) fail('Task tidak ditemukan.');
  $owner = $ex ? $ex['owner'] : ($u['role'] === 'member' ? $u['id'] : s($p, 'owner')); mustOwnOrAdmin($u, $owner); ownerMustBeMember($owner); $today = todayStr();
  if ($ex && $ex['status'] === 'Disembunyikan') fail('Task sedang disembunyikan. Tampilkan dulu sebelum diubah.');
  $name = clean($p['name'] ?? '', 100); if ($name === '') fail('Nama report wajib diisi.');
  $cat = oneOf($p['cat'] ?? '', ['Harian', 'Reguler', 'Mingguan'], 'Kategori'); $cut = $p['cutoff'] ?? ''; if (!isTime($cut)) fail('Cutoff harus format HH:mm.');
  $sch = normSch($p['sch'] ?? null); $from = $ex ? $ex['from'] : ($p['from'] ?? ''); $status = oneOf(($p['status'] ?? '') ?: 'Aktif', ['Aktif', 'Nonaktif'], 'Status'); $to = s($p, 'to');
  if ($to && !isDate($to)) fail('Tanggal akhir aktif tidak valid.'); if (!isDate($from)) fail('Tanggal mulai aktif wajib diisi.');
  if ($ex && $status === 'Aktif' && $ex['status'] === 'Nonaktif' && $ex['to'] && $ex['to'] < $today) fail('Task ini sudah berhenti. Buat task baru kalau mau dipakai lagi.');
  if ($status === 'Nonaktif') { $off = s($p, 'offFrom'); if ($off || !$to) { $off = $off ?: $today; if (!isDate($off) || $off <= $from) fail('Tanggal nonaktif harus setelah tanggal mulai aktif.'); $to = d_addDays($off, -1); } }
  if ($status === 'Aktif' && $to && $to < $today) fail('Status Aktif tidak boleh punya tanggal akhir yang sudah lewat. Kosongkan tanggal akhir.');
  if ($to && $to < $from) fail('Tanggal akhir sebelum tanggal mulai.');
  if ($status === 'Aktif') foreach (Db::all('TASK_MASTER') as $x) if ($x['id'] !== $id && $x['owner'] === $owner && $x['status'] === 'Aktif' && mb_strtolower($x['name']) === mb_strtolower($name)) fail('Report dengan nama itu sudah aktif untuk anggota ini.');
  $desc = clean($p['desc'] ?? '', 300); $j = ['sch' => $sch, 'cutoff' => $cut];
  if (!$ex) {
    $n = 0; foreach (Db::all('TASK_MASTER') as $x) if ($x['owner'] === $owner) $n++;
    $t = Db::insert('TASK_MASTER', ['id' => newId('t'), 'owner' => $owner, 'name' => $name, 'cat' => $cat, 'sch' => $sch, 'cutoff' => $cut, 'from' => $from, 'to' => $to, 'status' => $status, 'ord' => $n, 'desc' => $desc, 'createdBy' => $u['id'], 'updatedBy' => $u['id']]);
    Db::insert('TASK_MASTER_VERSIONS', ['id' => newId('v'), 'task' => $t['id'], 'from' => $from, 'to' => '', 'sch' => $sch, 'cutoff' => $cut, 'next' => $j, 'by' => $u['id']]);
    audit($u, 'Master task', $t['id'], 'Tambah', $name . ' · ' . userName($owner), null, ['name' => $name] + $j, '', $owner); return ['id' => $t['id']];
  }
  $eff = isDate($p['effFrom'] ?? null) ? $p['effFrom'] : $today; $ubah = $sch != $ex['sch'] || $cut !== $ex['cutoff'];
  if ($ubah) {
    if ($eff < $ex['from']) fail('Tanggal efektif tidak boleh sebelum tanggal mulai task (' . niceD($ex['from']) . ').');
    $cur = d_verAt($ex, $eff) ?: $ex; $v = ['sch' => $sch, 'cutoff' => $cut, 'prev' => ['sch' => $cur['sch'], 'cutoff' => $cur['cutoff']], 'next' => $j, 'by' => $u['id']]; $sama = cari($ex['versions'], 'from', $eff);
    if ($sama) Db::update('TASK_MASTER_VERSIONS', $sama['id'], $v);
    else { Db::insert('TASK_MASTER_VERSIONS', ['id' => newId('v'), 'task' => $ex['id'], 'from' => $eff, 'to' => ''] + $v); foreach ($ex['versions'] as $o) if ($o['from'] < $eff && (!$o['to'] || $o['to'] >= $eff)) Db::update('TASK_MASTER_VERSIONS', $o['id'], ['to' => d_addDays($eff, -1)]); }
  }
  $vs = Db::where('TASK_MASTER_VERSIONS', 'task_id=?', [$id]); usort($vs, function ($a, $b) { return strcmp($a['from'], $b['from']); }); $l = $vs ? end($vs) : $j;
  Db::update('TASK_MASTER', $id, ['name' => $name, 'cat' => $cat, 'sch' => $l['sch'], 'cutoff' => $l['cutoff'], 'to' => $to, 'status' => $status, 'desc' => $desc, 'updatedBy' => $u['id']]);
  $b = []; foreach (['name', 'cat', 'cutoff', 'sch', 'from', 'to', 'status'] as $k) $b[$k] = $ex[$k];
  audit($u, 'Master task', $id, 'Ubah', $name . ($ubah ? ' · jadwal/cutoff berlaku mulai ' . niceD($eff) : '') . ($status !== $ex['status'] ? ' · ' . $status : ''), $b, ['name' => $name, 'cat' => $cat, 'cutoff' => $l['cutoff'], 'sch' => $l['sch'], 'to' => $to, 'status' => $status], '', $owner);
  return ['id' => $id];
}
function _task($u, $p) { $t = taskFull(s($p, 'id')); if (!$t) fail('Task tidak ditemukan.'); mustOwnOrAdmin($u, $t['owner']); return $t; }
function taskDelete($u, $p) { $t = _task($u, $p); Db::update('TASK_MASTER', $t['id'], ['status' => 'Dihapus', 'updatedBy' => $u['id']]); audit($u, 'Master task', $t['id'], 'Hapus', $t['name'] . ' · ' . userName($t['owner']), ['status' => $t['status']], ['status' => 'Dihapus'], '', $t['owner']); return ['id' => $t['id']]; }
function taskHide($u, $p) {
  $t = _task($u, $p); if ($t['status'] !== 'Aktif') fail('Hanya task aktif yang bisa disembunyikan.'); $g = $t['gaps']; $g[] = ['from' => todayStr(), 'to' => ''];
  Db::update('TASK_MASTER', $t['id'], ['status' => 'Disembunyikan', 'gaps' => $g, 'updatedBy' => $u['id']]); audit($u, 'Master task', $t['id'], 'Sembunyikan', $t['name'] . ' · ' . userName($t['owner']), null, null, '', $t['owner']); return ['id' => $t['id']];
}
function taskShow($u, $p) {
  $t = _task($u, $p); if ($t['status'] !== 'Disembunyikan') fail('Task ini tidak sedang disembunyikan.'); $g = $t['gaps']; $l = $g ? array_pop($g) : ['from' => todayStr()]; $f = $p['from'] ?? '';
  if (!isDate($f) || $f < $l['from'] || $f > todayStr()) fail('Tanggal mulai dihitung lagi harus antara ' . niceD($l['from']) . ' dan hari ini.');
  if ($f > $l['from']) $g[] = ['from' => $l['from'], 'to' => d_addDays($f, -1)];
  Db::update('TASK_MASTER', $t['id'], ['status' => 'Aktif', 'gaps' => $g, 'updatedBy' => $u['id']]); audit($u, 'Master task', $t['id'], 'Tampilkan', $t['name'] . ' · dihitung lagi mulai ' . niceD($f), null, null, '', $t['owner']); return ['id' => $t['id']];
}

/* ---------- checklist ---------- */
function checkinAdd($u, $p) {
  $t = taskFull(s($p, 'taskId')); if (!$t) fail('Report tidak ditemukan.'); mustOwnOrAdmin($u, $t['owner']); $d = $p['date'] ?? ''; if (!isDate($d)) fail('Tanggal tidak valid.');
  if ($d > todayStr()) fail('Tanggal belum datang, tidak bisa dicentang.'); $st = ['holidays' => Db::all('HOLIDAY_CALENDAR'), 'leaves' => Db::all('LEAVE_REQUESTS')];
  if (!d_sched($st, $t, $d)) fail('Report ini tidak dijadwalkan pada tanggal tersebut.'); if (d_leaveOn($st, $t['owner'], $d)) fail('Tanggal izin/cuti disetujui, tidak perlu checklist.'); guardOpen($u, $d);
  if (Db::where('ROUTINE_CHECKINS', 'task_id=? AND report_date=? AND is_void=0', [$t['id'], $d])) fail('Sudah ada checklist aktif untuk report & tanggal ini.', 'DUP');
  $now = nowIso(); $c = Db::insert('ROUTINE_CHECKINS', ['id' => newId('c'), 'task' => $t['id'], 'owner' => $t['owner'], 'date' => $d, 'checkedAt' => $now, 'actualAt' => substr($now, 0, 16), 'status' => 'Selesai']);
  audit($u, 'Checklist', $c['id'], 'Centang', $t['name'] . ' · ' . userName($t['owner']) . ' · ' . niceD($d) . ' jam ' . substr($now, 11, 5), null, ['date' => $d, 'checkedAt' => $now, 'actualAt' => $c['actualAt']], '', $t['owner']);
  return ['checkin' => $c, 'backdated' => $d < todayStr()];
}
function _cin($u, $p) { $c = Db::get('ROUTINE_CHECKINS', s($p, 'id')); if (!$c || $c['void']) fail('Checklist tidak ditemukan atau sudah dibatalkan.'); mustOwnOrAdmin($u, $c['owner']); guardOpen($u, $c['date']); return $c; }
function _namaTask($id) { $t = Db::get('TASK_MASTER', $id); return $t ? d_title($t['name']) : '(task dihapus)'; }
function checkinUpdate($u, $p) {
  $c = _cin($u, $p); $now = nowIso(); $adm = isAdmin($u); $at = $p['actualAt'] ?? ''; if (!isDateTime($at)) fail('Jam aktual wajib diisi (tanggal & jam).'); if ($at > substr($now, 0, 16)) fail('Jam aktual tidak boleh di masa depan.');
  $err = !empty($p['err']); $rev = !empty($p['rev']); if (!$adm && (($c['err'] && !$err) || ($c['rev'] && !$rev))) fail('Hanya Admin yang dapat menghapus tanda error/revisi.', 'FORBID');
  $res = $adm ? oneOf(s($p, 'cmpRes'), ['', 'Terbuka', 'Selesai'], 'Status komplain') : $c['cmpRes']; $why = clean($p['reason'] ?? '', 200);
  $q = ['cmp' => !empty($p['cmp']), 'err' => $err, 'rev' => $rev, 'note' => clean($p['note'] ?? '', 500), 'cmpDetail' => clean($p['cmpDetail'] ?? '', 500), 'cmpRes' => $res]; $ubah = $at !== $c['actualAt'];
  if ($ubah) { $h = $c['hist']; $h[] = ['at' => $now, 'by' => $u['name'], 'old' => $c['actualAt'], 'nw' => $at, 'why' => $why ?: 'tanpa catatan']; $q += ['hist' => $h, 'actualAt' => $at, 'edited' => true, 'editedAt' => $now, 'editedBy' => $u['id'], 'reason' => $why]; }
  $n = Db::update('ROUTINE_CHECKINS', $c['id'], $q); $k = ['actualAt', 'cmp', 'err', 'rev', 'note', 'cmpRes']; $am = function ($x) use ($k) { return array_intersect_key($x, array_flip($k)); };
  audit($u, 'Checklist', $c['id'], $ubah ? 'Ubah jam aktual' : 'Ubah catatan', _namaTask($c['task']) . ' ' . niceD($c['date']) . ($ubah ? ': ' . substr($c['actualAt'], 11, 5) . ' → ' . substr($at, 11, 5) . ($why ? " ($why)" : '') : ' (catatan/status)'), $am($c), $am($n), $why, $c['owner']);
  return ['checkin' => $n];
}
function checkinVoid($u, $p) {
  $c = _cin($u, $p); $why = clean($p['reason'] ?? '', 200); Db::update('ROUTINE_CHECKINS', $c['id'], ['void' => true, 'voidAt' => nowIso(), 'voidBy' => $u['id'], 'voidReason' => $why]);
  audit($u, 'Checklist', $c['id'], 'Void', niceD($c['date']) . ' · ' . _namaTask($c['task']) . ' · jam klik asli ' . substr($c['checkedAt'], 11, 5), ['void' => false, 'checkedAt' => $c['checkedAt'], 'actualAt' => $c['actualAt']], ['void' => true], $why, $c['owner']); return ['id' => $c['id']];
}

/* ---------- task tambahan ---------- */
function extraSave($u, $p) {
  $id = s($p, 'id'); $ex = $id ? Db::get('EXTRA_TASKS', $id) : null; if ($id && !$ex) fail('Task tidak ditemukan.'); $owner = $ex ? $ex['owner'] : ($u['role'] === 'member' ? $u['id'] : s($p, 'owner')); mustOwnOrAdmin($u, $owner); ownerMustBeMember($owner);
  $d = $p['date'] ?? ''; if (!isDate($d)) fail('Tanggal pekerjaan tidak valid.'); $title = clean($p['title'] ?? '', 150); if ($title === '') fail('Judul wajib diisi.');
  $st = oneOf(s($p, 'status') ?: 'Belum', ['Belum', 'Proses', 'Selesai'], 'Status'); $prio = oneOf(s($p, 'prio') ?: 'Medium', ['Low', 'Medium', 'High'], 'Prioritas'); $now = substr(nowIso(), 0, 16); $done = '';
  if ($st === 'Selesai') { $done = s($p, 'doneAt') ?: ($ex && $ex['status'] === 'Selesai' ? $ex['doneAt'] : '') ?: $now; if (!isDateTime($done)) fail('Jam selesai tidak valid.'); if ($done > $now) fail('Jam selesai tidak boleh di masa depan.'); }
  $v = ['owner' => $owner, 'date' => $d, 'title' => $title, 'desc' => clean($p['desc'] ?? '', 500), 'status' => $st, 'doneAt' => $done, 'prio' => $prio, 'note' => clean($p['note'] ?? '', 500), 'updatedBy' => $u['id']];
  $r = $ex ? Db::update('EXTRA_TASKS', $id, $v) : Db::insert('EXTRA_TASKS', ['id' => newId('x')] + $v);
  audit($u, 'Task Tambahan', $r['id'], $ex ? 'Ubah' : 'Tambah', $title . ' · ' . userName($owner) . ' · ' . $st, $ex ? ['title' => $ex['title'], 'status' => $ex['status'], 'doneAt' => $ex['doneAt'], 'date' => $ex['date']] : null, ['title' => $title, 'status' => $st, 'doneAt' => $done, 'date' => $d], '', $owner); return ['id' => $r['id']];
}

/* ---------- izin / cuti ---------- */
function leaveSubmit($u, $p) {
  $owner = $u['role'] === 'member' ? $u['id'] : s($p, 'owner'); ownerMustBeMember($owner); $type = oneOf($p['type'] ?? '', ['Izin', 'Cuti'], 'Jenis'); $a = $p['from'] ?? ''; $b = $p['to'] ?? '';
  if (!isDate($a) || !isDate($b)) fail('Tanggal tidak valid.'); if ($b < $a) fail('Tanggal selesai sebelum tanggal mulai.'); if (d_mins($b, $a) > 60 * 24 * 60) fail('Maksimal 60 hari per pengajuan.');
  foreach (Db::all('LEAVE_REQUESTS') as $l) if ($l['owner'] === $owner && in_array($l['status'], ['Pending', 'Disetujui'], true) && $l['from'] <= $b && $l['to'] >= $a) fail('Bertabrakan dengan pengajuan izin/cuti lain.');
  $adm = isAdmin($u); $l = Db::insert('LEAVE_REQUESTS', ['id' => newId('l'), 'owner' => $owner, 'type' => $type, 'from' => $a, 'to' => $b, 'reason' => clean($p['reason'] ?? '', 300), 'status' => $adm ? 'Disetujui' : 'Pending', 'reviewerId' => $adm ? $u['id'] : '', 'by' => $adm ? $u['name'] : '', 'reviewedAt' => $adm ? nowIso() : '', 'note' => $adm ? 'Diinput Admin' : '']);
  audit($u, 'Izin/Cuti', $l['id'], 'Ajukan', $type . ' ' . userName($owner) . ' ' . niceD($a) . '–' . niceD($b) . ($adm ? ' (langsung disetujui Admin)' : ''), null, ['type' => $type, 'from' => $a, 'to' => $b, 'status' => $l['status']], '', $owner); return ['id' => $l['id']];
}
function _lv($u, $l, $st, $x, $why = '') { Db::update('LEAVE_REQUESTS', $l['id'], ['status' => $st, 'by' => $u['name'], 'reviewedAt' => nowIso()] + $x); audit($u, 'Izin/Cuti', $l['id'], $st, $l['type'] . ' ' . userName($l['owner']) . ' ' . niceD($l['from']) . '–' . niceD($l['to']), ['status' => 'Pending'], ['status' => $st], $why, $l['owner']); return ['id' => $l['id']]; }
function leaveReview($u, $p) { $l = Db::get('LEAVE_REQUESTS', s($p, 'id')); if (!$l) fail('Pengajuan tidak ditemukan.'); if ($l['status'] !== 'Pending') fail('Pengajuan ini sudah diproses.'); $n = clean($p['note'] ?? '', 300); return _lv($u, $l, oneOf($p['status'] ?? '', ['Disetujui', 'Ditolak'], 'Keputusan'), ['reviewerId' => $u['id'], 'note' => $n], $n); }
function leaveCancel($u, $p) { $l = Db::get('LEAVE_REQUESTS', s($p, 'id')); if (!$l) fail('Pengajuan tidak ditemukan.'); mustOwnOrAdmin($u, $l['owner']); if ($l['status'] !== 'Pending') fail('Hanya pengajuan Pending yang bisa ditarik.'); return _lv($u, $l, 'Dibatalkan', []); }

/* ---------- ekspor CSV ---------- */
function exportCsv($u, $p) {
  $m = isMonth($p['month'] ?? null) ? $p['month'] : substr(todayStr(), 0, 7); $kind = oneOf($p['kind'] ?? '', ['routine', 'extra', 'incentive'], 'Jenis ekspor'); $mem = $u['role'] === 'member'; $who = $mem ? $u['id'] : (s($p, 'member') && s($p, 'member') !== 'all' ? s($p, 'member') : null); $ya = function ($x) { return $x ? 'ya' : 'tidak'; }; $jam = function ($x) { return str_replace('T', ' ', $x); };
  if ($kind === 'routine') {
    $st = stateFor($m); $rows = [['tanggal', 'anggota', 'report', 'kategori', 'cutoff', 'status', 'jam_aktual', 'waktu_checklist_asli', 'telat_menit', 'input_susulan', 'jam_direvisi', 'komplain', 'error', 'revisi', 'catatan']];
    foreach ($st['tasks'] as $t) { if ($who && $t['owner'] !== $who) continue; $nm = userName($t['owner']);
      foreach (d_dates($m) as $d) { if ($d > $st['today'] || !d_sched($st, $t, $d)) continue; $cut = d_cutoffAt($t, $d); $a = [$d, $nm, $t['name'], $t['cat'], $cut]; $lv = d_leaveOn($st, $t['owner'], $d); $c = $lv ? null : d_cin($st, $t['id'], $d);
        if (!$c) { $rows[] = array_merge($a, [$lv ? ($lv['type'] === 'Cuti' ? 'CT' : 'IZ') : 'Belum'], array_fill(0, 9, '')); continue; }
        $x = d_stat($t, $c); $rows[] = array_merge($a, [$x === 'ok' ? 'Tepat waktu' : ($x === 'late' ? 'Terlambat' : 'Error/revisi'), $jam($c['actualAt']), $jam($c['checkedAt']), $x === 'late' ? max(0, d_mins($c['actualAt'], $d . 'T' . $cut)) : 0, $ya(d_susulan($c)), $ya($c['edited']), $ya($c['cmp']), $ya($c['err']), $ya($c['rev']), $c['note']]); } }
  } elseif ($kind === 'extra') {
    $rows = [['tanggal', 'anggota', 'judul', 'prioritas', 'status', 'selesai_pada', 'catatan']]; foreach (Db::where('EXTRA_TASKS', 'task_date LIKE ?', [$m . '-%']) as $x) if (!$who || $x['owner'] === $who) $rows[] = [$x['date'], userName($x['owner']), $x['title'], $x['prio'], $x['status'], $jam($x['doneAt']), $x['note']];
  } else {
    if ($mem || (isRO($u) && !$u['nominal'])) fail('Ditolak: tidak punya akses data insentif.', 'FORBID');
    $rows = [['tipe', 'periode', 'bulan_cair', 'batas_hitung', 'selesai_hitung', 'target_cair', 'realisasi_cair', 'nominal_idr', 'revisi', 'error', 'status', 'catatan']]; foreach (incLive() as $i) if ($i['pm'] === $m) $rows[] = [$i['type'], $i['label'], $i['pm'], $i['calcDue'], $i['calcAt'], $i['payDue'], $i['paidAt'], $i['amt'], $i['rev'], $ya($i['err']), $i['status'], $i['note']];
  }
  return ['filename' => "kpi_{$kind}_{$m}.csv", 'csv' => toCsv($rows), 'rows' => count($rows) - 1];
}
