<?php
/**
 * DSM v5 — penyimpanan data besar di MySQL (pengganti file JSON per partisi).
 *
 *  - ST/SO mentah per partisi (jenis × bulan × big region) → tabel dsm_part + dsm_st / dsm_so.
 *    Setiap upload membuat VERSI partisi baru (id baru). Snapshot menunjuk id versinya,
 *    jadi fitur "Pemulihan regional" tetap bisa kembali ke versi lama.
 *    Penunjuk di snapshot:  "P:<id>"  = satu partisi,  "M|<p1>|<p2>|…" = gabungan satu bulan.
 *    Penunjuk lama (id file JSON) tetap terbaca → kompatibel dengan snapshot lama.
 *  - Mutasi stok (ST masuk / SO keluar per tanggal × dealer × SKU) → tabel dsm_move,
 *    diambil per rentang tanggal sesuai kebutuhan halaman (tidak dimuat utuh ke RAM).
 *  - storage_prune_(): bersih-bersih file & versi yang sudah tidak dipakai.
 */

function store_schema_(): void {
    static $done = false; if ($done) return; $done = true;
    $pdo = db_();
    $pdo->exec("CREATE TABLE IF NOT EXISTS dsm_part (id BIGINT NOT NULL AUTO_INCREMENT PRIMARY KEY, jenis CHAR(2) NOT NULL, periode CHAR(7) NOT NULL, region VARCHAR(100) NOT NULL DEFAULT '', baris INT NOT NULL DEFAULT 0, created_ms BIGINT NOT NULL, KEY idx_jpr (jenis, periode, region)) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_bin");
    $pdo->exec("CREATE TABLE IF NOT EXISTS dsm_st (part_id BIGINT NOT NULL, seq INT NOT NULL, tanggal CHAR(10) NOT NULL, badan_usaha VARCHAR(191) NOT NULL DEFAULT '', no_transaksi VARCHAR(191) NOT NULL DEFAULT '', no_sj VARCHAR(191) NOT NULL DEFAULT '', kode_produk VARCHAR(191) NOT NULL DEFAULT '', kode_customer VARCHAR(191) NOT NULL DEFAULT '', nik_sales VARCHAR(191) NOT NULL DEFAULT '', qty INT NOT NULL, amount DECIMAL(20,4) NOT NULL DEFAULT 0, id_baris VARCHAR(191) NOT NULL DEFAULT '', ref_transaksi VARCHAR(191) NOT NULL DEFAULT '', region VARCHAR(100) NOT NULL DEFAULT '', PRIMARY KEY (part_id, seq), KEY idx_cust (kode_customer)) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_bin");
    $pdo->exec("CREATE TABLE IF NOT EXISTS dsm_so (part_id BIGINT NOT NULL, seq INT NOT NULL, tanggal CHAR(10) NOT NULL, kode_customer VARCHAR(191) NOT NULL DEFAULT '', kode_produk VARCHAR(191) NOT NULL DEFAULT '', qty INT NOT NULL, region VARCHAR(100) NOT NULL DEFAULT '', PRIMARY KEY (part_id, seq), KEY idx_cust (kode_customer)) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_bin");
    $pdo->exec("CREATE TABLE IF NOT EXISTS dsm_move (snap VARCHAR(64) NOT NULL, seq INT NOT NULL, tanggal CHAR(10) NOT NULL, region VARCHAR(100) NOT NULL DEFAULT '', kode_customer VARCHAR(191) NOT NULL, kode_produk VARCHAR(191) NOT NULL, in_qty INT NOT NULL DEFAULT 0, out_qty INT NOT NULL DEFAULT 0, PRIMARY KEY (snap, seq), KEY idx_tgl (snap, tanggal), KEY idx_cust (snap, kode_customer)) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_bin");
}

/** Angka dari kolom DECIMAL: bilangan bulat → int (sama seperti hasil PortalCore::number). */
function store_num_($v) {
    if (is_int($v) || is_float($v)) return $v;
    $f = (float) $v;
    return (floor($f) == $f && abs($f) < 9007199254740992) ? (int) $f : $f;
}

// ------------------------------------------------------------------
// Partisi ST / SO
// ------------------------------------------------------------------

