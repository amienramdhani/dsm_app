<?php
/** EDIT TARGET › TELEMARKETING (30 Des 2026, mockup doc/mockup/2026-12-30/dsm-telemarketing-target-v3.html).
 *  Target dan aktual manual tetap tersimpan di _tm_kpi (satu sumber dengan ATUR KPI); di sini hanya kedua angka itu yang berubah. */
require_once __DIR__ . '/api_telemarketing.php';
require_once __DIR__ . '/bulk.php';

const TM_TARGET_XL = 'Target_Telemarketing';
const TM_TARGET_HEADS = ['NIK', 'NAMA TELEMARKETING', 'JENIS', 'INDIKATOR', 'ID INDIKATOR', 'TARGET', 'AKTUAL MANUAL'];

function tmTargetPeople_($token, $period, array $db): array {
    $u = guard_($token); if (!in_array($u['role'], ['ADMIN', 'SUPER ADMIN'], true)) fail_('Akses Admin PIC diperlukan.'); PortalCore::month($period);
    $o = array_values(array_filter($db['meta']['people'], fn($p) => $p['role'] === 'TELEMARKETING' && tmCanManage_($u, $p['nik'])));
    usort($o, fn($a, $b) => strnatcasecmp((string) $a['nama'], (string) $b['nama'])); return $o;
}
/** Hanya indikator, target, dan aktual manual; aktual otomatis & skor dilihat di ATUR KPI (tidak dihitung di sini supaya cepat). */
function apiTMTargetGet($token, $period) {
    $db = snapshot_(); $out = [];
    foreach (tmTargetPeople_($token, $period, $db) as $p) {
        $cfg = tmConfig_($p['nik'], $period); $sc = tmScope_($p['nik'], $period);
        $seen = []; $ind = [];
        foreach ($cfg['indicators'] as $i) {
            $k = tmIndKey_($i); $n = $seen[$k] = ($seen[$k] ?? 0) + 1; $man = ($i['source'] ?? 'AUTO') !== 'AUTO';
            $ty = array_values((array) ($i['types'] ?? [])); foreach ((array) ($i['requirements'] ?? []) as $r) $ty = array_merge($ty, (array) ($r['types'] ?? []));
            $ind[] = ['id' => $i['id'], 'key' => $k . ($n > 1 ? '#' . $n : ''), 'metric' => $i['metric'], 'brand' => $i['brand'], 'label' => $i['label'], 'types' => array_values(array_unique($ty)), 'minQty' => in_array($i['metric'], ['DA', 'NOO'], true) ? $i['minQty'] ?? null : null,
                'extra' => !empty($i['extra']), 'groups' => ($i['scopeMode'] ?? '') === 'GROUPS' ? array_map(fn($g) => str_replace('|', ' · ', $g), $i['scopeGroups'] ?? []) : [], 'manual' => $man, 'both' => ($i['source'] ?? '') === 'BOTH',
                'target' => $i['target'], 'auto' => tmInheritedTarget_($db, $period, $sc, $i), 'actual' => $man ? $i['actual'] : null];
        }
        $out[] = ['nik' => $p['nik'], 'nama' => $p['nama'], 'revision' => $cfg['revision'], 'ind' => $ind];
    }
    return ['period' => $period, 'people' => $out];
}
/** $changes: [{nik, id, revision, target?, actual?}] nilai '' = dikosongkan. Semua diperiksa dulu, baru disimpan. */
function apiTMTargetSave($token, $period, $changes, $reason = null) {
    PortalCore::month($period); assertPeriodOpen_($period); $reason = text_($reason); if (mb_strlen($reason) < 5) fail_('Isi alasan minimal 5 karakter.');
    if (!is_array($changes) || !$changes) fail_('Tidak ada perubahan.'); if (count($changes) > 5000) fail_('Terlalu banyak perubahan sekaligus.');
    $by = []; foreach ($changes as $c) { $c = (array) $c; $by[text_($c['nik'] ?? '')][] = $c; }
    $who = []; foreach (array_keys($by) as $nik) $who[$nik] = tmGuardManage_($token, (string) $nik);
    return with_lock_named_('dsm_tm', function () use ($period, $by, $who, $reason) {
        $tulis = []; $log = []; $n = 0;
        foreach ($by as $nik => $list) {
            $nik = (string) $nik; $cfg = tmConfig_($nik, $period); $pos = []; foreach ($cfg['indicators'] as $j => $i) $pos[$i['id']] = $j; $ind = $cfg['indicators'];
            foreach ($list as $c) {
                if ((int) ($c['revision'] ?? -1) !== $cfg['revision']) fail_('KPI ' . person_(snapshot_(), $nik)['nama'] . ' berubah oleh orang lain. Muat ulang halaman, lalu isi lagi.');
                $j = $pos[text_($c['id'] ?? '')] ?? null; if ($j === null) fail_('Indikator tidak ditemukan. Muat ulang dahulu.'); $nm = $ind[$j]['label'];
                if (array_key_exists('target', $c)) { $ind[$j]['target'] = tmNumber_($c['target'] === '' ? null : $c['target'], 'Target ' . $nm); $n++; }
                if (array_key_exists('actual', $c)) {
                    if (($ind[$j]['source'] ?? 'AUTO') === 'AUTO') fail_('Aktual ' . $nm . ' dihitung otomatis, tidak bisa diisi.');
                    $v = tmNumber_($c['actual'] === '' ? null : $c['actual'], 'Aktual ' . $nm); if ($v !== $ind[$j]['actual']) $log[] = [$nik, $ind[$j]['id'], $v]; $ind[$j]['actual'] = $v; $n++;
                }
            }
            $tulis[$nik] = $ind;
        }
        foreach ($tulis as $nik => $ind) {
            $nik = (string) $nik; $u = $who[$nik];
            tmExec_('UPDATE _tm_kpi SET data=?,revision=revision+1,actor=?,updated_at=? WHERE nik=? AND period=?', [tmJson_($ind), $u['nik'], iso_now(), $nik, $period]);
            audit_($u['nik'], 'TM_TARGET_SAVE', $nik . ' ' . $period . ' ' . $reason);
        }
        foreach ($log as [$nik, $id, $v]) tmExec_('INSERT INTO _tm_kpi_actual_log (id,nik,period,indicator,actual,actor,recorded_at) VALUES (?,?,?,?,?,?,?)', [uuid_(), $nik, $period, $id, $v, $who[$nik]['nik'], iso_now()]);
        data_rev_bump_('Telemarketing');
        return ['count' => $n, 'people' => count($tulis)];
    });
}
function apiTMTargetExport($token, $period) {
    $T = apiTMTargetGet($token, $period); $rows = []; $s = fn($v) => $v === null || $v === '' ? '' : (string) $v;
    foreach ($T['people'] as $p) foreach ($p['ind'] as $i) $rows[] = [$p['nik'], $p['nama'], $i['extra'] ? 'TAMBAHAN' : 'UTAMA', $i['label'], $i['id'], $s($i['target']), $i['manual'] ? $s($i['actual']) : 'OTOMATIS'];
    if (!$rows) fail_('Belum ada KPI Telemarketing di bulan ini. Atur KPI dulu.');
    return workingXlsx_('Target-Telemarketing-' . str_replace('-', '', $T['period']) . '.xlsx', TM_TARGET_XL, TM_TARGET_HEADS, $rows, [
        'Periode: ' . $T['period'] . '. Satu baris = satu indikator per orang.',
        'Isi hanya kolom TARGET dan AKTUAL MANUAL. Kolom lain adalah acuan (jangan diubah).',
        'AKTUAL MANUAL bertulisan OTOMATIS dihitung aplikasi, tidak perlu diisi.',
        'Indikator bersumber OTOMATIS + MANUAL: isi hanya angka di luar hitungan aplikasi, nanti dijumlahkan.',
        'Sel KOSONG = tidak diubah. Untuk nol tulis 0. Angka: 6500, 6.500 (ribuan), atau 6,5 (desimal).'], array_slice(TM_TARGET_HEADS, 0, 5), [], ['TARGET', 'AKTUAL MANUAL'], true);
}
/** Baca file dan bandingkan. TIDAK menyimpan: hasilnya mengisi kotak di layar. */
function apiTMTargetImportCheck($form) {
    $form = is_array($form) ? $form : []; $T = apiTMTargetGet($form['token'] ?? null, $form['period'] ?? null); $file = $form['file'] ?? null;
    if (!blob_ok_($file, 5 * 1024 * 1024)) fail_('Pilih file XLSX maksimal 5 MB.');
    if (!preg_match('/\.xlsx$/i', $file->getName())) fail_('Gunakan file .xlsx hasil EXPORT EXCEL.');
    $grid = xlsx_grid_($file->getBytes(), [TM_TARGET_XL], true, true)['grid'] ?? []; if (!$grid) fail_('File kosong.');
    $heads = array_map(fn($h) => preg_replace('/\s+/u', ' ', js_upper(cell_text_($h))), array_shift($grid)); $at = [];
    foreach (TM_TARGET_HEADS as $h) { $i = array_search($h, $heads, true); if ($i === false) fail_('Kolom ' . $h . ' tidak ada. Pakai file hasil EXPORT EXCEL.'); $at[$h] = $i; }
    $idx = []; foreach ($T['people'] as $p) foreach ($p['ind'] as $i) $idx[$p['nik'] . '|' . $i['id']] = [$p, $i];
    $ch = []; $rej = []; $read = 0; $same = 0; $line = 1; $seen = [];
    foreach ($grid as $r) {
        $line++; if (!row_has_text_($r)) continue; $nik = cell_text_($r[$at['NIK']] ?? null); $id = cell_text_($r[$at['ID INDIKATOR']] ?? null); if ($nik === '' && $id === '') continue; $read++;
        $k = $nik . '|' . $id; $tolak = function ($kol, $why) use (&$rej, $line, $nik) { $rej[] = ['baris' => $line, 'nik' => $nik, 'kolom' => $kol, 'alasan' => $why]; };
        if (!isset($idx[$k])) { $tolak('-', 'Orang atau indikator tidak ada di bulan ini'); continue; } if (isset($seen[$k])) { $tolak('-', 'Baris dobel'); continue; } $seen[$k] = 1; [$p, $i] = $idx[$k];
        foreach (['TARGET' => 'target', 'AKTUAL MANUAL' => 'actual'] as $h => $f) {
            $raw = trim(cell_text_($r[$at[$h]] ?? null)); if ($raw === '' || ($f === 'actual' && js_upper($raw) === 'OTOMATIS')) continue;
            if ($f === 'actual' && !$i['manual']) { $tolak($h, 'Aktual ' . $i['label'] . ' dihitung otomatis'); continue; }
            $n = targetNumber_($raw); if ($n === null || kn_nan($n) || $n < 0) { $tolak($h, '"' . $raw . '" bukan angka yang benar'); continue; }
            if ($i[$f] !== null && (float) $i[$f] === (float) $n) { $same++; continue; }
            $ch[] = ['nik' => $nik, 'nama' => $p['nama'], 'id' => $id, 'field' => $f, 'kolom' => $i['label'] . ' · ' . ($f === 'target' ? 'TARGET' : 'AKTUAL'), 'old' => $i[$f], 'value' => (float) $n];
        }
    }
    if (!$read) fail_('Tidak ada baris data di file.');
    return ['period' => $T['period'], 'read' => $read, 'same' => $same, 'changes' => $ch, 'rejectedCount' => count($rej), 'rejected' => array_slice($rej, 0, 100)];
}
