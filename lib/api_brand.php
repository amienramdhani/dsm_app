<?php
/** Menu admin Brand: tambah / ubah catatan / nonaktifkan. Nonaktif hanya menyembunyikan brand dari pilihan upload baru; histori & laporan tetap utuh. */
require_once __DIR__ . '/common.php';

const BRAND_HEADS = ['BRAND', 'AKTIF', 'CATATAN', 'UPDATED_BY', 'UPDATED_AT', 'IDLE_BULAN', 'PASIF_BULAN'];
const BRAND_STD = '__STANDAR__';
function brandMaster_(): array {
    if (isset($GLOBALS['DSM_BRM'])) return $GLOBALS['DSM_BRM'];
    $g = readGrid_('Master_Brand'); $out = [];
    if ($g) { $h = array_map('text_', $g[0]); $ix = array_flip($h);
        foreach (array_slice($g, 1) as $r) { $b = text_($r[$ix['BRAND'] ?? 0] ?? null); if ($b === '') continue;
            $out[js_upper($b)] = ['brand' => $b, 'aktif' => js_upper(text_($r[$ix['AKTIF'] ?? 1] ?? 'TRUE')) !== 'FALSE', 'catatan' => text_($r[$ix['CATATAN'] ?? 2] ?? null), 'by' => text_($r[$ix['UPDATED_BY'] ?? 3] ?? null), 'at' => text_($r[$ix['UPDATED_AT'] ?? 4] ?? null), 'idle' => ($v = text_($r[$ix['IDLE_BULAN'] ?? 5] ?? null)) !== '' ? (int) $v : null, 'pasif' => ($v = text_($r[$ix['PASIF_BULAN'] ?? 6] ?? null)) !== '' ? (int) $v : null]; } }
    return $GLOBALS['DSM_BRM'] = $out;
}
/** Ambang status dealer per brand: ['*'=>[idle,pasif], 'ITEL'=>[idle,pasif], ...]. Kosong = ikut standar (default 2 dan 3 bulan). */
function brandStatusThresholds_(): array {
    if (isset($GLOBALS['DSM_BRT'])) return $GLOBALS['DSM_BRT'];
    $m = brandMaster_(); $std = $m[BRAND_STD] ?? null; $si = max(1, (int) ($std['idle'] ?? 2)); $sp = max($si + 1, (int) ($std['pasif'] ?? 3)); $o = ['*' => [$si, $sp]];
    foreach ($m as $k => $v) { if ($k === BRAND_STD || ($v['idle'] === null && $v['pasif'] === null)) continue; $i = $v['idle'] ?? $si; $p = $v['pasif'] ?? $sp; $o[$k] = [max(1, $i), max($i + 1, $p)]; }
    return $GLOBALS['DSM_BRT'] = $o;
}
function brandInactive_(): array { $o = []; foreach (brandMaster_() as $k => $v) if (!$v['aktif']) $o[$v['brand']] = true; return $o; }
function brandGuard_($token): array { return guard_($token, true); }
/** Brand yang disembunyikan dari chip Beranda (tetap aktif: tetap bisa diupload & masuk laporan). Disimpan di _props agar tidak mengubah tabel Master_Brand. */
function brandHiddenHome_(): array { $j = json_decode((string) (prop_get_('BRAND_HIDE_HOME') ?? '[]'), true); return is_array($j) ? array_values(array_unique(array_map('js_upper', array_map('strval', $j)))) : []; }
/** 9 Des 2026: brand NONAKTIF (Admin › Brand) disembunyikan dari semua daftar pilihan, sama seperti brand yang disembunyikan dari Beranda. Data lama tetap dihitung. */
function brandHidden_(): array { return array_values(array_unique(array_merge(brandHiddenHome_(), array_map('js_upper', array_map('strval', array_keys(brandInactive_())))))); }
/** 9 Des 2026: region/sub region tanpa Sales aktif (selain VACANT & akun nonaktif) disembunyikan dari daftar pilihan. ['big'=>[...], 'sub'=>[...]] yang MASIH dipakai.
    29 Des 2026: ASM/RGM yang ikut jualan dihitung aktif; kalau seluruh daftar milik user tersaring habis (semua sales VACANT/nonaktif), daftar aslinya dipakai supaya export tetap bisa. */
