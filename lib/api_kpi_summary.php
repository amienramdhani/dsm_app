<?php
/** 23 Des 2026 · Panel SUMMARY KPI PER BRAND PER REGION (mockup dsm-summary-kpi-brand-region-v2) untuk jabatan di atas RGM dan Admin.
 *  Angka dihitung dengan PortalCore::kpi, sama dengan halaman KPI: set SALES dan set ASM milik region/sub region. */
const KSM_NAMA = ['QTY' => 'SELL THRU', 'DA' => 'MOD', 'MOD' => 'MOD', 'NOO' => 'NOO', 'IDDLE' => 'DEALER IDDLE', 'OMZET' => 'OMZET', 'RECOVERY' => 'DEALER RECOVERY', 'REACTIVATION' => 'DEALER REACTIVATION', 'ACTIVATION' => 'DEALER ACTIVATION', 'RETENTION' => 'DEALER RETENTION'];
const KSM_URUT = ['SELL THRU' => 0, 'MOD' => 1, 'NOO' => 2, 'DEALER RECOVERY' => 3, 'DEALER IDDLE' => 4, 'OMZET' => 5, 'DEALER RETENTION' => 6, 'DEALER REACTIVATION' => 7, 'DEALER ACTIVATION' => 8];

/** Nama kolom satu indikator. Indikator khusus (punya INDIKATOR_ID atau filter TYPE) memakai labelnya, mis. KEY MODEL, MOD-Q MEGAPAD; lainnya nama umum. */
function ksmName_(array $i, string $brand): string {
    $n = KSM_NAMA[$i['metric']] ?? js_upper((string) $i['metric']);
    if (!truthy($i['indicator'] ?? '') && !($i['types'] ?? [])) return $n;
    $l = trim(preg_replace('/\s+/', ' ', preg_replace('/(?<![A-Z0-9])' . preg_quote($brand, '/') . '(?![A-Z0-9])/', ' ', js_upper(js_str($i['label'] ?? '')))));
    $umum = array_merge(array_values(KSM_NAMA), array_keys(KSM_NAMA), ['ST', 'DEALER AKTIF']);
    return $l === '' || in_array($l, $umum, true) ? $n : $l;
}
/** Nama tiap indikator dalam satu kelompok, dijamin tidak kembar. */
function ksmNames_(array $inds, string $brand): array {
    $out = []; $used = [];
    usort($inds, fn($a, $b) => (int) (truthy($a['indicator'] ?? '')) - (int) (truthy($b['indicator'] ?? '')));
    foreach ($inds as $i) { $n = ksmName_($i, $brand); if (isset($used[$n])) $n .= ' ' . js_upper(js_or($i['indicator'] ?? null, (string) (count($used) + 1))); $used[$n] = 1; $out[] = [$n, $i]; }
    return $out;
}
/** Tanda aturan indikator, untuk tahu apakah indikator Sales dan ASM memang sama. */
function ksmSig_(array $i): string { return implode('|', [in_array($i['metric'], ['DA', 'MOD'], true) ? 'MOD' : $i['metric'], $i['brand'], implode(',', $i['types'] ?? []), $i['minDA'] ?? 2, $i['indicator'] ?? '']); }
/** Satu baris (region atau sub region). */
function ksmRow_(array $db, string $period, string $name, array $ids, string $big): array {
    $row = ['name' => $name, 'c' => [], 's' => [[], []], 'f' => [null, null]]; $sig = [];
    foreach (['SALES', 'ASM'] as $lv => $set) {
        $k = PortalCore::kpi($db, $period, $ids, $big, null, 'SET_' . $set); $row['f'][$lv] = $k['score']; $seen = [];
        foreach ($k['groups'] as $g) {
            $b = kpiExportGroupBrand_($g); if (isset($seen[$b])) $b = js_upper((string) $g['name']); $seen[$b] = 1;
            $row['s'][$lv][$b] = $g['score'];
            foreach (ksmNames_($g['indicators'], $b) as [$n, $i]) {
                $sg = ksmSig_($i);
                // Indikator ASM yang aturannya sama dengan milik Sales memakai kolom yang sama walau labelnya berbeda. Nama sama tetapi angkanya berbeda = kolom sendiri.
                if ($lv) { $same = array_search($sg, $sig[$b] ?? [], true); $o = $row['c'][$b][$n] ?? null; if ($same !== false) $n = (string) $same; elseif ($o && ($o['t'] != (float) $i['target'] || $o['a'] != $i['actual'])) $n .= ' ASM'; }
                $sig[$b][$n] = $sg; $c = $row['c'][$b][$n] ?? ['t' => (float) $i['target'], 'a' => $i['actual'], 'w' => [null, null], 'm' => [0, 0], 'cap' => [120, 120]];
                $c['w'][$lv] = (float) $i['weight']; $c['m'][$lv] = (float) ($i['min'] ?? 0); $c['cap'][$lv] = (float) js_or($i['cap'] ?? null, 120);
                $row['c'][$b][$n] = $c;
            }
        }
    }
    foreach ($row['c'] as $b => $v) $row['c'][$b] = js_obj($v);
    $row['c'] = js_obj($row['c']); $row['s'] = [js_obj($row['s'][0]), js_obj($row['s'][1])];
    return $row;
}
function apiKpiBrandRegion($token, $period, $selection = 'ALL') {
    $source = snapshot_(); $u = guard_($token, false, false, $source); $period = js_str($period);
    if (!in_array($u['role'], ['ADMIN', 'SUPER ADMIN'], true) && !RegionCore::top($u['role'])) fail_('Summary KPI hanya untuk jabatan di atas RGM dan Admin.');
    if (!isset($source['coverage'][$period])) fail_('Periode belum tersedia.');
    $ids = allowed_($source, $u, $selection); $db = coverageView_($source, $period, $ids, 'ST', $u); $tree = [];
    foreach ($ids as $id) {
        $p = PortalCore::person($db['meta']['people'], $id); if (!$p || !truthy($p['sales'] ?? false)) continue;
        $big = text_($p['wilayah'] ?? ''); if ($big === '') continue;
        $tree[$big][js_or(text_(js_or($p['portfolio'] ?? null, $p['region'] ?? null)), $big)][] = $id;
    }
    ksort($tree, SORT_NATURAL); $rows = []; $brands = []; $inds = [];
    foreach ($tree as $big => $subs) {
        ksort($subs, SORT_NATURAL); $r = ksmRow_($db, $period, (string) $big, array_merge(...array_values($subs)), (string) $big);
        if (!(array) $r['c']) continue;
        $r['subs'] = []; foreach ($subs as $s => $list) $r['subs'][] = ksmRow_($db, $period, (string) $s, $list, (string) $big);
        foreach ((array) $r['c'] as $b => $v) { $brands[$b] = $brands[$b] ?? 0; foreach ((array) $v as $n => $c) { $inds[$n] = 1; if ($n === 'SELL THRU') $brands[$b] += $c['t']; } }
        $rows[] = $r;
    }
    arsort($brands); $inds = array_keys($inds); usort($inds, fn($a, $b) => ((KSM_URUT[$a] ?? 50) <=> (KSM_URUT[$b] ?? 50)) ?: strcmp($a, $b));
    return ['rows' => $rows, 'brands' => array_map('strval', array_keys($brands)), 'inds' => $inds, 'cutoff' => $db['coverage'][$period]['cutoff'] ?? null, 'partial' => !empty($db['partial']) || !truthy($db['coverage'][$period]['closed'] ?? false)];
}
