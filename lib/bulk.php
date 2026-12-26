<?php
/**
 * Upload massal: Master Customer (Sync/Upload dealer), Tambah dealer, bulk edit customer, transfer dealer,
 * bulk master (produk, target, KPI, region map, dst), atribut dealer (promotor/grade), Big Region per dealer.
 * Terjemahan 1:1 dari Sync.gs (syncMaster_), DealerUpload.gs, DealerImport.gs, DealerTemplate.gs, BulkAdmin.gs,
 * Promotor.gs, DealerRegion.gs, TargetInput.gs.
 */
require_once __DIR__ . '/dealer.php';

// ------------------------------------------------------------------
// TargetInput.gs
// ------------------------------------------------------------------
function targetInputHeads_(array $db): array {
    $g = readGrid_(TARGET_INPUT);
    if ($g && count($g[0])) return array_values(js_filter(array_map('text_', $g[0]), fn($x) => truthy($x)));
    $brands = anaDeviceBrands_($db['meta']); $heads = TARGET_INPUT_FIXED;
    foreach ($brands as $b) $heads[] = 'ST ' . $b;
    foreach ($brands as $b) $heads[] = 'DA ' . $b;
    putTable_(TARGET_INPUT, $heads, []);
    return $heads;
}
function targetInputTemplate_(array $db): array {
    $heads = targetInputHeads_($db); $period = jkt_date('Y-m');
    $people = js_filter($db['meta']['people'], fn($p) => truthy($p['sales'] ?? null));
    $people = js_sort($people, fn($a, $b) => strcmp((string) js_str($a['nama']), (string) js_str($b['nama'])));
    $existing = [];
    foreach (table_(TARGET_INPUT) as $r) if (text_($r['PERIODE TARGET'] ?? null) === $period) $existing[text_($r['NIK SALES'] ?? null)] = $r;
    $rows = array_map(function ($p) use ($heads, $period, $existing) {
        $old = $existing[(string) $p['nik']] ?? [];
        $r = [];
        foreach ($heads as $i => $h) {
            if ($i === 0) $r[] = $period;
            elseif ($i === 1) $r[] = $p['nik'];
            elseif ($i === 2) $r[] = $p['nama'];
            else $r[] = text_($old[$h] ?? null);
        }
        return $r;
    }, $people);
    return workingXlsx_('Target_Bulanan-' . str_replace('-', '', $period) . '.xlsx', TARGET_INPUT, $heads, $rows, [
        '1 baris = 1 sales untuk 1 periode. File ini sudah berisi target bulan berjalan; edit nilainya lalu upload kembali.',
        'PERIODE TARGET format YYYY-MM. KOSONG = target belum diisi; 0 = memang tidak diwajibkan.',
        'Key upsert: PERIODE TARGET + NIK SALES. NAMA SALES hanya referensi dan diabaikan saat upload.',
        'Kolom target: ST <BRAND>, DA <BRAND>, NOO <BRAND>, IDDLE <BRAND>, OMZET <BRAND>, SO <BRAND> (opsional, untuk KPI Khusus).'], ['PERIODE TARGET','NIK SALES'], ['NAMA SALES']);
}

// ------------------------------------------------------------------
// DealerRegion.gs (bagian yang dipakai transfer dealer)
// ------------------------------------------------------------------
const DEALER_REGION_HEADS = ['KODE CUSTOMER', 'WILAYAH', 'BERLAKU_MULAI', 'CATATAN', 'UPDATED_BY', 'UPDATED_AT'];
function dealerRegionGrid_(): array {
    $g = readGrid_('Dealer_Region');
    if (!$g || !count($g)) return ['heads' => DEALER_REGION_HEADS, 'rows' => []];
    $h = array_map('text_', $g[0]);
    foreach (DEALER_REGION_HEADS as $x) if (!in_array($x, $h, true)) $h[] = $x;
    $rows = [];
    foreach (array_slice($g, 1) as $r) {
        if (!row_has_value_($r)) continue;
        $o = []; foreach ($h as $i => $k) $o[$k] = $r[$i] ?? '';
        $o['BERLAKU_MULAI'] = js_or(PortalCore::iso($o['BERLAKU_MULAI']), text_($o['BERLAKU_MULAI'])); $rows[] = $o;
    }
    return ['heads' => $h, 'rows' => $rows];
}
function dealerRegionWrite_(array $g): void { putTable_('Dealer_Region', $g['heads'], array_map(fn($r) => array_map(fn($h) => $r[$h] ?? '', $g['heads']), $g['rows'])); }
function dealerRegionAppend_(array $list, $actor): int {
    if (!$list) return 0;
    $g = dealerRegionGrid_(); $now = iso_now();
    foreach ($list as $x) {
        $g['rows'] = array_values(js_filter($g['rows'], fn($r) => !(text_($r['KODE CUSTOMER'] ?? null) === $x['dealer'] && ($r['BERLAKU_MULAI'] ?? null) === $x['date'])));
        $g['rows'][] = ['KODE CUSTOMER' => $x['dealer'], 'WILAYAH' => $x['big'], 'BERLAKU_MULAI' => $x['date'], 'CATATAN' => js_or($x['note'] ?? '', ''), 'UPDATED_BY' => $actor, 'UPDATED_AT' => $now];
    }
    dealerRegionWrite_($g); return count($list);
}
function dayAfter_(string $iso, int $d = 1): string { return (new DateTimeImmutable($iso . 'T00:00:00', jkt_tz_()))->modify(($d >= 0 ? '+' : '') . $d . ' day')->format('Y-m-d'); }
function dealerRegionMin_(array $db): string {
    $c = []; foreach (js_values($db['coverage'] ?? []) as $v) if (truthy($v['cutoff'] ?? null)) $c[] = $v['cutoff'];
    $c = js_sort_default($c); if (!$c) return '';
    return dayAfter_(end($c), 1);
}
function drSuper_($token): array { $db = snapshot_(); $u = guard_($token, true, false, $db); if ($u['role'] !== 'SUPER ADMIN') fail_('Khusus Super Admin.'); return ['db' => $db, 'u' => $u]; }
function apiDealerRegionGet($token, $q = null) {
    $c = drSuper_($token); $db = $c['db']; $g = dealerRegionGrid_(); $bigs = js_sort_default($db['meta']['regionList'] ?? []);
    $q = js_upper(text_($q)); $today = jkt_date('Y-m-d'); $rows = [];
    foreach ($g['rows'] as $i => $r) {
        $id = text_($r['KODE CUSTOMER'] ?? null); $cu = $db['meta']['customers'][$id] ?? null;
        $x = ['i' => $i, 'dealer' => $id, 'nama' => $cu ? js_or($cu['nama'] ?? '', '') : '', 'ada' => (bool) $cu, 'big' => text_($r['WILAYAH'] ?? null), 'from' => $r['BERLAKU_MULAI'], 'note' => text_($r['CATATAN'] ?? null), 'by' => text_($r['UPDATED_BY'] ?? null),
            'now' => $cu ? text_(RegionCore::route($db, ['customer' => $id, 'date' => $today, 'nik' => $cu['nik']], 'ST')) : ''];
        if ($q === '' || mb_strpos(js_upper($x['dealer'] . ' ' . $x['nama'] . ' ' . $x['big']), $q) !== false) $rows[] = $x;
    }
    usort($rows, fn($a, $b) => (lc($a['dealer'], $b['dealer']) ?: strcmp((string) $b['from'], (string) $a['from'])));
    return ['rows' => array_slice($rows, 0, 500), 'total' => count($rows), 'bigs' => $bigs, 'minDate' => dealerRegionMin_($db)];
}
function apiDealerRegionValidate($token, $big = null, $q = null) {
    $c = drSuper_($token); $db = $c['db']; $today = jkt_date('Y-m-d'); $big = js_upper(text_($big)); $q = js_upper(text_($q)); $rows = []; $bad = 0; $tot = 0;
    foreach (js_keys($db['meta']['customers'] ?? []) as $id) {
        $cu = $db['meta']['customers'][$id]; $now = text_(RegionCore::route($db, ['customer' => $id, 'date' => $today, 'nik' => $cu['nik'] ?? ''], 'ST'));
        if ($big !== '' && js_upper($now) !== $big) continue;
        $p = PortalCore::person($db['meta']['people'], $cu['nik'] ?? ''); $sb = $p ? text_($p['wilayah'] ?? null) : '';
        $nama = js_or($cu['nama'] ?? '', ''); $sales = $p ? js_or($p['nama'] ?? '', '') : '';
        if ($q !== '' && mb_strpos(js_upper($id . ' ' . $nama . ' ' . $sales), $q) === false) continue;
        $tot++; $flag = ($sb === '' ? 'Sales tanpa wilayah' : (js_upper($sb) !== js_upper($now) ? 'Beda dengan wilayah sales' : ''));
        if ($flag !== '') $bad++;
        $rows[] = ['dealer' => (string) $id, 'nama' => $nama, 'sales' => $sales, 'salesBig' => $sb, 'now' => $now, 'flag' => $flag];
    }
    usort($rows, fn($a, $b) => (($b['flag'] !== '') <=> ($a['flag'] !== '')) ?: lc($a['dealer'], $b['dealer']));
    return ['rows' => array_slice($rows, 0, 800), 'total' => $tot, 'bad' => $bad, 'bigs' => js_sort_default($db['meta']['regionList'] ?? []), 'minDate' => dealerRegionMin_($db)];
}
function apiDealerRegionLookup($token, $dealer) {
    $c = drSuper_($token); $db = $c['db']; $id = text_($dealer); $cu = $db['meta']['customers'][$id] ?? null;
    if (!$cu) fail_('Dealer ' . $id . ' tidak ditemukan di Master_Customer.');
    $today = jkt_date('Y-m-d'); $p = PortalCore::person($db['meta']['people'], $cu['nik']);
    return ['dealer' => $id, 'nama' => js_or($cu['nama'] ?? '', ''), 'nik' => $cu['nik'], 'sales' => $p ? $p['nama'] : '', 'salesBig' => $p ? text_($p['wilayah'] ?? null) : '', 'now' => text_(RegionCore::route($db, ['customer' => $id, 'date' => $today, 'nik' => $cu['nik']], 'ST'))];
}
function apiDealerRegionSave($token, $op, $reason) {
    $reason = text_($reason); if (mb_strlen($reason) < 5) fail_('Isi alasan minimal 5 karakter.');
    return with_lock_(function () use ($token, $op, $reason) {
        $c = drSuper_($token); $db = $c['db']; $g = dealerRegionGrid_(); $before = readGrid_('Dealer_Region'); $msg = '';
        if (is_array($op) && !empty($op['add'])) {
            $a = $op['add']; $id = text_($a['dealer'] ?? null); $big = text_($a['big'] ?? null); $date = PortalCore::iso($a['date'] ?? null);
            if (!isset($db['meta']['customers'][$id])) fail_('Dealer ' . $id . ' tidak ditemukan.');
            $bigs = array_map('js_upper', $db['meta']['regionList'] ?? []);
            if (!in_array(js_upper($big), $bigs, true)) fail_('Big Region ' . $big . ' tidak ada di Region Map.');
            if (!truthy($date)) fail_('Tanggal berlaku wajib (YYYY-MM-DD).');
            $min = dealerRegionMin_($db);
            if ($min !== '' && strcmp($date, $min) < 0) fail_('Tanggal berlaku minimal ' . $min . ' (data sebelum tanggal itu sudah dipublikasi dan tetap di Big Region lama).');
            $cur = text_(RegionCore::route($db, ['customer' => $id, 'date' => $date, 'nik' => $db['meta']['customers'][$id]['nik']], 'ST'));
            if (js_upper($cur) === js_upper($big)) fail_('Dealer ' . $id . ' per ' . $date . ' sudah di ' . $big . '.');
            $g['rows'] = array_values(js_filter($g['rows'], fn($r) => !(text_($r['KODE CUSTOMER'] ?? null) === $id && ($r['BERLAKU_MULAI'] ?? null) === $date)));
            $g['rows'][] = ['KODE CUSTOMER' => $id, 'WILAYAH' => $big, 'BERLAKU_MULAI' => $date, 'CATATAN' => text_($a['note'] ?? null) ?: $reason, 'UPDATED_BY' => $c['u']['nik'], 'UPDATED_AT' => iso_now()];
            $msg = $id . ' → ' . $big . ' mulai ' . $date . ' (sebelumnya ' . ($cur !== '' ? $cur : '-') . ')';
        } else fail_('Aksi tidak valid.');
        checkpoint_($c['u']['nik'], 'Dealer_Region ' . $msg . ' · ' . $reason);
        try {
            dealerRegionWrite_($g);
            $meta = meta_(); validateConfigChange_($db, $meta);
            publish_($meta, $db['raw'], $db['coverage'], $c['u']['nik'], 'DEALER_REGION ' . $msg . ' · ' . $reason);
        } catch (Throwable $e) { if ($before) restoreGrid_('Dealer_Region', $before); throw $e; }
        audit_($c['u']['nik'], 'DEALER_REGION', $msg . ' · ' . $reason);
        return ['ok' => true, 'msg' => $msg];
    });
}

