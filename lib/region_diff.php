<?php
/* 2026-12-03 Cek penjualan BEDA REGION (region lokasi dealer ≠ region sales) + koreksi region massal lewat upload.
 * Mockup: doc/mockup/2026-12-03/dsm-beda-region.html
 * Region dealer memakai aturan yang sama dengan Heatmap: RegionCore::route(customer, tanggal, nik) — Dealer_Region per tanggal, lalu routing dari file ST.
 * Penjual dengan aturan Kredit Tetap ke Penjual dilewati (sengaja lintas region). */

const RD_HEADS = ['KODE', 'NAMA DEALER', 'REGION DEALER', 'NIK SALES', 'SALES', 'REGION SALES', 'ST (UNIT)', 'OMZET', 'SUMBER REGION DEALER', 'REGION BENAR', 'BERLAKU MULAI', 'JENIS'];

/** Sumber region dealer pada tanggal tertentu (untuk kolom penjelasan). */
function rdSource_(array $db, string $cust, string $date): string {
    $cu = custInduk_($db['meta'], $cust); $past = []; $future = [];
    foreach ($db['meta']['dealerRegions'] ?? [] as $r) {
        if ($r['customer'] !== $cu && $r['customer'] !== $cust) continue;
        if (strcmp((string) $r['from'], $date) <= 0) $past[] = $r; else $future[] = $r;
    }
    usort($past, fn($a, $b) => strcmp((string) $b['from'], (string) $a['from'])); usort($future, fn($a, $b) => strcmp((string) $a['from'], (string) $b['from']));
    $s = $past ? 'Koreksi region: ' . $past[0]['region'] . ' mulai ' . $past[0]['from'] : 'Region dari file ST (routing dealer)';
    if ($future) $s .= ' · ada perubahan ke ' . $future[0]['region'] . ' mulai ' . $future[0]['from'] . ' (belum berlaku di bulan ini)';
    return $s;
}

function apiRegionDiffList($token, $period = null) {
    $db = snapshot_(); $u = adminGuard_($token, $db); $meta = $db['meta']; $mine = $u['role'] === 'ADMIN' ? ($u['adminRegions'] ?? []) : null; // 23 Des 2026: Admin boleh melihat, hanya yang menyangkut region tugasnya
    $period = PortalCore::month($period ?: jkt_date('Y-m'));
    if (!isset($db['cubes'][$period])) return ['period' => $period, 'rows' => [], 'regions' => js_sort_default($meta['regionList'] ?? []), 'canFix' => $u['role'] === 'SUPER ADMIN'];
    @ini_set('memory_limit', '1536M');
    $cut = (string) ($db['coverage'][$period]['cutoff'] ?? PortalCore::end($period));
    $big = []; foreach ($meta['people'] as $p) $big[(string) $p['nik']] = (string) ($p['wilayah'] ?? '');
    $acc = []; $memo = [];
    foreach (PortalCore::slice($db, $period, allNiks_($db), $cut) as $r) {
        $nik = (string) $r['nik']; $sb = $big[$nik] ?? ''; if ($sb === '' || !truthy($r['q'] ?? null)) continue;
        $d = (string) ($r['date'] ?? $cut);
        if (function_exists('keepSellerRule_') && keepSellerRule_($meta, $nik, substr($d, 0, 7))) continue;
        $mk = $r['customer'] . '|' . $d . '|' . $nik;
        if (!isset($memo[$mk])) { try { $v = js_str(RegionCore::route($db, ['customer' => (string) $r['customer'], 'date' => $d, 'nik' => $nik], 'ST')); } catch (Throwable $e) { $v = ''; } $memo[$mk] = ($v === 'null' || $v === 'undefined') ? '' : $v; }
        $db0 = $memo[$mk]; if ($db0 === '' || js_upper($db0) === js_upper($sb)) continue;
        if ($mine !== null && !in_array($db0, $mine, true) && !in_array($sb, $mine, true)) continue;
        $k = $r['customer'] . '|' . $nik . '|' . $db0;
        if (!isset($acc[$k])) $acc[$k] = ['c' => (string) $r['customer'], 'nik' => $nik, 'rd' => $db0, 'rs' => $sb, 'q' => 0, 'a' => 0, 'last' => $d];
        $acc[$k]['q'] += (int) $r['q']; $acc[$k]['a'] += (float) js_or($r['a'] ?? null, 0); if (strcmp($d, $acc[$k]['last']) > 0) $acc[$k]['last'] = $d;
    }
    $rows = [];
    foreach ($acc as $x) {
        if ($x['q'] <= 0) continue;
        $cu = $meta['customers'][$x['c']] ?? null; $p = PortalCore::person($meta['people'], $x['nik']);
        $rows[] = ['kode' => $x['c'], 'nama' => $cu ? text_($cu['nama'] ?? '') : '', 'rd' => $x['rd'], 'nik' => $x['nik'], 'sales' => $p ? text_($p['nama'] ?? '') : $x['nik'], 'rs' => $x['rs'],
            'q' => $x['q'], 'a' => $x['a'], 'src' => rdSource_($db, $x['c'], $x['last'])];
    }
    usort($rows, fn($a, $b) => $b['q'] <=> $a['q']);
    return ['period' => $period, 'rows' => $rows, 'regions' => js_sort_default($meta['regionList'] ?? []), 'canFix' => $u['role'] === 'SUPER ADMIN', 'heads' => RD_HEADS];
}

