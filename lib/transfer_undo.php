<?php
/**
 * Riwayat transfer + tombol Batalkan (undo).
 * Prinsip: undo hanya untuk perubahan TERAKHIR pada sheet kepemilikan yang sama.
 * Saat commit, sheet "sebelum" disimpan + hash kondisi "sesudah". Saat undo, bila hash sekarang
 * masih sama (tidak ada perubahan lain sesudahnya) sheet dikembalikan persis, lalu publish ulang.
 */

const UNDO_INDEX = 'TRANSFER_UNDO_INDEX';
const UNDO_KEEP = 30;

function undoSheets_(string $type): array {
    $s = ['Master_Customer', 'Dealer_Assignment_History', DBA_SHEET];
    if ($type === 'PORTFOLIO') { $s[] = 'Target_Input'; $s[] = 'Target_Periode'; $s[] = PT_EXIT_SHEET; }
    return $s;
}
function undoKkRows_(array $niks, string $period): array {
    if (!$niks || !function_exists('kkSchema_')) return [];
    kkSchema_(); $ph = implode(',', array_fill(0, count($niks), '?'));
    $q = db_()->prepare('SELECT nik,period,brand,value,actor,updated_at FROM _kk_target WHERE nik IN(' . $ph . ') AND period>=? ORDER BY nik,period,brand');
    $q->execute(array_merge(array_values($niks), [$period])); return $q->fetchAll(PDO::FETCH_ASSOC);
}
function undoHash_(array $sheets, array $niks = [], string $period = ''): string {
    $h = []; foreach ($sheets as $s) $h[$s] = readGrid_($s);
    $h['_kk'] = $period !== '' ? undoKkRows_($niks, $period) : [];
    return md5(json_encode($h, JSON_UNESCAPED_UNICODE));
}
function undoIndex_(): array { $v = json_decode((string)prop_get_(UNDO_INDEX), true); return is_array($v) ? $v : []; }

