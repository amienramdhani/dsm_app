<?php
declare(strict_types=1);
/**
 * PROGRAM DEALER (11 Des 2026, mockup doc/mockup/2026-12-10/dsm-program-dealer-v3.html + -hp-v2).
 * - Program = dealer peserta (per induk) + beberapa target (ST unit / SO unit / OMZET Rp, per brand, opsional type) + periode bebas.
 * - Wilayah program: NASIONAL atau beberapa REGION. Peserta: PILIH dealer atau SEMUA dealer di wilayah (nilai target sama rata).
 * - Hanya Admin & Super Admin yang membuat/mengubah.
 * - 2 Jan 2027: SALES (dealer-brand miliknya) dan TELEMARKETING (dealer-brand penugasannya) boleh melihat, diatur di Menu per Jabatan.
 *   Hanya dealer yang minimal satu brand programnya ia pegang. Target yang memuat brand orang lain dikirim persennya saja.
 * - Akses lihat: program muncul bila ada peserta di wilayah user. Daftar peserta = semua peserta se-atasan
 *   (ASM: se-RGM, RGM ke atas: semua). Dealer wilayah sendiri lengkap; dealer lain hanya % (angka disembunyikan DI SERVER).
 * - Aktual per dealer induk. ST & OMZET dari cube; SO dari data SO (ikut tanggal upload terakhir).
 */

require_once __DIR__ . '/api_menu_jabatan.php';

const PRG_BASIS = ['ST', 'SO', 'OMZET'];

