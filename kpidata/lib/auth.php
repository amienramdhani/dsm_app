<?php
/* Cara masuk. Atasan dan Management: link khusus (maks. 2 perangkat). Admin, Tim, dan Divisi lain: pilih nama + PIN 4 angka.
   Yang disimpan di database hanya sidik (hash) token dan PIN, jadi link/PIN hanya terlihat sekali saat dibuat. */
const ROLES = ['admin', 'viewer', 'management', 'member'];
const MAKS_PERANGKAT = 2;
function pakaiLink($u) { return isRO($u); }
function isHttps() { return (!empty($_SERVER['HTTPS']) && $_SERVER['HTTPS'] !== 'off') || (($_SERVER['HTTP_X_FORWARDED_PROTO'] ?? '') === 'https'); }
function basePath() { return rtrim(str_replace('\\', '/', dirname($_SERVER['SCRIPT_NAME'] ?? '/')), '/') . '/'; }
function taruhCookie($n, $v, $hapus = false) { setcookie($n, $v, ['expires' => $hapus ? 1 : time() + 390 * 86400, 'path' => basePath(), 'secure' => isHttps(), 'httponly' => true, 'samesite' => 'Lax']); if ($hapus) unset($_COOKIE[$n]); else $_COOKIE[$n] = $v; }
function tokenOk($t) { return is_string($t) && preg_match('/^[a-f0-9]{48}$/D', $t) === 1; }
function labelPerangkat($ua) {
  $o = preg_match('/iPhone/i', $ua) ? 'iPhone' : (preg_match('/iPad/i', $ua) ? 'iPad' : (preg_match('/Android/i', $ua) ? 'Android' : (preg_match('/Windows/i', $ua) ? 'Windows' : (preg_match('/Macintosh/i', $ua) ? 'Mac' : (preg_match('/Linux/i', $ua) ? 'Linux' : 'Perangkat')))));
  $b = preg_match('/Edg/i', $ua) ? 'Edge' : (preg_match('/OPR|Opera/i', $ua) ? 'Opera' : (preg_match('/SamsungBrowser/i', $ua) ? 'Samsung Internet' : (preg_match('/Firefox|FxiOS/i', $ua) ? 'Firefox' : (preg_match('/Chrome|CriOS/i', $ua) ? 'Chrome' : (preg_match('/Safari/i', $ua) ? 'Safari' : 'Browser'))))); return $o . ' · ' . $b;
}
/* pengguna dari cookie sesi; null bila belum masuk, sudah logout, dimatikan, atau link/PIN diganti */
function penggunaSesi($sentuh = false) {
  $t = $_COOKIE['kpi_s'] ?? ''; if (!tokenOk($t)) return null; $s = Db::where('SESSIONS', 'token_hash=?', [sidik($t)])[0] ?? null; if (!$s) return null; $u = Db::get('USERS', $s['user']); if (!$u || !$u['active'] || !in_array($u['role'], ROLES, true)) return null; $u['_sesi'] = $s['id']; $u['_dev'] = $s['dev'];
  if ($sentuh) { taruhCookie('kpi_s', $t); if (tokenOk($_COOKIE['kpi_d'] ?? '')) taruhCookie('kpi_d', $_COOKIE['kpi_d']); if (!$s['last'] || d_mins(nowIso(), $s['last']) >= 5) try { Db::tx(function () use ($s, $u) { $n = nowIso(); Db::update('SESSIONS', $s['id'], ['last' => $n]); Db::update('USERS', $u['id'], ['last' => substr($n, 0, 16)]); if (Db::get('DEVICES', $s['dev'])) Db::update('DEVICES', $s['dev'], ['last' => $n]); }); } catch (Throwable $e) { error_log('kpidata sentuh: ' . $e->getMessage()); } }
  return $u;
}
function mulaiSesi($u) {      // panggil di dalam Db::tx
  $d = tokenOk($_COOKIE['kpi_d'] ?? '') ? $_COOKIE['kpi_d'] : newToken(); $h = sidik($d); $dv = Db::where('DEVICES', 'user_id=? AND device_hash=?', [$u['id'], $h])[0] ?? null;
  if (!$dv) { if (pakaiLink($u) && count(Db::where('DEVICES', 'user_id=?', [$u['id']])) >= MAKS_PERANGKAT) fail('Link ini sudah dipakai di ' . MAKS_PERANGKAT . ' perangkat. Minta link baru ke Admin.', 'DEVICE'); $dv = Db::insert('DEVICES', ['id' => newId('d'), 'user' => $u['id'], 'hash' => $h, 'label' => labelPerangkat($_SERVER['HTTP_USER_AGENT'] ?? ''), 'last' => nowIso()]); }
  $t = newToken(); Db::q('DELETE FROM SESSIONS WHERE user_id=? AND device_id=?', [$u['id'], $dv['id']]); if (tokenOk($_COOKIE['kpi_s'] ?? '')) Db::q('DELETE FROM SESSIONS WHERE token_hash=?', [sidik($_COOKIE['kpi_s'])]);
  Db::insert('SESSIONS', ['id' => newId('z'), 'user' => $u['id'], 'hash' => sidik($t), 'dev' => $dv['id'], 'last' => nowIso()]); Db::update('USERS', $u['id'], ['last' => substr(nowIso(), 0, 16)]); return [$t, $d];
}
function cabutSesi($uid, $kecuali = '', $perangkat = true) { Db::q('DELETE FROM SESSIONS WHERE user_id=? AND session_id<>?', [$uid, $kecuali]); if ($perangkat) Db::q('DELETE FROM DEVICES WHERE user_id=? AND device_id NOT IN (SELECT device_id FROM SESSIONS WHERE user_id=?)', [$uid, $uid]); }

