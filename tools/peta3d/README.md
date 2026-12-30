# Peta 3D Beranda (tidak dikirim ke Amien)
- `peta3d.src.js` mesin peta, `bangun.sh` membuat `assets/peta/peta3d.js`. `gaya.py` membuat `assets/peta_region.css`.
- `peta3.json` batas region, `tinggi.json` relief, `assets/peta/tanah.jpg` tekstur (dibuat `bake.py`; bahan mentahnya di doc/mockup/2026-12-30/sumber-peta-3d).
- Pembagian region: SUMATERA BAG. UTARA = Aceh, Sumut. BAG. TENGAH = Riau, Kepri, Sumbar, Jambi. BAG. SELATAN = Sumsel, Bengkulu, Lampung, Babel. JABODETABEK = DKI, Banten, Bogor, Depok, Bekasi. JAWA TENGAH termasuk DIY. JAWA TIMUR termasuk Bali, NTB, NTT. SULAWESI SELATAN = Sulsel, Sulbar, Sultra. SULAWESI UTARA = Sulut, Gorontalo.
- Region baru atau ganti nama: nama di `peta3.json` (properti `r`) dan `PIN` harus sama dengan nama REGION di DSM. Yang tidak dikenal disebut di keterangan bawah peta, angkanya tetap di total.