// ------------------------------------------------------------------
// Sync.gs — syncMaster_ (UPSERT Master_Customer / Master_Product, tidak pernah menghapus)
// ------------------------------------------------------------------
/** @return array dry: ringkasan; non-dry: ['rows'=>[...], 'rejected'=>..., 'heads'=>...] */
function syncMaster_(array $rd, $fileName, $dry = false): array {
    $cust = $rd['kind'] === 'CUSTOMER'; $sheet = $cust ? 'Master_Customer' : 'Master_Product'; $keyCol = $cust ? 'KODE CUSTOMER' : 'KODE BARANG';
    if ($cust) { $oh = $rd['heads']; $rd = array_merge($rd, ['heads' => uniqHeads_($oh), 'objects' => uniqObjects_($oh, $rd['objects'])]); }
    $old = snapshot_(); $before = readGrid_($sheet); if (!$before) fail_('Sheet ' . $sheet . ' tidak ditemukan.');
    $heads = array_map('text_', $before[0]); $ki = array_search($keyCol, $heads, true); if ($ki === false) fail_($sheet . ' tidak punya kolom ' . $keyCol . '.');
    $ai = $cust ? array_search('ID_DEALER', $heads, true) : false; $ni = $cust ? array_search('NIK SALES', $heads, true) : false;
    $useAlias = $cust && $ai !== false && in_array('ID_DEALER', $rd['heads'], true);
    $rowKey = function ($r) use ($useAlias, $ai, $ki) { $a = $useAlias ? text_($r[$ai] ?? null) : ''; return $a !== '' ? $a : text_($r[$ki] ?? null); };
    $rows = []; foreach (array_slice($before, 1) as $r) if (row_has_value_($r)) $rows[] = $r;
    $pos = []; $kodeNik = [];
    foreach ($rows as $i => $r) { $pos[$rowKey($r)] = $i; if ($cust) $kodeNik[text_($r[$ki] ?? null)] = text_($r[$ni] ?? null); }
    $mangled = excelMangledMap_(array_map(fn($r) => text_($r[$ki] ?? null), $rows));
    $cols = array_values(js_filter($rd['heads'], fn($h) => in_array($h, $heads, true)));
    $ignored = array_values(js_filter($rd['heads'], fn($h) => truthy($h) && !in_array($h, $heads, true) && !in_array($h, ['ALASAN', 'SOLUSI'], true)));
    $people = []; foreach ($old['meta']['people'] as $p) $people[(string) $p['nik']] = $p;
    $brands = [];
    try { foreach (table_('Product_Rules') as $r) $brands[js_upper(text_($r['BRAND'] ?? null))] = 1; } catch (Throwable $e) {}
    $indukPairs = []; $namaFile = []; $seen = []; $rejected = []; $fileNik = [];
    $sigHeads = array_values(js_filter($rd['heads'], fn($h) => !in_array($h, ['ALASAN', 'SOLUSI'], true)));
    $sig = fn($o) => js_stringify(array_map(fn($h) => text_($o[$h] ?? null), $sigHeads));
    $add = 0; $upd = 0; $same = 0; $dupSame = 0; $list = [];
    $rej = function ($o, $alasan, $solusi) use (&$rejected, $cust) { if ($cust) { $f = ['KODE CUSTOMER' => 'KODE_DEALER_INDUK', 'ID_DEALER' => 'KODE_DEALER']; $alasan = strtr($alasan, $f); $solusi = strtr($solusi, $f); } $rejected[] = ['row' => $o, 'alasan' => $alasan, 'solusi' => $solusi]; };
    foreach ($rd['objects'] as $o) {
        $kode = text_($o[$keyCol] ?? null); $alias = $useAlias ? text_($o['ID_DEALER'] ?? null) : ''; $k = $alias !== '' ? $alias : $kode; $label = $useAlias ? 'ID_DEALER' : $keyCol;
        if ($kode === '') { $rej($o, $keyCol . ' kosong.', 'Isi ' . $keyCol . '.'); continue; }
        if (array_key_exists($k, $seen)) { if ($seen[$k] === $sig($o)) { $dupSame++; continue; } $rej($o, $label . ' ' . $k . ' dobel di file dengan isi berbeda.', 'Sisakan satu baris untuk ' . $label . ' ' . $k . '.'); continue; }
        $seen[$k] = $sig($o);
        if (truthy($mangled[$kode] ?? null) && !array_key_exists($k, $pos)) { $rej($o, $keyCol . ' ' . $kode . ' kemungkinan rusak oleh Excel (angka nol hilang).', 'Harusnya ' . $mangled[$kode] . '. Di Excel format kolom kode sebagai Teks, lalu isi ulang kodenya.'); continue; }
        $has = array_key_exists($k, $pos); $cur = $has ? $rows[$pos[$k]] : array_fill(0, count($heads), '');
        $prevKode = ($cust && $has && $useAlias) ? text_($cur[$ki] ?? null) : '';
        if ($prevKode !== '' && $prevKode !== $kode) {
            if (truthy($indukPairs[$prevKode] ?? null) && $indukPairs[$prevKode] !== $kode) { $rej($o, 'Induk ' . $prevKode . ' diganti ke 2 kode berbeda di file (' . $indukPairs[$prevKode] . ' & ' . $kode . ').', 'Semua toko satu induk harus pindah ke induk yang sama.'); continue; }
            if (truthy($kodeNik[$kode] ?? null) && $kodeNik[$kode] !== ($kodeNik[$prevKode] ?? null)) { $rej($o, 'Ganti induk ' . $prevKode . ' → ' . $kode . ': induk ' . $kode . ' dipegang NIK ' . $kodeNik[$kode] . ', bukan ' . ($kodeNik[$prevKode] ?? 'undefined') . '.', 'Samakan pemegangnya dulu lewat Transfer dealer.'); continue; }
            $indukPairs[$prevKode] = $kode;
        }
        if ($cust) {
            $nik = text_($o['NIK SALES'] ?? null); $oldNik = js_or($kodeNik[$kode] ?? null, js_or($prevKode !== '' ? ($kodeNik[$prevKode] ?? null) : null, '')); $oldNik = js_str($oldNik);
            if (array_key_exists($kode, $fileNik) && $nik !== '' && $fileNik[$kode] !== $nik) { $rej($o, 'KODE CUSTOMER ' . $kode . ' punya NIK SALES berbeda di file (' . $fileNik[$kode] . ' vs ' . $nik . ').', 'Satu dealer = satu pemegang. Samakan NIK SALES semua baris dealer ini.'); continue; }
            if ($oldNik !== '' && $nik !== '' && $nik !== $oldNik) { $rej($o, 'NIK SALES beda dari pemegang sekarang (' . $oldNik . ' → ' . $nik . ').', 'Pindah pemegang pakai menu Transfer Dealer. Di file ini kosongkan/samakan NIK SALES.'); continue; }
            if ($oldNik === '' && ($nik === '' || !isset($people[$nik]) || !truthy($people[$nik]['sales'] ?? null))) { $rej($o, 'NIK SALES ' . ($nik !== '' ? $nik : '(kosong)') . ' belum terdaftar sebagai sales aktif.', 'Daftarkan NIK lewat Admin › Pengguna & Akses › Akun pengguna › Tambah user massal (POSISI SALES), lalu upload ulang.'); continue; }
            if ($nik !== '') $fileNik[$kode] = $nik;
            if (!$has && $nik === '') $o['NIK SALES'] = $oldNik;
        } else {
            $b = js_upper(text_($o['BRAND'] ?? null));
            if ($b !== '' && !isset($brands[$b])) { $rej($o, 'BRAND "' . js_str($o['BRAND'] ?? null) . '" belum ada di Product_Rules.', 'Tambah brand di Admin › Brand & Produk › Brand & Klasifikasi, lalu upload ulang.'); continue; }
            if (!$has && $b === '') { $rej($o, 'Produk baru tanpa BRAND.', 'Isi kolom BRAND.'); continue; }
        }
        $changed = false; $chg = [];
        foreach ($cols as $h) {
            $v = $o[$h] ?? null; if ($v === '' || $v === null) continue;
            $j = array_search($h, $heads, true); $nv = ($cust && $h === 'No. HP') ? dealerPhone_($v) : text_($v);
            if (text_($cur[$j] ?? null) !== $nv) { if ($has && count($chg) < 6) $chg[] = (DEALER_HEAD_OUT[$h] ?? $h) . ' ' . (text_($cur[$j] ?? null) !== '' ? text_($cur[$j]) : '—') . ' → ' . $nv; $cur[$j] = $nv; $changed = true; }
        }
        if (count($list) < 300 && (!$has || $changed)) $list[] = ['id' => $alias !== '' ? $alias : $kode, 'induk' => $kode, 'nama' => text_($o['NAMA CUSTOMER'] ?? ($o['NAMA INDUK CUSTOMER'] ?? ($cur[array_search('NAMA CUSTOMER', $heads, true)] ?? ''))), 'hasil' => $has ? 'DIUBAH' : 'BARU', 'ket' => $has ? implode(' · ', $chg) : 'NIK SALES ' . text_($o['NIK SALES'] ?? '')];
        if ($cust && text_($o['NAMA INDUK CUSTOMER'] ?? null) !== '') $namaFile[$kode] = text_($o['NAMA INDUK CUSTOMER']);
        if (!$has) { $rows[] = $cur; $pos[$k] = count($rows) - 1; $add++; } else { $rows[$pos[$k]] = $cur; if ($changed) $upd++; else $same++; }
    }
    $indukMoved = 0; $namaFix = 0; $pairList = [];
    foreach (js_keys($indukPairs) as $l) $pairList[] = ['lama' => (string) $l, 'baru' => $indukPairs[$l]];
    if ($cust) {
        $nii = array_search('NAMA INDUK CUSTOMER', $heads, true);
        foreach ($rows as &$r) {
            $kk = text_($r[$ki] ?? null); $to = $indukPairs[$kk] ?? null;
            if (truthy($to)) { if ($ai !== false && text_($r[$ai] ?? null) === '') $r[$ai] = $kk; $r[$ki] = $to; $indukMoved++; }
        }
        unset($r);
        if ($nii !== false) {
            $nm = []; foreach ($rows as $r) { $kk = text_($r[$ki] ?? null); if (truthy($namaFile[$kk] ?? null)) $nm[$kk] = $namaFile[$kk]; }
            foreach ($rows as &$r) { $kk = text_($r[$ki] ?? null); if (truthy($nm[$kk] ?? null) && text_($r[$nii] ?? null) !== $nm[$kk]) { $r[$nii] = $nm[$kk]; $namaFix++; } }
            unset($r);
        }
        if ($indukMoved || $namaFix) $upd = $upd ?: 1;
    }
    $hint = '';
    if ($cust && $rejected) {
        $miss = [];
        foreach ($rejected as $x) if (preg_match('/NIK SALES (\S+) belum terdaftar/', $x['alasan'], $m)) $miss[$m[1]] = ($miss[$m[1]] ?? 0) + 1;
        $ks = js_keys($miss);
        if ($ks) $hint = ' | NIK belum terdaftar (' . count($ks) . '): ' . implode(', ', array_map(fn($k) => $k . ' (' . $miss[$k] . ')', array_slice($ks, 0, 30))) . (count($ks) > 30 ? ', dst.' : '');
    }
    $note = ($pairList ? 'GANTI INDUK ' . count($pairList) . ' (' . implode(', ', array_map(fn($p) => $p['lama'] . '→' . $p['baru'], array_slice($pairList, 0, 10))) . (count($pairList) > 10 ? ', dst.' : '') . '), ' : '')
        . ($namaFix ? 'nama induk diseragamkan ' . $namaFix . ' baris, ' : '') . 'baru ' . $add . ', diperbarui ' . $upd . ', sama ' . $same . ($dupSame ? ', kembar dilewati ' . $dupSame : '')
        . ($rejected ? ', DITOLAK ' . count($rejected) . ' (lihat file DITOLAK)' : '') . $hint . ($ignored ? ' | kolom diabaikan: ' . implode(', ', $ignored) : '');
    if ($dry) return ['list' => $list, 'add' => $add, 'upd' => $upd, 'same' => $same, 'dupSame' => $dupSame, 'rejected' => $rejected, 'note' => $note, 'total' => count($rd['objects']), 'ignored' => $ignored, 'induk' => $pairList, 'namaFix' => $namaFix];
    $out = ['rows' => [['kind' => $rd['kind'], 'period' => '-', 'region' => '-', 'rows' => count($rd['objects']), 'qty' => '', 'note' => $note]], 'rejected' => $rejected, 'heads' => $rd['heads']];
    if (!$add && !$upd) { $out['rows'][0]['note'] = $note . ' | tidak ada perubahan'; return $out; }
    if ($cust && $ai !== false) { $uk = fn($r) => text_($r[$ai] ?? null) ?: text_($r[$ki] ?? null); mcDobelGuard_(array_map($uk, array_slice($before, 1)), array_map($uk, $rows)); }
    checkpoint_('SYNC', 'Sync ' . $rd['kind'] . ' ' . $fileName);
    $others = [];
    if ($pairList) { foreach (array_merge(array_map(fn($c) => $c['sheet'], INDUK_KEYED), [INDUK_LOG]) as $s) $others[$s] = readGrid_($s); }
    try {
        putTable_($sheet, $heads, $rows);
        if ($pairList) { $mp = []; foreach ($pairList as $p) $mp[$p['lama']] = $p['baru']; indukRewriteOthers_($mp); indukLogAppend_($pairList, 'SYNC', 'Upload dealer ' . $fileName); }
        $meta = meta_(); validateConfigChange_($old, $meta);
        publish_($meta, $old['raw'], $old['coverage'], 'SYNC', 'Sync ' . $rd['kind'] . ' (' . $fileName . ') ' . $note, null, $old['parts'] ?? null);
    } catch (Throwable $e) {
        restoreGrid_($sheet, $before);
        foreach ($others as $x => $g) { if ($g) restoreGrid_($x, $g); elseif ($x === INDUK_LOG) deleteSheet_($x); }
        throw $e;
    }
    return $out;
}