/* ---------------- Upload koreksi massal (Super Admin) ---------------- */

function rdUploadRows_($file): array {
    if (!($file instanceof Blob) || $file->size() === 0 || $file->size() > 5 * 1024 * 1024) fail_('Pilih file XLSX maksimal 5 MB.');
    if (!preg_match('/\.xlsx$/i', $file->getName())) fail_('Gunakan file XLSX hasil DOWNLOAD EXCEL.');
    $names = xlsx_sheet_names_($file->getBytes()); $pick = in_array('BEDA REGION', $names, true) ? 'BEDA REGION' : ($names[0] ?? null);
    if ($pick === null) fail_('File tidak punya sheet.');
    $grid = xlsx_grid_($file->getBytes(), [$pick], true)['grid'] ?? [];
    $heads = array_map(fn($h) => js_upper(trim(text_($h))), array_shift($grid) ?? []);
    foreach (['KODE', 'REGION BENAR', 'BERLAKU MULAI', 'JENIS'] as $k) if (!in_array($k, $heads, true)) fail_('Kolom wajib tidak ada: ' . $k . '. Pakai file dari DOWNLOAD EXCEL.');
    $ix = array_flip($heads); $out = []; $seen = [];
    foreach ($grid as $i => $r) {
        $kode = trim(text_($r[$ix['KODE']] ?? '')); $rb = trim(text_($r[$ix['REGION BENAR']] ?? ''));
        if ($kode === '' || $rb === '') continue;
        if (isset($seen[$kode])) continue; $seen[$kode] = 1; // satu dealer cukup satu koreksi (baris dealer sama dengan sales lain diabaikan)
        $out[] = ['row' => $i + 2, 'dealer' => $kode, 'big' => $rb, 'date' => PortalCore::iso(trim(text_($r[$ix['BERLAKU MULAI']] ?? ''))), 'kind' => js_upper(trim(text_($r[$ix['JENIS']] ?? ''))) === 'PINDAH' ? 'PINDAH' : 'KOREKSI'];
    }
    if (!$out) fail_('Tidak ada baris yang diisi REGION BENAR.');
    if (count($out) > 300) fail_('Maksimal 300 dealer per upload.');
    return $out;
}

