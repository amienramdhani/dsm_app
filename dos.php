<?php
/**
 * DOS Internal: pintu data untuk halaman SCM (assets/dos/scm.html) dan halaman lihat (assets/dos/lihat.html).
 * Tanpa akun DSM. Semua perintah dicek dengan PIN / token bertanda tangan (lib/dos_internal.php).
 * POST {"a":"login","pin":"123456"} atau {"a":"data","t":"<token>"} dst.
 */
declare(strict_types=0);
error_reporting(E_ALL);
ini_set('display_errors', '0');
ini_set('memory_limit', '768M');
set_time_limit(120);

require_once __DIR__ . '/lib/data.php';
require_once __DIR__ . '/lib/dos_internal.php';

header('Content-Type: application/json; charset=utf-8');
header('Cache-Control: no-store');
header('X-Robots-Tag: noindex, nofollow');
if (extension_loaded('zlib') && !ini_get('zlib.output_compression') && str_contains($_SERVER['HTTP_ACCEPT_ENCODING'] ?? '', 'gzip')) ob_start('ob_gzhandler');

function dos_reply(array $d): void {
    $j = json_encode(js_norm($d), JSON_UNESCAPED_UNICODE | JSON_UNESCAPED_SLASHES | JSON_PARTIAL_OUTPUT_ON_ERROR | JSON_INVALID_UTF8_SUBSTITUTE);
    echo $j === false ? '{"ok":false,"message":"Gagal menyusun jawaban server."}' : $j;
    exit;
}

try {
    if (($_SERVER['REQUEST_METHOD'] ?? 'POST') !== 'POST') throw new AppError('Buka halaman DOS Internal dari alamat yang diberikan.');
    $body = json_decode((string) file_get_contents('php://input'), true);
    if (!is_array($body) || !isset($body['a'])) throw new AppError('Permintaan tidak valid.');
    dos_reply(['ok' => true, 'result' => dosApi_((string) $body['a'], $body)]);
} catch (AppError $e) {
    dos_reply(['ok' => false, 'message' => $e->getMessage()]);
} catch (Throwable $e) {
    error_log('[dos] ' . get_class($e) . ': ' . $e->getMessage() . ' @ ' . $e->getFile() . ':' . $e->getLine());
    dos_reply(['ok' => false, 'message' => 'Terjadi kesalahan di server.']);
}
