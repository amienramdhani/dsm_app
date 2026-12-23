<?php
/* KPI Monitoring (kpidata): konfigurasi, util, waktu WIB, dan akses SQLite. Terpisah dari DSM. */
if (PHP_VERSION_ID < 70400) { http_response_code(500); exit('Butuh PHP 7.4 atau lebih baru.'); }
date_default_timezone_set('Asia/Jakarta');
mb_internal_encoding('UTF-8');
ini_set('display_errors', '0');
ini_set('serialize_precision', '-1');

class KpiError extends Exception {
  public $kode;
  function __construct($m, $kode = 'ERR') { parent::__construct($m); $this->kode = $kode; }
}
function fail($m, $kode = 'ERR') { throw new KpiError($m, $kode); }

/* ---------- konfigurasi ---------- */
function conf($k, $def = null) {
  static $c = null;
  if ($c === null) { $f = dirname(__DIR__) . '/config.local.php'; $c = is_file($f) ? (array)(include $f) : []; if (PHP_SAPI === 'cli' || PHP_SAPI === 'cli-server') { $e = getenv('KPIDATA_DIR'); if ($e) $c['data_dir'] = $e; } }
  return isset($c[$k]) && $c[$k] !== '' ? $c[$k] : $def;
}
function dataDir() { return rtrim(str_replace('\\', '/', conf('data_dir', dirname(__DIR__) . '/data')), '/'); }
/* true bila folder data berada di dalam folder aplikasi (bisa terjangkau web) */
function dataDiWeb() {
  $d = realpath(dataDir()) ?: dataDir(); $d = str_replace('\\', '/', $d);
  $roots = [realpath(dirname(__DIR__, 2))]; if (!empty($_SERVER['DOCUMENT_ROOT'])) $roots[] = realpath($_SERVER['DOCUMENT_ROOT']);
  foreach ($roots as $r) { if (!$r) continue; $r = rtrim(str_replace('\\', '/', $r), '/'); if ($r !== '' && stripos($d . '/', $r . '/') === 0) return true; }
  return false;
}
function webApache() { return stripos($_SERVER['SERVER_SOFTWARE'] ?? '', 'apache') !== false; }
/* Selain Apache, .htaccess tidak berlaku: data di dalam folder web bisa diunduh orang → aplikasi menolak jalan */
function dataAman() { return in_array(PHP_SAPI, ['cli', 'cli-server'], true) || !dataDiWeb() || webApache(); }
function siapkanFolder() {
  $d = dataDir();
  if (!is_dir($d) && !@mkdir($d, 0770, true)) fail('Folder data tidak bisa dibuat. Cek izin tulis atau isi data_dir di config.local.php.', 'SETUP');
  if (!is_writable($d)) fail('Folder data tidak bisa ditulis oleh PHP. Cek izin folder.', 'SETUP');
  if (!is_file("$d/.htaccess")) @file_put_contents("$d/.htaccess", "Require all denied\n");
  if (!is_file("$d/index.html")) @file_put_contents("$d/index.html", '');
  foreach (['files', 'backup', 'impor'] as $s) if (!is_dir("$d/$s")) @mkdir("$d/$s", 0770, true);
  return $d;
}

/* ---------- waktu (selalu WIB) ---------- */
class Waktu { static $paku = null; }
function nowTs() { return Waktu::$paku !== null ? Waktu::$paku : time(); }
function nowIso() { return date('Y-m-d\TH:i:s', nowTs()); }
function todayStr() { return date('Y-m-d', nowTs()); }
const BULAN = ['Jan', 'Feb', 'Mar', 'Apr', 'Mei', 'Jun', 'Jul', 'Agu', 'Sep', 'Okt', 'Nov', 'Des'];
function niceD($d) { return $d ? ((int)substr($d, 8, 2)) . ' ' . BULAN[(int)substr($d, 5, 2) - 1] . ' ' . substr($d, 0, 4) : '—'; }
function niceM($m) { return BULAN[(int)substr($m, 5, 2) - 1] . ' ' . substr($m, 0, 4); }
function bulanGeser($m, $n) { $x = (int)substr($m, 0, 4) * 12 + (int)substr($m, 5, 2) - 1 + $n; return sprintf('%04d-%02d', intdiv($x, 12), $x % 12 + 1); }