function regionLive_(array $meta): array {
    static $memo = null; if ($memo !== null) return $memo; $big = []; $sub = [];
    foreach ($meta['people'] ?? [] as $p) {
        if (!truthy($p['sales'] ?? null) || preg_match('/^VAC/i', (string) ($p['nik'] ?? '')) || (function_exists('isInactiveSales_') && isInactiveSales_($p))) continue;
        $w = text_($p['wilayah'] ?? null); if ($w !== '') $big[$w] = true; $sr = text_(js_or($p['portfolio'] ?? null, $p['region'] ?? null)); if ($sr !== '') $sub[$sr] = true;
    }
    return $memo = ['big' => $big, 'sub' => $sub];
}
function regionKeepBig_(array $meta, array $list): array { $l = regionLive_($meta)['big']; return array_values(array_filter($list, fn($x) => isset($l[(string) $x]))) ?: $list; }
function regionKeepSub_(array $meta, array $list): array { $l = regionLive_($meta)['sub']; return array_values(array_filter($list, fn($x) => isset($l[(string) $x]))) ?: $list; }
function apiBrandHomeSet($token, $brand = null, $show = null) {
    $u = brandGuard_($token); $brand = js_upper(text_($brand)); if ($brand === '') fail_('Brand kosong.');
    return with_lock_(function () use ($u, $brand, $show) {
        $on = $show === true || $show === 'true' || $show === 1 || $show === '1'; $h = array_values(array_filter(brandHiddenHome_(), fn($b) => $b !== $brand)); if (!$on) $h[] = $brand;
        prop_set_('BRAND_HIDE_HOME', json_encode(array_values($h), JSON_UNESCAPED_UNICODE)); audit_($u['nik'], $on ? 'BRAND_TAMPIL_BERANDA' : 'BRAND_SEMBUNYI_BERANDA', $brand);
        return ['hiddenHome' => $h];
    });
}
function brandRows_(array $meta): array {
    $use = [];
    foreach ($meta['products'] ?? [] as $p) { $b = text_($p['brand'] ?? null); if ($b === '') continue; $k = js_upper($b);
        if (!isset($use[$k])) $use[$k] = ['brand' => $b, 'products' => 0, 'device' => 0]; $use[$k]['products']++; if (truthy($p['device'] ?? null)) $use[$k]['device']++; }
    $m = brandMaster_(); $rows = [];
    foreach (array_unique(array_merge(array_keys($use), array_keys($m))) as $k) {
        if ($k === BRAND_STD) continue;
        $rows[] = ['brand' => $m[$k]['brand'] ?? $use[$k]['brand'], 'aktif' => $m[$k]['aktif'] ?? true, 'catatan' => $m[$k]['catatan'] ?? '', 'products' => $use[$k]['products'] ?? 0, 'device' => $use[$k]['device'] ?? 0, 'updatedBy' => $m[$k]['by'] ?? '', 'updatedAt' => $m[$k]['at'] ?? '', 'idle' => $m[$k]['idle'] ?? null, 'pasif' => $m[$k]['pasif'] ?? null];
    }
    return js_sort($rows, fn($a, $b) => lcn_($a['brand'], $b['brand']));
}
function apiBrandAdmin($token) { brandGuard_($token); $db = snapshot_(); return ['hiddenHome' => brandHiddenHome_(), 'thresholds' => ['std' => brandStatusThresholds_()['*']], 'rows' => brandRows_($db['meta']), 'classifications'=>brandRuleRows_(), 'parents'=>brandRuleParents_(), 'categories'=>brandRuleCategories_()]; }
function brandWrite_(string $brand, bool $aktif, string $catatan, string $nik): void {
    ensureTable_('Master_Brand', BRAND_HEADS); $g = readGrid_('Master_Brand'); $rows = array_slice($g, 1); $now = gmdate('c'); $hit = false;
    foreach ($rows as $i => $r) if (js_upper(text_($r[0] ?? null)) === js_upper($brand)) { $rows[$i] = [text_($r[0]), $aktif ? 'TRUE' : 'FALSE', $catatan, $nik, $now, $r[5] ?? '', $r[6] ?? '']; $hit = true; }
    if (!$hit) $rows[] = [$brand, $aktif ? 'TRUE' : 'FALSE', $catatan, $nik, $now, '', ''];
    putTable_('Master_Brand', BRAND_HEADS, array_values($rows)); unset($GLOBALS['DSM_BRM'], $GLOBALS['DSM_BRT']);
}
function apiBrandSave($token, $brand = null, $catatan = null, $aktif = null) {
    $u = brandGuard_($token);
    return with_lock_(function () use ($u, $brand, $catatan, $aktif) {
        $db = snapshot_(); $brand = preg_replace('/\s+/', ' ', js_trim(js_str(js_or($brand, ''))));
        if (mb_strlen($brand) < 2 || mb_strlen($brand) > 40) fail_('Nama brand 2–40 karakter.');
        if (!preg_match('/^[\p{L}\p{N} &\-\.\+\/]+$/u', $brand)) fail_('Nama brand hanya boleh huruf, angka, spasi, & - . + /');
        $catatan = mb_substr(js_trim(js_str(js_or($catatan, ''))), 0, 200);
        $exist = js_find(brandRows_($db['meta']), fn($r) => js_upper($r['brand']) === js_upper($brand));
        $name = $exist ? $exist['brand'] : $brand;
        brandWrite_($name, $aktif === false ? false : ($exist ? $exist['aktif'] : true), $catatan, $u['nik']);
        audit_($u['nik'], $exist ? 'BRAND_UBAH' : 'BRAND_TAMBAH', $name);
        return ['rows' => brandRows_($db['meta']), 'baru' => !$exist, 'tanpaProduk' => !$exist || !$exist['products']];
    });
}
function apiBrandSetActive($token, $brand = null, $aktif = null) {
    $u = brandGuard_($token);
    return with_lock_(function () use ($u, $brand, $aktif) {
        $db = snapshot_(); $brand = text_($brand);
        $exist = js_find(brandRows_($db['meta']), fn($r) => $r['brand'] === $brand); if (!$exist) fail_('Brand tidak ditemukan.');
        $on = $aktif === true || $aktif === 'true'; brandWrite_($brand, $on, $exist['catatan'], $u['nik']);
        audit_($u['nik'], $on ? 'BRAND_AKTIF' : 'BRAND_NONAKTIF', $brand);
        return ['rows' => brandRows_($db['meta'])];
    });
}