function prgSchema_(): void {
    static $done = false; if ($done) return;
    db_()->exec("CREATE TABLE IF NOT EXISTS dsm_program (id VARCHAR(40) NOT NULL PRIMARY KEY, nama VARCHAR(200) NOT NULL, start CHAR(10) NOT NULL, end CHAR(10) NOT NULL, regions TEXT NOT NULL, mode VARCHAR(10) NOT NULL DEFAULT 'PICK', targets TEXT NOT NULL, allvals TEXT NULL, note VARCHAR(500) NOT NULL DEFAULT '', status VARCHAR(20) NOT NULL DEFAULT 'AKTIF', actor VARCHAR(100) NOT NULL DEFAULT '', created_at VARCHAR(40) NOT NULL DEFAULT '', updated_at VARCHAR(40) NOT NULL DEFAULT '') ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci");
    db_()->exec("CREATE TABLE IF NOT EXISTS dsm_program_dealer (program_id VARCHAR(40) NOT NULL, dealer VARCHAR(100) NOT NULL, vals TEXT NOT NULL, PRIMARY KEY (program_id, dealer)) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci");
    foreach (['periods' => 'TEXT NULL', 'rule' => 'TEXT NULL', 'reward' => 'TEXT NULL'] as $c => $def) {
        $q = db_()->query("SHOW COLUMNS FROM dsm_program LIKE " . db_()->quote($c));
        if (!$q->fetch()) db_()->exec("ALTER TABLE dsm_program ADD COLUMN `$c` $def");
    }
    $done = true;
}
function prgIsTop_(array $u): bool { return in_array($u['role'] ?? '', ['ADMIN', 'SUPER ADMIN'], true) || RegionCore::top($u['role'] ?? ''); }
function prgIsAdmin_(array $u): bool { return in_array($u['role'] ?? '', ['ADMIN', 'SUPER ADMIN'], true); }
function prgGuard_($token, ?array $db = null): array {
    $u = guard_($token, false, false, $db);
    if (in_array('program', menuHide_((string) ($u['role'] ?? '')), true)) fail_('Menu Program tidak ditampilkan untuk jabatan Anda.');
    return $u;
}
function prgNum_($v): ?float {
    $s = str_replace(' ', '', trim(text_($v))); if ($s === '') return null;
    if (preg_match('/^\d{1,3}(\.\d{3})+(,\d+)?$/', $s)) $s = str_replace(['.', ','], ['', '.'], $s);
    elseif (preg_match('/^\d+,\d+$/', $s)) $s = str_replace(',', '.', $s);
    elseif (preg_match('/^\d{1,3}(,\d{3})+$/', $s)) $s = str_replace(',', '', $s);
    return is_numeric($s) ? (float) $s : null;
}
function prgLoad_(?string $id = null): array {
    prgSchema_();
    $q = $id === null ? db_()->query("SELECT * FROM dsm_program WHERE status <> 'DIHAPUS' ORDER BY start DESC, nama") : (function () use ($id) { $s = db_()->prepare('SELECT * FROM dsm_program WHERE id = ?'); $s->execute([$id]); return $s; })();
    $out = [];
    foreach ($q->fetchAll(PDO::FETCH_ASSOC) as $r) {
        $out[$r['id']] = ['id' => $r['id'], 'nama' => $r['nama'], 'start' => $r['start'], 'end' => $r['end'], 'regions' => json_decode($r['regions'] ?: '[]', true) ?: [], 'mode' => $r['mode'],
            'targets' => json_decode($r['targets'] ?: '[]', true) ?: [], 'allvals' => json_decode($r['allvals'] ?: '[]', true) ?: [], 'note' => $r['note'], 'status' => $r['status'], 'actor' => $r['actor'], 'dealers' => [],
            'periods' => json_decode($r['periods'] ?? '' ?: '[]', true) ?: [], 'rule' => (json_decode($r['rule'] ?? '' ?: '[]', true) ?: []) + ['at' => 'ALL', 'min' => 0, 'per' => 'ALL'],
            'reward' => prgRewardNorm_(json_decode($r['reward'] ?? '' ?: '[]', true) ?: [])];
    }
    if ($out) {
        $ids = array_keys($out); $s = db_()->prepare('SELECT program_id, dealer, vals FROM dsm_program_dealer WHERE program_id IN (' . implode(',', array_fill(0, count($ids), '?')) . ')'); $s->execute($ids);
        foreach ($s->fetchAll(PDO::FETCH_ASSOC) as $r) $out[$r['program_id']]['dealers'][$r['dealer']] = json_decode($r['vals'] ?: '[]', true) ?: [];
    }
    return $out;
}
/** Info dealer induk: nama, pemilik (NIK SALES master), region & sub region pemilik. */
function prgDealerInfo_(array $db): array {
    static $memo = []; $k = (string) ($db['id'] ?? ''); if (isset($memo[$k])) return $memo[$k];
    $pp = []; foreach ($db['meta']['people'] as $p) $pp[(string) $p['nik']] = $p;
    $out = [];
    foreach ($db['meta']['customers'] ?? [] as $id => $c) {
        $p = $pp[(string) ($c['nik'] ?? '')] ?? null;
        $out[(string) $id] = ['id' => (string) $id, 'nama' => text_($c['nama'] ?? null), 'nik' => (string) ($c['nik'] ?? ''), 'sales' => $p ? text_($p['nama'] ?? null) : '', 'region' => $p ? js_upper(text_(js_or($p['wilayah'] ?? null, $c['region'] ?? null))) : js_upper(text_($c['region'] ?? null)), 'sub' => $p ? js_upper(text_(js_or($p['portfolio'] ?? null, $p['region'] ?? null))) : '', 'kota' => text_($c['kota'] ?? null), 'asm' => prgAsm_($pp, $p)];
    }
    return $memo[$k] = $out;
}
function prgDealersOf_(array $prog, array $info): array {
    if ($prog['mode'] !== 'ALL') return array_values(array_filter(array_keys($prog['dealers']), fn($d) => isset($info[(string) $d])));
    $regs = $prog['regions']; $nas = !$regs || in_array('NASIONAL', $regs, true); $out = [];
    $tutup = []; if (function_exists('dtClosed_')) { try { $tutup = dtClosed_(); } catch (Throwable $e) { $tutup = []; } }
    foreach ($info as $id => $d) if (($nas || in_array($d['region'], $regs, true)) && !isset($tutup[$id])) $out[] = (string) $id;
    return $out;
}
function prgVals_(array $prog, string $dealer): array {
    $v = $prog['mode'] === 'ALL' ? $prog['allvals'] : ($prog['dealers'][$dealer] ?? []);
    if (isset($prog['_p'])) { $x = $v[$prog['_p']] ?? []; return is_array($x) ? $x : []; }
    return $v;
}
function prgCut_(array $db, string $basis): string {
    $cuts = [];
    if ($basis === 'SO') { foreach ($db['so']['coverage'] ?? [] as $c) if (truthy($c['cutoff'] ?? null)) $cuts[] = (string) $c['cutoff']; }
    else foreach ($db['coverage'] ?? [] as $c) if (truthy($c['cutoff'] ?? null)) $cuts[] = (string) $c['cutoff'];
    return $cuts ? max($cuts) : '';
}
function prgMonths_(string $a, string $b): array { $o = []; $m = substr($a, 0, 7); $e = substr($b, 0, 7); while ($m <= $e && count($o) < 36) { $o[] = $m; $m = date('Y-m', strtotime($m . '-01 +1 month')); } return $o; }
function prgBrands_(array $t): array {
    $bs = array_values(array_filter(array_map(fn($x) => js_upper(text_($x)), (array) ($t['brands'] ?? [])), fn($x) => $x !== '' && $x !== 'ALL'));
    if (!$bs) { $b = js_upper(text_($t['brand'] ?? 'ALL')); if ($b !== '' && $b !== 'ALL') $bs = [$b]; }
    return $bs;
}
function prgMatch_(array $t, string $brand, string $type): bool {
    $bs = prgBrands_($t);
    if ($bs && !in_array(js_upper($brand), $bs, true)) return false;
    $ty = $t['types'] ?? []; if (!$ty) return true;
    return in_array(js_upper($type), array_map('js_upper', $ty), true);
}
/** Aktual per dealer: [dealer][targetIndex] = nilai. */
function prgActual_(array $db, array $prog, array $dealers, ?array &$br = null, ?array &$mo = null): array {
    $set = array_flip($dealers); $out = []; $br = []; $mo = []; /* aktual per bulan, dan brand per bulan (23 Des 2026) */
    $addMo = function (string $ind, int $i, string $d, string $brand, float $v, bool $multi) use (&$mo) { $m = substr($d, 0, 7); $mo[$ind][$i][$m]['a'] = ($mo[$ind][$i][$m]['a'] ?? 0) + $v; if ($multi) { $b = js_upper($brand); $mo[$ind][$i][$m]['br'][$b] = ($mo[$ind][$i][$m]['br'][$b] ?? 0) + $v; } };
    $multi = []; foreach ($prog['targets'] as $i => $t) if (count(prgBrands_($t)) >= 2) $multi[$i] = 1; /* aktual per brand (11 Des 2026) */ $T = $prog['targets']; $meta = $db['meta'];
    $need = array_unique(array_map(fn($t) => $t['basis'] === 'SO' ? 'SO' : 'ST', $T));
    if (in_array('ST', $need, true)) {
        $cut = prgCut_($db, 'ST'); $to = $cut !== '' && $cut < $prog['end'] ? $cut : $prog['end'];
        foreach (prgMonths_($prog['start'], $to) as $m) foreach ($db['cubes'][$m] ?? [] as $r) {
            $d = (string) $r['date']; if ($d < $prog['start'] || $d > $to) continue;
            $ind = (string) custInduk_($meta, $r['customer']); if (!isset($set[$ind])) continue;
            foreach ($T as $i => $t) { if ($t['basis'] === 'SO' || !prgMatch_($t, (string) $r['brand'], (string) $r['type'])) continue; $v = $t['basis'] === 'OMZET' ? (float) $r['a'] : (float) $r['q']; $out[$ind][$i] = ($out[$ind][$i] ?? 0) + $v; $addMo($ind, $i, $d, (string) $r['brand'], $v, isset($multi[$i])); if (isset($multi[$i])) { $bk = js_upper((string) $r['brand']); $br[$ind][$i][$bk] = ($br[$ind][$i][$bk] ?? 0) + $v; } }
        }
    }
    if (in_array('SO', $need, true)) {
        $cut = prgCut_($db, 'SO'); $to = $cut !== '' && $cut < $prog['end'] ? $cut : $prog['end'];
        $codes = []; foreach ($dealers as $d) foreach (custCodesFor_($meta, $d) as $c) $codes[$c] = 1; $codes = array_keys($codes);
        $prods = $meta['products'] ?? [];
        if ($codes) foreach (prgMonths_($prog['start'], $to) as $m) {
            $ptr = $db['so']['raw'][$m] ?? null; if (!truthy($ptr)) continue;
            foreach (dataRowsCustomerUnscoped_((string) $ptr, array_map('strval', $codes)) as $r) {
                $d = (string) $r['date']; if ($d < $prog['start'] || $d > $to) continue;
                $ind = (string) custInduk_($meta, $r['customer']); if (!isset($set[$ind])) continue; $p = $prods[$r['sku']] ?? null; if (!$p) continue;
                foreach ($T as $i => $t) if ($t['basis'] === 'SO' && prgMatch_($t, (string) $p['brand'], (string) ($p['type'] ?? ''))) { $out[$ind][$i] = ($out[$ind][$i] ?? 0) + (float) $r['qty']; $addMo($ind, $i, $d, (string) $p['brand'], (float) $r['qty'], isset($multi[$i])); if (isset($multi[$i])) { $bk = js_upper((string) $p['brand']); $br[$ind][$i][$bk] = ($br[$ind][$i][$bk] ?? 0) + (float) $r['qty']; } }
            }
        }
    }
    return $out;
}
/** Bulan yang datanya sudah ada di periode ini. Kosong bila periode atau datanya belum lebih dari satu bulan. */
function prgMoList_(array $db, array $prog): array {
    $to = ''; foreach ($prog['targets'] as $t) { $c = prgCut_($db, $t['basis'] === 'SO' ? 'SO' : 'ST'); $to = max($to, $c !== '' && $c < $prog['end'] ? $c : $prog['end']); }
    $l = $to < $prog['start'] ? [] : prgMonths_($prog['start'], $to); return count($l) > 1 ? $l : [];
}
function prgMoOut_(array $mo): array { $o = []; foreach ($mo as $m => $x) $o[$m] = ['a' => round($x['a'], 2)] + (isset($x['br']) ? ['br' => array_map(fn($v) => round($v, 2), $x['br'])] : []); return $o; }
function prgMoSum_(array &$to, array $mo): void { foreach ($mo as $m => $x) { $to[$m]['a'] = ($to[$m]['a'] ?? 0) + $x['a']; foreach ($x['br'] ?? [] as $b => $v) $to[$m]['br'][$b] = ($to[$m]['br'][$b] ?? 0) + $v; } }
function prgDays_(string $a, string $b): int { return (int) round((strtotime($b) - strtotime($a)) / 86400) + 1; }
function prgClock_(array $db, array $prog): array {
    $today = jkt_date('Y-m-d'); $cut = prgCut_($db, 'ST');
    $basis = array_unique(array_map(fn($t) => $t['basis'], $prog['targets']));
    if ($basis === ['SO']) $cut = prgCut_($db, 'SO');
    $data = $cut !== '' ? min($cut, $prog['end']) : min($today, $prog['end']);
    $total = max(1, prgDays_($prog['start'], $prog['end'])); $run = $data < $prog['start'] ? 0 : min($total, prgDays_($prog['start'], $data));
    $state = $today < $prog['start'] ? 'AKAN DATANG' : ($today > $prog['end'] ? 'SELESAI' : 'BERJALAN');
    return ['total' => $total, 'run' => $run, 'left' => max(0, $total - $run), 'tg' => $total ? $run / $total * 100 : 0, 'state' => $state, 'cut' => $data];
}
/** Siapa yang dilihat user: my = dealer wilayah sendiri (lengkap), grp = peserta se-atasan (boleh tampil %). null = semua. */
function prgScope_(array $db, array $u): array {
    if (prgIsTop_($u) || (PortalCore::lv($u['role']) ?? 0) >= 4) return ['my' => null, 'grp' => null];
    $people = $db['meta']['people']; $my = array_flip(array_map('strval', PortalCore::scope($people, $u['nik'])));
    if ($u['role'] === 'RGM') return ['my' => $my, 'grp' => null];
    $boss = null; $p = PortalCore::person($people, $u['nik']); $guard = 0;
    while ($p && $guard++ < 8) { $a = text_($p['atasan'] ?? null); if ($a === '') break; $p = PortalCore::person($people, $a); if ($p && $p['role'] === 'RGM') { $boss = $p; break; } }
    $grp = $boss ? array_flip(array_map('strval', PortalCore::scope($people, $boss['nik']))) : $my;
    return ['my' => $my, 'grp' => $grp];
}
/** SALES dan TELEMARKETING: cakupan per pasangan dealer-brand, bukan per dealer. null = jabatan lain. Return fn(dealer, brand): bool */
function prgPair_(array $db, array $u): ?callable {
    $role = $u['role'] ?? ''; $nik = (string) ($u['nik'] ?? '');
    if ($role === 'TELEMARKETING') { $set = tmPairSet_(tmLivePairs_($nik)); return fn(string $d, string $b): bool => isset($set[tmPairKey_($d, $b)]); }
    if ($role !== 'SALES') return null;
    $idx = dbaIndex_(); $today = jkt_date('Y-m-d'); $memo = [];
    return function (string $d, string $b) use ($db, $idx, $today, $nik, &$memo): bool { $k = $d . "\x1f" . js_upper($b); return $memo[$k] ??= ((string) dealerBrandOwner_($db, $d, $b, $today, $idx)['nik'] === $nik); };
}
/** Brand yang pernah ditransaksikan dealer; dipakai untuk target SEMUA BRAND. */
function prgDealerBrands_(array $db, array $dealers): array {
    $set = array_flip($dealers); $o = [];
    foreach ($db['cubes'] ?? [] as $rows) foreach ($rows as $r) { $d = (string) custInduk_($db['meta'], $r['customer']); if (isset($set[$d])) $o[$d][js_upper((string) $r['brand'])] = true; }
    return $o;
}
/** [dealer][target] = true bila semua brand target itu dipegang user (angka boleh dikirim). Dealer tanpa brand yang dipegang tidak masuk. */
function prgOpen_(array $db, array $prog, array $dealers, callable $pf): array {
    $any = false; foreach ($prog['targets'] as $t) if (!prgBrands_($t)) $any = true;
    $db2 = $any ? prgDealerBrands_($db, $dealers) : []; $brandAll = [];
    if ($any) foreach ($db['meta']['products'] ?? [] as $p) $brandAll[js_upper(text_($p['brand'] ?? null))] = true;
    $o = [];
    foreach ($dealers as $d) { $d = (string) $d; $x = []; $mine = false;
        foreach ($prog['targets'] as $i => $t) { $bs = prgBrands_($t); $cek = $bs ?: array_map('strval', array_keys($db2[$d] ?? $brandAll)); $n = count(array_filter($cek, fn($b) => $pf($d, (string) $b))); if ($n) $mine = true; $x[$i] = $cek && $n === count($cek); }
        if ($mine) $o[$d] = $x; }
    return $o;
}
function prgCalc1_(array $db, array $prog, array $u): ?array {
    $info = prgDealerInfo_($db); $pf = prgPair_($db, $u); $open = null;
    $all = prgDealersOf_($prog, $info);
    if ($pf) { $open = prgOpen_($db, $prog, $all, $pf); $all = array_map('strval', array_keys($open)); $k = array_flip($all); $sc = ['my' => $k, 'grp' => null]; }
    else $sc = prgScope_($db, $u);
    $vis = $sc['grp'] === null ? $all : array_values(array_filter($all, fn($d) => isset($sc['grp'][$info[$d]['nik']])));
    $mine = $open !== null ? $vis : ($sc['my'] === null ? $vis : array_values(array_filter($vis, fn($d) => isset($sc['my'][$info[$d]['nik']]))));
    if ($sc['my'] !== null && !$mine) return null; // tidak ada peserta di wilayah user: program tidak muncul
    $clk = prgClock_($db, $prog); $act = prgActual_($db, $prog, $vis, $abr, $amo); $ML = prgMoList_($db, $prog); $mySet = array_flip($mine); $full = $sc['my'] === null;
    $rows = []; $sum = []; $tercapai = 0; $mineSum = [];
    foreach ($vis as $d) {
        $vals = prgVals_($prog, $d); $ts = []; $acc = 0; $n = 0; $allOk = true; $anyOk = false; $me = $full || isset($mySet[$d]);
        foreach ($prog['targets'] as $i => $t) {
            $tg = prgNum_($vals[$i] ?? null); if ($tg === null || $tg <= 0) continue; $mx = $open !== null ? !empty($open[$d][$i]) : $me;
            $a = (float) ($act[$d][$i] ?? 0); $cap = $a / $tg * 100; $proj = $clk['run'] ? $a / $clk['run'] * $clk['total'] : $a; $pp = $proj / $tg * 100;
            $ok = $a >= $tg; if (!$ok) $allOk = false; else $anyOk = true; $acc += min($cap, 150); $n++;
            $sum[$i] = $sum[$i] ?? ['t' => 0, 'a' => 0, 'br' => [], 'mo' => []]; if ($ML) prgMoSum_($sum[$i]['mo'], $amo[$d][$i] ?? []); $sum[$i]['t'] += $tg; $sum[$i]['a'] += $a; foreach ($abr[$d][$i] ?? [] as $bk => $bv) $sum[$i]['br'][$bk] = ($sum[$i]['br'][$bk] ?? 0) + $bv;
            if ($mx) { $mineSum[$i] = $mineSum[$i] ?? ['t' => 0, 'a' => 0, 'br' => [], 'mo' => []]; if ($ML) prgMoSum_($mineSum[$i]['mo'], $amo[$d][$i] ?? []); $mineSum[$i]['t'] += $tg; $mineSum[$i]['a'] += $a; foreach ($abr[$d][$i] ?? [] as $bk => $bv) $mineSum[$i]['br'][$bk] = ($mineSum[$i]['br'][$bk] ?? 0) + $bv; }
            $ts[] = ['i' => $i, 'cap' => round($cap, 1), 'pp' => round($pp, 1), 'ok' => $ok] + ($mx ? ['t' => $tg, 'a' => round($a, 2), 'need' => $ok ? 0 : ($clk['left'] ? ($tg - $a) / $clk['left'] : null)] + (count(prgBrands_($t)) >= 2 ? ['br' => array_map(fn($v) => round($v, 2), $abr[$d][$i] ?? [])] : []) + ($ML ? ['mo' => prgMoOut_($amo[$d][$i] ?? [])] : []) : []);
        }
        if (!$n) continue;
        if (($prog['rule']['per'] ?? 'ALL') === 'MIN') $allOk = $anyOk;
        if ($allOk) $tercapai++;
        $x = $info[$d];
        $rows[] = ['id' => $d, 'nama' => $x['nama'], 'region' => $x['region'], 'sub' => $x['sub'], 'asm' => $x['asm'], 'sales2' => $x['sales'], 'me' => $me, 'avg' => round($acc / $n, 1), 'ok' => $allOk, 'ts' => $ts] + ($open !== null && in_array(false, $open[$d], true) ? ['sebagian' => 1] : []) + ($me ? ['sales' => $x['sales']] : []);
    }
    usort($rows, fn($a, $b) => $b['avg'] <=> $a['avg'] ?: strcmp($a['nama'], $b['nama']));
    foreach ($rows as $k => &$r) $r['rank'] = $k + 1; unset($r);
    // peringkat sub region (ASM) / region (RGM ke atas)
    $grpKey = ($u['role'] ?? '') === 'ASM' ? 'sub' : 'region'; $pos = [];
    foreach ($rows as $r) { $g = $r[$grpKey] ?: '-'; $pos[$g] = $pos[$g] ?? ['n' => 0, 's' => 0]; $pos[$g]['n']++; $pos[$g]['s'] += $r['avg']; }
    $posList = []; foreach ($pos as $g => $v) $posList[] = ['nama' => $g, 'avg' => round($v['s'] / $v['n'], 1), 'n' => $v['n']];
    usort($posList, fn($a, $b) => $b['avg'] <=> $a['avg']); if ($open !== null) $posList = [];
    $myGroups = []; if (!$full) foreach ($rows as $r) if ($r['me']) $myGroups[$r[$grpKey] ?: '-'] = 1;
    $tot = []; foreach ($prog['targets'] as $i => $t) { $s = $full ? ($sum[$i] ?? null) : ($mineSum[$i] ?? null); if ($s) $tot[] = ['i' => $i, 't' => $s['t'], 'a' => round($s['a'], 2), 'br' => array_map(fn($v) => round($v, 2), $s['br']), 'mo' => prgMoOut_($s['mo']), 'cap' => $s['t'] ? round($s['a'] / $s['t'] * 100, 1) : null, 'pp' => ($s['t'] && $clk['run']) ? round($s['a'] / $clk['run'] * $clk['total'] / $s['t'] * 100, 1) : null]; }
    $meRows = array_values(array_filter($rows, fn($r) => $r['me']));
    $avgAll = $rows ? array_sum(array_column($rows, 'avg')) / count($rows) : 0;
    return ['id' => $prog['id'], 'nama' => $prog['nama'], 'start' => $prog['start'], 'end' => $prog['end'], 'regions' => $prog['regions'] ?: ['NASIONAL'], 'mode' => $prog['mode'], 'note' => $prog['note'],
        'targets' => array_map(fn($t) => ['basis' => $t['basis'], 'brand' => $t['brand'] ?? 'ALL', 'brands' => prgBrands_($t), 'types' => $t['types'] ?? [], 'label' => prgLabel_($t), 'cut' => prgCut_($db, $t['basis'] === 'SO' ? 'SO' : 'ST')], $prog['targets']), 'months' => $ML,
        'clock' => $clk, 'full' => $full, 'rows' => $rows, 'total' => array_map(fn($x) => $x + ['need' => ($clk['left'] && $clk['state'] === 'BERJALAN' && $x['t'] > $x['a']) ? ($x['t'] - $x['a']) / $clk['left'] : null], $tot), 'pos' => $posList, 'posKey' => $grpKey, 'myGroups' => array_keys($myGroups),
        'peserta' => count($full ? $rows : $meRows), 'tercapai' => count(array_filter($full ? $rows : $meRows, fn($r) => $r['ok'])), 'semua' => count($rows), 'semuaTercapai' => $tercapai, 'avg' => round($avgAll, 1)];
}
function prgAsm_(array $pp, ?array $p): string {
    $g = 0; while ($p && $g++ < 6) { $a = (string) ($p['atasan'] ?? ''); if ($a === '' || !isset($pp[$a])) return ''; $p = $pp[$a]; if (($p['role'] ?? '') === 'ASM') return text_($p['nama'] ?? null); if (in_array($p['role'] ?? '', ['RGM', 'HEAD OF SALES'], true)) return ''; }
    return '';
}
/** REWARD (11 Des 2026, mockup dsm-program-reward-brand-v2 + dsm-program-detail-reward):
 *  type P = % dari OMZET aktual brand program, U = Rp per unit ST aktual, R = Rp tetap, T = hadiah (teks).
 *  groups = [{n:'REWARD 1', v:'1'}], map = dealer => index group (mode SEMUA DEALER: semua pakai REWARD 1).
 *  Dibayar bila dealer TERCAPAI (satu periode) / LULUS (beberapa periode). Angka hanya untuk dealer cakupan user. */
