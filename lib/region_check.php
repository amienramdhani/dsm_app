<?php
/**
 * Cek Region Dealer (keputusan Bro Ary 2026-12-08, mockup doc/mockup/2026-12-08/dsm-cek-region-dealer-v3.html).
 * Hanya MEMBACA. Menandai dealer (per KODE CUSTOMER induk) yang tiga region-nya tidak sejalan:
 *   1) MASTER_BEDA          REGION di master dealer != region default (hasil RegionCore::route: koreksi > routing > wilayah sales)
 *   2) DEFAULT_LUAR_SALES   region default tidak ada di wilayah utama + wilayah tambahan sales pemilik
 *   3) DUGAAN_KOTA          SUB REGION master dealer beda dari SUB REGION mayoritas dealer lain di kota yang sama (hanya dugaan)
 * Dealer tutup dilewati. Admin dan Super Admin sama-sama boleh melihat; flag canFix hanya untuk Super Admin
 * (perbaikan sendiri memakai fitur yang sudah ada: wilayah tambahan / form dealer).
 */

function rcN_($s): string { return js_upper(trim((string) text_($s))); }

function apiRegionCheckList($token) {
    $db = snapshot_(); $u = adminGuard_($token, $db); $meta = $db['meta'];
    $g = mcGrid_(); $closed = dealerClosed_(); $today = jkt_date('Y-m-d');
    /* satu baris per induk (KODE CUSTOMER); toko lain dalam induk yang sama ikut jadi daftar uniq */
    $induk = [];
    foreach ($g['rows'] as $r) {
        $k = text_($r['KODE CUSTOMER'] ?? null); if ($k === '') continue;
        if (!isset($induk[$k])) $induk[$k] = ['row' => $r, 'uniq' => mcUniq_($r)];
    }
    /* mayoritas SUB REGION per kota (hanya dari dealer aktif; kota minimal 4 dealer dan 80% sepakat) */
    $kotaSub = []; $subBig = [];
    foreach ($induk as $k => $x) {
        $k = (string) $k; if (isset($closed[$k])) continue;
        $kt = rcN_($x['row']['KOTA'] ?? null); $sb = rcN_($x['row']['SUB REGION'] ?? null); $bg = rcN_($x['row']['REGION'] ?? null);
        if ($sb !== '' && $bg !== '') $subBig[$sb][$bg] = ($subBig[$sb][$bg] ?? 0) + 1;
        if ($kt !== '' && $sb !== '') $kotaSub[$kt][$sb] = ($kotaSub[$kt][$sb] ?? 0) + 1;
    }
    $kotaTop = [];
    foreach ($kotaSub as $kt => $subs) {
        arsort($subs); $tot = array_sum($subs); $top = array_key_first($subs);
        if ($tot >= 4 && $subs[$top] / $tot >= 0.8) $kotaTop[$kt] = $top;
    }
    $subTopBig = [];
    foreach ($subBig as $sb => $bs) { arsort($bs); $subTopBig[$sb] = array_key_first($bs); }
    $xr = []; foreach (xrRows_() as $r) if ($r['date_from'] <= $today && ($r['date_to'] === '' || $today < $r['date_to'])) $xr[$r['nik']][$r['region']] = true;
    $rows = []; $cnt = ['all' => 0, 'master' => 0, 'luar' => 0, 'kota' => 0, 'diperiksa' => 0];
    foreach ($induk as $k => $x) {
        $k = (string) $k; /* kunci array numerik berubah jadi int: kembalikan ke teks (kode harus string, nol di depan) */
        if (isset($closed[$k])) continue;
        $cnt['diperiksa']++;
        $r = $x['row']; $nik = text_($r['NIK SALES'] ?? null);
        $m = text_($r['REGION'] ?? null); $sub = text_($r['SUB REGION'] ?? null); $kota = text_($r['KOTA'] ?? null);
        $def = text_(RegionCore::route($db, ['customer' => $k, 'date' => $today, 'nik' => $nik], 'ST'));
        $p = PortalCore::person($meta['people'], $nik);
        $sw = $p ? text_($p['wilayah'] ?? null) : '';
        $sr = []; if ($sw !== '') $sr[] = $sw; foreach (array_keys($xr[$nik] ?? []) as $e) if (rcN_($e) !== rcN_($sw)) $sr[] = $e;
        $tags = [];
        if ($m !== '' && $def !== '' && rcN_($m) !== rcN_($def)) $tags[] = 'MASTER_BEDA';
        if ($def !== '' && $p && $sr) { $in = false; foreach ($sr as $e) if (rcN_($e) === rcN_($def)) $in = true; if (!$in) $tags[] = 'DEFAULT_LUAR_SALES'; }
        $guess = ''; $kt = rcN_($kota);
        if ($kt !== '' && $sub !== '' && isset($kotaTop[$kt]) && $kotaTop[$kt] !== rcN_($sub)) { $tags[] = 'DUGAAN_KOTA'; $guess = $kotaTop[$kt]; }
        if (!$tags) continue;
        /* region yang dianggap benar: kalau kota punya mayoritas, ikut kota; selain itu region master */
        $truth = ($guess !== '' && isset($subTopBig[$guess])) ? $subTopBig[$guess] : rcN_($m);
        if (in_array('MASTER_BEDA', $tags, true)) {
            if ($truth !== '' && $truth !== rcN_($def)) { $saran = 'Koreksi default ke ' . $truth; $kind = 'koreksi'; $to = $truth; }
            elseif ($truth !== '' && $truth === rcN_($def)) { $saran = 'Ubah REGION master ke ' . $def; $kind = 'master'; $to = $def; }
            else { $saran = 'Cek dulu'; $kind = 'cek'; $to = ''; }
        } elseif (in_array('DEFAULT_LUAR_SALES', $tags, true)) { $saran = 'Ganti sales / tambah wilayah tambahan'; $kind = 'sales'; $to = $def; }
        else { $saran = 'Cek dulu' . ($guess !== '' ? ' (biasanya ' . $guess . ')' : ''); $kind = 'cek'; $to = ''; }
        $cnt['all']++; if (in_array('MASTER_BEDA', $tags, true)) $cnt['master']++; if (in_array('DEFAULT_LUAR_SALES', $tags, true)) $cnt['luar']++; if (in_array('DUGAAN_KOTA', $tags, true)) $cnt['kota']++;
        $rows[] = ['kode' => $k, 'uniq' => $x['uniq'], 'nama' => text_($r['NAMA INDUK CUSTOMER'] ?? null) ?: text_($r['NAMA CUSTOMER'] ?? null), 'kota' => $kota,
            'masterRegion' => $m, 'masterSub' => $sub, 'default' => $def, 'nik' => $nik, 'sales' => $p ? text_($p['nama'] ?? null) : '', 'salesRegions' => $sr,
            'tags' => $tags, 'red' => (bool) array_intersect($tags, ['MASTER_BEDA', 'DEFAULT_LUAR_SALES']), 'saran' => $saran, 'kind' => $kind, 'to' => $to];
    }
    usort($rows, fn($a, $b) => (($b['red'] <=> $a['red']) ?: strnatcmp($a['kode'], $b['kode'])));
    $bigs = []; foreach ($rows as $r) { foreach ([$r['masterRegion'], $r['default']] as $b) if ($b !== '') $bigs[$b] = 1; }
    return ['rows' => $rows, 'count' => $cnt, 'today' => $today, 'canFix' => $u['role'] === 'SUPER ADMIN', 'regions' => array_values(RegionCore::regions($meta)), 'bigs' => array_keys($bigs)];
}
