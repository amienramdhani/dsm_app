# data contoh tambahan untuk panel Admin (approval, tutup, region, SCM). Jalankan sekali setelah seed.php.
from api import *
ACC['S4']='2021.04.04';sa=login('SA')
def r(*a):
    x=rpc(*a);print(a[0],str(x.get('result',x))[:260]);return x.get('result')
for k,ids in(('SALES',['006.001','007.002','008.003','009.004']),):
    t=login(k)
    r('apiDealerTutupAjukan',t,ids[0],'2026-12-20','Toko pindah usaha');r('apiDealerTutupAjukan',t,ids[1],'2026-12-18','Tutup permanen')
    for i in ids[2:]:
        c=r('apiDealerContact',t,i);v=c['values'];r('apiSubmitDealerContact',t,dict(pic='BPK. BARU',hp='081298765432',alamat=v['alamat']+' BLOK B',reason='Pindah lokasi toko',dealer=i,before=v))
sa=login('SA')
r('apiDealerTutupAjukan',sa,'010.005','2026-12-12','Pindah usaha');r('apiDealerTutupAjukan',sa,'011.006','2026-12-10','Toko dijual')
for a in('scm',):
    r('apiDosAdmin',sa)
t=login('ASM')
r('apiDealerTransferDirectStage',t,'2021.01.01',[dict(dealer='005.007',newNik='2021.02.02')],'2026-12-27','Pembagian wilayah baru',dict(action='SUBMIT'))
sa=login('SA')
x=r('apiDealerTransferDirectStage',sa,'2021.02.02',[dict(dealer='011.020',newNik='2021.01.01'),dict(dealer='005.021',newNik='2021.01.01')],'2026-12-27','Rapikan pemegang')
if x:r('apiCommitDealerTransfer',sa,x['id'],'Rapikan pemegang')
