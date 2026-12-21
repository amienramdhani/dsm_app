<?php
/**
 * PERBAIKI DEFAULT DEALER (2026-12-08)
 * Dealer yang SEMUA brand-nya sudah dipegang sales lain, tetapi NIK SALES DEFAULT / FALLBACK (Master_Customer) masih orang lama.
 * Akibatnya kolom SALES di Cari & Edit Dealer dan "pemegang" di ST Generator salah. Alat ini menampilkan daftar dulu (preview),
 * lalu memindahkan HANYA default (master + riwayat generik). Penugasan per brand, target, dan KPI tidak disentuh.
 */
require_once __DIR__ . '/dealer_brand.php';

function dfIsVac_(string $nik): bool { return (bool) preg_match('/^VAC/i', $nik); }

/**
 * Rencana murni. $dealers: dealer => ['nama','master','owners'=>[brand=>nik]] (pemilik per brand PADA HARI INI).
 * Basi = default bukan pemilik brand mana pun dan ada pemilik. Usulan = pemilik non-VACANT dengan brand terbanyak; seri → MANUAL.
 * @return array<int,array> rows: dealer,nama,master,proposed(?string),status(OK|MANUAL|SKIP),cands[]
 */
function dfPlan_(array $dealers): array {
    $out = [];
    foreach ($dealers as $dealer => $d) {
        $owners = array_values(array_filter(array_map('strval', $d['owners'] ?? []), fn($n) => $n !== ''));
        if (!$owners) continue;
        $master = (string) ($d['master'] ?? '');
        if (in_array($master, $owners, true)) continue; // default masih memegang minimal satu brand → wajar
        $cnt = []; foreach ($owners as $n) if (!dfIsVac_($n)) $cnt[$n] = ($cnt[$n] ?? 0) + 1;
        if (!$cnt) { $out[] = ['dealer' => (string) $dealer, 'nama' => (string) ($d['nama'] ?? ''), 'master' => $master, 'proposed' => null, 'status' => 'SKIP', 'cands' => []]; continue; }
        arsort($cnt); $top = reset($cnt); $tops = array_keys(array_filter($cnt, fn($c) => $c === $top));
        $out[] = ['dealer' => (string) $dealer, 'nama' => (string) ($d['nama'] ?? ''), 'master' => $master,
                  'proposed' => count($tops) === 1 ? $tops[0] : null, 'status' => count($tops) === 1 ? 'OK' : 'MANUAL', 'cands' => array_keys($cnt)];
    }
    usort($out, fn($a, $b) => strcmp($a['dealer'], $b['dealer']));
    return $out;
}

function dfGather_(array $db): array {
    // 9 Des 2026: brand tanpa PIC yang PERNAH DIJUAL dealer jatuh ke default → default masih memegangnya → bukan basi.
    $today = jkt_date('Y-m-d'); $idx = dbaIndex_(); $primary = dbaPrimaryBrands_(); $st = dtdStEver_($db); $out = [];
    foreach ($idx as $dealer => $_) {
        $dealer = (string) $dealer; $c = $db['meta']['customers'][$dealer] ?? null; if (!$c) continue;
        $master = dbaMasterNik_($db, $dealer); $owners = [];
        // Brand dihitung bila punya PIC aktif ATAU pernah ada ST di dealer ini. Brand yang belum pernah dijual dealer tidak membuat default "masih dipakai".
        foreach ($primary as $b) { $a = dbaAt_($idx, $dealer, $b, $today); if ($a) $owners[$b] = (string) $a['nik']; elseif (isset($st[$dealer][$b])) $owners[$b] = $master; }
        $out[$dealer] = ['nama' => js_or(text_($c['nama'] ?? null), $dealer), 'area' => text_($c['region'] ?? $c['portfolio'] ?? null), 'master' => $master, 'owners' => $owners];
    }
    return $out;
}

function dfGuard_($token, ?array $db = null): array {
    $db = $db ?? snapshot_(); $u = adminGuard_($token, $db);
    if ($u['role'] !== 'SUPER ADMIN') fail_('Hanya Super Admin.');
    return [$db, $u];
}

function dfNama_(array $db, string $nik): string { $p = PortalCore::person($db['meta']['people'], $nik); return $p ? text_($p['nama'] ?? '') : ''; }

function apiDefaultFixPreview($token) {
    [$db] = dfGuard_($token);
    $g = dfGather_($db); $plan = dfPlan_($g); $rows = [];
    foreach (array_slice($plan, 0, 500) as $r) {
        $d = $g[$r['dealer']]; $br = [];
        foreach ($d['owners'] as $b => $n) $br[] = ['brand' => $b, 'nik' => $n, 'nama' => dfNama_($db, $n)];
        $rows[] = ['dealer' => $r['dealer'], 'nama' => $d['nama'], 'area' => $d['area'], 'master' => $r['master'], 'masterNama' => dfNama_($db, $r['master']),
                   'proposed' => $r['proposed'], 'proposedNama' => $r['proposed'] ? dfNama_($db, $r['proposed']) : '', 'status' => $r['status'], 'brands' => $br,
                   'cands' => array_map(fn($n) => ['nik' => $n, 'nama' => dfNama_($db, $n)], $r['cands'])];
    }
    return ['rows' => $rows, 'total' => count($plan), 'shown' => count($rows)];
}

