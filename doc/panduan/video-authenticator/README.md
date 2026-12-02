# Video tutorial: Login Pertama DSM pakai Google Authenticator

| File | Format | Durasi |
|---|---|---|
| `DSM-Login-Authenticator-Versi-HP.mp4` | 1080x1920 (9:16), H.264 | 118 detik |
| `DSM-Login-Authenticator-Versi-Laptop.mp4` | 1920x1080 (16:9), H.264 | 117 detik |

Bernarasi suara perempuan (AI, offline: Supertonic 3, speaker id 1 / "nomor 2"; lisensi model OpenRAIL-M). Semua data contoh; QR diburamkan + cap CONTOH.

## Render ulang
```
python3 capture.py          # rekam layar DSM asli (php -S lokal, api.php di-mock) -> _shots/
python3 narasi.py           # susun narasi -> _audio/ (butuh numpy, soundfile, sherpa-onnx)
python3 render.py stills    # contoh frame untuk dicek -> _stills/
python3 render.py           # dua MP4
python3 render.py adegan=0  # ulang adegan tertentu saja
```
Butuh PHP, Python + Playwright (Chromium), ffmpeg, font Inter.

- Teks, durasi, urutan adegan: `compose.html` (`hpScenes`, `lapScenes`, `install`).
- Naskah suara: `narasi.py`. Klip yang sudah dipilih ada di `suara/`; kalimat baru/diubah disintesis ulang
  (perlu model, lihat keterangan di awal `narasi.py`). Hasil sintesis tiap kali sedikit beda, dengarkan dulu.
  Durasi adegan otomatis dipanjangkan mengikuti suara; jalankan `render.py` penuh setelahnya.
- Layar DSM = tangkapan asli `index.php`. Kalau tampilan login/2FA berubah, jalankan ulang `capture.py`.
- Layar Play Store, App Store, dan Google Authenticator = **ilustrasi gambar ulang**, mengikuti
  `doc/panduan/Panduan-Login-DSM-Google-Authenticator.pdf`.

## Perlu dicek di HP asli
- Dialog "Tambahkan kode?" dari tombol BUKA DI AUTHENTICATOR (Android dan iPhone).
- Label menu "Masukkan kunci penyiapan", "Berbasis waktu", dan tombol "Dapatkan" di App Store.
- Layar DSM masih menulis "Masukkan kunci setelan" (beda dengan video/PDF); sengaja tidak diubah.
