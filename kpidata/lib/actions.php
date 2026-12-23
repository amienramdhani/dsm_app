<?php
/* Daftar aksi: siapa boleh memanggil dan apakah menulis. Peran dicek di server untuk setiap aksi, bukan hanya menu. */
function aksi() {
  static $a = null; if ($a) return $a; $A = ['admin']; $T = ['admin', 'member']; $S = ROLES;
  return $a = [
    'load' => [$S, 0, 'loadAll'], 'checkin.add' => [$T, 1, 'checkinAdd'], 'checkin.update' => [$T, 1, 'checkinUpdate'], 'checkin.void' => [$T, 1, 'checkinVoid'],
    'task.save' => [$T, 1, 'taskSave'], 'task.delete' => [$T, 1, 'taskDelete'], 'task.hide' => [$T, 1, 'taskHide'], 'task.show' => [$T, 1, 'taskShow'], 'extra.save' => [$T, 1, 'extraSave'],
    'leave.submit' => [$T, 1, 'leaveSubmit'], 'leave.review' => [$A, 1, 'leaveReview'], 'leave.cancel' => [$T, 1, 'leaveCancel'], 'inc.save' => [$A, 1, 'incSave'], 'inc.delete' => [$A, 1, 'incDelete'],
    'att.upload' => [$T, 1, 'attUpload'], 'att.get' => [$S, 0, 'attGet'], 'att.remove' => [$T, 1, 'attRemove'],
    'ms.save' => [$A, 1, 'msSave'], 'ft.save' => [$A, 1, 'ftSave'], 'ms.delete' => [$A, 1, 'msDelete'], 'ft.delete' => [$A, 1, 'ftDelete'], 'pj.save' => [$A, 1, 'pjSave'], 'pj.sisa' => [$A, 0, 'pjSisa'], 'pj.take' => [$A, 1, 'pjTake'], 'cfg.feat' => [$A, 1, 'pjBobot'],
    'cfg.save' => [$A, 1, 'cfgSave'], 'cfg.copy' => [$A, 1, 'cfgCopy'], 'cfg.rules' => [$A, 1, 'cfgRules'], 'cfg.prog' => [$A, 1, 'cfgProg'], 'vio.add' => [['admin', 'viewer'], 1, 'vioAdd'], 'vio.del' => [['admin', 'viewer'], 1, 'vioDel'],
    'kpi.close' => [$A, 1, 'kpiClose'], 'kpi.reopen' => [$A, 1, 'kpiReopen'], 'kpi.adjust' => [['viewer'], 1, 'kpiAdjust'], 'kpi.adjust.revert' => [['viewer'], 1, 'kpiAdjustRevert'],
    'user.add' => [$A, 1, 'userAdd'], 'user.update' => [$A, 1, 'userUpdate'], 'user.link' => [$A, 1, 'userLink'], 'user.pin' => [$A, 1, 'userPin'], 'user.awal' => [$A, 1, 'userAksesAwal'], 'user.active' => [$A, 1, 'userActive'], 'user.nominal' => [$A, 1, 'userNominal'], 'user.dev.del' => [$A, 1, 'userDevDel'], 'key.new' => [$A, 1, 'keyNew'],
    'holiday.add' => [$A, 1, 'holidayAdd'], 'holiday.remove' => [$A, 1, 'holidayRemove'], 'settings.save' => [$A, 1, 'settingsSave'], 'export.csv' => [$S, 0, 'exportCsv'],
    'me.pin' => [$S, 0, 'mePin'], 'me.logout' => [$S, 1, 'meLogout'],
  ];
}
/* $siapa = fungsi yang mengembalikan pengguna; dipanggil lagi di dalam kunci tulis supaya hak akses selalu terbaru */
function jalankan($siapa, $act, $p) {
  try {
    if (!is_array($p)) $p = []; $u = $siapa(); if (!$u) fail('Sesi berakhir. Silakan masuk lagi.', 'AUTH'); $a = aksi()[$act] ?? null; if (!$a) fail('Aksi tidak dikenal.'); if (!in_array($u['role'], $a[0], true)) fail('Ditolak server: peran kamu tidak punya izin untuk aksi ini.', 'FORBID');
    if ($a[1]) $r = Db::tx(function () use ($siapa, $a, $p) { $u = $siapa(); if (!$u) fail('Sesi berakhir. Silakan masuk lagi.', 'AUTH'); if (!in_array($u['role'], $a[0], true)) fail('Ditolak server.', 'FORBID'); return $a[2]($u, $p); }); else $r = $a[2]($u, $p);
    $o = ['ok' => true, 'data' => $r]; if ($a[1] && $act !== 'me.logout' && isMonth($p['_m'] ?? null)) { try { $n = $siapa(); if ($n) $o['state'] = loadAll($n, ['month' => $p['_m']]); } catch (Throwable $e) { error_log('kpidata state: ' . $e->getMessage()); } } return $o;
  } catch (KpiError $e) { return ['ok' => false, 'error' => $e->getMessage(), 'code' => $e->kode]; }
  catch (Throwable $e) { error_log('kpidata ' . $act . ': ' . $e->getMessage() . ' @' . basename($e->getFile()) . ':' . $e->getLine()); return ['ok' => false, 'error' => 'Terjadi kesalahan di server. Coba lagi; data tidak dianggap tersimpan.', 'code' => 'SERVER']; }
}
