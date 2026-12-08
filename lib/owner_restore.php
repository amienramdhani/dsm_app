<?php
/**
 * Kembalikan pemilik dealer-brand ke pemilik pada akhir sebuah periode lalu (dari panel "Riwayat pemilik dealer").
 * Pemilik ditentukan seperti txOwnerInfo_: penugasan dealer-brand (Dealer_Brand_Assignment) -> riwayat generik
 * (Dealer_Assignment_History) -> master. Mengembalikan = MENGHAPUS penugasan sesudah tanggal itu lalu membuka lagi
 * penugasan yang berlaku saat itu. Bila pemilik periode itu hanya terbaca dari riwayat generik/master, riwayat generik
 * dealer itu ikut dibereskan dengan cara yang sama (dan NIK master hanya bila master memang diisi oleh perubahan yang dihapus).
 * Fungsi orRestoreDealer_ murni (tanpa DB) supaya bisa dites.
 */

function orIso_($s): string { $s = trim((string)$s); if ($s === '') return ''; try { return PortalCore::iso(substr($s, 0, 10)) ?: ''; } catch (Throwable $e) { return ''; } }
function orHistIdx_(array $hist): array {
    $idx = [];
    foreach ($hist as $r) {
        $d = trim((string)($r['KODE CUSTOMER'] ?? '')); $n = trim((string)($r['NIK SALES'] ?? '')); if ($d === '' || $n === '') continue;
        $idx[$d][] = ['nik' => $n, 'from' => orIso_($r['BERLAKU_MULAI'] ?? ''), 'to' => orIso_($r['BERLAKU_SAMPAI'] ?? '')];
    }
    foreach ($idx as &$l) usort($l, fn($a, $b) => strcmp($a['from'], $b['from'])); unset($l);
    return $idx;
}
/** Pemilik (NIK) dealer-brand pada tanggal tertentu dari baris-baris yang diberikan. */
function orOwner_(array $dba, array $hist, string $master, string $dealer, string $brand, string $date): string {
    $a = dbaAt_(dbaIndex_($dba), $dealer, $brand, $date); if ($a && trim((string)$a['nik']) !== '') return (string)$a['nik'];
    $g = portfolioOwnerAt_(orHistIdx_($hist), $dealer, $date, ''); return $g !== '' ? $g : $master;
}
function orDesc_(array $r): array { return ['nik' => (string)($r['nik'] ?? $r['NIK SALES'] ?? ''), 'from' => (string)($r['from'] ?? orIso_($r['BERLAKU_MULAI'] ?? '')), 'by' => (string)($r['by'] ?? $r['UPDATED_BY'] ?? ''), 'at' => (string)($r['at'] ?? $r['UPDATED_AT'] ?? ''), 'note' => (string)($r['note'] ?? $r['NOTE'] ?? $r['SUMBER'] ?? '')]; }

/**
 * @param array $dba baris seperti dbaRows_(); $hist baris mentah Dealer_Assignment_History (assoc header).
 * @param array $stamp ['by'=>nik,'at'=>iso,'tag'=>teks] — dicap pada baris yang dibuka lagi (supaya terlacak).
 * @return array ['dba','hist','master'(NIK baru atau null),'pairs'=>[brand=>['then','now','ok','why','lost'=>[...]]],'histFixed'=>bool]
 */