/** Validasi + rencana untuk banyak dealer sekaligus (partisi dibaca SEKALI). */
function rdPlanMany_(array $db, array $items): array {
    $meta = $db['meta']; $bigs = []; foreach (RegionCore::regions($meta) as $r) $bigs[js_upper($r)] = $r;
    $base = substr(StockCore::BASE, 0, 10); $locked = rfLocked_();
    $ok = []; $res = [];
    foreach ($items as $it) {
        $e = '';
        if (!isset($meta['customers'][$it['dealer']])) $e = 'Kode dealer tidak ditemukan';
        elseif (!isset($bigs[js_upper($it['big'])])) $e = 'Region ' . $it['big'] . ' tidak ada di Region Map';
        elseif (!truthy($it['date'])) $e = 'BERLAKU MULAI kosong / bukan tanggal';
        elseif (strcmp((string) $it['date'], $base) < 0) $e = 'Tanggal paling awal ' . $base;
        $cu = $e === '' ? custInduk_($meta, $it['dealer']) : '';
        if ($e === '' && isset($ok[$cu])) $e = 'Induk dealer sama dengan baris ' . $ok[$cu]['row'];
        $now = '';
        if ($e === '') { try { $now = text_(RegionCore::route($db, ['customer' => $it['dealer'], 'date' => $it['date'], 'nik' => $meta['customers'][$it['dealer']]['nik'] ?? ''], 'ST')); } catch (Throwable $x) {} }
        $r = $it + ['big' => $e === '' ? $bigs[js_upper($it['big'])] : $it['big'], 'induk' => $cu, 'now' => $now, 'err' => $e, 'st' => 0, 'so' => 0, 'months' => [], 'locked' => []];
        $res[] = $r; if ($e === '') $ok[$cu] = &$res[count($res) - 1];
    }
    unset($r);
    $moves = []; $indukOf = [];
    if ($ok) foreach (['ST', 'SO'] as $kind) foreach ($db['parts'][$kind] ?? [] as $p => $regs) {
        $p = (string) $p;
        foreach ($regs as $rg => $e) {
            if (empty($e['file'])) continue;
            foreach (dataRowsUnscoped_((string) $e['file']) as $t) {
                $c = text_($t['customer'] ?? null); $cu = $indukOf[$c] ??= custInduk_($meta, $c);
                if (!isset($ok[$cu])) continue; $x = &$ok[$cu];
                if (strcmp((string) $t['date'], (string) $x['date']) < 0 || js_upper((string) $rg) === js_upper($x['big'])) { unset($x); continue; }
                if (isset($locked[$p])) { $x['locked'][$p] = 1; unset($x); continue; }
                if ($kind === 'ST') $x['st'] += (int) $t['qty']; else $x['so'] += (int) $t['qty'];
                $x['months'][$p] = 1; $moves[$kind . '|' . $p . '|' . $rg] = [$kind, $p, (string) $rg]; unset($x);
            }
        }
    }
    foreach ($res as &$r) { $r['months'] = array_keys($r['months']); sort($r['months']); $r['locked'] = array_keys($r['locked']); } unset($r);
    return ['items' => $res, 'moves' => array_values($moves)];
}

function apiRegionDiffStage($form) {
    $c = drSuper_($form['token'] ?? null); @ini_set('memory_limit', '2560M'); @set_time_limit(600);
    $items = rdUploadRows_($form['file'] ?? null); $pl = rdPlanMany_($c['db'], $items); $id = uuid_();
    $good = array_values(array_filter($pl['items'], fn($x) => $x['err'] === ''));
    prop_set_('REGION_DIFF_' . $id, json_encode(['actor' => $c['u']['nik'], 'at' => time(), 'items' => array_map(fn($x) => ['dealer' => $x['dealer'], 'big' => $x['big'], 'date' => $x['date'], 'kind' => $x['kind']], $good)]));
    return ['id' => $id, 'rows' => array_map(fn($x) => ['row' => $x['row'], 'dealer' => $x['dealer'], 'nama' => text_($c['db']['meta']['customers'][$x['dealer']]['nama'] ?? ''), 'now' => $x['now'], 'big' => $x['big'], 'date' => $x['date'], 'kind' => $x['kind'], 'months' => $x['months'], 'locked' => $x['locked'], 'st' => $x['st'], 'so' => $x['so'], 'err' => $x['err']], $pl['items']), 'ok' => count($good)];
}

