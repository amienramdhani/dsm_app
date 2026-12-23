<?php
/* Susunan data untuk satu bulan: task, konfigurasi KPI bulan itu, project, dan paket data sesuai peran. */
function isRO($u) { return $u['role'] === 'viewer' || $u['role'] === 'management'; }
function isAdmin($u) { return $u['role'] === 'admin'; }
function userName($id) { $u = Db::get('USERS', $id); return $u ? $u['name'] : $id; }
function mustOwnOrAdmin($u, $owner) { if ($u['role'] === 'admin' || ($u['role'] === 'member' && $u['id'] === $owner)) return; fail('Ditolak: ini bukan data milikmu.', 'FORBID'); }
function incLive() { return array_values(array_filter(Db::all('INCENTIVES'), function ($i) { return !$i['deleted']; })); }
function dsmLive($t, $m = null) { return array_values(array_filter(Db::all($t), function ($x) use ($m) { return !$x['deleted'] && ($m === null || $x['mo'] === $m); })); }
function nokpiIds() { $o = []; foreach (Db::all('USERS') as $u) if ($u['role'] === 'member' && $u['other']) $o[] = $u['id']; return $o; }
function finalSnap($m) { $r = Db::where('KPI_SNAPSHOTS', 'period=? AND is_final=1', [$m]); return $r[0] ?? null; }
function adjLog($m) { return array_reverse(Db::where('KPI_ADJUST', 'period=?', [$m])); }
function adjCurrent($m) { $o = []; foreach (Db::where('KPI_ADJUST', 'period=?', [$m]) as $a) { if ($a['revert']) unset($o[$a['k']]); else $o[$a['k']] = $a['score']; } return $o; }

function tasksFull($owner = null) {
  $by = []; foreach (Db::all('TASK_MASTER_VERSIONS') as $v) $by[$v['task']][] = $v; $today = todayStr(); $o = [];
  foreach (Db::all('TASK_MASTER') as $t) {
    if ($t['status'] === 'Dihapus' || ($owner && $t['owner'] !== $owner)) continue;
    $t['name'] = d_title($t['name']); $vs = $by[$t['id']] ?? []; usort($vs, function ($a, $b) { return strcmp($a['from'], $b['from']); });
    $t['versions'] = $vs; $t['active'] = $t['status'] === 'Aktif' || ($t['status'] === 'Nonaktif' && $t['to'] && $t['to'] >= $today); $o[] = $t;
  }
  return $o;
}
function taskFull($id) { return cari(tasksFull(), 'id', $id); }

/* ================= KPI per bulan ================= */
const KUNCI_TGL = 5;
function itemBaru($k, $n, $s, $w, $x = []) { return array_merge(['id' => in_array($k, ['rep', 'inc', 'dsm'], true) ? $k : newId('n'), 'k' => $k, 'n' => $n, 's' => $s, 'w' => $w, 'rules' => [], 'hz' => 0, 'v' => []], $x); }
function itemRep($w) { return itemBaru('rep', 'Reporting akurat, tidak ada error / komplain berat', 'Reporting', $w, ['rules' => [['id' => 'auto', 'n' => 'Error berat', 'p' => 10, 'f' => 't', 'auto' => true]], 'hz' => 3]); }
function itemInc($w) { return itemBaru('inc', 'Insentif tepat waktu dan tidak ada revisi', 'Insentif', $w); }
function itemDsm($w) { return itemBaru('dsm', 'Project', 'Project', $w); }
function bobotLama($m) { $b = null; foreach (Db::all('KPI_CONFIG') as $c) if ($c['from'] <= $m && (!$b || $c['from'] >= $b['from'])) $b = $c; return $b ? [$b['wr'], $b['wi'], $b['wd']] : [40, 35, 25]; }
/* Bulan yang belum pernah diatur: kalau bulan sebelumnya sudah ada susunan, mulai dari Reporting + Insentif saja (sisanya diisi) */
function cfgFor($m) {
  $c = Db::get('KPI_MONTHS', $m); $baru = !$c;
  if (!$c) {
    $c = ['id' => $m, 'pj' => null, 'h' => []]; $prev = Db::where('KPI_MONTHS', 'period < ?', [$m], '');
    if ($prev || $m > substr(todayStr(), 0, 7)) { $w = [40, 35]; usort($prev, function ($a, $b) { return strcmp($b['id'], $a['id']); }); foreach ($prev ? $prev[0]['items'] : [] as $i) { if ($i['k'] === 'rep') $w[0] = $i['w']; if ($i['k'] === 'inc') $w[1] = $i['w']; } $c['items'] = [itemRep($w[0]), itemInc($w[1])]; }
    else { $w = bobotLama($m); $c['items'] = [itemRep($w[0]), itemInc($w[1])]; if ($w[2] > 0) $c['items'][] = itemDsm($w[2]); }
  }
  $c['pj'] = ($c['pj'] ?: []) + ['t' => '', 'd' => '']; $c['baru'] = $baru;
  foreach ($c['items'] as &$i) if ($i['k'] === 'dsm') { $t = $c['pj']['t']; $i['n'] = $t ?: 'Project (target belum diisi)'; $i['s'] = $t ? (mb_strlen($t) > 28 ? trim(mb_substr($t, 0, 27)) . '…' : $t) : 'Project'; } unset($i);
  return $c;
}
function cfgState($m) { if (finalSnap($m)) return 'done'; $t = todayStr(); $b = substr($t, 0, 7); return $m > $b || ($m === $b && (int)substr($t, 8) <= KUNCI_TGL) ? 'open' : 'lock'; }
function cfgTulis($c) { Db::simpan('KPI_MONTHS', ['id' => $c['id'], 'items' => array_values($c['items']), 'pj' => $c['pj'], 'h' => $c['h']]); }

