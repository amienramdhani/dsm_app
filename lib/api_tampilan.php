<?php
/** Tampilan Beranda HP & popup hari libur (25 Des 2026, mockup dsm-tampilan-beranda-libur-v1).
 *  Setelan disimpan di _props TAMPILAN_CFG (JSON), foto di storage/tampilan (nama acak, disajikan tampilan_img.php).
 *  Tanpa setelan = DSM memakai bawaan di assets/tampilan.js. */
const TMP_EFEK = ['', 'KILAT', 'KILAT2', 'HUJAN', 'BADAI', 'SALJU', 'KEMBANG', 'CONFETTI'];
/** 26 Des 2026: Beranda versi MANAGEMENT (foto dan tulisan sendiri, disimpan di kunci M). Jabatan lain = tim lapangan. */
const TMP_MANAJEMEN = ['HEAD OF SALES', 'CHIEF OPERATING OFFICER', 'CHIEF COMMERCIAL OFFICER', 'BOARD OF DIRECTOR'];
const TMP_FOTO_RE = '/^[a-f0-9]{20}\.(jpg|png|webp|gif)$/D';

function tmpGuard_($token): array {
    $u = guard_($token);
    if (!in_array($u['role'], ['ADMIN', 'SUPER ADMIN'], true)) fail_('Hanya Admin dan Super Admin yang bisa mengatur tampilan.');
    return $u;
}
function tmpDir_(): string { return storage_dir_('tampilan'); }
function tmpCfg_(): array { $j = prop_get_('TAMPILAN_CFG'); $c = $j ? json_decode($j, true) : null; return is_array($c) ? $c : []; }
function tmpTx_($v, int $n): string { $s = trim((string) preg_replace('/[\x00-\x08\x0B-\x1F\x7F]/u', '', is_scalar($v) ? (string) $v : '')); return mb_substr($s, 0, $n); }
function tmpJam_($v, string $def = ''): string { $v = is_string($v) ? $v : ''; return preg_match('/^([01]\d|2[0-3]):[0-5]\d$/D', $v) ? $v : ($def !== '' ? $def : fail_('Jam tidak valid.')); }
function tmpTgl_($v): string { $v = is_string($v) ? $v : ''; if (!preg_match('/^(\d{4})-(\d\d)-(\d\d)$/D', $v, $m) || !checkdate((int) $m[2], (int) $m[3], (int) $m[1])) fail_('Tanggal tidak valid.'); return $v; }
/** Foto: kosong, foto bawaan ("hero:pagi"), atau berkas unggahan yang benar-benar ada. */
function tmpIm_($v): string {
    $v = is_string($v) ? $v : ''; if ($v === '') return '';
    if (preg_match('/^hero:(m_)?(pagi|siang|sore|malam|badai)$/D', $v)) return $v;
    if (preg_match(TMP_FOTO_RE, $v) && is_file(tmpDir_() . '/' . $v)) return $v;
    fail_('Foto tidak ditemukan di server. Unggah ulang fotonya.');
}
function tmpEf_($v): string { $v = is_string($v) ? $v : ''; return in_array($v, TMP_EFEK, true) ? $v : ''; }
function tmpMn_(string $j): int { return (int) substr($j, 0, 2) * 60 + (int) substr($j, 3, 2); }