// ------------------------------------------------------------------
// DealerUpload.gs
// ------------------------------------------------------------------
const DEALER_UPLOAD_MAX = 20000;
function dealerUploadRead_(array $form): array {
    $parsed = bulkReadRows_($form['file'] ?? null, 'Master_Customer'); $mh = array_map('text_', readGrid_('Master_Customer')[0] ?? []);
    $heads = dealerHeadsIn_($parsed['heads'], $mh); $parsed['rows'] = dealerObjectsIn_($parsed['heads'], $parsed['rows'], $mh);
    // 11 Des 2026: cukup salah satu kolom kode. KODE_DEALER_INDUK kosong diisi dari master lewat KODE_DEALER (kode toko).
    if (!in_array('KODE CUSTOMER', $heads, true) && !in_array('ID_DEALER', $heads, true)) fail_('Butuh kolom KODE_DEALER atau KODE_DEALER_INDUK. Pakai hasil DOWNLOAD data dealer.');
    [$heads, $parsed['rows']] = dealerFillKeys_($heads, $parsed['rows']);
    if (count($parsed['rows']) > DEALER_UPLOAD_MAX) fail_('Maksimal ' . number_format(DEALER_UPLOAD_MAX, 0, ',', '.') . ' baris per file. Pecah jadi beberapa file.');
    if (!$parsed['rows']) fail_('File kosong.');
    return ['kind' => 'CUSTOMER', 'heads' => $heads, 'objects' => $parsed['rows']];
}
function apiDealerUploadStage($form) {
    $form = is_array($form) ? $form : []; $db = snapshot_(); $u = guard_($form['token'] ?? null, true, false, $db);
    $rd = dealerUploadRead_($form); $name = text_(blob_name($form['file'] ?? null) ?: 'upload.xlsx');
    $r = syncMaster_($rd, $name, true); $id = uuid_();
    prop_set_('DEALER_UP_' . $id, writeJson_('dealer-up-' . $id, ['actor' => $u['nik'], 'base' => $db['id'], 'created' => now_ms(), 'name' => $name, 'rd' => $rd]));
    return ['id' => $id, 'name' => $name, 'total' => $r['total'], 'add' => $r['add'], 'upd' => $r['upd'], 'same' => $r['same'], 'dupSame' => $r['dupSame'], 'rejected' => count($r['rejected']), 'ignored' => $r['ignored'] ?? [], 'induk' => $r['induk'] ?? [], 'namaFix' => $r['namaFix'] ?? 0, 'list' => $r['list'] ?? [],
        'sample' => array_map(fn($x) => ['kode' => text_($x['row']['KODE CUSTOMER'] ?? null), 'id' => text_($x['row']['ID_DEALER'] ?? null), 'alasan' => $x['alasan'], 'solusi' => $x['solusi']], array_slice($r['rejected'], 0, 50))];
}
function dealerUploadLoad_($token, $id): array {
    $db = snapshot_(); $u = guard_($token, true, false, $db); $ptr = prop_get_('DEALER_UP_' . js_str($id));
    if (!$ptr) fail_('Pratinjau tidak tersedia / sudah dipakai. Periksa file lagi.');
    $s = readJson_($ptr); if ($s['actor'] !== $u['nik'] || now_ms() - $s['created'] > 3600000) fail_('Pratinjau kedaluwarsa. Periksa file lagi.');
    return ['s' => $s, 'u' => $u, 'db' => $db];
}
function apiDealerUploadRejected($token, $id) {
    $L = dealerUploadLoad_($token, $id); $r = syncMaster_($L['s']['rd'], $L['s']['name'], true);
    if (!$r['rejected']) fail_('Tidak ada baris ditolak.');
    return rejectBase64_($L['s']['name'], $L['s']['rd']['heads'], $r['rejected']);
}
function apiDealerUploadCommit($token, $id, $reason = null) {
    $reason = text_($reason); if (mb_strlen($reason) < 5) fail_('Isi alasan minimal 5 karakter.');
    return with_lock_(function () use ($token, $id, $reason) {
        $L = dealerUploadLoad_($token, $id); $out = syncMaster_($L['s']['rd'], $L['s']['name']);
        $cv = []; $rejK = []; foreach ($out['rejected'] ?? [] as $x) $rejK[js_or(text_($x['row']['ID_DEALER'] ?? null), text_($x['row']['KODE CUSTOMER'] ?? null))] = 1;
        foreach ($L['s']['rd']['objects'] as $o) { $k = text_($o['KODE CUSTOMER'] ?? null); if ($k === '' || isset($rejK[js_or(text_($o['ID_DEALER'] ?? null), $k)])) continue; foreach (CUST_CONTACT_MAP as $h => $_) { $v = text_($o[$h] ?? null); if ($v !== '') $cv[$k][$h] = $h === 'No. HP' ? dealerPhone_($v) : $v; } }
        try { custContactSync_($L['db'], $L['u'], $cv, $reason, 'UPLOAD_DATA_DEALER'); } catch (Throwable $e) {}
        audit_($L['u']['nik'], 'DEALER_UPLOAD', $L['s']['name'] . ' · ' . $out['rows'][0]['note'] . ' · ' . $reason);
        prop_delete_('DEALER_UP_' . $id);
        return ['note' => $out['rows'][0]['note'], 'rejected' => count($out['rejected'] ?? [])];
    });
}
function apiDealerDownloadAll($token) {
    $db = snapshot_(); $u = guard_($token, true, false, $db); $g = readGrid_('Master_Customer'); if (!$g) fail_('Master_Customer tidak ditemukan.');
    $heads = array_map('text_', $g[0]); $ni = array_search('NIK SALES', $heads, true);
    $rows = array_values(js_filter(array_slice($g, 1), fn($r) => row_has_value_($r)));
    if ($u['role'] !== 'SUPER ADMIN') { $ok = []; foreach ($db['meta']['people'] as $p) if (canManageUser_($u, $p)) $ok[(string) $p['nik']] = 1; $rows = array_values(js_filter($rows, fn($r) => isset($ok[text_($r[$ni] ?? null)]))); }
    $rows = array_map(fn($r) => array_map(fn($v) => (string) ($v ?? ''), $r), $rows);
    $rows = custExportContact_($heads, $rows);
    // 21 Des 2026: kolom SALES (teks lama) disamakan dengan nama dari NIK SALES supaya tidak basi setelah transfer
    $si = array_search('SALES', $heads, true); if ($si !== false && $ni !== false) foreach ($rows as &$rr) { $nm = personNameByNik_($db, text_($rr[$ni] ?? '')); if ($nm !== '') $rr[$si] = $nm; } unset($rr);
    [$outHeads,$outRows] = addRefAfter_(uniqOutHeads_($heads),$rows,'NIK SALES','NAMA SALES',fn($r,$h)=>personNameByNik_($db,text_($r[array_search('NIK SALES',$h,true)]??'')));
    return workingXlsx_('Data-Dealer-' . jkt_date('Ymd-Hi') . '.xlsx', 'Master_Customer', $outHeads, $outRows,
        ['1 baris = 1 toko. KODE_DEALER = kode toko unik, KODE_DEALER_INDUK = kode induk (dipakai hitung MOD per induk).', 'NIK SALES jangan diubah di sini — pindah pemegang pakai Transfer Dealer.', 'NAMA SALES hanya referensi dan diabaikan saat upload.', 'Format kolom kode & No. HP sebagai Teks supaya angka 0 di depan tidak hilang.'], ['KODE_DEALER','KODE_DEALER_INDUK','NIK SALES'], ['NAMA SALES']);
}

// ------------------------------------------------------------------
// DealerImport.gs / DealerTemplate.gs
// ------------------------------------------------------------------
/** Dealer BARU boleh ditambah Admin untuk wilayah mana pun (keputusan Bro Ary 5 Des 2026). Edit & transfer tetap dibatasi wewenang. */
function dealerNewNikOk_(array $u, array $p): bool { return canManageUser_($u, $p) || ($u['role'] === 'ADMIN' && in_array($p['role'], ['SALES', 'ASM', 'RGM'], true)); }
function validateDealers_($rows, array $db, array $u): array {
    if (!is_array($rows) || !$rows || count($rows) > 500) fail_('Isi 1–500 dealer per unggahan.');
    // KODE CUSTOMER = kode induk (boleh berulang). ID_DEALER = kode toko unik (wajib unik).
    $parents = [];
    $usedUniq = [];
    foreach ($db['meta']['customers'] as $parent => $c) {
        $parents[(string) $parent] = $c;
        $usedUniq[(string) $parent] = 1; // cegah kode uniq baru bertabrakan dengan kode induk existing.
        foreach ($c['aliases'] ?? [] as $a) if (truthy($a)) $usedUniq[(string) $a] = 1;
    }
    $out = [];
    foreach (array_values($rows) as $i => $r) {
        $clean = []; foreach (DEALER_HEADERS as $k) $clean[$k] = text_($r[$k] ?? null); $clean['No. HP'] = dealerPhone_($clean['No. HP']);
        if ($clean['KODE CUSTOMER'] === '' && $clean['ID_DEALER'] !== '') $clean['KODE CUSTOMER'] = $clean['ID_DEALER']; if ($clean['ID_DEALER'] === '') $clean['ID_DEALER'] = $clean['KODE CUSTOMER'];
        $parent = $clean['KODE CUSTOMER']; $uniq = $clean['ID_DEALER']; $nik = $clean['NIK SALES']; $p = PortalCore::person($db['meta']['people'], $nik);
        $err = function ($m) use ($i) { fail_('Baris ' . ($i + 2) . ': ' . $m); };
        if (!preg_match('/^[A-Za-z0-9._-]{1,60}$/', $uniq)) $err('KODE_DEALER "' . $uniq . '" tidak valid (huruf, angka, titik, strip; tanpa spasi).');
        if (!preg_match('/^[A-Za-z0-9._-]{1,60}$/', $parent)) $err('KODE_DEALER_INDUK "' . $parent . '" tidak valid (huruf, angka, titik, strip; tanpa spasi).');
        if ($clean['NAMA INDUK CUSTOMER'] === '' || mb_strlen($clean['NAMA INDUK CUSTOMER']) > 150) $err('NAMA INDUK CUSTOMER tidak valid.');
        if (isset($usedUniq[$uniq])) $err('KODE_DEALER ' . $uniq . ' sudah terdaftar atau dobel di file. Dealer lama diubah lewat Edit massal, bukan Tambah dealer.');
        if (!$p || !truthy($p['sales'] ?? null) || !dealerNewNikOk_($u, $p)) $err('NIK harus Sales atau atasan rangkap yang terdaftar.');
        if (isset($parents[$parent]) && text_($parents[$parent]['nik'] ?? null) !== '' && text_($parents[$parent]['nik'] ?? null) !== $nik) {
            $err('KODE_DEALER_INDUK ' . $parent . ' sudah ada dengan NIK SALES berbeda. Gunakan NIK pemegang induk yang sama atau Transfer Dealer setelah dealer dibuat.');
        }
        foreach ($clean as $v) if (mb_strlen($v) > 500) $err('teks maksimal 500 karakter.');
        $usedUniq[$uniq] = 1;
        if (!isset($parents[$parent])) $parents[$parent] = ['nik' => $nik];
        // 5 Des 2026: REGION & SUB REGION dealer BARU selalu ikut Sales pemegang (isi file diabaikan).
        $sub = text_(js_or($p['portfolio'] ?? null, $p['region'] ?? null));
        $out[] = array_merge($clean, ['NAMA CUSTOMER' => $clean['NAMA INDUK CUSTOMER'], 'REGION' => text_(js_or($p['wilayah'] ?? null, $sub)), 'SUB REGION' => $sub, 'SALES' => $p['nama']]);
    }
    return $out;
}
function apiDealerTemplate($token) {
    adminGuard_($token);
    return templateXlsx_('Template-Dealer-Baru.xlsx', 'Template_Dealer', DEALER_TEMPLATE_HEADERS, [], [
        'KODE_DEALER = kode toko/dealer unik, tidak boleh sama dengan dealer lain.',
        'KODE_DEALER_INDUK = kode induk; boleh sama untuk beberapa toko satu pemilik. Kalau dealer cuma 1 toko, isi sama dengan KODE_DEALER.',
        'No. HP diawali 08 atau 62. Format kolom kode & No. HP sebagai Teks di Excel supaya angka 0 di depan tidak hilang.',
        'REGION dan SUB REGION otomatis mengikuti Sales di NIK SALES. Kolom SUB REGION di file diabaikan.',
        'Simpan sebagai XLSX, lalu Admin > Tambah dealer > Periksa upload dealer.'
    ]);
}
function apiStageDealers($form) {
    $form = is_array($form) ? $form : []; $db = snapshot_(); $u = adminGuard_($form['token'] ?? null, $db);
    $rows = validateDealers_(dealerReadFile_($form['file'] ?? null), $db, $u); $id = uuid_();
    $s = ['actor' => $u['nik'], 'base' => $db['id'], 'config' => configHash_(meta_()), 'created' => now_ms(), 'rows' => $rows];
    prop_set_('DEALER_STAGE_' . $id, writeJson_('dealer-preview-' . $id, $s));
    return ['id' => $id, 'total' => count($rows), 'rows' => array_map(fn($r) => ['id' => $r['ID_DEALER'], 'nama' => $r['NAMA INDUK CUSTOMER'], 'nik' => $r['NIK SALES'], 'sales' => $r['SALES'], 'region' => $r['REGION']], $rows)];
}
function appendDealers_(array $rows, array $db, array $u): array {
    $before = readGrid_('Master_Customer'); if (!$before) fail_('Master_Customer tidak ditemukan.');
    $heads = $before[0];
    foreach (array_merge(DEALER_HEADERS, ['NAMA CUSTOMER', 'REGION', 'SALES']) as $h) if (!in_array($h, $heads, true)) $heads[] = $h;
    checkpoint_($u['nik'], 'Tambah ' . count($rows) . ' dealer');
    try {
        $data = [];
        foreach (array_slice($before, 1) as $r) { $line = []; foreach ($heads as $i => $h) $line[] = $r[$i] ?? ''; $data[] = $line; }
        foreach ($rows as $r) { $line = []; foreach ($heads as $h) $line[] = $r[$h] ?? ''; $data[] = $line; }
        putTable_('Master_Customer', $heads, $data);
        $meta = meta_(); validateConfigChange_($db, $meta);
        publish_($meta, $db['raw'], $db['coverage'], $u['nik'], 'Tambah ' . count($rows) . ' dealer');
        return ['total' => count($rows)];
    } catch (Throwable $e) { restoreGrid_('Master_Customer', $before); throw $e; }
}
function apiCommitDealers($token, $id) {
    return with_lock_(function () use ($token, $id) {
        $db = snapshot_(); $u = adminGuard_($token, $db); $ptr = prop_get_('DEALER_STAGE_' . js_str($id));
        if (!$ptr) fail_('Pratinjau tidak ditemukan.');
        $s = readJson_($ptr);
        if ($s['actor'] !== $u['nik'] || $s['base'] !== $db['id'] || $s['config'] !== configHash_(meta_()) || now_ms() - $s['created'] > 3600000) fail_('Data berubah/pratinjau kedaluwarsa; periksa file lagi.');
        $r = appendDealers_(validateDealers_($s['rows'], $db, $u), $db, $u);
        prop_delete_('DEALER_STAGE_' . $id);
        return $r;
    });
}
function apiAddDealer($token, $input) {
    return with_lock_(function () use ($token, $input) {
        $db = snapshot_(); $u = adminGuard_($token, $db);
        return appendDealers_(validateDealers_([$input], $db, $u), $db, $u);
    });
}

