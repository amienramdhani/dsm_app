<?php
/** Uji edit massal dealer dengan MySQL lokal (DSM_DB_HOST=127.0.0.1, database dsm kosong). Ditulis 11 Des 2026. */
if (PHP_SAPI !== "cli") { http_response_code(404); exit; }
define('DSM_DB_HOST','127.0.0.1'); define('DSM_STORAGE', sys_get_temp_dir().'/dsm_cb');
$root=dirname(__DIR__,2); foreach(['common','core','sheetio','auth','bulk','api_contact','schema'] as $f) require_once "$root/lib/$f.php"; foreach(get_defined_functions()['user'] as $fn) if(str_contains($fn,'schema') && str_contains($fn,'ensure')) echo "";
dsm_install_schema_();
$H=['KODE CUSTOMER','NAMA CUSTOMER','NAMA INDUK CUSTOMER','NIK SALES','REGION','SUB REGION','KOTA','NAMA PIC','ALAMAT','No. HP','ID_DEALER'];
putTable_('Master_Customer',$H,[
 ['009.125','OASIS CELL BLORA','OASIS CELL BLORA','S1','JAWA TENGAH','BIG SEMARANG','BLORA','REZA','JL A','0811','009.125'],
 ['009.125','OASIS PURWODADI','OASIS CELL BLORA','S1','JAWA TENGAH','BIG SEMARANG','PURWODADI','REZA','JL B','0811','BT05108'],
 ['008.1','TOKO SATU','TOKO SATU','S1','JAWA TENGAH','BIG SEMARANG','KUDUS','','','','008.1']]);
$db=['meta'=>['people'=>[['nik'=>'S1','nama'=>'S1','role'=>'SALES','sales'=>true,'wilayah'=>'JAWA TENGAH']],'customers'=>['009.125'=>['id'=>'009.125','nik'=>'S1','pic'=>'REZA','hp'=>'0822 OVERRIDE','alamat'=>'JL A'],'008.1'=>['id'=>'008.1','nik'=>'S1','pic'=>'','hp'=>'','alamat'=>'']]]];
$u=['nik'=>'X','role'=>'SUPER ADMIN'];
$rows=[
 ['ID_DEALER'=>'BT05108','No. HP'=>'81234567890'],              // hanya kode toko
 ['KODE CUSTOMER'=>'008.1','ALAMAT'=>'JL BARU','KOTA'=>''],       // hanya kode induk, sel kosong
 ['KODE CUSTOMER'=>'009.125','NAMA PIC'=>'BUDI'],                // induk 2 toko → dua-duanya
 ['ID_DEALER'=>'ZZZ','ALAMAT'=>'X'],                              // tidak ada
 ['KODE CUSTOMER'=>'BT05108','KOTA'=>'GROBOGAN'],                 // kode toko di kolom induk
];
$o=validateCustomerBulk_($rows,$db,$u);
foreach($o as $x) echo $x['toko'].' ('.$x['id'].'): '.implode('; ',array_map(fn($c)=>$c['field'].' '.$c['before'].'→'.$c['after'],$x['changes']))."\n";
echo "DITOLAK: ".json_encode($GLOBALS['DSM_CUST_BULK_REJ'])."\n";
$cv=[]; foreach($o as $x) foreach($x['changes'] as $ch) if(isset(CUST_CONTACT_MAP[$ch['field']])) $cv[$x['id']][$ch['field']]=$ch['after'];
echo "SYNC kontak: ".custContactSync_($db,$u,$cv,'uji kontak','BULK_EDIT_DEALER')." dealer\n";
echo "override 009.125: ".json_encode(contactState_()['overrides']['009.125']??null)."\n";
$csv="KODE_DEALER_INDUK,No. HP,KOTA\n009.125,0899,\n";
$r=dealerUploadRead_(['file'=>new Blob($csv,'text/csv','u.csv')]);
echo "UPLOAD induk saja → ".count($r['objects'])." baris: ".json_encode(array_map(fn($x)=>[$x['ID_DEALER'],$x['KODE CUSTOMER'],$x['No. HP']],$r['objects']))."\n";
$csv="KODE_DEALER,ALAMAT\nBT05108,JL C\n";
$r=dealerUploadRead_(['file'=>new Blob($csv,'text/csv','u.csv')]);
echo "UPLOAD toko saja → ".json_encode(array_map(fn($x)=>[$x['ID_DEALER'],$x['KODE CUSTOMER']],$r['objects']))."\n";
$r=syncRead_(new Blob("KODE_DEALER,NIK SALES,No. HP\nBT05108,S1,0877\n",'text/csv','sync.csv'));
echo "SYNC master (judul baru) → kind ".$r['kind'].' '.json_encode(array_map(fn($x)=>[$x['ID_DEALER'],$x['KODE CUSTOMER'],$x['No. HP']],$r['objects']))."\n";
