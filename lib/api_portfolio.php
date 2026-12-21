<?php
require_once __DIR__ . '/bulk.php';
require_once __DIR__ . '/portfolio_core.php';

function ptPeriodOptions_(): array { $cur=jkt_date('Y-m'); $o=[]; for($i=6;$i>=1;$i--)$o[]=(new DateTimeImmutable($cur.'-01', jkt_tz_()))->modify("-$i month")->format('Y-m'); return $o; }
function ptPeriods_(array $eff): array { $cur=jkt_date('Y-m'); $out=[]; $d=new DateTimeImmutable($eff['period'].'-01', jkt_tz_()); while($d->format('Y-m')<=$cur){$out[]=$d->format('Y-m');$d=$d->modify('+1 month');} return $out ?: [$cur]; }
function ptEffective_(string $mode): array {
    $cur = jkt_date('Y-m');
    if (preg_match('/^DATE:(\d{4}-\d{2}-\d{2})$/', $mode, $m)) {
        $d = PortalCore::iso($m[1]); $today = jkt_date('Y-m-d'); $min = ptPeriodOptions_()[0] . '-01';
        if (!$d) fail_('Tanggal efektif tidak valid.');
        if (strcmp($d, $today) > 0) fail_('Tanggal efektif tidak boleh di masa depan.');
        if (strcmp($d, $min) < 0) fail_('Tanggal efektif mundur maksimal sampai ' . $min . '.');
        return ['period'=>substr($d,0,7),'date'=>$d,'future'=>false,'past'=>substr($d,0,7)<$cur,'custom'=>true];
    }
    if (preg_match('/^\d{4}-\d{2}$/', $mode)) {
        if ($mode >= $cur) { $mode = 'CURRENT_MONTH'; }
        elseif (!in_array($mode, ptPeriodOptions_(), true)) fail_('Periode efektif mundur maksimal 6 bulan ke belakang.');
        else return ['period'=>$mode,'date'=>$mode.'-01','future'=>false,'past'=>true];
    }
    if ($mode === 'NEXT_MONTH') {
        $d = (new DateTimeImmutable($cur . '-01', jkt_tz_()))->modify('+1 month');
        return ['period'=>$d->format('Y-m'),'date'=>$d->format('Y-m-01'),'future'=>true];
    }
    return ['period'=>$cur,'date'=>$cur.'-01','future'=>false];
}
function ptSource_(array $db,array $u,string $nik): array {
    $p = PortalCore::person($db['meta']['people'],$nik);
    if (!$p || !truthy($p['sales'] ?? false)) fail_('User ini tidak memiliki portofolio Sales aktif.');
    if ($u['role'] !== 'SUPER ADMIN' && !canManageUser_($u,$p)) fail_('User di luar kewenangan Admin.');
    return $p;
}
function ptCandidates_(array $db,array $u,array $src): array {
    $out=[];
    foreach ($db['meta']['people'] as $p) {
        if ($p['nik']===$src['nik'] || $p['role']!=='SALES' || !truthy($p['sales']??false)) continue;
        if (ptIsVac_($src) && ptIsVac_($p)) continue;
        /* 2026-12-02 akun VACANT area sumber selalu boleh jadi penerima walau penulisan wilayahnya beda (mis. VACANT SUMATERA UTARA vs SUMATERA BAG. UTARA) — dulu tersaring sehingga commit gagal "Assignment dealer tidak valid". */
        /* VACANT milik sumber = akun yang persis dikirim UI: hasil ptFindVacant_ (area sama) atau NIK deterministik ptVacantNik_(area sumber) dari apiPortfolioEnsureVacant. Tidak bergantung pada penulisan wilayah. */
        static $vacFor = []; $sk = (string) $src['nik']; if (!array_key_exists($sk, $vacFor)) { $fv = ptFindVacant_($db, $src); $vacFor[$sk] = array_filter([$fv['nik'] ?? null, ptArea_($src) !== '' ? ptVacantNik_(ptArea_($src)) : null]); }
        $vacOwn = ptIsVac_($p) && !ptIsVac_($src) && (in_array((string) $p['nik'], $vacFor[$sk], true) || (ptAreaKey_($src) !== '' && ptAreaKey_($p) === ptAreaKey_($src)));
        if (!$vacOwn && js_upper(text_($p['wilayah']??''))!==js_upper(text_($src['wilayah']??''))) continue;
        $a=account_($p['nik']); if($a && !PortalCore::active($a['AKTIF']??null)) continue;
        if($u['role']!=='SUPER ADMIN' && !canManageUser_($u,$p)) continue;
        $out[]=['nik'=>$p['nik'],'nama'=>$p['nama'],'region'=>$p['region']??'','wilayah'=>$p['wilayah']??'','vac'=>ptIsVac_($p)];
    }
    usort($out,fn($a,$b)=>lc($a['nama'],$b['nama']));
    return $out;
}
function ptDealers_(array $db,string $nik,$periods): array {
    $periods=array_values((array)$periods);
    $today=jkt_date('Y-m-d'); $bi=dbaIndex_(); $gi=portfolioAssignmentIndex_(); $out=[];
    foreach($db['meta']['customers'] as $id=>$c){
        $brands=[]; foreach(dbaPrimaryBrands_() as $b){$o=dealerBrandOwner_($db,(string)$id,$b,$today,$bi);if($o['nik']===$nik)$brands[]=$b;}
        $generic=portfolioOwnerAt_($gi,(string)$id,$today,text_($c['nik']??''));
        if(!$brands && $generic!==$nik) continue;
        $out[(string)$id]=['dealer'=>(string)$id,'nama'=>text_($c['nama']??''),'region'=>text_($c['region']??''),'brands'=>$brands,'stBrands'=>[],'qty'=>0.0,'omzet'=>0.0];
    }
    foreach($periods as $period){ $ref=(string)($db['raw'][$period]??'');
    if($ref!=='') try{
        foreach(txEffRaw_($db['meta'],dataRows_($ref)) as $t){
            if(substr(text_($t['date']??''),0,7)!==$period) continue;
            $d=custInduk_($db['meta'],text_($t['customer']??'')); if(!isset($out[$d])) continue;
            $p=$db['meta']['products'][text_($t['sku']??'')]??null; if(!$p||!truthy($p['device']??false)) continue;
            $b=js_upper(text_($p['brand']??'')); if(!in_array($b,$out[$d]['brands'],true)) continue;
            $out[$d]['qty']+=(float)($t['qty']??0); $out[$d]['omzet']+=(float)($t['amount']??0); $out[$d]['stBrands'][$b]=true;
        }
    }catch(Throwable $e){}
    }
    foreach($out as &$o){$o['stBrands']=array_values(array_filter($o['brands'],fn($b)=>isset($o['stBrands'][$b])));}unset($o);
    $r=array_values($out);usort($r,fn($a,$b)=>lc($a['nama'],$b['nama'])?:lc($a['dealer'],$b['dealer']));return $r;
}
function ptTargetInputCols_(array $heads): array {
    $n=array_map(fn($h)=>preg_replace('/\s+/u',' ',js_upper(text_($h))),$heads);
    $pi=array_search('PERIODE TARGET',$n,true);$ni=array_search('NIK SALES',$n,true);$nm=array_search('NAMA SALES',$n,true);
    if($pi===false||$ni===false)fail_('Target_Input tidak valid.');
    $cols=[];foreach($n as $i=>$h)if(preg_match('/^(ST|DA|NOO|IDDLE|OMZET|SO)\s+(.+)$/u',$h,$m))$cols[]=['i'=>$i,'metric'=>$m[1],'brand'=>trim($m[2])];
    return ['p'=>$pi,'n'=>$ni,'name'=>$nm,'cols'=>$cols];
}
function ptTargetId_(string $kind,string $p,string $b,string $m,string $i=''):string{return implode('¦',[$kind,$p,$b,$m,$i]);}
function ptTargets_(string $nik,string $from): array {
    $out=[];$g=readGrid_('Target_Input');
    if($g&&count($g)>1){$c=ptTargetInputCols_($g[0]);foreach(array_slice($g,1) as $r){$p=text_($r[$c['p']]??'');if(text_($r[$c['n']]??'')!==$nik||$p===''||strcmp($p,$from)<0)continue;
        foreach($c['cols'] as $x){$v=$r[$x['i']]??'';if($v===''||$v===null)continue;$num=js_number_($v);if(!is_numeric($num)||!is_finite((float)$num))continue;
            $out[]=['id'=>ptTargetId_('WIDE',$p,$x['brand'],$x['metric']),'kind'=>'WIDE','period'=>$p,'brand'=>$x['brand'],'metric'=>$x['metric'],'indicator'=>'','value'=>(float)$num];}}}
    foreach(optionalTable_('Target_Periode') as $r){$p=text_($r['PERIODE']??'');if(text_($r['NIK']??'')!==$nik||$p===''||strcmp($p,$from)<0)continue;
        $b=text_($r['BRAND']??'');$m=js_upper(text_($r['METRIK']??''));$i=text_($r['INDIKATOR_ID']??'');
        $out[]=['id'=>ptTargetId_('LONG',$p,$b,$m,$i),'kind'=>'LONG','period'=>$p,'brand'=>$b,'metric'=>$m,'indicator'=>$i,'value'=>(float)($r['TARGET']??0)];}
    if(function_exists('kkSchema_')){kkSchema_();$q=db_()->prepare('SELECT period,brand,value FROM _kk_target WHERE nik=? AND period>=?');$q->execute([$nik,$from]);
        foreach($q->fetchAll(PDO::FETCH_ASSOC) as $r)$out[]=['id'=>ptTargetId_('KKSO',$r['period'],$r['brand'],'SO','KK_SO_MANUAL'),'kind'=>'KKSO','period'=>$r['period'],'brand'=>$r['brand'],'metric'=>'SO','indicator'=>'KK_SO_MANUAL','value'=>(float)$r['value']];}
    return $out;
}
function apiPortfolioTransferPreview($token,$sourceNik,$mode='CURRENT_MONTH'){
    $db=snapshot_();$u=adminGuard_($token,$db);$src=ptSource_($db,$u,text_($sourceNik));$eff=ptEffective_(js_upper(text_($mode)));
    $dealers=ptDealers_($db,$src['nik'],ptPeriods_($eff));$targets=ptTargets_($src['nik'],$eff['period']);$qty=0;$om=0;foreach($dealers as $d){$qty+=$d['qty'];$om+=$d['omzet'];}
    return ['source'=>['nik'=>$src['nik'],'nama'=>$src['nama'],'role'=>$src['role'],'wilayah'=>$src['wilayah']??'','acting'=>$src['role']!=='SALES'&&!empty($src['sales'])],
        'effective'=>$eff,'candidates'=>ptCandidates_($db,$u,$src),'dealers'=>$dealers,'targets'=>$targets,'summary'=>['dealers'=>count($dealers),'qty'=>$qty,'omzet'=>$om],'canFuture'=>$src['role']!=='SALES','periodOptions'=>array_reverse(ptPeriodOptions_()),'vacant'=>ptIsVac_($src)?null:ptVacInfo_($db,$src),'sourceVac'=>ptIsVac_($src),'conflict'=>ptConflicts_($dealers,$eff),'today'=>jkt_date('Y-m-d'),'minDate'=>ptPeriodOptions_()[0].'-01'];
}
const PT_REASONS = ['Resign','Mutasi','Berhenti rangkap Sales','Cuti panjang','Lainnya'];
function ptIsVac_(array $p): bool { return (bool)(preg_match('/^VAC/i',(string)($p['nik']??'')) || preg_match('/^VACANT\b/i',trim((string)($p['nama']??'')))); }
function ptArea_(array $p): string { return js_upper(text_(($p['portfolio']??'')!==''?$p['portfolio']:($p['region']??''))); }
function ptVacantNik_(string $area): string { $s=trim(preg_replace('/[^A-Z0-9]+/','-',js_upper($area)),'-'); return 'VAC-'.($s!==''?$s:'AREA'); }
/* 2026-12-02 pembanding area kanonis lewat Region_Map (REGION → WILAYAH_KPI); penulisan berbeda yang dipetakan ke wilayah sama dianggap satu area. */
function ptAreaKey_(array $p): string {
    static $map = null;
    $area = js_upper(trim(ptArea_($p))); if ($area === '') return '';
    if ($map === null) { $map = []; try { foreach (settings_()['regions'] ?? [] as $r) { $k = js_upper(text_($r['REGION'] ?? '')); $w = js_upper(text_($r['WILAYAH_KPI'] ?? '')); if ($k !== '' && $w !== '') $map[$k] = $w; } } catch (Throwable $e) { $map = []; } }
    return $map[$area] ?? $area;
}
function ptFindVacant_(array $db,array $src): ?array {
    $area=ptAreaKey_($src); if($area==='')return null;
    foreach($db['meta']['people'] as $p){ if(($p['role']??'')!=='SALES'||!ptIsVac_($p)||$p['nik']===$src['nik'])continue; if(ptAreaKey_($p)===$area)return $p; }
    return null;
}
/* 2026-12-03 VACANT per sales resign (mockup doc/mockup/2026-12-03/dsm-vacant-per-sales.html): bisa pakai VACANT bersama area atau buat VACANT baru khusus. */
function ptVacList_(array $db,array $src): array { $area=ptAreaKey_($src); $o=[]; if($area==='')return $o; foreach($db['meta']['people'] as $p){ if(($p['role']??'')!=='SALES'||!ptIsVac_($p)||$p['nik']===$src['nik'])continue; if(ptAreaKey_($p)===$area)$o[]=$p; } return $o; }
function ptVacNextNik_(array $db,string $area): string { $base=ptVacantNik_($area); if(!PortalCore::person($db['meta']['people'],$base))return $base; for($i=2;$i<100;$i++){ $n=$base.'-'.$i; if(!PortalCore::person($db['meta']['people'],$n))return $n; } fail_('Terlalu banyak akun VACANT di area ini.'); }
function ptVacInfo_(array $db,array $src): array {
    $area=ptArea_($src); $list=array_map(function($p)use($db){ $a=ptAssets_($db,$p['nik']); return ['nik'=>$p['nik'],'nama'=>$p['nama'],'dealers'=>$a['dealers']]; }, ptVacList_($db,$src));
    $first=js_upper(trim(explode(' ',trim(text_($src['nama']??'')))[0]??''));
    return ['exists'=>(bool)$list,'nik'=>$list[0]['nik']??ptVacantNik_($area),'nama'=>$list[0]['nama']??('VACANT '.$area),'list'=>$list,'newNik'=>$area!==''?ptVacNextNik_($db,$area):'','newName'=>'VACANT '.$area.($list?' · EKS '.$first:'')];
}
function apiPortfolioEnsureVacant($token,$sourceNik,$mode=null,$name=null){
    if(js_str($mode)==='new')return ptVacCreate_($token,$sourceNik,text_($name));
    return ptVacCreate_($token,$sourceNik,null,true);
}
function ptVacCreate_($token,$sourceNik,?string $wantName,bool $shareOk=false){
    return with_lock_(function()use($token,$sourceNik,$wantName,$shareOk){
        $db=snapshot_();$u=adminGuard_($token,$db);$src=ptSource_($db,$u,text_($sourceNik));
        if(ptIsVac_($src))fail_('Sumber sudah akun VACANT.');
        if($shareOk){ $ex=ptFindVacant_($db,$src); if($ex)return ['created'=>false,'nik'=>$ex['nik'],'nama'=>$ex['nama']]; }
        $area=ptArea_($src); if($area==='')fail_('Region portofolio sumber belum jelas, VACANT tidak dapat dibuat.');
        $nik=ptVacNextNik_($db,$area); $name=js_upper(trim(preg_replace('/\s+/',' ',(string)($wantName??''))));
        if($name==='')$name='VACANT '.$area.($nik!==ptVacantNik_($area)?' · EKS '.js_upper(explode(' ',trim(text_($src['nama']??'')))[0]??''):'');
        if(!preg_match('/^VACANT\b/',$name))$name='VACANT '.$name; $name=mb_substr($name,0,80);
        foreach($db['meta']['people'] as $p) if(js_upper(text_($p['nama']??''))===$name)fail_('Nama '.$name.' sudah dipakai. Ganti nama VACANT.'); $boss=$src['role']==='SALES'?text_($src['atasan']??''):$src['nik'];
        if(PortalCore::person($db['meta']['people'],$nik))fail_('NIK '.$nik.' sudah dipakai akun lain. Hubungi Super Admin.');
        $grid=readGrid_('Master_Sales');$heads=$grid[0];$objects=table_('Master_Sales');
        $objects[]=['NIK KARYAWAN'=>$nik,'SALES'=>$name,'POSISI'=>'SALES','REGION'=>text_(($src['portfolio']??'')!==''?$src['portfolio']:($src['region']??'')),'NIK ATASAN'=>$boss];
        PortalCore::normalize(['sales'=>$objects,'customers'=>table_('Master_Customer'),'products'=>table_('Master_Product')],settings_());
        checkpoint_($u['nik'],'Auto VACANT '.$nik);
        try{
            putTable_('Master_Sales',$heads,array_map(fn($r)=>array_map(fn($h)=>$r[$h]??'',$heads),$objects));
            $meta=meta_();validateConfigChange_($db,$meta);publish_($meta,$db['raw'],$db['coverage'],$u['nik'],'AUTO_VACANT '.$nik);
            audit_($u['nik'],'AUTO_VACANT',$nik.' · '.$area.' · dari '.$src['nik']);
            return ['created'=>true,'nik'=>$nik,'nama'=>$name];
        }catch(Throwable $e){restoreGrid_('Master_Sales',$grid);throw $e;}
    });
}
function ptConflicts_(array $dealers, array $eff): ?array {
    return null; // 9 Des 2026: perubahan yang lebih baru kini ditangani otomatis di ptAssignDealer_, tidak perlu peringatan/penolakan.
    $ids=[]; foreach($dealers as $d)$ids[$d['dealer']]=1; if(!$ids)return null;
    $latest=''; $hit=[];
    foreach(dbaRows_() as $r){ if($r['status']!=='ACTIVE'||!isset($ids[$r['dealer']]))continue; if(strcmp($r['from'],$eff['date'])>0){ $hit[$r['dealer']]=1; if(strcmp($r['from'],$latest)>0)$latest=$r['from']; } }
    foreach(optionalTable_('Dealer_Assignment_History') as $r){ $d=text_($r['KODE CUSTOMER']??''); if(!isset($ids[$d]))continue; $f=dbaIsoOptional_($r['BERLAKU_MULAI']??''); if($f!==''&&strcmp($f,$eff['date'])>0){ $hit[$d]=1; if(strcmp($f,$latest)>0)$latest=$f; } }
    return $hit?['count'=>count($hit),'latest'=>$latest,'sample'=>array_slice(array_keys($hit),0,5),'usable'=>strcmp($latest,jkt_date('Y-m-d'))<=0]:null;
}
function ptAssets_(array $db,string $nik): array {
    $cur=jkt_date('Y-m'); $dealers=ptDealers_($db,$nik,[$cur]); $targets=array_values(array_filter(ptTargets_($nik,$cur),fn($t)=>(float)($t['value']??0)!=0.0)); // 9 Des 2026: target 0 = tidak diwajibkan, tidak menahan berhenti rangkap Sales $qty=0.0; foreach($dealers as $d)$qty+=(float)$d['qty'];
    return ['dealers'=>count($dealers),'targets'=>count($targets),'qty'=>$qty,'empty'=>!$dealers && !$targets && $qty<=0];
}
function apiPortfolioAssets($token,$nik){
    $db=snapshot_(); $u=adminGuard_($token,$db); $p=PortalCore::person($db['meta']['people'],text_($nik));
    if(!$p||($u['role']!=='SUPER ADMIN'&&!canManageUser_($u,$p)))fail_('User di luar kewenangan Admin.');
    return ptAssets_($db,$p['nik']);
}
function apiPortfolioExitState($token,$nik){$db=snapshot_();$u=adminGuard_($token,$db);$p=PortalCore::person($db['meta']['people'],text_($nik));if(!$p||($u['role']!=='SUPER ADMIN'&&!canManageUser_($u,$p)))fail_('User di luar kewenangan Admin.');$due=portfolioExitDue_($p['nik']);$row=null;foreach(portfolioExitRows_() as $r)if($r['nik']===$p['nik']&&$r['status']==='ACTIVE')$row=$r;return ['nik'=>$p['nik'],'exited'=>$due,'effective'=>$row['date']??null];}
function ptAlloc_(array $targets,$raw,array $cands):array{
    $by=[];foreach(is_array($raw)?$raw:[] as $a)if(is_array($a))$by[text_($a['id']??'')]=$a;$out=[];
    foreach($targets as $t){$a=$by[$t['id']]??null;if(!$a)fail_('Pembagian target belum lengkap: '.$t['metric'].' '.$t['brand'].'.');$sum=0;$parts=[];
        foreach(is_array($a['parts']??null)?$a['parts']:[] as $p){$n=text_($p['nik']??'');$v=(float)($p['value']??0);if(!isset($cands[$n])||$v<0||!is_finite($v))fail_('Pembagian target tidak valid.');$sum+=$v;$parts[]=['nik'=>$n,'value'=>$v];}
        $keep=(float)($a['keep']??0);if($keep<0||!is_finite($keep))fail_('Sisa target di Sales lama tidak valid.');
        if(abs($sum+$keep-(float)$t['value'])>.001)fail_('Total target '.$t['metric'].' '.$t['brand'].' (penerima + sisa di Sales lama) harus '.$t['value'].'.');$out[$t['id']]=['target'=>$t,'parts'=>$parts,'keep'=>$keep];}
    return $out;
}
function ptMoveWide_(string $src,array $alloc,array $people):void{
    $g=readGrid_('Target_Input');if(!$g)return;$heads=$g[0];$c=ptTargetInputCols_($heads);$rows=array_values(array_slice($g,1));$names=[];foreach($people as $p)$names[$p['nik']]=$p['nama'];
    $col=[];foreach($c['cols'] as $x)$col[js_upper($x['metric']).'|'.js_upper($x['brand'])]=$x['i'];
    $find=function($per,$nik)use(&$rows,$c){foreach($rows as $i=>$r)if(text_($r[$c['p']]??'')===$per&&text_($r[$c['n']]??'')===$nik)return $i;return null;};
    foreach($alloc as $x){$t=$x['target'];if($t['kind']!=='WIDE')continue;$ci=$col[js_upper($t['metric']).'|'.js_upper($t['brand'])]??null;if($ci===null)fail_('Kolom target tidak ditemukan.');
        $si=$find($t['period'],$src);if($si===null)continue;$rows[$si][$ci]=($x['keep']??0)>0?(float)$x['keep']:'';
        foreach($x['parts'] as $p){if(!$p['value'])continue;$ri=$find($t['period'],$p['nik']);if($ri===null){$r=array_fill(0,count($heads),'');$r[$c['p']]=$t['period'];$r[$c['n']]=$p['nik'];if($c['name']!==false)$r[$c['name']]=$names[$p['nik']]??'';$rows[]=$r;$ri=count($rows)-1;}
            $rows[$ri][$ci]=(($rows[$ri][$ci]??'')===''?0:(float)$rows[$ri][$ci])+$p['value'];}}
    putTable_('Target_Input',$heads,$rows);
}
function ptMoveLong_(string $src,array $alloc):void{
    $g=readGrid_('Target_Periode');if(!$g)return;$heads=array_map('text_',$g[0]);$rows=optionalTable_('Target_Periode');
    $key=fn($r)=>ptTargetId_('LONG',text_($r['PERIODE']??''),text_($r['BRAND']??''),js_upper(text_($r['METRIK']??'')),text_($r['INDIKATOR_ID']??''));
    $ids=[];foreach($alloc as $x)if($x['target']['kind']==='LONG')$ids[$x['target']['id']]=$x;$next=[];
    foreach($rows as $r){if(text_($r['NIK']??'')===$src&&isset($ids[$key($r)])){$kp=(float)($ids[$key($r)]['keep']??0);if($kp>0){$r['TARGET']=$kp;$next[]=$r;}continue;}$next[]=$r;}
    foreach($ids as $x){$t=$x['target'];foreach($x['parts'] as $p){if(!$p['value'])continue;$hit=null;foreach($next as $i=>$r)if(text_($r['NIK']??'')===$p['nik']&&$key($r)===$t['id']){$hit=$i;break;}
        if($hit!==null)$next[$hit]['TARGET']=(float)($next[$hit]['TARGET']??0)+$p['value'];else $next[]=['PERIODE'=>$t['period'],'NIK'=>$p['nik'],'BRAND'=>$t['brand'],'METRIK'=>$t['metric'],'TARGET'=>$p['value'],'INDIKATOR_ID'=>$t['indicator']];}}
    putTable_('Target_Periode',$heads,array_map(fn($r)=>array_map(fn($h)=>$r[$h]??'',$heads),$next));
}
function ptMoveKk_(string $src,array $alloc,string $actor):void{
    if(!function_exists('kkSchema_'))return;kkSchema_();foreach($alloc as $x){$t=$x['target'];if($t['kind']!=='KKSO')continue;db_()->prepare('DELETE FROM _kk_target WHERE nik=? AND period=? AND brand=?')->execute([$src,$t['period'],$t['brand']]);if(($x['keep']??0)>0)db_()->prepare('REPLACE INTO _kk_target(nik,period,brand,value,actor,updated_at) VALUES(?,?,?,?,?,?)')->execute([$src,$t['period'],$t['brand'],(float)$x['keep'],$actor,iso_now()]);
        foreach($x['parts'] as $p){if(!$p['value'])continue;$q=db_()->prepare('SELECT value FROM _kk_target WHERE nik=? AND period=? AND brand=?');$q->execute([$p['nik'],$t['period'],$t['brand']]);$old=$q->fetchColumn();$v=($old===false?0:(float)$old)+$p['value'];
            db_()->prepare('REPLACE INTO _kk_target(nik,period,brand,value,actor,updated_at) VALUES(?,?,?,?,?,?)')->execute([$p['nik'],$t['period'],$t['brand'],$v,$actor,iso_now()]);}}
    if(function_exists('kkReset_'))kkReset_();
}
function ptAssignDealer_(array $db,array $u,string $src,string $dealer,string $to,string $date,string $reason,bool $future):int{
    /* 9 Des 2026: "pindah ya pindah". Dealer-brand yang baru dipegang sumber SESUDAH tanggal efektif (mis. masuk VACANT 12-04) ikut pindah mulai tanggal itu;
       perubahan masa depan milik sumber/penerima diganti, milik orang lain dipertahankan (assignment baru berhenti sehari sebelumnya). Tidak lagi ditolak. */
    $today=jkt_date('Y-m-d');$n=0;$idx=dbaIndex_();
    foreach(dbaPrimaryBrands_() as $b){$o=dealerBrandOwner_($db,$dealer,$b,$date,$idx);$f=$o['nik']===$src?$date:'';
        if($f===''){foreach($idx[$dealer][$b]??[] as $r)if($r['status']==='ACTIVE'&&$r['nik']===$src&&$r['from']>$date&&($f===''||$r['from']<$f))$f=$r['from'];}
        if($f==='')continue;dbaSet_($db,$u,$dealer,$b,$to,$f,$reason,'PORTFOLIO_TRANSFER',$future||$f>$today,[$src]);$idx=dbaIndex_();$n++;}
    $gi=portfolioAssignmentIndex_();$master=dbaMasterNik_($db,$dealer);$gd=portfolioOwnerAt_($gi,$dealer,$date,$master)===$src?$date:'';
    $hist=optionalTable_('Dealer_Assignment_History');
    if($gd===''){foreach($hist as $h)if(text_($h['KODE CUSTOMER']??'')===$dealer&&text_($h['NIK SALES']??'')===$src){$f=text_($h['BERLAKU_MULAI']??'');if($f!==''&&$f>$date&&($gd===''||$f<$gd))$gd=$f;}}
    if($gd!==''){$next=[];$now=iso_now();$clip='';
        foreach($hist as $h){if(text_($h['KODE CUSTOMER']??'')!==$dealer){$next[]=$h;continue;}$f=text_($h['BERLAKU_MULAI']??'');$t=text_($h['BERLAKU_SAMPAI']??'');$hn=text_($h['NIK SALES']??'');
            if($f!==''&&$f>$gd){if($hn===$src||$hn===$to)continue;if($clip===''||$f<$clip)$clip=$f;$next[]=$h;continue;}
            if($f===$gd)continue;if($f!==''&&$f<$gd&&($t===''||$t>=$gd))$h['BERLAKU_SAMPAI']=dayAfter_($gd,-1);$next[]=$h;}
        $hasBase=false;foreach($next as $h)if(text_($h['KODE CUSTOMER']??'')===$dealer&&text_($h['NIK SALES']??'')===$src&&text_($h['BERLAKU_SAMPAI']??'')===dayAfter_($gd,-1)){$hasBase=true;break;}
        if(!$hasBase&&$master===$src&&$gd===$date)$next[]=['KODE CUSTOMER'=>$dealer,'NIK SALES'=>$src,'BERLAKU_MULAI'=>'','BERLAKU_SAMPAI'=>dayAfter_($gd,-1),'SUMBER'=>'SEED','NOTE'=>'Owner sebelum alih portofolio','UPDATED_BY'=>$u['nik'],'UPDATED_AT'=>$now];
        $next[]=['KODE CUSTOMER'=>$dealer,'NIK SALES'=>$to,'BERLAKU_MULAI'=>$gd,'BERLAKU_SAMPAI'=>$clip!==''?dayAfter_($clip,-1):'','SUMBER'=>'PORTFOLIO_TRANSFER','NOTE'=>$reason,'UPDATED_BY'=>$u['nik'],'UPDATED_AT'=>$now];
        putTable_('Dealer_Assignment_History',ASSIGNMENT_HEADERS,array_map(fn($r)=>array_map(fn($h)=>$r[$h]??'',ASSIGNMENT_HEADERS),$next));
        if(!$future&&$master===$src&&$clip===''){$g=readGrid_('Master_Customer');$heads=array_map('text_',$g[0]);$rows=table_('Master_Customer');foreach($rows as &$r)if(text_($r['KODE CUSTOMER']??'')===$dealer){$r['NIK SALES']=$to;$tp=PortalCore::person($db['meta']['people'],$to);if($tp&&array_key_exists('SALES',$r))$r['SALES']=(string)$tp['nama'];}unset($r);putTable_('Master_Customer',$heads,array_map(fn($r)=>array_map(fn($h)=>$r[$h]??'',$heads),$rows));}}
    return $n;
}
function ptPartsForPublish_(array $db,array $meta,string $period,?array $acc=null): ?array {
    $parts=$acc??($db['parts']??null);if(!is_array($parts)||empty($parts['ST'][$period]))return $parts;
    // Phase 3: partisi ST mentah TIDAK ditulis ulang lagi; Sales efektif dihitung saat publish (effectiveRows_) dan di pembaca mentah (txEffRaw_).
    return $parts;
}
function apiPortfolioTransferCommit($token,$payload,$reason=null){
    $payload=is_array($payload)?$payload:[];$reason=text_($reason??($payload['reason']??''));if(mb_strlen($reason)<5)fail_('Isi alasan minimal 5 karakter.');
    return with_lock_(function()use($token,$payload,$reason){$db=snapshot_();$u=adminGuard_($token,$db);$src=ptSource_($db,$u,text_($payload['sourceNik']??''));$eff=ptEffective_(js_upper(text_($payload['mode']??'CURRENT_MONTH')));$cat=text_($payload['category']??'');if($cat===''){$cat='Resign';}elseif(!in_array($cat,PT_REASONS,true))fail_('Alasan pengalihan tidak valid.');
        if($src['role']==='SALES'&&$eff['future'])fail_('Sales resign harus ambil alih bulan berjalan.');
        $cand=[];foreach(ptCandidates_($db,$u,$src) as $c)$cand[$c['nik']]=$c;$dealers=ptDealers_($db,$src['nik'],ptPeriods_($eff));$need=[];foreach($dealers as $d)$need[$d['dealer']]=1;$as=[];
        foreach(is_array($payload['assignments']??null)?$payload['assignments']:[] as $a){$d=text_($a['dealer']??'');$to=text_($a['newNik']??'');if(!isset($need[$d])||!isset($cand[$to])||isset($as[$d]))fail_('Assignment dealer tidak valid.');$as[$d]=$to;}
        if(count($as)!==count($need))fail_('Semua dealer harus dialokasikan.');
        $targets=ptTargets_($src['nik'],$eff['period']);$alloc=ptAlloc_($targets,$payload['allocations']??[],$cand);foreach($alloc as $x)if(($x['keep']??0)>0&&(empty($eff['custom'])||$x['target']['period']!==$eff['period']))fail_('Sisa target di Sales lama hanya boleh untuk periode efektif pada mode tanggal tertentu.');
        $sheets=['Master_Customer','Dealer_Assignment_History',DBA_SHEET,'Target_Input','Target_Periode',PT_EXIT_SHEET,'_Auth'];$before=[];foreach($sheets as $s)$before[$s]=readGrid_($s);
        kkSchema_();$niks=array_values(array_unique(array_merge(array_keys($cand),[$src['nik']])));$ph=implode(',',array_fill(0,count($niks),'?'));$q=db_()->prepare('SELECT nik,period,brand,value,actor,updated_at FROM _kk_target WHERE nik IN('.$ph.') AND period>=?');$q->execute(array_merge($niks,[$eff['period']]));$kk=$q->fetchAll(PDO::FETCH_ASSOC);
        checkpoint_($u['nik'],'Alihkan portofolio '.$src['nik'].' · '.$reason);
        try{$brandCount=0;foreach($as as $d=>$to)$brandCount+=ptAssignDealer_($db,$u,$src['nik'],$d,$to,$eff['date'],$reason,$eff['future']);ptMoveWide_($src['nik'],$alloc,$db['meta']['people']);ptMoveLong_($src['nik'],$alloc);ptMoveKk_($src['nik'],$alloc,$u['nik']);if($cat!=='Cuti panjang')portfolioExitSet_($src['nik'],$eff['date'],$u['nik']);
            $deact=$src['role']==='SALES'&&!$eff['future']&&$cat==='Resign'&&!ptIsVac_($src);if($deact&&($a=account_($src['nik']))){$a['AKTIF']=false;$a['VERSI']=(int)($a['VERSI']??0)+1;writeAccount_($a);}
            $meta=meta_();validateConfigChange_($db,$meta);$parts=null;foreach(ptPeriods_($eff) as $pp){$parts=ptPartsForPublish_($db,$meta,$pp,$parts);}$pub=publish_($meta,$db['raw'],$db['coverage'],$u['nik'],'PORTFOLIO_TRANSFER '.$src['nik'].' · '.$reason,null,!empty($payload['defer'])?null:$parts); /* 2026-12-07 defer=1: simpan dulu, publikasi lewat antrean (publishQueueDeferOk_ butuh parts kosong); Sales efektif dihitung saat publish */
            if($deact)try{revokeAllDevices_($src['nik']);}catch(Throwable $e){}
            audit_($u['nik'],'PORTFOLIO_TRANSFER',$src['nik'].' · '.count($as).' dealer · '.$brandCount.' dealer-brand · '.count($targets).' target · '.$cat.' · efektif '.$eff['date'].' · '.$reason);
            if(function_exists('undoRegister_'))undoRegister_('PORTFOLIO','Alihkan Portofolio · '.$src['nama'].' · '.count($as).' dealer · '.$cat,$u,$before,['published'=>true,'periods'=>ptPeriods_($eff),'niks'=>$niks,'kkPeriod'=>$eff['period'],'kkBefore'=>$kk,'date'=>$eff['date'],'reason'=>$reason,'blocked'=>$deact?'Akun Sales sudah dinonaktifkan (Resign): gunakan pemulihan backup bila perlu.':'']);
            return ['ok'=>true,'dealers'=>count($as),'brandAssignments'=>$brandCount,'targets'=>count($targets),'recipients'=>count(array_unique($as)),'effective'=>$eff,'sourceRole'=>$src['role'],'queued'=>!empty($pub['queued'])];
        }catch(Throwable $e){foreach($before as $s=>$g){if($g)restoreGrid_($s,$g);elseif(sheet_exists_($s))deleteSheet_($s);}db_()->prepare('DELETE FROM _kk_target WHERE nik IN('.$ph.') AND period>=?')->execute(array_merge($niks,[$eff['period']]));$ins=db_()->prepare('REPLACE INTO _kk_target(nik,period,brand,value,actor,updated_at) VALUES(?,?,?,?,?,?)');foreach($kk as $r)$ins->execute([$r['nik'],$r['period'],$r['brand'],$r['value'],$r['actor'],$r['updated_at']]);if(function_exists('kkReset_'))kkReset_();throw $e;}
    });
}