function orRestoreDealer_(array $dba, array $hist, string $master, string $dealer, array $brands, string $asof, string $today, array $stamp): array {
    $pairs = []; $targets = [];
    foreach ($brands as $b) {
        $b = js_upper(trim((string)$b)); $then = orOwner_($dba, $hist, $master, $dealer, $b, $asof); $now = orOwner_($dba, $hist, $master, $dealer, $b, $today);
        $pairs[$b] = ['then' => $then, 'now' => $now, 'ok' => false, 'why' => '', 'lost' => []];
        if ($then === '' ) $pairs[$b]['why'] = 'Pemilik periode itu tidak ditemukan.';
        elseif ($then === $now) $pairs[$b]['why'] = 'Pemilik sudah sama.';
        else $targets[] = $b;
    }
    $fixDba = function (array $set) use ($dba, $dealer, $asof, $stamp) {
        $out = []; $lost = [];
        foreach ($dba as $r) { if ($r['dealer'] === $dealer && isset($set[$r['brand']]) && $r['status'] === 'ACTIVE' && $r['from'] > $asof) { $lost[$r['brand']][] = orDesc_($r); continue; } $out[] = $r; }
        foreach ($set as $b => $_) {
            $ci = null; foreach ($out as $i => $r) if ($r['dealer'] === $dealer && $r['brand'] === $b && $r['status'] === 'ACTIVE' && $r['from'] <= $asof && ($r['to'] === '' || $r['to'] >= $asof)) $ci = $i;
            if ($ci !== null && $out[$ci]['to'] !== '') { $out[$ci]['to'] = ''; $out[$ci]['by'] = $stamp['by']; $out[$ci]['at'] = $stamp['at']; $out[$ci]['note'] = trim($out[$ci]['note'] . ' · ' . $stamp['tag']); }
        }
        return [$out, $lost];
    };
    $set = array_fill_keys($targets, true); [$newDba, $lost] = $fixDba($set); $newHist = $hist; $newMaster = null; $histFixed = false; $bad = [];
    foreach ($targets as $b) if (orOwner_($newDba, $newHist, $master, $dealer, $b, $today) !== $pairs[$b]['then']) $bad[] = $b;
    if ($bad) {
        $h2 = []; $removedNiks = []; $histLost = [];
        foreach ($hist as $r) { $f = orIso_($r['BERLAKU_MULAI'] ?? ''); if (trim((string)($r['KODE CUSTOMER'] ?? '')) === $dealer && $f !== '' && $f > $asof) { $removedNiks[trim((string)($r['NIK SALES'] ?? ''))] = true; $histLost[] = orDesc_($r); continue; } $h2[] = $r; }
        $ci = null; foreach ($h2 as $i => $r) { if (trim((string)($r['KODE CUSTOMER'] ?? '')) !== $dealer) continue; $f = orIso_($r['BERLAKU_MULAI'] ?? ''); $t = orIso_($r['BERLAKU_SAMPAI'] ?? ''); if (($f === '' || $f <= $asof) && ($t === '' || $t >= $asof)) $ci = $i; }
        $m2 = null;
        if ($ci !== null) {
            if (orIso_($h2[$ci]['BERLAKU_SAMPAI'] ?? '') !== '') { $h2[$ci]['BERLAKU_SAMPAI'] = ''; $h2[$ci]['UPDATED_BY'] = $stamp['by']; $h2[$ci]['UPDATED_AT'] = $stamp['at']; $h2[$ci]['NOTE'] = trim(($h2[$ci]['NOTE'] ?? '') . ' · ' . $stamp['tag']); }
            if (isset($removedNiks[$master])) $m2 = trim((string)($h2[$ci]['NIK SALES'] ?? ''));
        }
        $masterEff = $m2 !== null && $m2 !== '' ? $m2 : $master; $still = [];
        foreach ($bad as $b) if (orOwner_($newDba, $h2, $masterEff, $dealer, $b, $today) !== $pairs[$b]['then']) $still[] = $b;
        foreach ($bad as $b) { if (in_array($b, $still, true)) continue; $pairs[$b]['viaHist'] = true; foreach ($histLost as $x) $pairs[$b]['lost'][] = $x; }
        $histFixed = count($still) < count($bad);
        if ($histFixed) { $newHist = $h2; $newMaster = $m2; }
        foreach ($still as $b) { $pairs[$b]['why'] = 'Tidak bisa dikembalikan otomatis (pemilik periode itu tidak bisa dipulihkan dari penugasan yang ada).'; unset($set[$b]); }
        if ($still) { [$newDba, $lost] = $fixDba($set); }
    }
    foreach ($targets as $b) if (isset($set[$b]) && $pairs[$b]['why'] === '') { $pairs[$b]['ok'] = true; foreach ($lost[$b] ?? [] as $x) $pairs[$b]['lost'][] = $x; }
    return ['dba' => $newDba, 'hist' => $newHist, 'master' => $histFixed ? $newMaster : null, 'pairs' => $pairs, 'histFixed' => $histFixed];
}