/** 27 Des 2026: ringkasan DARI dan KE untuk tabel Riwayat Transfer (pemegang aktif sebelum vs sesudah). Fungsi murni, NIK diganti nama lewat Master_Sales. */
function undoDariKeNik_(array $before, array $after): array {
    $own = function (array $grids): array {
        $o = undoMasterNiks_($grids['Master_Customer'] ?? null); $out = []; foreach ($o as $d => $n) $out[$d . '|'] = $n;
        foreach (['Dealer_Assignment_History', DBA_SHEET] as $s) foreach (undoGroup_($grids[$s] ?? null) as $d => $rows) foreach ($rows as $r)
            if (trim($r['BERLAKU_SAMPAI'] ?? '') === '' && trim($r['NIK SALES'] ?? '') !== '') $out[$d . '|' . trim($r['BRAND'] ?? '')] = trim($r['NIK SALES']);
        return $out;
    };
    $a = $own($before); $b = $own($after); $dari = []; $ke = []; $dl = [];
    foreach ($b as $k => $n) { $old = $a[$k] ?? ($a[explode('|', $k)[0] . '|'] ?? ''); if ($old === $n) continue; if ($old !== '') $dari[$old] = 1; $ke[$n] = 1; $dl[explode('|', $k)[0]] = 1; }
    return [array_map('strval', array_keys($dari)), array_map('strval', array_keys($ke)), count($dl)];
}
function undoDariKe_(array $before, array $after): array {
    [$d, $k, $n] = undoDariKeNik_($before, $after); $nm = []; foreach (optionalTable_('Master_Sales') as $r) $nm[text_($r['NIK KARYAWAN'] ?? null)] = text_($r['SALES'] ?? null);
    $f = function (array $x) use ($nm) { $y = array_values(array_unique(array_map(fn($i) => ($nm[$i] ?? '') !== '' ? $nm[$i] : $i, $x))); return implode(', ', array_slice($y, 0, 2)) . (count($y) > 2 ? ' +' . (count($y) - 2) : ''); };
    return [$f($d), $f($k), $n];
}
/** Dipanggil SETELAH commit sukses (di dalam lock). Tidak boleh menggagalkan commit. */
function undoRegister_(string $type, string $label, array $u, array $beforeGrids, array $opt = []): void {
    try {
        $id = 'UND-' . jkt_date('Ymd') . '-' . strtoupper(substr(str_replace('-', '', uuid_()), 0, 6));
        $niks = array_values($opt['niks'] ?? []); $period = (string)($opt['kkPeriod'] ?? '');
        $sheets = undoSheets_($type);
        $before = []; foreach ($sheets as $s) $before[$s] = $beforeGrids[$s] ?? null;
        $entry = ['id' => $id, 'type' => $type, 'sheets' => $sheets, 'before' => $before, 'kkBefore' => $opt['kkBefore'] ?? [], 'niks' => $niks, 'kkPeriod' => $period,
            'afterHash' => undoHash_($sheets, $niks, $period), 'published' => (bool)($opt['published'] ?? false), 'periods' => $opt['periods'] ?? [],
            'blocked' => (string)($opt['blocked'] ?? '')];
        prop_set_('TRANSFER_UNDO_' . $id, writeJson_('transfer-undo-' . $id, $entry));
        $dk = ['', '', 0]; try { $after = []; foreach ($sheets as $s) $after[$s] = readGrid_($s); $dk = undoDariKe_($before, $after); } catch (Throwable $e) {}
        $idx = undoIndex_();
        array_unshift($idx, ['dari' => $dk[0], 'ke' => $dk[1], 'dealers' => $dk[2], 'id' => $id, 'type' => $type, 'label' => $label, 'actor' => $u['nik'], 'actorName' => $u['nama'] ?? $u['nik'], 'at' => now_ms(),
            'date' => (string)($opt['date'] ?? ''), 'reason' => (string)($opt['reason'] ?? ''), 'undone' => false]);
        foreach (array_slice($idx, UNDO_KEEP) as $old) prop_delete_('TRANSFER_UNDO_' . $old['id']);
        prop_set_(UNDO_INDEX, json_encode(array_slice($idx, 0, UNDO_KEEP), JSON_UNESCAPED_UNICODE));
    } catch (Throwable $e) { /* best effort */ }
}
function undoLoad_(string $id): array {
    $ptr = prop_get_('TRANSFER_UNDO_' . $id); if (!$ptr) fail_('Data pembatalan tidak tersedia (sudah kedaluwarsa).');
    return readJson_($ptr);
}
function undoStatus_(array $meta, array $u, int $position): array {
    if (!empty($meta['undone'])) return [false, 'Sudah dibatalkan.'];
    if ($u['role'] !== 'SUPER ADMIN' && $meta['actor'] !== $u['nik']) return [false, 'Hanya pelaku atau Super Admin yang dapat membatalkan.'];
    if ($position > 4) return [false, 'Terlalu lama; hanya perubahan terbaru yang dapat dibatalkan.'];
    try { $e = undoLoad_($meta['id']); } catch (Throwable $ex) { return [false, 'Data pembatalan tidak tersedia.']; }
    if ($e['blocked'] !== '') return [false, $e['blocked']];
    if (undoHash_($e['sheets'], $e['niks'], $e['kkPeriod']) !== $e['afterHash']) return [false, 'Sudah ada perubahan lain sesudahnya. Batalkan perubahan yang lebih baru dulu.'];
    return [true, ''];
}

function apiTransferUndoList($token) {
    $db = snapshot_(); $u = adminGuard_($token, $db); $out = [];
    foreach (undoIndex_() as $i => $m) {
        [$ok, $why] = $i < 5 ? undoStatus_($m, $u, $i) : [false, 'Terlalu lama; hanya perubahan terbaru yang dapat dibatalkan.'];
        $out[] = $m + ['undoable' => $ok, 'why' => $why, 'selective' => empty($m['undone'])];
    }
    return ['items' => $out];
}

