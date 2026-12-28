export LAMBAT=700 LIM=120
for P in 'dos' 'kpi:SALES|SKOR KPI SALES|SKOR KPI ASM' 'tim:PENCAPAIAN TIM|PER INDIKATOR|PUNISHMENT NO SALE' 'brand:RINGKASAN|GROWTH|MINGGUAN' 'beranda:RINGKASAN|WILAYAH|AKSI|KOMITMEN' 'transaksi,peringkat,admin' 'customer:ITEL'; do echo "=== $P"; PG="$P" timeout 210 python3 aud.py 2>&1 | grep -v "^  "; done; echo SELESAI
