from playwright.sync_api import sync_playwright
import glob,os
F="/mnt/user-data/uploads/96b41fff-RAW_DATA_DOS_21-12-26.xlsx"
for f in glob.glob('/tmp/lab/dsm/storage/dos/cur_*'):os.remove(f)
OV='()=>document.documentElement.scrollWidth-innerWidth'
with sync_playwright() as p:
    b=p.chromium.launch();er=[]
    def open_(w,h):
        g=b.new_page(viewport={'width':w,'height':h},accept_downloads=True);g.on('pageerror',lambda e:er.append(str(e)));g.on('console',lambda m:er.append(m.text) if m.type=='error' else None)
        g.goto('http://127.0.0.1:8777/dos-scm.php');g.fill('#pin','PIN_SCM');g.click('#go');g.wait_for_selector('.tabs');return g
    g=open_(1366,820);print('awal',g.evaluate(OV));g.screenshot(path='n/s0.png')
    g.set_input_files('#dr input',F);g.wait_for_selector('#sv',timeout=20000);print(g.locator('.cek').inner_text().replace('\t',' | '));print('kuning',g.locator('.warn').all_inner_texts());g.screenshot(path='n/s1.png')
    g.click('#sv');g.wait_for_selector('#lh');g.wait_for_timeout(300);g.screenshot(path='n/s2.png');g.click('#lh');g.wait_for_timeout(700);print(g.locator('#dvK').inner_text().replace('\n',' '),'|',g.locator('#dvNote').inner_text(),g.evaluate(OV));g.screenshot(path='n/s3.png')
    for t in('warna','ringkas'):g.click(f'[data-tab={t}]');g.wait_for_timeout(400);print(t,g.evaluate(OV));g.screenshot(path=f'n/s_{t}.png')
    for t in('isi','riwayat','setelan','akun'):g.click(f'[data-t={t}]');g.wait_for_timeout(300);print(t,g.evaluate(OV));g.screenshot(path=f'n/s_{t}.png')
    g.click('[data-t=isi]')
    with g.expect_download() as d:g.click('#dlH')
    d.value.save_as('/tmp/hk.xlsx')
    print('error',er);b.close()