/* ---------- validasi ---------- */
function isDate($s) { return is_string($s) && preg_match('/^\d{4}-\d{2}-\d{2}$/D', $s) && checkdate((int)substr($s, 5, 2), (int)substr($s, 8, 2), (int)substr($s, 0, 4)); }
function isMonth($s) { return is_string($s) && preg_match('/^\d{4}-(0[1-9]|1[0-2])$/D', $s) === 1; }
function isTime($s) { return is_string($s) && preg_match('/^([01]\d|2[0-3]):[0-5]\d$/D', $s) === 1; }
function isDateTime($s) { return is_string($s) && preg_match('/^\d{4}-\d{2}-\d{2}T([01]\d|2[0-3]):[0-5]\d$/D', $s) && isDate(substr($s, 0, 10)); }
function clean($v, $max = 500) {
  if ($v === null || is_array($v) || is_object($v)) return '';
  if ($v === true) $v = 'true'; elseif ($v === false) $v = 'false';
  $v = (string)$v; if (!mb_check_encoding($v, 'UTF-8')) $v = mb_convert_encoding($v, 'UTF-8', 'UTF-8');
  return mb_substr(trim(preg_replace('/[\x00-\x08\x0B\x0C\x0E-\x1F]/', '', $v)), 0, $max);
}
function oneOf($v, $list, $label = 'Nilai') { if (!in_array($v, $list, true)) fail($label . ' tidak valid.'); return $v; }
function num($x) { $x = $x + 0; return is_float($x) && floor($x) === $x && abs($x) < 1e15 ? (int)$x : $x; }
function toNum($v, $label = 'Angka', $min = null) {
  if ($v === null || $v === '' || is_bool($v) || is_array($v)) $v = ($v === '' || $v === null) ? 0 : 'x';
  if (!is_numeric($v) || !is_finite((float)$v) || ($min !== null && (float)$v < $min)) fail($label . ' tidak valid.');
  return num($v);
}
/* pembulatan sama dengan Math.round JavaScript (0,5 selalu ke atas) */
function jsRound($x) { return floor($x + 0.5); }
function r1($x) { return num(jsRound($x * 10) / 10); }
function s($p, $k, $def = '') { return isset($p[$k]) && !is_array($p[$k]) ? (string)$p[$k] : $def; }

/* ---------- ID & token ---------- */
function newId($pre) { return $pre . '_' . bin2hex(random_bytes(6)); }
function newToken() { return bin2hex(random_bytes(24)); }
function sidik($t) { return hash('sha256', 'kpidata|' . $t); }

/* ---------- CSV (anti CSV-injection) ---------- */
function csvCell($v) { $v = $v === null ? '' : (string)$v; if (preg_match('/^[=+\-@\t\r]/', $v)) $v = "'" . $v; return '"' . str_replace('"', '""', $v) . '"'; }
function toCsv($rows) { return "\xEF\xBB\xBF" . implode("\r\n", array_map(function ($r) { return implode(',', array_map('csvCell', $r)); }, $rows)); }
function js($v) { return json_encode($v, JSON_UNESCAPED_UNICODE | JSON_UNESCAPED_SLASHES | JSON_INVALID_UTF8_SUBSTITUTE); }

/* ================= SKEMA =================
   'nama_kolom:properti:tipe'  tipe: s teks | n angka | b benar/salah | ja daftar JSON | jo objek JSON
   Nama kolom sama dengan Google Sheets lama supaya impor cocok berdasarkan nama. Kolom baru cukup ditambah di sini. */