/** Simpan satu versi partisi. Mengembalikan penunjuk "P:<id>". */
function partWrite_(string $kind, string $period, string $region, array $rows): string {
    store_schema_(); $pdo = db_();
    if (!in_array($kind, ['ST', 'SO'], true)) fail_('Jenis data tidak valid.');
    $own = !$pdo->inTransaction();
    if ($own) $pdo->beginTransaction();
    try {
        $pdo->prepare('INSERT INTO dsm_part (jenis, periode, region, baris, created_ms) VALUES (?,?,?,?,?)')->execute([$kind, $period, $region, count($rows), now_ms()]);
        $id = (int) $pdo->lastInsertId();
        $cols = $kind === 'ST'
            ? ['part_id', 'seq', 'tanggal', 'badan_usaha', 'no_transaksi', 'no_sj', 'kode_produk', 'kode_customer', 'nik_sales', 'qty', 'amount', 'id_baris', 'ref_transaksi', 'region']
            : ['part_id', 'seq', 'tanggal', 'kode_customer', 'kode_produk', 'qty', 'region'];
        $n = count($cols); $seq = 0;
        foreach (array_chunk(array_values($rows), 800) as $chunk) {
            $vals = [];
            foreach ($chunk as $t) {
                if ($kind === 'ST') array_push($vals, $id, $seq++, (string) $t['date'], text_($t['company'] ?? ''), text_($t['doc'] ?? ''), text_($t['sj'] ?? ''), text_($t['sku'] ?? ''), text_($t['customer'] ?? ''), text_($t['nik'] ?? ''), (int) $t['qty'], (string) ($t['amount'] ?? 0), text_($t['line'] ?? ''), text_($t['ref'] ?? ''), text_($t['region'] ?? ''));
                else array_push($vals, $id, $seq++, (string) $t['date'], text_($t['customer'] ?? ''), text_($t['sku'] ?? ''), (int) $t['qty'], text_($t['region'] ?? ''));
            }
            $ph = implode(',', array_fill(0, count($chunk), '(' . implode(',', array_fill(0, $n, '?')) . ')'));
            $pdo->prepare('INSERT INTO ' . ($kind === 'ST' ? 'dsm_st' : 'dsm_so') . ' (' . implode(',', $cols) . ') VALUES ' . $ph)->execute($vals);
        }
        if ($own) $pdo->commit();
    } catch (Throwable $e) { if ($own && $pdo->inTransaction()) $pdo->rollBack(); throw $e; }
    return 'P:' . $id;
}

/** Baris satu partisi SQL, urutan & bentuk sama persis dengan isi file JSON lama. */
function partRowsSql_(int $id): array {
    store_schema_();
    $st = db_()->prepare('SELECT jenis FROM dsm_part WHERE id = ?'); $st->execute([$id]);
    $kind = $st->fetchColumn();
    if ($kind === false) fail_('Data partisi tidak ditemukan: P:' . $id);
    $out = [];
    if ($kind === 'ST') {
        $q = db_()->prepare('SELECT tanggal, badan_usaha, no_transaksi, no_sj, kode_produk, kode_customer, nik_sales, qty, amount, id_baris, ref_transaksi, region FROM dsm_st WHERE part_id = ? ORDER BY seq');
        $q->execute([$id]);
        while ($r = $q->fetch(PDO::FETCH_NUM)) $out[] = ['date' => $r[0], 'company' => $r[1], 'doc' => $r[2], 'sj' => $r[3], 'sku' => $r[4], 'customer' => $r[5], 'nik' => $r[6], 'qty' => (int) $r[7], 'amount' => store_num_($r[8]), 'line' => $r[9], 'ref' => $r[10], 'region' => $r[11]];
    } else {
        $q = db_()->prepare('SELECT tanggal, kode_customer, kode_produk, qty, region FROM dsm_so WHERE part_id = ? ORDER BY seq');
        $q->execute([$id]);
        while ($r = $q->fetch(PDO::FETCH_NUM)) $out[] = ['date' => $r[0], 'customer' => $r[1], 'sku' => $r[2], 'qty' => (int) $r[3], 'region' => $r[4]];
    }
    return $out;
}

/** Penunjuk satu bulan = gabungan partisi (urutan region sama dengan sebelumnya). */
function monthPointer_(array $entries): string {
    $ids = [];
    foreach ($entries as $e) { $f = (string) ($e['file'] ?? ''); if ($f !== '') $ids[] = $f; }
    return 'M|' . implode('|', $ids);
}