/* ---------- PIN ---------- */
function pinGampang($p) { if (preg_match('/^(\d)\1{3}$/', $p)) return true; if (strpos('01234567890', $p) !== false || strpos('09876543210', $p) !== false) return true; return in_array($p, ['1212', '1122', '2580', '1010', '2000', '2020', '6969', '1313'], true); }
function pinAcak() { do { $p = str_pad((string)random_int(0, 9999), 4, '0', STR_PAD_LEFT); } while (pinGampang($p)); return $p; }
function cekPinBaru($p, $lama = '') { if (!is_string($p) || !preg_match('/^\d{4}$/D', $p)) fail('PIN harus 4 angka.'); if (pinGampang($p)) fail('PIN itu terlalu gampang ditebak. Pilih angka lain.'); if ($p === $lama) fail('PIN baru harus beda dari PIN sekarang.'); }
function pinTerkunci($u) { if ($u['pinLock'] === 'admin') return 'admin'; return $u['pinLock'] !== '' && $u['pinLock'] > nowIso() ? substr($u['pinLock'], 11, 5) : ''; }
function _ip() { return $_SERVER['REMOTE_ADDR'] ?? '-'; }
function cekIp() { Db::q('DELETE FROM LOGIN_FAILS WHERE at < ?', [nowTs() - 900]); if ((int)Db::q('SELECT COUNT(*) FROM LOGIN_FAILS WHERE ip=?', [_ip()])->fetchColumn() >= 40) fail('Terlalu banyak percobaan salah dari jaringan ini. Coba lagi 15 menit lagi.', 'LOCK'); }
function gagalIp() { Db::q('INSERT INTO LOGIN_FAILS(ip, at) VALUES(?,?)', [_ip(), nowTs()]); }
/* hasil: ['u'=>user] atau ['err'=>pesan]; hitungan salah tetap tersimpan karena tidak melempar galat di dalam transaksi */
function cekPin($id, $pin) {
  return Db::tx(function () use ($id, $pin) {
    cekIp(); $u = Db::get('USERS', $id); if (!$u || !$u['active'] || pakaiLink($u)) return ['err' => 'Nama tidak ditemukan. Muat ulang halaman.']; $minta = isAdmin($u) ? 'Buka dengan kunci cadangan.' : 'Minta Admin RESET PIN.'; if ($u['pinHash'] === '') return ['err' => isAdmin($u) ? 'PIN Admin belum dibuat. Jalankan perintah admin-baru.php atau pakai kunci cadangan.' : 'PIN kamu belum dibuat. Minta ke Admin.'];
    $k = pinTerkunci($u); if ($k === 'admin') return ['err' => 'PIN terkunci karena salah 10 kali. ' . $minta]; if ($k) return ['err' => "PIN salah 5 kali. Coba lagi setelah jam $k."];
    if (is_string($pin) && password_verify($pin, $u['pinHash'])) { if ($u['pinFail']) Db::update('USERS', $id, ['pinFail' => 0, 'pinLock' => '']); return ['u' => $u]; }
    gagalIp(); $n = $u['pinFail'] + 1; $l = $n >= 10 ? 'admin' : ($n === 5 ? date('Y-m-d\TH:i:s', nowTs() + 900) : ''); Db::update('USERS', $id, ['pinFail' => $n, 'pinLock' => $l]); if ($l) audit(null, 'Pengguna', $id, 'PIN terkunci', $u['name'] . " · salah $n kali");
    return ['err' => $n >= 10 ? 'PIN terkunci karena salah 10 kali. ' . $minta : ($n === 5 ? 'PIN salah 5 kali. Terkunci 15 menit.' : 'PIN salah. ' . (($n < 5 ? 5 : 10) - $n) . ' kali lagi terkunci.')];
  });
}

