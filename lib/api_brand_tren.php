<?php
/**
 * Brand › RINGKASAN: tren bulanan per brand, type, dan varian (30 Des 2026, mockup dsm-brand-ringkasan-v1).
 * SELL THRU dan OMZET dari potongan data yang sama dengan PortalCore::report()['trend'];
 * SELL OUT mengikuti aturan StockCore::monthly (pemilik dealer, cutoff bersama ST), tapi dijumlah di MySQL supaya ringan untuk 12 bulan.
 * SELL OUT tidak punya nilai rupiah di data, jadi OMZET = omzet SELL THRU.
 */
require_once __DIR__ . '/api_analisa.php';

/** Pola memori: 8GB 256GB, 6GB/128GB, 4/128, 4+128, 256GB. */
const BR_MEMORI = '\d+(?:GB|TB)\s*[\/+]?\s*\d+(?:GB|TB)|\d+\s*[\/+]\s*\d+(?:GB|TB)?|\d+(?:GB|TB)';
/** Varian = sisa nama type setelah model (mis. "TECNO CAMON 40 8GB 256GB" -> "8GB 256GB"). */
function brTrenVarian_(string $type, string $brand, string $model): string {
    $t = trim((string) preg_replace('/\s+-\s+.*$/u', '', js_upper($type))); $b = js_upper($brand); $m = js_upper($model);
    if ($b !== '' && str_starts_with($t, $b . ' ')) $t = substr($t, strlen($b) + 1);
    if ($b !== '' && str_starts_with($m, $b . ' ')) $m = substr($m, strlen($b) + 1);
    if ($m !== '' && ($t === $m || str_starts_with($t, $m . ' '))) return trim(substr($t, strlen($m)));
    return preg_match('/(?:^|\s)(' . BR_MEMORI . ')(?:\s|$)/u', $t, $x) ? trim($x[1]) : '';
}

/** Sell out satu bulan per brand+type: [kunci => [s.d. $cut, s.d. $cutCmp]]. Pemilik dealer di luar $ids tidak dihitung. */
function brTrenSo_(array $db, string $p, string $cut, ?string $cutCmp, array $set, bool $all, callable $key): array {
    $snap = movesSnap_($db); $rows = [];
    if ($snap === null) {
        foreach (stockMovesUnscoped_($db, $p . '-01', $cut, ['out' => true]) as $t) $rows[] = ['region' => $t['region'] ?? '', 'customer' => $t['customer'], 'sku' => $t['sku'], 'q' => (int) $t['outQty'], 'c' => $cutCmp !== null && strcmp($t['date'], $cutCmp) <= 0 ? (int) $t['outQty'] : 0];
    } else {
        store_schema_();
        $q = db_()->prepare('SELECT region, kode_customer, kode_produk, SUM(out_qty), SUM(CASE WHEN tanggal <= ? THEN out_qty ELSE 0 END) FROM dsm_move WHERE snap = ? AND tanggal >= ? AND tanggal <= ? AND out_qty <> 0 GROUP BY region, kode_customer, kode_produk');
        $q->execute([$cutCmp ?? '', $snap, $p . '-01', $cut]);
        while ($r = $q->fetch(PDO::FETCH_NUM)) if (movesRegionOk_($db, $r[0])) $rows[] = ['region' => $r[0], 'customer' => $r[1], 'sku' => $r[2], 'q' => (int) $r[3], 'c' => (int) $r[4]];
    }
    if (function_exists('tmFilterRows_')) $rows = tmFilterRows_($rows);
    $own = $db['stock']['owners'] ?? []; $pr = $db['meta']['products']; $o = [];
    foreach ($rows as $r) {
        $w = $own[$r['customer']] ?? null; if (truthy($w) ? !isset($set[(string) $w]) : !$all) continue;
        $x = $pr[$r['sku']] ?? null; if (!$x) continue;
        $k = $key((string) $x['brand'], (string) js_or($x['type'] ?? '', js_or($x['nama'] ?? '', $r['sku'])));
        $o[$k][0] = ($o[$k][0] ?? 0) + $r['q']; $o[$k][1] = ($o[$k][1] ?? 0) + $r['c'];
    }
    return $o;
}

