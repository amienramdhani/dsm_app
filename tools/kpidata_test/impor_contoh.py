# Buat contoh .xlsx seperti unduhan Google Sheets + zip lampiran. Pakai: python3 impor_contoh.py dumpold.json keluar_dir
import json,sys,zipfile,datetime,openpyxl
d=json.load(open(sys.argv[1]));O=sys.argv[2];S=d['S'];T=d['T'];TAIL=d['TAIL'];wb=openpyxl.Workbook();wb.remove(wb.active)
def cell(c,t,v):
    if t=='n':return v or 0
    if t=='b':return bool(v)
    if t=='ja':return json.dumps(v or [],ensure_ascii=False)
    if t=='jo':return '' if v is None else json.dumps(v,ensure_ascii=False)
    return '' if v is None else str(v)
for tab,cols in S.items():
    ws=wb.create_sheet(tab);C=[c.split(':') for c in cols]+([] if tab=='AUDIT_LOG' else [['created_at','createdAt','s'],['updated_at','updatedAt','s']])+[c.split(':') for c in TAIL.get(tab,[])]
    ws.append([c[0] for c in C])
    for i,r in enumerate(T[tab]):
        row=[cell(c[0],c[2],r.get(c[1])) for c in C]
        # sebagian tanggal terlanjur jadi tanggal/jam Excel sungguhan
        if tab=='INCENTIVES' and i==1:
            k=[c[0] for c in C];row[k.index('pay_due_date')]=datetime.date(2026,12,15);row[k.index('payout_month')]=datetime.date(2026,12,1)
        if tab=='TASK_MASTER' and i==0:row[[c[0] for c in C].index('cutoff_time')]=datetime.time(9,0)
        if tab in('DSM_FEATURES','DSM_MILESTONES'):row[[c[0] for c in C].index('created_at')]='2026-10-01T09:00:00'
        ws.append(row)
    ws.append([]) 
wb['ROUTINE_CHECKINS'].append([None,'t0']);wb.create_sheet('Catatan').append(['bebas']);wb.save(O+'/lama.xlsx')
z=zipfile.ZipFile(O+'/lampiran.zip','w',zipfile.ZIP_DEFLATED);z.writestr('KPI Files/incentive/i1/rekap_insentif.txt','isi rekap');z.writestr('KPI Files/incentive/i1/bukti_transfer(1).txt','isi bukti');z.writestr('KPI Files/lain/x.txt','x');z.close()