function apiRegionDiffCommit($token, $id = null, $reason = null) {
    if ((new ReflectionFunction('validateConfigChange_'))->getNumberOfParameters() < 3) fail_('Server belum lengkap: lib/publish.php masih versi lama. Pasang lib/publish.php terbaru.');
    $reason = text_($reason); if (mb_strlen($reason) < 5) fail_('Isi alasan minimal 5 karakter.');
    $c0 = drSuper_($token); $st = json_decode((string) (prop_get_('REGION_DIFF_' . js_str($id)) ?? ''), true);
    if (!is_array($st) || empty($st['items'])) fail_('Pratinjau tidak tersedia / sudah dipakai. Upload ulang.');
    if (($st['actor'] ?? '') !== $c0['u']['nik']) fail_('Pratinjau dibuat akun lain. Upload ulang.');
    $job = json_decode((string) (prop_get_('REGION_FIX_JOB') ?? ''), true);
    if (is_array($job) && ($job['state'] ?? '') === 'RUN' && (time() - (int) ($job['at'] ?? 0)) < 1800) fail_('Masih ada koreksi region yang sedang diproses. Tunggu selesai dulu.');
    rfLocked_(); prop_set_('REGION_DIFF_' . js_str($id), ''); @ini_set('memory_limit', '2560M');
    $jobId = uuid_(); $label = count($st['items']) . ' dealer';
    prop_set_('REGION_FIX_JOB', json_encode(['id' => $jobId, 'state' => 'RUN', 'dealer' => $label, 'by' => $c0['u']['nik'], 'at' => time(), 'msg' => 'Sedang diproses…']));
    if (function_exists('fastcgi_finish_request')) {
        echo json_encode(['ok' => true, 'result' => ['ok' => true, 'background' => true, 'job' => $jobId, 'msg' => 'Koreksi ' . $label . ' sedang diproses di server (bisa beberapa menit).']]);
        @session_write_close(); fastcgi_finish_request(); $GLOBALS['DSM_PUBLISH_BG'] = true;
    }
    ignore_user_abort(true); @set_time_limit(3600);
    try { $r = rdDoSaveMany_($token, $st['items'], $reason); prop_set_('REGION_FIX_JOB', json_encode(['id' => $jobId, 'state' => 'DONE', 'dealer' => $label, 'at' => time(), 'msg' => $r['msg'] . (!empty($r['queued']) ? ' · publish dalam antrean' : '')])); return $r; }
    catch (Throwable $e) { prop_set_('REGION_FIX_JOB', json_encode(['id' => $jobId, 'state' => 'FAIL', 'dealer' => $label, 'at' => time(), 'msg' => $e->getMessage()])); throw $e; }
}