function tmpNormJadwal_($rows): array {
    if (!is_array($rows)) fail_('Data jadwal tidak valid.'); if (count($rows) > 150) fail_('Jadwal maksimal 150. Hapus jadwal lama dulu.');
    $out = []; $ids = [];
    foreach (array_values($rows) as $r) {
        if (!is_array($r)) fail_('Data jadwal tidak valid.');
        $id = (int) ($r['id'] ?? 0); if ($id < 1 || isset($ids[$id])) fail_('Data jadwal tidak valid.'); $ids[$id] = 1;
        $n = tmpTx_($r['n'] ?? '', 60); if ($n === '') fail_('Isi nama jadwal dulu.');
        $p = !empty($r['p']) ? 1 : 0; $b = !empty($r['b']) ? 1 : 0; if (!$p && !$b) fail_($n . ': pilih minimal satu tempat tampil.');
        $u = in_array($r['u'] ?? '', ['SEKALI', 'TAHUNAN', 'MINGGU'], true) ? $r['u'] : 'SEKALI';
        $ja = tmpJam_($r['ja'] ?? null, '00:00'); $jz = tmpJam_($r['jz'] ?? null, '23:59');
        if ($u === 'MINGGU') { $a = $z = ''; if ($jz <= $ja) fail_($n . ': jam selesai harus setelah jam mulai.'); }
        else {
            $a = tmpTgl_($r['a'] ?? null); $z = tmpTgl_($r['z'] ?? null);
            if ($a . $ja >= $z . $jz) fail_($n . ': waktu selesai harus setelah waktu mulai.');
            if ($u === 'TAHUNAN' && strtotime($z) - strtotime($a) > 300 * 86400) fail_($n . ': jadwal tiap tahun maksimal 300 hari.');
        }
        $out[] = ['id' => $id, 'n' => $n, 'p' => $p, 'b' => $b, 'ke' => in_array($r['ke'] ?? '', ['L', 'M'], true) ? $r['ke'] : '', 'u' => $u, 'a' => $a, 'z' => $z, 'ja' => $ja, 'jz' => $jz, 'im' => tmpIm_($r['im'] ?? ''), 'ef' => tmpEf_($r['ef'] ?? ''), 'bd' => $p && $b && !empty($r['bd']) ? 1 : 0,
            'im2' => tmpIm_($r['im2'] ?? ''), 'ef2' => tmpEf_($r['ef2'] ?? ''), 'ju' => tmpTx_($r['ju'] ?? '', 80), 'is' => tmpTx_($r['is'] ?? '', 400), 'bn' => tmpTx_($r['bn'] ?? '', 24), 'ch' => tmpTx_($r['ch'] ?? '', 60), 'on' => !empty($r['on']) ? 1 : 0];
    }
    return $out;
}
function tmpNormBawaan_($d): array {
    if (!is_array($d) || !is_array($d['B'] ?? null) || !is_array($d['PD'] ?? null)) fail_('Data tampilan bawaan tidak valid.');
    $wajib = ['pagi' => 'PAGI', 'siang' => 'SIANG', 'sore' => 'SORE', 'malam' => 'MALAM', 'minggu' => 'HARI MINGGU', 'libur' => 'HARI LIBUR']; $out = []; $ada = []; $x = 0;
    foreach (array_values($d['B']) as $r) {
        if (!is_array($r)) fail_('Data tampilan bawaan tidak valid.');
        $k = (string) ($r['k'] ?? ''); $o = ['k' => $k, 't' => tmpTx_($r['t'] ?? '', 60), 'im' => tmpIm_($r['im'] ?? ''), 'ef' => tmpEf_($r['ef'] ?? '')];
        if (isset($ada[$k])) fail_('Data tampilan bawaan tidak valid.');
        if (isset($wajib[$k])) { $o['n'] = $wajib[$k]; $o['j'] = in_array($k, ['minggu', 'libur'], true) ? '' : tmpJam_($r['j'] ?? null); $o['s'] = tmpTx_($r['s'] ?? '', 24); }
        else {
            if (!preg_match('/^x\d{1,16}$/D', $k)) fail_('Data tampilan bawaan tidak valid.'); if (++$x > 12) fail_('Jam tambahan maksimal 12.');
            $o += ['x' => 1, 'n' => tmpTx_($r['n'] ?? '', 16) ?: 'JAM', 'j' => tmpJam_($r['j'] ?? null), 'z' => tmpJam_($r['z'] ?? null), 's' => tmpTx_($r['s'] ?? '', 24)];
            if ($o['z'] <= $o['j']) fail_('Jam selesai ' . $o['n'] . ' harus setelah jam mulai.');
        }
        $ada[$k] = 1; $out[] = $o;
    }
    foreach ($wajib as $k => $_) if (!isset($ada[$k])) fail_('Data tampilan bawaan tidak lengkap.');
    $pk = array_filter($out, fn($o) => $o['j'] !== '' && empty($o['x'])); if (count(array_unique(array_column($pk, 'j'))) < count($pk)) fail_('Ada dua waktu dengan jam mulai yang sama.');
    $xs = array_values(array_filter($out, fn($o) => !empty($o['x']))); usort($xs, fn($a, $b) => strcmp($a['j'], $b['j']));
    for ($i = 1; $i < count($xs); $i++) if ($xs[$i]['j'] < $xs[$i - 1]['z']) fail_('Jam ' . $xs[$i]['n'] . ' bertabrakan dengan ' . $xs[$i - 1]['n'] . '.');
    $p = $d['PD'];
    return ['B' => $out, 'PD' => ['ju' => tmpTx_($p['ju'] ?? '', 80), 'is' => tmpTx_($p['is'] ?? '', 400), 'bn' => tmpTx_($p['bn'] ?? '', 24), 'im' => tmpIm_($p['im'] ?? ''), 'ef' => tmpEf_($p['ef'] ?? '')]];
}
function tmpNormCapai_($d): array {
    if (!is_array($d) || !is_array($d['T'] ?? null) || !is_array($d['PS'] ?? null)) fail_('Data pencapaian tidak valid.');
    if (count($d['T']) < 2 || count($d['T']) > 12) fail_('Tingkat pencapaian harus 2 sampai 12.');
    $out = []; $m0 = [];
    foreach (array_values($d['T']) as $r) {
        $m = max(0, min(300, (int) round((float) ($r['m'] ?? 0)))); if (isset($m0[$m])) fail_('Ada dua tingkat dengan batas yang sama.'); $m0[$m] = 1;
        $n = tmpTx_($r['n'] ?? '', 40); if ($n === '') fail_('Isi tulisan kartu di semua tingkat.');
        $c = (string) ($r['c'] ?? ''); $out[] = ['m' => $m, 'n' => $n, 't' => tmpTx_($r['t'] ?? '', 60), 'im' => tmpIm_($r['im'] ?? ''), 'ef' => tmpEf_($r['ef'] ?? ''), 'c' => preg_match('/^#[0-9A-Fa-f]{6}$/D', $c) ? $c : '#0B5CAD'];
    }
    if (!isset($m0[0])) fail_('Harus ada satu tingkat mulai dari 0%.');
    usort($out, fn($a, $b) => $b['m'] <=> $a['m']); $p = $d['PS'];
    return ['T' => $out, 'PS' => ['d' => ($p['d'] ?? '') === 'CAPAI' ? 'CAPAI' : 'PACE', 'h' => max(1, min(31, (int) ($p['h'] ?? 6))), 'g' => !empty($p['g']) ? 1 : 0]];
}
function tmpDipakai_(array $c): array { $o = []; array_walk_recursive($c, function ($v) use (&$o) { if (is_string($v) && preg_match(TMP_FOTO_RE, $v)) $o[$v] = 1; }); return $o; }
function tmpFotoList_(array $c): array {
    $use = tmpDipakai_($c); $nm = $c['foto'] ?? []; $o = [];
    foreach (scandir(tmpDir_()) ?: [] as $f) if (preg_match(TMP_FOTO_RE, $f)) { $p = tmpDir_() . '/' . $f; $o[] = ['f' => $f, 'n' => (string) ($nm[$f] ?? 'Foto'), 'kb' => (int) ceil(filesize($p) / 1024), 'at' => (int) filemtime($p), 'pakai' => isset($use[$f])]; }
    usort($o, fn($a, $b) => $b['at'] <=> $a['at']); return $o;
}
function tmpAdminOut_(array $u): array { $c = tmpCfg_(); $f = tmpFotoList_($c); unset($c['foto']); return ['cfg' => (object) $c, 'foto' => $f, 'hol' => anaHol_(), 'holn' => (object) anaHolNames_(), 'superuser' => $u['role'] === 'SUPER ADMIN']; }
/** Dikirim ke semua akun saat masuk: tanpa jadwal yang dimatikan atau sudah lewat. */
function tmpPublic_(string $role = ''): ?array {
    $g = in_array($role, TMP_MANAJEMEN, true) ? 'M' : 'L'; $c = tmpCfg_(); if (!$c && $g === 'L') return null; $y = gmdate('Y-m-d', time() - 86400);
    $m = is_array($c['M'] ?? null) ? $c['M'] : []; unset($c['foto'], $c['M']); if ($g === 'M') { unset($c['B'], $c['PD'], $c['T'], $c['PS']); $c = $m + $c; }
    if (isset($c['J'])) $c['J'] = array_values(array_filter($c['J'], fn($j) => $j['on'] && ($j['u'] !== 'SEKALI' || $j['z'] >= $y) && in_array($j['ke'] ?? '', ['', $g], true)));
    $c['g'] = $g; return $c;
}