/** Baca baris dari penunjuk apa pun: "P:<id>", "M|…", atau id file JSON lama. */
function dataRows_(string $ref): array {
    $rows = dataRowsUnscoped_($ref);
    return function_exists('tmFilterRows_') ? tmFilterRows_($rows) : $rows;
}
function dataRowsUnscoped_(string $ref): array {
    if (str_starts_with($ref, 'P:')) return partRowsSql_((int) substr($ref, 2));
    if (str_starts_with($ref, 'M|')) {
        $out = [];
        foreach (array_filter(explode('|', substr($ref, 2)), fn($x) => $x !== '') as $one) foreach (dataRowsUnscoped_($one) as $t) $out[] = $t;
        return $out;
    }
    return pubReadJsonRaw_($ref);
}

/**
 * Baris ST/SO dari penunjuk (P:/M|/JSON lama) HANYA untuk kode dealer tertentu, urutan sama dengan dataRows_().
 * Dipakai rincian transaksi satu dealer (apiTransactions): tidak membaca seluruh bulan. $codes = semua kode yang
 * bermuara ke dealer itu (kode induk, alias, kode lama), lihat custCodesFor_().
 */
function dataRowsCustomer_(string $ref, array $codes): array {
    $codes = array_values(array_unique(array_map('strval', $codes)));
    $rows = $codes ? dataRowsCustomerUnscoped_($ref, $codes) : [];
    return function_exists('tmFilterRows_') ? tmFilterRows_($rows) : $rows;
}
function dataRowsCustomerUnscoped_(string $ref, array $codes): array {
    if (str_starts_with($ref, 'M|')) {
        $out = [];
        foreach (array_filter(explode('|', substr($ref, 2)), fn($x) => $x !== '') as $one) foreach (dataRowsCustomerUnscoped_($one, $codes) as $t) $out[] = $t;
        return $out;
    }
    if (!str_starts_with($ref, 'P:')) { $set = array_flip($codes); return array_values(array_filter(pubReadJsonRaw_($ref), fn($t) => isset($set[(string) ($t['customer'] ?? '')]))); }
    store_schema_(); $id = (int) substr($ref, 2);
    $st = db_()->prepare('SELECT jenis FROM dsm_part WHERE id = ?'); $st->execute([$id]); $kind = $st->fetchColumn();
    if ($kind === false) fail_('Data partisi tidak ditemukan: P:' . $id);
    $in = implode(',', array_fill(0, count($codes), '?')); $out = [];
    if ($kind === 'ST') {
        $q = db_()->prepare('SELECT tanggal, badan_usaha, no_transaksi, no_sj, kode_produk, kode_customer, nik_sales, qty, amount, id_baris, ref_transaksi, region FROM dsm_st WHERE part_id = ? AND kode_customer IN (' . $in . ') ORDER BY seq');
        $q->execute(array_merge([$id], $codes));
        while ($r = $q->fetch(PDO::FETCH_NUM)) $out[] = ['date' => $r[0], 'company' => $r[1], 'doc' => $r[2], 'sj' => $r[3], 'sku' => $r[4], 'customer' => $r[5], 'nik' => $r[6], 'qty' => (int) $r[7], 'amount' => store_num_($r[8]), 'line' => $r[9], 'ref' => $r[10], 'region' => $r[11]];
    } else {
        $q = db_()->prepare('SELECT tanggal, kode_customer, kode_produk, qty, region FROM dsm_so WHERE part_id = ? AND kode_customer IN (' . $in . ') ORDER BY seq');
        $q->execute(array_merge([$id], $codes));
        while ($r = $q->fetch(PDO::FETCH_NUM)) $out[] = ['date' => $r[0], 'customer' => $r[1], 'sku' => $r[2], 'qty' => (int) $r[3], 'region' => $r[4]];
    }
    return $out;
}

/** readJson_ tanpa memo, untuk file data lama. */
function pubReadJsonRaw_(string $id) {
    $p = file_path_($id);
    if (!is_file($p)) fail_('File data tidak ditemukan: ' . $id);
    return json_decode(file_get_contents($p), true, 512, JSON_BIGINT_AS_STRING);
}

