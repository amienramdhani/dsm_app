<?php
// Alamat pendek halaman DOS Internal (scm). Hanya mengalihkan ke assets/dos/scm.html.
header('Cache-Control: no-store');
header('X-Robots-Tag: noindex, nofollow');
header('Location: assets/dos/scm.html', true, 302);
exit;