function apiTransferUndo($token, $id, $reason = null) {
    $reason = text_($reason); if (mb_strlen($reason) < 5) fail_('Isi alasan pembatalan minimal 5 karakter.');
    return with_lock_(function () use ($token, $id, $reason) {
        $db = snapshot_(); $u = adminGuard_($token, $db); $id = text_($id);
        $pos = null; $meta = null; foreach (undoIndex_() as $i => $m) if ($m['id'] === $id) { $pos = $i; $meta = $m; break; }
        if ($meta === null) fail_('Riwayat tidak ditemukan.');
        [$ok, $why] = undoStatus_($meta, $u, $pos); if (!$ok) fail_($why);
        $e = undoLoad_($id); $cur = []; foreach ($e['sheets'] as $s) $cur[$s] = readGrid_($s);
        $kkNow = undoKkRows_($e['niks'], $e['kkPeriod']);
        checkpoint_($u['nik'], 'Batalkan transfer ' . $id . ' · ' . $reason);
        $restore = function (array $grids, array $kk) use ($e) {
            foreach ($e['sheets'] as $s) { $g = $grids[$s] ?? null; if ($g) restoreGrid_($s, $g); elseif (sheet_exists_($s)) deleteSheet_($s); }
            if ($e['kkPeriod'] !== '' && $e['niks'] && function_exists('kkSchema_')) {
                kkSchema_(); $ph = implode(',', array_fill(0, count($e['niks']), '?'));
                db_()->prepare('DELETE FROM _kk_target WHERE nik IN(' . $ph . ') AND period>=?')->execute(array_merge($e['niks'], [$e['kkPeriod']]));
                $ins = db_()->prepare('REPLACE INTO _kk_target(nik,period,brand,value,actor,updated_at) VALUES(?,?,?,?,?,?)');
                foreach ($kk as $r) $ins->execute([$r['nik'], $r['period'], $r['brand'], $r['value'], $r['actor'], $r['updated_at']]);
                if (function_exists('kkReset_')) kkReset_();
            }
        };
        try {
            $restore($e['before'], $e['kkBefore']);
            if ($e['published']) {
                $meta2 = meta_(); validateConfigChange_($db, $meta2); $parts = null;
                if ($e['type'] === 'PORTFOLIO' && function_exists('ptPartsForPublish_')) foreach ($e['periods'] as $pp) $parts = ptPartsForPublish_($db, $meta2, $pp, $parts);
                publish_($meta2, $db['raw'], $db['coverage'], $u['nik'], 'UNDO ' . $id . ' ' . $reason, null, $parts);
            }
            $idx = undoIndex_(); foreach ($idx as &$m) if ($m['id'] === $id) $m['undone'] = true; unset($m);
            prop_set_(UNDO_INDEX, json_encode($idx, JSON_UNESCAPED_UNICODE));
            audit_($u['nik'], 'TRANSFER_UNDO', $id . ' · ' . $meta['label'] . ' · ' . $reason);
            return ['ok' => true, 'id' => $id];
        } catch (Throwable $ex) { $restore($cur, $kkNow); throw $ex; }
    });
}

/* ============================================================================
 * Pembatalan PER DEALER (2026-12-08). Berbeda dari pembatalan seluruh entri: hanya dealer milik entri
 * yang dikembalikan ke pemilik sebelumnya; entri lain yang lebih baru tidak disentuh. Dealer yang sudah
 * diubah lagi sesudah entri itu DILEWATI (konflik) dan ditampilkan di pratinjau.
 * Fungsi undoScan_/undoApply_ murni (tanpa DB) supaya bisa dites.
 * ========================================================================== */