/** Sama dengan rfDoSave_ (region_fix.php) tetapi banyak dealer, partisi dibaca/ditulis sekali, publish sekali. */
function rdDoSaveMany_($token, array $items, string $reason) {
    return with_lock_(function () use ($token, $items, $reason) {
        $c = drSuper_($token); $db = $c['db']; $meta0 = $db['meta'];
        $pl = rdPlanMany_($db, $items); $good = array_values(array_filter($pl['items'], fn($x) => $x['err'] === ''));
        if (!$good) fail_('Tidak ada baris yang valid untuk disimpan.');
        $byInduk = []; foreach ($good as $x) $byInduk[$x['induk']] = $x;
        $msg = 'KOREKSI REGION MASSAL ' . count($good) . ' dealer (' . implode(', ', array_slice(array_map(fn($x) => $x['dealer'] . '→' . $x['big'], $good), 0, 5)) . (count($good) > 5 ? ', …' : '') . ')';
        checkpoint_($c['u']['nik'], $msg . ' · ' . $reason);
        $before = readGrid_('Dealer_Region'); $indukOf = [];
        try {
            $parts = $db['parts']; $add = [];
            foreach ($pl['moves'] as [$kind, $p, $rg]) {
                $keep = [];
                foreach (dataRowsUnscoped_((string) $parts[$kind][$p][$rg]['file']) as $t) {
                    $cc = text_($t['customer'] ?? null); $cu = $indukOf[$cc] ??= custInduk_($meta0, $cc); $x = $byInduk[$cu] ?? null;
                    if ($x && strcmp((string) $t['date'], (string) $x['date']) >= 0 && js_upper((string) $rg) !== js_upper($x['big'])) { $t['region'] = $x['big']; $add[$kind][$p][$x['big']][] = $t; }
                    else $keep[] = $t;
                }
                $parts[$kind][$p][$rg]['file'] = partWrite_($kind, (string) $p, (string) $rg, $keep);
            }
            foreach ($add as $kind => $byP) foreach ($byP as $p => $byBig) foreach ($byBig as $bk => $rows) {
                $tgt = $parts[$kind][$p][$bk] ?? null; $cur = ($tgt && !empty($tgt['file'])) ? dataRowsUnscoped_((string) $tgt['file']) : [];
                $parts[$kind][$p][$bk] = ['file' => partWrite_($kind, (string) $p, (string) $bk, array_merge($cur, $rows)), 'cutoff' => $tgt['cutoff'] ?? PortalCore::end($p)];
            }
            $g = dealerRegionGrid_(); $allow = [];
            foreach ($good as $x) { $g['rows'][] = ['KODE CUSTOMER' => $x['dealer'], 'WILAYAH' => $x['big'], 'BERLAKU_MULAI' => $x['date'], 'CATATAN' => ($x['kind'] === 'PINDAH' ? 'PINDAH (MASSAL) · ' : 'KOREKSI (MASSAL) · ') . $reason, 'UPDATED_BY' => $c['u']['nik'], 'UPDATED_AT' => iso_now()]; $allow[$x['dealer'] . '|' . $x['date'] . '|' . js_upper($x['big'])] = 1; }
            dealerRegionWrite_($g);
            $meta = meta_(); validateConfigChange_($db, $meta, fn($r) => isset($allow[$r['customer'] . '|' . $r['from'] . '|' . js_upper($r['region'])]));
        } catch (Throwable $e) { if ($before) restoreGrid_('Dealer_Region', $before); throw $e; }
        $res = null;
        try { $res = publish_($meta, $db['raw'], $db['coverage'], $c['u']['nik'], $msg . ' · ' . $reason, null, $parts); }
        catch (Throwable $e) {
            $same = null; try { if (function_exists('snapshot_forget_')) snapshot_forget_(); $cur = (string) (snapshot_()['id'] ?? ''); if ($cur !== '' && (string) ($db['id'] ?? '') !== '') $same = $cur === (string) $db['id']; } catch (Throwable $_) { $same = null; }
            if ($same === true && $before) { restoreGrid_('Dealer_Region', $before); throw $e; }
            fail_('Publish koreksi gagal: ' . $e->getMessage() . ' — pulihkan lewat Admin › Hati-hati › Kembalikan checkpoint (checkpoint "' . $msg . '") bila data terlihat setengah jadi.');
        }
        try { audit_($c['u']['nik'], 'DEALER_REGION_FIX_BULK', $msg . ' · ' . $reason); } catch (Throwable $e) { error_log('[dsm] audit region bulk gagal: ' . $e->getMessage()); }
        return ['ok' => true, 'msg' => $msg, 'queued' => is_array($res) && !empty($res['queued'])];
    });
}