function orCheckPeriod_($period): string {
    $p = PortalCore::month($period); if (strcmp($p, jkt_date('Y-m')) >= 0) fail_('Hanya periode yang sudah lewat yang bisa dijadikan acuan.'); return $p;
}
function orGroupItems_($items, array $primary): array {
    $items = is_array($items) ? array_values($items) : []; if (!$items) fail_('Pilih minimal satu dealer-brand.'); if (count($items) > 400) fail_('Maksimal 400 dealer-brand per proses.');
    $by = []; foreach ($items as $it) { $d = text_($it['dealer'] ?? ''); $b = js_upper(text_($it['brand'] ?? '')); if ($d === '' || $b === '') continue; if (!in_array($b, $primary, true)) continue; $by[$d][$b] = true; }
    if (!$by) fail_('Tidak ada dealer-brand yang valid untuk dikembalikan.'); return $by;
}
function orPlanAll_(array $db, array $u, string $period, array $by, bool $apply = false): array {
    $asof = ohAsof_($period); $today = jkt_date('Y-m-d'); $dba = dbaRows_(); $hist = optionalTable_('Dealer_Assignment_History'); $rows = []; $masterSet = [];
    $stamp = ['by' => $u['nik'], 'at' => iso_now(), 'tag' => 'KEMBALI KE PEMILIK ' . $period];
    foreach ($by as $d => $bs) {
        $induk = function_exists('custInduk_') ? custInduk_($db['meta'], $d) : $d; $master = dbaMasterNik_($db, $induk);
        $res = orRestoreDealer_($dba, $hist, $master, $induk, array_keys($bs), $asof, $today, $stamp);
        foreach ($res['pairs'] as $b => $p) {
            $r = ['dealer' => $induk, 'nama' => text_($db['meta']['customers'][$induk]['nama'] ?? ''), 'brand' => $b, 'thenNik' => $p['then'], 'nowNik' => $p['now'], 'status' => $p['ok'] ? 'OK' : 'LEWAT', 'why' => $p['why'], 'lost' => $p['lost']];
            if ($p['ok'] && $u['role'] !== 'SUPER ADMIN' && (!dbaCanManageNik_($u, $db, $p['then']) || !dbaCanManageNik_($u, $db, $p['now']))) { $r['status'] = 'LEWAT'; $r['why'] = 'Pemilik di luar kewenangan Admin.'; }
            $rows[] = $r;
        }
        if ($apply) {
            $okB = array_keys(array_filter($rows, fn($x) => $x['dealer'] === $induk && $x['status'] === 'OK')); if (!$okB) continue;
            $okBrands = array_map(fn($x) => $x['brand'], array_filter($rows, fn($x) => $x['dealer'] === $induk && $x['status'] === 'OK'));
            $res = orRestoreDealer_($dba, $hist, $master, $induk, $okBrands, $asof, $today, $stamp); $dba = $res['dba']; $hist = $res['hist']; if ($res['master'] !== null) $masterSet[$induk] = $res['master'];
        }
    }
    return ['rows' => $rows, 'dba' => $dba, 'hist' => $hist, 'masterSet' => $masterSet, 'asof' => $asof, 'stamp' => $stamp];
}