const UNDO_WIN_MS = 1800000;
function undoMs_($s): int { $t = strtotime(trim((string)$s)); return $t ? $t * 1000 : 0; }
function undoHeadMap_(?array $g): array { $m = []; if ($g && isset($g[0])) foreach ($g[0] as $i => $h) $m[trim((string)$h)] = $i; return $m; }
/** Baris sheet per dealer: dealer => [ [kolom=>nilai], ... ] */
function undoGroup_(?array $g, string $key = 'KODE CUSTOMER'): array {
    $out = []; $hm = undoHeadMap_($g); if (!$hm || !isset($hm[$key])) return $out;
    foreach (array_slice($g, 1) as $r) {
        $d = trim((string)($r[$hm[$key]] ?? '')); if ($d === '') continue;
        $o = []; foreach ($hm as $h => $i) $o[$h] = (string)($r[$i] ?? '');
        $out[$d][] = $o;
    }
    return $out;
}
function undoSigs_(array $rows): array { $s = array_map(fn($r) => json_encode($r, JSON_UNESCAPED_UNICODE), $rows); sort($s, SORT_STRING); return $s; }
function undoMasterNiks_(?array $g): array {
    $out = []; $hm = undoHeadMap_($g); if (!isset($hm['KODE CUSTOMER'], $hm['NIK SALES'])) return $out;
    foreach (array_slice($g, 1) as $r) { $d = trim((string)($r[$hm['KODE CUSTOMER']] ?? '')); if ($d !== '') $out[$d] = trim((string)($r[$hm['NIK SALES']] ?? '')); }
    return $out;
}
/**
 * Pindai dealer yang berubah dibanding foto `before` entri. Hasil: dealer => ['status'=>'OK'|'KONFLIK','latestAt'=>ms,'latestNik'=>nik].
 * OK = punya baris yang ditulis entri ini (dalam jendela waktu) dan tidak ada baris yang lebih baru.
 * KONFLIK = ada baris yang ditulis SESUDAH entri ini (dealer sudah dipindah lagi).
 * Dealer yang berubah tanpa jejak waktu (mis. edit master manual) tidak dianggap milik entri dan tidak disentuh.
 */