/* ================= aksi halaman masuk (belum punya sesi) ================= */
function masukNama() { $o = []; foreach (Db::all('USERS') as $u) if ($u['active'] && !pakaiLink($u)) $o[] = ['id' => $u['id'], 'name' => $u['name'], 'other' => $u['other'], 'adm' => isAdmin($u)]; usort($o, function ($a, $b) { return [$a['adm'], $a['other'], mb_strtolower($a['name'])] <=> [$b['adm'], $b['other'], mb_strtolower($b['name'])]; }); return $o; }
function _pasang($k) { taruhCookie('kpi_s', $k[0]); taruhCookie('kpi_d', $k[1]); }
function masukLink($p) {
  $t = $p['k'] ?? ''; $r = Db::tx(function () use ($t) { cekIp(); $u = tokenOk($t) ? (Db::where('USERS', 'link_hash=?', [sidik($t)])[0] ?? null) : null; if (!$u || !$u['active'] || !pakaiLink($u)) { gagalIp(); return null; } return mulaiSesi($u); });
  if (!$r) fail('Link ini salah atau sudah diganti. Minta link baru ke Admin.', 'AUTH'); _pasang($r); return ['ok' => true];
}
function masukPin($p) {
  $pin = s($p, 'pin'); $r = cekPin(s($p, 'id'), $pin); if (isset($r['err'])) fail($r['err'], 'PIN'); $u = $r['u']; $b = s($p, 'baru');
  if ($u['pinTemp']) { if ($b === '') return ['ganti' => true]; cekPinBaru($b, $pin); }
  _pasang(Db::tx(function () use ($u, $b, $pin) { $n = Db::get('USERS', $u['id']); if (!$n || !password_verify($pin, $n['pinHash'])) fail('PIN baru saja diganti. Coba lagi.', 'PIN'); if ($n['pinTemp']) { Db::update('USERS', $u['id'], ['pinHash' => password_hash($b, PASSWORD_DEFAULT), 'pinTemp' => false]); audit($n, 'Pengguna', $u['id'], 'Buat PIN sendiri', $u['name']); } return mulaiSesi($n); })); return ['ok' => true];
}
/* kunci cadangan: sekali pakai. PIN dan semua perangkat Admin lama mati. */
function masukPulih($p) {
  $t = $p['c'] ?? ''; $r = Db::tx(function () use ($t) { cekIp(); $u = tokenOk($t) ? (Db::where('USERS', 'recovery_hash=?', [sidik($t)])[0] ?? null) : null; if (!$u || !$u['active'] || !isAdmin($u)) { gagalIp(); return null; } return adminBaru($u, 'Pulihkan akses lewat kunci cadangan', true); });
  if (!$r) fail('Kunci cadangan ini salah atau sudah pernah dipakai.', 'AUTH'); _pasang($r['sesi']); return ['pin' => $r['pin'], 'kunci' => $r['kunci']];
}
function adminBaru($u, $ket, $sesi) { cabutSesi($u['id']); Db::q('DELETE FROM DEVICES WHERE user_id=?', [$u['id']]); $l = pinAcak(); $k = newToken(); Db::update('USERS', $u['id'], ['linkHash' => '', 'pinHash' => password_hash($l, PASSWORD_DEFAULT), 'pinTemp' => true, 'pinFail' => 0, 'pinLock' => '', 'recHash' => sidik($k), 'active' => true]); audit($u, 'Pengguna', $u['id'], 'Pulihkan akses', $ket); return ['pin' => $l, 'kunci' => $k, 'sesi' => $sesi ? mulaiSesi($u) : null]; }