function stateFor($m, $fin = false) {
  $now = nowIso(); $s = getSettings();
  return ['tasks' => tasksFull(), 'checkins' => Db::where('ROUTINE_CHECKINS', 'is_void=0 AND report_date LIKE ?', [$m . '-%']), 'leaves' => Db::all('LEAVE_REQUESTS'), 'holidays' => Db::all('HOLIDAY_CALENDAR'),
    'incentives' => incLive(), 'adj' => adjCurrent($m), 'miles' => dsmLive('DSM_MILESTONES', $m), 'feats' => dsmLive('DSM_FEATURES', $m), 'cfg' => cfgFor($m), 'fin' => $fin,
    'policy' => $s, 'nokpi' => nokpiIds(), 'today' => substr($now, 0, 10), 'hm' => substr($now, 11, 5), 'month' => $m];
}
/* daftar project tiap bulan untuk tab RIWAYAT; bulan yang ditutup memakai angka beku */
function projectBulanan() {
  $o = []; foreach (Db::all('KPI_MONTHS') as $c) {
    if (empty($c['pj']['t'])) continue; $m = $c['id']; $sn = finalSnap($m);
    $d = $sn && isset($sn['detail']['d']) ? $sn['detail']['d'] : d_dsmStats(['feats' => dsmLive('DSM_FEATURES', $m), 'miles' => [], 'today' => todayStr()]); $p = $d['prog'] ?? null;
    $o[] = ['m' => $m, 't' => $c['pj']['t'], 'd' => $c['pj']['d'], 'done' => $d['done'] ?? 0, 'total' => $d['total'] ?? 0, 'prog' => $p, 'st' => $p !== null && $p >= 100 ? 'Tercapai' : ($sn ? 'Tidak Tercapai' : ($m > substr(todayStr(), 0, 7) ? 'Belum mulai' : 'Berjalan'))];
  }
  usort($o, function ($a, $b) { return strcmp($b['m'], $a['m']); }); return $o;
}