// ------------------------------------------------------------------
// DSM: Brand & Klasifikasi terpadu (UI satu panel, backend tetap Master_Brand + Product_Rules)
// ------------------------------------------------------------------
const BRAND_RULE_EXTRA_HEADS = ['BRAND','BRAND_UTAMA','MASUK_QTY','KATEGORI','AKTIF','CATATAN','UPDATED_BY','UPDATED_AT'];

function brandRuleCategoryMap_(): array {
    $cnt = [];
    foreach (optionalTable_('Master_Product') as $r) {
        $b = js_upper(text_($r['BRAND'] ?? null)); $c = text_($r['KATEGORI PRODUK'] ?? null);
        if ($b === '' || $c === '') continue;
        $cnt[$b][$c] = ($cnt[$b][$c] ?? 0) + 1;
    }
    $out = [];
    foreach ($cnt as $b => $m) { arsort($m); $out[$b] = (string) array_key_first($m); }
    return $out;
}
function brandRuleRows_(): array {
    $cats = brandRuleCategoryMap_(); $prod = [];
    foreach (optionalTable_('Master_Product') as $r) {
        $b = js_upper(text_($r['BRAND'] ?? null)); if ($b === '') continue;
        if (!isset($prod[$b])) $prod[$b] = 0; $prod[$b]++;
    }
    $rows = []; $seen = [];
    foreach (optionalTable_('Product_Rules') as $r) {
        $name = text_($r['BRAND'] ?? null); if ($name === '') continue; $k = js_upper($name); $seen[$k] = 1;
        $parent = js_or(text_($r['BRAND_UTAMA'] ?? null), $name);
        $qty = PortalCore::active($r['MASUK_QTY'] ?? null);
        $cat = js_or(text_($r['KATEGORI'] ?? null), $cats[$k] ?? ($qty ? 'HP' : 'ACC'));
        $rows[] = ['name'=>$name,'parent'=>$parent,'category'=>$cat,'qty'=>$qty,
            'active'=>js_upper(text_($r['AKTIF'] ?? 'TRUE')) !== 'FALSE','note'=>text_($r['CATATAN'] ?? null),
            'products'=>$prod[$k] ?? 0,'updatedBy'=>text_($r['UPDATED_BY'] ?? null),'updatedAt'=>text_($r['UPDATED_AT'] ?? null)];
    }
    // Brand induk yang belum punya rule (mis. TECNO) tetap ditampilkan dan bisa langsung dilengkapi.
    foreach (brandMaster_() as $m) {
        $k = js_upper($m['brand']); if (isset($seen[$k])) continue;
        $rows[] = ['name'=>$m['brand'],'parent'=>$m['brand'],'category'=>$cats[$k] ?? 'HP','qty'=>true,
            'active'=>$m['aktif'],'note'=>$m['catatan'],'products'=>$prod[$k] ?? 0,'updatedBy'=>$m['by'],'updatedAt'=>$m['at'],'missingRule'=>true];
    }
    return js_sort($rows, fn($a,$b)=>lcn_($a['name'],$b['name']));
}
function brandRuleParents_(): array {
    $x = [];
    foreach (brandMaster_() as $m) $x[$m['brand']] = 1;
    foreach (optionalTable_('Product_Rules') as $r) { $b = text_($r['BRAND_UTAMA'] ?? null); if ($b !== '') $x[$b] = 1; }
    return js_sort_default(array_keys($x));
}
function brandRuleCategories_(): array {
    $x = ['HP'=>1,'ACC'=>1,'LDU'=>1];
    foreach (optionalTable_('Master_Product') as $r) { $c = text_($r['KATEGORI PRODUK'] ?? null); if ($c !== '') $x[$c] = 1; }
    foreach (optionalTable_('Product_Rules') as $r) { $c = text_($r['KATEGORI'] ?? null); if ($c !== '') $x[$c] = 1; }
    return js_sort_default(array_keys($x));
}
function brandRuleWriteAll_(array $objects): void {
    $g = readGrid_('Product_Rules'); $heads = $g ? array_map('text_', $g[0]) : [];
    foreach (BRAND_RULE_EXTRA_HEADS as $h) if (!in_array($h,$heads,true)) $heads[] = $h;
    $rows = [];
    foreach ($objects as $r) $rows[] = array_map(fn($h)=>$r[$h] ?? '', $heads);
    putTable_('Product_Rules',$heads,$rows);
}
function apiBrandClassificationSave($token,$input=null,$reason=null) {
    $u = brandGuard_($token); if ($u['role'] !== 'SUPER ADMIN') fail_('Edit Brand & Klasifikasi khusus Super Admin.');
    $input = is_array($input) ? $input : []; $reason = text_($reason); if (mb_strlen($reason) < 5) fail_('Isi alasan minimal 5 karakter.');
    return with_lock_(function() use ($u,$input,$reason) {
        $db = snapshot_(); $name = preg_replace('/\s+/u',' ',js_trim(js_str($input['name'] ?? ''))); $orig = text_($input['original'] ?? null);
        $parent = preg_replace('/\s+/u',' ',js_trim(js_str($input['parent'] ?? ''))); $cat = preg_replace('/\s+/u',' ',js_trim(js_str($input['category'] ?? '')));
        $qty = ($input['qty'] ?? false) === true || js_upper(text_($input['qty'] ?? null)) === 'TRUE' || text_($input['qty'] ?? null) === '1';
        $active = !((($input['active'] ?? true) === false) || js_upper(text_($input['active'] ?? null)) === 'FALSE' || text_($input['active'] ?? null) === '0');
        $note = mb_substr(text_($input['note'] ?? null),0,200);
        foreach ([['Klasifikasi',$name],['Brand induk',$parent]] as [$lab,$v]) {
            if (mb_strlen($v)<2 || mb_strlen($v)>40 || !preg_match('/^[\p{L}\p{N} &\-\.\+\/]+$/u',$v)) fail_($lab.' tidak valid.');
        }
        if ($cat === '' || mb_strlen($cat)>40) fail_('Kategori wajib diisi.');
        $objects = optionalTable_('Product_Rules'); $found = -1; $existing = null;
        foreach ($objects as $i=>$r) if (js_upper(text_($r['BRAND'] ?? null)) === js_upper($orig !== '' ? $orig : $name)) { $found=$i; $existing=$r; break; }
        if ($existing && $orig !== '' && js_upper($name)!==js_upper($orig)) fail_('Nama klasifikasi existing dikunci. Buat klasifikasi baru bila nama harus berbeda.');
        foreach ($objects as $i=>$r) if ($i!==$found && js_upper(text_($r['BRAND'] ?? null))===js_upper($name)) fail_('Klasifikasi '.$name.' sudah ada.');
        $parents = brandRuleParents_(); $parentExists = js_some($parents,fn($x)=>js_upper($x)===js_upper($parent));
        if (!$parentExists && js_upper($parent)!==js_upper($name)) fail_('Brand induk '.$parent.' belum ada. Buat klasifikasi utama '.$parent.' terlebih dahulu.');
        $next = array_merge($existing ?? [], ['BRAND'=>$name,'BRAND_UTAMA'=>$parent,'MASUK_QTY'=>$qty?'true':'false','KATEGORI'=>$cat,'AKTIF'=>$active?'TRUE':'FALSE','CATATAN'=>$note,'UPDATED_BY'=>$u['nik'],'UPDATED_AT'=>gmdate('c')]);
        if ($found>=0) $objects[$found]=$next; else $objects[]=$next;
        $beforeRule = readGrid_('Product_Rules'); $beforeBrand = sheet_exists_('Master_Brand') ? readGrid_('Master_Brand') : [];
        $changes=[]; foreach (['BRAND_UTAMA','MASUK_QTY','KATEGORI','AKTIF','CATATAN'] as $h) { $a=text_($existing[$h]??''); $b=text_($next[$h]??''); if($a!==$b)$changes[]=$h.': '.$a.' → '.$b; }
        if (!$existing) $changes[]='KLASIFIKASI BARU';
        checkpoint_($u['nik'],'Brand & Klasifikasi '.$name.' · '.$reason);
        try {
            if (js_upper($parent)===js_upper($name)) brandWrite_($parent,$active,$note,$u['nik']);
            brandRuleWriteAll_($objects);
            $meta=meta_(); validateConfigChange_($db,$meta); publish_($meta,$db['raw'],$db['coverage'],$u['nik'],'BRAND_RULE '.$name.' '.$reason);
            audit_($u['nik'],'BRAND_KLASIFIKASI',$name.' ['.implode('; ',$changes).'] · '.$reason);
            unset($GLOBALS['DSM_BRM']);
            return ['rows'=>brandRows_($meta),'classifications'=>brandRuleRows_(),'parents'=>brandRuleParents_(),'categories'=>brandRuleCategories_()];
        } catch(Throwable $e) { restoreGrid_('Product_Rules',$beforeRule); if($beforeBrand) restoreGrid_('Master_Brand',$beforeBrand); throw $e; }
    });
}


