<?php
/* Impor dari Google Sheets (.xlsx) dan zip lampiran Drive. Aman diulang: baris dicocokkan lewat ID, bukan nomor baris. */
const BULAN_PINDAH = '2026-12';      // project DSM lama masuk bulan ini
/* pembaca zip kecil tanpa ekstensi zip */
class ZipBaca {
  private $f; public $isi = [];
  function __construct($p) {
    $this->f = @fopen($p, 'rb'); if (!$this->f) fail('File tidak bisa dibuka.'); $n = filesize($p); $b = min($n, 65557); fseek($this->f, -$b, SEEK_END); $t = fread($this->f, $b); $e = strrpos($t, "PK\x05\x06"); if ($e === false) fail('File bukan zip/xlsx yang benar.');
    $h = unpack('vn/Vsz/Voff', substr($t, $e + 10, 10)); if ($h['off'] === 0xFFFFFFFF || $h['n'] === 0xFFFF) { $l = strrpos($t, "PK\x06\x07"); if ($l === false) fail('Zip terlalu besar untuk dibaca.'); $o = unpack('P', substr($t, $l + 8, 8))[1]; fseek($this->f, $o); $r = fread($this->f, 56); $h = ['n' => unpack('P', substr($r, 32, 8))[1], 'sz' => unpack('P', substr($r, 40, 8))[1], 'off' => unpack('P', substr($r, 48, 8))[1]]; }
    if ($h['sz'] > 64 * 1048576) fail('Zip berisi terlalu banyak file.'); fseek($this->f, $h['off']); $c = $h['sz'] ? fread($this->f, $h['sz']) : ''; $p = 0;
    while ($p + 46 <= strlen($c) && substr($c, $p, 4) === "PK\x01\x02") { $x = unpack('vflag/vm/vt/vd/Vcrc/Vcs/Vus/vnl/vel/vcl/vds/via/Vea/Voff', substr($c, $p + 8, 38)); $nm = substr($c, $p + 46, $x['nl']); $ex = substr($c, $p + 46 + $x['nl'], $x['el']);
      if ($x['us'] === 0xFFFFFFFF || $x['cs'] === 0xFFFFFFFF || $x['off'] === 0xFFFFFFFF) { $q = 0; while ($q + 4 <= strlen($ex)) { $k = unpack('vid/vl', substr($ex, $q, 4)); if ($k['id'] === 1) { $z = $q + 4; foreach (['us', 'cs', 'off'] as $w) if ($x[$w] === 0xFFFFFFFF) { $x[$w] = unpack('P', substr($ex, $z, 8))[1]; $z += 8; } } $q += 4 + $k['l']; } }
      if (substr($nm, -1) !== '/') $this->isi[$nm] = $x; $p += 46 + $x['nl'] + $x['el'] + $x['cl']; }
  }
  function ambil($nm, $maks = 268435456) { $x = $this->isi[$nm] ?? null; if (!$x) return null; if ($x['us'] > $maks) fail('Isi file terlalu besar: ' . $nm); fseek($this->f, $x['off']); $h = unpack('vnl/vel', substr(fread($this->f, 30), 26, 4)); fseek($this->f, $x['off'] + 30 + $h['nl'] + $h['el']); $d = ''; while (strlen($d) < $x['cs'] && ($k = fread($this->f, min(1048576, $x['cs'] - strlen($d)))) !== false && $k !== '') $d .= $k; if ($x['m'] === 8) $d = $d === '' ? '' : @gzinflate($d, $maks); elseif ($x['m'] !== 0) $d = false; if ($d === false || strlen($d) !== $x['us']) fail('Isi zip rusak: ' . basename($nm)); return $d; }
  function __destruct() { if ($this->f) fclose($this->f); }
}
/* xlsx → [nama tab => [baris => [nilai]]]; angka dikembalikan sebagai angka */
function bacaXlsx($p, $tabs) {
  $z = new ZipBaca($p); $x = function ($n) use ($z) { $s = $z->ambil($n); if ($s === null) return null; if (stripos(substr($s, 0, 2000), '<!DOCTYPE') !== false) fail('File Excel tidak valid.'); $o = @simplexml_load_string($s, 'SimpleXMLElement', LIBXML_NONET | LIBXML_COMPACT | LIBXML_PARSEHUGE); if (!$o) fail('File Excel rusak.'); return $o; };
  $wb = $x('xl/workbook.xml'); $rl = $x('xl/_rels/workbook.xml.rels'); if (!$wb || !$rl) fail('Ini bukan file Excel (.xlsx). Di Google Sheets pilih File > Download > Microsoft Excel.'); $R = []; foreach ($rl->Relationship as $r) { $t = (string)$r['Target']; $R[(string)$r['Id']] = $t[0] === '/' ? substr($t, 1) : 'xl/' . $t; }
  $S = []; $ss = $x('xl/sharedStrings.xml'); if ($ss) foreach ($ss->si as $i) { if (isset($i->t)) $S[] = (string)$i->t; else { $t = ''; foreach ($i->r as $r) $t .= (string)$r->t; $S[] = $t; } }
  $o = []; foreach ($wb->sheets->sheet as $sh) { $nm = (string)$sh['name']; if (!in_array($nm, $tabs, true)) { $o['?'][] = $nm; continue; } $d = $x($R[(string)$sh->attributes('r', true)['id']] ?? ''); $B = []; if ($d) foreach ($d->sheetData->row as $row) { $v = []; $k = -1; foreach ($row->c as $c) { $k++; $r = (string)$c['r']; if ($r !== '') { $k = 0; for ($i = 0; $i < strlen($r) && ctype_alpha($r[$i]); $i++) $k = $k * 26 + ord($r[$i]) - 64; $k--; } $t = (string)$c['t']; $w = (string)$c->v; if ($t === 's') $w = $S[(int)$w] ?? ''; elseif ($t === 'inlineStr') $w = (string)$c->is->t; elseif ($t === 'b') $w = $w === '1' ? 'true' : 'false'; elseif ($t === 'e') $w = ''; elseif ($t === '' || $t === 'n') $w = is_numeric($w) ? num($w) : $w; $v[$k] = $w; } $B[] = $v; } $o[$nm] = $B; } return $o;
}
/* sel Google Sheets → nilai kolom. Tanggal yang terlanjur jadi angka Excel dikembalikan ke teks WIB. */
function nilaiSel($c, $v) {
  if ($c['type'] === 'n') return is_numeric($v) ? num($v) : 0; if ($c['type'] === 'b') return $v === 1 || in_array(strtolower(trim((string)$v)), ['true', '1', 'ya'], true);
  if ($c['type'] === 'ja' || $c['type'] === 'jo') { $j = is_string($v) && $v !== '' ? json_decode($v, true) : null; return $c['type'] === 'ja' ? (is_array($j) ? $j : []) : $j; }
  if (is_int($v) || is_float($v)) { $n = $c['col'];
    if (preg_match('/^(payout_month|period|period_start|period_end)$/', $n) && $v > 20000 && $v < 80000) return gmdate('Y-m', (int)round(($v - 25569) * 86400)); if ($n === 'cutoff_time' && $v >= 0 && $v < 1) return gmdate('H:i', (int)round($v * 86400));
    if (preg_match('/(date|_at|_from|_to|_server|valid_)/', $n) && $v > 20000 && $v < 80000) { $s = gmdate('Y-m-d\TH:i:s', (int)round(($v - 25569) * 86400)); return substr($s, 11) === '00:00:00' ? substr($s, 0, 10) : $s; } return (string)$v; }
  $v = trim((string)$v); if ($c['col'] === 'cutoff_time' && preg_match('/^(\d):(\d\d)/', $v, $m)) return '0' . $m[1] . ':' . $m[2]; return $v;
}
const TAB_IMPOR = ['APP_SETTINGS', 'USERS', 'TASK_MASTER', 'TASK_MASTER_VERSIONS', 'ROUTINE_CHECKINS', 'EXTRA_TASKS', 'LEAVE_REQUESTS', 'HOLIDAY_CALENDAR', 'INCENTIVES', 'ATTACHMENTS', 'DSM_MILESTONES', 'DSM_FEATURES', 'KPI_CONFIG', 'KPI_ADJUST', 'KPI_SNAPSHOTS', 'AUDIT_LOG'];
/* baca file jadi baris siap simpan + daftar masalah; belum menulis apa pun */
function imporBaca($file) {
  @set_time_limit(300); @ini_set('memory_limit', '1024M'); $X = bacaXlsx($file, TAB_IMPOR); $T = []; $M = []; $I = [];
  foreach (TAB_IMPOR as $t) {
    if (!isset($X[$t])) { $M[] = "Tab $t tidak ada di file."; continue; } $B = $X[$t]; $H = array_map(function ($v) { return trim((string)$v); }, $B[0] ?? []); $C = cols($t); $pos = [];
    foreach ($C as $c) { $k = array_search($c['col'], $H, true); if ($k !== false) $pos[] = [$k, $c]; } if (!$pos || $pos[0][1]['col'] !== $C[0]['col']) { $M[] = "Tab $t: kolom ID ({$C[0]['col']}) tidak ditemukan, tab dilewati."; continue; }
    $R = []; $lewat = 0; foreach (array_slice($B, 1) as $b) { $o = []; foreach ($pos as $p) $o[$p[1]['prop']] = nilaiSel($p[1], $b[$p[0]] ?? null); if ($o['id'] === '') { if (array_filter($b, function ($v) { return $v !== '' && $v !== null; })) $lewat++; continue; } if (isset($R[$o['id']])) $M[] = "Tab $t: ID {$o['id']} dobel, dipakai yang terakhir."; $R[$o['id']] = $o; }
    if ($lewat) $M[] = "Tab $t: $lewat baris tanpa ID dilewati."; $T[$t] = $R;
  }
  if (empty($T['USERS'])) fail('Tab USERS kosong atau tidak ada. Pastikan ini file Google Sheets aplikasi KPI Monitoring.');
  $u = []; foreach ($T['ROUTINE_CHECKINS'] ?? [] as $id => &$c) { if (!isDate($c['date'])) { $M[] = "Checklist $id: tanggal tidak terbaca, dilewati."; unset($T['ROUTINE_CHECKINS'][$id]); continue; } if (!empty($c['void'])) continue; $k = $c['task'] . '|' . $c['date']; if (isset($u[$k])) { $c['void'] = true; $c['voidReason'] = 'Dobel saat impor'; $M[] = 'Checklist dobel ' . niceD($c['date']) . ', yang kedua ditandai batal.'; } $u[$k] = 1; } unset($c);
  foreach (['EXTRA_TASKS' => 'date', 'INCENTIVES' => 'payDue', 'TASK_MASTER' => 'from'] as $t => $k) foreach ($T[$t] ?? [] as $id => $r) if (!isDate($r[$k])) $M[] = "$t $id: tanggal \"{$r[$k]}\" tidak terbaca. Perbaiki di Sheets lalu unggah ulang.";
  $f = []; foreach ($T['KPI_SNAPSHOTS'] ?? [] as $id => &$s) if ($s['final']) { if (isset($f[$s['p']])) { $T['KPI_SNAPSHOTS'][$f[$s['p']]]['final'] = false; } $f[$s['p']] = $id; } unset($s);
  foreach ($T as $t => $R) $I[$t] = count($R); if (!empty($X['?'])) $M[] = 'Tab lain diabaikan: ' . implode(', ', $X['?']) . '.'; return ['T' => $T, 'jumlah' => $I, 'masalah' => $M];
}
function imporTerapkan($u, $d) {
  $T = $d['T']; $hasil = []; $me = $u;
  /* Admin yang dibuat lewat perintah server digabung ke Admin lama supaya riwayatnya nyambung */
  if (!isset($T['USERS'][$u['id']])) { $A = array_values(array_filter($T['USERS'], function ($x) { return $x['role'] === 'admin'; })); $g = null; foreach ($A as $x) if (mb_strtolower($x['name']) === mb_strtolower($u['name'])) $g = $x; if (!$g && $A) $g = $A[0];
    if ($g && !Db::get('USERS', $g['id'])) { $b = $g['id']; foreach ([['USERS', 'user_id'], ['DEVICES', 'user_id'], ['SESSIONS', 'user_id'], ['AUDIT_LOG', 'actor_user_id'], ['AUDIT_LOG', 'entity_id']] as $q) Db::q("UPDATE {$q[0]} SET {$q[1]}=? WHERE {$q[1]}=?", [$b, $u['id']]); Db::$cache = []; $me['id'] = $b; $hasil[] = 'Akun Admin kamu digabung dengan "' . $g['name'] . '" dari data lama.'; $T['USERS'][$b]['active'] = true; } }
  else $T['USERS'][$u['id']]['active'] = true;
  $T['USERS'][$me['id']]['role'] = isset($T['USERS'][$me['id']]) ? 'admin' : null; if (!$T['USERS'][$me['id']]['role']) unset($T['USERS'][$me['id']]);
  $S = $T['APP_SETTINGS'] ?? []; unset($T['APP_SETTINGS']); foreach ($S as $x) if (isset(SETTING_DEF[$x['id']])) setSetting($x['id'], $x['value'], $x['type'] ?? 's');
  $lama = []; foreach (['DSM_FEATURES', 'DSM_MILESTONES'] as $t) foreach (Db::all($t) as $x) $lama[$x['id']] = $x['mo'];
  foreach ($T as $t => $R) { $C = cols($t); $kol = implode(',', array_map(function ($c) { return '"' . $c['col'] . '"'; }, $C)); if ($t === 'ROUTINE_CHECKINS') { foreach ($R as $o) if (!$o['void']) Db::q('UPDATE ROUTINE_CHECKINS SET is_void=1, void_reason=? WHERE task_id=? AND report_date=? AND is_void=0 AND checkin_id<>?', ['Diganti data impor', $o['task'], $o['date'], $o['id']]); } if ($t === 'KPI_SNAPSHOTS') foreach ($R as $o) if ($o['final']) Db::q('UPDATE KPI_SNAPSHOTS SET is_final=0 WHERE period=? AND snapshot_id<>?', [$o['p'], $o['id']]);
    $n = 0; foreach ($R as $o) { if ($t === 'AUDIT_LOG' && Db::get($t, $o['id'])) continue; if (isset(['DSM_FEATURES' => 1, 'DSM_MILESTONES' => 1][$t])) $o['mo'] = $lama[$o['id']] ?? BULAN_PINDAH; if ($t === 'ATTACHMENTS' && ($x = Db::get($t, $o['id'])) && $x['fid'] === 'lokal') $o['fid'] = 'lokal';
      if ($t !== 'AUDIT_LOG') { $o['createdAt'] = $o['createdAt'] ?? '' ?: nowIso(); $o['updatedAt'] = $o['updatedAt'] ?? '' ?: nowIso(); } $K = array_values(array_filter($C, function ($c) use ($o) { return array_key_exists($c['prop'], $o); })); $q = array_map(function ($c) { return '"' . $c['col'] . '"'; }, $K); $set = implode(',', array_map(function ($x) { return "$x=excluded.$x"; }, array_slice($q, 1)));
      Db::q("INSERT INTO $t (" . implode(',', $q) . ') VALUES (' . rtrim(str_repeat('?,', count($q)), ',') . ') ON CONFLICT(' . $q[0] . ") DO UPDATE SET $set", array_map(function ($c) use ($o) { return Db::_val($c, $o[$c['prop']]); }, $K)); $n++; }
    unset(Db::$cache[$t]); }
  Db::$cache = []; $hasil = array_merge($hasil, projectPindah());
  audit($me, 'Pengaturan', 'impor', 'Impor data', array_sum($d['jumlah']) . ' baris dari Google Sheets'); return $hasil;
}
/* Project DSM lama → Desember 2026. Bulan sebelumnya yang belum ditutup mendapat salinan daftar pekerjaan dengan status per akhir bulan itu, supaya bisa ditutup dengan progres yang benar. */
function projectPindah() {
  $o = []; $m = BULAN_PINDAH; $F = dsmLive('DSM_FEATURES', $m); $G = dsmLive('DSM_MILESTONES', $m); $tgt = $m . '-31'; foreach ($G as $g) if ($g['gl'] && $g['planned']) $tgt = $g['planned']; $nama = 'Go Live Project DSM';
  $r = Db::q("SELECT MIN(substr(report_date,1,7)) a FROM ROUTINE_CHECKINS WHERE is_void=0")->fetchColumn(); $aw = isMonth($r) ? $r : $m;
  for ($b = $aw; $b <= $m; $b = bulanGeser($b, 1)) {
    if (Db::get('KPI_MONTHS', $b)) continue; $w = bobotLama($b); $it = [itemRep($w[0]), itemInc($w[1])]; if ($w[2] > 0) $it[] = itemDsm($w[2]); cfgTulis(['id' => $b, 'items' => $it, 'pj' => ['t' => $nama, 'd' => $tgt], 'h' => [['t' => 'Dipindahkan dari versi Google Sheets dengan bobot ' . implode('/', $w), 'by' => 'Sistem', 'at' => nowIso(), 'why' => '']]]);
    if ($b === $m || finalSnap($b)) continue; $e = date('Y-m-t', strtotime($b . '-01')); $n = 0;
    foreach ($F as $f) { if (substr($f['createdAt'], 0, 10) > $e) continue; $id = $f['id'] . '_' . $b; if (Db::get('DSM_FEATURES', $id)) continue; $sl = $f['status'] === 'Selesai' && $f['done'] && $f['done'] <= $e; Db::insert('DSM_FEATURES', ['id' => $id, 'mo' => $b, 'status' => $sl ? 'Selesai' : ($f['status'] === 'Selesai' ? 'On Progress' : $f['status']), 'done' => $sl ? $f['done'] : ''] + $f); $n++; }
    foreach ($G as $f) { if (substr($f['createdAt'], 0, 10) > $e) continue; $id = $f['id'] . '_' . $b; if (Db::get('DSM_MILESTONES', $id)) continue; $sl = $f['status'] === 'Selesai' && $f['actual'] && $f['actual'] <= $e; Db::insert('DSM_MILESTONES', ['id' => $id, 'mo' => $b, 'status' => $sl ? 'Selesai' : ($f['status'] === 'Selesai' ? 'On Progress' : $f['status']), 'actual' => $sl ? $f['actual'] : ''] + $f); }
    if ($n) $o[] = niceM($b) . ' belum ditutup: ' . $n . ' pekerjaan project disalin dengan status per akhir bulan itu.';
  }
  return $o;
}
/* zip folder Drive: .../<jenis>/<id data>/<nama file> */
function imporLampiran($file) {
  @set_time_limit(600); @ini_set('memory_limit', '512M'); $z = new ZipBaca($file); $rap = function ($n) { return preg_replace('/[^\p{L}\p{N}.]+/u', '_', mb_strtolower(preg_replace('/\(\d+\)(?=\.[^.]+$)/', '', $n))); }; $P = [];
  foreach ($z->isi as $n => $x) { $nm = mb_check_encoding($n, 'UTF-8') ? $n : mb_convert_encoding($n, 'UTF-8', 'CP437'); if (preg_match('#(?:^|/)(incentive|extra|leave|milestone|feature)/([^/]+)/([^/]+)$#u', $nm, $q)) $P[$q[1] . '/' . $q[2]][] = [$q[3], $n]; }
  $ok = 0; $ada = 0; $gagal = []; foreach (Db::where('ATTACHMENTS', '1') as $a) { $f = attPath($a); if (is_file($f)) { $ada++; continue; } $k = $a['et'] . '/' . $a['eid']; $pil = null; foreach ([function ($n) use ($a) { return $n === $a['name']; }, function ($n) use ($a, $rap) { return $rap($n) === $rap($a['name']); }] as $cocok) { foreach ($P[$k] ?? [] as $i => $e) if ($cocok($e[0])) { $pil = $i; break 2; } }
    if ($pil === null && count($P[$k] ?? []) === 1 && strtolower(pathinfo($P[$k][0][0], PATHINFO_EXTENSION)) === strtolower(pathinfo($a['name'], PATHINFO_EXTENSION))) $pil = 0; if ($pil === null) { if (!$a['deleted']) $gagal[] = $a['name'] . ' (' . $k . ')'; continue; }
    $d = $z->ambil($P[$k][$pil][1], 52428800); array_splice($P[$k], $pil, 1); if (!is_dir(dirname($f))) @mkdir(dirname($f), 0770, true); if (@file_put_contents($f, $d) !== strlen($d)) fail('Gagal menulis lampiran. Cek ruang penyimpanan server.'); Db::update('ATTACHMENTS', $a['id'], ['fid' => 'lokal', 'size' => strlen($d)]); $ok++; }
  return ['ok' => $ok, 'ada' => $ada, 'gagal' => $gagal];
}