function apiBrandTren($token, $period, $selection = null) {
    $c = anaCtx_($token, $period, $selection); $period = js_str($period); $db = $c['db']; $ids = $c['ids']; $set = js_set($ids);
    $all = true; foreach ($db['meta']['people'] as $x) if (!isset($set[(string) $x['nik']])) { $all = false; break; }
    $ps = js_filter(js_keys($db['coverage']), fn($p) => strcmp($p, $period) <= 0); sort($ps, SORT_STRING); $ps = array_slice($ps, -12);
    $items = []; $key = function (string $b, string $t) use (&$items) { $k = $b . "\x1f" . $t; if (!isset($items[$k])) $items[$k] = ['b' => $b, 't' => $t]; return $k; };
    // Sell thru + omzet: satu bulan dibaca sekali untuk nilai penuhnya dan untuk pembanding bulan berikutnya
    $st = function (string $p, ?string $cut) use ($db, $ids, $period, $key) {
        $o = [];
        foreach ($p === $period ? PortalCore::slice($db, $p, $ids) : PortalCore::sliceCmp($db, $p, $ids, $cut, $period) as $r) {
            if (!$r['q'] && !$r['a']) continue; $k = $key((string) $r['brand'], (string) js_or($r['type'] ?? '', '(tanpa TYPE)'));
            $o[$k][0] = ($o[$k][0] ?? 0) + $r['q']; $o[$k][1] = ($o[$k][1] ?? 0) + $r['a'];
        }
        return $o;
    };
    $soCut = function (string $p) use ($db) { $s = $db['stock']['coverage'][$p]['cutoff'] ?? null; $d = $db['coverage'][$p]['cutoff'] ?? null; return truthy($s) && truthy($d) ? (strcmp($s, $d) < 0 ? $s : $d) : null; };
    $months = []; $ful = []; $val = []; $so = [];
    foreach ($ps as $i => $p) {
        $info = $db['coverage'][$p]; $full = truthy($info['closed'] ?? false) || (strcmp($p, $period) < 0 && $info['cutoff'] === PortalCore::end($p));
        $cmp = PortalCore::comparisonPeriod($db, $p, $full); $pp = $cmp['period'];
        $A = $ful[$p] ?? ($ful[$p] = $st($p, null)); $B = [];
        if ($cmp['available']) { if (($db['coverage'][$pp]['cutoff'] ?? '') === $cmp['cutoff']) $B = $ful[$pp] ?? ($ful[$pp] = $st($pp, null)); else $B = $st($pp, $cmp['cutoff']); }
        // Sell out: pembanding = tanggal yang sama bulan lalu; bulan penuh = bulan lalu penuh
        $sc = empty($db['stock']) ? null : $soCut($p); $sFull = $sc !== null && $full && $sc === $info['cutoff']; $pc = $soCut($pp); $scCmp = null;
        if ($sc !== null && $pc !== null) { $scCmp = $sFull ? PortalCore::end($pp) : min($pp . '-' . substr($sc, 8), PortalCore::end($pp)); if (strcmp($pc, $scCmp) < 0) $scCmp = null; }
        $months[] = ['p' => $p, 'cut' => $info['cutoff'], 'full' => $full, 'cmp' => $cmp['available'] ? $cmp['cutoff'] : null, 'so' => $sc, 'soFull' => $sFull, 'soCmp' => $scCmp];
        $val[$i] = [$A, $B]; $so[$p]['cut'] = $sc; if ($scCmp !== null) { $so[$pp]['cmp'] = $scCmp; $so[$pp] += ['cut' => $pc]; }
    }
    foreach ($so as $p => &$x) $x['v'] = $x['cut'] === null ? [] : brTrenSo_($db, (string) $p, $x['cut'], $x['cmp'] ?? null, $set, $all, $key);
    unset($x);
    $map = gtModelMap_(); $out = [];
    foreach ($items as $k => $it) {
        $r = ['st' => [], 'stP' => [], 'om' => [], 'omP' => [], 'so' => [], 'soP' => []]; $ada = false;
        foreach ($months as $i => $m) {
            $a = $val[$i][0][$k] ?? [0, 0]; $b = $val[$i][1][$k] ?? [0, 0]; $pp = PortalCore::prev($m['p']);
            $r['st'][] = $a[0]; $r['om'][] = PortalCore::round($a[1]); $r['stP'][] = $b[0]; $r['omP'][] = PortalCore::round($b[1]);
            $r['so'][] = $so[$m['p']]['v'][$k][0] ?? 0; $r['soP'][] = $m['soCmp'] === null ? 0 : ($so[$pp]['v'][$k][1] ?? 0);
        }
        foreach ($r as $v) foreach ($v as $n) if ($n) { $ada = true; break 2; }
        if (!$ada) continue;
        $model = (string) gtModel_($it['t'], $it['b'], $map);
        // Memori yang menempel di model (mis. "C71 6GB/128GB") dipindah ke varian
        $bersih = trim((string) preg_replace('/\s+(?:' . BR_MEMORI . ')$/u', '', js_upper($model))); if ($bersih !== '') $model = $bersih;
        $out[] = ['b' => $it['b'], 't' => $model, 'v' => brTrenVarian_($it['t'], $it['b'], $model)] + $r;
    }
    return ['period' => $period, 'months' => $months, 'items' => $out];
}