const SCHEMA = [
  'APP_SETTINGS' => ['key:id:s', 'value:value:s', 'type:type:s', 'effective_from:from:s'],
  'USERS' => ['user_id:id:s', 'name:name:s', 'email:email:s', 'role:role:s', 'active:active:b', 'joined_at:joined:s', 'can_see_nominal:nominal:b', 'last_opened_at:last:s', 'other_division:other:b',
    'link_hash:linkHash:s', 'recovery_hash:recHash:s', 'pin_hash:pinHash:s', 'pin_temp:pinTemp:b', 'pin_fail:pinFail:n', 'pin_lock:pinLock:s'],
  'TASK_MASTER' => ['task_id:id:s', 'owner_user_id:owner:s', 'name:name:s', 'category:cat:s', 'schedule_json:sch:jo', 'cutoff_time:cutoff:s', 'valid_from:from:s', 'valid_to:to:s', 'status:status:s', 'sort_order:ord:n', 'description:desc:s', 'created_by:createdBy:s', 'updated_by:updatedBy:s', 'hidden_periods_json:gaps:ja'],
  'TASK_MASTER_VERSIONS' => ['version_id:id:s', 'task_id:task:s', 'effective_from:from:s', 'effective_to:to:s', 'schedule_json:sch:jo', 'cutoff_time:cutoff:s', 'previous_json:prev:jo', 'new_json:next:jo', 'changed_by:by:s'],
  'ROUTINE_CHECKINS' => ['checkin_id:id:s', 'task_id:task:s', 'owner_user_id:owner:s', 'report_date:date:s', 'checked_at_server:checkedAt:s', 'actual_report_at:actualAt:s', 'status:status:s', 'complaint_flag:cmp:b', 'error_flag:err:b', 'revision_flag:rev:b', 'notes:note:s', 'is_void:void:b', 'actual_time_edited:edited:b', 'edited_at_server:editedAt:s', 'edited_by:editedBy:s', 'edit_reason:reason:s', 'complaint_detail:cmpDetail:s', 'resolution_status:cmpRes:s', 'history_json:hist:ja', 'void_at:voidAt:s', 'void_by:voidBy:s', 'void_reason:voidReason:s'],
  'EXTRA_TASKS' => ['extra_task_id:id:s', 'owner_user_id:owner:s', 'task_date:date:s', 'title:title:s', 'description:desc:s', 'status:status:s', 'actual_completed_at:doneAt:s', 'priority:prio:s', 'notes:note:s', 'updated_by:updatedBy:s'],
  'LEAVE_REQUESTS' => ['leave_id:id:s', 'owner_user_id:owner:s', 'leave_type:type:s', 'start_date:from:s', 'end_date:to:s', 'reason:reason:s', 'status:status:s', 'reviewer_user_id:reviewerId:s', 'reviewer_name:by:s', 'reviewed_at:reviewedAt:s', 'review_note:note:s'],
  'HOLIDAY_CALENDAR' => ['holiday_id:id:s', 'date:d:s', 'label:l:s', 'applies_to:applies:s'],
  'INCENTIVES' => ['incentive_id:id:s', 'type:type:s', 'period_label:label:s', 'performance_period:pp:s', 'payout_month:pm:s', 'calc_due_date:calcDue:s', 'calculated_at:calcAt:s', 'pay_due_date:payDue:s', 'paid_at:paidAt:s', 'amount_idr:amt:n', 'revision_count:rev:n', 'revision_log_json:revLog:ja', 'error_flag:err:b', 'error_note:errNote:s', 'status:status:s', 'notes:note:s', 'updated_by:updatedBy:s', 'status_log_json:stLog:ja', 'is_deleted:deleted:b'],
  'ATTACHMENTS' => ['attachment_id:id:s', 'entity_type:et:s', 'entity_id:eid:s', 'drive_file_id:fid:s', 'file_name:name:s', 'mime_type:mime:s', 'size_bytes:size:n', 'uploaded_by:byId:s', 'uploaded_by_name:by:s', 'uploaded_at:at:s', 'is_deleted:deleted:b', 'deleted_by:deletedBy:s', 'deleted_at:deletedAt:s'],
  'DSM_MILESTONES' => ['milestone_id:id:s', 'title:title:s', 'description:desc:s', 'phase:phase:s', 'planned_date:planned:s', 'actual_date:actual:s', 'status:status:s', 'pic_user_id:pic:s', 'priority:prio:s', 'weight:w:n', 'is_go_live:gl:b', 'notes:note:s', 'is_deleted:deleted:b', 'project_month:mo:s'],
  'DSM_FEATURES' => ['feature_id:id:s', 'title:name:s', 'module:mod:s', 'description:desc:s', 'pic_user_id:pic:s', 'start_date:start:s', 'due_date:due:s', 'completed_date:done:s', 'status:status:s', 'priority:prio:s', 'weight:w:n', 'release_label:rel:s', 'notes:note:s', 'is_deleted:deleted:b', 'project_month:mo:s', 'source_id:src:s'],
  'KPI_CONFIG' => ['config_id:id:s', 'period_start:from:s', 'period_end:to:s', 'report_weight:wr:n', 'incentive_weight:wi:n', 'dsm_weight:wd:n', 'formula_policy_json:policy:jo', 'status:status:s', 'changed_by:by:s'],
  'KPI_MONTHS' => ['period:id:s', 'items_json:items:ja', 'project_json:pj:jo', 'history_json:h:ja'],
  'KPI_ADJUST' => ['adjust_id:id:s', 'period:p:s', 'indicator:k:s', 'score:score:n', 'system_score:sys:n', 'reason:reason:s', 'adjusted_by_id:byId:s', 'adjusted_by:by:s', 'adjusted_at:at:s', 'is_revert:revert:b'],
  'KPI_SNAPSHOTS' => ['snapshot_id:id:s', 'period:p:s', 'config_id:cfg:s', 'report_score:rs:n', 'incentive_score:ics:n', 'dsm_score:ds:n', 'total_points:total:n', 'snapshot_at:at:s', 'is_final:final:b', 'calculation_detail_json:detail:jo', 'closed_by:by:s', 'reopened_at:reopenedAt:s', 'reopen_reason:reopenReason:s'],
  'AUDIT_LOG' => ['audit_id:id:s', 'entity_type:ent:s', 'entity_id:eid:s', 'action:act:s', 'actor_user_id:byId:s', 'actor_name:by:s', 'action_at_server:at:s', 'before_json:before:jo', 'after_json:after:jo', 'reason:reason:s', 'owner_user_id:owner:s', 'source:src:s', 'summary:txt:s'],
  'DEVICES' => ['device_id:id:s', 'user_id:user:s', 'device_hash:hash:s', 'label:label:s', 'last_at:last:s'],
  'SESSIONS' => ['session_id:id:s', 'user_id:user:s', 'token_hash:hash:s', 'device_id:dev:s', 'last_at:last:s'],
];
const INDEKS = [
  'CREATE UNIQUE INDEX IF NOT EXISTS ux_checkin ON ROUTINE_CHECKINS(task_id, report_date) WHERE is_void = 0',
  'CREATE INDEX IF NOT EXISTS ix_checkin_tgl ON ROUTINE_CHECKINS(report_date)',
  'CREATE INDEX IF NOT EXISTS ix_audit_owner ON AUDIT_LOG(owner_user_id)',
  'CREATE UNIQUE INDEX IF NOT EXISTS ux_sesi ON SESSIONS(token_hash)',
  'CREATE UNIQUE INDEX IF NOT EXISTS ux_dev ON DEVICES(user_id, device_hash)',
  'CREATE UNIQUE INDEX IF NOT EXISTS ux_snap ON KPI_SNAPSHOTS(period) WHERE is_final = 1',
  'CREATE TABLE IF NOT EXISTS LOGIN_FAILS (ip TEXT, at INTEGER)',
];
function cols($t) {
  static $c = [];
  if (!isset($c[$t])) { if (!isset(SCHEMA[$t])) throw new Exception("Tabel tidak dikenal: $t"); $c[$t] = array_map(function ($x) { $p = explode(':', $x); return ['col' => $p[0], 'prop' => $p[1], 'type' => $p[2]]; }, SCHEMA[$t]);
    if ($t !== 'AUDIT_LOG') { $c[$t][] = ['col' => 'created_at', 'prop' => 'createdAt', 'type' => 's']; $c[$t][] = ['col' => 'updated_at', 'prop' => 'updatedAt', 'type' => 's']; } }
  return $c[$t];
}

