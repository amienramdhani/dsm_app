# Alur klik lewat browser: form, popup, centang, lampiran, CSV, PIN, kunci cadangan, posisi gulir
import subprocess,json,os,sys,time,glob,tempfile
from playwright.sync_api import sync_playwright
D=os.path.dirname(os.path.abspath(__file__));O=sys.argv[1];os.makedirs(O,exist_ok=True);dr=tempfile.mkdtemp();env={**os.environ,'KPIDATA_DIR':dr,'PHP_CLI_SERVER_WORKERS':'4'}
ak=json.loads(subprocess.check_output(['php',D+'/isi.php'],env=env));lg=open(dr+'/log','w');sv=subprocess.Popen(['php','-S','127.0.0.1:8126','-t',D+'/../..'],env=env,stdout=lg,stderr=lg);time.sleep(1);U='http://127.0.0.1:8126/kpidata/';n=[0,0];k=[0]
OV="""()=>{const o=[];document.querySelectorAll('.modal,.modal *,.mp4,.mp4 *').forEach(e=>{const r=e.getBoundingClientRect(),s=getComputedStyle(e);if(!r.width)return;if(r.right>innerWidth+1||r.left<-1)o.push('KELUAR '+(e.className||e.tagName));if(e.scrollWidth>e.clientWidth+1&&e.clientWidth&&s.display!=='inline'&&e.tagName!=='INPUT'&&s.textOverflow!=='ellipsis'&&s.overflowX!=='auto')o.push('POTONG '+(e.className||e.tagName)+' '+(e.innerText||'').slice(0,20))});return[...new Set(o)].slice(0,5)}"""
with sync_playwright() as p:
    try:b=p.chromium.launch()
    except Exception:b=p.chromium.launch(executable_path=glob.glob('/opt/pw-browsers/chromium*/chrome-linux*/chrome')[0])
    er=[]
    def buka(role=None,w=390,h=844,url=None):
        cx=b.new_context(viewport={'width':w,'height':h},locale='id-ID',timezone_id='Asia/Jakarta',accept_downloads=True);g=cx.new_page();g.on('pageerror',lambda e:er.append(str(e)));g.on('console',lambda m:er.append(m.text) if m.type=='error' else None);g.set_default_timeout(6000)
        if role=='u_admin':g.goto(U);g.click('[data-id=u_admin]');g.wait_for_timeout(150);g.keyboard.type('4826');g.wait_for_selector('#nav button',state='attached')
        elif role:g.goto(U+'#k='+ak[role]['k']);g.click('.mk .btn.p');g.wait_for_selector('#nav button',state='attached')
        elif url:g.goto(url)
        return g
    def T(s,f):
        n[0]+=1
        try:f()
        except Exception as e:n[1]+=1;print('GAGAL',s,'|',str(e)[:350])
    def foto(g):
        g.wait_for_timeout(150);x=g.evaluate(OV);g.screenshot(path=f'{O}/a{k[0]:02d}.png');k[0]+=1
        if x:raise Exception('popup '+str(x))
    c=lambda g,s:(g.locator(s).first.click(),g.wait_for_timeout(280))
    pg=lambda g,x:(g.evaluate("p=>document.querySelector(`[data-pg=\"${p}\"]`).click()",x),g.wait_for_timeout(300))
    simpan=lambda g:(c(g,'#msv'),g.wait_for_function("!document.querySelector('#mm .modal')||document.querySelector('#merr').textContent||document.querySelector('.rh5')"),g.wait_for_timeout(200))
    poin=lambda g:g.inner_text('.pts').split('/')[0].strip()
    g=buka('u_admin')
    def t1():
        pg(g,'kpi');assert poin(g)=='59,5',poin(g);c(g,'[data-f=edit]');foto(g);c(g,'[data-f=addi]');foto(g);c(g,'[data-f=ng][data-n=c]');g.fill('[data-k3i="nw.n"]','Akurasi Data');g.fill('[data-k3i="nw.tv"]','5');g.fill('[data-k3i="nw.u"]','file');foto(g);c(g,'[data-f=addok]');g.fill('[data-k3i="a.3.w"]','10');g.fill('[data-k3i="a.4.w"]','5');simpan(g);assert 'Alasan' in g.inner_text('#merr');g.fill('[data-k3i=why]','arahan atasan');foto(g);simpan(g);assert g.locator('.kc2').count()==5
    T('atur indikator',t1)
    def t2():
        g.locator('.kc2 .kbd').last.click();g.wait_for_timeout(150);y=g.evaluate('scrollY');c(g,'.kc2.open [data-f=prog]');foto(g);g.fill('[data-k3i=av]','4');simpan(g);assert g.locator('.kc2.open').count()==1,'kartu tertutup sendiri';c(g,'.kc2.open [data-f=rules]');c(g,'[data-f=addr]');g.fill('[data-k3i="r.0.n"]','Salah input');g.fill('[data-k3i=why]','uji');foto(g);simpan(g);c(g,'.kc2.open [data-f=vio]');foto(g);simpan(g);assert '−10 skor' in g.locator('.kc2').last.inner_text();y2=g.evaluate('scrollY');assert abs(y-y2)<450 and y2>300,(y,y2);c(g,'.kc2.open .p3x');c(g,'#cf .btn.p');g.wait_for_timeout(300);assert '−10 skor' not in g.locator('.kc2').last.locator('.vtg').inner_text() if g.locator('.kc2').last.locator('.vtg').count() else True
    T('progres, aturan, pelanggaran; tidak loncat ke atas',t2)
    def t3():
        pg(g,'dsm');c(g,'[data-act=ft]');foto(g);g.fill('[name=name]','Uji pekerjaan');simpan(g);assert 'Uji pekerjaan' in g.inner_text('#view') and 'Total bobot' in g.inner_text('#view');c(g,'[data-f=feat]');foto(g);c(g,'[data-act=xclose]');c(g,'.w4');foto(g);c(g,'[data-act=att-mgr]');open(dr+'/x.txt','w').write('halo');g.set_input_files('#attf',dr+'/x.txt');g.wait_for_selector('.afl');foto(g);c(g,'[data-act=att-open]');foto(g);c(g,'[data-act=xclose]')
    T('project: pekerjaan, bobot, lampiran',t3)
    def t4():
        pg(g,'insentif');c(g,'[data-act=inc]');foto(g);c(g,'.modal .mb4');foto(g);c(g,'[data-mp="2026-11"]');assert g.input_value('[name=pm]')=='2026-11';c(g,'[data-act=xclose]')
        with g.expect_download() as d:c(g,'[data-act=exp]')
        assert d.value.suggested_filename=='kpi_incentive_2026-12.csv'
    T('insentif: form, pemilih bulan, CSV',t4)
    def t5():
        pg(g,'kpi');c(g,'[data-act=snap]');foto(g);c(g,'#cf .btn.p');g.wait_for_timeout(400);assert 'SUDAH DITUTUP' in g.inner_text('#view');assert g.locator('[data-f=edit]').count()==0;c(g,'#month button');c(g,'[data-mp=y1]');c(g,'[data-mp="2027-01"]');g.wait_for_timeout(300);assert 'MASIH TERBUKA' in g.inner_text('#view');c(g,'[data-f=copy]');c(g,'#cf .btn.p') if g.locator('#cf .btn.p').count() else None;g.wait_for_timeout(300);pg(g,'dsm');c(g,'[data-f=pj]');foto(g);g.fill('[data-k3i=n0]','Program Dealer DSM');simpan(g);c(g,'[data-f=sisa]');foto(g);simpan(g);t=g.inner_text('#view');assert 'Program Dealer DSM' in t and 'Lanjutan' in t;c(g,'#month button');c(g,'[data-mp="2026-12"]') if g.locator('[data-mp="2026-12"]').count() else (c(g,'[data-mp=y-1]'),c(g,'[data-mp="2026-12"]'))
        pg(g,'kpi');g.wait_for_timeout(200);c(g,'[data-act=reopen]');g.fill('#cf textarea','uji');c(g,'#cf .btn.p');g.wait_for_timeout(400);assert 'TERKUNCI' in g.inner_text('#view')
    T('tutup bulan belum selesai, bulan baru, sisa bulan lalu, buka kembali',t5)
    pin=[None]
    def t6():
        pg(g,'settings');c(g,'[data-act=uadd]');foto(g);g.fill('[name=name]','Budi Baru');c(g,'#msv');g.wait_for_selector('.rh5');pin[0]=g.inner_text('.rh5 code.pin');foto(g);c(g,'[data-act=xclose]');assert 'Budi Baru' in g.inner_text('#view');c(g,'[data-act=ukey]');c(g,'#cf .btn.p');g.wait_for_selector('.rh5');ak['c']=g.inner_text('.rh5 code').split('#c=')[1];foto(g);c(g,'[data-act=xclose]');c(g,'[data-act=akun]');foto(g);c(g,'[data-act=xclose]')
    T('tambah pengguna, kunci cadangan, akun',t6)
    def t7():
        m=buka(url=U);m.click('text=Budi Baru');m.keyboard.type(pin[0]);m.wait_for_selector('text=Buat PIN sendiri');m.keyboard.type('1234');m.wait_for_selector('text=Ulangi PIN baru');m.keyboard.type('1234');m.wait_for_selector('text=terlalu gampang');m.keyboard.type('7306');m.wait_for_selector('text=Ulangi PIN baru');m.keyboard.type('7306');m.wait_for_selector('#view .card');assert 'REPORTING SAYA' in m.inner_text('.top').upper();c(m,'[data-act=akun]');c(m,'[data-act=mepin]');foto(m);m.fill('[name=a]','7306');m.fill('[name=b]','5814');m.fill('[name=c]','5814');simpan(m);c(m,'[data-act=akun]');c(m,'[data-act=logout]');c(m,'#cf .btn.p');m.wait_for_selector('.mkn')
    T('orang baru: PIN awal, ganti PIN, ubah PIN, logout',t7)
    def t8():
        m=buka(url=U);m.click('[data-id=u_member]');m.keyboard.type('4826');m.wait_for_selector('#view .card');y=m.locator('[data-act=chk]').first;y.scroll_into_view_if_needed();a=m.evaluate('scrollY');nn=m.locator('[data-act=chk]').count();y.click();m.wait_for_timeout(500);assert m.locator('[data-act=chk]').count()<nn;assert abs(m.evaluate('scrollY')-a)<5,'loncat';c(m,'[data-rt=extra]');c(m,'[data-act=extra]');foto(m);c(m,'[data-act=xclose]');c(m,'[data-rt=master]');c(m,'[data-act=task]');foto(m);c(m,'[data-act=xclose]');c(m,'[data-rt=leave]');c(m,'[data-act=leave]');foto(m)
    T('anggota: centang tanpa loncat, form',t8)
    def t9():
        v=buka('u_viewer');v.locator('.kc2 .kbd').nth(1).click();v.wait_for_timeout(150);c(v,'.kc2.open [data-f=vio]');v.fill('[data-k3i=n]','Telat lapor');c(v,'[data-f=set][data-n=t]');foto(v);simpan(v);assert 'Catatan wajib' in v.inner_text('#merr');v.fill('[data-k3i=c]','catatan');simpan(v);assert 'Potongan total KPI' in v.inner_text('#view');c(v,'.kc2 .ktab');foto(v);v.fill('#ajnum','90');v.fill('#ajre','contoh alasan');simpan(v);assert 'Disesuaikan atasan' in v.inner_text('#view');v.reload();v.wait_for_selector('#view .card');assert '90%' in v.inner_text('.kc2')
        q=buka('u_management');assert q.locator('[data-act=k3],[data-act=kadj]').count()==0
    T('atasan dan management',t9)
    def t10():
        r=buka(url=U+'#c='+ak['c']);r.wait_for_selector('text=Pulihkan akses Admin');r.screenshot(path=O+'/pulih1.png');r.click('.mk .btn.p');r.wait_for_selector('.rh5');r.screenshot(path=O+'/pulih2.png');assert r.evaluate(OV)==[];r.click('#lanjut');r.wait_for_selector('#nav button',state='attached');pg(g,'kpi');g.wait_for_timeout(100);c(g,'#month button');c(g,'[data-mp="2026-11"]');g.wait_for_selector('.mkn',timeout=5000)
    T('pulihkan akses: perangkat Admin lama keluar',t10)
    x=buka(w=390,url=U+'cek.php');x.screenshot(path=O+'/cek.png',full_page=True)
    if er:n[1]+=1;print('ERROR LAYAR',er[:5])
    b.close()
sv.terminate();L=[l for l in open(dr+'/log') if ('PHP ' in l and 'Development' not in l) or 'kpidata ' in l and '/kpidata' not in l];L and print('LOG',L[:5]);print(f'Alur layar: {n[0]-n[1]}/{n[0]}');sys.exit(1 if n[1] or L else 0)