// ------------------------------------------------------------------
// BulkAdmin.gs
// ------------------------------------------------------------------
const CUSTOMER_BULK_KEY = 'KODE CUSTOMER';
const CUSTOMER_BULK_LOCKED = ['KODE CUSTOMER', 'NIK SALES'];
const TRANSFER_HEADERS = ['KODE CUSTOMER', 'NAMA CUSTOMER', 'BRAND', 'LOKASI DEALER', 'BIG REGION PIC', 'REGION PIC', 'NIK SALES SAAT INI', 'NAMA SALES SAAT INI', 'NEW_SALES_NIK', 'EFFECTIVE_DATE', 'NOTE'];
const ASSIGNMENT_HEADERS = ['KODE CUSTOMER', 'NIK SALES', 'BERLAKU_MULAI', 'BERLAKU_SAMPAI', 'SUMBER', 'NOTE', 'UPDATED_BY', 'UPDATED_AT'];
const MASTER_BULK = [
    'PRODUCT' => ['sheet' => 'Master_Product', 'keys' => ['KODE BARANG'], 'label' => 'Master Product'],
    'TARGET' => ['sheet' => 'Target_Input', 'keys' => ['PERIODE TARGET', 'NIK SALES'], 'label' => 'Target Bulanan per Sales'],
    'TARGET_KHUSUS' => ['sheet' => 'Target_Periode', 'keys' => ['PERIODE', 'NIK', 'BRAND', 'METRIK', 'INDIKATOR_ID'], 'label' => 'Target Khusus KPI'],
    'KPI' => ['sheet' => 'KPI_Config', 'keys' => ['PERIODE', 'WILAYAH_KPI', 'KELOMPOK_KPI', 'METRIK', 'BRAND', 'INDIKATOR_ID'], 'label' => 'KPI Config'],
    'PRODUCT_RULES' => ['sheet' => 'Product_Rules', 'keys' => ['BRAND'], 'label' => 'Product Rules'],
    'REGION_MAP' => ['sheet' => 'Region_Map', 'keys' => ['REGION'], 'label' => 'Region Map'],
    'DOS' => ['sheet' => 'DOS_Config', 'keys' => ['WILAYAH'], 'label' => 'DOS Config'],
    'PROMOTOR' => ['sheet' => 'Master_Promotor', 'keys' => ['ID DEALER'], 'label' => 'Master Promotor'],
    'GRADE' => ['sheet' => 'Master_Grade', 'keys' => ['ID DEALER'], 'label' => 'Master Grade'],
    'ORG' => ['sheet' => 'Master_Sales', 'keys' => ['NIK KARYAWAN', 'POSISI'], 'label' => 'Struktur Organisasi / Master Sales', 'heads' => ['NIK KARYAWAN', 'POSISI', 'REGION', 'NIK ATASAN'], 'existingOnly' => true],
];


function addRefAfter_(array $heads, array $rows, string $after, string $newHead, callable $valueFn): array {
    $idx = array_search($after, $heads, true); if ($idx === false) return [$heads, $rows];
    $outHeads = $heads; array_splice($outHeads, $idx + 1, 0, [$newHead]); $outRows = [];
    foreach ($rows as $r) { $r = array_values($r); $v = $valueFn($r, $heads); array_splice($r, $idx + 1, 0, [$v]); $outRows[] = $r; }
    return [$outHeads, $outRows];
}
function personNameByNik_(array $db, string $nik): string { $p = PortalCore::person($db['meta']['people'], $nik); return $p ? text_($p['nama'] ?? null) : ''; }

/** Kontak yang tampil di aplikasi (hasil edit kontak) dipakai juga di file export, supaya yang diedit sama dengan yang dilihat. */
function custExportContact_(array $heads, array $rows): array {
    $ov = function_exists('contactState_') ? (contactState_()['overrides'] ?? []) : []; if (!$ov) return $rows;
    $ki = array_search('KODE CUSTOMER', $heads, true); if ($ki === false) return $rows; $ix = [];
    foreach (CUST_CONTACT_MAP as $h => $k) { $j = array_search($h, $heads, true); if ($j !== false) $ix[$j] = $k; }
    foreach ($rows as &$r) { $o = $ov[text_($r[$ki] ?? null)] ?? null; if (!$o) continue; foreach ($ix as $j => $k) if (isset($o[$k]) && text_($o[$k]) !== '') $r[$j] = (string) $o[$k]; }
    unset($r); return $rows;
}
function apiCustomerBulkExport($token) {
    $db = snapshot_(); $u = adminGuard_($token, $db); $grid = readGrid_('Master_Customer'); if (!$grid) fail_('Master_Customer tidak ditemukan.');
    $heads = array_map('text_', $grid[0]); $idx = array_search('NIK SALES', $heads, true); $rows = [];
    foreach (array_slice($grid, 1) as $r) {
        if (!row_has_value_($r)) continue;
        if ($u['role'] !== 'SUPER ADMIN') { $p = PortalCore::person($db['meta']['people'], text_($r[$idx] ?? null)); if (!($p && canManageUser_($u, $p))) continue; }
        $rows[] = array_map(fn($h, $i) => (string) ($r[$i] ?? ''), $heads, array_keys($heads));
    }
    $rows = custExportContact_($heads, $rows);
    [$outHeads,$outRows] = addRefAfter_(dealerHeadsOut_($heads),$rows,'NIK SALES','NAMA SALES',fn($r,$h)=>personNameByNik_($db,text_($r[array_search('NIK SALES',$h,true)]??'')));
    return workingXlsx_('Bulk-Edit-Dealer-' . jkt_date('Ymd') . '.xlsx', 'Master_Customer', $outHeads, $outRows,
        ['KODE_DEALER (kode toko) & KODE_DEALER_INDUK adalah kunci, jangan diubah.', 'NIK SALES dan NAMA SALES tidak dapat diubah dari edit massal; gunakan Transfer Dealer.', 'Upload hanya baris yang ingin diperbarui juga boleh.'], ['KODE_DEALER','KODE_DEALER_INDUK','NIK SALES'], ['NAMA SALES']);
}
/** Kolom dealer yang boleh diubah Admin di luar wewenangnya. */
const CUSTOMER_BULK_OPEN = ['REGION', 'SUB REGION'];
const CUST_CONTACT_MAP = ['NAMA PIC' => 'pic', 'No. HP' => 'hp', 'ALAMAT' => 'alamat'];
function validateCustomerBulk_(array $rows, array $db, array $u): array {
    if (!$rows || count($rows) > 5000) fail_('Isi 1–5.000 customer per upload.');
    // 1 baris = 1 toko. Beberapa toko bisa berbagi KODE CUSTOMER, jadi cocokkan per ID_DEALER.
    $all = array_values(table_('Master_Customer')); $byCode = []; $byStore = []; $byAlias = []; $known = [];
    foreach ($all as $n => $r) {
        $k = text_($r[CUSTOMER_BULK_KEY] ?? null); $byCode[$k][] = $n;
        $a = text_($r['ID_DEALER'] ?? null); if ($a !== '') $byStore[$k . "\x01" . $a] = $n; if ($a !== '' && !isset($byAlias[$a])) $byAlias[$a] = $n;
        $s = js_upper(text_($r['SUB REGION'] ?? null)); if ($s !== '') $known[$s] = 1;
    }
    foreach (optionalTable_('Region_Map') as $r) { $s = js_upper(text_($r['REGION'] ?? null)); if ($s !== '') $known[$s] = 1; }
    $official = null;
    $heads = array_map('text_', readGrid_('Master_Customer')[0]); $allowed = array_values(js_filter($heads, fn($h) => !in_array($h, CUSTOMER_BULK_LOCKED, true) && $h !== 'ID_DEALER'));
    $out = []; $used = [];
    $rej = [];
    foreach (array_values($rows) as $i => $row) {
        $line = 'Baris ' . ($i + 2) . ': ';
        try {
        // 11 Des 2026: kunci boleh KODE_DEALER (kode toko) ATAU KODE_DEALER_INDUK. Kode toko → 1 toko; kode induk → semua toko induk itu.
        $id = text_($row[CUSTOMER_BULK_KEY] ?? null); $alias = text_($row['ID_DEALER'] ?? null);
        $targets = [];
        if ($alias !== '') {
            $hit = $byAlias[$alias] ?? null;
            if ($hit === null && isset($byCode[$alias])) $targets = $byCode[$alias]; // kode induk ditulis di kolom KODE_DEALER
            elseif ($hit === null) fail_($line . 'KODE_DEALER ' . $alias . ' tidak ditemukan. Dealer baru ditambah lewat Tambah dealer.');
            else {
                $realInduk = text_($all[$hit][CUSTOMER_BULK_KEY] ?? null);
                if ($id !== '' && $id !== $realInduk) fail_($line . 'KODE_DEALER ' . $alias . ' induknya ' . $realInduk . ', bukan ' . $id . '. Ganti kode induk lewat Cari & edit dealer; di file ini samakan/kosongkan KODE_DEALER_INDUK.');
                $targets = [$hit];
            }
        } elseif ($id !== '') {
            if (isset($byCode[$id])) $targets = $byCode[$id];
            elseif (isset($byAlias[$id])) $targets = [$byAlias[$id]]; // kode toko ditulis di kolom KODE_DEALER_INDUK
            else fail_($line . 'Kode ' . $id . ' tidak ditemukan sebagai KODE_DEALER maupun KODE_DEALER_INDUK.');
        } else continue; // baris tanpa kode dilewati
        foreach ($targets as $n) {
        $prevIdx = $used[$n] ?? null; $old = $all[$n]; // toko yang muncul lagi di file: perubahan digabung
        $owner = PortalCore::person($db['meta']['people'], text_($old['NIK SALES'] ?? null));
        $mine = $u['role'] === 'SUPER ADMIN' || ($owner && canManageUser_($u, $owner));
        if (text_($row['NIK SALES'] ?? null) !== '' && text_($row['NIK SALES'] ?? null) !== text_($old['NIK SALES'] ?? null)) fail_($line . 'NIK SALES tidak boleh diubah dari bulk customer. Gunakan Transfer Dealer.');
        $after = $prevIdx !== null ? $out[$prevIdx]['after'] : $old; $changes = $prevIdx !== null ? $out[$prevIdx]['changes'] : [];
        foreach ($allowed as $h) {
            if (!array_key_exists($h, $row) || text_($row[$h]) === '') continue; // kolom tidak ada / sel kosong = tidak diubah
            $next = $h === 'No. HP' ? dealerPhone_($row[$h]) : text_($row[$h]); $prev = text_($old[$h] ?? null);
            // kontak yang tampil di aplikasi bisa berasal dari edit kontak (override); bandingkan juga ke nilai itu
            if (isset(CUST_CONTACT_MAP[$h])) { $shown = text_($db['meta']['customers'][text_($old[CUSTOMER_BULK_KEY] ?? null)][CUST_CONTACT_MAP[$h]] ?? null); if ($shown !== '' && $shown !== $prev && $next !== $shown) $prev = $shown; }
            if ($next !== $prev && text_($after[$h] ?? null) !== $next) { $after[$h] = $next; $changes = array_values(array_filter($changes, fn($c) => $c['field'] !== $h)); $changes[] = ['field' => $h, 'before' => $prev, 'after' => $next]; }
        }
        if (!$mine) {
            foreach ($changes as $c) {
                if (!in_array($c['field'], CUSTOMER_BULK_OPEN, true)) fail_($line . 'dealer di luar kewenangan, hanya REGION dan SUB REGION yang boleh diubah (kolom ' . $c['field'] . ' ikut berubah).');
                $v = js_upper($c['after']);
                if ($c['field'] === 'REGION') {
                    $official = $official ?? genRegions_();
                    if (!in_array($v, $official, true)) fail_($line . 'REGION "' . $c['after'] . '" tidak ada di daftar region resmi (Generator > SETELAN).');
                } elseif ($v === '' || (!isset($known[$v]) && $v !== js_upper(text_($old['REGION'] ?? null)))) {
                    fail_($line . 'SUB REGION "' . $c['after'] . '" belum dikenal di Master Dealer / Region Map.');
                }
            }
        }
        $rec = ['id' => text_($old[CUSTOMER_BULK_KEY] ?? null), 'toko' => text_($old['ID_DEALER'] ?? null), 'row' => $n, 'nama' => js_or(text_($old['NAMA CUSTOMER'] ?? null), text_($old['NAMA INDUK CUSTOMER'] ?? null)), 'before' => $old, 'after' => $after, 'changes' => $changes, 'changed' => (bool) $changes];
        if ($prevIdx !== null) $out[$prevIdx] = $rec; else { $used[$n] = count($out); $out[] = $rec; }
        }
        } catch (AppError $e) { $rej[] = ['baris' => $i + 2, 'kode' => js_or(text_($row['ID_DEALER'] ?? null), text_($row[CUSTOMER_BULK_KEY] ?? null)), 'alasan' => preg_replace('/^Baris \d+: /', '', $e->getMessage())]; }
    }
    $GLOBALS['DSM_CUST_BULK_REJ'] = $rej;
    return $out;
}
/** 11 Des 2026: NAMA PIC / No. HP / ALAMAT dari upload dealer juga memperbarui kontak yang tampil di aplikasi (override kontak), supaya tidak kalah oleh edit kontak lama. */
function custContactSync_(array $db, array $u, array $byInduk, string $reason, string $method): int {
    if (!$byInduk || !function_exists('contactState_')) return 0;
    $state = contactState_(); $n = 0;
    foreach ($byInduk as $ind => $vals) {
        $c = $db['meta']['customers'][(string) $ind] ?? null; if (!$c) continue;
        $before = contactValues_($c); $after = $before;
        foreach (CUST_CONTACT_MAP as $h => $k) if (isset($vals[$h]) && $vals[$h] !== '') $after[$k] = $vals[$h];
        if (contactSame_($before, $after)) continue;
        $state['requests'][] = adminContactRecord_($db, $u, $c, $after, $reason, $method); $state['overrides'][(string) $ind] = $after; $n++;
    }
    if ($n) saveContactState_($state);
    return $n;
}
function apiStageCustomerBulk($form) {
    $form = is_array($form) ? $form : []; $db = snapshot_(); $u = adminGuard_($form['token'] ?? null, $db); $parsed = bulkReadRows_($form['file'] ?? null, 'Master_Customer');
    $mh = array_map('text_', readGrid_('Master_Customer')[0] ?? []); $parsed = ['heads' => dealerHeadsIn_($parsed['heads'], $mh), 'rows' => dealerObjectsIn_($parsed['heads'], $parsed['rows'], $mh)];
    if (!in_array(CUSTOMER_BULK_KEY, $parsed['heads'], true) && !in_array('ID_DEALER', $parsed['heads'], true)) fail_('Butuh kolom KODE_DEALER atau KODE_DEALER_INDUK (salah satu cukup).');
    $preview = validateCustomerBulk_($parsed['rows'], $db, $u); $id = uuid_();
    prop_set_('CUSTOMER_BULK_' . $id, writeJson_('customer-bulk-' . $id, ['actor' => $u['nik'], 'base' => $db['id'], 'created' => now_ms(), 'rows' => $parsed['rows']]));
    return ['id' => $id, 'rejected' => $GLOBALS['DSM_CUST_BULK_REJ'] ?? [], 'total' => count($preview), 'changed' => count(js_filter($preview, fn($x) => $x['changed'])), 'rows' => array_map(fn($x) => ['id' => $x['toko'] !== '' ? $x['toko'] : $x['id'], 'induk' => $x['id'], 'nama' => $x['nama'], 'changes' => $x['changes']], $preview)];
}
function apiCommitCustomerBulk($token, $id, $reason = null) {
    $reason = text_($reason); if (mb_strlen($reason) < 5) fail_('Isi alasan minimal 5 karakter.');
    return with_lock_(function () use ($token, $id, $reason) {
        $db = snapshot_(); $u = adminGuard_($token, $db); $ptr = prop_get_('CUSTOMER_BULK_' . js_str($id)); if (!$ptr) fail_('Pratinjau tidak tersedia.');
        $s = readJson_($ptr); if ($s['actor'] !== $u['nik'] || $s['base'] !== $db['id'] || now_ms() - $s['created'] > 3600000) fail_('Data berubah/pratinjau kedaluwarsa.');
        $preview = validateCustomerBulk_($s['rows'], $db, $u); $changes = array_values(js_filter($preview, fn($x) => $x['changed']));
        if (!$changes) { prop_delete_('CUSTOMER_BULK_' . $id); return ['updated' => 0]; }
        $before = readGrid_('Master_Customer'); $heads = array_map('text_', $before[0]); $map = []; foreach ($changes as $x) $map[$x['row']] = $x['after'];
        checkpoint_($u['nik'], 'Bulk edit customer ' . count($changes) . ' · ' . $reason);
        try {
            $objects = []; foreach (array_values(table_('Master_Customer')) as $n => $r) $objects[] = $map[$n] ?? $r;
            putTable_('Master_Customer', $heads, array_map(fn($r) => array_map(fn($h) => $r[$h] ?? '', $heads), $objects));
            $cv = []; foreach ($changes as $x) foreach ($x['changes'] as $ch) if (isset(CUST_CONTACT_MAP[$ch['field']])) $cv[$x['id']][$ch['field']] = $ch['after'];
            try { custContactSync_($db, $u, $cv, $reason, 'BULK_EDIT_DEALER'); } catch (Throwable $e) {}
            $meta = meta_(); validateConfigChange_($db, $meta);
            publishLight_(fn() => publish_($meta, $db['raw'], $db['coverage'], $u['nik'], 'CUSTOMER_BULK ' . count($changes) . ' ' . $reason));
            audit_($u['nik'], 'CUSTOMER_BULK', count($changes) . ' ' . $reason);
            prop_delete_('CUSTOMER_BULK_' . $id);
            return ['updated' => count($changes)];
        } catch (Throwable $e) { restoreGrid_('Master_Customer', $before); throw $e; }
    });
}

