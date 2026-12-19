<?php
/**
 * Generator Sell Thru (Admin > Data Harian). 2026-12-05.
 * Raw data diproses di browser dan tidak dikirim ke server. Server hanya:
 *  - mengirim master dari database (dealer SEMUA region, produk, brand) untuk Admin / Super Admin;
 *  - menyimpan setelan bersama + SALES PERSON → NIK sebagai FILE di storage/generator (bukan database).
 */

/** Kolom dealer yang dipakai generator. Kontak (HP, alamat, PIC) sengaja tidak dikirim. */
const GEN_CUST_COLS = ['ID_DEALER', 'KODE CUSTOMER', 'NAMA INDUK CUSTOMER', 'NAMA CUSTOMER', 'KOTA', 'REGION', 'SUB REGION', 'NIK SALES'];
const GEN_SECTIONS = ['set', 'preset', 'dec', 'sales'];

/** Daftar REGION resmi: dari SETELAN generator, atau bawaan. */
function genRegions_(): array {
    $s = (string) (genStoreRead_()['set']['data']['regions'] ?? '');
    if (trim($s) === '') $s = 'GROSS NAS, JABODETABEK, JAWA BARAT, JAWA TENGAH, JAWA TIMUR, KALIMANTAN, ONLINE TECNO, SULAWESI SELATAN, SULAWESI TENGAH, SULAWESI UTARA, SUMATERA BAG. SELATAN, SUMATERA BAG. TENGAH, SUMATERA BAG. UTARA';
    return array_values(array_filter(array_map(fn($x) => js_upper(trim($x)), explode(',', $s))));
}
function genFile_(): string { return storage_dir_('generator') . '/setelan.json'; }
function genStoreRead_(): array {
    $f = genFile_(); $x = [];
    if (is_file($f)) {
        $x = json_decode((string) file_get_contents($f), true);
        if (!is_array($x)) fail_('File setelan generator rusak. Hubungi Super Admin (storage/generator/setelan.json).');
    }
    $out = [];
    foreach (GEN_SECTIONS as $k) $out[$k] = ['ver' => (int) ($x[$k]['ver'] ?? 0), 'data' => $x[$k]['data'] ?? null, 'by' => (string) ($x[$k]['by'] ?? ''), 'at' => (string) ($x[$k]['at'] ?? '')];
    return $out;
}

function genPick_(array $heads, array $rows, array $want): array {
    $idx = [];
    foreach ($want as $h) { $i = array_search($h, $heads, true); if ($i !== false) $idx[$h] = $i; }
    $out = [array_keys($idx)];
    foreach ($rows as $r) {
        if (!row_has_value_($r)) continue;
        $out[] = array_map(fn($i) => (string) ($r[$i] ?? ''), array_values($idx));
    }
    return $out;
}

function genOwners_(): array {
    /* 19 Des 2026: riwayat pemegang per brand (dealer => BRAND => [[from,to,nik],...]) supaya Generator mencocokkan pemegang PADA TANGGAL TRANSAKSI, bukan pemegang hari ini. */
    $out = [];
    foreach (dbaIndex_() as $dealer => $byBrand) foreach ($byBrand as $brand => $list) foreach ($list as $r) {
        if (($r['status'] ?? 'ACTIVE') !== 'ACTIVE') continue;
        $out[(string) $dealer][js_upper((string) $brand)][] = [(string) $r['from'], (string) ($r['to'] ?? ''), (string) $r['nik']];
    }
    return $out;
}

function apiGenData($token) {
    $u = adminGuard_($token);
    $meta = meta_();
    $names = []; foreach ($meta['people'] ?? [] as $p) $names[(string) $p['nik']] = (string) ($p['nama'] ?? '');

    $g = readGrid_('Master_Customer'); if (!$g) fail_('Master_Customer tidak ditemukan.');
    $cust = genPick_(array_map('text_', array_shift($g)), $g, GEN_CUST_COLS);
    $iNik = array_search('NIK SALES', $cust[0], true); if ($iNik === false) fail_('Kolom NIK SALES tidak ada di Master_Customer.');
    foreach ($cust as $n => &$r) array_splice($r, $iNik + 1, 0, [$n === 0 ? 'NAMA SALES' : ($names[trim($r[$iNik])] ?? '')]);
    unset($r);

    ensureProductStatus_();
    $g = readGrid_('Master_Product'); if (!$g) fail_('Master_Product tidak ditemukan.');
    $prod = genPick_(array_map('text_', array_shift($g)), $g, ['KODE BARANG', 'NAMA BARANG', 'BRAND', 'KATEGORI PRODUK', 'TYPE', 'STATUS']);

    $brand = [['BRAND', 'BRAND_UTAMA', 'AKTIF']];
    if (sheet_exists_('Product_Rules')) {
        $g = readGrid_('Product_Rules');
        if ($g) $brand = genPick_(array_map('text_', array_shift($g)), $g, ['BRAND', 'BRAND_UTAMA', 'AKTIF']);
    }

    return [
        'sheets' => ['Master_Customer' => $cust, 'Master_Product' => $prod, 'Master_Brand' => $brand],
        'niks' => array_values(array_map('strval', array_keys($names))),
        'people' => array_values(array_map(function ($p) { // [nik, nama, region, sub region]
            $sub = (string) ($p['portfolio'] ?? '') !== '' ? (string) $p['portfolio'] : (string) ($p['region'] ?? '');
            return [(string) $p['nik'], (string) ($p['nama'] ?? ''), (string) ($p['wilayah'] ?? '') !== '' ? (string) $p['wilayah'] : $sub, $sub];
        }, $meta['people'] ?? [])),
        'owners' => genOwners_(), // dealer => [BRAND => [[from,to,nik]]] riwayat pemegang per brand
        'store' => genStoreRead_(),
        'at' => gmdate('c'),
        'user' => (string) ($u['nama'] ?? $u['nik']),
    ];
}