/** Jumlah baris ST & SO milik satu kode dealer di seluruh histori aktif (untuk cek sebelum edit/hapus dealer). */
function dataCustomerCounts_(array $db, string $uniq): ?array {
    $parts = $db['parts'] ?? null; if (!$parts) return null;
    $ids = ['ST' => [], 'SO' => []];
    foreach (['ST', 'SO'] as $k) foreach ($parts[$k] ?? [] as $m) foreach ($m as $e) {
        $f = (string) ($e['file'] ?? '');
        if (!str_starts_with($f, 'P:')) return null; // masih ada data format lama → pakai cara lama
        $ids[$k][] = (int) substr($f, 2);
    }
    store_schema_(); $out = [];
    foreach (['ST' => 'dsm_st', 'SO' => 'dsm_so'] as $k => $tbl) {
        if (!$ids[$k]) { $out[$k] = 0; continue; }
        $st = db_()->prepare('SELECT COUNT(*) FROM ' . $tbl . ' WHERE kode_customer = ? AND part_id IN (' . implode(',', $ids[$k]) . ')');
        $st->execute([$uniq]); $out[$k] = (int) $st->fetchColumn();
    }
    return $out;
}

// ------------------------------------------------------------------
// Mutasi stok
// ------------------------------------------------------------------

/** Simpan mutasi stok hasil StockCore::build untuk satu snapshot. */
function movesWrite_(string $snap, array $moves): void {
    store_schema_(); $pdo = db_();
    $own = !$pdo->inTransaction(); if ($own) $pdo->beginTransaction();
    try {
        $pdo->prepare('DELETE FROM dsm_move WHERE snap = ?')->execute([$snap]);
        $seq = 0; $size = 5000; $full = null; // 5000 baris × 8 kolom = 40.000 placeholder (< batas 65.535)
        foreach (array_chunk($moves, $size) as $chunk) {
            $vals = [];
            foreach ($chunk as $m) array_push($vals, $snap, $seq++, (string) $m['date'], (string) ($m['region'] ?? ''), (string) $m['customer'], (string) $m['sku'], (int) $m['inQty'], (int) $m['outQty']);
            $sql = 'INSERT INTO dsm_move (snap, seq, tanggal, region, kode_customer, kode_produk, in_qty, out_qty) VALUES ' . implode(',', array_fill(0, count($chunk), '(?,?,?,?,?,?,?,?)'));
            // statement untuk potongan penuh disiapkan sekali saja, tidak di-prepare ulang tiap potongan
            $st = count($chunk) === $size ? ($full ??= $pdo->prepare($sql)) : $pdo->prepare($sql);
            $st->execute($vals);
        }
        if ($own) $pdo->commit();
    } catch (Throwable $e) { if ($own && $pdo->inTransaction()) $pdo->rollBack(); throw $e; }
}

/** Sidik jari isi mutasi stok (urutan + semua kolom). Sama persis = baris dsm_move yang sudah ada boleh dipakai ulang. */
function movesHash_(array $moves): string {
    $h = hash_init('sha256');
    foreach ($moves as $m) hash_update($h, (string) $m['date'] . "\t" . (string) ($m['region'] ?? '') . "\t" . (string) $m['customer'] . "\t" . (string) $m['sku'] . "\t" . (int) $m['inQty'] . "\t" . (int) $m['outQty'] . "\n");
    return count($moves) . ':' . hash_final($h);
}
function movesCount_(string $snap): int {
    store_schema_(); $st = db_()->prepare('SELECT COUNT(*) FROM dsm_move WHERE snap = ?'); $st->execute([$snap]);
    return (int) $st->fetchColumn();
}

/**
 * Simpan mutasi stok untuk snapshot baru. Kalau isinya identik dengan snapshot sebelumnya (mis. publikasi karena
 * tambah/edit user, dealer, target — tanpa perubahan transaksi), baris lama dipakai bersama: tidak ditulis ulang.
 * Mengembalikan ['snap' => id baris dsm_move yang dipakai, 'hash' => sidik jari].
 */
function movesStore_(string $id, array $moves, ?array $prior): array {
    $hash = movesHash_($moves);
    $old = $prior ? movesSnap_($prior) : null;
    if ($old !== null && ($prior['stock']['moveHash'] ?? null) === $hash && movesCount_($old) === count($moves)) return ['snap' => $old, 'hash' => $hash];
    movesWrite_($id, $moves);
    return ['snap' => $id, 'hash' => $hash];
}

/**
 * Bersih-bersih storage dijalankan SETELAH respons terkirim ke browser (PHP-FPM), bukan di tengah request.
 * Tetap memegang kunci publikasi supaya tidak bentrok dengan publikasi lain; kalau sedang ada publikasi, dilewati
 * (akan dikerjakan oleh publikasi berikutnya).
 */
