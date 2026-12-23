<?php
/* Rumus KPI versi server. Pasangannya di layar: assets/domain.js. Hasil keduanya harus sama (dicek tools/kpidata_test). */
function d_dates($ym) { $n = (int)date('t', gmmktime(12, 0, 0, (int)substr($ym, 5, 2), 1, (int)substr($ym, 0, 4))); $o = []; for ($i = 1; $i <= $n; $i++) $o[] = $ym . '-' . str_pad((string)$i, 2, '0', STR_PAD_LEFT); return $o; }
function d_dow($d) { return (int)gmdate('w', gmmktime(0, 0, 0, (int)substr($d, 5, 2), (int)substr($d, 8, 2), (int)substr($d, 0, 4))); }
function d_tms($s) { return gmmktime((int)substr($s, 11, 2), (int)substr($s, 14, 2), 0, (int)substr($s, 5, 2), (int)substr($s, 8, 2), (int)substr($s, 0, 4)); }
function d_mins($a, $b) { return (int)jsRound((d_tms($a) - d_tms($b)) / 60); }
function d_addDays($d, $n) { return gmdate('Y-m-d', d_tms($d) + $n * 86400); }
function d_verAt($t, $date) {
  $vs = $t['versions'] ?? []; if (!$vs) return ['from' => $t['from'], 'sch' => $t['sch'], 'cutoff' => $t['cutoff']];
  $v = null; foreach ($vs as $x) if ($x['from'] <= $date && (!$v || $x['from'] >= $v['from'])) $v = $x; return $v;
}
function d_onSch($sc, $date) { if (!$sc) return false; if (($sc['type'] ?? '') === 'dom') return in_array((int)substr($date, 8, 2), $sc['dom'] ?? []); return in_array(d_dow($date), $sc['days'] ?? []); }
function d_sched($st, $t, $date) {
  if ($t['status'] === 'Disembunyikan') return false;
  foreach ($t['gaps'] ?? [] as $g) if (!empty($g['to']) && $date >= $g['from'] && $date <= $g['to']) return false;
  if ($date < $t['from'] || (!empty($t['to']) && $date > $t['to'])) return false;
  $v = d_verAt($t, $date); if (!$v || !d_onSch($v['sch'], $date)) return false;
  foreach ($st['holidays'] ?? [] as $h) if ($h['d'] === $date) return false;
  return true;
}
function d_cutoffAt($t, $date) { $v = d_verAt($t, $date); return $v ? $v['cutoff'] : $t['cutoff']; }
function d_leaveOn($st, $owner, $date) { foreach ($st['leaves'] ?? [] as $l) if ($l['owner'] === $owner && $l['from'] <= $date && $l['to'] >= $date && $l['status'] === 'Disetujui') return $l; return null; }
function d_cin($st, $tid, $date) { foreach ($st['checkins'] ?? [] as $c) if ($c['task'] === $tid && $c['date'] === $date && empty($c['void'])) return $c; return null; }
function d_stat($t, $c) { if (!empty($c['err']) || !empty($c['rev'])) return 'err'; return substr($c['actualAt'] ?? '', 0, 16) > $c['date'] . 'T' . d_cutoffAt($t, $c['date']) ? 'late' : 'ok'; }
function d_susulan($c) { return d_mins($c['checkedAt'], $c['actualAt']) >= 60; }
function d_cmpOpen($c) { return !empty($c['cmp']) && empty($c['err']) && empty($c['rev']) && ($c['cmpRes'] ?? '') !== 'Selesai'; }
const ACR = ['KPI', 'ST', 'SO', 'DA', 'DOS', 'DAQ', 'DCR', 'CSA', 'WJ', 'EJ', 'HP', 'PIC', 'SKU', 'ID', 'DSM', 'UI', 'PT', 'CV', 'RSC', 'ACC', 'NOO', 'SP'];
function d_title($x) { return preg_replace_callback('/[A-Za-z\x{00C0}-\x{024F}]+/u', function ($m) { $u = mb_strtoupper($m[0]); return in_array($u, ACR, true) ? $u : mb_substr($u, 0, 1) . mb_strtolower(mb_substr($m[0], 1)); }, (string)$x); }