function undoScan_(array $before, array $cur, int $atMs): array {
    $out = []; $hasMaster = isset($before['Master_Customer']);
    $bm = undoMasterNiks_($before['Master_Customer'] ?? null); $cm = undoMasterNiks_($cur['Master_Customer'] ?? null);
    $sheets = [DBA_SHEET, 'Dealer_Assignment_History']; $bg = []; $cg = []; $all = [];
    foreach ($sheets as $s) { $bg[$s] = undoGroup_($before[$s] ?? null); $cg[$s] = undoGroup_($cur[$s] ?? null); foreach (array_merge(array_keys($bg[$s]), array_keys($cg[$s])) as $d) $all[$d] = true; }
    foreach (array_keys($all) as $d) {
        $differ = false;
        foreach ($sheets as $s) if (undoSigs_($bg[$s][$d] ?? []) !== undoSigs_($cg[$s][$d] ?? [])) $differ = true;
        if ($hasMaster && isset($bm[$d], $cm[$d]) && $bm[$d] !== $cm[$d]) $differ = true;
        if (!$differ) continue;
        $inWin = false; $latest = 0; $latestNik = '';
        foreach ($sheets as $s) foreach ($cg[$s][$d] ?? [] as $r) {
            $ms = undoMs_($r['UPDATED_AT'] ?? ''); if ($ms === 0) continue;
            if ($ms > $latest) { $latest = $ms; $latestNik = trim((string)($r['NIK SALES'] ?? '')); }
            if ($ms >= $atMs - UNDO_WIN_MS && $ms <= $atMs + 1000) $inWin = true;
        }
        $conflict = $latest > $atMs + 1000;
        if (!$inWin && !$conflict) continue;
        $out[$d] = ['status' => $conflict ? 'KONFLIK' : 'OK', 'latestAt' => $latest, 'latestNik' => $latestNik];
    }
    ksort($out, SORT_STRING); return $out;
}
/** Kembalikan baris dealer terpilih dari `before`. Hasil: sheet => grid baru (hanya Master/History/DBA). */
function undoApply_(array $before, array $cur, array $dealers): array {
    $set = array_fill_keys($dealers, true); $res = [];
    foreach ([DBA_SHEET, 'Dealer_Assignment_History'] as $s) {
        $cg = $cur[$s] ?? null; $bg = $before[$s] ?? null; $heads = $cg[0] ?? ($bg[0] ?? null); if (!$heads) continue;
        $ch = undoHeadMap_($cg); $bh = undoHeadMap_($bg); $kc = $ch['KODE CUSTOMER'] ?? null; $kb = $bh['KODE CUSTOMER'] ?? null;
        $grid = [$heads];
        if ($cg && $kc !== null) foreach (array_slice($cg, 1) as $r) { if (isset($set[trim((string)($r[$kc] ?? ''))])) continue; $grid[] = $r; }
        if ($bg && $kb !== null) foreach (array_slice($bg, 1) as $r) {
            if (!isset($set[trim((string)($r[$kb] ?? ''))])) continue;
            $row = []; foreach ($heads as $i => $h) { $bi = $bh[trim((string)$h)] ?? null; $row[$i] = $bi === null ? '' : ($r[$bi] ?? ''); } $grid[] = $row;
        }
        $res[$s] = $grid;
    }
    $mg = $cur['Master_Customer'] ?? null; $bm = undoMasterNiks_($before['Master_Customer'] ?? null);
    if ($mg) { $hm = undoHeadMap_($mg); if (isset($hm['KODE CUSTOMER'], $hm['NIK SALES'])) { $grid = [$mg[0]]; foreach (array_slice($mg, 1) as $r) { $d = trim((string)($r[$hm['KODE CUSTOMER']] ?? '')); if (isset($set[$d], $bm[$d])) $r[$hm['NIK SALES']] = $bm[$d]; $grid[] = $r; } $res['Master_Customer'] = $grid; } }
    return $res;
}
/** Pemilik (NIK) per brand pada tanggal $date menurut sekumpulan grid (foto lama atau sekarang). Hasil: daftar NIK unik. */
function undoOwners_(array $grids, string $dealer, array $brands, string $date): array {
    $rows = []; foreach (undoGroup_($grids[DBA_SHEET] ?? null)[$dealer] ?? [] as $r) {
        $b = js_upper(trim($r['BRAND'] ?? '')); $n = trim($r['NIK SALES'] ?? ''); $f = dbaIsoOptional_($r['BERLAKU_MULAI'] ?? ''); $t = dbaIsoOptional_($r['BERLAKU_SAMPAI'] ?? '');
        if ($b === '' || $n === '' || $f === '') continue;
        $rows[] = ['dealer' => $dealer, 'brand' => $b, 'nik' => $n, 'from' => $f, 'to' => $t, 'status' => js_upper(js_or(trim($r['STATUS'] ?? ''), 'ACTIVE'))];
    }
    $idx = dbaIndex_($rows); $master = undoMasterNiks_($grids['Master_Customer'] ?? null)[$dealer] ?? ''; $out = [];
    foreach ($brands as $b) { $a = dbaAt_($idx, $dealer, $b, $date); $n = $a ? $a['nik'] : $master; if ($n !== '') $out[$n] = true; }
    if (!$out && $master !== '') $out[$master] = true;
    return array_keys($out);
}
function undoPersonName_(array $db, string $nik): string { $p = PortalCore::person($db['meta']['people'], $nik); $n = $p ? text_($p['nama'] ?? '') : ''; return $n !== '' ? $n : $nik; }
function undoCurGrids_(): array { $o = []; foreach (['Master_Customer', 'Dealer_Assignment_History', DBA_SHEET] as $s) $o[$s] = readGrid_($s); return $o; }
/** NIK Sales sumber yang tanda keluarnya (Portfolio_Exit) ditulis entri ini, bila ada. */
function undoSourceNik_(array $e, int $atMs): string {
    if (($e['type'] ?? '') !== 'PORTFOLIO') return '';
    $before = []; foreach (undoGroup_($e['before'][PT_EXIT_SHEET] ?? null, 'NIK') as $nik => $_) $before[$nik] = true;
    foreach (undoGroup_(readGrid_(PT_EXIT_SHEET), 'NIK') as $nik => $rows) {
        foreach ($rows as $r) { $ms = undoMs_($r['UPDATED_AT'] ?? ''); if ($ms >= $atMs - UNDO_WIN_MS && $ms <= $atMs + 1000) return $nik; }
    }
    return '';
}
function undoLoadFor_(string $id, array $u): array {
    $meta = null; foreach (undoIndex_() as $m) if ($m['id'] === $id) { $meta = $m; break; }
    if ($meta === null) fail_('Riwayat tidak ditemukan.');
    if (!empty($meta['undone'])) fail_('Entri ini sudah dibatalkan seluruhnya.');
    if ($u['role'] !== 'SUPER ADMIN' && $meta['actor'] !== $u['nik']) fail_('Hanya pelaku atau Super Admin yang dapat membatalkan.');
    return [$meta, undoLoad_($id)];
}