function prgRewardNorm_(array $r): array {
    $t = in_array($r['type'] ?? '', ['P', 'U', 'R', 'T'], true) ? $r['type'] : 'P';
    $g = []; foreach ((array) ($r['groups'] ?? []) as $x) { $n = mb_substr(text_($x['n'] ?? ''), 0, 40); $v = mb_substr(text_($x['v'] ?? ''), 0, 80); if ($n !== '') $g[] = ['n' => $n, 'v' => $v]; }
    $m = []; foreach ((array) ($r['map'] ?? []) as $d => $i) if (is_numeric($i) && (int) $i >= 0 && (int) $i < count($g)) $m[(string) $d] = (int) $i;
    return ['type' => $t, 'groups' => $g, 'map' => $m];
}
function prgRewardClean_($in, array $dealers, string $mode): array {
    $r = prgRewardNorm_(is_array($in) ? $in : []);
    if (count($r['groups']) > 20) fail_('Maksimal 20 REWARD per program.');
    foreach ($r['groups'] as $g) if ($r['type'] !== 'T' && $g['v'] !== '' && prgNum_($g['v']) === null) fail_('Nilai ' . $g['n'] . ' harus angka.');
    if ($mode !== 'ALL') { $ok = array_flip(array_map('strval', $dealers)); $r['map'] = array_filter($r['map'], fn($d) => isset($ok[(string) $d]), ARRAY_FILTER_USE_KEY); } else $r['map'] = [];
    return $r;
}
/** Basis reward per dealer selama seluruh program: omzet & unit ST semua brand program (gabungan brand semua target). */
function prgRewardBase_(array $db, array $prog, array $dealers, string $start, string $end): array {
    $set = array_flip($dealers); $bs = []; $all = false; foreach ($prog['targets'] as $t) { $b = prgBrands_($t); if (!$b) $all = true; foreach ($b as $x) $bs[$x] = 1; }
    $cut = prgCut_($db, 'ST'); $to = $cut !== '' && $cut < $end ? $cut : $end; $out = [];
    foreach (prgMonths_($start, $to) as $m) foreach ($db['cubes'][$m] ?? [] as $r) {
        $d = (string) $r['date']; if ($d < $start || $d > $to) continue;
        if (!$all && !isset($bs[js_upper((string) $r['brand'])])) continue;
        $ind = (string) custInduk_($db['meta'], $r['customer']); if (!isset($set[$ind])) continue;
        $out[$ind]['a'] = ($out[$ind]['a'] ?? 0) + (float) $r['a']; $out[$ind]['q'] = ($out[$ind]['q'] ?? 0) + (float) $r['q'];
    }
    return $out;
}
function prgRewardApply_(array $db, array $prog, array &$c): void {
    $rw = $prog['reward'] ?? ['type' => 'P', 'groups' => [], 'map' => []]; $c['reward'] = ['type' => $rw['type'], 'groups' => $rw['groups']];
    if (!$rw['groups']) return;
    $multi = !empty($c['multi']); $key = $multi ? 'summary' : 'rows'; $ids = [];
    foreach ($c[$key] as $r) if ($c['full'] || $r['me']) $ids[] = (string) $r['id'];
    $base = $ids ? prgRewardBase_($db, $prog, $ids, $c['start'], $c['end']) : [];
    $tot = 0; $totBase = 0;
    foreach ($c[$key] as &$r) {
        if (!($c['full'] || $r['me'])) continue;
        $gi = $prog['mode'] === 'ALL' ? 0 : ($rw['map'][(string) $r['id']] ?? null);
        if ($gi === null || !isset($rw['groups'][$gi])) { $r['rw'] = null; continue; }
        $g = $rw['groups'][$gi]; $v = prgNum_($g['v']) ?? 0; $b = $base[(string) $r['id']] ?? ['a' => 0, 'q' => 0];
        $bv = $rw['type'] === 'U' ? $b['q'] : $b['a']; $won = $multi ? ($r['hasil'] === 'LULUS') : $r['ok'];
        $est = !$won || $rw['type'] === 'T' ? 0 : ($rw['type'] === 'P' ? $v / 100 * $b['a'] : ($rw['type'] === 'U' ? $v * $b['q'] : $v));
        $r['rw'] = ['g' => $g['n'], 'v' => $g['v'], 'base' => round($bv, 2), 'est' => round($est), 'won' => $won];
        if (!empty($r['sebagian'])) { $r['rw']['base'] = null; if (in_array($rw['type'], ['P', 'U'], true)) $r['rw']['est'] = null; else $tot += $est; continue; } // dasarnya memuat brand orang lain
        $tot += $est; $totBase += $bv;
    } unset($r);
    $c['rewardTot'] = round($tot); $c['rewardBase'] = round($totBase, 2);
}
/** Program satu periode = prgCalc1_. Beberapa periode: hitung per periode + ringkasan LULUS / MENUNGGU / TIDAK LULUS sesuai aturan. */
function prgCalc_(array $db, array $prog, array $u): ?array {
    $P = $prog['periods'] ?? [];
    if (count($P) < 2) { $c = prgCalc1_($db, $prog, $u); if (!$c) return null; $c['multi'] = false; prgRewardApply_($db, $prog, $c); return $c; }
    $base = prgCalc1_($db, ['_p' => 0] + array_merge($prog, ['start' => $P[0]['start'], 'end' => $P[0]['end']]), $u);
    $per = []; $any = false; $sum = [];
    foreach ($P as $k => $x) {
        $c = prgCalc1_($db, array_merge($prog, ['start' => $x['start'], 'end' => $x['end'], '_p' => $k]), $u);
        $per[] = ['start' => $x['start'], 'end' => $x['end'], 'calc' => $c]; if ($c) $any = true;
    }
    if (!$any) return null;
    $rule = $prog['rule']; $n = count($P);
    foreach ($per as $k => $x) { if (!$x['calc']) continue; $st = $x['calc']['clock']['state'];
        foreach ($x['calc']['rows'] as $r) {
            $sum[$r['id']] = $sum[$r['id']] ?? ['id' => $r['id'], 'nama' => $r['nama'], 'region' => $r['region'], 'sub' => $r['sub'], 'asm' => $r['asm'], 'sales2' => $r['sales2'], 'me' => $r['me'], 'sebagian' => !empty($r['sebagian']), 'ps' => array_fill(0, $n, null)];
            $sum[$r['id']]['ps'][$k] = ['avg' => $r['avg'], 'ok' => $r['ok'], 'st' => $st];
        } }
    $cnt = ['LULUS' => 0, 'MENUNGGU' => 0, 'TIDAK LULUS' => 0]; $cntMe = $cnt; $full = $base ? $base['full'] : true;
    foreach ($sum as &$r) {
        $ok = 0; $open = 0; $has = 0;
        foreach ($r['ps'] as $x) { if (!$x) continue; $has++; if ($x['st'] !== 'SELESAI') $open++; elseif ($x['ok']) $ok++; }
        $need = ($rule['at'] ?? 'ALL') === 'MIN' ? min(max(1, (int) $rule['min']), $has) : $has;
        $r['okN'] = $ok; $r['has'] = $has; $r['hasil'] = $ok >= $need ? 'LULUS' : ($ok + $open < $need ? 'TIDAK LULUS' : 'MENUNGGU');
        $r['avg'] = round(array_sum(array_map(fn($x) => $x ? min($x['avg'], 150) : 0, $r['ps'])) / max(1, $has), 1);
        $cnt[$r['hasil']]++; if ($full || $r['me']) $cntMe[$r['hasil']]++;
    } unset($r);
    $rows = array_values($sum); $ord = ['LULUS' => 0, 'MENUNGGU' => 1, 'TIDAK LULUS' => 2];
    usort($rows, fn($a, $b) => $ord[$a['hasil']] <=> $ord[$b['hasil']] ?: $b['okN'] <=> $a['okN'] ?: $b['avg'] <=> $a['avg'] ?: strcmp($a['nama'], $b['nama']));
    foreach ($rows as $k => &$r) $r['rank'] = $k + 1; unset($r);
    $clk = prgClock_($db, array_merge($prog, ['start' => $P[0]['start'], 'end' => $P[$n - 1]['end']]));
    $cur = 0; foreach ($per as $k => $x) if ($x['calc'] && $x['calc']['clock']['state'] !== 'AKAN DATANG') $cur = $k;
    $cc = $per[$cur]['calc'] ?: ($base ?: []);
    $meRows = array_filter($rows, fn($r) => $full || $r['me']);
    $out = ['id' => $prog['id'], 'nama' => $prog['nama'], 'start' => $P[0]['start'], 'end' => $P[$n - 1]['end'], 'regions' => $prog['regions'] ?: ['NASIONAL'], 'mode' => $prog['mode'], 'note' => $prog['note'],
        'targets' => $cc['targets'] ?? [], 'clock' => $clk, 'full' => $full, 'multi' => true, 'rule' => $rule, 'periods' => $per, 'cur' => $cur, 'summary' => $rows,
        'rows' => [], 'total' => $cc['total'] ?? [], 'pos' => $cc['pos'] ?? [], 'posKey' => $cc['posKey'] ?? 'region', 'myGroups' => $cc['myGroups'] ?? [],
        'peserta' => count($meRows), 'tercapai' => $cntMe['LULUS'], 'lulus' => $cntMe['LULUS'], 'menunggu' => $cntMe['MENUNGGU'], 'gagal' => $cntMe['TIDAK LULUS'], 'semua' => count($rows), 'semuaTercapai' => $cnt['LULUS']];
    prgRewardApply_($db, $prog, $out); return $out;
}
function prgLabel_(array $t): string {
    $ty = $t['types'] ?? []; $bs = prgBrands_($t);
    return $t['basis'] . ' ' . (!$bs ? 'SEMUA BRAND' : implode('+', $bs)) . ($ty ? ' ' . (count($ty) <= 3 ? implode('+', $ty) : count($ty) . ' TYPE') : '');
}

