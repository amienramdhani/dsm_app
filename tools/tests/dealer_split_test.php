<?php
class AppError extends Exception {} function fail_($m): never { throw new AppError($m); }
function text_($v) { return trim((string) ($v ?? '')); } const UNIQ_COL = 'ID_DEALER';
function mcUniq_(array $r): string { return text_($r[UNIQ_COL] ?? null) ?: text_($r['KODE CUSTOMER'] ?? null); }
$s = file_get_contents(__DIR__ . '/../../lib/dealer_split.php'); foreach (['dsPlan_', 'dsCopyKeyed_'] as $f) { preg_match('/function ' . $f . '\(.*?\n}\n/s', $s, $m); eval($m[0]); }
$ok = 0; $bad = 0; $t = function ($n, $c) use (&$ok, &$bad) { if ($c) $ok++; else { $bad++; echo "FAIL $n\n"; } };
$rows = [['ID_DEALER' => '017.092', 'KODE CUSTOMER' => 'BT06208'], ['ID_DEALER' => 'BT06208', 'KODE CUSTOMER' => 'BT06208'], ['ID_DEALER' => 'X1', 'KODE CUSTOMER' => 'X1']];
$p = dsPlan_($rows, 'BT06208', '', ''); $t('kasus AZKA: baru BT06208, sisa 017.092', $p['new'] === 'BT06208' && $p['rest'] === '017.092' && $p['old'] === 'BT06208');
$p = dsPlan_($rows, '017.092', '', ''); $t('pisah 017.092: baru 017.092, sisa tetap BT06208', $p['new'] === '017.092' && $p['rest'] === 'BT06208');
try { dsPlan_($rows, 'X1', '', ''); $t('1 toko ditolak', false); } catch (AppError $e) { $t('1 toko ditolak', true); }
try { dsPlan_($rows, '017.092', 'X1', ''); $t('kode dipakai ditolak', false); } catch (AppError $e) { $t('kode dipakai ditolak', true); }
$k = dsCopyKeyed_([['KODE CUSTOMER' => 'BT06208', 'BRAND' => 'ITEL'], ['KODE CUSTOMER' => 'Z', 'BRAND' => 'ITEL']], 'KODE CUSTOMER', 'BT06208', '017.092');
$t('salin PIC', count($k) === 3 && $k[2]['KODE CUSTOMER'] === '017.092' && $k[0]['KODE CUSTOMER'] === 'BT06208');
echo "pass $ok, fail $bad\n";