function apiTransferUndoPreview($token, $id) {
    $db = snapshot_(); $u = adminGuard_($token, $db); $id = text_($id);
    [$meta, $e] = undoLoadFor_($id, $u); $atMs = (int)$meta['at']; $cur = undoCurGrids_(); $scan = undoScan_($e['before'], $cur, $atMs);
    $brands = dbaPrimaryBrands_(); $today = jkt_date('Y-m-d'); $rows = []; $ok = 0; $skip = 0;
    foreach ($scan as $d => $x) {
        $induk = $db['meta']['customers'][$d] ?? null;
        $now = array_map(fn($n) => undoPersonName_($db, $n), undoOwners_($cur, $d, $brands, $today));
        $back = array_map(fn($n) => undoPersonName_($db, $n), undoOwners_($e['before'], $d, $brands, $today));
        $r = ['dealer' => $d, 'nama' => text_($induk['nama'] ?? ''), 'status' => $x['status'], 'now' => $now, 'back' => $back, 'why' => ''];
        if ($x['status'] === 'OK') $ok++; else { $skip++; $r['why'] = 'Sudah diubah lagi sesudah entri ini' . ($x['latestNik'] !== '' ? ' (sekarang di ' . undoPersonName_($db, $x['latestNik']) . ')' : '') . ($x['latestAt'] ? ', ' . gmdate('d/m/Y H:i', (int)($x['latestAt'] / 1000) + 25200) . ' WIB' : '') . '.'; }
        $rows[] = $r;
    }
    $re = null; $src = undoSourceNik_($e, $atMs);
    if ($src !== '') { $a = account_($src); if ($a) $re = ['nik' => $src, 'nama' => undoPersonName_($db, $src), 'aktif' => PortalCore::active($a['AKTIF'] ?? null)]; }
    return ['id' => $id, 'label' => $meta['label'], 'date' => $meta['date'] ?? '', 'dealers' => $rows, 'ok' => $ok, 'skip' => $skip, 'reactivate' => $re,
        'targetNote' => ($e['type'] ?? '') === 'PORTFOLIO' ? 'Target (bukan aktual) yang ikut dipindahkan entri ini TIDAK dikembalikan otomatis. Atur ulang lewat menu Target bila perlu. Aktual MTD mengikuti pemilik dealer, jadi ikut kembali.' : ''];
}