function apiProgramList($token) {
    $db = snapshot_(); $u = prgGuard_($token, $db); $out = [];
    foreach (prgLoad_() as $p) {
        $c = prgCalc_($db, $p, $u); if (!$c) continue;
        unset($c['rows'], $c['summary']); if (!empty($c['periods'])) foreach ($c['periods'] as &$x) $x['calc'] = $x['calc'] ? ['clock' => $x['calc']['clock']] : null; unset($x); $out[] = $c;
    }
    usort($out, fn($a, $b) => (['BERJALAN' => 0, 'AKAN DATANG' => 1, 'SELESAI' => 2][$a['clock']['state']] <=> ['BERJALAN' => 0, 'AKAN DATANG' => 1, 'SELESAI' => 2][$b['clock']['state']]) ?: strcmp($b['start'], $a['start']));
    return ['programs' => $out, 'admin' => prgIsAdmin_($u), 'regions' => prgRegions_($db)];
}
function apiProgramDetail($token, $id) {
    $db = snapshot_(); $u = prgGuard_($token, $db); $p = prgLoad_(text_($id))[text_($id)] ?? null;
    if (!$p || $p['status'] === 'DIHAPUS') fail_('Program tidak ditemukan.');
    $c = prgCalc_($db, $p, $u); if (!$c) fail_('Program ini tidak punya dealer peserta di wilayah Anda.');
    return $c + ['admin' => prgIsAdmin_($u)];
}
function prgRegions_(array $db): array {
    $l = []; foreach (prgDealerInfo_($db) as $d) if ($d['region'] !== '') $l[$d['region']] = 1;
    $l = array_keys($l); if (function_exists('regionKeepBig_')) $l = regionKeepBig_($db['meta'], $l); sort($l); return $l;
}
/** Bahan form: program (bila edit), daftar region, brand, type, dan calon dealer di wilayah terpilih. */
function apiProgramForm($token, $id = null) {
    $db = snapshot_(); $u = adminGuard_($token, $db); $p = null;
    if (truthy($id)) { $p = prgLoad_(text_($id))[text_($id)] ?? null; if (!$p) fail_('Program tidak ditemukan.'); }
    $info = prgDealerInfo_($db); $hidden = function_exists('brandHidden_') ? array_flip(brandHidden_()) : [];
    $types = []; foreach ($db['meta']['products'] ?? [] as $x) { $b = js_upper(text_($x['brand'] ?? null)); if ($b === '' || isset($hidden[$b])) continue; $t = text_($x['type'] ?? null); if ($t !== '') $types[$b][$t] = 1; }
    $brands = array_keys($types); sort($brands); foreach ($types as $b => $l) { $l = array_keys($l); sort($l); $types[$b] = $l; }
    // status dealer sederhana dari cube 3 bulan terakhir: MOD (>=2 unit bulan ini), IDLE (aktif 1-2 bulan lalu), PASIF, NOO (bulan ini pertama kali)
    $months = array_keys($db['cubes'] ?? []); sort($months); $cur = end($months) ?: jkt_date('Y-m'); $q = []; $br = [];
    foreach (array_slice($months, -4) as $m) foreach ($db['cubes'][$m] ?? [] as $r) { $ind = (string) custInduk_($db['meta'], $r['customer']); $q[$ind][$m] = ($q[$ind][$m] ?? 0) + (float) $r['q']; if ($r['q'] > 0) $br[$ind][js_upper((string) $r['brand'])] = 1; }
    $first = []; foreach ($db['first'] ?? [] as $k => $f) { $c = json_decode((string) $k, true); $cc = is_array($c) ? (string) ($c[0] ?? '') : ''; if ($cc !== '' && isset($f['date'])) { $ind = (string) custInduk_($db['meta'], $cc); $m = substr((string) $f['date'], 0, 7); if (!isset($first[$ind]) || $m < $first[$ind]) $first[$ind] = $m; } }
    $cand = [];
    foreach ($info as $id2 => $d) {
        $qq = $q[$id2] ?? []; $now = $qq[$cur] ?? 0; $act = array_keys(array_filter($qq, fn($v) => $v > 0));
        $st = ($first[$id2] ?? '') === $cur && $now > 0 ? 'NOO' : ($now >= 2 ? 'MOD' : ($act ? 'IDLE' : 'PASIF'));
        $cand[] = ['id' => $id2, 'nama' => $d['nama'], 'region' => $d['region'], 'sub' => $d['sub'], 'sales' => $d['sales'], 'st' => $st, 'br' => array_keys($br[$id2] ?? [])];
    }
    return ['program' => $p, 'regions' => prgRegions_($db), 'brands' => $brands, 'types' => $types, 'dealers' => $cand];
}
function prgClean_(array $in, array $db): array {
    $nama = text_($in['nama'] ?? null); if (mb_strlen($nama) < 3 || mb_strlen($nama) > 150) fail_('Nama program 3–150 karakter.');
    $s = text_($in['start'] ?? null); $e = text_($in['end'] ?? null);
    $P = [];
    if (count((array) ($in['periods'] ?? [])) >= 2) {
        foreach ((array) $in['periods'] as $k => $x) {
            $a = text_($x['start'] ?? null); $b = text_($x['end'] ?? null);
            if (!preg_match('/^\d{4}-\d{2}-\d{2}$/', $a) || !preg_match('/^\d{4}-\d{2}-\d{2}$/', $b) || $b < $a) fail_('Tanggal periode P' . ($k + 1) . ' tidak valid.');
            if ($P && $a <= $P[count($P) - 1]['end']) fail_('Periode P' . ($k + 1) . ' harus mulai setelah periode sebelumnya selesai.');
            $P[] = ['start' => $a, 'end' => $b];
        }
        if (count($P) > 12) fail_('Maksimal 12 periode.');
        $s = $P[0]['start']; $e = $P[count($P) - 1]['end'];
    }
    if (!preg_match('/^\d{4}-\d{2}-\d{2}$/', $s) || !preg_match('/^\d{4}-\d{2}-\d{2}$/', $e) || $e < $s) fail_('Tanggal mulai/selesai tidak valid (selesai tidak boleh sebelum mulai).');
    if (prgDays_($s, $e) > 400) fail_('Periode program maksimal 400 hari.');
    $ru = (array) ($in['rule'] ?? []); $rule = ['at' => ($ru['at'] ?? '') === 'MIN' ? 'MIN' : 'ALL', 'min' => 0, 'per' => ($ru['per'] ?? '') === 'MIN' ? 'MIN' : 'ALL'];
    if ($P && $rule['at'] === 'MIN') { $rule['min'] = (int) ($ru['min'] ?? 0); if ($rule['min'] < 1 || $rule['min'] >= count($P)) fail_('Jumlah minimal periode harus 1 sampai ' . (count($P) - 1) . '.'); }
    $regs = array_values(array_unique(array_map(fn($x) => js_upper(text_($x)), (array) ($in['regions'] ?? []))));
    $known = array_flip(prgRegions_($db)); $regs = in_array('NASIONAL', $regs, true) ? ['NASIONAL'] : array_values(array_filter($regs, fn($r) => isset($known[$r])));
    if (!$regs) fail_('Pilih wilayah program (NASIONAL atau minimal satu REGION).');
    $T = [];
    foreach ((array) ($in['targets'] ?? []) as $t) {
        $b = js_upper(text_($t['basis'] ?? null)); if (!in_array($b, PRG_BASIS, true)) fail_('Basis target harus ST, SO, atau OMZET.');
        $bs = prgBrands_((array) $t); if (count($bs) > 20) fail_('Maksimal 20 brand per target.');
        $T[] = ['basis' => $b, 'brand' => count($bs) === 1 ? $bs[0] : 'ALL', 'brands' => $bs, 'types' => array_values(array_unique(array_filter(array_map(fn($x) => text_($x), (array) ($t['types'] ?? [])), fn($x) => $x !== '')))];
    }
    if (!$T || count($T) > 10) fail_('Isi 1–10 target program.');
    $mode = text_($in['mode'] ?? 'PICK') === 'ALL' ? 'ALL' : 'PICK';
    $nv1 = function ($vals) use ($T) { $o = []; foreach ($T as $i => $_) { $v = prgNum_(((array) $vals)[$i] ?? null); if ($v !== null && ($v < 0 || $v > 1e13)) fail_('Nilai target tidak wajar.'); $o[$i] = $v; } return $o; };
    $nv = $P ? function ($vals) use ($nv1, $P) { $o = []; foreach ($P as $k => $_) $o[$k] = $nv1(((array) $vals)[$k] ?? []); return $o; } : $nv1;
    $pos = fn($v) => $P ? (bool) array_filter($v, fn($x) => array_filter($x, fn($y) => $y !== null && $y > 0)) : (bool) array_filter($v, fn($x) => $x !== null && $x > 0);
    $allvals = []; $dealers = []; $info = prgDealerInfo_($db);
    if ($mode === 'ALL') { $allvals = $nv($in['allvals'] ?? []); if (!$pos($allvals)) fail_('Isi nilai target untuk semua dealer.'); }
    else {
        foreach ((array) ($in['dealers'] ?? []) as $code => $vals) {
            $code = text_($code); $ind = (string) custInduk_($db['meta'], $code); if (!isset($info[$ind])) fail_('Dealer ' . $code . ' tidak ditemukan.');
            if (!in_array('NASIONAL', $regs, true) && !in_array($info[$ind]['region'], $regs, true)) fail_('Dealer ' . $ind . ' (' . $info[$ind]['region'] . ') di luar wilayah program.');
            $v = $nv($vals); if (!$pos($v)) continue; $dealers[$ind] = $v;
        }
        if (!$dealers) fail_('Pilih minimal satu dealer dan isi nilai targetnya.');
        if (count($dealers) > 5000) fail_('Maksimal 5.000 dealer per program.');
    }
    return ['nama' => $nama, 'start' => $s, 'end' => $e, 'regions' => $regs, 'mode' => $mode, 'targets' => $T, 'allvals' => $allvals, 'dealers' => $dealers, 'note' => mb_substr(text_($in['note'] ?? null), 0, 500), 'periods' => $P, 'rule' => $rule, 'reward' => prgRewardClean_($in['reward'] ?? null, array_keys($dealers), $mode)];
}
function apiProgramSave($token, $input, $reason = null) {
    return with_lock_(function () use ($token, $input) {
        $db = snapshot_(); $u = adminGuard_($token, $db); $in = is_array($input) ? $input : []; $c = prgClean_($in, $db); prgSchema_();
        $id = text_($in['id'] ?? null); $now = jkt_date('Y-m-d H:i:s'); $pdo = db_(); $pdo->beginTransaction();
        try {
            if ($id !== '') {
                $old = prgLoad_($id)[$id] ?? null; if (!$old) fail_('Program tidak ditemukan.');
                $pdo->prepare('UPDATE dsm_program SET nama=?,start=?,end=?,regions=?,mode=?,targets=?,allvals=?,note=?,periods=?,rule=?,reward=?,updated_at=? WHERE id=?')->execute([$c['nama'], $c['start'], $c['end'], json_encode($c['regions']), $c['mode'], json_encode($c['targets']), json_encode($c['allvals']), $c['note'], json_encode($c['periods']), json_encode($c['rule']), json_encode($c['reward']), $now, $id]);
                $pdo->prepare('DELETE FROM dsm_program_dealer WHERE program_id=?')->execute([$id]);
            } else {
                $id = 'PRG' . substr(str_replace('-', '', uuid_()), 0, 12);
                $pdo->prepare('INSERT INTO dsm_program (id,nama,start,end,regions,mode,targets,allvals,note,status,actor,created_at,updated_at,periods,rule,reward) VALUES (?,?,?,?,?,?,?,?,?,?,?,?,?,?,?,?)')->execute([$id, $c['nama'], $c['start'], $c['end'], json_encode($c['regions']), $c['mode'], json_encode($c['targets']), json_encode($c['allvals']), $c['note'], 'AKTIF', $u['nik'], $now, $now, json_encode($c['periods']), json_encode($c['rule']), json_encode($c['reward'])]);
            }
            if ($c['dealers']) { $st = $pdo->prepare('INSERT INTO dsm_program_dealer (program_id,dealer,vals) VALUES (?,?,?)'); foreach ($c['dealers'] as $d => $v) $st->execute([$id, $d, json_encode($v)]); }
            $pdo->commit();
        } catch (Throwable $e) { if ($pdo->inTransaction()) $pdo->rollBack(); throw $e; }
        audit_($u['nik'], 'PROGRAM_SAVE', $id . ' · ' . $c['nama'] . ' · ' . ($c['mode'] === 'ALL' ? 'semua dealer' : count($c['dealers']) . ' dealer'));
        return ['id' => $id];
    });
}
function apiProgramDelete($token, $id, $reason = null) {
    $db = snapshot_(); $u = adminGuard_($token, $db); prgSchema_(); $id = text_($id);
    if (!(prgLoad_($id)[$id] ?? null)) fail_('Program tidak ditemukan.');
    db_()->prepare("UPDATE dsm_program SET status='DIHAPUS', updated_at=? WHERE id=?")->execute([jkt_date('Y-m-d H:i:s'), $id]);
    audit_($u['nik'], 'PROGRAM_DELETE', $id . ' · ' . text_($reason));
    return ['ok' => true];
}
/** UPDATE VIA EXCEL (24 Des 2026, mockup dsm-program-update-excel-v1). File = isi form saat ini, termasuk yang belum disimpan. */
function apiProgramPesertaFile($token, $in) {
    $db = snapshot_(); adminGuard_($token, $db); $in = is_array($in) ? $in : []; $info = prgDealerInfo_($db);
    $cols = array_values(array_map('text_', (array) ($in['cols'] ?? []))); if (!$cols || count($cols) > 130) fail_('Kolom target tidak valid.');
    $rw = truthy($in['reward'] ?? null); $rows = [];
    foreach (array_slice((array) ($in['rows'] ?? []), 0, 5000) as $r) {
        $kd = text_($r['k'] ?? null); if ($kd === '') continue; $row = [$kd, $info[$kd]['nama'] ?? '', $info[$kd]['sub'] ?? ''];
        foreach ($cols as $i => $_) { $v = prgNum_($r['v'][$i] ?? null); $row[] = $v === null ? '' : round($v, 2); }
        if ($rw) $row[] = text_($r['r'] ?? null); $rows[] = $row;
    }
    $heads = array_merge(['KODE_DEALER_INDUK', 'NAMA DEALER', 'SUB REGION'], $cols, $rw ? ['REWARD'] : []);
    $notes = ['Tambah peserta: isi KODE_DEALER_INDUK dan targetnya di baris baru. Keluarkan peserta: hapus barisnya, lalu pilih SAMAKAN DENGAN EXCEL.', 'NAMA DEALER dan SUB REGION hanya untuk memudahkan, tidak dibaca saat upload.', 'Program dengan beberapa target: sel kosong = dealer tidak ikut target itu.'];
    if ($rw) $notes[] = 'REWARD: ' . implode(', ', array_map('text_', (array) ($in['groups'] ?? []))) . '. Kosong = tanpa reward.';
    return workingXlsx_('Peserta-' . (trim(preg_replace('/[^A-Za-z0-9]+/', '-', text_($in['nama'] ?? null)), '-') ?: 'Program') . '.xlsx', 'Peserta', $heads, $rows, $notes, ['KODE_DEALER_INDUK'], ['NAMA DEALER', 'SUB REGION'], $cols);
}
/** Kode di Excel -> kode induk: persis, kode toko, atau nol yang hilang (5.091 -> 005.091, 1.01 -> 001.010). */
function prgKodeCari_(array $meta, array $info, $raw): array {
    $c = is_float($raw) || is_int($raw) ? rtrim(rtrim(number_format((float) $raw, 3, '.', ''), '0'), '.') : text_($raw); if ($c === '') return ['', '', ''];
    $find = function ($x) use ($meta, $info) { foreach ([$x, js_upper($x)] as $y) { if (isset($info[$y])) return (string) $y; $i = (string) custInduk_($meta, $y); if (isset($info[$i])) return $i; } return ''; };
    $id = $find($c); if ($id !== '') return [$c, $id, $id !== $c && js_upper($c) !== $id ? 'Kode toko ' . $c . ', induknya ' . $id : ''];
    if (preg_match('/^(\d{1,3})(?:[.,](\d{1,3}))?$/', $c, $m)) { $p = str_pad($m[1], 3, '0', STR_PAD_LEFT) . '.' . str_pad($m[2] ?? '', 3, '0'); if ($p !== $c) { $id = $find($p); if ($id !== '') return [$c, $id, 'Di Excel tertulis ' . $c . ', dibaca ' . $p]; } }
    return [$c, '', ''];
}
/** Baca file .xlsx/.csv (form) atau tempelan ({token, grid}). Hanya membaca; perbandingan ditampilkan di layar dan disimpan lewat apiProgramSave. */
function apiProgramPesertaRead($form) {
    $form = is_array($form) ? $form : []; $db = snapshot_(); adminGuard_($form['token'] ?? null, $db); $file = $form['file'] ?? null;
    if (is_array($form['grid'] ?? null)) { $grid = array_map(fn($r) => array_values((array) $r), $form['grid']); $name = 'Tempelan'; }
    else {
        if (!blob_ok_($file, 8 * 1024 * 1024)) fail_('Pilih file .xlsx atau .csv maksimal 8 MB.'); $name = $file->getName();
        if (preg_match('/\.csv$/i', $name)) { $t = strip_bom_($file->getDataAsString('UTF-8')); $grid = parseCsv_($t, csv_delim_count_($t)); }
        elseif (preg_match('/\.xlsx$/i', $name)) $grid = xlsx_grid_($file->getBytes(), ['Peserta'])['grid'] ?? [];
        else fail_('Gunakan file .xlsx atau .csv.');
    }
    $KH = ['KODE_DEALER_INDUK', 'KODE_DEALER', 'KODE CUSTOMER', 'KODE', 'KODE DEALER', 'KODE_DEALER_UNIQ', 'ID_DEALER']; $h = null; $kc = 0; $txt = fn($v) => js_upper(preg_replace('/\s+/', ' ', trim(text_($v))));
    foreach (array_slice($grid, 0, 15) as $i => $r) { $up = array_map($txt, $r); foreach ($KH as $k) { $p = array_search($k, $up, true); if ($p !== false) { $h = $i; $kc = $p; break 2; } } }
    $heads = $h === null ? null : array_map($txt, $grid[$h]); $info = prgDealerInfo_($db); $rows = [];
    foreach ($grid as $i => $r) {
        if ($h !== null && $i <= $h) continue; $any = false; foreach ($r as $v) if (text_($v) !== '') { $any = true; break; } if (!$any) continue;
        [$raw, $id, $note] = prgKodeCari_($db['meta'], $info, $r[$kc] ?? ''); if (count($rows) >= 5000) fail_('Maksimal 5.000 baris per file.');
        $rows[] = ['n' => $i + 1, 'raw' => $raw, 'id' => $id, 'note' => $note, 'c' => array_map(fn($v) => is_float($v) || is_int($v) ? $v : text_($v), $r)];
    }
    if (!$rows) fail_('Tidak ada baris dealer di file ini.');
    return ['name' => $name, 'heads' => $heads, 'kc' => $kc, 'rows' => $rows];
}
/** Download Excel per program (11 Des 2026): hanya Admin & Super Admin, selalu semua area (angka lengkap).
 *  Satu periode: 1 sheet target ke samping. Beberapa periode: sheet RINGKASAN + 1 sheet per periode. */