function apiTampilanAdmin($token) { return tmpAdminOut_(tmpGuard_($token)); }
function apiTampilanSave($token, $bagian = null, $data = null, $rev = null) {
    $u = tmpGuard_($token);
    return with_lock_named_('dsm_tampilan', function () use ($u, $bagian, $data, $rev) {
        $c = tmpCfg_(); $r0 = (int) ($c['rev'] ?? 0);
        if ((int) $rev !== $r0) fail_('Setelan ini baru saja diubah orang lain. Muat ulang halaman, lalu ulangi perubahannya.');
        if ($bagian === 'JADWAL') $c['J'] = tmpNormJadwal_($data);
        elseif ($bagian === 'BAWAAN_M' || $bagian === 'CAPAI_M') {
            $m = is_array($c['M'] ?? null) ? $c['M'] : []; $ks = $bagian === 'BAWAAN_M' ? ['B', 'PD'] : ['T', 'PS']; foreach ($ks as $k) unset($m[$k]);
            if ($data !== null) $m = array_merge($m, $bagian === 'BAWAAN_M' ? tmpNormBawaan_($data) : tmpNormCapai_($data));
            if ($m) $c['M'] = $m; else unset($c['M']);
        }
        elseif ($bagian === 'BAWAAN') { if ($data === null) unset($c['B'], $c['PD']); else { $n = tmpNormBawaan_($data); $c['B'] = $n['B']; $c['PD'] = $n['PD']; } }
        elseif ($bagian === 'CAPAI') { if ($data === null) unset($c['T'], $c['PS']); else { $n = tmpNormCapai_($data); $c['T'] = $n['T']; $c['PS'] = $n['PS']; } }
        else fail_('Bagian tidak dikenal.');
        $c['rev'] = $r0 + 1; $j = json_encode($c, JSON_UNESCAPED_UNICODE | JSON_UNESCAPED_SLASHES);
        if ($j === false) fail_('Setelan tidak bisa disimpan.'); prop_set_('TAMPILAN_CFG', $j);
        audit_($u['nik'], 'TAMPILAN_SIMPAN', $bagian . ($data === null ? ' kembali ke awal' : ''));
        return tmpAdminOut_($u);
    });
}
function apiTampilanFoto($token, $data = null, $nama = null) {
    $u = tmpGuard_($token);
    if (!is_string($data) || !preg_match('#^data:image/(?:jpeg|png|webp|gif);base64,#', substr($data, 0, 40), $m)) fail_('Gambar harus PNG, JPG, WEBP, atau GIF.');
    $bin = base64_decode(substr($data, strlen($m[0])), true); if ($bin === false || $bin === '') fail_('File gambar tidak valid.');
    if (strlen($bin) > 3145728) fail_('Gambar maksimal 3 MB.');
    $i = @getimagesizefromstring($bin); $ext = [IMAGETYPE_JPEG => 'jpg', IMAGETYPE_PNG => 'png', IMAGETYPE_WEBP => 'webp', IMAGETYPE_GIF => 'gif'][$i[2] ?? 0] ?? null;
    if (!$ext) fail_('File gambar tidak valid.'); if ($i[0] > 4000 || $i[1] > 4000) fail_('Ukuran gambar maksimal 4000 px.');
    return with_lock_named_('dsm_tampilan', function () use ($u, $bin, $ext, $nama) {
        if (count(glob(tmpDir_() . '/*.*') ?: []) >= 200) fail_('Koleksi foto sudah 200. Hapus foto yang tidak dipakai dulu.');
        $f = substr(hash('sha256', $bin), 0, 20) . '.' . $ext; $p = tmpDir_() . '/' . $f;
        if (!is_file($p) && file_put_contents($p, $bin, LOCK_EX) !== strlen($bin)) { @unlink($p); fail_('Foto gagal disimpan. Cek izin folder storage/tampilan.'); }
        $c = tmpCfg_(); $c['foto'][$f] = $c['foto'][$f] ?? (tmpTx_($nama, 60) ?: 'Foto'); prop_set_('TAMPILAN_CFG', json_encode($c, JSON_UNESCAPED_UNICODE | JSON_UNESCAPED_SLASHES));
        audit_($u['nik'], 'TAMPILAN_FOTO', $f);
        return ['f' => $f, 'foto' => tmpFotoList_($c)];
    });
}
function apiTampilanFotoHapus($token, $f = null) {
    $u = tmpGuard_($token); if (!is_string($f) || !preg_match(TMP_FOTO_RE, $f)) fail_('Foto tidak valid.');
    return with_lock_named_('dsm_tampilan', function () use ($u, $f) {
        $c = tmpCfg_(); $nm = $c['foto'] ?? []; unset($c['foto']); if (isset(tmpDipakai_($c)[$f])) fail_('Foto ini masih dipakai. Lepas dulu dari jadwal atau tampilannya.');
        @unlink(tmpDir_() . '/' . $f); unset($nm[$f]); if ($nm) $c['foto'] = $nm; prop_set_('TAMPILAN_CFG', json_encode($c, JSON_UNESCAPED_UNICODE | JSON_UNESCAPED_SLASHES));
        audit_($u['nik'], 'TAMPILAN_FOTO_HAPUS', $f); return ['foto' => tmpFotoList_($c)];
    });
}