class Db {
  static $pdo = null; static $cache = []; static $dalam = 0;
  static function buka() {
    if (self::$pdo) return self::$pdo;
    if (!in_array('sqlite', PDO::getAvailableDrivers(), true)) fail('Ekstensi PHP pdo_sqlite belum aktif.', 'SETUP');
    if (!dataAman()) fail('Folder data masih di dalam folder web, dan server ini bukan Apache. Isi data_dir di config.local.php dengan folder di luar web.', 'SETUP');
    $f = siapkanFolder() . '/kpi.db';
    $p = new PDO('sqlite:' . $f, null, null, [PDO::ATTR_ERRMODE => PDO::ERRMODE_EXCEPTION, PDO::ATTR_DEFAULT_FETCH_MODE => PDO::FETCH_ASSOC, PDO::ATTR_TIMEOUT => 20]);
    $p->exec('PRAGMA busy_timeout=20000'); $p->exec('PRAGMA journal_mode=WAL'); $p->exec('PRAGMA synchronous=NORMAL');
    self::$pdo = $p; self::skema(); return $p;
  }
  static function skema() {
    $p = self::$pdo; $v = crc32(js(SCHEMA) . js(INDEKS)) & 0x7fffffff;
    if ((int)$p->query('PRAGMA user_version')->fetchColumn() === $v) return;
    $p->exec('BEGIN IMMEDIATE');
    try {
      foreach (SCHEMA as $t => $_) {
        $ada = array_column($p->query("PRAGMA table_info($t)")->fetchAll(), 'name');
        $def = function ($c, $i) { $ty = $c['type'] === 'n' ? 'NUMERIC' : ($c['type'] === 'b' ? 'INTEGER' : 'TEXT'); return '"' . $c['col'] . '" ' . $ty . ($i === 0 ? ' PRIMARY KEY' : ($c['type'] === 'n' || $c['type'] === 'b' ? ' NOT NULL DEFAULT 0' : " NOT NULL DEFAULT ''")); };
        if (!$ada) { $d = []; foreach (cols($t) as $i => $c) $d[] = $def($c, $i); $p->exec("CREATE TABLE $t (" . implode(', ', $d) . ')'); }
        else foreach (cols($t) as $i => $c) if (!in_array($c['col'], $ada, true)) $p->exec("ALTER TABLE $t ADD COLUMN " . $def($c, $i));
      }
      foreach (INDEKS as $q) $p->exec($q);
      $p->exec("PRAGMA user_version=$v"); $p->exec('COMMIT');
    } catch (Throwable $e) { $p->exec('ROLLBACK'); throw $e; }
  }
  /* semua tulis lewat sini: kunci tulis diambil di awal, jadi dua orang menyimpan bersamaan bergantian */
  static function tx($fn) {
    $p = self::buka(); if (self::$dalam) return $fn();
    try { $p->exec('BEGIN IMMEDIATE'); } catch (PDOException $e) { fail('Server sedang sibuk menyimpan data lain. Coba lagi sebentar.', 'BUSY'); }
    self::$dalam = 1; self::$cache = [];
    try { $r = $fn(); $p->exec('COMMIT'); self::$dalam = 0; return $r; }
    catch (Throwable $e) { self::$dalam = 0; self::$cache = []; try { $p->exec('ROLLBACK'); } catch (Throwable $x) { } throw $e; }
  }
  static function q($sql, $a = []) { $s = self::buka()->prepare($sql); $s->execute($a); return $s; }
  static function _obj($t, $r) {
    $o = [];
    foreach (cols($t) as $c) { $v = $r[$c['col']] ?? null;
      switch ($c['type']) {
        case 'n': $o[$c['prop']] = is_numeric($v) ? num($v) : 0; break;
        case 'b': $o[$c['prop']] = (bool)$v; break;
        case 'ja': $x = json_decode((string)$v, true); $o[$c['prop']] = is_array($x) ? $x : []; break;
        case 'jo': $o[$c['prop']] = $v === null || $v === '' ? null : json_decode($v, true); break;
        default: $o[$c['prop']] = $v === null ? '' : (string)$v; } }
    return $o;
  }
  static function _val($c, $v) {
    switch ($c['type']) {
      case 'n': return is_numeric($v) ? num($v) : 0;
      case 'b': return $v ? 1 : 0;
      case 'ja': return js(is_array($v) ? $v : []);
      case 'jo': return $v === null ? '' : js($v);
      default: return $v === null ? '' : (string)$v; }
  }
  static function where($t, $w, $a = [], $akhir = '') { return array_map(function ($r) use ($t) { return Db::_obj($t, $r); }, self::q("SELECT * FROM $t WHERE $w ORDER BY rowid $akhir", $a)->fetchAll()); }
  static function all($t) { if (!isset(self::$cache[$t])) self::$cache[$t] = self::where($t, '1'); return self::$cache[$t]; }
  static function get($t, $id) { if (!is_string($id) || $id === '') return null; $r = self::where($t, '"' . cols($t)[0]['col'] . '" = ?', [$id]); return $r[0] ?? null; }
  static function insert($t, $o) {
    $ts = nowIso(); if ($t !== 'AUDIT_LOG') { $o['createdAt'] = $o['createdAt'] ?? $ts; $o['updatedAt'] = $ts; }
    $c = cols($t); $v = []; foreach ($c as $x) $v[] = self::_val($x, $o[$x['prop']] ?? null);
    self::q("INSERT INTO $t (" . implode(',', array_map(function ($x) { return '"' . $x['col'] . '"'; }, $c)) . ') VALUES (' . rtrim(str_repeat('?,', count($c)), ',') . ')', $v);
    unset(self::$cache[$t]); return self::get($t, $o['id']);
  }
  static function update($t, $id, $p) {
    if ($t !== 'AUDIT_LOG') $p['updatedAt'] = nowIso();
    $s = []; $v = []; foreach (cols($t) as $i => $x) if ($i && array_key_exists($x['prop'], $p)) { $s[] = '"' . $x['col'] . '"=?'; $v[] = self::_val($x, $p[$x['prop']]); }
    $v[] = $id; $q = self::q("UPDATE $t SET " . implode(',', $s) . ' WHERE "' . cols($t)[0]['col'] . '"=?', $v);
    if (!$q->rowCount()) fail('Data tidak ditemukan.');
    unset(self::$cache[$t]); return self::get($t, $id);
  }
  static function simpan($t, $o) { return self::get($t, $o['id']) ? self::update($t, $o['id'], $o) : self::insert($t, $o); }
}