/** Simpan ambang status dealer (bulan tanpa order) per brand. $rows: [{brand, idle, pasif}], brand '*' = standar. Kosong = ikut standar. */
function apiBrandThresholdSave($token, $rows = null, $reason = null) {
    $u = brandGuard_($token); $rows = is_array($rows) ? $rows : []; $reason = text_($reason);
    if (mb_strlen($reason) < 5) fail_('Isi alasan perubahan minimal 5 karakter.');
    return with_lock_(function () use ($u, $rows) {
        ensureTable_('Master_Brand', BRAND_HEADS); $g = readGrid_('Master_Brand'); $cur = array_slice($g, 1); $now = gmdate('c'); $by = [];
        foreach ($cur as $i => $r) $by[js_upper(text_($r[0] ?? null))] = $i;
        foreach ($rows as $x) {
            $b = text_($x['brand'] ?? null); if ($b === '') continue; $key = $b === '*' ? BRAND_STD : js_upper($b);
            $i = text_($x['idle'] ?? null); $p = text_($x['pasif'] ?? null);
            foreach ([$i, $p] as $v) if ($v !== '' && (!ctype_digit($v) || (int) $v < 1 || (int) $v > 36)) fail_('Ambang bulan harus angka 1–36.');
            if ($i !== '' && $p !== '' && (int) $p <= (int) $i) fail_('Pasif harus lebih besar dari Idle (' . ($b === '*' ? 'Standar' : $b) . ').');
            if (isset($by[$key])) { $r = $cur[$by[$key]]; $cur[$by[$key]] = [text_($r[0]), $r[1] ?? 'TRUE', $r[2] ?? '', $u['nik'], $now, $i, $p]; }
            else { $cur[] = [$b === '*' ? BRAND_STD : $b, 'TRUE', '', $u['nik'], $now, $i, $p]; $by[$key] = count($cur) - 1; }
        }
        putTable_('Master_Brand', BRAND_HEADS, array_values($cur)); unset($GLOBALS['DSM_BRM'], $GLOBALS['DSM_BRT']);
        data_rev_bump_('Master'); audit_($u['nik'], 'BRAND_THRESHOLD', count($rows) . ' brand');
        return ['thresholds' => brandStatusThresholds_()];
    });
}
