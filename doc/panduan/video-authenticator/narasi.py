"""Narasi suara perempuan (Supertonic 3, offline, sid=1 alias "nomor 2"). Hasil: _audio/<versi>.wav + _audio/durasi.json
Model (sekali unduh, tidak disimpan di repo), ekstrak lalu arahkan env SUPERTONIC_DIR ke foldernya:
https://github.com/k2-fsa/sherpa-onnx/releases/download/tts-models/sherpa-onnx-supertonic-3-tts-int8-2026-05-11.tar.bz2
Pakai: pip install sherpa-onnx soundfile && SUPERTONIC_DIR=... python3 narasi.py && python3 render.py"""
import os, json, hashlib, pathlib, numpy as np, soundfile as sf, sherpa_onnx
HERE = pathlib.Path(__file__).resolve().parent
OUT = HERE / '_audio'; (OUT / 'klip').mkdir(parents=True, exist_ok=True)
D = os.environ.get('SUPERTONIC_DIR', '').rstrip('/') + '/'
SUARA = HERE / 'suara'; SUARA.mkdir(exist_ok=True)   # klip terpilih; model cuma dipakai untuk kalimat baru
SID, SPEED = 1, 1.08

# hapus file di suara/ untuk membuat ulang suaranya
# per adegan: (durasi asli, [(mulai paling cepat, kalimat), ...])  — ejaan sengaja fonetis (D S M, Q R)
INSTALL = [
 (6, [(.2, 'Pertama, buka Play Store! Cari Google Authenticator, buatan Google, lalu instal.')]),
 (5, [(.2, 'Pakai iPhone? Cari di App Store, terus tekan Dapatkan!')]),
 (5, [(.2, 'Sudah terpasang? Tekan Buka,'), (3.2, 'lalu Mulai!')]),
 (6, [(.2, 'Sebaiknya login akun Google, biar kodenya aman kalau ganti HP.')])]
BACKUP = [(.2, 'Ini penting! Simpan kode cadangan, karena cuma muncul sekali!')]
TIPS = (7, [(.2, 'Kode ditolak? Pastikan jam HP otomatis. HP hilang? Pakai kode cadangan, atau hubungi admin.')])
END = (5, [(.2, 'Simpan kode cadanganmu, jangan kirim kode ke siapa pun. Kendala? Hubungi admin. Semangat!')])

HP = [(5, [(.15, 'Halo! Yuk, login pertama dé és ém pakai Google Authenticator!')])] + INSTALL + [
 (8, [(.2, 'Sekarang buka dé és ém. Masukkan nik dan pin kamu,'), (6.2, 'lalu tekan Masuk!')]),
 (4, [(.2, 'Nah, muncul layar Aktifkan Authenticator.')]),
 (6, [(.2, 'Karena di HP yang sama, tinggal tekan, Buka di Authenticator!')]),
 (6, [(.2, 'Muncul tulisan, tambahkan kode?'), (3.6, 'Tekan Tambahkan. Beres!')]),
 (5, [(.2, 'Kalau nggak kebuka, tenang! Tekan Salin kunci.')]),
 (9, [(.2, 'Tekan tombol tambah, pilih Masukkan kunci penyiapan.'), (2.9, 'Akunnya dé és ém, tempel kuncinya, pilih Berbasis waktu,'), (7.6, 'lalu Tambahkan!')]),
 (7, [(.2, 'Mantap! Muncul enam angka dé és ém, yang ganti tiap tiga puluh detik.')]),
 (4, [(.2, 'Balik ke dé és ém, lalu tekan Lanjut!')]),
 (8, [(.4, 'Ketik, enam angkanya,'), (4.8, 'lalu tekan Verifikasi dan Aktifkan!')]),
 (9, BACKUP + [(5.2, 'Centang, lalu Lanjutkan!')]),
 (9, [(.2, 'Login berikutnya, masukkan nik dan pin,'), (4.0, 'ketik, kode enam angka,'), (7.0, 'lalu Masuk. Gampang kan!')]),
 TIPS, END]

