<?php
/* 2026-12-01 Koreksi region dealer salah input (berlaku mundur) — khusus SUPER ADMIN.
 * Mockup: doc/mockup/2026-12-01/dsm-koreksi-region-mundur.html
 * Beda dengan "pindah region" (apiDealerRegionSave, minimal setelah data terpublikasi):
 * di sini baris ST/SO dealer pada bulan yang TIDAK dikunci dipindah ke partisi region baru,
 * lalu dipublish ulang. Bulan yang dikunci (Period_Locks) tidak disentuh. */

function rfLocked_(): array {
    /* Gagal baca Kunci periode → batalkan (jangan anggap tidak ada bulan terkunci). */
    $o = [];
    try {
        $g = readGrid_('Period_Locks');
        if (!$g) fail_('Tabel Kunci periode (Period_Locks) tidak ditemukan.');
        $h = array_map('text_', $g[0] ?? []);
        if (!in_array('PERIODE', $h, true) || !in_array('TERKUNCI', $h, true)) fail_('Struktur Period_Locks tidak valid (kolom PERIODE/TERKUNCI).');
        $rows = table_('Period_Locks');
    } catch (Throwable $e) { fail_('Kunci periode tidak bisa dibaca, koreksi dibatalkan: ' . $e->getMessage()); }
    foreach ($rows as $r) if (truthy($r['TERKUNCI'] ?? null) && ($r['TERKUNCI'] ?? null) !== 'FALSE') $o[(string) $r['PERIODE']] = 1;
    return $o;
}

/** Siapkan: validasi + daftar bulan & baris yang akan dipindah. */
function rfPlan_(array $db, array $a): array {
    // 9 Des 2026: perubahan master (mis. pisah toko) yang belum terpublikasi membuat pengelompokan induk di snapshot masih lama → koreksi bisa ikut memindahkan toko lain.
    if (function_exists('pqQueue_') && pqQueue_()) fail_('Masih ada publikasi dalam antrean. Tunggu sampai selesai (Admin › Data Harian › Publikasi Data), lalu ulangi koreksi region.');
    $id = text_($a['dealer'] ?? null); $big = text_($a['big'] ?? null); $date = PortalCore::iso($a['date'] ?? null);
    if ($id === '' || !isset($db['meta']['customers'][$id])) fail_('Dealer ' . $id . ' tidak ditemukan.');
    $bigs = array_map('js_upper', $db['meta']['regionList'] ?? []);
    if (!in_array(js_upper($big), $bigs, true)) fail_('Region ' . $big . ' tidak ada di Region Map.');
    if (!truthy($date)) fail_('Tanggal berlaku wajib (YYYY-MM-DD).');
    $base = substr(StockCore::BASE, 0, 10);
    if (strcmp($date, $base) < 0) fail_('Tanggal paling awal ' . $base . ' (data pertama).');
    if (empty($db['parts'])) fail_('Data partisi belum tersedia.');
    $cu = custInduk_($db['meta'], $id);
    $match = function ($t) use ($db, $id, $cu) { $c = text_($t['customer'] ?? null); return $c === $id || custInduk_($db['meta'], $c) === $cu; };
    $locked = rfLocked_(); $from = substr($date, 0, 7); $months = []; $moves = [];
    foreach (['ST', 'SO'] as $kind) {
        foreach ($db['parts'][$kind] ?? [] as $p => $regs) {
            $p = (string) $p; if (strcmp($p, $from) < 0) continue;
            $months[$p] = $months[$p] ?? ['period' => $p, 'locked' => isset($locked[$p]), 'st' => 0, 'so' => 0, 'amount' => 0, 'from' => []];
            foreach ($regs as $r => $e) {
                if (js_upper((string) $r) === js_upper($big) || empty($e['file'])) continue;
                $hit = 0;
                foreach (dataRowsUnscoped_((string) $e['file']) as $t) {
                    if (!$match($t) || strcmp((string) $t['date'], $date) < 0) continue;
                    $hit++;
                    if ($kind === 'ST') { $months[$p]['st'] += (int) $t['qty']; $months[$p]['amount'] += (float) ($t['amount'] ?? 0); } else $months[$p]['so'] += (int) $t['qty'];
                }
                if ($hit) { $months[$p]['from'][(string) $r] = 1; if (!isset($locked[$p])) $moves[] = [$kind, $p, (string) $r]; }
            }
        }
    }
    ksort($months);
    $list = array_values(array_filter($months, fn($m) => $m['st'] || $m['so']));
    foreach ($list as &$m) $m['from'] = array_keys($m['from']); unset($m);
    $now = text_(RegionCore::route($db, ['customer' => $id, 'date' => $date, 'nik' => $db['meta']['customers'][$id]['nik'] ?? ''], 'ST'));
    $toko = []; foreach ($db['meta']['customers'] as $k => $cc) if (custInduk_($db['meta'], (string) $k) === $cu) $toko[] = ['kode' => (string) $k, 'nama' => text_($cc['nama'] ?? $cc['name'] ?? '')];
    return ['dealer' => $id, 'induk' => $cu, 'toko' => $toko, 'big' => $big, 'date' => $date, 'now' => $now, 'months' => $list, 'moves' => $moves, 'match' => $match];
}