function apiTransferDealerTemplate($token, $bigRegion = null, $brand = 'ALL') {
    $db = snapshot_(); $u = adminGuard_($token, $db); $bigRegion = text_($bigRegion); $brand = js_upper(js_or(text_($brand), 'ALL')); $today = jkt_date('Y-m-d');
    $brands = dbaPrimaryBrands_(); if ($brand !== 'ALL' && !in_array($brand, $brands, true)) fail_('Brand transfer tidak valid.');
    $idx = dbaIndex_(); $rows = [];
    foreach ($db['meta']['customers'] as $id => $c) {
        $id = (string)$id;
        if ($brand === 'ALL') {
            $oldNik = dbaMasterNik_($db,$id); $p = PortalCore::person($db['meta']['people'],$oldNik); if(!$p) continue;
            if($u['role']!=='SUPER ADMIN'&&!canManageUser_($u,$p)) continue;
            $big = text_($p['wilayah']??null); if($bigRegion!==''&&js_upper($big)!==js_upper($bigRegion)) continue;
            $rows[] = [$id,text_($c['nama']??null),'ALL',text_($c['region']??null),$big,text_($p['portfolio']??($p['region']??'')),$oldNik,text_($p['nama']??null),'',$today,''];
        } else {
            $o = dealerBrandOwner_($db,$id,$brand,$today,$idx); if($o['nik']==='') continue;
            if($u['role']!=='SUPER ADMIN'&&!dbaCanManageNik_($u,$db,$o['nik'])) continue;
            if($bigRegion!==''&&js_upper($o['big'])!==js_upper($bigRegion)) continue;
            $rows[] = [$id,text_($c['nama']??null),$brand,text_($c['region']??null),$o['big'],$o['region'],$o['nik'],$o['nama'],'',$today,''];
        }
    }
    usort($rows,fn($a,$b)=>strcmp((string)$a[1],(string)$b[1]) ?: strcmp((string)$a[2],(string)$b[2]));
    return workingXlsx_('Transfer-Dealer-' . preg_replace('/[^A-Za-z0-9_-]+/','-', ($bigRegion ?: 'SEMUA').'-'.$brand) . '-' . jkt_date('Ymd') . '.xlsx','Transfer_Dealer',TRANSFER_HEADERS,$rows,
        ['Data difilter Big Region PIC: '.js_or($bigRegion,'SEMUA').' · Brand: '.$brand.'.','BRAND=ALL memindahkan seluruh brand dealer dan memperbarui default NIK SALES di Master Customer. Brand spesifik hanya memindahkan PIC brand itu.','Isi NEW_SALES_NIK, EFFECTIVE_DATE dan NOTE. Nama Sales akan divalidasi dari NIK.','Lokasi fisik dealer tidak berubah. Transaksi lama tidak ditulis ulang.'],['KODE CUSTOMER','BRAND'],['NAMA CUSTOMER','LOKASI DEALER','BIG REGION PIC','REGION PIC','NIK SALES SAAT INI','NAMA SALES SAAT INI']);
}
function transferRows_(array $rows, array $db, array $u, bool $skipSame = false): array {
    if (!$rows || count($rows) > 5000) fail_('Isi 1–5.000 baris per transfer.');
    $seen = []; $today = jkt_date('Y-m-d'); $out = []; $idx=dbaIndex_(); $brands=dbaPrimaryBrands_();
    foreach (array_values($rows) as $i => $r) {
        $dealer = text_($r['KODE CUSTOMER'] ?? null); $brand = js_upper(js_or(text_($r['BRAND'] ?? null),'ALL')); $nik = text_($r['NEW_SALES_NIK'] ?? null); $date = PortalCore::iso($r['EFFECTIVE_DATE'] ?? null); $note = text_($r['NOTE'] ?? null);
        $c = $db['meta']['customers'][$dealer] ?? null; $p = PortalCore::person($db['meta']['people'], $nik);
        if ($dealer !== '' && !$c) { // 5 Des 2026: jelaskan bila yang diisi kode toko / kode induk lama, bukan diganti otomatis.
            $induk = text_(custInduk_($db['meta'], $dealer)); $ci = $db['meta']['customers'][$induk] ?? null;
            if ($induk !== $dealer && $ci) fail_('Baris ' . ($i + 2) . ': ' . $dealer . (in_array($dealer, array_map('strval', $ci['aliases'] ?? []), true) ? ' adalah kode toko di bawah induk ' : ' adalah kode lama, sekarang induk ') . $induk . '. Transfer pakai KODE CUSTOMER ' . $induk . '.');
        }
        if ($dealer === '' || !$c) fail_('Baris ' . ($i + 2) . ': dealer tidak ditemukan: ' . $dealer);
        if ($brand !== 'ALL' && !in_array($brand,$brands,true)) fail_('Baris '.($i+2).': BRAND tidak valid: '.$brand);
        $key=$dealer.'|'.$brand; if (isset($seen[$key])) fail_('Baris ' . ($i + 2) . ': dealer + brand duplikat dalam file: ' . $dealer . ' · ' . $brand); $seen[$key]=1;
        if (!$p || !truthy($p['sales'] ?? null) || !dbaCanManageNik_($u,$db,$nik)) fail_('Baris ' . ($i + 2) . ': Sales tujuan tidak valid/di luar kewenangan: ' . $nik);
        if (!$date) fail_('Baris '.($i+2).': EFFECTIVE_DATE tidak valid.');
        if (strcmp($date, $today) > 0) fail_('Baris ' . ($i + 2) . ': tanggal efektif masa depan belum didukung; jalankan transfer pada/ setelah tanggal efektif.');
        $checkBrands=$brand==='ALL'?$brands:[$brand]; $olds=[];
        foreach($checkBrands as $b){$o=dealerBrandOwner_($db,$dealer,$b,$date,$idx);if($o['nik']==='')continue;if(!dbaCanManageNik_($u,$db,$o['nik']))fail_('Baris '.($i+2).': PIC sumber '.$b.' di luar kewenangan.');$olds[$b]=$o;}
        if(!$olds) fail_('Baris '.($i+2).': PIC saat ini tidak ditemukan.');
        // 8 Des 2026 (diubah 21 Des: hanya tanggal efektif): brand yang sudah dipegang sales tujuan dianggap SUDAH SESUAI → dilewati, bukan ditolak.
        $todo=[];foreach($olds as $b=>$o){if($o['nik']!==$nik)$todo[$b]=$o;} // 21 Des 2026: sales tujuan sudah pemilik HARI INI tapi belum pada tanggal efektif = mundurkan tanggal (master telat), tidak dilewati
        $defOk=$brand!=='ALL'||dbaMasterNik_($db,$dealer)===$nik;
        if(!$todo&&$defOk){ if($skipSame) continue; fail_('SUDAH SESUAI: '.$dealer.' · '.$brand.' sudah dipegang '.$nik.'.'); }
        if($todo){$olds=$todo;$checkBrands=array_keys($todo);}else $checkBrands=[]; // ALL: brand sudah sesuai semua, tinggal default
        $labels=array_values(array_unique(array_map(fn($o)=>dealerBrandOwnerLabel_($o),array_values($olds)))); $oldBigs=array_values(array_unique(array_filter(array_map(fn($o)=>$o['big'],array_values($olds)))));
        $out[]=['dealer'=>$dealer,'nama'=>js_or($c['nama']??null,$dealer),'brand'=>$brand,'oldNik'=>count($labels)===1?reset($olds)['nik']:'MULTI','oldName'=>implode(' / ',$labels),'newNik'=>$nik,'newName'=>text_($p['nama']??null),'date'=>$date,'note'=>$note,'oldBig'=>implode(' / ',$oldBigs),'newBig'=>text_($p['wilayah']??null),'cross'=>js_some($oldBigs,fn($x)=>js_upper($x)!==js_upper(text_($p['wilayah']??null))),'brands'=>$checkBrands,'moveDefault'=>(!empty($r['MOVE_DEFAULT'])&&$brand!=='ALL')];
    }
    return $out;
}
function apiStageDealerTransfer($form) {
    $form = is_array($form) ? $form : []; $db = snapshot_(); $u = adminGuard_($form['token'] ?? null, $db); $parsed = bulkReadRows_($form['file'] ?? null, 'Transfer_Dealer');
    foreach (['KODE CUSTOMER','BRAND','NEW_SALES_NIK','EFFECTIVE_DATE'] as $h) if (!in_array($h, $parsed['heads'], true)) fail_('Kolom wajib ' . $h);
    if (!$parsed['rows'] || count($parsed['rows']) > 5000) fail_('Isi 1–5.000 baris per transfer.');
    $rej = []; $ok = []; $seen = []; $same = [];
    foreach ($parsed['rows'] as $i => $r) {
        try {
            $k = text_($r['KODE CUSTOMER'] ?? null).'|'.js_upper(js_or(text_($r['BRAND']??null),'ALL'));
            if ($k !== '|' && isset($seen[$k])) fail_('Baris 2: dealer + brand duplikat dalam file: ' . str_replace('|',' · ',$k));
            transferRows_([$r], $db, $u); $seen[$k] = 1; $ok[] = $r;
        } catch (AppError $e) {
            $m = $e->getMessage();
            if (str_starts_with($m, 'SUDAH SESUAI')) { $same[] = substr($m, 14); continue; }
            $rej[] = ['row' => $r, 'alasan' => preg_replace('/^Baris 2/', 'Baris ' . ($i + 2), $m, 1), 'solusi' => preg_match('/Transfer pakai KODE CUSTOMER (\S+)\.$/', $m, $mm) ? 'Isi KODE CUSTOMER ' . $mm[1] . '. Semua toko di induk itu ikut pindah.' : (preg_match('/tidak ditemukan/', $m) ? 'Cek KODE CUSTOMER atau NIK Sales.' : (preg_match('/Sales tujuan/', $m) ? 'NEW_SALES_NIK harus NIK Sales aktif di wilayah Anda.' : (preg_match('/duplikat/', $m) ? 'Satu kombinasi dealer + brand cukup 1 baris.' : (preg_match('/sama dengan PIC/', $m) ? 'PIC sudah sama — hapus barisnya.' : (preg_match('/masa depan/', $m) ? 'Isi EFFECTIVE_DATE hari ini atau sebelumnya.' : 'Perbaiki baris sesuai petunjuk.')))))];
        }
    }
    if (!$ok && !$rej) fail_('Semua ' . count($same) . ' baris SUDAH SESUAI (sales tujuan sudah pemiliknya). Tidak ada yang perlu dipindah.');
    if (!$ok) fail_('Semua baris ditolak. Contoh: ' . ($rej[0]['alasan'] ?? ''));
    $rows = transferRows_($ok, $db, $u); $id = uuid_();
    prop_set_('TRANSFER_STAGE_' . $id, writeJson_('transfer-stage-' . $id, ['actor' => $u['nik'], 'base' => $db['id'], 'created' => now_ms(), 'rows' => $ok, 'rejected' => $rej, 'heads' => $parsed['heads']]));
    return ['id'=>$id,'total'=>count($rows),'rows'=>$rows,'rejected'=>count($rej),'rejSample'=>array_map(fn($x)=>['alasan'=>$x['alasan'],'solusi'=>$x['solusi']],array_slice($rej,0,20)),'same'=>count($same),'sameSample'=>array_slice($same,0,20)];
}
function apiTransferRejected($token, $id) {
    $u = adminGuard_($token); $ptr = prop_get_('TRANSFER_STAGE_' . js_str($id)); if (!$ptr) fail_('Pratinjau tidak tersedia.');
    $s = readJson_($ptr); if ($s['actor'] !== $u['nik']) fail_('Bukan pratinjau Anda.'); if (empty($s['rejected'])) fail_('Tidak ada baris ditolak.');
    return rejectBase64_('Transfer-Dealer.xlsx', js_or($s['heads'] ?? null, TRANSFER_HEADERS), $s['rejected']);
}
/** Riwayat generik dealer sesudah default dipindah ke $newNik pada $date (murni). Meniru blok BRAND=ALL: tutup baris aktif (atau seed pemilik lama), tambah baris baru. */
function transferDefaultHistory_(array $hist, string $dealer, string $newNik, string $date, string $note, string $master, string $actor, string $now): array {
    $active = null; foreach ($hist as $i => $h) if (text_($h['KODE CUSTOMER'] ?? null) === $dealer && text_($h['BERLAKU_SAMPAI'] ?? null) === '') $active = $i;
    if ($active !== null) $hist[$active]['BERLAKU_SAMPAI'] = dayAfter_($date, -1);
    else $hist[] = ['KODE CUSTOMER'=>$dealer,'NIK SALES'=>$master,'BERLAKU_MULAI'=>'','BERLAKU_SAMPAI'=>dayAfter_($date, -1),'SUMBER'=>'SEED','NOTE'=>'Owner sebelum default dealer dipindah','UPDATED_BY'=>$actor,'UPDATED_AT'=>$now];
    $hist[] = ['KODE CUSTOMER'=>$dealer,'NIK SALES'=>$newNik,'BERLAKU_MULAI'=>$date,'BERLAKU_SAMPAI'=>'','SUMBER'=>'TRANSFER_DEFAULT','NOTE'=>$note,'UPDATED_BY'=>$actor,'UPDATED_AT'=>$now];
    return $hist;
}
/** Pindahkan HANYA default dealer (NIK SALES di Master_Customer + riwayat generik), tanpa menyentuh penugasan per brand. */
function transferMoveDefault_(array $db, array $u, string $dealer, string $newNik, string $date, string $note): void {
    $g = readGrid_('Master_Customer'); $heads = array_map('text_', $g[0]); $objects = table_('Master_Customer'); $master = dbaMasterNik_($db, $dealer);
    $nmNew = personNameByNik_($db, $newNik); foreach ($objects as &$c) if (text_($c['KODE CUSTOMER'] ?? null) === $dealer) { $c['NIK SALES'] = $newNik; if ($nmNew !== '' && array_key_exists('SALES', $c)) $c['SALES'] = $nmNew; } unset($c); // 21 Des 2026: nama SALES ikut
    putTable_('Master_Customer', $heads, array_map(fn($r) => array_map(fn($h) => $r[$h] ?? '', $heads), $objects));
    $history = transferDefaultHistory_(optionalTable_('Dealer_Assignment_History'), $dealer, $newNik, $date, $note, $master, $u['nik'], iso_now());
    putTable_('Dealer_Assignment_History', ASSIGNMENT_HEADERS, array_map(fn($r) => array_map(fn($h) => $r[$h] ?? '', ASSIGNMENT_HEADERS), $history));
}
function apiCommitDealerTransfer($token, $id, $reason = null) {
    $reason=text_($reason); if(mb_strlen($reason)<5) fail_('Isi alasan minimal 5 karakter.');
    return with_lock_(function()use($token,$id,$reason){
        $db=snapshot_();$u=adminGuard_($token,$db);$ptr=prop_get_('TRANSFER_STAGE_'.js_str($id));if(!$ptr)fail_('Pratinjau tidak tersedia.');$s=readJson_($ptr);if($s['actor']!==$u['nik']||$s['base']!==$db['id']||now_ms()-$s['created']>3600000)fail_('Data berubah/pratinjau kedaluwarsa.');
        if(!empty($s['direct'])){$tr=[$s['sourceNik']??''];foreach($s['rows'] as $x)$tr[]=text_($x['NEW_SALES_NIK']??'');dbaTrust_($tr);}$rows=transferRows_($s['rows'],$db,$u,true);if(!$rows)fail_('Semua dealer sudah sesuai, tidak ada yang perlu dipindah.');$beforeCustomer=readGrid_('Master_Customer');$beforeLegacy=readGrid_('Dealer_Assignment_History');$beforeBrand=readGrid_(DBA_SHEET);checkpoint_($u['nik'],'Transfer dealer per brand '.count($rows).' · '.$reason);$allChanged=false;$defChanged=false;$logs=[];
        try{
            foreach($rows as $t){
                foreach($t['brands'] as $b){$r=dbaSet_($db,$u,$t['dealer'],$b,$t['newNik'],$t['date'],js_or($t['note'],$reason),'BULK_TRANSFER',false,true);$logs[]=$t['dealer'].' · '.$b.' · '.dealerBrandOwnerLabel_($r['before']).' → '.dealerBrandOwnerLabel_($r['after']).' · '.$t['date'];}
                if($t['brand']==='ALL'){$allChanged=true;$heads=array_map('text_',$beforeCustomer[0]);$objects=table_('Master_Customer');foreach($objects as &$c)if(text_($c['KODE CUSTOMER']??null)===$t['dealer']){$c['NIK SALES']=$t['newNik'];$nmN=personNameByNik_($db,(string)$t['newNik']);if($nmN!==''&&array_key_exists('SALES',$c))$c['SALES']=$nmN;}unset($c);putTable_('Master_Customer',$heads,array_map(fn($r)=>array_map(fn($h)=>$r[$h]??'',$heads),$objects));
                    $history=optionalTable_('Dealer_Assignment_History');$now=iso_now();$active=null;foreach($history as $i=>$h)if(text_($h['KODE CUSTOMER']??null)===$t['dealer']&&text_($h['BERLAKU_SAMPAI']??null)==='')$active=$i;if($active!==null)$history[$active]['BERLAKU_SAMPAI']=dayAfter_($t['date'],-1);else $history[]=['KODE CUSTOMER'=>$t['dealer'],'NIK SALES'=>dbaMasterNik_($db,$t['dealer']),'BERLAKU_MULAI'=>'','BERLAKU_SAMPAI'=>dayAfter_($t['date'],-1),'SUMBER'=>'SEED','NOTE'=>'Owner sebelum transfer semua brand','UPDATED_BY'=>$u['nik'],'UPDATED_AT'=>$now];$history[]=['KODE CUSTOMER'=>$t['dealer'],'NIK SALES'=>$t['newNik'],'BERLAKU_MULAI'=>$t['date'],'BERLAKU_SAMPAI'=>'','SUMBER'=>'BULK_TRANSFER_ALL','NOTE'=>js_or($t['note'],$reason),'UPDATED_BY'=>$u['nik'],'UPDATED_AT'=>$now];putTable_('Dealer_Assignment_History',ASSIGNMENT_HEADERS,array_map(fn($r)=>array_map(fn($h)=>$r[$h]??'',ASSIGNMENT_HEADERS),$history));
                }
                if(!empty($t['moveDefault'])){transferMoveDefault_($db,$u,$t['dealer'],$t['newNik'],$t['date'],js_or($t['note'],$reason));$defChanged=true;$logs[]=$t['dealer'].' · DEFAULT → '.$t['newNik'].' · '.$t['date'];}
            }
            /* 18 Des 2026: OTOMATIS perbaiki default dealer yang tertinggal (semua brand sudah di sales tujuan, default masih orang lama), tanpa harus lewat panel PERBAIKI DEFAULT DEALER. */
            if(function_exists('dfGather_')){$want=[];foreach($rows as $t)if($t['brand']!=='ALL'&&empty($t['moveDefault']))$want[$t['dealer']]=$t['newNik'];
                if($want){$g=array_intersect_key(dfGather_($db),$want);foreach(dfPlan_($g) as $r)if($r['status']==='OK'&&$r['proposed']===$want[$r['dealer']]){transferMoveDefault_($db,$u,$r['dealer'],$r['proposed'],jkt_date('Y-m-d'),'Default ikut transfer · '.$reason);$defChanged=true;$logs[]=$r['dealer'].' · DEFAULT → '.$r['proposed'].' (otomatis)';}}}
            /* 9 Des 2026: SELALU publish bila ada assignment berubah. Aktual per sales (effectiveRows_) dihitung dari pemilik per brand saat publish; dulu transfer per brand tanpa pindah default tidak publish → angka laporan tidak berubah. */if($logs||$allChanged||$defChanged){$meta=meta_();validateConfigChange_($db,$meta);publish_($meta,$db['raw'],$db['coverage'],$u['nik'],'DEALER_TRANSFER '.count($rows).' '.$reason);}
            audit_($u['nik'],'DEALER_BRAND_TRANSFER',implode(' | ',array_slice($logs,0,80)).(count($logs)>80?' …':'').' · '.$reason);if(function_exists('undoRegister_'))undoRegister_('TRANSFER','Transfer Dealer · '.count($rows).' dealer · '.count($logs).' assignment brand',$u,['Master_Customer'=>$beforeCustomer,'Dealer_Assignment_History'=>$beforeLegacy,DBA_SHEET=>$beforeBrand],['published'=>($logs||$allChanged||$defChanged),'date'=>$rows[0]['date']??'','reason'=>$reason]);prop_delete_('TRANSFER_STAGE_'.$id);return['updated'=>count($rows),'assignments'=>count($logs),'allBrand'=>$allChanged];
        }catch(Throwable $e){if($beforeCustomer)restoreGrid_('Master_Customer',$beforeCustomer);if($beforeLegacy)restoreGrid_('Dealer_Assignment_History',$beforeLegacy);elseif(sheet_exists_('Dealer_Assignment_History'))deleteSheet_('Dealer_Assignment_History');if($beforeBrand)restoreGrid_(DBA_SHEET,$beforeBrand);elseif(sheet_exists_(DBA_SHEET))deleteSheet_(DBA_SHEET);throw $e;}
    });
}