/* ---------------- Antrean Publikasikan: koreksi region berjalan + baris region nyangkut (2026-12-03) ----------------
 * Mockup: doc/mockup/2026-12-03/dsm-koreksi-region-antrean.html bagian A.
 * "Nyangkut" = baris Dealer_Region yang belum ada di data terpublikasi dan tanggalnya ≤ cutoff publikasi terakhir:
 * baris seperti ini membuat SEMUA publish ditolak validateConfigChange_. */
function rdStuck_(array $db): array {
    $cuts = []; foreach (js_values($db['coverage'] ?? []) as $v) $cuts[] = $v['cutoff']; $cuts = js_sort_default($cuts); $last = $cuts ? (string) $cuts[count($cuts) - 1] : '';
    if ($last === '') return [];
    $old = []; foreach ($db['meta']['dealerRegions'] ?? [] as $r) $old[js_json_($r)] = 1;
    $out = [];
    foreach (optionalTable_('Dealer_Region') as $r) {
        $x = ['customer' => text_($r['KODE CUSTOMER'] ?? null), 'region' => text_($r['WILAYAH'] ?? null), 'from' => PortalCore::iso($r['BERLAKU_MULAI'] ?? null)];
        if ($x['customer'] === '' || isset($old[js_json_($x)]) || strcmp((string) $x['from'], $last) > 0) continue;
        $cu = $db['meta']['customers'][$x['customer']] ?? null;
        $out[] = $x + ['nama' => $cu ? text_($cu['nama'] ?? '') : '', 'by' => text_($r['UPDATED_BY'] ?? ''), 'at' => text_($r['UPDATED_AT'] ?? ''), 'note' => text_($r['CATATAN'] ?? '')];
    }
    return $out;
}
function apiRegionPending($token) {
    $db = snapshot_(); $u = adminGuard_($token, $db);
    $job = json_decode((string) (prop_get_('REGION_FIX_JOB') ?? ''), true); $job = is_array($job) ? $job : null;
    if ($job && ($job['state'] ?? '') === 'RUN' && time() - (int) ($job['at'] ?? 0) > 1800) $job['state'] = 'STALE';
    $run = $job && ($job['state'] ?? '') === 'RUN';
    if ($job && !$run && time() - (int) ($job['at'] ?? 0) > 900) $job = null; // hasil lama (>15 mnt) tidak ditampilkan lagi
    return ['job' => $job, 'stuck' => ($run || $u['role'] !== 'SUPER ADMIN') ? [] : rdStuck_($db)];
}
/** HAPUS baris nyangkut (Super Admin). TERAPKAN = hapus lalu jalankan Koreksi Region resmi dari UI. */
function apiRegionStuckDrop($token, $customer = null, $region = null, $from = null) {
    return with_lock_(function () use ($token, $customer, $region, $from) {
        $c = drSuper_($token); $cust = text_($customer); $reg = text_($region); $fr = PortalCore::iso($from);
        $stuck = array_filter(rdStuck_($c['db']), fn($x) => $x['customer'] === $cust && $x['region'] === $reg && $x['from'] === $fr);
        if (!$stuck) fail_('Baris tersebut sudah tidak nyangkut (mungkin sudah diterapkan / dihapus). Muat ulang.');
        $g = dealerRegionGrid_(); $n0 = count($g['rows']);
        $g['rows'] = array_values(array_filter($g['rows'], fn($r) => !(text_($r['KODE CUSTOMER'] ?? null) === $cust && text_($r['WILAYAH'] ?? null) === $reg && PortalCore::iso($r['BERLAKU_MULAI'] ?? null) === $fr)));
        if (count($g['rows']) === $n0) fail_('Baris tidak ditemukan di tabel region dealer.');
        dealerRegionWrite_($g);
        try { audit_($c['u']['nik'], 'DEALER_REGION_STUCK_DROP', $cust . ' → ' . $reg . ' mulai ' . $fr); } catch (Throwable $e) {}
        return ['ok' => true, 'removed' => $n0 - count($g['rows'])];
    });
}