/** Pratinjau (tanpa menyimpan). */
function apiDealerRegionFixPreview($token, $a) {
    $c = drSuper_($token); $pl = rfPlan_($c['db'], is_array($a) ? $a : []);
    unset($pl['match'], $pl['moves']);
    return $pl;
}

/** Simpan koreksi: pindah baris bulan tidak dikunci + catat Dealer_Region mulai tanggal itu + publish. */
function apiDealerRegionFixSave($token, $a, $reason) {
    if ((new ReflectionFunction('validateConfigChange_'))->getNumberOfParameters() < 3) fail_('Server belum lengkap: lib/publish.php masih versi lama (validateConfigChange_ belum menerima izin mapping mundur). Pasang lib/publish.php terbaru.');
    $reason = text_($reason); if (mb_strlen($reason) < 5) fail_('Isi alasan minimal 5 karakter.');
    @ini_set('memory_limit', '2560M');
    /* 2026-12-02 proses berat (baca semua partisi + publish penuh) bisa > batas waktu nginx (504).
     * Cek cepat dulu, balas "diproses", lalu kerjakan di belakang layar; UI memantau lewat apiDealerRegionFixStatus. */
    $c0 = drSuper_($token); $a = is_array($a) ? $a : [];
    $job = json_decode((string) (prop_get_('REGION_FIX_JOB') ?? ''), true);
    if (is_array($job) && ($job['state'] ?? '') === 'RUN' && (time() - (int) ($job['at'] ?? 0)) < 1200) fail_('Masih ada koreksi region yang sedang diproses (' . ($job['dealer'] ?? '') . '). Tunggu selesai dulu.');
    rfLocked_(); // gagal baca kunci periode → batal sebelum mulai
    $jobId = uuid_();
    prop_set_('REGION_FIX_JOB', json_encode(['id' => $jobId, 'state' => 'RUN', 'dealer' => text_($a['dealer'] ?? ''), 'by' => $c0['u']['nik'], 'at' => time(), 'msg' => 'Sedang diproses…']));
    if (function_exists('fastcgi_finish_request')) {
        echo json_encode(['ok' => true, 'result' => ['ok' => true, 'background' => true, 'job' => $jobId, 'msg' => 'Koreksi sedang diproses di server (bisa 1–5 menit).']]);
        @session_write_close(); fastcgi_finish_request(); $GLOBALS['DSM_PUBLISH_BG'] = true;
    }
    ignore_user_abort(true); @set_time_limit(1800);
    try { $r = rfDoSave_($token, $a, $reason); prop_set_('REGION_FIX_JOB', json_encode(['id' => $jobId, 'state' => 'DONE', 'dealer' => text_($a['dealer'] ?? ''), 'at' => time(), 'msg' => $r['msg'] . (!empty($r['queued']) ? ' · publish dalam antrean' : '')])); return $r; }
    catch (Throwable $e) { prop_set_('REGION_FIX_JOB', json_encode(['id' => $jobId, 'state' => 'FAIL', 'dealer' => text_($a['dealer'] ?? ''), 'at' => time(), 'msg' => $e->getMessage()])); throw $e; }
}

/** Status proses koreksi region di belakang layar. */
function apiDealerRegionFixStatus($token, $id = null) {
    drSuper_($token);
    $job = json_decode((string) (prop_get_('REGION_FIX_JOB') ?? ''), true);
    if (!is_array($job) || ($id && ($job['id'] ?? '') !== $id)) return ['state' => 'NONE'];
    if (($job['state'] ?? '') === 'RUN' && time() - (int) ($job['at'] ?? 0) > 1200) $job['state'] = 'STALE';
    return $job;
}