function masterBulkCfg_($type): array { $c = MASTER_BULK[js_upper(js_str(js_or($type, '')))] ?? null; if (!$c) fail_('Jenis bulk master tidak valid.'); return $c; }
function masterKey_(array $r, array $keys): string { return implode("\x1f", array_map(fn($k) => text_($r[$k] ?? null), $keys)); }
function ensureProductStatus_(): void { $g=readGrid_('Master_Product'); if(!$g)return; $h=array_map('text_',$g[0]); if(in_array('STATUS',$h,true))return; $h[]='STATUS'; $rows=[]; foreach(array_slice($g,1) as $r){if(!row_has_value_($r))continue;$r=array_values($r);$r[]='ACTIVE';$rows[]=$r;} putTable_('Master_Product',$h,$rows); }
function masterDownloadRows_(array $cfg,array $db): array { if($cfg['sheet']==='Master_Product')ensureProductStatus_(); $grid=readGrid_($cfg['sheet']); if(!$grid)fail_('Sheet tidak ditemukan: '.$cfg['sheet']); $heads=$cfg['heads']??array_map('text_',$grid[0]); $rows=[]; foreach(table_($cfg['sheet']) as $r)$rows[]=array_map(fn($h)=>text_($r[$h]??null),$heads); $ref=[];$locked=$cfg['keys']; if($cfg['sheet']==='Target_Periode'&&in_array('NIK',$heads,true)){[$heads,$rows]=addRefAfter_($heads,$rows,'NIK','NAMA SALES',fn($r,$h)=>personNameByNik_($db,text_($r[array_search('NIK',$h,true)]??'')));$ref[]='NAMA SALES';} if($cfg['sheet']==='Master_Sales'&&in_array('NIK KARYAWAN',$heads,true)){[$heads,$rows]=addRefAfter_($heads,$rows,'NIK KARYAWAN','NAMA',fn($r,$h)=>personNameByNik_($db,text_($r[array_search('NIK KARYAWAN',$h,true)]??'')));$ref[]='NAMA';} return[$heads,$rows,$locked,$ref]; }