function d_repStats($st, $owners = null) {
  $r = ['el' => 0, 'done' => 0, 'q' => 0, 'late' => 0, 'err' => 0, 'cmpOpen' => 0, 'skip' => 0, 'miss' => 0, 'hold' => 0]; $pol = $st['policy'] ?? [];
  $ix = []; foreach ($st['checkins'] ?? [] as $c) if (empty($c['void']) && !isset($ix[$c['task'] . $c['date']])) $ix[$c['task'] . $c['date']] = $c;
  $tgl = d_dates($st['month']);
  foreach ($st['tasks'] as $t) {
    if ($owners && !in_array($t['owner'], $owners, true)) continue;
    if (!$owners && in_array($t['owner'], $st['nokpi'] ?? [], true)) continue;          // Divisi lain di luar KPI
    foreach ($tgl as $d) {
      if (!d_sched($st, $t, $d)) continue;
      if ($d > $st['today'] || ($d === $st['today'] && $st['hm'] < d_cutoffAt($t, $d))) continue;
      if (d_leaveOn($st, $t['owner'], $d)) { $r['skip']++; continue; }
      $r['el']++; $c = $ix[$t['id'] . $d] ?? null;
      if (!$c) { $r['miss']++; continue; }
      $r['done']++; $s = d_stat($t, $c);
      if ($s === 'err') $r['err']++;
      else { if ($s === 'late') $r['late']++; if (!empty($pol['holdComplaint']) && d_cmpOpen($c)) $r['hold']++; else $r['q']++; }
      if (d_cmpOpen($c)) $r['cmpOpen']++;
    } }
  $r['cap'] = $r['el'] ? num(min(100, $r['q'] / $r['el'] * 100)) : null; return $r;
}
function d_incStats($st) {
  $pol = $st['policy'] ?? []; $M = $st['month']; $T = $st['today']; $A = $st['incentives'] ?? [];
  $inM = function ($d) use ($M) { return $d && substr($d, 0, 7) === $M; };
  $o = ['el' => 0, 'q' => 0, 'pel' => 0, 'pq' => 0, 'pend' => 0, 'sched' => 0, 'paid' => 0, 'rev' => 0, 'err' => 0];
  foreach ($A as $i) {
    $calc = $i['calcAt'] ?? ''; $paid = $i['paidAt'] ?? '';
    if ($inM($i['calcDue'] ?? '') && ($i['calcDue'] <= $T || $calc)) { $o['el']++;
      $okPay = !($i['payDue'] < $T && !$paid) && !($paid && $paid > $i['payDue']);
      if ($calc && $calc <= $i['calcDue'] && empty($i['rev']) && empty($i['err']) && (empty($pol['payInScore']) || $okPay)) $o['q']++; }
    if ($inM($i['payDue'] ?? '')) { if ($paid || $i['payDue'] < $T) { $o['pel']++; if ($paid && $paid <= $i['payDue']) $o['pq']++; } else $o['pend']++; }
    if (($i['pm'] ?? '') === $M) { $o['sched'] += $i['amt'] ?: 0; if ($paid) $o['paid'] += $i['amt'] ?: 0; $o['rev'] += $i['rev'] ?: 0; if (!empty($i['err'])) $o['err']++; }
  }
  $o['cap'] = $o['el'] ? num($o['q'] / $o['el'] * 100) : null;
  $o['pcap'] = $o['pel'] ? num($o['pq'] / ($o['pel'] + $o['pend']) * 100) : null;      // penyebut = semua insentif bulan ini
  return $o;
}
function d_dsmStats($st) {
  $F = array_values(array_filter($st['feats'] ?? [], function ($f) { return $f['status'] !== 'Dibatalkan'; })); $tw = 0; $dw = 0; $done = 0; $late = 0;
  foreach ($F as $f) { $tw += $f['w']; if ($f['status'] === 'Selesai') { $dw += $f['w']; $done++; } elseif ($f['due'] && $f['due'] < $st['today']) $late++; }
  $gl = null; foreach ($st['miles'] ?? [] as $m) if (!empty($m['gl'])) { $gl = $m; break; }
  return ['prog' => $tw ? num($dw / $tw * 100) : null, 'done' => $done, 'total' => count($F), 'gl' => $gl, 'live' => (bool)($gl && $gl['status'] === 'Selesai' && $gl['actual']), 'late' => $late];
}
/* st.cfg = susunan indikator bulan itu; st.fin = sedang ditutup */
function d_kpi($st) {
  $r = d_repStats($st); $i = d_incStats($st); $d = d_dsmStats($st); $adj = (array)($st['adj'] ?? []);
  $rows = $pts = $sysP = $items = []; $pot = 0;
  foreach ($st['cfg']['items'] as $it) {
    $err = $it['k'] === 'rep' ? $r['err'] : 0; $V = $it['v'] ?? []; $R = $it['rules'] ?? []; $own = $pi = $pt = 0; $n = $err + count($V);
    if ($it['k'] === 'rep') $b = $r['el'] ? 100 : null; elseif ($it['k'] === 'inc') $b = $i['pcap']; elseif ($it['k'] === 'dsm') $b = $d['prog'];
    elseif ($it['k'] === 'num') $b = $it['tv'] > 0 ? min(100, $it['av'] / $it['tv'] * 100) : null;
    else { $t = $x = 0; foreach ($it['ts'] as $q) { $t += $q['w']; if (!empty($q['d'])) $x += $q['w']; } $b = $t ? $x / $t * 100 : null; }
    foreach ($R as $q) if (!empty($q['auto'])) { if ($q['f'] === 't') $own += $q['p'] * $err; else $pi += $q['p'] * $err; }
    foreach ($V as $v) { $q = !empty($v['free']) ? $v : (cari($R, 'id', $v['rid'] ?? '') ?: $v); if ($q['f'] === 't') $pt += $q['p']; else $pi += $q['p']; }
    $hang = ($it['hz'] ?? 0) > 0 && $n > $it['hz'];
    $sys = $b === null ? null : ($hang ? 0 : max(0, $b - $pi - ($it['w'] ? $own / $it['w'] * 100 : 0)));
    $a = isset($adj[$it['id']]); $v = $a ? $adj[$it['id']] : $sys; $pot += $pt;
    $items[] = array_merge($it, ['base' => $b === null ? null : num($b), 'err' => $err, 'n2' => $n, 'own' => num($own), 'pi' => num($pi), 'pt' => num($pt), 'hang' => $hang]);
    $lab = $it['k'] === 'inc' ? ($i['pel'] ? ($i['pend'] ? ' (Sementara)' : '') : ' (Belum Dinilai)') : ($it['k'] === 'dsm' ? ($b === null ? ' (Belum Dinilai)' : ($b >= 100 ? ' (Tercapai)' : (!empty($st['fin']) ? ' (Tidak Tercapai)' : ' (Berjalan)'))) : '');
    $rows[] = [$it['n'] . $lab, $v === null ? null : num($v), $it['w'], $it['id'], $sys === null ? null : num($sys), $a];
    $pts[] = $v === null ? null : num($v / 100 * $it['w']); $sysP[] = $sys === null ? null : num($sys / 100 * $it['w']);
  }
  $S = function ($x) use ($pot) { $t = 0; foreach ($x as $q) $t += $q ?: 0; return num(max(0, $t - $pot)); };
  $w = ['rep' => 0, 'inc' => 0, 'dsm' => 0]; foreach ($items as $it) if (isset($w[$it['k']])) $w[$it['k']] = $it['w'];
  return ['r' => $r, 'i' => $i, 'd' => $d, 'rows' => $rows, 'pts' => $pts, 'sysPts' => $sysP, 'adj' => (object)$adj, 'total' => $S($pts), 'sysTotal' => $S($sysP), 'na' => in_array(null, $pts, true), 'weights' => $w, 'items' => $items, 'pot' => num($pot)];
}