function rfDoSave_($token, $a, $reason) {
    return with_lock_(function () use ($token, $a, $reason) {
        $c = drSuper_($token); $db = $c['db']; $a = is_array($a) ? $a : [];
        $pl = rfPlan_($db, $a); $big = $pl['big']; $match = $pl['match'];
        $bigKey = null; foreach (RegionCore::regions($db['meta']) as $r) if (js_upper($r) === js_upper($big)) $bigKey = $r;
        if ($bigKey === null) fail_('Region ' . $big . ' tidak ada di Region Map.');
        $nMonths = count(array_filter($pl['months'], fn($m) => !$m['locked']));
        $nLocked = count(array_filter($pl['months'], fn($m) => $m['locked']));
        $kind = js_upper(text_($a['kind'] ?? 'KOREKSI')) === 'PINDAH' ? 'PINDAH REGION (MUNDUR) ' : 'KOREKSI REGION ';
        $msg = $kind . $pl['dealer'] . ': ' . ($pl['now'] ?: '-') . ' → ' . $big . ' mulai ' . $pl['date'] . ' (' . $nMonths . ' bulan dihitung ulang' . ($nLocked ? ', ' . $nLocked . ' bulan dikunci tidak diubah' : '') . ')';
        checkpoint_($c['u']['nik'], $msg . ' · ' . $reason);
        $before = readGrid_('Dealer_Region');
        try {
            $parts = $db['parts'];
            $grouped = [];
            foreach ($pl['moves'] as [$kind, $p, $r]) $grouped[$kind][$p][] = $r;
            foreach ($grouped as $kind => $byP) foreach ($byP as $p => $regs) {
                $moved = [];
                foreach (array_unique($regs) as $r) {
                    $keep = [];
                    foreach (dataRowsUnscoped_((string) $parts[$kind][$p][$r]['file']) as $t) {
                        if ($match($t) && strcmp((string) $t['date'], $pl['date']) >= 0) { $t['region'] = $bigKey; $moved[] = $t; } else $keep[] = $t;
                    }
                    $parts[$kind][$p][$r]['file'] = partWrite_($kind, (string) $p, (string) $r, $keep);
                }
                $tgt = $parts[$kind][$p][$bigKey] ?? null;
                $cur = ($tgt && !empty($tgt['file'])) ? dataRowsUnscoped_((string) $tgt['file']) : [];
                $parts[$kind][$p][$bigKey] = ['file' => partWrite_($kind, (string) $p, (string) $bigKey, array_merge($cur, $moved)), 'cutoff' => $tgt['cutoff'] ?? PortalCore::end($p)];
            }
            // Routing ke depan & bulan baru: Dealer_Region mulai tanggal koreksi (hapus entri lain dealer ini yang lebih baru/sama).
            $g = dealerRegionGrid_(); // riwayat lama tidak dihapus (aturan validateConfigChange_), cukup tambah entri koreksi
            $g['rows'][] = ['KODE CUSTOMER' => $pl['dealer'], 'WILAYAH' => $big, 'BERLAKU_MULAI' => $pl['date'], 'CATATAN' => 'KOREKSI · ' . $reason, 'UPDATED_BY' => $c['u']['nik'], 'UPDATED_AT' => iso_now()];
            dealerRegionWrite_($g);
            $dealer = $pl['dealer']; $fixDate = $pl['date'];
            $meta = meta_(); validateConfigChange_($db, $meta, fn($r) => $r['customer'] === $dealer && $r['from'] === $fixDate && js_upper($r['region']) === js_upper($big));
        } catch (Throwable $e) { if ($before) restoreGrid_('Dealer_Region', $before); throw $e; }
        /* Publish di luar blok rollback Dealer_Region: kalau gagal setelah snapshot aktif berganti, tabel tidak dibalik sepihak.
         * Pemulihan lewat titik pemulihan (checkpoint) yang dibuat di atas. */
        $res = null;
        try { $res = publish_($meta, $db['raw'], $db['coverage'], $c['u']['nik'], $msg . ' · ' . $reason, null, $parts); }
        catch (Throwable $e) {
            /* tiga keadaan: TERBUKTI belum berganti → balik penuh; berganti / tidak bisa dipastikan → jangan dibalik sepihak. */
            $same = null; try { if (function_exists('snapshot_forget_')) snapshot_forget_(); $cur = (string) (snapshot_()['id'] ?? ''); if ($cur !== '' && (string) ($db['id'] ?? '') !== '') $same = $cur === (string) $db['id']; } catch (Throwable $_) { $same = null; }
            if ($same === true && $before) { restoreGrid_('Dealer_Region', $before); throw $e; }
            fail_('Publish koreksi gagal: ' . $e->getMessage() . ' — pulihkan lewat Admin › Hati-hati › Kembalikan checkpoint (checkpoint "' . $msg . '") bila data terlihat setengah jadi.'); }
        try { audit_($c['u']['nik'], 'DEALER_REGION_FIX', $msg . ' · ' . $reason); } catch (Throwable $e) { error_log('[dsm] audit region fix gagal: ' . $e->getMessage()); } // publish sudah berhasil; jangan bikin UI kira gagal
        return ['ok' => true, 'msg' => $msg, 'queued' => is_array($res) && !empty($res['queued'])];
    });
}
