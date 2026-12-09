<?php
$src = file_get_contents(__DIR__ . '/../../lib/default_fix.php');
preg_match('/function dfIsVac_[^\n]*\n/', $src, $a); preg_match('/function dfPlan_.*?\n}\n/s', $src, $b);
eval($a[0] . $b[0]);
$ok = 0; $bad = 0; $t = function ($n, $c) use (&$ok, &$bad) { if ($c) $ok++; else { $bad++; echo "FAIL $n\n"; } };
$p = dfPlan_(['A' => ['nama' => 'a', 'master' => 'OLD', 'owners' => ['REALME' => 'N1', 'SAMSUNG' => 'N1', 'ITEL' => 'N2']]]);
$t('mayoritas', count($p) === 1 && $p[0]['proposed'] === 'N1' && $p[0]['status'] === 'OK');
$p = dfPlan_(['B' => ['master' => 'N1', 'owners' => ['X' => 'N1', 'Y' => 'N2']]]); $t('master masih pegang → lewat', !$p);
$p = dfPlan_(['C' => ['master' => 'OLD', 'owners' => ['X' => 'N1', 'Y' => 'N2']]]); $t('seri → MANUAL', $p[0]['status'] === 'MANUAL' && $p[0]['proposed'] === null && count($p[0]['cands']) === 2);
$p = dfPlan_(['D' => ['master' => 'OLD', 'owners' => ['X' => 'VAC-JKT', 'Y' => 'VAC-JKT']]]); $t('semua vacant → SKIP', $p[0]['status'] === 'SKIP');
$p = dfPlan_(['E' => ['master' => 'OLD', 'owners' => ['X' => 'VAC-JKT', 'Y' => 'N3']]]); $t('vacant diabaikan', $p[0]['proposed'] === 'N3');
$p = dfPlan_(['F' => ['master' => 'OLD', 'owners' => []]]); $t('tanpa owner', !$p);
$p = dfPlan_(['Z' => ['master' => 'O', 'owners' => ['X' => 'N1']], 'A' => ['master' => 'O', 'owners' => ['X' => 'N1']]]); $t('urut', $p[0]['dealer'] === 'A');
echo "pass $ok, fail $bad\n"; exit($bad ? 1 : 0);