/** Validasi isi per bagian; mengembalikan data yang sudah dirapikan. */
function genClean_(string $section, $data, $old) {
    if (!is_array($data)) fail_('Data setelan tidak valid.');
    if ($section !== 'sales') return $data;
    // SALES PERSON → NIK: baris [nama, nik, region]. Hanya tambah / ubah, tidak pernah menghapus.
    $map = [];
    foreach (is_array($old) ? $old : [] as $r) $map[(string) $r[0]] = $r;
    foreach ($data as $r) {
        if (!is_array($r)) fail_('Baris sales person tidak valid.');
        $name = mb_strtoupper(trim(preg_replace('/\s+/', ' ', (string) ($r[0] ?? ''))));
        if ($name === '' || $name === '-') continue;
        if (mb_strlen($name) > 150) fail_('Nama sales person terlalu panjang.');
        $map[$name] = [$name, trim((string) ($r[1] ?? '')), mb_strtoupper(trim((string) ($r[2] ?? '')))];
    }
    if (count($map) > 20000) fail_('Sales person terlalu banyak.');
    return array_values($map);
}

function apiGenSave($token, $section = null, $data = null, $ver = 0) {
    $u = adminGuard_($token);
    $section = (string) $section;
    if (!in_array($section, GEN_SECTIONS, true)) fail_('Bagian setelan tidak dikenal.');
    if (strlen((string) json_encode($data)) > 3 * 1024 * 1024) fail_('Setelan terlalu besar.');
    return with_lock_named_('dsm_generator', function () use ($u, $section, $data, $ver) {
        $store = genStoreRead_();
        if ((int) $ver !== $store[$section]['ver']) fail_('Setelan sudah diubah ' . ($store[$section]['by'] ?: 'Admin lain') . '. Muat ulang master dulu, lalu ulangi perubahan lu.');
        $clean = genClean_($section, $data, $store[$section]['data']);
        $store[$section] = ['ver' => $store[$section]['ver'] + 1, 'data' => $clean, 'by' => (string) ($u['nama'] ?? $u['nik']), 'at' => gmdate('c')];
        $f = genFile_(); $tmp = $f . '.' . bin2hex(random_bytes(4)) . '.tmp';
        $json = json_encode($store, JSON_UNESCAPED_UNICODE);
        if ($json === false || file_put_contents($tmp, $json) === false || !rename($tmp, $f)) { @unlink($tmp); fail_('Gagal menyimpan setelan di server (cek izin folder storage).'); }
        if ($section !== 'dec') audit_($u['nik'], 'GENERATOR_SETTING', $section);
        return $store[$section];
    });
}

/**
 * Region & brand tiap baris ST menurut aturan yang SAMA dengan Upload Regional (RegionCore::route, importBrand_),
 * supaya ceklis yang diisi otomatis tidak ditolak "di luar pilihan".
 * $pairs: [[KODE CUSTOMER, NIK SALES, tanggal awal, tanggal akhir], ...]; $skus: [kode produk, ...].
 */
function apiGenScope($token, $pairs = null, $skus = null) {
    adminGuard_($token);
    if (!is_array($pairs) || !is_array($skus) || count($pairs) > 60000 || count($skus) > 20000) fail_('Data ringkasan tidak valid.');
    $db = snapshot_(); $meta = meta_();
    $shell = ['meta' => $meta, 'routing' => RegionCore::routing($meta, [], $db['routing'] ?? null)];
    $outPairs = [];
    foreach ($pairs as $p) {
        $t = ['customer' => text_($p[0] ?? null), 'nik' => text_($p[1] ?? null)]; $regs = [];
        foreach (array_unique([(string) ($p[2] ?? ''), (string) ($p[3] ?? '')]) as $d) $regs[] = (string) (RegionCore::route($shell, $t + ['date' => $d], 'ST') ?? '');
        $outPairs[] = array_values(array_unique($regs));
    }
    $outSkus = array_map(fn($k) => importBrand_(['sku' => text_($k)], $meta, 'ST'), array_values($skus));
    return ['pairs' => $outPairs, 'skus' => $outSkus, 'brands' => array_values(importBrandList_($meta))];
}