/* ---------- pengaturan ---------- */
const SETTING_DEF = ['max_attach_mb' => '5', 'hold_open_complaint' => 'false', 'pay_in_score' => 'false', 'kpi_target' => '85'];
function getSettings() {
  $m = SETTING_DEF; foreach (Db::all('APP_SETTINGS') as $x) $m[$x['id']] = $x['value'];
  return ['holdComplaint' => $m['hold_open_complaint'] === 'true', 'payInScore' => $m['pay_in_score'] === 'true', 'maxAttachMb' => max(1, min(10, (int)$m['max_attach_mb'] ?: 5)), 'target' => max(50, min(100, (int)$m['kpi_target'] ?: 85))];
}
function setSetting($k, $v, $type = 's') { Db::simpan('APP_SETTINGS', ['id' => $k, 'value' => is_bool($v) ? ($v ? 'true' : 'false') : (string)$v, 'type' => $type, 'from' => todayStr()]); }

/* ---------- audit: hanya ditambah ---------- */
function audit($user, $ent, $eid, $act, $txt, $before = null, $after = null, $reason = '', $owner = '') {
  Db::insert('AUDIT_LOG', ['id' => newId('a'), 'ent' => $ent, 'eid' => (string)$eid, 'act' => $act, 'byId' => $user ? $user['id'] : 'system', 'by' => $user ? $user['name'] : 'Sistem', 'at' => nowIso(), 'before' => $before, 'after' => $after, 'reason' => $reason, 'owner' => $owner, 'src' => 'web', 'txt' => $txt]);
}
function cari($a, $k, $v) { foreach ($a as $x) if (($x[$k] ?? null) === $v) return $x; return null; }

/* ---------- cadangan harian: 14 file terakhir ---------- */
function cadangan($label = '') {
  $d = dataDir() . '/backup'; $f = $d . '/kpi-' . todayStr() . ($label ? '-' . $label . '-' . date('His', nowTs()) : '') . '.db';
  if (is_file($f)) return $f;
  $tmp = $f . '.' . bin2hex(random_bytes(3)) . '.tmp';
  try { Db::buka()->exec('VACUUM INTO ' . Db::$pdo->quote($tmp)); @rename($tmp, $f); }
  catch (Throwable $e) { @unlink($tmp); error_log('kpidata cadangan gagal: ' . $e->getMessage()); return ''; }
  $a = glob($d . '/kpi-????-??-??.db') ?: []; sort($a); while (count($a) > 14) @unlink(array_shift($a));
  $b = glob($d . '/kpi-*-impor-*.db') ?: []; sort($b); while (count($b) > 5) @unlink(array_shift($b));
  return $f;
}