function storage_prune_later_(): void {
    static $queued = false; if ($queued) return; $queued = true;
    register_shutdown_function(function () {
        if (function_exists('fastcgi_finish_request')) @fastcgi_finish_request();
        try {
            $pdo = db_();
            if (!(int) $pdo->query("SELECT GET_LOCK('dsm_publish', 0)")->fetchColumn()) return;
            try { storage_prune_(); } finally { $pdo->query("SELECT RELEASE_LOCK('dsm_publish')"); }
        } catch (Throwable $e) { error_log('[dsm] prune gagal: ' . $e->getMessage()); }
    });
}

/** Snapshot yang mutasinya tersimpan di SQL (bukan di dalam JSON). */
function movesSnap_(array $db): ?string {
    if (isset($db['stock']['moves'])) return null;
    $s = $db['stock']['moveSnap'] ?? null;
    return truthy($s) ? (string) $s : null;
}

/** Saringan region dari coverageView_ (null = semua). */
function movesRegionOk_(array $db, $region): bool {
    $sel = $db['stock']['_sel'] ?? null;
    if ($sel === null) return true;
    return !truthy($region) || isset($sel[(string) $region]);
}

/**
 * Mutasi stok dalam rentang tanggal [from, to] (null = tanpa batas), urutan sama dengan versi lama.
 * $o: customer (string), out (true = hanya baris dengan outQty ≠ 0).
 */
function stockMoves_(array $db, ?string $from, ?string $to, array $o = []): array {
    $rows = stockMovesUnscoped_($db, $from, $to, $o);
    return function_exists('tmFilterRows_') ? tmFilterRows_($rows) : $rows;
}
function stockMovesUnscoped_(array $db, ?string $from, ?string $to, array $o = []): array {
    if (empty($db['stock'])) return [];
    $snap = movesSnap_($db);
    $cust = isset($o['customer']) ? (string) $o['customer'] : null; $outOnly = !empty($o['out']);
    if ($snap === null) { // snapshot lama: mutasi masih di dalam JSON
        $out = [];
        foreach ($db['stock']['moves'] ?? [] as $t) {
            if (($from !== null && strcmp($t['date'], $from) < 0) || ($to !== null && strcmp($t['date'], $to) > 0)) continue;
            if ($cust !== null && (string) $t['customer'] !== $cust) continue;
            if ($outOnly && !truthy($t['outQty'])) continue;
            $out[] = $t;
        }
        return $out;
    }
    $key = $snap . '|' . ($from ?? '') . '|' . ($to ?? '') . '|' . ($cust ?? "\x00") . '|' . ($outOnly ? 1 : 0);
    $all = PortalCore::memo('mvq', $key, function () use ($snap, $from, $to, $cust, $outOnly) {
        store_schema_();
        $w = ['snap = ?']; $a = [$snap];
        if ($from !== null) { $w[] = 'tanggal >= ?'; $a[] = $from; }
        if ($to !== null) { $w[] = 'tanggal <= ?'; $a[] = $to; }
        if ($cust !== null) { $w[] = 'kode_customer = ?'; $a[] = $cust; }
        if ($outOnly) $w[] = 'out_qty <> 0';
        $q = db_()->prepare('SELECT tanggal, region, kode_customer, kode_produk, in_qty, out_qty FROM dsm_move WHERE ' . implode(' AND ', $w) . ' ORDER BY seq');
        $q->execute($a); $out = [];
        while ($r = $q->fetch(PDO::FETCH_NUM)) $out[] = ['date' => $r[0], 'region' => $r[1], 'customer' => $r[2], 'sku' => $r[3], 'inQty' => (int) $r[4], 'outQty' => (int) $r[5]];
        return $out;
    });
    if (($db['stock']['_sel'] ?? null) === null) return $all;
    $out = [];
    foreach ($all as $t) if (movesRegionOk_($db, $t['region'])) $out[] = $t;
    return $out;
}

/**
 * Ringkasan mutasi per dealer × SKU sampai tanggal $asof (untuk DOS), urutan = kemunculan pertama.
 * Hasil: [customer, sku, stock(sejak BASE), out(sejak BASE), sellout(>= $from), early(bool), st(sejak BASE), n(jumlah mutasi sejak BASE)].
 */