function apiMasterBulkTemplate($token, $type = null) {
    $db=snapshot_(); adminGuard_($token,$db); $t=js_upper(js_str(js_or($type,''))); if(isset(DEALER_ATTR[$t]))return attrTemplate_($t); if($t==='TARGET')return targetInputTemplate_($db); $cfg=masterBulkCfg_($type); [$heads,$rows,$locked,$ref]=masterDownloadRows_($cfg,$db); return workingXlsx_($cfg['sheet'].'-'.jkt_date('Ymd').'.xlsx',$cfg['sheet'],$heads,$rows,['Mode upsert: key sama diperbarui, key baru ditambahkan kecuali Struktur Organisasi.','File ini berisi data existing.','Semua perubahan diperiksa sebelum commit.'],$locked,$ref);
}
function apiStageMasterBulk($form) {
    $form = is_array($form) ? $form : []; $type = js_upper(js_str(js_or($form['type'] ?? null, '')));
    if (isset(DEALER_ATTR[$type])) return attrStage_($type, $form);
    if ($type === 'TARGET') targetInputHeads_(snapshot_()); if ($type === 'PRODUCT') ensureProductStatus_();
    $db = snapshot_(); $u = guard_($form['token'] ?? null, true); if ($u['role'] !== 'SUPER ADMIN') fail_('Upload/edit bulk master khusus Super Admin.'); $cfg = masterBulkCfg_($form['type'] ?? null); $grid = readGrid_($cfg['sheet']);
    $allHeads = array_map('text_', $grid[0]); $heads = $cfg['heads'] ?? $allHeads; $parsed = bulkReadRows_($form['file'] ?? null, $cfg['sheet']);
    $isProd = $type === 'PRODUCT'; /* 18 Des 2026: Data Product · Download & Upload — cukup KODE BARANG, kolom/sel kosong = tidak diubah */
    if ($isProd) { if (!in_array('KODE BARANG', $parsed['heads'], true)) fail_('Butuh kolom KODE BARANG. Pakai hasil DOWNLOAD DATA PRODUCT atau TEMPLATE PRODUK BARU.'); $brandOk = []; foreach (table_('Product_Rules') as $pr) { $b = js_upper(text_($pr['BRAND'] ?? null)); if ($b !== '') $brandOk[$b] = 1; } }
    else foreach ($heads as $h) if (!in_array($h, $parsed['heads'], true)) fail_('Kolom wajib ' . $h);
    if (!$parsed['rows'] || count($parsed['rows']) > 10000) fail_('Isi 1–10.000 baris.');
    $existing = []; foreach (table_($cfg['sheet']) as $r) $existing[masterKey_($r, $cfg['keys'])] = $r;
    $seen = []; $rejected = []; $kept = []; $kl = implode(', ', $cfg['keys']); $rows = [];
    foreach ($parsed['rows'] as $i => $r) {
        $rj = function ($a, $b) use (&$rejected, $r, $i) { $rejected[] = ['row' => $r, 'alasan' => 'Baris ' . ($i + 2) . ': ' . $a, 'solusi' => $b]; };
        $key = masterKey_($r, $cfg['keys']);
        if (str_replace("\x1f", '', $key) === '') { $rj('kunci kosong (' . $kl . ').', 'Isi kolom ' . $kl . '.'); continue; }
        if (isset($seen[$key])) { $rj('kunci dobel dengan baris sebelumnya (' . $kl . ').', 'Satu kombinasi ' . $kl . ' cukup 1 baris — hapus yang kembar.'); continue; }
        $seen[$key] = 1; $old = $existing[$key] ?? null;
        if (!empty($cfg['existingOnly']) && !$old) { $rj($cfg['label'] . ' hanya untuk user yang sudah ada.', 'Tambah user baru lewat Tambah user massal.'); continue; }
        $clean = []; foreach ($heads as $h) $clean[$h] = text_($r[$h] ?? null);
        if ($isProd) {
            if (!preg_match('/^[A-Za-z0-9._-]{1,100}$/', $clean['KODE BARANG'])) { $rj('KODE BARANG tidak valid.', 'Pakai huruf, angka, titik, minus, garis bawah.'); continue; }
            if ($old) foreach ($heads as $h) if ($clean[$h] === '' || !in_array($h, $parsed['heads'], true)) $clean[$h] = text_($old[$h] ?? null);
            if (isset($clean['STATUS'])) $clean['STATUS'] = js_upper($clean['STATUS'] ?: 'ACTIVE');
            if (!$old) { $miss = array_values(array_filter(['NAMA BARANG', 'BRAND', 'KATEGORI PRODUK', 'TYPE'], fn($h) => ($clean[$h] ?? '') === '')); if ($miss) { $rj('produk baru wajib isi ' . implode(', ', $miss) . '.', 'Lengkapi kolom tersebut.'); continue; } }
            if (($clean['BRAND'] ?? '') !== '' && !isset($brandOk[js_upper($clean['BRAND'])])) { $rj('BRAND ' . $clean['BRAND'] . ' tidak ada di Brand & Klasifikasi.', 'Cek ejaan / tambah brand dulu.'); continue; }
            if (isset($clean['STATUS']) && !in_array($clean['STATUS'], ['ACTIVE', 'INACTIVE'], true)) { $rj('STATUS harus ACTIVE atau INACTIVE.', 'Perbaiki kolom STATUS.'); continue; }
            $r = $clean;
        }
        $changed = !$old; $changes=[]; if ($old) foreach ($heads as $h) if (text_($old[$h] ?? null) !== $clean[$h]) { $changed = true; $changes[]=['field'=>$h,'before'=>text_($old[$h]??null),'after'=>$clean[$h]]; }
        if (!$isProd || $changed) $kept[] = $r; $rows[] = ['key' => $key, 'status' => $old ? ($changed ? 'UPDATE' : 'SAMA') : 'BARU', 'values' => $clean, 'changes'=>$changes];
    }
    if (!$rows && $rejected) fail_('Semua baris ditolak. Contoh: ' . $rejected[0]['alasan']);
    $id = uuid_();
    prop_set_('MASTER_BULK_' . $id, writeJson_('master-bulk-' . $id, ['actor' => $u['nik'], 'base' => $db['id'], 'created' => now_ms(), 'type' => $type, 'rows' => $kept, 'rejected' => $rejected, 'heads' => $parsed['heads']]));
    $cnt = fn($s) => count(js_filter($rows, fn($r) => $r['status'] === $s));
    if ($isProd) { /* urutkan BARU, UPDATE dulu; hitung transaksi ST yang ikut berubah bila BRAND/TYPE/KATEGORI diubah */
        $rows = array_values(array_filter($rows, fn($r) => $r['status'] !== 'SAMA')); $codes = [];
        foreach ($rows as $r) foreach ($r['changes'] as $c) if (in_array($c['field'], ['BRAND', 'TYPE', 'KATEGORI PRODUK'], true)) $codes[$r['values']['KODE BARANG']] = 1;
        $tx = []; if ($codes) { try { $ks = array_slice(array_keys($codes), 0, 500); $st = db_()->prepare('SELECT kode_produk k, COUNT(*) c FROM tx_st WHERE kode_produk IN (' . implode(',', array_fill(0, count($ks), '?')) . ') GROUP BY kode_produk'); $st->execute($ks); foreach ($st->fetchAll(PDO::FETCH_ASSOC) as $x) $tx[$x['k']] = (int) $x['c']; } catch (Throwable $e) {} }
        foreach ($rows as &$r) $r['tx'] = $tx[$r['values']['KODE BARANG']] ?? 0; unset($r);
        usort($rows, fn($a, $b) => strcmp($a['status'], $b['status']));
        $types = []; foreach (table_('Master_Product') as $x) $types[js_upper(text_($x['TYPE'] ?? null))] = 1;
        foreach ($rows as &$r) $r['newType'] = $r['status'] === 'BARU' && !isset($types[js_upper($r['values']['TYPE'] ?? '')]); unset($r);
    }
    return ['id' => $id, 'label' => $cfg['label'], 'total' => count($rows), 'newCount' => $cnt('BARU'), 'updateCount' => $cnt('UPDATE'), 'sameCount' => $cnt('SAMA'), 'rows' => array_slice($rows, 0, 100), 'rejected' => count($rejected), 'rejSample' => array_map(fn($x) => ['alasan' => $x['alasan'], 'solusi' => $x['solusi'], 'kode' => text_($x['row']['KODE BARANG'] ?? null), 'nama' => text_($x['row']['NAMA BARANG'] ?? null), 'brand' => text_($x['row']['BRAND'] ?? null)], array_slice($rejected, 0, 30))];
}
function apiMasterBulkRejected($token, $id) {
    $u = guard_($token, true); $ptr = prop_get_('MASTER_BULK_' . js_str($id)); if (!$ptr) fail_('Pratinjau tidak tersedia.');
    $s = readJson_($ptr); if ($s['actor'] !== $u['nik']) fail_('Bukan pratinjau Anda.');
    if (empty($s['rejected'])) fail_('Tidak ada baris ditolak.');
    return rejectBase64_('Upload-' . js_or($s['type'] ?? null, 'master') . '.xlsx', js_or($s['heads'] ?? null, array_keys($s['rejected'][0]['row'] ?? [])), $s['rejected']);
}
function apiCommitMasterBulk($token, $id, $reason = null) {
    $reason = text_($reason); if (mb_strlen($reason) < 5) fail_('Isi alasan minimal 5 karakter.');
    return with_lock_(function () use ($token, $id, $reason) {
        $db = snapshot_(); $u = guard_($token, true); if ($u['role'] !== 'SUPER ADMIN') fail_('Commit bulk master khusus Super Admin.'); $ptr = prop_get_('MASTER_BULK_' . js_str($id)); if (!$ptr) fail_('Pratinjau tidak tersedia.');
        $s = readJson_($ptr); if ($s['actor'] !== $u['nik'] || $s['base'] !== $db['id'] || now_ms() - $s['created'] > 3600000) fail_('Data berubah/pratinjau kedaluwarsa.');
        if (isset(DEALER_ATTR[$s['type']])) return attrCommit_($token, $id, $reason, $s);
        $cfg = masterBulkCfg_($s['type']); $before = readGrid_($cfg['sheet']); $heads = array_map('text_', $before[0]); $editHeads = $cfg['heads'] ?? $heads;
        $map = []; foreach (table_($cfg['sheet']) as $r) $map[masterKey_($r, $cfg['keys'])] = $r;
        foreach ($s['rows'] as $r) {
            $clean = []; foreach ($editHeads as $h) if ($s['type'] !== 'PRODUCT' || array_key_exists($h, $r)) $clean[$h] = text_($r[$h] ?? null); $key = masterKey_($clean, $cfg['keys']);
            if (!empty($cfg['existingOnly']) && !isset($map[$key])) fail_($cfg['label'] . ' hanya boleh mengubah user existing.');
            $map[$key] = array_merge($map[$key] ?? [], $clean);
        }
        checkpoint_($u['nik'], 'Bulk ' . $cfg['label'] . ' · ' . $reason);
        try {
            $out = []; foreach (js_keys($map) as $k) $out[] = array_map(fn($h) => $map[$k][$h] ?? '', $heads);
            putTable_($cfg['sheet'], $heads, $out);
            $meta = meta_(); validateConfigChange_($db, $meta);
            publishLight_(fn() => publish_($meta, $db['raw'], $db['coverage'], $u['nik'], 'MASTER_BULK ' . $cfg['sheet'] . ' ' . count($s['rows']) . ' ' . $reason));
            audit_($u['nik'], 'MASTER_BULK', $cfg['sheet'] . ' ' . count($s['rows']) . ' ' . $reason);
            prop_delete_('MASTER_BULK_' . $id);
            return ['updated' => count($s['rows'])];
        } catch (Throwable $e) { restoreGrid_($cfg['sheet'], $before); throw $e; }
    });
}


// ------------------------------------------------------------------
// Master Product editor (Super Admin)
// ------------------------------------------------------------------
function apiProductDownload($token, $brand = null) {
    [$db] = productSuper_($token); $cfg = masterBulkCfg_('PRODUCT'); [$heads, $rows, $locked, $ref] = masterDownloadRows_($cfg, $db);
    $b = js_upper(text_($brand)); $bi = array_search('BRAND', $heads, true);
    if ($b !== '' && $b !== 'ALL' && $bi !== false) $rows = array_values(array_filter($rows, fn($r) => js_upper(text_($r[$bi] ?? '')) === $b));
    return workingXlsx_('Data-Product' . ($b && $b !== 'ALL' ? '-' . $b : '') . '-' . jkt_date('Ymd') . '.xlsx', 'Master_Product', $heads, $rows, ['Kunci: KODE BARANG (jangan diubah).', 'Sel kosong = tidak diubah. Boleh hapus baris yang tidak diedit.', 'Upload lagi di Master Product > Data Product · Download & Upload.'], $locked, $ref);
}
function apiProductTemplate($token) {
    productSuper_($token); ensureProductStatus_(); $heads = array_map('text_', readGrid_('Master_Product')[0] ?? ['KODE BARANG', 'NAMA BARANG', 'BRAND', 'KATEGORI PRODUK', 'TYPE', 'STATUS']);
    return templateXlsx_('Template-Produk-Baru.xlsx', 'Master_Product', $heads, [], ['Wajib: KODE BARANG, NAMA BARANG, BRAND, KATEGORI PRODUK, TYPE.', 'BRAND harus ada di Brand & Klasifikasi.', 'STATUS kosong = ACTIVE.', 'Format kolom KODE BARANG sebagai Teks.']);
}
function productSuper_($token): array { $db=snapshot_(); $u=guard_($token,true,false,$db); if($u['role']!=='SUPER ADMIN') fail_('Edit Master Product khusus Super Admin.'); return[$db,$u]; }
function apiProductMasterGet($token,$q=null) {
    [$db,$u]=productSuper_($token); ensureProductStatus_(); $q=js_upper(text_($q)); $rows=[]; $types=[];$cats=[];
    foreach(table_('Master_Product') as $r){ $code=text_($r['KODE BARANG']??null); $name=text_($r['NAMA BARANG']??null); $brand=text_($r['BRAND']??null); $cat=text_($r['KATEGORI PRODUK']??null); $type=text_($r['TYPE']??null); $status=js_upper(text_($r['STATUS']??'ACTIVE'))?:'ACTIVE'; if($status!=='INACTIVE'){if($type!=='')$types[$type]=1;if($cat!=='')$cats[$cat]=1;} if($q!==''&&mb_strpos(js_upper($code.' '.$name.' '.$brand.' '.$type.' '.$cat),$q)===false)continue; $rows[]=['code'=>$code,'name'=>$name,'brand'=>$brand,'category'=>$cat,'type'=>$type,'status'=>$status]; }
    usort($rows,fn($a,$b)=>strcmp($a['code'],$b['code']));
    $rules=[];$brands=[];$brCat=[];foreach(optionalTable_('Master_Product') as $x){$bb=text_($x['BRAND']??null);$cc=text_($x['KATEGORI PRODUK']??null);if($bb!==''&&$cc!==''&&!isset($brCat[$bb]))$brCat[$bb]=$cc;}foreach(table_('Product_Rules') as $r){$b=text_($r['BRAND']??null);if($b==='')continue;$active=js_upper(text_($r['AKTIF']??'TRUE'))!=='FALSE';if($active)$brands[$b]=1;$qty=PortalCore::active($r['MASUK_QTY']??null);$rules[]=['name'=>$b,'parent'=>js_or(text_($r['BRAND_UTAMA']??null),$b),'category'=>js_or(text_($r['KATEGORI']??null),$brCat[$b]??($qty?'HP':'ACC')),'qty'=>$qty,'active'=>$active];}
    usort($rules,fn($a,$b)=>strcmp($a['name'],$b['name']));
    return['rows'=>array_slice($rows,0,500),'total'=>count($rows),'brands'=>js_sort_default(array_keys($brands)),'rules'=>$rules,'types'=>js_sort_default(array_keys($types)),'categories'=>js_sort_default(array_keys($cats))];
}
function apiProductImpact($token,$code) {
    [$db,$u]=productSuper_($token); $code=text_($code); $r=null; foreach(table_('Master_Product') as $x)if(text_($x['KODE BARANG']??null)===$code){$r=$x;break;} if(!$r)fail_('Produk tidak ditemukan.');
    $st=db_()->prepare('SELECT COUNT(*) c, COALESCE(SUM(qty),0) q FROM tx_st WHERE kode_produk=?');$st->execute([$code]);$x=$st->fetch(PDO::FETCH_ASSOC)?:['c'=>0,'q'=>0];
    $kpi=[];foreach(optionalTable_('KPI_Config') as $k){$f='|'.js_upper(text_($k['TYPE_FILTER']??null)).'|';$t=js_upper(text_($r['TYPE']??null));if($t!==''&&str_contains($f,'|'.$t.'|'))$kpi[]=text_($k['LABEL']??($k['INDIKATOR_ID']??''));}
    return['transactions'=>(int)$x['c'],'qty'=>(float)$x['q'],'kpi'=>array_values(array_unique(array_filter($kpi)))];
}
function apiProductMasterSave($token,$items,$reason) {
    $reason=text_($reason); if(mb_strlen($reason)<5)fail_('Isi alasan minimal 5 karakter.'); if(!is_array($items)||!$items||count($items)>100)fail_('Isi 1–100 produk per simpan.');
    return with_lock_(function()use($token,$items,$reason){[$db,$u]=productSuper_($token);ensureProductStatus_();$before=readGrid_('Master_Product');$heads=array_map('text_',$before[0]);$map=[];foreach(table_('Master_Product') as $r)$map[text_($r['KODE BARANG']??null)]=$r;$brandOk=[];foreach(table_('Product_Rules') as $r){$b=js_upper(text_($r['BRAND']??null));if($b!=='')$brandOk[$b]=1;}$log=[];
      foreach($items as $i=>$x){$code=text_($x['code']??null);if($code===''||!preg_match('/^[A-Za-z0-9._-]{1,100}$/',$code))fail_('Baris '.($i+1).': KODE BARANG tidak valid.');$old=$map[$code]??null;if($old&&text_($x['originalCode']??$code)!==$code)fail_('KODE BARANG existing tidak boleh diubah.');$name=text_($x['name']??null);$brand=text_($x['brand']??null);$cat=text_($x['category']??null);$type=text_($x['type']??null);$status=js_upper(text_($x['status']??'ACTIVE'));if($name===''||$brand===''||$cat===''||$type==='')fail_('Baris '.($i+1).': Nama, Brand, Kategori, dan Type wajib.');if(!isset($brandOk[js_upper($brand)]))fail_('Baris '.($i+1).': BRAND '.$brand.' tidak ada di Product Rules.');if(!in_array($status,['ACTIVE','INACTIVE'],true))fail_('STATUS harus ACTIVE/INACTIVE.');$next=array_merge($old??[],['KODE BARANG'=>$code,'NAMA BARANG'=>$name,'BRAND'=>$brand,'KATEGORI PRODUK'=>$cat,'TYPE'=>$type,'STATUS'=>$status]);$chg=[];foreach(['NAMA BARANG','BRAND','KATEGORI PRODUK','TYPE','STATUS'] as $h){$a=text_($old[$h]??'');$b=text_($next[$h]??'');if($a!==$b)$chg[]=$h.': '.$a.' → '.$b;}if(!$old)$chg[]='PRODUK BARU';$map[$code]=$next;if($chg)$log[]=$code.' ['.implode('; ',$chg).']';}
      if(!$log)return['updated'=>0];checkpoint_($u['nik'],'Master Product '.count($log).' · '.$reason);try{$out=[];foreach($map as $r)$out[]=array_map(fn($h)=>$r[$h]??'',$heads);putTable_('Master_Product',$heads,$out);$meta=meta_();validateConfigChange_($db,$meta);publish_($meta,$db['raw'],$db['coverage'],$u['nik'],'PRODUCT_MASTER '.count($log).' '.$reason);audit_($u['nik'],'MASTER_PRODUCT',implode(' | ',array_slice($log,0,30)).' · '.$reason);return['updated'=>count($log)];}catch(Throwable $e){restoreGrid_('Master_Product',$before);throw $e;}
    });
}