function apiTransferUndoSelective($token, $id, $dealers = null, $reactivate = false, $reason = null) {
    $reason = text_($reason); if (mb_strlen($reason) < 5) fail_('Isi alasan pembatalan minimal 5 karakter.');
    return with_lock_(function () use ($token, $id, $dealers, $reactivate, $reason) {
        $db = snapshot_(); $u = adminGuard_($token, $db); $id = text_($id);
        [$meta, $e] = undoLoadFor_($id, $u); $atMs = (int)$meta['at']; $cur = undoCurGrids_(); $scan = undoScan_($e['before'], $cur, $atMs);
        $want = is_array($dealers) ? array_values(array_unique(array_map('text_', $dealers))) : null; $pick = [];
        foreach ($scan as $d => $x) if ($x['status'] === 'OK' && ($want === null || in_array($d, $want, true))) $pick[] = $d;
        if (!$pick) fail_('Tidak ada dealer yang bisa dikembalikan (semua sudah diubah lagi atau tidak dipilih).');
        $new = undoApply_($e['before'], $cur, $pick);
        $src = $reactivate ? undoSourceNik_($e, $atMs) : ''; $acc = $src !== '' ? account_($src) : null; $exitCur = readGrid_(PT_EXIT_SHEET);
        checkpoint_($u['nik'], 'Batalkan per dealer ' . $id . ' · ' . count($pick) . ' dealer · ' . $reason);
        $rollback = function () use ($cur, $exitCur, $acc) {
            foreach ($cur as $s => $g) if ($g) restoreGrid_($s, $g);
            if ($exitCur) restoreGrid_(PT_EXIT_SHEET, $exitCur);
            if ($acc) writeAccount_($acc);
        };
        try {
            foreach ($new as $s => $g) restoreGrid_($s, $g);
            if ($src !== '') {
                $bx = undoGroup_($e['before'][PT_EXIT_SHEET] ?? null, 'NIK')[$src] ?? [];
                if (!$bx) portfolioClearExit_($src);
                else {
                    $rows = []; foreach (optionalTable_(PT_EXIT_SHEET) as $r) if (text_($r['NIK'] ?? null) !== $src) $rows[] = $r;
                    foreach ($bx as $r) $rows[] = $r;
                    putTable_(PT_EXIT_SHEET, PT_EXIT_HEADS, array_map(fn($r) => array_map(fn($h) => $r[$h] ?? '', PT_EXIT_HEADS), $rows));
                }
                if ($acc && !PortalCore::active($acc['AKTIF'] ?? null)) { $a2 = $acc; $a2['AKTIF'] = true; $a2['VERSI'] = (int)($a2['VERSI'] ?? 0) + 1; writeAccount_($a2); }
            }
            if (!empty($e['published'])) {
                $meta2 = meta_(); validateConfigChange_($db, $meta2); $parts = null;
                if (($e['type'] ?? '') === 'PORTFOLIO' && function_exists('ptPartsForPublish_')) foreach ($e['periods'] as $pp) $parts = ptPartsForPublish_($db, $meta2, $pp, $parts);
                publish_($meta2, $db['raw'], $db['coverage'], $u['nik'], 'UNDO DEALER ' . $id . ' ' . $reason, null, $parts);
            }
            $left = undoScan_($e['before'], undoCurGrids_(), $atMs);
            $idx = undoIndex_(); foreach ($idx as &$m) if ($m['id'] === $id) { $m['restored'] = (int)($m['restored'] ?? 0) + count($pick); if (!$left) $m['undone'] = true; } unset($m);
            prop_set_(UNDO_INDEX, json_encode($idx, JSON_UNESCAPED_UNICODE));
            audit_($u['nik'], 'TRANSFER_UNDO_DEALER', $id . ' · ' . $meta['label'] . ' · ' . count($pick) . ' dealer · ' . implode(',', array_slice($pick, 0, 40)) . ($src !== '' ? ' · akun ' . $src . ' aktif lagi' : '') . ' · ' . $reason);
            return ['ok' => true, 'id' => $id, 'restored' => count($pick), 'left' => count($left)];
        } catch (Throwable $ex) { $rollback(); throw $ex; }
    });
}
