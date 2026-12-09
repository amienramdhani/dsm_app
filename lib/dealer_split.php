<?php
/**
 * PISAHKAN TOKO DARI INDUK (9 Des 2026).
 * Satu toko (KODE_UNIQ_CUSTOMER) keluar dari induknya dan menjadi dealer sendiri.
 * - Transaksi tidak ditulis ulang (disimpan per kode toko); setelah publish dihitung ke induk barunya.
 * - Data per induk (PIC per brand, riwayat default, grade, promotor, tutup) DISALIN ke induk baru supaya histori kepemilikan tetap utuh.
 * - Opsional: sales baru untuk dealer hasil pisah mulai tanggal tertentu.
 * - Simpan dulu, publikasi lewat antrean (standar Bro Ary 9 Des 2026).
 * Region tidak diubah di sini: setelah publikasi selesai, pakai Koreksi Region pada dealer hasil pisah.
 */
require_once __DIR__ . '/dealer.php';

/** Rencana murni: kode induk baru tiap baris Master_Customer. */
function dsPlan_(array $rows, string $uniq, string $newInduk, string $restInduk): array {
    $self = null; foreach ($rows as $r) if (mcUniq_($r) === $uniq) { $self = $r; break; }
    if (!$self) fail_('Toko ' . $uniq . ' tidak ditemukan.');
    $k = text_($self['KODE CUSTOMER'] ?? '');
    $sib = array_values(array_filter($rows, fn($r) => text_($r['KODE CUSTOMER'] ?? '') === $k && mcUniq_($r) !== $uniq));
    if (!$sib) fail_('Induk ' . $k . ' hanya punya 1 toko, tidak ada yang perlu dipisah.');
    if ($newInduk === '') $newInduk = $uniq;
    $rest = $newInduk === $k ? ($restInduk !== '' ? $restInduk : mcUniq_($sib[0])) : $k;
    if ($rest === $newInduk) fail_('Kode induk dealer hasil pisah dan sisa toko tidak boleh sama.');
    foreach ([$newInduk, $rest] as $code) {
        if (!preg_match('/^[A-Za-z0-9._\-\/]{1,60}$/', $code)) fail_('Kode induk ' . $code . ' tidak valid.');
        if ($code === $k) continue;
        foreach ($rows as $r) if (text_($r['KODE CUSTOMER'] ?? '') === $code) fail_('Kode induk ' . $code . ' sudah dipakai dealer lain.');
    }
    return ['old' => $k, 'new' => $newInduk, 'rest' => $rest, 'self' => $self, 'restToko' => array_map('mcUniq_', $sib)];
}

/** Salin baris berkunci induk lama ke kode baru (murni). $copyTo = kode yang BELUM punya data (yang bukan $old). */
function dsCopyKeyed_(array $rows, string $col, string $old, string $copyTo): array {
    $add = []; foreach ($rows as $r) if (text_($r[$col] ?? '') === $old) { $r[$col] = $copyTo; $add[] = $r; }
    return array_merge($rows, $add);
}

function dsGuard_($token): array { $db = snapshot_(); $u = adminGuard_($token, $db); if ($u['role'] !== 'SUPER ADMIN') fail_('Pisahkan toko dari induk hanya untuk Super Admin.'); return [$db, $u]; }

function apiDealerSplitPreview($token, $uniq, $opt = null) {
    [$db, $u] = dsGuard_($token); $opt = is_array($opt) ? $opt : []; $g = mcGrid_();
    $pl = dsPlan_($g['rows'], text_($uniq), text_($opt['newInduk'] ?? ''), text_($opt['restInduk'] ?? ''));
    $tx = dealerTxCount_($db, $pl['old'], text_($uniq));
    return ['old' => $pl['old'], 'new' => $pl['new'], 'rest' => $pl['rest'], 'restToko' => $pl['restToko'], 'tx' => $tx['uniq'], 'nik' => text_($pl['self']['NIK SALES'] ?? ''),
            'nama' => js_or(text_($pl['self']['NAMA CUSTOMER'] ?? ''), text_($pl['self']['NAMA INDUK CUSTOMER'] ?? '')), 'queue' => function_exists('pqQueue_') ? count(pqQueue_()) : 0];
}

