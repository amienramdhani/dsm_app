# pembuat assets/admin_isi.css (isi panel Admin, tahap 2). Ukuran dan warna dari mockup dsm-admin-redesign-v4.html.
import os
out=['/* ISI PANEL ADMIN, TAMPILAN BARU. Dibuat oleh tools/lab/mkai.py dari mockup dsm-admin-redesign-v4.html (27 Des 2026). */']
P='html body:not(#_#_#_#_#_) .admB .ai'
def R(sel,css,m=''):
    c=';'.join(x.strip()+'!important' for x in css.split(';') if x.strip());s=','.join(P+('' if x.startswith('@') else ' ')+x.lstrip('@') for x in sel.split('|'))
    r=f'{s}{{{c}}}';out.append(f'@media({m}){{{r}}}' if m else r)
H='max-width:760px'
CH="url(\"data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' width='12' height='12' fill='none' stroke='%234A5C72' stroke-width='1.6'%3E%3Cpath d='M2 4l4 4 4-4'/%3E%3C/svg%3E\")"
FF='font-family:Inter,system-ui,-apple-system,"Segoe UI",Arial,sans-serif'
R('@|*',FF);R('@','font-size:11.5px;line-height:1.4;color:#14263B;text-align:left')
R('.pb|@>.dosA','padding:12px 13px;margin:0;display:grid;grid-template-columns:minmax(0,1fr);gap:12px;min-width:0;border:0;background:none')
R('@.dsmMrg','padding:12px 13px;display:grid;grid-template-columns:minmax(0,1fr);gap:12px');R('.dsmMrgSec|.dsmMrgPanel','margin:0;padding:0;border:0;box-shadow:none;background:none;min-width:0');R('.dsmMrgPanel>.pb','padding:0');R('.dsmMrgHint|.dsmMrgPanel>.ph|.v7info','display:none')
R('#apvTutupBox:empty|#regionPreview:empty|#v6deList:empty|#v6deBox:empty|#v6deMsg:empty|#v6duBox:empty|#v6drBox:empty|#v6tPrev:empty|#dfBox:empty|#dfNmInfo:empty|#dfMsg:empty','display:none')
R('#contactRequests|#pqAdm|#v6TutupBox|#aitL|.ai-is|#ckApp|#rcApp|.ohWrap|#ohOut|#dfWrap|#dfBox|#v6cb|#v6cov|.dosA .dPane|#regionImport|#regionPreview|.ddU|#v6duBox|#v6drBox|#trhList','display:grid;grid-template-columns:minmax(0,1fr);gap:12px;min-width:0;margin:0')
# tab
R('.ai-sg|.dTabs','display:flex;flex-wrap:nowrap;width:fit-content;max-width:100%;overflow-x:auto;scrollbar-width:none;border:1px solid #C5D0DC;border-radius:8px;padding:2px;background:#F3F6F9;margin:0;gap:0')
R('.ai-sg>button|.dTabs>button','border:0;background:none;border-radius:6px;font-size:10.5px;font-weight:700;padding:0 13px;height:28px;min-height:28px;color:#33475F;white-space:nowrap;letter-spacing:0;text-transform:uppercase;box-shadow:none;flex:none;margin:0;cursor:pointer')
R('.ai-sg>button.on|.dTabs>button.on','background:#0B5CAD;color:#fff');R('.ai-sg>button>i','font-style:normal;font-weight:700;background:none;color:inherit;padding:0;margin:0 0 0 4px;font-size:10.5px;border-radius:0');R('.ai-sg>button>i:empty','display:none');R('.dTabs em','display:none')
# filter
R('.ai-br','display:flex;gap:8px;align-items:flex-end;flex-wrap:wrap;margin:0;padding:0;border:0;background:none;box-shadow:none;border-radius:0')
R('.ai-rt','margin-left:auto;display:flex;gap:8px;flex-wrap:wrap')
R('.ai-fd','flex:var(--g,1) 1 calc(var(--g,1)*130px);max-width:360px;min-width:0;display:block;margin:0;padding:0;width:auto;font-size:11.5px;font-weight:400;color:#14263B;text-transform:none;letter-spacing:0')
R('.ai-fd[hidden]','display:none')
R('.ai-fd>small|.ai-fd>small *','font-size:9.5px;font-weight:700;color:#4A5C72;letter-spacing:0;text-transform:uppercase');R('.ai-fd>small','display:block;margin:0 0 4px;line-height:1.4')
R('.ai-fd .ss','display:block;width:100%;min-width:0;max-width:none;margin:0;position:relative')
R('.ai-fd input:not([type=checkbox])|.ai-fd select:not(.ss-native)|#dfReason|#dfQ|#v6duReason','display:block;width:100%;max-width:none;min-width:0;height:32px;min-height:32px;border:1px solid #B9C7D6;border-radius:6px;background-color:#fff;padding:0 10px;font-size:11.5px;font-weight:400;color:#14263B;box-shadow:none;margin:0;box-sizing:border-box;text-overflow:ellipsis')
R('.ai-fd input::placeholder','color:#75869A;font-weight:400;opacity:1')
R('.ai-fd .ss-in|.ai-fd select:not(.ss-native)',f'padding-right:26px;appearance:none;background:#fff {CH} no-repeat right 9px center;cursor:pointer');R('.ai-fd .ss:after|.ai-fd .ss:before','display:none')
R('.ai-fd input:focus','border-color:#0B5CAD;outline:2px solid #CFE2F6')
# tombol
B='.ai-b|button.chip|.rcBtn|.ohBtn|.dBtn|.dfBtn'
R(B,'height:32px;min-height:32px;min-width:0;width:auto;border:1px solid #B9C7D6;background:#fff;color:#14263B;border-radius:6px;font-size:10.5px;font-weight:700;padding:0 12px;white-space:nowrap;letter-spacing:0;text-transform:uppercase;box-shadow:none;margin:0;cursor:pointer;line-height:1.2;display:inline-flex;align-items:center;justify-content:center')
R('|'.join(x+':hover:not(:disabled)' for x in B.split('|')),'border-color:#0B5CAD')
R('.ai-b[hidden]|button.chip[hidden]','display:none')
R('.ai-b.p|button.chip.primary|.ohBtn.pri|.dBtn.p|#dfLoad|#dfGo','background:#0B5CAD;border-color:#0B5CAD;color:#fff');R('.ai-b.r|.dBtn.w','color:#B42318;border-color:#E9A9A2;background:#fff')
R('|'.join(x+':disabled' for x in B.split('|')),'opacity:.45;cursor:default')
R('.ai-b.k|.rcBtn.s|.dBtn.s|.ai-t button.chip','height:26px;min-height:26px;padding:0 9px;font-size:10px');R('.rcBtn.s.p','background:#fff;border-color:#B9C7D6;color:#14263B')
R('.ai-bb','display:flex;gap:8px;flex-wrap:wrap;align-items:center;margin:0;padding:0;border:0;background:none')
R('.ai-sv|.urFoot','display:flex;justify-content:flex-end;gap:8px;align-items:center;border:0;border-top:1px solid #E1E8EF;padding:12px 0 0;margin:0;flex-wrap:wrap;background:none');R('.ai-sv>#v6drMsg|.urFoot>.urSum','margin:0 auto 0 0;font-size:10.5px;color:#4A5C72;font-weight:400;text-align:left')
# tabel
TW='.ai-tw|.rcWrap|.dWrap|.dWrap.sm|.dfScroll|.cbSc|.v6covTbl|.ohTbl|.ddTbl|#regionPreview .table-scroll|#v6tPrev .table-scroll'
R(TW,'display:block;width:100%;max-width:100%;overflow:auto;border:1px solid #D3DCE6;border-radius:7px;background:#fff;margin:0;padding:0;box-shadow:none;max-height:min(62vh,560px);scrollbar-gutter:auto')
TB='table.ai-t|table.rcT|table.dT|table.dfT|table.cbT|table.dgTable|.ohTbl table|.ddTbl table|#regionPreview table|#v6tPrev table'
R(TB,'border-collapse:separate;border-spacing:0;width:100%;min-width:0;table-layout:auto;font-size:11px;font-variant-numeric:tabular-nums;margin:0;border:0;border-radius:0;background:#fff;box-shadow:none;overflow:visible')
t=TB.split('|');R('|'.join(x+' thead tr th' for x in t),'position:sticky;top:0;z-index:2;background:#E6EBF1;color:#14263B;font-size:10px;font-weight:700;text-align:left;padding:7px 9px;white-space:nowrap;border:0;letter-spacing:0;text-transform:uppercase;line-height:1.4;border-radius:0;box-shadow:none;width:auto;height:auto')
R('|'.join(x+' tbody tr td' for x in t),'padding:6px 9px;border:0;border-top:1px solid #E6EBF1;white-space:nowrap;font-size:11px;font-weight:400;color:#14263B;background:#fff;text-align:left;vertical-align:middle;line-height:1.4;height:auto;box-shadow:none;position:static;width:auto;min-width:0;max-width:none')
R('|'.join(x+' tbody tr td b' for x in t),'font-weight:400');R('|'.join(x+' tbody tr:first-child td' for x in t),'border-top:0')
R('|'.join(x+f' {y}.n' for x in t for y in('thead tr th','tbody tr td')),'text-align:right')
R('|'.join(x+' tbody tr td small' for x in t),'display:block;font-size:9.5px;font-weight:400;color:#4A5C72;line-height:1.35;letter-spacing:0')
R('.ai-t tbody tr td.ai-wr|.rcT tbody tr td:nth-child(7):not(:last-child):not(.ckT *)','white-space:normal;min-width:150px;max-width:320px');R('.ai-t tbody tr td.ai-ks','text-align:center;color:#4A5C72;padding:20px')
R('.rcT tbody tr td:nth-child(2)|.ckT tbody tr td:nth-child(-n+7):not(:first-child)|.ckT tbody tr td:nth-child(9)','white-space:normal');R('.ckT thead tr th:nth-child(9)','white-space:normal');R('.banner','margin:0;border-radius:6px;padding:8px 11px;font-size:11px;font-weight:400;line-height:1.5')
R('.ai-t input[type=checkbox]|.dfT input[type=checkbox]|.ohTbl input[type=checkbox]','width:13px;height:13px;min-height:0;margin:0;accent-color:#0B5CAD;cursor:pointer;vertical-align:middle')
R('|'.join(x+f' {y}:first-child' for x in t for y in('thead tr th','tbody tr td')),'min-width:0;max-width:none')
R('table.ai-ap thead tr th:first-child|table.ai-ap tbody tr td:first-child|table.dfT thead tr th:first-child|table.dfT tbody tr td:first-child','width:32px;min-width:32px;max-width:32px;padding-right:0')
R('table.cbT thead tr th.cst.cst|table.cbT thead tr th.cso.cso','background:#E6EBF1')
R('.ai-t tbody tr.ai-kl','cursor:pointer');R('.ai-t tbody tr.ai-kl:hover td','background:#F6FAFE');R('.ai-t tbody tr.ai-kl.on td|table.ai-t tbody tr.sel td','background:#E3EFFB')
R('.ai-pn','font-style:normal;display:inline-block;width:14px;color:#4A5C72');R('.ai-dt td','background:#F6FAFE;white-space:normal;padding:9px;border-top:0')
R('.ai-rc','display:flex;flex-wrap:wrap;gap:8px 22px');R('.ai-rc>div','min-width:0;max-width:420px');R('.ai-rc small','display:block;font-size:9.5px;font-weight:700;color:#4A5C72');R('.ai-rc b','font-size:11px;font-weight:400;overflow-wrap:anywhere');R('.ai-rc s','color:#75869A')
R('.ai-ln','border:0;background:none;padding:0;font-size:11px;font-weight:400;color:#0B5CAD;cursor:pointer;height:auto;min-height:0;text-align:left')
R('table.cbT tbody tr td.clate|.rcT .rcBad','color:#B42318');R('table.cbT tbody tr.cbSub td:first-child','padding-left:28px;color:#4A5C72')
R('table.dgTable tbody tr td:not(:first-child)|table.dgTable thead tr th:not(:first-child)','text-align:center');R('table.dgTable tbody tr td.cvHalf','background:#FFF0CC;color:#6A4900');R('table.dgTable tbody tr td.cvNo','color:#75869A')
R('.ai-bw','position:sticky;bottom:8px;z-index:4;display:flex;gap:8px;align-items:center;flex-wrap:wrap;background:#E3EFFB;border:1px solid #9FC3E8;border-radius:8px;padding:8px 11px');R('.ai-bw>span','margin-right:auto;font-size:11.5px;font-weight:700;color:#0B4E94')
# chip
R('.ai-c|.dPill|.rcPill|.ddChip','display:inline-block;font-size:9.5px;font-weight:700;font-style:normal;border-radius:4px;padding:3px 7px;background:#D5F0E2;color:#0A6240;line-height:1.4;letter-spacing:0;text-transform:uppercase;margin:0 3px 0 0;border:0')
R('.ai-c.y|.rcPill.y','background:#FFE9B5;color:#6A4900');R('.ai-c.a|.dPill.r','background:#E6EBF1;color:#4A5C72');R('.ai-c.x|.rcPill.r|.ddChip.x','background:#FCE0DD;color:#A1261B');R('.ddChip.u','background:#DFECFC;color:#0B4E94');R('.ai-pn~.ai-c','margin-left:6px')
# ringkasan satu baris
SX='.ai-sx|.dCards|.rcCards|.ddKp';R(SX,'display:flex;gap:0;border:1px solid #D3DCE6;border-radius:8px;overflow:hidden;margin:0;padding:0;background:#fff;grid-template-columns:none')
R('|'.join(x+'>*' for x in SX.split('|')),'flex:1 1 0;padding:9px 13px;border:0;border-left:1px solid #E1E8EF;border-radius:0;min-width:0;background:#fff;text-align:left;box-shadow:none;margin:0;height:auto;display:block;color:#14263B');R('|'.join(x+'>*:first-child' for x in SX.split('|')),'border-left:0')
R('.ai-sx small|.dCard>span|.rcCard>span|.ddKp small','display:block;font-size:9.5px;font-weight:700;color:#4A5C72;letter-spacing:0;text-transform:uppercase;line-height:1.4;margin:0')
R('.ai-sx b|.dCard>b|.rcCard>b|.ddKp b','display:block;font-size:15px;font-weight:700;margin:2px 0 0;color:#14263B;line-height:1.35;overflow-wrap:anywhere');R('.ai-sx span|.dCard>small|.rcCard>small','display:block;font-size:10.5px;font-weight:400;color:#4A5C72;margin:0;text-transform:none')
R('.ai-sx .y b|.rcCard.y>b|.dCard.w>b','color:#8A5A00');R('button.rcCard','cursor:pointer');R('button.rcCard:hover','background:#F6FAFE');R('button.rcCard.on','background:#F0F6FC;box-shadow:inset 0 -3px 0 #0B5CAD')
# catatan
R('.ai-nt','background:#EFF5FC;border:0;border-radius:7px;padding:8px 11px;color:#28435F;line-height:1.5;margin:0;font-size:11.5px;font-weight:400');R('.ai-ft|.ckHow','margin:0;color:#4A5C72;font-size:10.5px;font-weight:400;padding:0;background:none;border:0;line-height:1.45;display:block')
R('.ai-pr','background:#FDECEA;border-left:4px solid #B42318;border-radius:6px;padding:8px 11px;margin:0;color:#7A1A12;font-size:11px;white-space:normal');R('.ai-pr.y','background:#FFF6DB;border-left-color:#E0A100;color:#5C4000');R('.ai-rc+.ai-pr','margin-top:8px')
R('.dHint|.dSec','display:none');R('.dosA>.dHint','display:block;margin:0');R('.dMsg','margin:0')
# kotak bagian
R('.ai-sb|.urSec','border:1px solid #D3DCE6;border-radius:8px;padding:11px 12px;display:grid;grid-template-columns:minmax(0,1fr);gap:10px;min-width:0;align-content:start;background:#fff;margin:0;overflow:visible;box-shadow:none')
R('.ai-sh','display:flex;justify-content:space-between;align-items:center;gap:10px');R('.ai-sh b','font-size:11px;display:block;font-weight:700');R('.ai-sh small','font-size:10.5px;color:#4A5C72;font-weight:400')
R('.urH','display:flex;align-items:center;gap:8px;padding:0;border:0;background:none;min-height:0;margin:0');R('.urH>b','font-size:11px;font-weight:700;letter-spacing:0;color:#14263B');R('.urH>small','font-size:10.5px;color:#4A5C72;font-weight:400;text-transform:none;margin:0')
R('.urAct','margin-left:auto;display:flex;gap:12px');R('.urAct a','color:#0B5CAD;font-weight:700;font-size:10.5px;text-decoration:none');R('.urSec:not(:has(.urChips input:checked)) [data-ur-none]','display:none')
R('.urB','padding:0;margin:0;display:grid;grid-template-columns:minmax(0,1fr);gap:10px');R('.urB details','margin:0');R('.urB summary','font-size:10.5px;color:#4A5C72;cursor:pointer')
R('.urChips','display:flex;gap:8px;flex-wrap:wrap;margin:0;padding:0;border:0;background:none;max-height:none');R('.urNol .urChips','margin-top:8px')
R('.urChips label','display:flex;align-items:center;gap:7px;border:1px solid #C5D0DC;border-radius:6px;height:32px;min-height:32px;padding:0 11px;font-size:11px;font-weight:400;background:#fff;color:#14263B;margin:0;cursor:pointer;width:auto');R('.urChips label:has(:checked)','background:#E3EFFB;border-color:#0B5CAD');R('.urChips input','width:13px;height:13px;min-height:0;margin:0;accent-color:#0B5CAD')
R('.confirm','display:flex;gap:8px;align-items:flex-start;font-size:11.5px;font-weight:400;margin:0');R('#regionPreview .info','background:#FFF6DB;border:0;border-left:4px solid #E0A100;border-radius:6px;padding:8px 11px;margin:0;font-size:11px;color:#5C4000');R('#regionCommit','justify-self:end')
# file
R('.ai-fl','position:relative;border:1.5px dashed #8AA9C9;border-radius:8px;background:#F6FAFE;text-align:center;padding:14px 10px;margin:0;display:block');R('.ai-fl b','display:block;font-size:11.5px;font-weight:700;padding:0;overflow-wrap:anywhere;line-height:1.4');R('.ai-fl span','font-size:10.5px;color:#4A5C72')
R('.ai-fl.on','border-style:solid;border-color:#12866A;background:#F0FAF5');R('.ai-fl.tr','border-color:#0B5CAD;background:#E3EFFB');R('.ai-fl:focus-within','outline:2px solid #F6B51E;outline-offset:1px')
R('.ai-fl input[type=file]','position:absolute;inset:0;width:100%;height:100%;min-height:0;max-width:none;opacity:0;cursor:pointer;margin:0;padding:0;border:0')
R('.ai-up','display:grid;grid-template-columns:repeat(3,minmax(0,1fr));border:1px solid #D3DCE6;border-radius:8px;margin:0');R('.ai-up>div','position:relative;padding:12px 13px;border:0;border-left:1px solid #E1E8EF;display:grid;grid-template-columns:minmax(0,1fr);gap:8px;align-content:start;margin:0');R('.ai-up>div:first-child','border-left:0')
R('.ai-up>div>em','font-style:normal;width:20px;height:20px;border-radius:5px;background:#0B5CAD;color:#fff;font-size:11px;font-weight:700;display:flex;align-items:center;justify-content:center;position:absolute;left:13px;top:12px');R('.ai-up>div>b','font-size:11px;font-weight:700;line-height:20px;padding-left:28px;letter-spacing:0');R('.ai-up p','margin:0;color:#3D5068;line-height:1.5;font-size:11.5px;font-weight:400')
R('#v6duForm|.ddDrop','display:grid;grid-template-columns:minmax(0,1fr);gap:8px;margin:0;padding:0;border:0;background:none');R('.ddDrop>button','justify-self:start');R('#v6duBox>.toolbar','display:flex;gap:8px;align-items:center;background:none;border:0;padding:0;margin:0;flex-wrap:wrap')
# saklar, jalan
R('.ai-sw','width:34px;height:18px;min-height:18px;border-radius:9px;background:#B9C7D6;border:0;position:relative;cursor:pointer;flex:none;padding:0');R('.ai-sw:after','content:"";position:absolute;left:2px;top:2px;width:14px;height:14px;border-radius:50%;background:#fff');R('.ai-sw.on','background:#12866A');R('.ai-sw.on:after','left:18px')
R('.ai-jl','display:grid;grid-template-columns:minmax(0,1fr) auto;gap:5px 10px;font-size:10.5px;color:#4A5C72');R('.ai-jl>div','grid-column:1/-1;height:8px;border-radius:4px;background:#E1E8EF;overflow:hidden');R('.ai-jl i','display:block;height:100%;background:#0B5CAD')
R('.ai-th .pqCard','border:0;padding:0;box-shadow:none;margin:0;background:none');R('.ai-th th','font-size:10px;background:#E6EBF1;color:#14263B;border:0;padding:7px 9px;position:static;font-weight:700');R('.ai-th td','font-size:11px;font-weight:400;padding:6px 9px;text-align:right;background:#fff');R('.ai-th th:first-child|.ai-th td:first-child','text-align:left');R('.ai-th th:not(:first-child)','text-align:right');R('.ai-th .pqH','font-size:0;padding:0;margin:0');R('.ai-th .pqH small','font-size:10.5px;color:#4A5C72;float:none;margin:0')
# DOS Internal
R('.dAddr','display:flex;gap:8px;flex-wrap:wrap;margin:0;grid-template-columns:none');R('.dAd','flex:1 1 260px;max-width:450px;min-width:0;border:0;padding:0;background:none;display:flex;gap:8px;align-items:flex-end;justify-content:flex-start;border-radius:0');R('.dAd>div','flex:1;min-width:0;display:block');R('.dAd span','display:block;font-size:9.5px;font-weight:700;color:#4A5C72;margin:0 0 4px;line-height:1.4')
R('.dAd b','display:block;height:32px;line-height:30px;border:1px solid #B9C7D6;border-radius:6px;padding:0 10px;font-size:11.5px;font-weight:400;white-space:nowrap;overflow:hidden;text-overflow:ellipsis;background:#F6F8FA');R('.dAd .dBtn','height:32px;padding:0 12px;font-size:10.5px;flex:none');R('.dPane[hidden]','display:none')
# region, pemilik, default
R('.rcFbtn|.rcCardsM|[data-rc-tag]','display:none');R('.rcWrap','display:block');R('.rcMsg','margin:0;font-size:11.5px')
R('.ohMsg','background:#EFF5FC;border-radius:7px;padding:8px 11px;color:#28435F;font-size:11.5px;font-weight:400;margin:0');R('.ohMsg.bad','background:#FDECEA;color:#7A1A12');R('.ohSrc','background:#E6EBF1;color:#33475F;border-radius:4px;font-size:9.5px;font-weight:700;padding:3px 7px');R('.ohPager|.ohBar','margin:0;font-size:11px;font-weight:400;color:#4A5C72')
R('.dfNote','background:#FFF6DB;border-radius:6px;padding:8px 11px;margin:0;font-size:11px;color:#5C4000');R('.dfNote.dfOk|#dfNmInfo','background:none;color:#0A6240;padding:0;margin:0;font-size:11px');R('.dfBar','display:flex;gap:8px;align-items:center;flex-wrap:wrap;margin:0');R('.dfBar input','flex:1 1 200px;width:auto');R('.dfBar #dfGo','order:3')
R('.cbLeg','font-size:10.5px')
# HP
R('.ai-sx|.dCards|.rcCards|.ddKp','display:grid;grid-template-columns:1fr 1fr',H)
R('|'.join(x+'>*' for x in SX.split('|')),'border-left:0;border-bottom:1px solid #E1E8EF',H);R('|'.join(x+'>*:nth-child(even)' for x in SX.split('|')),'border-left:1px solid #E1E8EF',H);R('|'.join(x+'>*:last-child:nth-child(odd)' for x in SX.split('|')),'grid-column:1/-1',H)
R('.ai-up','grid-template-columns:minmax(0,1fr)',H);R('.ai-up>div+div','border-left:0;border-top:1px solid #E1E8EF',H)
R('.ai-fd','flex:1 1 44%;max-width:none',H);R('.ai-br .ai-rt','width:100%;margin:0',H);R('.ai-br .ai-rt>button|.ai-sv>button|.urFoot>button','flex:1 1 auto',H);R('.ai-sv>#v6drMsg|.urFoot>.urSum','flex:1 1 100%',H)
R('.ai-sg>button|.dTabs>button','height:34px;min-height:34px',H);R('.ai-b:not(.k)|button.chip|.rcBtn:not(.s)|.ohBtn|.dBtn:not(.s)|.dfBtn|.dAd .dBtn|.dAd b','height:36px;min-height:36px',H);R('.dAd b','line-height:34px',H);R('.dAd','flex:1 1 100%;max-width:none',H)
R('.ai-fd input:not([type=checkbox])|.ai-fd select:not(.ss-native)|.dfBar input|#v6duReason','height:36px;min-height:36px;font-size:13px',H)
R('.ai-b.k|.rcBtn.s|.dBtn.s','height:30px;min-height:30px',H);R('.ai-bw','bottom:84px;padding-right:46px',H);R('.ai-bw>span','flex:1 1 100%',H);R('.ai-bw>.ai-b','flex:1 1 auto;padding:0 8px',H)
R('.ai-t input[type=checkbox]','width:17px;height:17px',H);R('.rcT tbody tr td:nth-child(2)|.ckT tbody tr td:nth-child(n+3):nth-child(-n+5)','min-width:120px',H)
R('#v6tPrev table thead tr th|#v6tPrev table tbody tr td','text-align:left');R('#v6duReason','flex:1 1 240px;width:auto;max-width:420px')
out.append('html body:not(#_#_#_#_#_) .admB :is(.ab-kt,.ai):has(.ai-bw){overflow:clip!important}')
R('.ai-rc','position:sticky;left:9px;max-width:min(400px,calc(100vw - 100px))',H)
out.append('html body:not(#_#_#_#_#_) .admB .ab-ph .v7info{margin-left:6px!important}')
open(os.environ.get('OUT','/home/claude/dsm/assets/admin_isi.css'),'w').write('\n'.join(out)+'\n')