/* ================= PENGGUNA & PIN (Admin) ================= */
function _usr($p) { $u = Db::get('USERS', s($p, 'id')); if (!$u) fail('Pengguna tidak ditemukan.'); return $u; }
function _akses($u, $t, $sesi = '') { if (pakaiLink($t)) { cabutSesi($t['id'], $sesi); $k = newToken(); Db::update('USERS', $t['id'], ['linkHash' => sidik($k)]); return ['link' => $k]; } cabutSesi($t['id'], $sesi); $p = pinAcak(); Db::update('USERS', $t['id'], ['pinHash' => password_hash($p, PASSWORD_DEFAULT), 'pinTemp' => true, 'pinFail' => 0, 'pinLock' => '']); return ['pin' => $p]; }
function userAdd($u, $p) {
  $n = clean($p['name'] ?? '', 60); if ($n === '') fail('Nama wajib diisi.'); $r = oneOf($p['role'] ?? '', ROLES, 'Role'); foreach (Db::all('USERS') as $x) if ($x['active'] && mb_strtolower($x['name']) === mb_strtolower($n)) fail('Nama itu sudah dipakai pengguna lain.'); $o = $r === 'member' && !empty($p['other']);
  $x = Db::insert('USERS', ['id' => newId('u'), 'name' => $n, 'email' => clean($p['email'] ?? '', 120), 'role' => $r, 'active' => true, 'joined' => todayStr(), 'nominal' => $r === 'viewer' || $r === 'management', 'other' => $o]); audit($u, 'Pengguna', $x['id'], 'Tambah', $n . ' · ' . $r . ($o ? ' (Divisi lain, di luar KPI)' : ''), null, ['name' => $n, 'role' => $r, 'other' => $o]); return ['id' => $x['id'], 'name' => $n] + _akses($u, $x);
}
function userUpdate($u, $p) {
  $x = _usr($p); $n = clean($p['name'] ?? '', 60); if ($n === '') fail('Nama wajib diisi.'); foreach (Db::all('USERS') as $y) if ($y['id'] !== $x['id'] && $y['active'] && mb_strtolower($y['name']) === mb_strtolower($n)) fail('Nama itu sudah dipakai pengguna lain.'); $o = $x['role'] === 'member' && array_key_exists('other', $p) ? !empty($p['other']) : $x['other'];
  Db::update('USERS', $x['id'], ['name' => $n, 'email' => clean($p['email'] ?? '', 120), 'other' => $o]); audit($u, 'Pengguna', $x['id'], 'Ubah', $x['name'] . ' → ' . $n . ($o !== $x['other'] ? ($o ? ' · pindah ke Divisi lain (di luar KPI)' : ' · pindah ke Tim KPI') : ''), ['name' => $x['name'], 'other' => $x['other']], ['name' => $n, 'other' => $o]); return ['id' => $x['id']];
}
function userLink($u, $p) { $x = _usr($p); if (!pakaiLink($x)) fail('Pengguna ini masuk pakai PIN.'); audit($u, 'Pengguna', $x['id'], 'Buat link baru', $x['name'] . ' · link dan perangkat lama mati'); return ['name' => $x['name']] + _akses($u, $x); }
function userPin($u, $p) { $x = _usr($p); if (pakaiLink($x)) fail('Pengguna ini masuk pakai link khusus.'); audit($u, 'Pengguna', $x['id'], 'Reset PIN', $x['name']); return ['name' => $x['name']] + _akses($u, $x, $x['id'] === $u['id'] ? ($u['_sesi'] ?? '') : ''); }
function userAksesAwal($u, $p) { $o = []; foreach (Db::all('USERS') as $x) if ($x['active'] && $x['id'] !== $u['id'] && (pakaiLink($x) ? $x['linkHash'] === '' : $x['pinHash'] === '')) { $o[] = ['name' => $x['name'], 'role' => $x['role']] + _akses($u, $x); audit($u, 'Pengguna', $x['id'], 'Buat akses awal', $x['name']); } if (!$o) fail('Semua pengguna aktif sudah punya link atau PIN.'); return $o; }
function userActive($u, $p) {
  $x = _usr($p); $on = !empty($p['active']); if (!$on && $x['id'] === $u['id']) fail('Admin yang sedang dipakai tidak bisa dinonaktifkan.'); if (!$on && $x['role'] === 'admin') { $n = 0; foreach (Db::all('USERS') as $y) if ($y['role'] === 'admin' && $y['active'] && $y['id'] !== $x['id']) $n++; if (!$n) fail('Harus ada minimal satu Admin aktif.'); }
  if (!$on) Db::q('DELETE FROM SESSIONS WHERE user_id=?', [$x['id']]); Db::update('USERS', $x['id'], ['active' => $on]); audit($u, 'Pengguna', $x['id'], $on ? 'Aktifkan' : 'Nonaktifkan', $x['name'], ['active' => $x['active']], ['active' => $on]); return ['id' => $x['id']];
}
function userNominal($u, $p) { $x = _usr($p); if (!isRO($x)) fail('Hanya untuk role Atasan / Management.'); $v = !empty($p['value']); Db::update('USERS', $x['id'], ['nominal' => $v]); audit($u, 'Pengguna', $x['id'], 'Akses nominal', $x['name'] . ': ' . ($v ? 'boleh' : 'disembunyikan'), ['nominal' => $x['nominal']], ['nominal' => $v]); return ['id' => $x['id']]; }
function userDevDel($u, $p) { $d = Db::get('DEVICES', s($p, 'dev')); if (!$d) fail('Perangkat tidak ditemukan.'); if ($d['id'] === ($u['_dev'] ?? '')) fail('Ini perangkat yang sedang kamu pakai. Pakai LOGOUT.'); Db::q('DELETE FROM SESSIONS WHERE device_id=?', [$d['id']]); Db::q('DELETE FROM DEVICES WHERE device_id=?', [$d['id']]); audit($u, 'Pengguna', $d['user'], 'Hapus perangkat', userName($d['user']) . ' · ' . $d['label']); return ['ok' => true]; }
function keyNew($u, $p) { $k = newToken(); Db::update('USERS', $u['id'], ['recHash' => sidik($k)]); audit($u, 'Pengguna', $u['id'], 'Ganti kunci cadangan', $u['name']); return ['kunci' => $k]; }
function mePin($u, $p) { if (pakaiLink($u)) fail('Akun ini tidak memakai PIN.'); $r = cekPin($u['id'], s($p, 'pin')); if (isset($r['err'])) fail($r['err'], 'PIN'); $b = s($p, 'baru'); cekPinBaru($b, s($p, 'pin')); Db::tx(function () use ($u, $b) { Db::update('USERS', $u['id'], ['pinHash' => password_hash($b, PASSWORD_DEFAULT), 'pinTemp' => false]); audit($u, 'Pengguna', $u['id'], 'Ubah PIN sendiri', $u['name']); }); return ['ok' => true]; }
function meLogout($u, $p) { Db::q('DELETE FROM SESSIONS WHERE session_id=?', [$u['_sesi'] ?? '']); return ['ok' => true]; }

