<?php
// Alamat pendek halaman DOS Internal (lihat). Hanya mengalihkan ke assets/dos/lihat.html.
header('Cache-Control: no-store');
header('X-Robots-Tag: noindex, nofollow');
header('Location: assets/dos/lihat.html', true, 302);
exit;
