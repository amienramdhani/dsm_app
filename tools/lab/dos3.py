from playwright.sync_api import sync_playwright
OV='()=>document.documentElement.scrollWidth-innerWidth'
with sync_playwright() as p:
    b=p.chromium.launch();er=[]
    def op(w,h,u='dos-scm.php',pin='PIN_SCM'):
        g=b.new_page(viewport={'width':w,'height':h},accept_downloads=True);g.on('pageerror',lambda e:er.append(str(e)));g.on('console',lambda m:er.append(m.text) if m.type=='error' else None)
        g.goto('http://127.0.0.1:8777/'+u);g.wait_for_selector('#pin');g.fill('#pin',pin);g.click('#go');g.wait_for_selector('.hdr');return g
    g=op(1366,820)
    def up(f,sel='#dr input'):
        if g.query_selector('#bt'):g.click('#bt')
        if g.query_selector('#gt'):g.click('#gt')
        g.set_input_files(sel,f);g.wait_for_timeout(2500)
        c=g.locator('.cek');print('\n##',f,sel,'\n'+c.inner_text().replace('\t',' | ') if c.count() else 'TOAST '+' '.join(g.locator('.toast').all_inner_texts()));print('merah',g.locator('.bad').all_inner_texts(),'kuning',g.locator('.warn').all_inner_texts(),'simpan mati',g.locator('#sv').is_disabled() if g.query_selector('#sv') else None)
    up('/tmp/t_salah.xlsx');up('/tmp/t_acak.xlsx');up('/tmp/t_dua.xlsx');up('/tmp/t_kecil.xlsx');up('/tmp/t_po.xlsx','[data-k=stok]');up('/tmp/t_po.xlsx','[data-k=po]')
    up('/tmp/t_notgl.xlsx');g.screenshot(path='n/t_notgl.png')
    for f,v in(('date','2026-12-21'),('from','2026-11-21'),('to','2026-12-21')):g.evaluate("([f,v])=>{const i=document.querySelector(`[data-f=${f}]`);i.value=v;i.dispatchEvent(new Event('change',{bubbles:true}))}",[f,v]);g.wait_for_timeout(300)
    print('setelah tanggal diisi',g.locator('.bad').count(),g.locator('#sv').is_disabled())
    up('/tmp/t_kat.xlsx');g.click('#sv');g.wait_for_selector('#lh');print(g.locator('.toast').last.inner_text());g.click('#lh');g.wait_for_timeout(600);print(g.locator('#dvK').inner_text().replace('\n',' '))
    print([o for o in g.evaluate("()=>[...document.querySelector('#dvKat').options].map(o=>o.text)")]);g.evaluate("()=>{const s=document.querySelector('#dvKat');s.value='EOL';s.dispatchEvent(new Event('change'))}");g.wait_for_timeout(300);print('EOL',g.locator('#dvT tfoot').inner_text().replace('\t',' ')[:120]);g.screenshot(path='n/t_kat.png')
    g.evaluate("()=>{const s=document.querySelector('#dvBrand');s.value='TECNO';s.dispatchEvent(new Event('change'))}")
    with g.expect_download() as d:g.click('#dvPng')
    d.value.save_as('/tmp/lab/n/foto.png')
    with g.expect_download() as d:g.click('#dvXls')
    d.value.save_as('/tmp/ex.xlsx');g.click('[data-t=riwayat]');print('aktif',g.locator('.pill.g').count())
    h=op(390,844);h.wait_for_selector('.cek');h.screenshot(path='n/p0.png');print('hp',h.evaluate(OV));h.click('#gt');h.set_input_files('#dr input','/tmp/t_kat.xlsx');h.wait_for_selector('#sv');h.screenshot(path='n/p1.png');print(h.evaluate(OV));h.click('#bt');h.click('[data-t=lihat]');h.wait_for_timeout(500);h.screenshot(path='n/p2.png',full_page=True);print(h.evaluate(OV))
    for t in('isi','riwayat','setelan','akun'):h.click(f'[data-t={t}]');h.wait_for_timeout(200);print(t,h.evaluate(OV))
    v=op(1366,820,'dos-lihat.php','PIN_LIHAT');v.wait_for_selector('#dvK');v.wait_for_timeout(300);v.screenshot(path='n/v.png');print('lihat',v.locator('#dvK').inner_text().replace('\n',' '),v.evaluate(OV));print('error',er);b.close()