function stockBalance_(array $db, string $asof, string $from, ?string $cust = null): array {
    $rows = stockBalanceUnscoped_($db, $asof, $from, $cust);
    return function_exists('tmFilterRows_') ? tmFilterRows_($rows) : $rows;
}
function stockBalanceUnscoped_(array $db, string $asof, string $from, ?string $cust = null): array {
    $snap = movesSnap_($db); $base = StockCore::BASE; $out = [];
    $m0 = max(substr($asof, 0, 8) . '01', $base); // 24 Des 2026: stM / outM = ST dan SO bulan berjalan (tanggal 1 s.d. $asof)
    if ($snap === null) {
        foreach ($db['stock']['moves'] ?? [] as $t) {
            if ($cust !== null && (string) $t['customer'] !== $cust) continue;
            if (strcmp($t['date'], $asof) > 0 || !movesRegionOk_($db, $t['region'] ?? '')) continue;
            $k = $t['customer'] . "\x1f" . $t['sku'];
            if (!isset($out[$k])) $out[$k] = ['customer' => $t['customer'], 'sku' => $t['sku'], 'stock' => 0, 'out' => 0, 'sellout' => 0, 'early' => false, 'st' => 0, 'n' => 0, 'stM' => 0, 'outM' => 0];
            if (strcmp($t['date'], $base) < 0) { if (truthy($t['outQty'])) $out[$k]['early'] = true; continue; }
            $out[$k]['stock'] += $t['inQty'] - $t['outQty']; $out[$k]['st'] += $t['inQty']; $out[$k]['out'] += $t['outQty']; $out[$k]['n']++;
            if (strcmp($t['date'], $from) >= 0) $out[$k]['sellout'] += $t['outQty'];
            if (strcmp($t['date'], $m0) >= 0) { $out[$k]['stM'] += $t['inQty']; $out[$k]['outM'] += $t['outQty']; }
        }
        return array_values($out);
    }
    $sel = $db['stock']['_sel'] ?? null;
    $key = $snap . '|' . $asof . '|' . $from . '|' . ($sel === null ? '*' : md5(implode("\x1f", array_keys($sel)))) . '|' . ($cust ?? "\x00");
    return PortalCore::memo('mvbal', $key, function () use ($snap, $asof, $from, $base, $sel, $m0, $cust) {
        store_schema_();
        /* 27 Des 2026: rekap dihitung sambil membaca baris, bukan GROUP BY. Dengan ratusan ribu mutasi, GROUP BY memakai tabel
           sementara di disk (6-7 detik); cara ini di bawah 1 detik dengan hasil dan urutan (kemunculan pertama) yang sama. $cust = satu dealer saja (popup STOK). */
        $w = 'snap = ? AND tanggal <= ?'; $args = [$snap, $asof];
        if ($cust !== null) { $w .= ' AND kode_customer = ?'; $args[] = $cust; }
        if ($sel !== null) {
            $regs = array_map('strval', array_keys($sel));
            $w .= " AND (region = ''" . ($regs ? ' OR region IN (' . implode(',', array_fill(0, count($regs), '?')) . ')' : '') . ')';
            foreach ($regs as $r) $args[] = $r;
        }
        $pdo = db_(); $buf = defined('PDO::MYSQL_ATTR_USE_BUFFERED_QUERY') && $pdo->getAttribute(PDO::ATTR_DRIVER_NAME) === 'mysql'; $out = []; $q = null;
        if ($buf) $pdo->setAttribute(PDO::MYSQL_ATTR_USE_BUFFERED_QUERY, false); // dibaca mengalir supaya memori tidak menampung seluruh mutasi
        try {
            $q = $pdo->prepare('SELECT kode_customer, kode_produk, tanggal, in_qty, out_qty FROM dsm_move WHERE ' . $w . ' ORDER BY seq'); $q->execute($args);
            while ($r = $q->fetch(PDO::FETCH_NUM)) {
                $k = $r[0] . "\x1f" . $r[1]; $d = (string) $r[2]; $in = (int) $r[3]; $o = (int) $r[4];
                if (!isset($out[$k])) $out[$k] = ['customer' => $r[0], 'sku' => $r[1], 'stock' => 0, 'out' => 0, 'st' => 0, 'early' => false, 'sellout' => 0, 'n' => 0, 'stM' => 0, 'outM' => 0];
                $x = &$out[$k];
                if (strcmp($d, $base) < 0) { if ($o !== 0) $x['early'] = true; unset($x); continue; }
                $x['stock'] += $in - $o; $x['out'] += $o; $x['st'] += $in; $x['n']++;
                if (strcmp($d, $from) >= 0) $x['sellout'] += $o;
                if (strcmp($d, $m0) >= 0) { $x['stM'] += $in; $x['outM'] += $o; }
                unset($x);
            }
        } finally { if ($q) $q->closeCursor(); if ($buf) $pdo->setAttribute(PDO::MYSQL_ATTR_USE_BUFFERED_QUERY, true); }
        return array_values($out);
    });
}