/* ================= paket data sesuai peran ================= */
const REPORT_ENTS = ['Checklist', 'Master task', 'Task Tambahan', 'Izin/Cuti'];
function loadAll($user, $p = []) {
  $now = nowIso(); $m = isMonth($p['month'] ?? null) ? $p['month'] : substr($now, 0, 7); $me = $user['id'];
  $adm = isAdmin($user); $mem = $user['role'] === 'member'; $nom = $adm || (isRO($user) && $user['nominal']);
  $users = []; $dev = [];
  if ($adm) foreach (Db::where('DEVICES', '1') as $d) $dev[$d['user']][] = ['id' => $d['id'], 'label' => $d['label'], 'first' => $d['createdAt'], 'last' => $d['last']];
  foreach (Db::all('USERS') as $u) {
    if (!($adm || ($u['role'] === 'member' && !$mem) || $u['id'] === $me)) continue;
    $o = ['id' => $u['id'], 'name' => $u['name'], 'role' => $u['role'], 'active' => $u['active'], 'other' => $u['role'] === 'member' && $u['other']];
    if ($adm) $o += ['email' => $u['email'], 'nominal' => $u['nominal'], 'last' => $u['last'], 'joined' => $u['joined'], 'hasLink' => $u['linkHash'] !== '', 'hasKey' => $u['recHash'] !== '', 'hasPin' => $u['pinHash'] !== '', 'pinTemp' => $u['pinTemp'], 'kunci' => pinTerkunci($u), 'dev' => $dev[$u['id']] ?? []];
    $users[] = $o;
  }
  $scope = function ($x) use ($mem, $me) { return !$mem || $x['owner'] === $me; }; $saring = function ($a, $f) { return array_values(array_filter($a, $f)); };
  $tasks = $saring(tasksFull(), $scope); $live = []; foreach ($tasks as $t) $live[$t['id']] = 1; $s = getSettings();
  $out = ['now' => $now, 'month' => $m, 'me' => ['id' => $me, 'name' => $user['name'], 'role' => $user['role'], 'nominal' => $nom, 'other' => $mem && $user['other']], 'nokpi' => nokpiIds(), 'users' => $users, 'tasks' => $tasks,
    'checkins' => $saring(Db::where('ROUTINE_CHECKINS', 'is_void=0 AND report_date LIKE ?', [$m . '-%']), function ($c) use ($live) { return isset($live[$c['task']]); }),
    'extras' => $saring(Db::where('EXTRA_TASKS', 'task_date LIKE ?', [$m . '-%']), $scope), 'leaves' => $saring(Db::all('LEAVE_REQUESTS'), $scope), 'holidays' => $saring(Db::all('HOLIDAY_CALENDAR'), function ($h) { return $h['applies'] !== 'removed'; }),
    'policy' => $s, 'incentives' => [], 'miles' => [], 'feats' => [], 'snaps' => [], 'weights' => null, 'atts' => [], 'adjCur' => (object)[], 'adjLog' => []];
  if (!$mem) {
    $c = cfgFor($m); $c['st'] = cfgState($m); if (!$adm) $c['h'] = []; $out['cfg'] = $c; $w = ['rep' => 0, 'inc' => 0, 'dsm' => 0]; foreach ($c['items'] as $i) if (isset($w[$i['k']])) $w[$i['k']] = $i['w']; $out['weights'] = $w;
    $out['incentives'] = array_map(function ($i) use ($nom) { if (!$nom) $i['amt'] = null; return $i; }, incLive());
    $out['miles'] = dsmLive('DSM_MILESTONES', $m); $out['feats'] = dsmLive('DSM_FEATURES', $m); $out['adjCur'] = (object)adjCurrent($m); $out['adjLog'] = adjLog($m); $out['pjs'] = projectBulanan();
    $sn = Db::all('KPI_SNAPSHOTS'); usort($sn, function ($a, $b) { return strcmp($b['at'], $a['at']); });
    if (!$nom) foreach ($sn as &$x) if (is_array($x['detail']) && isset($x['detail']['i'])) { $x['detail']['i']['sched'] = null; $x['detail']['i']['paid'] = null; } unset($x); $out['snaps'] = $sn;
  }
  $milik = []; if ($mem) { foreach (Db::where('EXTRA_TASKS', 'owner_user_id=?', [$me]) as $x) $milik['extra' . $x['id']] = 1; foreach ($out['leaves'] as $x) $milik['leave' . $x['id']] = 1; }
  foreach (Db::where('ATTACHMENTS', 'is_deleted=0') as $a) { if ($a['et'] === 'incentive' ? $nom : ($mem ? isset($milik[$a['et'] . $a['eid']]) : true)) $out['atts'][] = ['id' => $a['id'], 'et' => $a['et'], 'eid' => $a['eid'], 'name' => $a['name'], 'size' => $a['size'], 'by' => $a['by'], 'at' => $a['at']]; }
  $au = isRO($user) ? [] : ($mem ? Db::where('AUDIT_LOG', "owner_user_id=? AND entity_type IN ('" . implode("','", REPORT_ENTS) . "')", [$me], 'DESC LIMIT 200') : Db::where('AUDIT_LOG', '1', [], 'DESC LIMIT 400'));
  $out['audit'] = array_map(function ($a) { return ['at' => $a['at'], 'by' => $a['by'], 'ent' => $a['ent'], 'act' => $a['act'], 'txt' => $a['txt'], 'reason' => $a['reason']]; }, $au);
  return $out;
}