function apiOwnerRestorePreview($token, $period, $items = null) {
    $db = snapshot_(); $u = ohGuard_($token, $db); $period = orCheckPeriod_($period); $by = orGroupItems_($items, dbaPrimaryBrands_());
    $plan = orPlanAll_($db, $u, $period, $by); $nm = fn($n) => $n === '' ? '-' : undoPersonName_($db, $n); $out = []; $ok = 0;
    foreach ($plan['rows'] as $r) {
        if ($r['status'] === 'OK') $ok++;
        $out[] = ['dealer' => $r['dealer'], 'nama' => $r['nama'], 'brand' => $r['brand'], 'now' => $nm($r['nowNik']), 'then' => $nm($r['thenNik']), 'status' => $r['status'], 'why' => $r['why'],
            'lost' => array_map(fn($x) => ($x['nik'] !== '' ? $nm($x['nik']) : '-') . ($x['from'] !== '' ? ' mulai ' . $x['from'] : '') . ($x['by'] !== '' ? ', diinput ' . undoPersonName_($db, $x['by']) : '') . ($x['at'] !== '' ? ' (' . substr($x['at'], 0, 10) . ')' : '') . ($x['note'] !== '' ? ', ' . preg_replace('/\s*·.*$/u', '', $x['note']) : ''), $r['lost'])];
    }
    return ['period' => $period, 'asof' => $plan['asof'], 'rows' => $out, 'ok' => $ok, 'skip' => count($out) - $ok];
}

function apiOwnerRestoreApply($token, $period, $items = null, $reason = null) {
    $reason = text_($reason); if (mb_strlen($reason) < 5) fail_('Isi alasan minimal 5 karakter.');
    return with_lock_(function () use ($token, $period, $items, $reason) {
        $db = snapshot_(); $u = ohGuard_($token, $db); $period = orCheckPeriod_($period); $by = orGroupItems_($items, dbaPrimaryBrands_());
        $plan = orPlanAll_($db, $u, $period, $by, true); $n = count(array_filter($plan['rows'], fn($r) => $r['status'] === 'OK')); if (!$n) fail_('Tidak ada dealer-brand yang bisa dikembalikan.');
        $before = ['Master_Customer' => readGrid_('Master_Customer'), 'Dealer_Assignment_History' => readGrid_('Dealer_Assignment_History'), DBA_SHEET => readGrid_(DBA_SHEET)];
        checkpoint_($u['nik'], 'Kembalikan pemilik ke periode ' . $period . ' · ' . $n . ' dealer-brand · ' . $reason);
        $rollback = function () use ($before) { foreach ($before as $s => $g) if ($g) restoreGrid_($s, $g); };
        try {
            dbaWrite_($plan['dba']);
            putTable_('Dealer_Assignment_History', ASSIGNMENT_HEADERS, array_map(fn($r) => array_map(fn($h) => $r[$h] ?? '', ASSIGNMENT_HEADERS), $plan['hist']));
            if ($plan['masterSet']) {
                $g = readGrid_('Master_Customer'); $heads = array_map('text_', $g[0]); $rows = table_('Master_Customer');
                foreach ($rows as &$r) { $k = text_($r['KODE CUSTOMER'] ?? ''); if (isset($plan['masterSet'][$k])) $r['NIK SALES'] = $plan['masterSet'][$k]; } unset($r);
                putTable_('Master_Customer', $heads, array_map(fn($r) => array_map(fn($h) => $r[$h] ?? '', $heads), $rows));
            }
            $meta = meta_(); validateConfigChange_($db, $meta);
            publish_($meta, $db['raw'], $db['coverage'], $u['nik'], 'OWNER_RESTORE ' . $period . ' ' . $reason, null, null);
            if (function_exists('undoRegister_')) undoRegister_('TRANSFER', 'Kembalikan Pemilik ke ' . $period . ' · ' . count(array_unique(array_map(fn($r) => $r['dealer'], array_filter($plan['rows'], fn($r) => $r['status'] === 'OK')))) . ' dealer · ' . $n . ' dealer-brand', $u, $before, ['published' => true, 'date' => $plan['asof'], 'reason' => $reason]);
            audit_($u['nik'], 'OWNER_RESTORE', $period . ' · ' . $n . ' dealer-brand · ' . implode(',', array_slice(array_map(fn($r) => $r['dealer'] . '/' . $r['brand'], array_filter($plan['rows'], fn($r) => $r['status'] === 'OK')), 0, 40)) . ' · ' . $reason);
            return ['ok' => true, 'restored' => $n, 'skipped' => count($plan['rows']) - $n];
        } catch (Throwable $e) { $rollback(); throw $e; }
    });
}