function apiDealerSplitSave($token, $uniq, $opt = null, $reason = null) {
    $reason = text_($reason); if (mb_strlen($reason) < 5) fail_('Isi alasan minimal 5 karakter.');
    return with_lock_(function () use ($token, $uniq, $opt, $reason) {
        [$db, $u] = dsGuard_($token); $opt = is_array($opt) ? $opt : []; $uniq = text_($uniq); $g = mcGrid_();
        $pl = dsPlan_($g['rows'], $uniq, text_($opt['newInduk'] ?? ''), text_($opt['restInduk'] ?? ''));
        $name = js_or(text_($opt['namaInduk'] ?? ''), js_or(text_($pl['self']['NAMA CUSTOMER'] ?? ''), $uniq));
        $nik = text_($opt['nik'] ?? ''); $date = $nik !== '' ? PortalCore::iso($opt['date'] ?? jkt_date('Y-m-d')) : '';
        if ($nik !== '') { $p = PortalCore::person($db['meta']['people'], $nik); if (!$p || !truthy($p['sales'] ?? null)) fail_('Sales ' . $nik . ' tidak valid.'); if (!$date || strcmp($date, jkt_date('Y-m-d')) > 0) fail_('Tanggal sales baru harus hari ini atau sebelumnya.'); }
        // "pemilik" data lama = kode yang tetap memakai $old; yang lain mendapat salinan.
        $copyTo = $pl['new'] === $pl['old'] ? $pl['rest'] : $pl['new'];
        $keyed = array_merge(INDUK_KEYED, [['sheet' => 'Dealer_Region', 'col' => 'KODE CUSTOMER']]);
        $sheets = array_merge(['Master_Customer'], array_map(fn($c) => $c['sheet'], $keyed)); $before = sheets_before_($sheets);
        $label = 'Pisahkan toko ' . $uniq . ' dari induk ' . $pl['old'] . ' → induk ' . $pl['new'] . ($pl['rest'] !== $pl['old'] ? ' (sisa toko → ' . $pl['rest'] . ')' : '');
        checkpoint_($u['nik'], $label . ' · ' . $reason);
        try {
            foreach ($g['rows'] as &$r) {
                if (text_($r['KODE CUSTOMER'] ?? '') !== $pl['old']) continue;
                if (mcUniq_($r) === $uniq) { $r['KODE CUSTOMER'] = $pl['new']; $r['NAMA INDUK CUSTOMER'] = $name; if ($nik !== '') $r['NIK SALES'] = $nik; }
                else $r['KODE CUSTOMER'] = $pl['rest'];
            } unset($r);
            mcPut_($g);
            foreach ($keyed as $c) {
                if (!sheet_exists_($c['sheet'])) continue;
                $gg = readGrid_($c['sheet']); if (!$gg || count($gg) < 2) continue;
                $heads = array_map('text_', $gg[0]); $rows = [];
                foreach (array_slice($gg, 1) as $x) { if (!row_has_value_($x)) continue; $o = []; foreach ($heads as $i => $h) $o[$h] = $x[$i] ?? ''; $rows[] = $o; }
                $rows = dsCopyKeyed_($rows, $c['col'], $pl['old'], $copyTo);
                // bila kode lama tidak dipakai lagi oleh siapa pun (dealer hasil pisah DAN sisa toko pindah kode), pindahkan baris lama ke sisa toko
                if ($pl['new'] !== $pl['old'] && $pl['rest'] !== $pl['old']) foreach ($rows as &$x) if (text_($x[$c['col']] ?? '') === $pl['old']) $x[$c['col']] = $pl['rest']; unset($x);
                putTable_($c['sheet'], $heads, array_map(fn($x) => array_map(fn($h) => $x[$h] ?? '', $heads), $rows));
            }
            if ($nik !== '') {
                $db2 = $db; snapshot_forget_(); // PIC per brand dealer baru mulai $date (histori sebelum tanggal itu tetap salinan induk lama)
                $db2['meta']['customers'][$pl['new']] = $db['meta']['customers'][$pl['old']] ?? ['nik' => $nik];
                if (function_exists('dbaTrust_')) dbaTrust_([$nik]);
                foreach (dbaPrimaryBrands_() as $b) dbaSet_($db2, $u, $pl['new'], $b, $nik, $date, 'Pisah toko · ' . $reason, 'SPLIT', false, true);
                $hist = transferDefaultHistory_(optionalTable_('Dealer_Assignment_History'), $pl['new'], $nik, $date, 'Pisah toko · ' . $reason, text_($pl['self']['NIK SALES'] ?? ''), $u['nik'], iso_now());
                putTable_('Dealer_Assignment_History', ASSIGNMENT_HEADERS, array_map(fn($r) => array_map(fn($h) => $r[$h] ?? '', ASSIGNMENT_HEADERS), $hist));
            }
            $meta = meta_(); validateConfigChange_($db, $meta);
        } catch (Throwable $e) { sheets_restore_($before); throw $e; }
        // Standar: simpan dulu, publikasi di belakang (antrean). Kegagalan publikasi tidak membatalkan data yang sudah tersimpan.
        $queued = false;
        try { $res = publish_($meta, $db['raw'], $db['coverage'], $u['nik'], 'SPLIT ' . $label . ' · ' . $reason); $queued = is_array($res) && !empty($res['queued']); }
        catch (Throwable $e) { error_log('[dsm] publish pisah toko: ' . $e->getMessage()); $queued = true; if (function_exists('pqAdd_')) pqAdd_(['kind' => 'master', 'label' => 'Pisah toko ' . $uniq, 'nik' => $u['nik'], 'nama' => $u['nama'] ?? $u['nik']]); }
        if (function_exists('undoRegister_')) undoRegister_('TRANSFER', $label, $u, $before, ['published' => !$queued, 'date' => jkt_date('Y-m-d'), 'reason' => $reason]);
        audit_($u['nik'], 'DEALER_SPLIT', $label . ($nik !== '' ? ' · sales ' . $nik . ' mulai ' . $date : '') . ' · ' . $reason);
        return ['ok' => true, 'new' => $pl['new'], 'rest' => $pl['rest'], 'queued' => $queued, 'label' => $label];
    });
}