function apiDefaultFixApply($token, $items = null, $reason = null) {
    $reason = text_($reason); if (mb_strlen($reason) < 5) fail_('Isi alasan minimal 5 karakter.');
    if (!is_array($items) || !$items) fail_('Pilih minimal satu dealer.');
    return with_lock_(function () use ($token, $items, $reason) {
        [$db, $u] = dfGuard_($token); $g = dfGather_($db); $plan = []; foreach (dfPlan_($g) as $r) $plan[$r['dealer']] = $r;
        $pick = [];
        foreach ($items as $it) {
            $dl = text_($it['dealer'] ?? ''); $nik = text_($it['nik'] ?? ''); $r = $plan[$dl] ?? null;
            if (!$r || $r['status'] === 'SKIP' || !in_array($nik, $r['cands'], true)) continue; // sudah berubah / tidak valid → dilewati
            $pick[$dl] = $nik;
        }
        if (!$pick) fail_('Tidak ada dealer yang masih perlu diperbaiki (data sudah berubah).');
        $beforeC = readGrid_('Master_Customer'); $beforeH = readGrid_('Dealer_Assignment_History');
        checkpoint_($u['nik'], 'Perbaiki default dealer ' . count($pick) . ' · ' . $reason);
        try {
            $today = jkt_date('Y-m-d'); $heads = array_map('text_', $beforeC[0]); $objs = table_('Master_Customer');
            foreach ($objs as &$c) { $k = text_($c['KODE CUSTOMER'] ?? ''); if (isset($pick[$k])) { $c['NIK SALES'] = $pick[$k]; if (in_array('SALES', $heads, true)) $c['SALES'] = dfNama_($db, $pick[$k]); } } unset($c); // 21 Des 2026: nama SALES ikut
            putTable_('Master_Customer', $heads, array_map(fn($r) => array_map(fn($h) => $r[$h] ?? '', $heads), $objs));
            $hist = optionalTable_('Dealer_Assignment_History'); $now = iso_now();
            foreach ($pick as $dl => $nik) $hist = transferDefaultHistory_($hist, $dl, $nik, $today, 'Perbaiki default dealer · ' . $reason, $plan[$dl]['master'], $u['nik'], $now);
            putTable_('Dealer_Assignment_History', ASSIGNMENT_HEADERS, array_map(fn($r) => array_map(fn($h) => $r[$h] ?? '', ASSIGNMENT_HEADERS), $hist));
            $meta = meta_(); validateConfigChange_($db, $meta);
            publish_($meta, $db['raw'], $db['coverage'], $u['nik'], 'DEFAULT_FIX ' . count($pick) . ' ' . $reason);
            if (function_exists('undoRegister_')) undoRegister_('TRANSFER', 'Perbaiki default dealer · ' . count($pick) . ' dealer', $u, ['Master_Customer' => $beforeC, 'Dealer_Assignment_History' => $beforeH], ['published' => true, 'date' => $today, 'reason' => $reason]);
            audit_($u['nik'], 'DEFAULT_FIX', count($pick) . ' dealer · ' . implode(',', array_slice(array_map(fn($k, $v) => $k . '→' . $v, array_keys($pick), $pick), 0, 60)) . ' · ' . $reason);
            return ['ok' => true, 'fixed' => count($pick), 'skipped' => count($items) - count($pick)];
        } catch (Throwable $e) { if ($beforeC) restoreGrid_('Master_Customer', $beforeC); if ($beforeH) restoreGrid_('Dealer_Assignment_History', $beforeH); throw $e; }
    });
}

/* 21 Des 2026: samakan kolom teks SALES di Master_Customer dengan nama dari NIK SALES (label basi setelah transfer). Hanya label; tidak mengubah pemegang/KPI. */
function dfSalesNameDiff_(array $db): array {
    $g = readGrid_('Master_Customer'); if (!$g) return ['heads' => [], 'rows' => []];
    $heads = array_map('text_', $g[0]); if (!in_array('SALES', $heads, true)) return ['heads' => $heads, 'rows' => []];
    $out = []; foreach (table_('Master_Customer') as $i => $c) { $nik = text_($c['NIK SALES'] ?? ''); if ($nik === '') continue; $nm = dfNama_($db, $nik); if ($nm !== '' && text_($c['SALES'] ?? '') !== $nm) $out[] = $i; }
    return ['heads' => $heads, 'rows' => $out];
}
function apiSalesNameDiff($token) { [$db] = dfGuard_($token); return ['count' => count(dfSalesNameDiff_($db)['rows'])]; }
function apiSalesNameFix($token) {
    return with_lock_(function () use ($token) {
        [$db, $u] = dfGuard_($token); $d = dfSalesNameDiff_($db); if (!$d['rows']) return ['fixed' => 0];
        $before = readGrid_('Master_Customer'); $heads = $d['heads']; $objs = table_('Master_Customer'); $n = 0;
        foreach ($d['rows'] as $i) { $nm = dfNama_($db, text_($objs[$i]['NIK SALES'] ?? '')); if ($nm !== '') { $objs[$i]['SALES'] = $nm; $n++; } }
        try { putTable_('Master_Customer', $heads, array_map(fn($r) => array_map(fn($h) => $r[$h] ?? '', $heads), $objs)); }
        catch (Throwable $e) { if ($before) restoreGrid_('Master_Customer', $before); throw $e; }
        audit_($u['nik'], 'SALES_NAME_FIX', $n . ' dealer · kolom SALES disamakan dengan NIK SALES');
        return ['fixed' => $n];
    });
}