/** Bulan × region yang punya sell out untuk satu brand (peta kelengkapan Admin). */
function stockOutPresence_(array $db, string $brand): array {
    $pres = []; $prod = $db['meta']['products'] ?? [];
    $snap = movesSnap_($db);
    if ($snap === null) {
        foreach ($db['stock']['moves'] ?? [] as $t) {
            if (($t['outQty'] ?? 0) <= 0 || ($prod[$t['sku']]['brand'] ?? null) !== $brand) continue;
            $pres[substr($t['date'], 0, 7) . '|' . ($t['region'] ?? '')] = 1;
        }
        return $pres;
    }
    store_schema_();
    $q = db_()->prepare('SELECT DISTINCT LEFT(tanggal, 7), region, kode_produk FROM dsm_move WHERE snap = ? AND out_qty > 0');
    $q->execute([$snap]);
    while ($r = $q->fetch(PDO::FETCH_NUM)) if (($prod[$r[2]]['brand'] ?? null) === $brand) $pres[$r[0] . '|' . $r[1]] = 1;
    return $pres;
}

// ------------------------------------------------------------------
// Versi snapshot (untuk Pemulihan regional) & bersih-bersih
// ------------------------------------------------------------------

/** Peta partisi milik satu versi snapshot (file kecil pendamping, atau snapshot penuh versi lama). */
function versionParts_(string $version): array {
    $side = $version . '-parts';
    if (preg_match('/^[A-Za-z0-9_.-]{1,190}$/', $side) && is_file(file_path_($side))) return readJson_($side);
    $full = readJson_($version);
    return ['parts' => $full['parts'] ?? []];
}

/**
 * Hapus yang sudah tidak dipakai:
 *  - file JSON di storage/files yang tidak ditunjuk siapa pun (snapshot lama, pratinjau kedaluwarsa, partisi format lama),
 *  - versi partisi SQL yang tidak ditunjuk snapshot yang disimpan,
 *  - mutasi stok snapshot lama, properti login/pratinjau basi.
 * Versi yang tetap bisa dipulihkan: 60 publikasi terakhir (sesuai daftar di Admin).
 */
