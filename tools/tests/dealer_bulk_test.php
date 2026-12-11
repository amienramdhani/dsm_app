<?php
/** Uji kamus judul kolom & No. HP upload dealer (tanpa database). php tools/tests/dealer_bulk_test.php */
if (PHP_SAPI !== 'cli') { http_response_code(404); exit; }
define('DSM_STORAGE', sys_get_temp_dir() . '/dsm_dbulk_test');
$root = dirname(__DIR__, 2);
foreach (['common', 'core', 'sheetio', 'auth', 'bulk'] as $f) require_once "$root/lib/$f.php";
$ok = 0; $bad = 0; $t = function ($n, $c) use (&$ok, &$bad) { if ($c) { $ok++; echo "  ✓ $n\n"; } else { $bad++; echo "  ✗ $n\n"; } };
$h = dealerHeadsIn_(['kode_dealer', 'Kode Dealer Induk', 'NO. HP', 'nama induk customer', 'NIK_SALES', 'Sub Region', 'KODE_DEALER_UNIQ'], DEALER_HEADERS);
$t('judul baru & lama dikenali', $h === ['ID_DEALER', 'KODE CUSTOMER', 'No. HP', 'NAMA INDUK CUSTOMER', 'NIK SALES', 'SUB REGION', 'ID_DEALER']);
$t('HP tanpa 0 diperbaiki', dealerPhone_('81234567890') === '081234567890' && dealerPhone_('0812-3456-7890') === '081234567890' && dealerPhone_('6281234567890') === '6281234567890');
$t('judul keluar ramah', dealerHeadsOut_(['KODE CUSTOMER', 'ID_DEALER', 'KOTA']) === ['KODE_DEALER_INDUK', 'KODE_DEALER', 'KOTA']);
$db = ['meta' => ['customers' => ['008.1' => ['nik' => 'S1', 'aliases' => ['BT0']]], 'people' => [['nik' => 'S1', 'nama' => 'SALES 1', 'role' => 'SALES', 'sales' => true, 'wilayah' => 'JAWA BARAT', 'portfolio' => 'BIG CIREBON']]]];
$u = ['nik' => 'X', 'role' => 'SUPER ADMIN'];
$r = validateDealers_([['ID_DEALER' => 'BT9', 'KODE CUSTOMER' => '008.1', 'NAMA INDUK CUSTOMER' => 'TOKO A', 'NIK SALES' => 'S1', 'No. HP' => '81234567890']], $db, $u);
$t('No. HP tersimpan & dinormalkan', ($r[0]['No. HP'] ?? '') === '081234567890');
$r = validateDealers_([['ID_DEALER' => '', 'KODE CUSTOMER' => 'NEW1', 'NAMA INDUK CUSTOMER' => 'TOKO B', 'NIK SALES' => 'S1']], $db, $u);
$t('KODE_DEALER kosong = ikut induk', $r[0]['ID_DEALER'] === 'NEW1');
try { validateDealers_([['ID_DEALER' => 'BT0', 'KODE CUSTOMER' => '008.1', 'NAMA INDUK CUSTOMER' => 'X', 'NIK SALES' => 'S1']], $db, $u); $t('kode dobel ditolak', false); } catch (Throwable $e) { $t('kode dobel ditolak dengan bahasa KODE_DEALER', str_contains($e->getMessage(), 'KODE_DEALER BT0')); }
echo "\n$ok lulus, $bad gagal\n"; exit($bad ? 1 : 0);