LAPTOP = [(5, [(.15, 'Halo! Yuk, login pertama dé és ém pakai Google Authenticator. Ini versi laptop!')])] + INSTALL + [
 (9, [(.2, 'Di laptop, buka dé és ém. Masukkan nik dan pin,'), (6.8, 'lalu klik Masuk!')]),
 (5, [(.2, 'Muncul kode Q R. Sekarang, ambil HP kamu!')]),
 (6, [(.2, 'Buka Authenticator, lalu tekan tombol tambah.')]),
 (10, [(.2, 'Pilih Pindai kode Q R, lalu izinkan kamera.'), (4.0, 'Arahkan ke layar laptop.'), (7.3, 'Yes, berhasil!')]),
 (8, [(.2, 'Mantap! Di HP muncul enam angka, yang ganti tiap tiga puluh detik.')]),
 (5, [(.4, 'Di laptop, klik Lanjut!')]),
 (9, [(.3, 'Lihat angka di HP, ketik, di laptop,'), (5.5, 'lalu klik Verifikasi dan Aktifkan!')]),
 (10, BACKUP + [(5.8, 'Centang, lalu Lanjutkan!')]),
 (10, [(.2, 'Login berikutnya, masukkan nik dan pin,'), (4.5, 'ketik, kode enam angka dari HP,'), (8.1, 'lalu Masuk. Gampang kan!')]),
 TIPS, END]

_tts = None
def buat(text):
    """Satu kali sintesis (hasilnya sedikit beda tiap kali)."""
    global _tts
    if _tts is None:
        _tts = sherpa_onnx.OfflineTts(sherpa_onnx.OfflineTtsConfig(model=sherpa_onnx.OfflineTtsModelConfig(num_threads=2,
            supertonic=sherpa_onnx.OfflineTtsSupertonicModelConfig(duration_predictor=D+'duration_predictor.int8.onnx', text_encoder=D+'text_encoder.int8.onnx',
            vector_estimator=D+'vector_estimator.int8.onnx', vocoder=D+'vocoder.int8.onnx', tts_json=D+'tts.json', unicode_indexer=D+'unicode_indexer.bin', voice_style=D+'voice.bin'))))
    g = sherpa_onnx.GenerationConfig(); g.sid = SID; g.speed = SPEED; g.num_steps = 16; g.extra = {'lang': 'id'}
    a = _tts.generate(text + ' ...', g); x = np.array(a.samples, dtype=np.float32); sr = a.sample_rate   # "..." menjaga ujung kalimat
    nz = np.where(np.abs(x) > .006)[0]                      # buang hening di ujung
    return x[max(0, nz[0]-int(.04*sr)):nz[-1]+int(.12*sr)], sr

def klip(text):
    return SUARA / (hashlib.md5(text.encode()).hexdigest()[:10] + '.flac')

def say(text):
    f = klip(text)
    if not f.exists():
        x, sr = buat(text); sf.write(f, x, sr)
    return sf.read(f, dtype='float32')

def main():
    durasi = {}
    for v, adegan in (('hp', HP), ('laptop', LAPTOP)):
        trek, durasi[v] = [], []
        for i, (asli, kal) in enumerate(adegan):
            end, taruh = 0, []
            for mulai, t in kal:
                x, sr = say(t); s = max(mulai, end + .12 if end else mulai)
                taruh.append((s, x)); end = s + len(x) / sr
                if s - mulai > .6: print(f'  {v} adegan {i}: telat {s-mulai:.1f} dtk: {t}')
            d = max(asli, np.ceil((end + .35) * 10) / 10)           # adegan dipanjangkan bila kalimatnya belum selesai
            buf = np.zeros(round(d * 30) * sr // 30, np.float32)
            for s, x in taruh:
                k = int(s * sr); buf[k:k+len(x)] += x[:len(buf)-k]
            trek.append(buf); durasi[v].append(float(d))
            if d > asli: print(f'  {v} adegan {i}: {asli} -> {d} dtk')
        sf.write(OUT / f'{v}.wav', np.concatenate(trek), sr)
        print(v, 'total', round(sum(durasi[v]), 1), 'dtk')
    (OUT / 'durasi.json').write_text(json.dumps(durasi))

if __name__ == '__main__':
    main()