function prgSheet_(WbSheet $sh, array $heads, array $groups, array $rows, array $tot): void {
    $w = count($heads); $data = array_merge([$groups, $heads], $rows, $tot ? [$tot] : []);
    $sh->getRange(1, 1, count($data), $w)->setNumberFormat('General')->setValues($data)->setFontFamily('Calibri')->setFontSize(10);
    $sh->getRange(3, 2, max(1, count($rows)), 1)->setNumberFormat('@');
    $sh->getRange(1, 1, 2, $w)->setFontWeight('bold')->setBackground('#E6EBF1');
    if ($tot) $sh->getRange(count($data), 1, 1, $w)->setFontWeight('bold')->setBackground('#E6EBF1');
    $sh->setFrozenRows(2); $sh->setFrozenColumns(3); $sh->autoResizeColumns(1, $w);
}
function apiProgramExport($token, $id) {
    $db = snapshot_(); $u = adminGuard_($token, $db); $p = prgLoad_(text_($id))[text_($id)] ?? null;
    if (!$p || $p['status'] === 'DIHAPUS') fail_('Program tidak ditemukan.');
    $c = prgCalc_($db, $p, ['nik' => $u['nik'], 'role' => 'SUPER ADMIN']); if (!$c) fail_('Program belum punya peserta.');
    $blob = prgExportBook_($c);
    audit_($u['nik'], 'PROGRAM_EXPORT', $p['id'] . ' · ' . $p['nama']);
    return ['name' => 'Program-' . trim(preg_replace('/[^A-Za-z0-9]+/', '-', $p['nama']), '-') . '-' . jkt_date('Ymd') . '.xlsx', 'mime' => XLSX_MIME, 'base64' => base64_encode($blob->getBytes())];
}
function prgExportBook_(array $c): Blob {
    $ID = ['PERINGKAT', 'KODE_DEALER_INDUK', 'NAMA DEALER', 'REGION', 'SUB REGION', 'ASM', 'SALES'];
    $idv = fn($r) => [$r['rank'], $r['id'], $r['nama'], $r['region'], $r['sub'], $r['asm'], $r['sales2']];
    $r1 = fn($v) => $v === null ? '' : round((float) $v, 1);
    $RW = $c['reward'] ?? ['type' => 'P', 'groups' => []]; $hasRw = !empty($RW['groups']);
    $rwH = $hasRw ? ['REWARD', 'NILAI', $RW['type'] === 'U' ? 'ST AKTUAL' : 'OMZET AKTUAL', 'EST. REWARD'] : [];
    $rwV = function ($r) use ($hasRw, $RW) { if (!$hasRw) return []; $w = $r['rw'] ?? null; if (!$w) return ['TANPA REWARD', '', '', '']; return [$w['g'], $RW['type'] === 'P' ? $w['v'] . '%' : $w['v'], $w['base'], $RW['type'] === 'T' ? ($w['won'] ? $w['v'] : '') : $w['est']]; };
    $one = function (WbSheet $sh, array $x, string $stLbl, bool $withRw) use ($ID, $idv, $r1, $rwH, $rwV) {
        $heads = array_merge($ID, [$stLbl]); $groups = array_fill(0, count($heads), '');
        $BR = []; foreach ($x['targets'] as $i => $t) $BR[$i] = count($t['brands'] ?? []) >= 2 ? $t['brands'] : [];
        $ML = $x['months'] ?? []; $MN = ['JAN', 'FEB', 'MAR', 'APR', 'MEI', 'JUN', 'JUL', 'AGU', 'SEP', 'OKT', 'NOV', 'DES']; $mn = fn($m) => $MN[(int) substr($m, 5, 2) - 1] . ' ' . substr($m, 0, 4);
        $moH = function ($i) use ($BR, $ML, $mn) { $o = []; foreach ($ML as $m) { $o[] = $mn($m); foreach ($BR[$i] as $b) $o[] = $mn($m) . ' ' . $b; } return $o; };
        $cell = function ($t, $i) use ($BR, $ML, $moH) { $b = $BR[$i]; if (!$t) return array_fill(0, 7 + count($b) + count($moH($i)), '');
            $o = [$t['t'] ?? '', $t['a'] ?? '']; foreach ($ML as $m) { $o[] = ($t['mo'][$m]['a'] ?? 0) ?: ''; foreach ($b as $k) $o[] = ($t['mo'][$m]['br'][$k] ?? 0) ?: ''; } foreach ($b as $k) $o[] = ($t['br'][$k] ?? 0) ?: ''; $o[] = isset($t['t'], $t['a']) ? round($t['a'] - $t['t'], 2) : '';
            return $o; };
        foreach ($x['targets'] as $i => $t) { $h = array_merge(['TARGET', 'AKTUAL'], $moH($i), $BR[$i], ['GAP', '% CAPAI', '% PROYEKSI', 'BUTUH / HARI', 'STATUS']); $groups[] = $t['label']; for ($k = 1; $k < count($h); $k++) $groups[] = ''; array_push($heads, ...$h); }
        $rows = [];
        foreach ($x['rows'] as $r) { $by = array_column($r['ts'], null, 'i'); $row = array_merge($idv($r), [$r['ok'] ? 'TERCAPAI' : 'BELUM']);
            foreach ($x['targets'] as $i => $_) { $t = $by[$i] ?? null; array_push($row, ...($t ? array_merge($cell($t, $i), [$r1($t['cap']), $r1($t['pp']), $t['ok'] ? 0 : (($t['need'] ?? null) === null ? '' : (int) ceil($t['need'])), $t['ok'] ? 'TERCAPAI' : 'BELUM']) : $cell(null, $i))); }
            if ($withRw) array_push($row, ...$rwV($r));
            $rows[] = $row; }
        if ($withRw && $rwH) { $groups[] = 'REWARD'; for ($i = 1; $i < count($rwH); $i++) $groups[] = ''; array_push($heads, ...$rwH); }
        $tot = array_merge(['', 'TOTAL', '', '', '', '', '', count(array_filter($x['rows'], fn($r) => $r['ok'])) . ' / ' . count($x['rows'])]); $bt = array_column($x['total'], null, 'i');
        foreach ($x['targets'] as $i => $_) { $t = $bt[$i] ?? null; array_push($tot, ...($t ? array_merge($cell($t, $i), [$r1($t['cap']), $r1($t['pp']), $t['need'] ? (int) ceil($t['need']) : '', '']) : $cell(null, $i))); }
        if ($withRw && $rwH) array_push($tot, '', '', $x['rewardBase'] ?? '', $x['rewardTot'] ?? '');
        prgSheet_($sh, $heads, $groups, $rows, $tot);
    };
    $ss = SpreadsheetApp::create('TMP_' . now_ms()); $ss->setSpreadsheetTimeZone('Asia/Jakarta'); $first = $ss->getSheets()[0];
    if (empty($c['multi'])) { $first->setName('PROGRAM'); $one($first, $c, 'STATUS AKHIR', true); }
    else {
        $first->setName('RINGKASAN'); $n = count($c['periods']);
        $heads = $ID; $groups = array_fill(0, count($ID), '');
        foreach ($c['periods'] as $k => $x) { $groups[] = 'P' . ($k + 1) . ' ' . $x['start'] . ' s/d ' . $x['end']; $groups[] = ''; array_push($heads, '% CAPAI', 'STATUS'); }
        array_push($groups, 'HASIL PROGRAM', ''); array_push($heads, 'PERIODE TERCAPAI', 'STATUS AKHIR');
        if ($rwH) { $groups[] = 'REWARD'; for ($i = 1; $i < count($rwH); $i++) $groups[] = ''; array_push($heads, ...$rwH); }
        $rows = []; foreach ($c['summary'] as $r) { $row = $idv($r); foreach ($r['ps'] as $x) array_push($row, ...($x ? [$r1($x['avg']), $x['st'] === 'SELESAI' ? ($x['ok'] ? 'TERCAPAI' : 'BELUM') : $x['st']] : ['', ''])); array_push($row, $r['okN'] . ' / ' . $r['has'], $r['hasil']); array_push($row, ...$rwV($r)); $rows[] = $row; }
        prgSheet_($first, $heads, $groups, $rows, []);
        foreach ($c['periods'] as $k => $x) if ($x['calc']) $one($ss->insertSheet('P' . ($k + 1)), $x['calc'], 'STATUS P' . ($k + 1), false);
    }
    SpreadsheetApp::flush(); return exportGoogleSheetXlsx_($ss);
}