/* ---------- kalender libur & kebijakan ---------- */
function holidayAdd($u, $p) { $d = $p['d'] ?? ''; if (!isDate($d)) fail('Tanggal tidak valid.'); $l = clean($p['l'] ?? '', 80); if ($l === '') fail('Keterangan wajib diisi.'); if (Db::where('HOLIDAY_CALENDAR', 'date=?', [$d])) fail('Tanggal itu sudah ada di kalender libur.'); $h = Db::insert('HOLIDAY_CALENDAR', ['id' => newId('h'), 'd' => $d, 'l' => $l, 'applies' => 'all']); audit($u, 'Kalender', $h['id'], 'Tambah', niceD($d) . ' · ' . $l, null, ['d' => $d, 'l' => $l]); return ['id' => $h['id']]; }
function holidayRemove($u, $p) { $h = Db::get('HOLIDAY_CALENDAR', s($p, 'id')); if (!$h || $h['applies'] === 'removed') fail('Data tidak ditemukan.'); Db::update('HOLIDAY_CALENDAR', $h['id'], ['d' => '9999-12-31', 'l' => '(dihapus) ' . $h['l'], 'applies' => 'removed']); audit($u, 'Kalender', $h['id'], 'Hapus', niceD($h['d']) . ' · ' . $h['l'], ['d' => $h['d'], 'l' => $h['l']]); return ['id' => $h['id']]; }
function settingsSave($u, $p) {
  $b = getSettings(); $mb = (int)floor(toNum($p['maxAttachMb'] ?? '', 'Batas ukuran lampiran', 1)); if ($mb > 10) fail('Batas ukuran lampiran maksimal 10 MB.'); $t = s($p, 'target') === '' ? $b['target'] : (int)round(toNum($p['target'], 'Target KPI', 0)); if ($t < 50 || $t > 100) fail('Target KPI harus antara 50 dan 100.');
  setSetting('hold_open_complaint', !empty($p['holdComplaint']), 'bool'); setSetting('pay_in_score', !empty($p['payInScore']), 'bool'); setSetting('max_attach_mb', $mb, 'n'); setSetting('kpi_target', $t, 'n'); audit($u, 'Pengaturan', 'settings', 'Ubah', 'Kebijakan skor & lampiran', $b, ['holdComplaint' => !empty($p['holdComplaint']), 'payInScore' => !empty($p['payInScore']), 'maxAttachMb' => $mb, 'target' => $t]); return ['ok' => true];
}