// ------------------------------------------------------------------
// Promotor.gs — upload Master Promotor / Master Grade (ganti seluruh isi)
// ------------------------------------------------------------------
const ATTR_KEY = 'ID DEALER';
function attrHeads_(array $cfg): array {
    $brands = []; $add = function ($b) use (&$brands) { $b = js_upper(text_($b)); if ($b !== '' && !in_array($b, $brands, true)) $brands[] = $b; };
    try { $g = readGrid_($cfg['sheet']); if ($g && count($g)) foreach ($g[0] as $h) $add(attrBrandHead_($cfg, $h)); } catch (Throwable $e) {}
    try { foreach (table_('Product_Rules') as $r) $add($r['BRAND'] ?? null); } catch (Throwable $e) {}
    return array_merge([ATTR_KEY, 'NAMA DEALER'], array_map(fn($b) => $cfg['prefix'] . ' ' . $b, $brands));
}
function attrTemplate_(string $type): array {
    $cfg = DEALER_ATTR[$type]; $db = snapshot_(); $heads = attrHeads_($cfg); $rows = [];
    try {
        $g = readGrid_($cfg['sheet']);
        if ($g && count($g)) {
            $gh = array_map(function ($h) use ($cfg) { $b = attrBrandHead_($cfg, $h); return $b !== '' ? $cfg['prefix'] . ' ' . $b : js_upper(text_($h)); }, $g[0]);
            foreach (array_slice($g, 1) as $r) {
                $o = []; foreach ($gh as $i => $h) $o[$h] = $r[$i] ?? null; $id = text_($o[ATTR_KEY] ?? null); if ($id === '') continue;
                $rows[] = array_map(fn($h) => $h === 'NAMA DEALER' ? js_or($db['meta']['customers'][$id]['nama'] ?? null, text_($o[$h] ?? null)) : (($o[$h] ?? null) === null ? '' : (string) $o[$h]), $heads);
            }
        }
    } catch (Throwable $e) {}
    $notes = $cfg['num']
        ? ['Isi HANYA dealer yang punya promotor. Dealer yang tidak ada di file = tanpa promotor.', 'Upload MENGGANTI seluruh isi sheet — hapus baris kalau promotor dealer itu sudah tidak ada.', 'Kolom brand bebas: tambah kolom "PROMOTOR <BRAND>" untuk brand baru / kompetitor.', 'Jumlah promotor boleh kosong — dealer tetap BER-PROMOTOR dengan keterangan "brand belum diisi".']
        : ['Isi dealer yang punya grade di minimal satu brand. Grade boleh beda format per brand (A/B/C, GOLD, dst).', 'Upload MENGGANTI seluruh isi sheet — hapus baris / kosongkan sel kalau grade sudah tidak berlaku.', 'Kolom brand bebas: tambah kolom "GRADE <BRAND>" untuk brand baru.'];
    return templateXlsx_('Template-' . $cfg['sheet'] . '.xlsx', $cfg['sheet'], $heads, $rows, $notes);
}
function attrValidate_(array $cfg, array $parsed, array $db): array {
    $heads = array_map(fn($h) => preg_replace('/\s+/u', ' ', js_upper(text_($h))), $parsed['heads']); $kIdx = array_search(ATTR_KEY, $heads, true);
    if ($kIdx === false) fail_('Kolom wajib ' . ATTR_KEY . '.');
    $bh = []; $seenB = [];
    foreach ($parsed['heads'] as $h) { $b = attrBrandHead_($cfg, $h); if ($b === '') continue; if (isset($seenB[$b])) fail_('Kolom ' . $cfg['prefix'] . ' ' . $b . ' dobel.'); $seenB[$b] = 1; $bh[] = [$h, $b]; }
    if (!$bh) fail_('Minimal satu kolom "' . $cfg['prefix'] . ' <BRAND>".');
    if (count($parsed['rows']) > 10000) fail_('Maksimal 10.000 baris.');
    $seen = []; $rows = []; $rejected = [];
    foreach ($parsed['rows'] as $i => $r) {
        $line = $i + 2; $id = text_($r[$parsed['heads'][$kIdx]] ?? null); $errs = []; $sol = [];
        $rj = function () use (&$rejected, $r, &$id, $line, &$errs, &$sol) { $rejected[] = ['row' => $r, 'id' => $id, 'alasan' => 'Baris ' . $line . ': ' . implode(' ', $errs), 'solusi' => implode(' ', $sol)]; };
        if ($id === '') { if (js_some($bh, fn($x) => text_($r[$x[0]] ?? null) !== '')) { $errs[] = 'ID DEALER kosong.'; $sol[] = 'Isi ID DEALER (lihat Download data dealer).'; $rj(); } continue; }
        if (isset($seen[$id])) { $errs[] = 'ID DEALER ' . $id . ' dobel.'; $sol[] = 'Satu dealer cukup 1 baris — gabungkan isinya.'; $rj(); continue; }
        $seen[$id] = 1;
        if (!isset($db['meta']['customers'][$id])) { $errs[] = 'ID DEALER ' . $id . ' tidak ada di Master_Customer.'; $sol[] = 'Cek kodenya (0 di depan hilang karena Excel?) atau daftarkan dealernya dulu.'; }
        $vals = [];
        foreach ($bh as $x) {
            $v = text_($r[$x[0]] ?? null); if ($v === '') continue;
            if ($cfg['num']) { $n = js_number_($v); if (!(is_numeric($n) && !is_nan((float) $n) && $n >= 0) || floor($n) != $n) { $errs[] = $cfg['prefix'] . ' ' . $x[1] . ' harus angka bulat ≥ 0 (isi: ' . $v . ').'; $sol[] = 'Isi jumlah orang, mis. 1 atau 2; kosongkan kalau tidak ada.'; } else $vals[$x[1]] = $n; }
            else { if (mb_strlen($v) > 20) { $errs[] = $cfg['prefix'] . ' ' . $x[1] . ' maksimal 20 karakter.'; $sol[] = 'Singkat grade-nya, mis. A / B / GOLD.'; } else $vals[$x[1]] = preg_replace('/\s+/u', ' ', js_upper($v)); }
        }
        if ($errs) { $rj(); continue; }
        $rows[] = ['id' => $id, 'nama' => isset($db['meta']['customers'][$id]) ? js_or($db['meta']['customers'][$id]['nama'] ?? null, '') : '', 'vals' => $vals];
    }
    if (!$rows && $rejected) fail_('Semua baris ditolak. Contoh: ' . $rejected[0]['alasan']);
    return ['brands' => array_map(fn($x) => $x[1], $bh), 'rows' => $rows, 'rejected' => $rejected, 'heads' => $parsed['heads']];
}
function attrStage_(string $type, array $form): array {
    $cfg = DEALER_ATTR[$type]; $db = snapshot_(); $u = guard_($form['token'] ?? null, true); $parsed = bulkReadRows_($form['file'] ?? null, $cfg['sheet']);
    $v = attrValidate_($cfg, $parsed, $db); $old = attrMap_($type); $id = uuid_();
    $rowIds = array_column($v['rows'], 'id');
    $keepOld = [];
    foreach ($v['rejected'] as $x) {
        if (truthy($x['id']) && isset($old[$x['id']]) && !in_array($x['id'], $rowIds, true)) {
            $o = $old[$x['id']]; $vals = []; foreach ($o['brands'] as $b) $vals[$b[0]] = $b[1];
            $keepOld[] = ['id' => $x['id'], 'nama' => isset($db['meta']['customers'][$x['id']]) ? js_or($db['meta']['customers'][$x['id']]['nama'] ?? null, '') : '', 'vals' => $vals];
        }
    }
    foreach ($keepOld as $k) foreach (js_keys($k['vals']) as $b) if (!in_array((string) $b, $v['brands'], true)) $v['brands'][] = (string) $b;
    $v['keepOld'] = $keepOld;
    prop_set_('MASTER_BULK_' . $id, writeJson_('master-bulk-' . $id, ['actor' => $u['nik'], 'base' => $db['id'], 'created' => now_ms(), 'type' => $type, 'data' => $v, 'rejected' => $v['rejected'], 'heads' => $v['heads']]));
    $prev = [];
    foreach ($v['rows'] as $r) {
        $o = $old[$r['id']] ?? null; $nb = [];
        foreach (js_keys($r['vals']) as $b) { $val = $r['vals'][$b]; if ($cfg['num'] ? $val > 0 : (bool) $val) $nb[] = [(string) $b, $val]; }
        $vals = ['ID DEALER' => $r['id'], 'NAMA DEALER' => $r['nama']];
        $vals[$cfg['prefix']] = $nb ? implode(' · ', array_map(fn($x) => $x[0] . ' ' . js_str($x[1]), $nb)) : ($cfg['num'] ? 'brand belum diisi' : '(kosong — diabaikan)');
        $prev[] = ['key' => $r['id'], 'status' => !$o ? 'BARU' : (js_stringify($o['brands']) === js_stringify($nb) ? 'SAMA' : 'UPDATE'), 'values' => $vals];
    }
    $removed = 0; foreach (js_keys($old) as $k) if (!in_array((string) $k, $rowIds, true)) $removed++;
    $cnt = fn($s) => count(js_filter($prev, fn($r) => $r['status'] === $s));
    return ['id' => $id, 'label' => $cfg['label'] . ' (ganti semua isi' . ($removed ? ' · ' . $removed . ' dealer dihapus' : '') . ')', 'total' => count($prev), 'newCount' => $cnt('BARU'), 'updateCount' => $cnt('UPDATE'), 'sameCount' => $cnt('SAMA'), 'rows' => array_slice($prev, 0, 100),
        'rejected' => count($v['rejected']), 'keptOld' => count($keepOld), 'rejSample' => array_map(fn($x) => ['alasan' => $x['alasan'], 'solusi' => $x['solusi']], array_slice($v['rejected'], 0, 30))];
}
function attrCommit_($token, $id, $reason, array $s): array {
    $cfg = DEALER_ATTR[$s['type']]; $u = guard_($token, true); $v = $s['data'];
    $heads = array_merge([ATTR_KEY, 'NAMA DEALER'], array_map(fn($b) => $cfg['prefix'] . ' ' . $b, $v['brands'])); $before = readGrid_($cfg['sheet']);
    checkpoint_($u['nik'], 'Bulk ' . ($cfg['label'] ?? $cfg['sheet']) . ' · ' . $reason);
    try {
        $data = [];
        foreach (array_merge($v['rows'], $v['keepOld'] ?? []) as $r) $data[] = array_merge([$r['id'], $r['nama']], array_map(fn($b) => array_key_exists($b, $r['vals']) && $r['vals'][$b] !== null ? $r['vals'][$b] : '', $v['brands']));
        putTable_($cfg['sheet'], $heads, $data);
    } catch (Throwable $e) { if ($before) restoreGrid_($cfg['sheet'], $before); throw $e; }
    audit_($u['nik'], 'MASTER_BULK', $cfg['sheet'] . ' ' . count($v['rows']) . ' ' . $reason);
    prop_delete_('MASTER_BULK_' . $id);
    return ['updated' => count($v['rows'])];
}
