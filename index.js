const http = require('http');
const path = require('path');

// HTML GlucoChain Super App — embedded inline agar tidak perlu file system read
const HTML_CONTENT = `<!DOCTYPE html>
<html lang="id">
<head>
<meta charset="UTF-8">
<meta name="viewport" content="width=device-width, initial-scale=1.0, maximum-scale=1.0">
<title>GlucoChain — Super App Porang</title>
<link rel="preconnect" href="https://fonts.googleapis.com">
<link href="https://fonts.googleapis.com/css2?family=Plus+Jakarta+Sans:ital,wght@0,400;0,500;0,600;0,700;0,800;1,400&display=swap" rel="stylesheet">
<style>
*{box-sizing:border-box;margin:0;padding:0;-webkit-tap-highlight-color:transparent}
:root{
  --g:#3B8C14;--gm:#4CAF1F;--gl:#E8F5E0;--gd:#235209;
  --am:#F59E0B;--al:#FEF3C7;--ad:#92400E;
  --tm:#0EA5E9;--tl:#E0F2FE;--td:#0C4A6E;
  --pm:#8B5CF6;--pl:#EDE9FE;--pd:#4C1D95;
  --rm:#EF4444;--rl:#FEE2E2;--rd:#7F1D1D;
  --om:#F97316;--ol:#FFF7ED;--od:#7C2D12;
  --w:#FFFFFF;--bg:#F4F7F0;--card:#FFFFFF;
  --t1:#1A2E0A;--t2:#4B5563;--t3:#9CA3AF;
  --bd:#E5E7EB;--bds:#D1D5DB;
  --font:'Plus Jakarta Sans',system-ui,sans-serif;
  --sh:0 2px 8px rgba(0,0,0,.08);--sh2:0 4px 20px rgba(0,0,0,.12);
  --r:12px;--rl:16px;--rxl:20px;
}
html,body{height:100%;background:#2D5016;font-family:var(--font);overflow:hidden}
.phone-wrap{width:100%;max-width:430px;height:100vh;margin:0 auto;background:var(--bg);display:flex;flex-direction:column;overflow:hidden;position:relative;box-shadow:0 0 60px rgba(0,0,0,.4)}
@media(min-width:430px){.phone-wrap{height:100vh;border-radius:0}}

/* ============ SCREENS ============ */
.screen{position:absolute;top:0;left:0;right:0;bottom:0;display:flex;flex-direction:column;transform:translateX(100%);transition:transform .3s cubic-bezier(.4,0,.2,1);overflow:hidden;background:var(--bg)}
.screen.active{transform:translateX(0)}
.screen.prev{transform:translateX(-30%)}

/* ============ HOME HEADER ============ */
.home-header{background:linear-gradient(160deg,#2D6A0A 0%,#3B8C14 60%,#4CAF1F 100%);padding:48px 20px 24px;position:relative;overflow:hidden}
.hh-bg{position:absolute;top:-40px;right:-40px;width:200px;height:200px;background:rgba(255,255,255,.06);border-radius:50%}
.hh-bg2{position:absolute;bottom:-20px;left:-20px;width:140px;height:140px;background:rgba(255,255,255,.04);border-radius:50%}
.hh-top{display:flex;align-items:center;justify-content:space-between;margin-bottom:18px;position:relative}
.hh-user{display:flex;align-items:center;gap:10px}
.hh-avatar{width:38px;height:38px;border-radius:50%;background:rgba(255,255,255,.25);display:flex;align-items:center;justify-content:center;font-size:14px;font-weight:700;color:white;border:2px solid rgba(255,255,255,.3)}
.hh-name{color:white;font-size:15px;font-weight:700}
.hh-role{color:rgba(255,255,255,.7);font-size:11px;font-weight:500;margin-top:1px}
.hh-notif{width:36px;height:36px;background:rgba(255,255,255,.15);border-radius:50%;display:flex;align-items:center;justify-content:center;cursor:pointer;position:relative}
.hh-notif-dot{width:7px;height:7px;background:#FBBF24;border-radius:50%;position:absolute;top:6px;right:6px;border:1.5px solid #3B8C14}

.balance-card{background:rgba(255,255,255,.15);backdrop-filter:blur(10px);border:1px solid rgba(255,255,255,.2);border-radius:var(--rl);padding:14px 16px;position:relative}
.bc-lbl{color:rgba(255,255,255,.75);font-size:11px;font-weight:600;text-transform:uppercase;letter-spacing:.06em}
.bc-val{color:white;font-size:26px;font-weight:800;letter-spacing:-.02em;margin:3px 0 10px}
.bc-actions{display:flex;gap:8px}
.bc-btn{flex:1;background:rgba(255,255,255,.2);border:1px solid rgba(255,255,255,.25);border-radius:8px;padding:7px;text-align:center;cursor:pointer;transition:background .15s}
.bc-btn:hover{background:rgba(255,255,255,.3)}
.bc-btn-icon{font-size:16px;display:block;margin-bottom:2px}
.bc-btn-lbl{font-size:10px;color:rgba(255,255,255,.85);font-weight:600}

/* ============ BODY SCROLL ============ */
.screen-body{flex:1;overflow-y:auto;-webkit-overflow-scrolling:touch}
.screen-body::-webkit-scrollbar{display:none}

/* ============ SERVICE GRID ============ */
.section-pad{padding:0 16px}
.section-header{display:flex;align-items:center;justify-content:space-between;padding:16px 16px 8px}
.sh-title{font-size:14px;font-weight:700;color:var(--t1)}
.sh-link{font-size:12px;font-weight:600;color:var(--g);cursor:pointer}
.service-grid{display:grid;grid-template-columns:repeat(4,1fr);gap:0;padding:0 8px 4px}
.svc{display:flex;flex-direction:column;align-items:center;gap:6px;padding:10px 4px;cursor:pointer;border-radius:var(--r);transition:background .15s;user-select:none}
.svc:hover,.svc:active{background:rgba(0,0,0,.05)}
.svc-icon{width:52px;height:52px;border-radius:16px;display:flex;align-items:center;justify-content:center;font-size:24px;flex-shrink:0;transition:transform .15s;box-shadow:0 2px 8px rgba(0,0,0,.1)}
.svc:active .svc-icon{transform:scale(.92)}
.svc-lbl{font-size:11px;font-weight:600;color:var(--t1);text-align:center;line-height:1.3}

/* ============ PROMO ============ */
.promo-scroll{display:flex;gap:10px;overflow-x:auto;padding:4px 16px 8px;scroll-snap-type:x mandatory}
.promo-scroll::-webkit-scrollbar{display:none}
.promo-card{flex-shrink:0;width:260px;border-radius:var(--rl);overflow:hidden;scroll-snap-align:start}
.promo-card img{width:100%;height:100px;object-fit:cover}
.promo-card-inner{padding:12px 14px;background:var(--card);border:1px solid var(--bd)}
.promo-card-inner.green{background:var(--gl);border-color:#B8DFA0}
.promo-card-inner.amber{background:var(--al);border-color:#FCD34D}
.pc-tag{font-size:10px;font-weight:700;text-transform:uppercase;letter-spacing:.06em;margin-bottom:4px}
.pc-title{font-size:13px;font-weight:700;color:var(--t1);margin-bottom:2px}
.pc-sub{font-size:11px;color:var(--t2)}

/* ============ ACTIVITY LIST ============ */
.act-item{display:flex;align-items:center;gap:12px;padding:12px 16px;background:var(--card);border-bottom:1px solid var(--bg)}
.act-icon{width:42px;height:42px;border-radius:12px;display:flex;align-items:center;justify-content:center;font-size:18px;flex-shrink:0}
.act-info{flex:1}
.act-title{font-size:13px;font-weight:600;color:var(--t1);margin-bottom:2px}
.act-sub{font-size:11px;color:var(--t3)}
.act-right{text-align:right}
.act-val{font-size:13px;font-weight:700}
.act-date{font-size:10px;color:var(--t3);margin-top:2px}

/* ============ BOTTOM NAV ============ */
.bottom-nav{display:flex;background:var(--card);border-top:1px solid var(--bd);padding:8px 0 max(8px,env(safe-area-inset-bottom));flex-shrink:0}
.bnav-item{flex:1;display:flex;flex-direction:column;align-items:center;gap:3px;cursor:pointer;padding:4px 0;color:var(--t3);transition:color .15s}
.bnav-item.active{color:var(--g)}
.bnav-item svg{width:20px;height:20px}
.bnav-lbl{font-size:10px;font-weight:600}
.bnav-item.active .bnav-lbl{color:var(--g)}

/* ============ SUB-SCREEN HEADER ============ */
.sub-header{display:flex;align-items:center;gap:12px;padding:48px 16px 14px;background:var(--card);border-bottom:1px solid var(--bd);flex-shrink:0}
.back-btn{width:36px;height:36px;border-radius:50%;background:var(--bg);display:flex;align-items:center;justify-content:center;cursor:pointer;flex-shrink:0;transition:background .15s}
.back-btn:hover{background:var(--bd)}
.sub-title{font-size:16px;font-weight:700;color:var(--t1);flex:1}
.sub-icon{font-size:20px}

/* ============ CONTENT ============ */
.content{padding:16px}
.card{background:var(--card);border-radius:var(--rl);padding:16px;margin-bottom:12px;box-shadow:var(--sh)}
.card-title{font-size:13px;font-weight:700;color:var(--t1);margin-bottom:12px}

/* BADGE */
.badge{display:inline-flex;align-items:center;padding:3px 9px;border-radius:20px;font-size:11px;font-weight:700}
.ba{background:var(--gl);color:var(--g)}
.bb{background:var(--al);color:var(--ad)}
.bc2{background:var(--rl);color:var(--rd)}
.binfo{background:var(--tl);color:var(--td)}
.bok{background:#DCFCE7;color:#15803D}
.bwarn{background:var(--al);color:var(--ad)}
.bpurp{background:var(--pl);color:var(--pd)}
.bneu{background:var(--bg);color:var(--t2)}

/* STAT */
.stats-row{display:grid;grid-template-columns:repeat(3,1fr);gap:8px;margin-bottom:12px}
.stat{background:var(--card);border-radius:var(--r);padding:12px 10px;box-shadow:var(--sh);text-align:center}
.stat-v{font-size:20px;font-weight:800;letter-spacing:-.02em;line-height:1}
.stat-l{font-size:10px;color:var(--t3);font-weight:600;margin-top:4px;text-transform:uppercase;letter-spacing:.04em}
.stat-d{font-size:10px;font-weight:600;margin-top:3px}
.up{color:#16A34A}.dn{color:var(--rm)}

/* FORM */
.form-group{margin-bottom:14px}
.form-label{font-size:12px;font-weight:700;color:var(--t2);margin-bottom:6px;display:block;text-transform:uppercase;letter-spacing:.04em}
.form-input{width:100%;padding:12px 14px;border:1.5px solid var(--bd);border-radius:10px;font-family:var(--font);font-size:14px;color:var(--t1);background:var(--card);outline:none;transition:border-color .15s}
.form-input:focus{border-color:var(--gm)}
select.form-input{cursor:pointer}

/* STEPS */
.step-flow{display:flex;align-items:center;gap:0;margin-bottom:16px;overflow-x:auto;padding-bottom:4px}
.step-flow::-webkit-scrollbar{display:none}
.step-item{display:flex;flex-direction:column;align-items:center;gap:4px;flex-shrink:0}
.step-dot{width:28px;height:28px;border-radius:50%;display:flex;align-items:center;justify-content:center;font-size:11px;font-weight:800;flex-shrink:0;z-index:1}
.step-dot.done{background:var(--gm);color:white}
.step-dot.active{background:var(--g);color:white;box-shadow:0 0 0 4px rgba(76,175,31,.25)}
.step-dot.pending{background:var(--bd);color:var(--t3)}
.step-label{font-size:10px;font-weight:600;color:var(--t3);text-align:center;max-width:60px;line-height:1.2}
.step-dot.active+.step-label{color:var(--g)}
.step-dot.done+.step-label{color:var(--gd)}
.step-line{flex:1;height:2px;background:var(--bd);min-width:20px;margin:0 -4px;margin-bottom:20px}
.step-line.done{background:var(--gm)}

/* NIRS */
.nirs-result{background:linear-gradient(135deg,#1A4A06 0%,#2D6A0A 100%);border-radius:var(--rl);padding:18px;margin-bottom:12px;color:white;position:relative;overflow:hidden}
.nr-bg{position:absolute;top:-20px;right:-20px;width:100px;height:100px;background:rgba(255,255,255,.07);border-radius:50%}
.grade-big{font-size:56px;font-weight:900;color:white;line-height:1;letter-spacing:-.04em;margin-bottom:4px}
.grade-sub{font-size:13px;color:rgba(255,255,255,.7);font-weight:600}
.nirs-stats{display:grid;grid-template-columns:1fr 1fr 1fr;gap:8px;margin:14px 0 0}
.ns-item{background:rgba(255,255,255,.12);border-radius:8px;padding:10px;text-align:center}
.ns-val{font-size:18px;font-weight:800;color:white}
.ns-lbl{font-size:10px;color:rgba(255,255,255,.6);font-weight:600;margin-top:2px}

/* METER */
.meter{margin:8px 0}
.meter-hd{display:flex;justify-content:space-between;font-size:12px;font-weight:700;color:var(--t1);margin-bottom:5px}
.meter-track{height:12px;background:var(--bg);border-radius:6px;overflow:hidden}
.meter-fill{height:100%;border-radius:6px;transition:width 1.5s cubic-bezier(.4,0,.2,1)}

/* TIMELINE */
.tl{padding-left:0}
.tl-item{display:flex;gap:12px;padding-bottom:14px}
.tl-item:last-child{padding-bottom:0}
.tl-left{display:flex;flex-direction:column;align-items:center;flex-shrink:0}
.tl-dot2{width:22px;height:22px;border-radius:50%;display:flex;align-items:center;justify-content:center;flex-shrink:0}
.tl-dot2.done{background:var(--gl);border:2px solid var(--gm)}
.tl-dot2.active{background:var(--al);border:2px solid var(--am)}
.tl-dot2.pending{background:var(--bg);border:2px solid var(--bd)}
.tl-line{flex:1;width:2px;background:var(--bd);margin-top:2px}
.tl-line.done{background:var(--gm)}
.tl-content2{flex:1;padding-top:2px}
.tl-t{font-size:13px;font-weight:700;color:var(--t1);margin-bottom:2px}
.tl-s{font-size:11px;color:var(--t3);line-height:1.5}

/* MARKET CARD */
.market-card{background:var(--card);border-radius:var(--rl);padding:14px;margin-bottom:10px;box-shadow:var(--sh);display:flex;gap:12px}
.mc-grade{width:50px;height:50px;border-radius:12px;display:flex;align-items:center;justify-content:center;font-size:24px;font-weight:900;flex-shrink:0}
.mc-grade.A{background:var(--gl);color:var(--g)}
.mc-grade.B{background:var(--al);color:var(--ad)}
.mc-grade.C{background:var(--rl);color:var(--rd)}
.mc-info{flex:1}
.mc-name{font-size:13px;font-weight:700;color:var(--t1);margin-bottom:3px}
.mc-meta{font-size:11px;color:var(--t3);line-height:1.6}
.mc-price{text-align:right;flex-shrink:0}
.mc-pval{font-size:15px;font-weight:800;color:var(--g)}
.mc-punit{font-size:10px;color:var(--t3);font-weight:600}
.mc-btn{display:block;margin-top:6px;padding:5px 12px;background:var(--g);color:white;border:none;border-radius:8px;font-family:var(--font);font-size:11px;font-weight:700;cursor:pointer}

/* BTN */
.btn{display:flex;align-items:center;justify-content:center;gap:8px;padding:14px;border-radius:12px;font-family:var(--font);font-size:14px;font-weight:700;cursor:pointer;transition:all .15s;border:none;width:100%}
.btn-primary{background:var(--g);color:white}
.btn-primary:hover{background:var(--gd)}
.btn-primary:active{transform:scale(.98)}
.btn-outline{background:var(--card);color:var(--g);border:2px solid var(--g)}
.btn-amber{background:var(--am);color:white}
.btn-row{display:flex;gap:8px;margin-top:12px}
.btn-row .btn{flex:1}

/* FILTER TABS */
.filter-row{display:flex;gap:8px;overflow-x:auto;padding:0 16px 12px;scroll-snap-type:x mandatory}
.filter-row::-webkit-scrollbar{display:none}
.filter-tab{flex-shrink:0;padding:7px 14px;border-radius:20px;font-size:12px;font-weight:700;cursor:pointer;border:1.5px solid var(--bd);background:var(--card);color:var(--t2);transition:all .15s}
.filter-tab.active{background:var(--g);color:white;border-color:var(--g)}

/* PAY */
.pay-hero{background:linear-gradient(135deg,#0C4A6E 0%,#0EA5E9 100%);border-radius:var(--rl);padding:18px;margin-bottom:12px;color:white}
.ph-lbl{font-size:11px;color:rgba(255,255,255,.7);font-weight:600;text-transform:uppercase;letter-spacing:.06em}
.ph-val{font-size:32px;font-weight:900;color:white;margin:4px 0 14px;letter-spacing:-.02em}
.ph-actions{display:grid;grid-template-columns:repeat(4,1fr);gap:8px}
.ph-act{background:rgba(255,255,255,.15);border-radius:10px;padding:10px 4px;text-align:center;cursor:pointer;transition:background .15s}
.ph-act:hover{background:rgba(255,255,255,.25)}
.ph-act-icon{font-size:20px;display:block;margin-bottom:4px}
.ph-act-lbl{font-size:10px;color:rgba(255,255,255,.85);font-weight:700}

/* CERT */
.cert-card{background:var(--card);border-radius:var(--rl);border:2px dashed var(--gm);padding:18px;margin-bottom:12px;position:relative;overflow:hidden}
.cert-watermark{position:absolute;top:50%;left:50%;transform:translate(-50%,-50%) rotate(-25deg);font-size:40px;font-weight:900;color:rgba(59,140,20,.05);white-space:nowrap;pointer-events:none;letter-spacing:.1em}
.cert-header{display:flex;justify-content:space-between;align-items:flex-start;margin-bottom:14px}
.cert-badge-big{background:var(--g);color:white;padding:5px 12px;border-radius:8px;font-size:12px;font-weight:800;letter-spacing:.06em}
.cert-title{font-size:16px;font-weight:800;color:var(--t1);margin-bottom:2px}
.cert-sub{font-size:11px;color:var(--t3)}
.cert-fields{display:grid;grid-template-columns:1fr 1fr;gap:8px;margin-bottom:12px}
.cf-item{background:var(--bg);border-radius:8px;padding:10px}
.cf-lbl{font-size:10px;color:var(--t3);font-weight:700;text-transform:uppercase;letter-spacing:.05em;margin-bottom:3px}
.cf-val{font-size:13px;font-weight:700;color:var(--t1)}
.cert-hash{background:var(--bg);border-radius:8px;padding:10px;font-family:monospace;font-size:10px;color:var(--t3);word-break:break-all;line-height:1.6}

/* QR */
.qr-center{display:flex;flex-direction:column;align-items:center;gap:12px;padding:20px}
.qr-frame{background:white;padding:16px;border-radius:16px;box-shadow:var(--sh2);border:3px solid var(--gl)}
.qr-id{font-family:monospace;font-size:14px;font-weight:700;color:var(--g);background:var(--gl);padding:6px 14px;border-radius:8px}

/* INSIGHT */
.bar-chart-row{display:flex;align-items:center;gap:8px;margin:5px 0}
.bcr-lbl{font-size:11px;color:var(--t2);width:76px;text-align:right;font-weight:600;flex-shrink:0}
.bcr-track{flex:1;height:24px;background:var(--bg);border-radius:6px;overflow:hidden}
.bcr-fill{height:100%;border-radius:6px;display:flex;align-items:center;padding:0 8px;font-size:11px;font-weight:700;color:white;transition:width 1.5s cubic-bezier(.4,0,.2,1)}

/* ROLE SWITCH */
.role-switch-wrap{padding:16px;background:var(--card);border-bottom:1px solid var(--bd);flex-shrink:0}
.rs-label{font-size:11px;font-weight:700;color:var(--t3);text-transform:uppercase;letter-spacing:.06em;margin-bottom:8px}
.rs-tabs{display:flex;gap:6px;overflow-x:auto}
.rs-tabs::-webkit-scrollbar{display:none}
.rs-tab{flex-shrink:0;padding:7px 14px;border-radius:20px;font-size:12px;font-weight:700;cursor:pointer;border:1.5px solid var(--bd);background:var(--card);color:var(--t2);transition:all .15s}
.rs-tab.active{background:var(--g);color:white;border-color:var(--g)}

/* SCAN ANIMATION */
.scan-anim{width:200px;height:200px;position:relative;margin:0 auto}
.scan-box{width:100%;height:100%;border:3px solid var(--gm);border-radius:16px;position:relative}
.scan-corner{position:absolute;width:20px;height:20px;border-color:var(--g);border-style:solid}
.sc-tl{top:-3px;left:-3px;border-width:4px 0 0 4px;border-radius:4px 0 0 0}
.sc-tr{top:-3px;right:-3px;border-width:4px 4px 0 0;border-radius:0 4px 0 0}
.sc-bl{bottom:-3px;left:-3px;border-width:0 0 4px 4px;border-radius:0 0 0 4px}
.sc-br{bottom:-3px;right:-3px;border-width:0 4px 4px 0;border-radius:0 0 4px 0}
.scan-line{position:absolute;left:8px;right:8px;height:2px;background:var(--gm);box-shadow:0 0 8px var(--gm);animation:scanMove 2s ease-in-out infinite}
@keyframes scanMove{0%,100%{top:10%}50%{top:85%}}
.scan-label{text-align:center;font-size:13px;font-weight:600;color:var(--t2);margin-top:14px}

/* PROGRESS RING */
.prog-ring-wrap{display:flex;flex-direction:column;align-items:center;gap:8px}
.prog-ring-lbl{font-size:12px;font-weight:600;color:var(--t2)}

/* LOGISTIK TRACKING */
.tracking-map{background:linear-gradient(135deg,#E8F5E0 0%,#DCFCE7 100%);border-radius:var(--rl);height:150px;display:flex;align-items:center;justify-content:center;margin-bottom:12px;position:relative;overflow:hidden;border:1px solid #B8DFA0}
.track-road{position:absolute;bottom:30px;left:0;right:0;height:3px;background:var(--gm);opacity:.4}
.track-dots{display:flex;gap:0;align-items:flex-end;width:100%;padding:0 20px;position:relative;z-index:1;justify-content:space-between}
.track-pin{display:flex;flex-direction:column;align-items:center;gap:4px}
.track-pin-dot{width:14px;height:14px;border-radius:50%;border:2px solid white;box-shadow:var(--sh)}
.track-pin-lbl{font-size:9px;font-weight:700;color:var(--t2)}
.truck-icon{font-size:24px;position:absolute;bottom:24px;animation:truckMove 3s ease-in-out infinite}
@keyframes truckMove{0%{left:15%}50%{left:45%}100%{left:15%}}

/* EDU */
.edu-card{background:var(--card);border-radius:var(--rl);overflow:hidden;margin-bottom:10px;box-shadow:var(--sh);cursor:pointer;transition:transform .15s}
.edu-card:hover{transform:scale(1.01)}
.edu-img{height:80px;display:flex;align-items:center;justify-content:center;font-size:40px}
.edu-body{padding:12px}
.edu-tag{font-size:10px;font-weight:700;text-transform:uppercase;letter-spacing:.06em;margin-bottom:4px}
.edu-title{font-size:13px;font-weight:700;color:var(--t1);margin-bottom:3px}
.edu-sub{font-size:11px;color:var(--t3);line-height:1.5}

/* EMPTY */
.empty-state{text-align:center;padding:40px 20px}
.empty-icon{font-size:48px;margin-bottom:12px;display:block}
.empty-title{font-size:15px;font-weight:700;color:var(--t1);margin-bottom:6px}
.empty-sub{font-size:13px;color:var(--t3);line-height:1.6}

/* DIVIDER */
.divider{height:8px;background:var(--bg);margin:0 -16px;flex-shrink:0}
.hairline{height:1px;background:var(--bd);margin:12px 0}

/* INPUT SPIN */
.loading-spin{width:40px;height:40px;border:3px solid var(--gl);border-top-color:var(--g);border-radius:50%;animation:spin 1s linear infinite;margin:20px auto}
@keyframes spin{to{transform:rotate(360deg)}}

/* PROFILE */
.profile-hero{background:linear-gradient(135deg,#2D6A0A 0%,#3B8C14 100%);padding:40px 20px 24px;text-align:center}
.ph-avatar{width:72px;height:72px;border-radius:50%;background:rgba(255,255,255,.25);display:flex;align-items:center;justify-content:center;font-size:26px;font-weight:800;color:white;margin:0 auto 10px;border:3px solid rgba(255,255,255,.4)}
.ph-name{color:white;font-size:18px;font-weight:800;margin-bottom:2px}
.ph-role2{color:rgba(255,255,255,.7);font-size:12px;font-weight:600}
.menu-item{display:flex;align-items:center;gap:12px;padding:14px 16px;background:var(--card);border-bottom:1px solid var(--bg);cursor:pointer}
.mi-icon{width:36px;height:36px;border-radius:10px;display:flex;align-items:center;justify-content:center;font-size:16px;flex-shrink:0}
.mi-text{flex:1;font-size:14px;font-weight:600;color:var(--t1)}
.mi-arrow{color:var(--t3)}

/* NOTIFICATION */
.notif-item{display:flex;gap:12px;padding:14px 16px;background:var(--card);border-bottom:1px solid var(--bg)}
.ni-icon{width:40px;height:40px;border-radius:12px;display:flex;align-items:center;justify-content:center;font-size:18px;flex-shrink:0}
.ni-body{flex:1}
.ni-title{font-size:13px;font-weight:700;color:var(--t1);margin-bottom:2px}
.ni-sub{font-size:12px;color:var(--t2);line-height:1.5}
.ni-time{font-size:10px;color:var(--t3);margin-top:4px;font-weight:600}

/* AKTIVITAS */
.act-header-tabs{display:flex;border-bottom:2px solid var(--bd);background:var(--card);flex-shrink:0}
.aht{flex:1;padding:12px;text-align:center;font-size:13px;font-weight:700;color:var(--t3);cursor:pointer;transition:color .15s;border-bottom:2px solid transparent;margin-bottom:-2px}
.aht.active{color:var(--g);border-bottom-color:var(--g)}
</style>
</head>
<body>
<div class="phone-wrap" id="app">

<!-- ===================== HOME SCREEN ===================== -->
<div class="screen active" id="s-home">
  <div class="screen-body">
    <!-- HEADER -->
    <div class="home-header">
      <div class="hh-bg"></div><div class="hh-bg2"></div>
      <div class="hh-top">
        <div class="hh-user">
          <div class="hh-avatar" id="hh-av">PW</div>
          <div>
            <div class="hh-name" id="hh-name">Selamat pagi, Pak Wiyono 👋</div>
            <div class="hh-role" id="hh-role">Petani Porang · Madiun, Jawa Timur</div>
          </div>
        </div>
        <div class="hh-notif" onclick="openScreen('s-notif')">
          <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="white" stroke-width="2.5"><path d="M18 8A6 6 0 0 0 6 8c0 7-3 9-3 9h18s-3-2-3-9"/><path d="M13.73 21a2 2 0 0 1-3.46 0"/></svg>
          <div class="hh-notif-dot"></div>
        </div>
      </div>
      <div class="balance-card">
        <div class="bc-lbl">GlucoPay Balance</div>
        <div class="bc-val" id="bc-val">Rp 4.080.000</div>
        <div class="bc-actions">
          <div class="bc-btn" onclick="openScreen('s-pay')"><span class="bc-btn-icon">➕</span><span class="bc-btn-lbl">Top Up</span></div>
          <div class="bc-btn" onclick="openScreen('s-pay')"><span class="bc-btn-icon">📤</span><span class="bc-btn-lbl">Transfer</span></div>
          <div class="bc-btn" onclick="openScreen('s-pay')"><span class="bc-btn-icon">📜</span><span class="bc-btn-lbl">Riwayat</span></div>
          <div class="bc-btn" onclick="openScreen('s-pay')"><span class="bc-btn-icon">🔍</span><span class="bc-btn-lbl">Detail</span></div>
        </div>
      </div>
    </div>

    <!-- ROLE SWITCHER -->
    <div style="background:white;padding:12px 16px 8px;border-bottom:1px solid var(--bd)">
      <div style="font-size:11px;font-weight:700;color:var(--t3);text-transform:uppercase;letter-spacing:.06em;margin-bottom:8px">Anda login sebagai:</div>
      <div style="display:flex;gap:6px;overflow-x:auto;padding-bottom:4px" class="rs-tabs">
        <div class="rs-tab active" onclick="switchRole('petani',this)">🌿 Petani</div>
        <div class="rs-tab" onclick="switchRole('pengepul',this)">📦 Pengepul</div>
        <div class="rs-tab" onclick="switchRole('pabrik',this)">🏭 Pabrik</div>
        <div class="rs-tab" onclick="switchRole('pembeli',this)">🌏 Pembeli</div>
        <div class="rs-tab" onclick="switchRole('regulator',this)">🏛 Regulator</div>
      </div>
    </div>

    <!-- SERVICES -->
    <div class="section-header"><span class="sh-title">Layanan GlucoChain</span><span class="sh-link">Lihat semua</span></div>
    <div class="service-grid">
      <div class="svc" onclick="openScreen('s-grade')">
        <div class="svc-icon" style="background:linear-gradient(135deg,#2D6A0A,#4CAF1F)">🔬</div>
        <div class="svc-lbl">Gluco Grade</div>
      </div>
      <div class="svc" onclick="openScreen('s-trace')">
        <div class="svc-icon" style="background:linear-gradient(135deg,#0C4A6E,#0EA5E9)">📡</div>
        <div class="svc-lbl">Gluco Trace</div>
      </div>
      <div class="svc" onclick="openScreen('s-market')">
        <div class="svc-icon" style="background:linear-gradient(135deg,#92400E,#F59E0B)">🛒</div>
        <div class="svc-lbl">Gluco Market</div>
      </div>
      <div class="svc" onclick="openScreen('s-logistik')">
        <div class="svc-icon" style="background:linear-gradient(135deg,#7C2D12,#F97316)">🚚</div>
        <div class="svc-lbl">Gluco Logistik</div>
      </div>
      <div class="svc" onclick="openScreen('s-pay')">
        <div class="svc-icon" style="background:linear-gradient(135deg,#0C4A6E,#06B6D4)">💳</div>
        <div class="svc-lbl">Gluco Pay</div>
      </div>
      <div class="svc" onclick="openScreen('s-cert')">
        <div class="svc-icon" style="background:linear-gradient(135deg,#4C1D95,#8B5CF6)">📜</div>
        <div class="svc-lbl">Gluco Cert</div>
      </div>
      <div class="svc" onclick="openScreen('s-insight')">
        <div class="svc-icon" style="background:linear-gradient(135deg,#166534,#22C55E)">📊</div>
        <div class="svc-lbl">Gluco Insight</div>
      </div>
      <div class="svc" onclick="openScreen('s-edu')">
        <div class="svc-icon" style="background:linear-gradient(135deg,#831843,#EC4899)">📚</div>
        <div class="svc-lbl">Gluco Edu</div>
      </div>
    </div>

    <!-- PROMO -->
    <div class="section-header"><span class="sh-title">Info & Promo</span></div>
    <div class="promo-scroll">
      <div class="promo-card" onclick="openScreen('s-grade')">
        <div class="promo-card-inner green">
          <div class="pc-tag" style="color:var(--g)">🔬 Grading</div>
          <div class="pc-title">Hasil NIRS Batch #B-240 Sudah Siap!</div>
          <div class="pc-sub">Glucomannan 63,4% → Grade A → Rp 8.500/kg</div>
        </div>
      </div>
      <div class="promo-card" onclick="openScreen('s-market')">
        <div class="promo-card-inner amber">
          <div class="pc-tag" style="color:var(--ad)">🛒 Market</div>
          <div class="pc-title">Permintaan Grade A Meningkat 40%</div>
          <div class="pc-sub">Pabrik mencari 20 ton Grade A bulan ini</div>
        </div>
      </div>
      <div class="promo-card" onclick="openScreen('s-edu')">
        <div class="promo-card-inner" style="background:var(--tl);border-color:#7DD3FC">
          <div class="pc-tag" style="color:var(--td)">📚 Tips</div>
          <div class="pc-title">Cara Tingkatkan Grade Glucomannan</div>
          <div class="pc-sub">Teknik pascapanen yang meningkatkan 15-20%</div>
        </div>
      </div>
    </div>

    <!-- RECENT -->
    <div class="section-header"><span class="sh-title">Aktivitas Terbaru</span><span class="sh-link" onclick="switchTab('aktivitas')">Lihat semua</span></div>
    <div id="recent-list">
      <div class="act-item">
        <div class="act-icon" style="background:var(--gl)">🔬</div>
        <div class="act-info"><div class="act-title">Grading Batch #B-240</div><div class="act-sub">GlucoGrade · 25 Apr, 09.14</div></div>
        <div class="act-right"><div class="act-val" style="color:var(--g)">Grade A</div><div class="act-date">63,4%</div></div>
      </div>
      <div class="act-item">
        <div class="act-icon" style="background:#DCFCE7">💰</div>
        <div class="act-info"><div class="act-title">Pembayaran diterima</div><div class="act-sub">GlucoPay · 25 Apr, 10.30</div></div>
        <div class="act-right"><div class="act-val up">+Rp 4.080.000</div><div class="act-date">Batch B-240</div></div>
      </div>
      <div class="act-item">
        <div class="act-icon" style="background:var(--tl)">📡</div>
        <div class="act-info"><div class="act-title">QR Scan — Terkirim ke Pabrik</div><div class="act-sub">GlucoTrace · 25 Apr, 13.45</div></div>
        <div class="act-right"><div class="act-val" style="color:var(--tm)">On Track</div><div class="act-date">ETA 14.00</div></div>
      </div>
      <div class="act-item">
        <div class="act-icon" style="background:var(--al)">🚚</div>
        <div class="act-info"><div class="act-title">Pickup dijadwalkan</div><div class="act-sub">GlucoLogistik · 24 Apr</div></div>
        <div class="act-right"><div class="act-val" style="color:var(--am)">Selesai</div><div class="act-date">480 kg</div></div>
      </div>
    </div>
    <div style="height:80px"></div>
  </div>

  <!-- BOTTOM NAV -->
  <div class="bottom-nav" id="bottom-nav-home">
    <div class="bnav-item active" onclick="switchTab('beranda')">
      <svg viewBox="0 0 24 24" fill="currentColor"><path d="M10 20v-6h4v6h5v-8h3L12 3 2 12h3v8z"/></svg>
      <span class="bnav-lbl">Beranda</span>
    </div>
    <div class="bnav-item" onclick="openScreen('s-aktivitas')">
      <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M9 5H7a2 2 0 00-2 2v12a2 2 0 002 2h10a2 2 0 002-2V7a2 2 0 00-2-2h-2M9 5a2 2 0 002 2h2a2 2 0 002-2M9 5a2 2 0 012-2h2a2 2 0 012 2"/></svg>
      <span class="bnav-lbl">Aktivitas</span>
    </div>
    <div class="bnav-item" onclick="openScreen('s-pay')">
      <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><rect x="1" y="4" width="22" height="16" rx="2" ry="2"/><line x1="1" y1="10" x2="23" y2="10"/></svg>
      <span class="bnav-lbl">Dompet</span>
    </div>
    <div class="bnav-item" onclick="openScreen('s-profil')">
      <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M20 21v-2a4 4 0 00-4-4H8a4 4 0 00-4 4v2"/><circle cx="12" cy="7" r="4"/></svg>
      <span class="bnav-lbl">Profil</span>
    </div>
  </div>
</div>

<!-- ===================== GLUCOGRADE ===================== -->
<div class="screen" id="s-grade">
  <div class="sub-header">
    <div class="back-btn" onclick="closeScreen('s-grade')"><svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.5"><path d="M19 12H5M12 5l-7 7 7 7"/></svg></div>
    <div class="sub-title">🔬 GlucoGrade — Grading NIRS</div>
  </div>
  <div class="screen-body">
    <!-- STEP FLOW -->
    <div style="background:white;padding:14px 16px;border-bottom:1px solid var(--bd)">
      <div class="step-flow">
        <div class="step-item"><div class="step-dot done" id="gstep1">1</div><div class="step-label">Daftarkan Batch</div></div>
        <div class="step-line done" id="gl1"></div>
        <div class="step-item"><div class="step-dot active" id="gstep2">2</div><div class="step-label">Scan NIRS</div></div>
        <div class="step-line" id="gl2"></div>
        <div class="step-item"><div class="step-dot pending" id="gstep3">3</div><div class="step-label">Hasil & Grade</div></div>
        <div class="step-line" id="gl3"></div>
        <div class="step-item"><div class="step-dot pending" id="gstep4">4</div><div class="step-label">Terbitkan QR</div></div>
      </div>
    </div>

    <div class="content" id="grade-step-content">
      <!-- STEP 2: SCAN NIRS -->
      <div id="gsc-2">
        <div class="card" style="text-align:center;padding:24px 16px">
          <div style="font-size:14px;font-weight:700;color:var(--t1);margin-bottom:6px">Batch #B-240 terdaftar ✓</div>
          <div style="font-size:12px;color:var(--t3);margin-bottom:20px">Pak Wiyono · 480 kg · Desa Klitik</div>
          <div class="scan-anim">
            <div class="scan-box">
              <div class="scan-corner sc-tl"></div>
              <div class="scan-corner sc-tr"></div>
              <div class="scan-corner sc-bl"></div>
              <div class="scan-corner sc-br"></div>
              <div class="scan-line"></div>
              <div style="display:flex;align-items:center;justify-content:center;height:100%;font-size:32px">🌿</div>
            </div>
          </div>
          <div class="scan-label">Posisikan sampel di depan sensor NIRS portabel</div>
          <div style="margin-top:16px;background:var(--gl);border-radius:10px;padding:10px;font-size:12px;color:var(--gd);font-weight:600">Analisis ~45 detik · Non-destruktif</div>
        </div>
        <div class="btn btn-primary" onclick="runNIRS()">▶ Mulai Analisis NIRS</div>
        <div id="nirs-loading" style="display:none;text-align:center;padding:20px">
          <div class="loading-spin"></div>
          <div style="font-size:13px;color:var(--t3);font-weight:600">Menganalisis sampel...</div>
          <div style="font-size:11px;color:var(--t3);margin-top:4px" id="nirs-progress-lbl">Mengukur kadar glucomannan...</div>
        </div>
      </div>

      <!-- STEP 3: HASIL (hidden) -->
      <div id="gsc-3" style="display:none">
        <div class="nirs-result">
          <div class="nr-bg"></div>
          <div style="display:flex;justify-content:space-between;align-items:flex-start">
            <div>
              <div class="grade-big">A</div>
              <div class="grade-sub">Kualitas Premium · Harga Terbaik</div>
            </div>
            <div style="text-align:right">
              <div style="font-size:24px;font-weight:900;color:white">Rp 8.500</div>
              <div style="font-size:12px;color:rgba(255,255,255,.6);font-weight:600">per kilogram</div>
              <div style="font-size:14px;font-weight:800;color:#FBBF24;margin-top:4px">= Rp 4.080.000</div>
            </div>
          </div>
          <div class="nirs-stats">
            <div class="ns-item"><div class="ns-val">63,4%</div><div class="ns-lbl">Glucomannan</div></div>
            <div class="ns-item"><div class="ns-val">11,2%</div><div class="ns-lbl">Kadar Air</div></div>
            <div class="ns-item"><div class="ns-val">480 kg</div><div class="ns-lbl">Berat Batch</div></div>
          </div>
        </div>
        <div class="card">
          <div class="card-title">Detail Analisis NIRS</div>
          <div class="meter"><div class="meter-hd"><span>Glucomannan</span><span style="color:var(--g)">63,4% — Grade A</span></div><div class="meter-track"><div class="meter-fill" data-w="63" style="width:0;background:var(--gm)"></div></div></div>
          <div class="meter"><div class="meter-hd"><span>Kadar Air</span><span style="color:var(--am)">11,2% — Baik</span></div><div class="meter-track"><div class="meter-fill" data-w="11" style="width:0;background:var(--am)"></div></div></div>
          <div class="meter"><div class="meter-hd"><span>Kemurnian</span><span style="color:var(--g)">94,8%</span></div><div class="meter-track"><div class="meter-fill" data-w="95" style="width:0;background:var(--tm)"></div></div></div>
          <div style="margin-top:12px;background:var(--gl);border-radius:10px;padding:10px;font-size:12px;color:var(--gd);line-height:1.6"><strong>Dasar Ilmiah:</strong> Parameter grading berdasarkan riset Ayatullah et al. (2025) yang membuktikan kadar glucomannan optimal ≥60% untuk produk pangan fungsional.</div>
        </div>
        <div class="card" style="background:linear-gradient(135deg,#FEF3C7,#FFFBEB);border:1px solid #FCD34D">
          <div style="font-size:13px;font-weight:700;color:var(--ad);margin-bottom:8px">⚡ Perbandingan Harga</div>
          <div style="display:flex;justify-content:space-between;margin-bottom:6px">
            <div style="font-size:12px;color:var(--t2)">GlucoChain (Grade A)</div>
            <div style="font-size:14px;font-weight:800;color:var(--g)">Rp 8.500/kg</div>
          </div>
          <div style="display:flex;justify-content:space-between">
            <div style="font-size:12px;color:var(--t2)">Sistem konvensional</div>
            <div style="font-size:14px;font-weight:800;color:var(--rm)">Rp 4.200/kg</div>
          </div>
          <div style="margin-top:8px;padding-top:8px;border-top:1px dashed #FCD34D;font-size:12px;font-weight:700;color:var(--ad)">Keuntungan tambahan: <span style="color:var(--g)">+Rp 2.064.000 (batch ini)</span></div>
        </div>
        <div class="btn btn-primary" onclick="toStep4()">Terbitkan QR Code & Label →</div>
      </div>

      <!-- STEP 4: QR (hidden) -->
      <div id="gsc-4" style="display:none">
        <div class="card" style="text-align:center">
          <div style="font-size:14px;font-weight:700;color:var(--t1);margin-bottom:4px">✅ QR Code Diterbitkan!</div>
          <div style="font-size:12px;color:var(--t3);margin-bottom:16px">ID: GC-2026-7F2A9C · 25 Apr 09.15</div>
          <div class="qr-center" style="padding:12px">
            <div class="qr-frame">
              <svg width="120" height="120" viewBox="0 0 60 60">
                <rect x="2" y="2" width="24" height="24" rx="2" fill="none" stroke="#3B8C14" stroke-width="2"/>
                <rect x="7" y="7" width="14" height="14" fill="#3B8C14"/>
                <rect x="34" y="2" width="24" height="24" rx="2" fill="none" stroke="#3B8C14" stroke-width="2"/>
                <rect x="39" y="7" width="14" height="14" fill="#3B8C14"/>
                <rect x="2" y="34" width="24" height="24" rx="2" fill="none" stroke="#3B8C14" stroke-width="2"/>
                <rect x="7" y="39" width="14" height="14" fill="#3B8C14"/>
                <rect x="34" y="34" width="6" height="6" fill="#3B8C14"/>
                <rect x="42" y="34" width="6" height="6" fill="#3B8C14"/>
                <rect x="50" y="34" width="8" height="6" fill="#3B8C14"/>
                <rect x="34" y="42" width="8" height="6" fill="#3B8C14"/>
                <rect x="46" y="44" width="6" height="6" fill="#3B8C14"/>
                <rect x="54" y="42" width="6" height="4" fill="#3B8C14"/>
              </svg>
            </div>
            <div class="qr-id">B-240-WYN-GCA</div>
          </div>
          <div style="font-size:12px;color:var(--t3);line-height:1.6">QR code memuat seluruh data batch: petani, lokasi, tanggal, berat, dan grade yang terverifikasi NIRS</div>
        </div>
        <div class="btn-row">
          <div class="btn btn-outline" style="font-size:13px" onclick="openScreen('s-trace')">🔍 Lacak Batch</div>
          <div class="btn btn-primary" style="font-size:13px">🖨 Cetak Label</div>
        </div>
        <div style="height:20px"></div>
      </div>
    </div>
  </div>
</div>

<!-- ===================== GLUCOTRACE ===================== -->
<div class="screen" id="s-trace">
  <div class="sub-header">
    <div class="back-btn" onclick="closeScreen('s-trace')"><svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.5"><path d="M19 12H5M12 5l-7 7 7 7"/></svg></div>
    <div class="sub-title">📡 GlucoTrace — Lacak Batch</div>
  </div>
  <div class="screen-body">
    <div class="content">
      <div class="card">
        <div class="card-title">Scan atau Cari Batch ID</div>
        <div style="background:var(--bg);border-radius:12px;padding:20px;text-align:center;margin-bottom:12px;cursor:pointer" onclick="showTraceResult()">
          <div style="font-size:36px;margin-bottom:8px">📷</div>
          <div style="font-size:13px;font-weight:700;color:var(--t1);margin-bottom:2px">Scan QR Code</div>
          <div style="font-size:11px;color:var(--t3)">Arahkan kamera ke label batch</div>
        </div>
        <div style="display:flex;align-items:center;gap:8px;margin-bottom:12px">
          <div style="flex:1;height:1px;background:var(--bd)"></div>
          <div style="font-size:11px;color:var(--t3);font-weight:700">atau ketik ID</div>
          <div style="flex:1;height:1px;background:var(--bd)"></div>
        </div>
        <input class="form-input" id="trace-input" placeholder="Contoh: B-240-WYN" value="B-240-WYN">
        <div class="btn btn-primary" style="margin-top:10px" onclick="showTraceResult()">🔍 Lacak Batch</div>
      </div>

      <div id="trace-result" style="display:none">
        <div style="background:linear-gradient(135deg,#0C4A6E,#0EA5E9);border-radius:var(--rl);padding:14px 16px;margin-bottom:12px;color:white">
          <div style="font-size:12px;color:rgba(255,255,255,.7);font-weight:600;margin-bottom:4px">BATCH TERIDENTIFIKASI</div>
          <div style="font-size:16px;font-weight:800;margin-bottom:2px">Batch B-240-WYN · Grade A</div>
          <div style="font-size:12px;color:rgba(255,255,255,.7)">Pak Wiyono · 480 kg · Glucomannan 63,4%</div>
          <div style="display:flex;gap:8px;margin-top:10px">
            <span class="badge ba" style="background:rgba(255,255,255,.2);color:white">✓ Terverifikasi</span>
            <span class="badge" style="background:rgba(245,158,11,.3);color:#FBBF24">● Live Tracking</span>
          </div>
        </div>

        <div class="card">
          <div class="card-title">Perjalanan Batch — Real Time</div>
          <div class="tl">
            <div class="tl-item">
              <div class="tl-left"><div class="tl-dot2 done">✓</div><div class="tl-line done"></div></div>
              <div class="tl-content2"><div class="tl-t">🌱 Panen — Pak Wiyono</div><div class="tl-s">Desa Klitik, Madiun · 24 Apr 2026, 06.00<br>Berat awal: 492 kg</div></div>
            </div>
            <div class="tl-item">
              <div class="tl-left"><div class="tl-dot2 done">✓</div><div class="tl-line done"></div></div>
              <div class="tl-content2"><div class="tl-t">🚜 Tiba di Pos Pengumpul Madiun</div><div class="tl-s">25 Apr 2026, 08.40 · Berat ditimbang: 480 kg</div></div>
            </div>
            <div class="tl-item">
              <div class="tl-left"><div class="tl-dot2 done">✓</div><div class="tl-line done"></div></div>
              <div class="tl-content2"><div class="tl-t">🔬 Grading NIRS Selesai — Grade A</div><div class="tl-s">Glucomannan: 63,4% · Kadar air: 11,2% · 09.14<br>Hash: 7F2A9C · Operator: Budi S.</div></div>
            </div>
            <div class="tl-item">
              <div class="tl-left"><div class="tl-dot2 done">✓</div><div class="tl-line done"></div></div>
              <div class="tl-content2"><div class="tl-t">🏷 QR Code & Label Diterbitkan</div><div class="tl-s">ID: GC-2026-7F2A9C · Otomatis · 09.15</div></div>
            </div>
            <div class="tl-item">
              <div class="tl-left"><div class="tl-dot2 active">●</div><div class="tl-line"></div></div>
              <div class="tl-content2"><div class="tl-t">🚚 Dalam Perjalanan ke PT. Gluma</div><div class="tl-s" style="color:var(--am);font-weight:600">Truk B-7421-JM · Est. tiba 25 Apr 14.00 · 12 km lagi</div></div>
            </div>
            <div class="tl-item">
              <div class="tl-left"><div class="tl-dot2 pending"></div><div class="tl-line"></div></div>
              <div class="tl-content2"><div class="tl-t">🏭 Penerimaan Pabrik & QC</div><div class="tl-s">Menunggu konfirmasi PT. Gluma Indonesia</div></div>
            </div>
            <div class="tl-item">
              <div class="tl-left"><div class="tl-dot2 pending"></div></div>
              <div class="tl-content2"><div class="tl-t">💰 Pembayaran ke Petani</div><div class="tl-s">Rp 4.080.000 · Akan diproses via GlucoPay</div></div>
            </div>
          </div>
        </div>

        <div class="card" style="background:var(--gl);border:1px solid #B8DFA0">
          <div style="font-size:13px;font-weight:700;color:var(--gd);margin-bottom:8px">🌿 Dampak ESG Batch Ini</div>
          <div style="display:grid;grid-template-columns:1fr 1fr 1fr;gap:6px">
            <div style="text-align:center"><div style="font-size:18px;font-weight:800;color:var(--g)">0 ha</div><div style="font-size:10px;color:var(--gd);font-weight:600">Lahan baru dibuka</div></div>
            <div style="text-align:center"><div style="font-size:18px;font-weight:800;color:var(--g)">+89%</div><div style="font-size:10px;color:var(--gd);font-weight:600">Pendapatan petani</div></div>
            <div style="text-align:center"><div style="font-size:18px;font-weight:800;color:var(--g)">100%</div><div style="font-size:10px;color:var(--gd);font-weight:600">Transparan</div></div>
          </div>
        </div>
      </div>
    </div>
  </div>
</div>

<!-- ===================== GLUCOMARKET ===================== -->
<div class="screen" id="s-market">
  <div class="sub-header">
    <div class="back-btn" onclick="closeScreen('s-market')"><svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.5"><path d="M19 12H5M12 5l-7 7 7 7"/></svg></div>
    <div class="sub-title">🛒 GlucoMarket</div>
    <div style="font-size:20px">🔔</div>
  </div>
  <div class="filter-row">
    <div class="filter-tab active">Semua</div>
    <div class="filter-tab">Grade A</div>
    <div class="filter-tab">Grade B</div>
    <div class="filter-tab">Grade C</div>
    <div class="filter-tab">Tepung</div>
    <div class="filter-tab">Beras Analog</div>
  </div>
  <div class="screen-body">
    <div style="padding:0 16px">
      <input class="form-input" placeholder="🔍 Cari batch, asal daerah, grade..." style="margin-bottom:10px">
    </div>
    <div style="padding:0 16px">
      <div class="market-card">
        <div class="mc-grade A">A</div>
        <div class="mc-info">
          <div class="mc-name">Porang Segar Grade A · Jawa Timur</div>
          <div class="mc-meta">📍 Madiun · 480 kg tersedia<br>🔬 63,4% glucomannan · Terverifikasi GC</div>
        </div>
        <div class="mc-price">
          <div class="mc-pval">8.500</div>
          <div class="mc-punit">Rp/kg</div>
          <button class="mc-btn" onclick="openScreen('s-pay')">Beli</button>
        </div>
      </div>
      <div class="market-card">
        <div class="mc-grade A">A</div>
        <div class="mc-info">
          <div class="mc-name">Porang Segar Grade A · Ngawi</div>
          <div class="mc-meta">📍 Ngawi · 620 kg tersedia<br>🔬 61,8% glucomannan · Terverifikasi GC</div>
        </div>
        <div class="mc-price">
          <div class="mc-pval">8.400</div>
          <div class="mc-punit">Rp/kg</div>
          <button class="mc-btn" onclick="openScreen('s-pay')">Beli</button>
        </div>
      </div>
      <div class="market-card">
        <div class="mc-grade B">B</div>
        <div class="mc-info">
          <div class="mc-name">Porang Segar Grade B · Ponorogo</div>
          <div class="mc-meta">📍 Ponorogo · 390 kg tersedia<br>🔬 52,1% glucomannan · Terverifikasi GC</div>
        </div>
        <div class="mc-price">
          <div class="mc-pval">6.000</div>
          <div class="mc-punit">Rp/kg</div>
          <button class="mc-btn" style="background:var(--am)">Beli</button>
        </div>
      </div>
      <div class="market-card">
        <div class="mc-grade A">A</div>
        <div class="mc-info">
          <div class="mc-name">Tepung Glucomannan Murni</div>
          <div class="mc-meta">📍 PT. Gluma, Madiun · 2.400 kg<br>🔬 ≥60% · Sertifikat Ekspor Ready</div>
        </div>
        <div class="mc-price">
          <div class="mc-pval">45.000</div>
          <div class="mc-punit">Rp/kg</div>
          <button class="mc-btn">Beli</button>
        </div>
      </div>
      <div class="market-card">
        <div class="mc-grade B">B</div>
        <div class="mc-info">
          <div class="mc-name">Beras Analog Porang-Jagung</div>
          <div class="mc-meta">📍 PT. Healthy Snack · 500 kg<br>🔬 31% tepung porang · Rendah kalori</div>
        </div>
        <div class="mc-price">
          <div class="mc-pval">32.000</div>
          <div class="mc-punit">Rp/kg</div>
          <button class="mc-btn" style="background:var(--am)">Beli</button>
        </div>
      </div>
    </div>
    <div style="height:30px"></div>
  </div>
</div>

<!-- ===================== GLUCOLOGISTIK ===================== -->
<div class="screen" id="s-logistik">
  <div class="sub-header">
    <div class="back-btn" onclick="closeScreen('s-logistik')"><svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.5"><path d="M19 12H5M12 5l-7 7 7 7"/></svg></div>
    <div class="sub-title">🚚 GlucoLogistik</div>
  </div>
  <div class="screen-body">
    <div class="content">
      <div class="tracking-map">
        <div class="track-road"></div>
        <div class="track-dots">
          <div class="track-pin"><div class="track-pin-dot" style="background:var(--g)"></div><div class="track-pin-lbl">Madiun</div></div>
          <div class="track-pin"><div class="track-pin-dot" style="background:var(--am)"></div><div class="track-pin-lbl">Pos</div></div>
          <div class="track-pin"><div class="track-pin-dot" style="background:var(--tm)"></div><div class="track-pin-lbl">Pabrik</div></div>
        </div>
        <div class="truck-icon">🚚</div>
        <div style="position:absolute;top:10px;right:10px;background:rgba(255,255,255,.9);border-radius:8px;padding:4px 8px;font-size:11px;font-weight:700;color:var(--am)">● Live</div>
      </div>

      <div class="card" style="background:linear-gradient(135deg,#FEF3C7,#FFFBEB);border:1px solid #FCD34D">
        <div style="font-size:13px;font-weight:700;color:var(--ad);margin-bottom:10px">🚚 Pengiriman Aktif — Batch B-240</div>
        <div style="display:grid;grid-template-columns:1fr 1fr;gap:8px;font-size:12px">
          <div><div style="color:var(--t3);font-weight:600;font-size:10px;text-transform:uppercase">Pengemudi</div><div style="font-weight:700;margin-top:2px">Pak Hendra</div></div>
          <div><div style="color:var(--t3);font-weight:600;font-size:10px;text-transform:uppercase">Plat Nomor</div><div style="font-weight:700;margin-top:2px">B 7421 JM</div></div>
          <div><div style="color:var(--t3);font-weight:600;font-size:10px;text-transform:uppercase">Estimasi Tiba</div><div style="font-weight:700;color:var(--am);margin-top:2px">25 Apr · 14.00</div></div>
          <div><div style="color:var(--t3);font-weight:600;font-size:10px;text-transform:uppercase">Jarak Tersisa</div><div style="font-weight:700;color:var(--am);margin-top:2px">12 km</div></div>
        </div>
        <div style="margin-top:10px;display:flex;gap:8px">
          <div class="btn btn-outline" style="flex:1;padding:10px;font-size:12px">📞 Hubungi</div>
          <div class="btn btn-amber" style="flex:1;padding:10px;font-size:12px">📍 Lacak</div>
        </div>
      </div>

      <div class="card">
        <div class="card-title">Request Pickup Baru</div>
        <div class="form-group">
          <label class="form-label">Lokasi Penjemputan</label>
          <input class="form-input" placeholder="Masukkan alamat atau titik kumpul" value="Desa Klitik, Kec. Geger, Madiun">
        </div>
        <div class="form-group">
          <label class="form-label">Estimasi Berat (kg)</label>
          <input class="form-input" type="number" placeholder="0" value="350">
        </div>
        <div class="form-group">
          <label class="form-label">Tujuan Pengiriman</label>
          <select class="form-input">
            <option>Pos Pengumpul Madiun</option>
            <option>PT. Gluma Indonesia, Madiun</option>
            <option>Gudang Central Surabaya</option>
          </select>
        </div>
        <div class="form-group">
          <label class="form-label">Jadwal Pickup</label>
          <input class="form-input" type="datetime-local" value="2026-04-26T07:00">
        </div>
        <div class="btn btn-primary">📅 Jadwalkan Pickup</div>
      </div>
    </div>
  </div>
</div>

<!-- ===================== GLUCOPAY ===================== -->
<div class="screen" id="s-pay">
  <div class="sub-header">
    <div class="back-btn" onclick="closeScreen('s-pay')"><svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.5"><path d="M19 12H5M12 5l-7 7 7 7"/></svg></div>
    <div class="sub-title">💳 GlucoPay — Dompet Digital</div>
  </div>
  <div class="screen-body">
    <div class="content">
      <div class="pay-hero">
        <div class="ph-lbl">Saldo GlucoPay</div>
        <div class="ph-val">Rp 4.080.000</div>
        <div class="ph-actions">
          <div class="ph-act"><span class="ph-act-icon">➕</span><span class="ph-act-lbl">Top Up</span></div>
          <div class="ph-act"><span class="ph-act-icon">📤</span><span class="ph-act-lbl">Transfer</span></div>
          <div class="ph-act"><span class="ph-act-icon">📥</span><span class="ph-act-lbl">Tarik</span></div>
          <div class="ph-act"><span class="ph-act-icon">📊</span><span class="ph-act-lbl">Laporan</span></div>
        </div>
      </div>

      <div class="stats-row">
        <div class="stat"><div class="stat-v" style="color:var(--g)">9,04jt</div><div class="stat-l">Pendapatan Bulan Ini</div></div>
        <div class="stat"><div class="stat-v">3</div><div class="stat-l">Batch Terbayar</div></div>
        <div class="stat"><div class="stat-v up">+18%</div><div class="stat-l">vs Konvensional</div></div>
      </div>

      <div class="card">
        <div class="card-title">Riwayat Transaksi</div>
        <div>
          <div class="act-item" style="padding:10px 0;border-bottom:1px solid var(--bg)">
            <div class="act-icon" style="background:var(--gl);width:38px;height:38px;border-radius:10px;font-size:16px">💰</div>
            <div class="act-info"><div class="act-title" style="font-size:12px">Pembayaran Batch B-240</div><div class="act-sub" style="font-size:10px">PT. Gluma · 25 Apr 10.30</div></div>
            <div class="act-right"><div class="act-val up" style="font-size:13px">+4.080.000</div></div>
          </div>
          <div class="act-item" style="padding:10px 0;border-bottom:1px solid var(--bg)">
            <div class="act-icon" style="background:var(--gl);width:38px;height:38px;border-radius:10px;font-size:16px">💰</div>
            <div class="act-info"><div class="act-title" style="font-size:12px">Pembayaran Batch B-237</div><div class="act-sub" style="font-size:10px">PT. Gluma · 18 Apr</div></div>
            <div class="act-right"><div class="act-val up" style="font-size:13px">+3.720.000</div></div>
          </div>
          <div class="act-item" style="padding:10px 0;border-bottom:1px solid var(--bg)">
            <div class="act-icon" style="background:var(--al);width:38px;height:38px;border-radius:10px;font-size:16px">🚚</div>
            <div class="act-info"><div class="act-title" style="font-size:12px">Biaya Pengiriman</div><div class="act-sub" style="font-size:10px">GlucoLogistik · 25 Apr</div></div>
            <div class="act-right"><div class="act-val dn" style="font-size:13px">-120.000</div></div>
          </div>
          <div class="act-item" style="padding:10px 0">
            <div class="act-icon" style="background:var(--tl);width:38px;height:38px;border-radius:10px;font-size:16px">🔬</div>
            <div class="act-info"><div class="act-title" style="font-size:12px">Biaya Grading NIRS</div><div class="act-sub" style="font-size:10px">GlucoGrade · 25 Apr</div></div>
            <div class="act-right"><div class="act-val dn" style="font-size:13px">-50.000</div></div>
          </div>
        </div>
      </div>

      <div class="card" style="background:var(--gl);border:1px solid #B8DFA0">
        <div style="font-size:13px;font-weight:700;color:var(--gd);margin-bottom:8px">💡 Perbandingan Pendapatan</div>
        <div style="margin-bottom:8px">
          <div style="display:flex;justify-content:space-between;font-size:12px;font-weight:700;margin-bottom:4px"><span>GlucoChain</span><span style="color:var(--g)">Rp 9.040.000</span></div>
          <div style="height:10px;background:rgba(255,255,255,.5);border-radius:5px;overflow:hidden"><div style="width:100%;height:100%;background:var(--gm);border-radius:5px"></div></div>
        </div>
        <div>
          <div style="display:flex;justify-content:space-between;font-size:12px;font-weight:700;margin-bottom:4px"><span>Sistem konvensional</span><span style="color:var(--rm)">Rp 4.830.000</span></div>
          <div style="height:10px;background:rgba(255,255,255,.5);border-radius:5px;overflow:hidden"><div style="width:53%;height:100%;background:var(--rm);border-radius:5px"></div></div>
        </div>
        <div style="margin-top:8px;font-size:12px;font-weight:800;color:var(--gd)">Keuntungan tambahan: <span style="color:var(--g)">+Rp 4.210.000 bulan ini!</span></div>
      </div>
    </div>
  </div>
</div>

<!-- ===================== GLUCOCERT ===================== -->
<div class="screen" id="s-cert">
  <div class="sub-header">
    <div class="back-btn" onclick="closeScreen('s-cert')"><svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.5"><path d="M19 12H5M12 5l-7 7 7 7"/></svg></div>
    <div class="sub-title">📜 GlucoCert — Sertifikasi</div>
  </div>
  <div class="screen-body">
    <div class="content">
      <div class="cert-card">
        <div class="cert-watermark">GLUCOCHAIN</div>
        <div class="cert-header">
          <div>
            <div style="font-size:10px;font-weight:700;color:var(--t3);letter-spacing:.08em;text-transform:uppercase;margin-bottom:4px">GlucoChain Quality Certificate</div>
            <div class="cert-title">Tepung Glucomannan Premium</div>
            <div class="cert-sub">Terverifikasi · Dapat Diaudit · Rantai Penuh</div>
          </div>
          <div class="cert-badge-big">A</div>
        </div>
        <div class="cert-fields">
          <div class="cf-item"><div class="cf-lbl">No. Sertifikat</div><div class="cf-val" style="font-family:monospace;font-size:12px">GC-2026-4801</div></div>
          <div class="cf-item"><div class="cf-lbl">Tanggal Terbit</div><div class="cf-val">25 Apr 2026</div></div>
          <div class="cf-item"><div class="cf-lbl">Kadar Glucomannan</div><div class="cf-val" style="color:var(--g)">≥60% — Grade A</div></div>
          <div class="cf-item"><div class="cf-lbl">Volume</div><div class="cf-val">4.800 kg</div></div>
          <div class="cf-item"><div class="cf-lbl">Asal Wilayah</div><div class="cf-val">Madiun, Jawa Timur</div></div>
          <div class="cf-item"><div class="cf-lbl">Traceability</div><div class="cf-val" style="color:var(--tm)">✓ Terverifikasi</div></div>
          <div class="cf-item"><div class="cf-lbl">Petani</div><div class="cf-val">Pak Wiyono</div></div>
          <div class="cf-item"><div class="cf-lbl">Verifikator</div><div class="cf-val">GlucoChain NIRS</div></div>
        </div>
        <div class="cert-hash">HASH: 7F2A9C · B240 · WYN · 2026 · GCA · MADIUN · 63.4PCT · GLUCOCHAIN · VERIFIED · ISO22005</div>
        <div class="btn-row">
          <div class="btn btn-primary" style="font-size:13px">⬇ Unduh PDF</div>
          <div class="btn btn-outline" style="font-size:13px">📤 Bagikan</div>
        </div>
      </div>

      <div class="card">
        <div class="card-title">Semua Sertifikat Saya</div>
        <div class="act-item" style="padding:10px 0;border-bottom:1px solid var(--bg)">
          <div class="act-icon" style="background:var(--gl);border-radius:10px;font-size:16px">📜</div>
          <div class="act-info"><div class="act-title" style="font-size:12px">GC-2026-4801 · Batch B-240</div><div class="act-sub" style="font-size:10px">Grade A · 4.800 kg · 25 Apr 2026</div></div>
          <div><span class="badge bok" style="font-size:10px">Aktif</span></div>
        </div>
        <div class="act-item" style="padding:10px 0;border-bottom:1px solid var(--bg)">
          <div class="act-icon" style="background:var(--al);border-radius:10px;font-size:16px">📜</div>
          <div class="act-info"><div class="act-title" style="font-size:12px">GC-2026-4720 · Batch B-237</div><div class="act-sub" style="font-size:10px">Grade B · 3.720 kg · 18 Apr 2026</div></div>
          <div><span class="badge bwarn" style="font-size:10px">Aktif</span></div>
        </div>
        <div class="act-item" style="padding:10px 0">
          <div class="act-icon" style="background:var(--bg);border-radius:10px;font-size:16px">📜</div>
          <div class="act-info"><div class="act-title" style="font-size:12px">GC-2026-4615 · Batch B-231</div><div class="act-sub" style="font-size:10px">Grade C · 1.240 kg · 10 Apr 2026</div></div>
          <div><span class="badge bneu" style="font-size:10px">Kadaluarsa</span></div>
        </div>
      </div>

      <div class="card">
        <div class="card-title">Generate Sertifikat Baru</div>
        <div class="form-group">
          <label class="form-label">Pilih Batch</label>
          <select class="form-input"><option>B-240-WYN · Grade A · 480 kg</option><option>B-237-WYN · Grade B · 620 kg</option></select>
        </div>
        <div class="form-group">
          <label class="form-label">Tipe Sertifikat</label>
          <select class="form-input"><option>Sertifikat Kualitas Standar</option><option>Sertifikat Ekspor Internasional</option><option>Sertifikat ESG / Keberlanjutan</option></select>
        </div>
        <div class="btn btn-primary">Generate Sertifikat</div>
      </div>
    </div>
  </div>
</div>

<!-- ===================== GLUCOINSIGHT ===================== -->
<div class="screen" id="s-insight">
  <div class="sub-header">
    <div class="back-btn" onclick="closeScreen('s-insight')"><svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.5"><path d="M19 12H5M12 5l-7 7 7 7"/></svg></div>
    <div class="sub-title">📊 GlucoInsight — Analitik</div>
  </div>
  <div class="screen-body">
    <div class="content">
      <div class="stats-row">
        <div class="stat"><div class="stat-v">1.240t</div><div class="stat-l">Produksi Apr</div><div class="stat-d up">↑ 12%</div></div>
        <div class="stat"><div class="stat-v" style="color:var(--g)">58%</div><div class="stat-l">Rata-rata Grade A</div><div class="stat-d up">↑ 16%</div></div>
        <div class="stat"><div class="stat-v">312</div><div class="stat-l">Petani Aktif</div><div class="stat-d up">+28</div></div>
      </div>

      <div class="card">
        <div class="card-title">Distribusi Grade — Apr 2026</div>
        <div class="bcr-fill" style="display:none"></div>
        <div class="bar-chart-row"><div class="bcr-lbl">Jawa Timur</div><div class="bcr-track"><div class="bcr-fill" data-w="72" style="width:0;background:var(--gm)">72% Grade A</div></div></div>
        <div class="bar-chart-row"><div class="bcr-lbl">Jawa Tengah</div><div class="bcr-track"><div class="bcr-fill" data-w="58" style="width:0;background:var(--gm)">58% Grade A</div></div></div>
        <div class="bar-chart-row"><div class="bcr-lbl">NTT</div><div class="bcr-track"><div class="bcr-fill" data-w="44" style="width:0;background:var(--am)">44% Grade A</div></div></div>
        <div class="bar-chart-row"><div class="bcr-lbl">Sulawesi</div><div class="bcr-track"><div class="bcr-fill" data-w="38" style="width:0;background:var(--am)">38% Grade A</div></div></div>
        <div class="bar-chart-row"><div class="bcr-lbl">NTB</div><div class="bcr-track"><div class="bcr-fill" data-w="29" style="width:0;background:var(--rm)">29% Grade A</div></div></div>
      </div>

      <div class="card">
        <div class="card-title">Tren Kualitas Bulanan 2026</div>
        <div class="bar-chart-row"><div class="bcr-lbl">Januari</div><div class="bcr-track"><div class="bcr-fill" data-w="42" style="width:0;background:var(--am)">42%</div></div></div>
        <div class="bar-chart-row"><div class="bcr-lbl">Februari</div><div class="bcr-track"><div class="bcr-fill" data-w="48" style="width:0;background:var(--am)">48%</div></div></div>
        <div class="bar-chart-row"><div class="bcr-lbl">Maret</div><div class="bcr-track"><div class="bcr-fill" data-w="53" style="width:0;background:var(--gm)">53%</div></div></div>
        <div class="bar-chart-row"><div class="bcr-lbl">April</div><div class="bcr-track"><div class="bcr-fill" data-w="58" style="width:0;background:var(--gm)">58%</div></div></div>
      </div>

      <div class="card">
        <div class="card-title">Gap Pasar Glucomannan Nasional</div>
        <div style="display:grid;grid-template-columns:1fr 1fr;gap:8px">
          <div class="stat"><div class="stat-v" style="font-size:16px">55.434t</div><div class="stat-l">Potensi Serapan/tahun</div></div>
          <div class="stat"><div class="stat-v" style="font-size:16px;color:var(--rm)">1.180t</div><div class="stat-l">Kapasitas Sekarang</div></div>
          <div class="stat"><div class="stat-v" style="font-size:16px;color:var(--rm)">97,9%</div><div class="stat-l">Gap Belum Terpenuhi</div></div>
          <div class="stat"><div class="stat-v" style="font-size:16px">19</div><div class="stat-l">Pabrik Aktif Mitra</div></div>
        </div>
      </div>

      <div class="card" style="background:var(--gl);border:1px solid #B8DFA0">
        <div style="font-size:13px;font-weight:700;color:var(--gd);margin-bottom:10px">🌿 Dampak Sosial-Ekonomi GlucoChain</div>
        <div style="margin:8px 0">
          <div style="display:flex;justify-content:space-between;font-size:12px;font-weight:700;margin-bottom:4px"><span>Peningkatan pendapatan petani Grade A</span><span style="color:var(--g)">+89%</span></div>
          <div style="height:8px;background:rgba(255,255,255,.5);border-radius:4px;overflow:hidden"><div class="meter-fill" data-w="89" style="width:0;background:var(--gm)"></div></div>
        </div>
        <div style="margin:8px 0">
          <div style="display:flex;justify-content:space-between;font-size:12px;font-weight:700;margin-bottom:4px"><span>Pengurangan penolakan bahan baku</span><span style="color:var(--tm)">-67%</span></div>
          <div style="height:8px;background:rgba(255,255,255,.5);border-radius:4px;overflow:hidden"><div class="meter-fill" data-w="67" style="width:0;background:var(--tm)"></div></div>
        </div>
        <div style="margin:8px 0">
          <div style="display:flex;justify-content:space-between;font-size:12px;font-weight:700;margin-bottom:4px"><span>Petani lepas dari tengkulak</span><span style="color:var(--g)">73%</span></div>
          <div style="height:8px;background:rgba(255,255,255,.5);border-radius:4px;overflow:hidden"><div class="meter-fill" data-w="73" style="width:0;background:var(--gm)"></div></div>
        </div>
      </div>
    </div>
  </div>
</div>

<!-- ===================== GLUCOEDU ===================== -->
<div class="screen" id="s-edu">
  <div class="sub-header">
    <div class="back-btn" onclick="closeScreen('s-edu')"><svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.5"><path d="M19 12H5M12 5l-7 7 7 7"/></svg></div>
    <div class="sub-title">📚 GlucoEdu — Panduan & Tips</div>
  </div>
  <div class="filter-row">
    <div class="filter-tab active">Semua</div>
    <div class="filter-tab">Budidaya</div>
    <div class="filter-tab">Pascapanen</div>
    <div class="filter-tab">Grading</div>
    <div class="filter-tab">Bisnis</div>
  </div>
  <div class="screen-body">
    <div class="content">
      <div class="edu-card">
        <div class="edu-img" style="background:linear-gradient(135deg,#EAF3DE,#DCFCE7)">🌱</div>
        <div class="edu-body">
          <div class="edu-tag" style="color:var(--g)">📌 Grading</div>
          <div class="edu-title">Cara Meningkatkan Kadar Glucomannan ke Grade A</div>
          <div class="edu-sub">Teknik panen & pascapanen yang terbukti meningkatkan kadar glucomannan 15-20% berdasarkan riset Ayatullah et al. (2025)</div>
        </div>
      </div>
      <div class="edu-card">
        <div class="edu-img" style="background:linear-gradient(135deg,#FEF3C7,#FFFBEB)">🌾</div>
        <div class="edu-body">
          <div class="edu-tag" style="color:var(--ad)">📌 Budidaya</div>
          <div class="edu-title">Tumpangsari Porang: Cara Budidaya Tanpa Buka Lahan Baru</div>
          <div class="edu-sub">Porang dapat ditanam di sela tanaman lain. Pelajari teknik tumpangsari optimal untuk produktivitas maksimal.</div>
        </div>
      </div>
      <div class="edu-card">
        <div class="edu-img" style="background:linear-gradient(135deg,#E0F2FE,#BAE6FD)">💧</div>
        <div class="edu-body">
          <div class="edu-tag" style="color:var(--td)">📌 Pascapanen</div>
          <div class="edu-title">Pengeringan yang Benar: Kunci Kadar Air Ideal untuk Grade A</div>
          <div class="edu-sub">Kadar air ideal 10-13% penentu grade. Pelajari teknik pengeringan yang menjaga kualitas glucomannan.</div>
        </div>
      </div>
      <div class="edu-card">
        <div class="edu-img" style="background:linear-gradient(135deg,#EDE9FE,#DDD6FE)">📱</div>
        <div class="edu-body">
          <div class="edu-tag" style="color:var(--pd)">📌 Teknologi</div>
          <div class="edu-title">Panduan Lengkap Menggunakan GlucoChain dari A-Z</div>
          <div class="edu-sub">Video dan panduan teks lengkap untuk petani yang baru bergabung. Dari registrasi hingga menerima pembayaran.</div>
        </div>
      </div>
      <div class="edu-card">
        <div class="edu-img" style="background:linear-gradient(135deg,#FEE2E2,#FECACA)">💰</div>
        <div class="edu-body">
          <div class="edu-tag" style="color:var(--rd)">📌 Bisnis</div>
          <div class="edu-title">Negosiasi Harga: Manfaatkan Sertifikat Grade untuk Posisi Tawar Lebih Kuat</div>
          <div class="edu-sub">Dengan sertifikat GlucoCert, petani Grade A bisa mendapatkan harga Rp 8.000-9.000/kg, jauh di atas pasar konvensional.</div>
        </div>
      </div>
    </div>
  </div>
</div>

<!-- ===================== AKTIVITAS ===================== -->
<div class="screen" id="s-aktivitas">
  <div class="sub-header">
    <div class="back-btn" onclick="closeScreen('s-aktivitas')"><svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.5"><path d="M19 12H5M12 5l-7 7 7 7"/></svg></div>
    <div class="sub-title">Riwayat Aktivitas</div>
  </div>
  <div class="act-header-tabs">
    <div class="aht active">Semua</div>
    <div class="aht">Grading</div>
    <div class="aht">Transaksi</div>
    <div class="aht">Pengiriman</div>
  </div>
  <div class="screen-body">
    <div class="act-item"><div class="act-icon" style="background:var(--gl)">🔬</div><div class="act-info"><div class="act-title">Grading Batch #B-240 — Grade A</div><div class="act-sub">GlucoGrade · 25 Apr 2026, 09.14 · 480 kg</div></div><div class="act-right"><div class="act-val" style="color:var(--g)">Grade A</div><div class="act-date">63,4%</div></div></div>
    <div class="act-item"><div class="act-icon" style="background:#DCFCE7">💰</div><div class="act-info"><div class="act-title">Pembayaran diterima</div><div class="act-sub">GlucoPay · PT. Gluma · 25 Apr, 10.30</div></div><div class="act-right"><div class="act-val up">+4.080.000</div><div class="act-date">Batch B-240</div></div></div>
    <div class="act-item"><div class="act-icon" style="background:var(--tl)">📡</div><div class="act-info"><div class="act-title">QR Scan — Tiba di Pabrik</div><div class="act-sub">GlucoTrace · 25 Apr, 14.20</div></div><div class="act-right"><div class="act-val" style="color:var(--tm)">Selesai</div></div></div>
    <div class="act-item"><div class="act-icon" style="background:var(--pl)">📜</div><div class="act-info"><div class="act-title">Sertifikat GC-2026-4801 Diterbitkan</div><div class="act-sub">GlucoCert · 25 Apr, 09.15</div></div><div class="act-right"><div class="act-val" style="color:var(--pm)">Grade A</div></div></div>
    <div class="act-item"><div class="act-icon" style="background:var(--al)">🚚</div><div class="act-info"><div class="act-title">Pickup Batch B-240 — Selesai</div><div class="act-sub">GlucoLogistik · 25 Apr, 12.00</div></div><div class="act-right"><div class="act-val" style="color:var(--am)">Selesai</div></div></div>
    <div class="act-item"><div class="act-icon" style="background:var(--gl)">🔬</div><div class="act-info"><div class="act-title">Grading Batch #B-237 — Grade B</div><div class="act-sub">GlucoGrade · 18 Apr 2026 · 620 kg</div></div><div class="act-right"><div class="act-val" style="color:var(--am)">Grade B</div><div class="act-date">54,2%</div></div></div>
    <div class="act-item"><div class="act-icon" style="background:#DCFCE7">💰</div><div class="act-info"><div class="act-title">Pembayaran diterima</div><div class="act-sub">GlucoPay · PT. Gluma · 18 Apr</div></div><div class="act-right"><div class="act-val up">+3.720.000</div></div></div>
    <div style="height:30px"></div>
  </div>
</div>

<!-- ===================== PROFIL ===================== -->
<div class="screen" id="s-profil">
  <div class="screen-body">
    <div class="profile-hero">
      <div class="ph-avatar" id="profil-av">PW</div>
      <div class="ph-name" id="profil-name">Pak Wiyono</div>
      <div class="ph-role2" id="profil-role">Petani Porang · Madiun, Jawa Timur</div>
      <div style="display:flex;gap:8px;justify-content:center;margin-top:12px">
        <span class="badge" style="background:rgba(255,255,255,.2);color:white;font-size:11px">✓ Terverifikasi</span>
        <span class="badge" style="background:rgba(255,255,255,.2);color:white;font-size:11px">⭐ Grade A Farmer</span>
      </div>
    </div>
    <div style="padding:16px 0">
      <div style="padding:0 16px 8px;font-size:11px;font-weight:700;color:var(--t3);text-transform:uppercase;letter-spacing:.06em">Ganti Peran</div>
      <div style="display:flex;gap:6px;overflow-x:auto;padding:0 16px 12px">
        <div class="rs-tab active" id="p-rt-petani" onclick="switchRoleProfile('petani',this)">🌿 Petani</div>
        <div class="rs-tab" id="p-rt-pengepul" onclick="switchRoleProfile('pengepul',this)">📦 Pengepul</div>
        <div class="rs-tab" id="p-rt-pabrik" onclick="switchRoleProfile('pabrik',this)">🏭 Pabrik</div>
        <div class="rs-tab" id="p-rt-pembeli" onclick="switchRoleProfile('pembeli',this)">🌏 Pembeli</div>
        <div class="rs-tab" id="p-rt-regulator" onclick="switchRoleProfile('regulator',this)">🏛 Regulator</div>
      </div>
    </div>
    <div class="menu-item"><div class="mi-icon" style="background:var(--gl)">👤</div><div class="mi-text">Edit Profil</div><div class="mi-arrow">›</div></div>
    <div class="menu-item"><div class="mi-icon" style="background:var(--tl)">📄</div><div class="mi-text">Dokumen & Sertifikat</div><div class="mi-arrow">›</div></div>
    <div class="menu-item"><div class="mi-icon" style="background:var(--al)">🔔</div><div class="mi-text">Pengaturan Notifikasi</div><div class="mi-arrow">›</div></div>
    <div class="menu-item"><div class="mi-icon" style="background:var(--pl)">🔐</div><div class="mi-text">Keamanan & PIN</div><div class="mi-arrow">›</div></div>
    <div class="menu-item"><div class="mi-icon" style="background:var(--gl)">❓</div><div class="mi-text">Bantuan & FAQ</div><div class="mi-arrow">›</div></div>
    <div class="menu-item" style="border-top:8px solid var(--bg)"><div class="mi-icon" style="background:var(--rl)">🚪</div><div class="mi-text" style="color:var(--rm)">Keluar</div><div class="mi-arrow">›</div></div>
    <div style="height:30px"></div>
  </div>
  <div class="bottom-nav">
    <div class="bnav-item" onclick="closeScreen('s-profil');switchTab('beranda')">
      <svg viewBox="0 0 24 24" fill="currentColor"><path d="M10 20v-6h4v6h5v-8h3L12 3 2 12h3v8z"/></svg>
      <span class="bnav-lbl">Beranda</span>
    </div>
    <div class="bnav-item" onclick="closeScreen('s-profil');openScreen('s-aktivitas')">
      <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M9 5H7a2 2 0 00-2 2v12a2 2 0 002 2h10a2 2 0 002-2V7a2 2 0 00-2-2h-2M9 5a2 2 0 002 2h2a2 2 0 002-2M9 5a2 2 0 012-2h2a2 2 0 012 2"/></svg>
      <span class="bnav-lbl">Aktivitas</span>
    </div>
    <div class="bnav-item" onclick="closeScreen('s-profil');openScreen('s-pay')">
      <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><rect x="1" y="4" width="22" height="16" rx="2" ry="2"/><line x1="1" y1="10" x2="23" y2="10"/></svg>
      <span class="bnav-lbl">Dompet</span>
    </div>
    <div class="bnav-item active">
      <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M20 21v-2a4 4 0 00-4-4H8a4 4 0 00-4 4v2"/><circle cx="12" cy="7" r="4"/></svg>
      <span class="bnav-lbl">Profil</span>
    </div>
  </div>
</div>

<!-- ===================== NOTIF ===================== -->
<div class="screen" id="s-notif">
  <div class="sub-header">
    <div class="back-btn" onclick="closeScreen('s-notif')"><svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.5"><path d="M19 12H5M12 5l-7 7 7 7"/></svg></div>
    <div class="sub-title">Notifikasi</div>
  </div>
  <div class="screen-body">
    <div class="notif-item"><div class="ni-icon" style="background:var(--gl)">🔬</div><div class="ni-body"><div class="ni-title">Hasil Grading Batch #B-240 Siap!</div><div class="ni-sub">Grade A · 63,4% glucomannan · Harga Rp 8.500/kg</div><div class="ni-time">25 Apr · 09.14</div></div></div>
    <div class="notif-item"><div class="ni-icon" style="background:#DCFCE7">💰</div><div class="ni-body"><div class="ni-title">Pembayaran Rp 4.080.000 Diterima</div><div class="ni-sub">Transfer dari PT. Gluma Indonesia via GlucoPay</div><div class="ni-time">25 Apr · 10.30</div></div></div>
    <div class="notif-item"><div class="ni-icon" style="background:var(--al)">🚚</div><div class="ni-body"><div class="ni-title">Batch B-240 Tiba di Pabrik</div><div class="ni-sub">PT. Gluma Indonesia mengkonfirmasi penerimaan</div><div class="ni-time">25 Apr · 14.22</div></div></div>
    <div class="notif-item"><div class="ni-icon" style="background:var(--tl)">📊</div><div class="ni-body"><div class="ni-title">Permintaan Grade A Meningkat!</div><div class="ni-sub">3 pabrik mencari Grade A bulan ini. Harga naik ke Rp 8.700/kg</div><div class="ni-time">24 Apr · 08.00</div></div></div>
    <div class="notif-item"><div class="ni-icon" style="background:var(--pl)">📜</div><div class="ni-body"><div class="ni-title">Sertifikat Ekspor GC-2026-4801 Aktif</div><div class="ni-sub">Valid 6 bulan · Siap untuk pasar Jepang & Korea</div><div class="ni-time">25 Apr · 09.15</div></div></div>
    <div style="height:30px"></div>
  </div>
</div>

</div><!-- end phone-wrap -->

<script>
const roleData={
  petani:{name:'Pak Wiyono',role:'Petani Porang · Madiun',short:'Petani',av:'PW',balance:'Rp 4.080.000'},
  pengepul:{name:'Budi Santoso',role:'Pengepul · Pos Madiun',short:'Pengepul',av:'BS',balance:'Rp 12.400.000'},
  pabrik:{name:'PT. Gluma Indonesia',role:'Pabrik Pengolahan · Madiun',short:'Pabrik',av:'GI',balance:'Rp 247.500.000'},
  pembeli:{name:'Shirataki Nusantara',role:'Pembeli / Eksportir',short:'Pembeli',av:'SN',balance:'Rp 89.200.000'},
  regulator:{name:'Kemenperin RI',role:'Regulator Nasional',short:'Regulator',av:'KM',balance:'Rp —'}
};
let currentRole='petani';
const screenStack=[];

function openScreen(id){
  const el=document.getElementById(id);
  if(!el)return;
  const currentActive=document.querySelector('.screen.active');
  if(currentActive){
    currentActive.classList.remove('active');
    currentActive.classList.add('prev');
    screenStack.push(currentActive.id);
  }
  el.classList.remove('prev');
  el.classList.add('active');
  setTimeout(()=>animateBars(),150);
}

function closeScreen(id){
  const el=document.getElementById(id);
  if(!el)return;
  el.classList.remove('active');
  const prevId=screenStack.pop();
  if(prevId){
    const prev=document.getElementById(prevId);
    if(prev){prev.classList.remove('prev');prev.classList.add('active');}
  } else {
    document.getElementById('s-home').classList.add('active');
  }
}

function switchRole(role, btn){
  currentRole=role;
  const d=roleData[role];
  document.getElementById('hh-name').textContent='Selamat pagi, '+d.name+' 👋';
  document.getElementById('hh-role').textContent=d.role;
  document.getElementById('hh-av').textContent=d.av;
  document.getElementById('bc-val').textContent=d.balance;
  document.querySelectorAll('.rs-tabs .rs-tab').forEach(b=>b.classList.remove('active'));
  if(btn)btn.classList.add('active');
}

function switchRoleProfile(role,btn){
  switchRole(role,null);
  const d=roleData[role];
  document.getElementById('profil-av').textContent=d.av;
  document.getElementById('profil-name').textContent=d.name;
  document.getElementById('profil-role').textContent=d.role;
  document.querySelectorAll('[id^="p-rt-"]').forEach(b=>b.classList.remove('active'));
  btn.classList.add('active');
  // sync home tabs
  document.querySelectorAll('.rs-tabs .rs-tab').forEach((b,i)=>{
    const roles2=['petani','pengepul','pabrik','pembeli','regulator'];
    if(roles2[i]===role)b.classList.add('active');
    else b.classList.remove('active');
  });
}

function switchTab(tab){}

// NIRS animation
function runNIRS(){
  document.getElementById('gsc-2').querySelector('.btn').style.display='none';
  document.getElementById('nirs-loading').style.display='block';
  const msgs=['Mengukur kadar glucomannan...','Menganalisis kadar air...','Menghitung kemurnian...','Menentukan grade...'];
  let i=0;
  const interval=setInterval(()=>{
    if(i<msgs.length){document.getElementById('nirs-progress-lbl').textContent=msgs[i];i++;}
    else{
      clearInterval(interval);
      document.getElementById('gsc-2').style.display='none';
      document.getElementById('nirs-loading').style.display='none';
      document.getElementById('gsc-3').style.display='block';
      // update steps
      document.getElementById('gstep2').className='step-dot done';
      document.getElementById('gl2').className='step-line done';
      document.getElementById('gstep3').className='step-dot active';
      setTimeout(()=>animateBars(),100);
    }
  },700);
}

function toStep4(){
  document.getElementById('gsc-3').style.display='none';
  document.getElementById('gsc-4').style.display='block';
  document.getElementById('gstep3').className='step-dot done';
  document.getElementById('gl3').className='step-line done';
  document.getElementById('gstep4').className='step-dot active';
}

function showTraceResult(){
  document.getElementById('trace-result').style.display='block';
  setTimeout(()=>animateBars(),100);
}

function animateBars(){
  document.querySelectorAll('[data-w]').forEach(el=>{
    if(el.style.width==='0px'||el.style.width==='0'||el.style.width===''){
      const w=el.dataset.w;
      el.style.width='0%';
      setTimeout(()=>{el.style.width=w+'%';},50);
    }
  });
}

// act-header-tabs
document.querySelectorAll('.act-header-tabs .aht').forEach(t=>{
  t.addEventListener('click',function(){
    document.querySelectorAll('.act-header-tabs .aht').forEach(x=>x.classList.remove('active'));
    this.classList.add('active');
  });
});
// filter tabs
document.querySelectorAll('.filter-tab').forEach(t=>{
  t.addEventListener('click',function(){
    this.closest('.filter-row').querySelectorAll('.filter-tab').forEach(x=>x.classList.remove('active'));
    this.classList.add('active');
  });
});

window.addEventListener('load',()=>setTimeout(animateBars,300));
</script>
</body>
</html>
`;

// ─── Handler Vercel Serverless Function ───────────────────────────────────────
module.exports = function handler(req, res) {
  res.setHeader('Content-Type', 'text/html; charset=utf-8');
  res.setHeader('Cache-Control', 'public, max-age=3600, stale-while-revalidate=86400');
  res.setHeader('X-Content-Type-Options', 'nosniff');
  res.statusCode = 200;
  res.end(HTML_CONTENT);
};

// ─── Jalankan sebagai server lokal kalau bukan di Vercel ──────────────────────
if (require.main === module) {
  const PORT = process.env.PORT || 3000;
  const server = http.createServer((req, res) => {
    res.setHeader('Content-Type', 'text/html; charset=utf-8');
    res.statusCode = 200;
    res.end(HTML_CONTENT);
  });
  server.listen(PORT, () => {
    console.log('GlucoChain berjalan di http://localhost:' + PORT);
  });
}