function storage_prune_(?int $graceMs = null): array {
    $now = now_ms(); $grace = $graceMs ?? 2 * 3600 * 1000; $snapGrace = min($grace, 15 * 60 * 1000); $dir = storage_dir_('files');
    $snapIds = []; foreach (optionalTable_('Version_Log') as $r) { $x = text_($r['SNAPSHOT'] ?? ''); if ($x !== '') $snapIds[$x] = 1; }
    $keep = []; $partKeep = [];
    $props = prop_all_();
    // pratinjau/stage yang basi (> 1 hari) dibuang dari properti
    foreach ($props as $k => $v) {
        if (preg_match('/^(REGION_STAGE_|RESTORE_STAGE_|STATUS_STAGE_|USER_STAGE_|TRANSFER_STAGE_|DEALER_STAGE_|DEALER_UP_|INDUK_BULK_|MASTER_BULK_|CUSTOMER_BULK_|CONTACT_BULK_)/', $k)) {
            $f = @filemtime($dir . '/' . $v . '.json');
            if ($f === false || $now - $f * 1000 > 86400000) { prop_delete_($k); unset($props[$k]); continue; }
        }
        if (str_starts_with($k, 'LOGIN_IP_')) {
            $t = json_decode((string) $v, true);
            if (!is_array($t) || $now - (int) ($t['start'] ?? 0) > 86400000) { prop_delete_($k); unset($props[$k]); continue; }
        }
        if (is_string($v) && preg_match('/^[A-Za-z0-9_.-]{8,200}$/', $v)) $keep[$v] = 1;
    }
    $mark = function ($ref) use (&$keep, &$partKeep, &$mark) {
        $ref = (string) $ref; if ($ref === '') return;
        if (str_starts_with($ref, 'P:')) { $partKeep[(int) substr($ref, 2)] = 1; return; }
        if (str_starts_with($ref, 'M|')) { foreach (explode('|', substr($ref, 2)) as $x) $mark($x); return; }
        $keep[$ref] = 1;
    };
    $markParts = function ($parts) use ($mark) { foreach (['ST', 'SO'] as $k) foreach ((array) ($parts[$k] ?? []) as $m) foreach ((array) $m as $e) $mark($e['file'] ?? ''); };
    // snapshot aktif & sebelumnya: simpan penuh
    $full = [];
    foreach (['ACTIVE', 'PREVIOUS'] as $k) if (!empty($props[$k])) $full[$props[$k]] = 1;
    foreach (array_keys($full) as $fid) { $keep[$fid . '-people'] = 1; $keep[$fid . '-meta'] = 1; } // daftar orang ringan (snapshot_people_)
    // Mutasi stok bisa dipakai bersama beberapa snapshot (movesStore_): simpan baris milik moveSnap tiap snapshot penuh.
    $moveKeep = $full; $moveSafe = true;
    foreach (array_keys($full) as $id) {
        try {
            $s = pubReadJsonRaw_($id); $markParts($s['parts'] ?? []);
            foreach ((array) ($s['raw'] ?? []) as $x) $mark($x); foreach ((array) ($s['so']['raw'] ?? []) as $x) $mark($x);
            $ms = $s['stock']['moveSnap'] ?? null; if (is_string($ms) && $ms !== '') $moveKeep[$ms] = 1;
            unset($s);
        } catch (Throwable $e) { $moveSafe = false; }
    }
    // 60 versi terakhir: cukup file pendamping peta partisi (dibuat dari snapshot penuh bila belum ada)
    $versions = array_slice(optionalTable_('Version_Log'), -60);
    foreach ($versions as $r) {
        $id = text_($r['SNAPSHOT'] ?? ''); if ($id === '' || !preg_match('/^[A-Za-z0-9_.-]{1,180}$/', $id)) continue;
        $side = $id . '-parts'; $keep[$side] = 1;
        try {
            if (!is_file(file_path_($side)) && is_file(file_path_($id))) { $s = pubReadJsonRaw_($id); writeJsonId_($side, ['parts' => $s['parts'] ?? []]); unset($s); }
            if (is_file(file_path_($side))) $markParts(pubReadJsonRaw_($side)['parts'] ?? []);
        } catch (Throwable $e) {}
    }
    // checkpoint: 60 terakhir (sesuai daftar di Admin)
    try {
        $n = 0;
        foreach (array_reverse(optionalTable_('Audit_Log')) as $r) {
            $vals = array_values($r);
            if (($vals[2] ?? '') !== 'CHECKPOINT') continue;
            if (preg_match('/\s(\S+)$/', (string) ($vals[3] ?? ''), $m)) $keep[$m[1]] = 1;
            if (++$n >= 60) break;
        }
    } catch (Throwable $e) {}
    // hapus file yang tidak ditunjuk
    $deleted = 0; $bytes = 0;
    foreach (glob($dir . '/*.json') ?: [] as $f) {
        $id = basename($f, '.json');
        if (isset($keep[$id]) || isset($full[$id])) continue;
        if ($now - (int) @filemtime($f) * 1000 < (isset($snapIds[$id]) ? $snapGrace : $grace)) continue;
        $bytes += (int) @filesize($f); if (@unlink($f)) $deleted++;
    }
    // versi partisi SQL & mutasi stok
    store_schema_(); $pdo = db_(); $parts = 0;
    $old = $pdo->query('SELECT id FROM dsm_part WHERE created_ms < ' . (int) ($now - $grace))->fetchAll(PDO::FETCH_COLUMN);
    $drop = array_values(array_filter(array_map('intval', $old), fn($id) => !isset($partKeep[$id])));
    foreach (array_chunk($drop, 500) as $ch) {
        $in = implode(',', $ch);
        $pdo->exec('DELETE FROM dsm_st WHERE part_id IN (' . $in . ')'); $pdo->exec('DELETE FROM dsm_so WHERE part_id IN (' . $in . ')'); $pdo->exec('DELETE FROM dsm_part WHERE id IN (' . $in . ')');
        $parts += count($ch);
    }
    // Snapshot penuh gagal dibaca = tidak tahu mutasi mana yang dipakai; jangan hapus apa pun kali ini.
    $snaps = array_map('strval', array_keys($moveKeep));
    if ($moveSafe) $pdo->prepare('DELETE FROM dsm_move WHERE snap NOT IN (' . implode(',', array_fill(0, max(1, count($snaps)), '?')) . ')')->execute($snaps ?: ['-']);
    return ['files' => $deleted, 'mb' => round($bytes / 1048576, 1), 'parts' => $parts];
}