/** Warna & urutan region di tabel Brand per Region (26 Des 2026). _props REGION_WARNA: rev, u (PULAU|SEMUA), g (kelompok: k, n, w), m (REGION => k). Null = bawaan di assets/brand_region.js. */
function rgwCfg_(): ?array { $j = prop_get_('REGION_WARNA'); $c = $j ? json_decode($j, true) : null; if (!is_array($c) || !is_array($c['g'] ?? null)) return null; $c['m'] = (object) ($c['m'] ?? []); return $c; }
function rgwRev_(): int { $c = json_decode((string) prop_get_('REGION_WARNA'), true); return (int) ($c['rev'] ?? 0); }
function rgwOut_(): array {
    $r = []; foreach (snapshot_()['meta']['people'] ?? [] as $p) { $w = text_($p['wilayah'] ?? null); if ($w !== '' && in_array($p['role'] ?? '', ['SALES', 'ASM', 'RGM'], true)) $r[$w] = 1; }
    $live = function_exists('regionLive_') ? regionLive_(snapshot_()['meta'])['big'] : $r; $r = array_map('strval', array_keys(array_intersect_key($r, $live) ?: $r)); sort($r, SORT_STRING);
    return ['cfg' => rgwCfg_() ?? ['rev' => rgwRev_()], 'regions' => $r];
}
function apiRegionWarnaAdmin($token) { tmpGuard_($token); return rgwOut_(); }
function apiRegionWarnaSave($token, $data = null, $rev = null) {
    $u = tmpGuard_($token);
    return with_lock_named_('dsm_region_warna', function () use ($u, $data, $rev) {
        $r0 = rgwRev_(); if ((int) $rev !== $r0) fail_('Setelan ini baru saja diubah orang lain. Muat ulang halaman, lalu ulangi perubahannya.');
        $c = ['rev' => $r0 + 1];
        if ($data !== null) {
            if (!is_array($data) || !is_array($data['g'] ?? null) || !is_array($data['m'] ?? null)) fail_('Data tidak valid.');
            if (count($data['g']) > 8) fail_('Kelompok maksimal 8.'); if (count($data['m']) > 100) fail_('Data region tidak valid.');
            $g = []; $ids = []; $nms = [];
            foreach (array_values($data['g']) as $x) {
                $k = is_array($x) && is_string($x['k'] ?? null) ? $x['k'] : ''; if (!preg_match('/^k\d{1,15}$/D', $k) || isset($ids[$k])) fail_('Data kelompok tidak valid.');
                $n = js_upper(tmpTx_($x['n'] ?? '', 20)); if ($n === '') fail_('Isi nama kelompok dulu.'); if (isset($nms[$n])) fail_('Nama kelompok ' . $n . ' dipakai dua kali.');
                $w = (int) ($x['w'] ?? 0); if ($w < 0 || $w > 7) fail_('Warna tidak valid.'); $ids[$k] = 1; $nms[$n] = 1; $g[] = ['k' => $k, 'n' => $n, 'w' => $w];
            }
            $m = []; foreach ($data['m'] as $r => $k) { $r = js_upper(tmpTx_((string) $r, 80)); if ($r !== '') $m[$r] = is_string($k) && isset($ids[$k]) ? $k : ''; }
            $c += ['u' => ($data['u'] ?? '') === 'SEMUA' ? 'SEMUA' : 'PULAU', 'g' => $g, 'm' => (object) $m];
        }
        $j = json_encode($c, JSON_UNESCAPED_UNICODE | JSON_UNESCAPED_SLASHES); if ($j === false) fail_('Setelan tidak bisa disimpan.'); prop_set_('REGION_WARNA', $j);
        audit_($u['nik'], 'REGION_WARNA_SIMPAN', $data === null ? 'kembali ke awal' : count($c['g']) . ' kelompok, urutan ' . $c['u']);
        return rgwOut_();
    });
}
