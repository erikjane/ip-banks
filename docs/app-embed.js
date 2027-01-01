/* Инвест Привет+ · Инвест-часы и отрасли — встраивание на GetCourse и другие сайты.
   На странице нужно только:
   <div id="ipapp"></div>
   <script src="https://cdn.jsdelivr.net/gh/erikjane/ip-banks@main/docs/embed.js"></script>
   Данные подтягиваются из docs/data этого репозитория. */
(function(){
  var root=document.getElementById("ipapp");
  if(!root){ root=document.createElement("div"); root.id="ipapp"; (document.currentScript&&document.currentScript.parentNode||document.body).insertBefore(root, document.currentScript||null); }
  if(root.dataset.ready) return; root.dataset.ready="1"; root.removeAttribute("data-loading");
  var head=document.head||document.getElementsByTagName("head")[0];
  function link(href){ var l=document.createElement("link"); l.rel="stylesheet"; l.href=href; head.appendChild(l); }
  link("https://fonts.googleapis.com/css2?family=Manrope:wght@400;500;600;700;800&display=swap");
  var st=document.createElement("style"); st.textContent="\n#ipapp{all:initial;display:block;font-family:Manrope,system-ui,sans-serif;background:var(--canvas);color:var(--navy);font-size:15px;line-height:1.45;border-radius:16px;overflow:hidden}\n#ipapp *{letter-spacing:normal;text-transform:none;text-shadow:none;font-family:Manrope,system-ui,sans-serif}\n#ipapp h1,#ipapp h2,#ipapp h3,#ipapp h4,#ipapp p,#ipapp ul,#ipapp ol{color:inherit}\n#ipapp table{margin:0;border:0;width:100%} #ipapp td,#ipapp th{line-height:1.35}\n#ipapp select,#ipapp button,#ipapp input{line-height:normal;height:auto;box-shadow:none}\n#ipapp{--blue:#1F5CFF;--lime:#B6F03A;--navy:#0F2042;--canvas:#F8FAFC;--surface:#FFFFFF;--up:#15803D;--down:#DC2626;--downText:#B91C1C;--sec:#475569;--muted:#64748B;--border:#E2E8F0;--upBg:#DCFCE7;--downBg:#FEE2E2;--blueBg:#DCE6FF;--soft:#F1F5FF}\n#ipapp, #ipapp *{box-sizing:border-box}\n#ipapp{margin:0;font-family:Manrope,system-ui,sans-serif;background:var(--canvas);color:var(--navy);font-size:15px;line-height:1.45}\n#ipapp a{color:var(--blue);text-decoration:none}\n#ipapp button{font:inherit}\n#ipapp header{background:var(--navy);color:#fff;position:relative;border-radius:16px}\n#ipapp .bar{max-width:1280px;margin:0 auto;padding:14px 28px;display:flex;align-items:center;gap:32px;flex-wrap:wrap}\n#ipapp .logo{font-weight:800;font-size:21px;display:flex;align-items:center;gap:10px;color:#fff}\n#ipapp .logo i{font-style:normal;width:32px;height:32px;border-radius:9px;background:var(--blue);display:grid;place-items:center;font-size:14px}\n#ipapp .logo b{color:var(--lime);margin-left:-4px}\n#ipapp nav{display:flex;flex-wrap:wrap;max-width:100%;min-width:0;gap:8px 24px;font-weight:600;font-size:15px}\n#ipapp nav a{color:#AFC0E4;padding-bottom:4px;border-bottom:2px solid transparent}\n#ipapp nav a.on{color:#fff;border-bottom-color:var(--lime)}\n#ipapp .status{margin-left:auto;font-size:12px;color:#AFC0E4}\n#ipapp main{max-width:1280px;margin:0 auto;padding:28px 28px 40px}\n#ipapp h1{font-size:34px;margin:0 0 4px;letter-spacing:-.6px}\n#ipapp h2{font-size:21px;margin:34px 0 14px;letter-spacing:-.2px}\n#ipapp .sub{color:var(--sec);margin:0 0 22px;font-size:16px}\n#ipapp .crumbs{font-size:13px;color:var(--muted);margin-bottom:8px}\n#ipapp .card{background:var(--surface);border:1px solid var(--border);border-radius:18px;padding:20px 22px}\n#ipapp .note{font-size:12px;color:var(--muted);margin-top:10px}\n#ipapp .warn{background:#FFF7ED;border:1px solid #FED7AA;color:#9A3412;border-radius:12px;padding:10px 14px;font-size:13px;margin-top:12px}\n#ipapp .badge{display:inline-block;white-space:nowrap;font-weight:700;font-size:13px;border-radius:999px;padding:3px 10px}\n#ipapp .badge.up{background:var(--upBg);color:var(--up)}\n#ipapp .badge.down{background:var(--downBg);color:var(--downText)}\n#ipapp .badge.na{background:#F1F5F9;color:var(--muted)}\n#ipapp .btn{display:inline-flex;align-items:center;gap:8px;border:1px solid var(--border);background:var(--surface);color:var(--navy);font-weight:700;border-radius:12px;padding:10px 16px;cursor:pointer}\n#ipapp .btn:hover{border-color:var(--blue)}\n#ipapp .btn.primary{background:var(--blue);border-color:var(--blue);color:#fff}\n#ipapp .btn.lime{background:var(--lime);border-color:var(--lime);color:var(--navy)}\n#ipapp .seg{display:inline-flex;background:#EEF2F7;border-radius:12px;padding:4px;gap:4px}\n#ipapp .seg button{border:0;background:transparent;padding:9px 16px;border-radius:9px;font-weight:700;color:var(--sec);cursor:pointer}\n#ipapp .seg button.on{background:var(--surface);color:var(--navy);box-shadow:0 1px 3px rgba(15,32,66,.12)}\n#ipapp .toggle{display:inline-flex;background:#EEF2F7;border-radius:10px;padding:3px;gap:2px}\n#ipapp .toggle button{font-size:13px;font-weight:600;border:0;background:transparent;padding:6px 12px;border-radius:8px;color:var(--sec);cursor:pointer}\n#ipapp .toggle button.on{background:var(--surface);color:var(--navy);box-shadow:0 1px 3px rgba(15,32,66,.12)}\n#ipapp .strip{margin-top:26px;background:var(--lime);border-radius:12px;padding:11px 20px;display:flex;justify-content:space-between;align-items:center;gap:12px;font-size:15px;font-weight:700;color:var(--navy);flex-wrap:wrap}\n#ipapp .strip a{color:var(--navy);font-weight:800}\n#ipapp footer{font-size:12px;color:var(--muted);text-align:center;padding:10px 20px 30px}\n#ipapp .test-cta{display:flex;align-items:center;justify-content:space-between;gap:20px;flex-wrap:wrap;background:var(--blue);color:#fff;border:0}\n#ipapp .test-cta h3{margin:0;font-size:20px}\n#ipapp .test-cta p{margin:4px 0 0;color:#DCE6FF}\n#ipapp .test-cta .btn{background:#fff;border-color:#fff;color:var(--navy)}\n#ipapp .test{margin-top:14px}\n#ipapp .test .head{display:flex;justify-content:space-between;align-items:center;gap:16px;flex-wrap:wrap;margin-bottom:12px}\n#ipapp .prog{height:8px;border-radius:99px;background:#EEF2F7;overflow:hidden;flex:1;min-width:200px}\n#ipapp .prog i{display:block;height:100%;background:var(--blue);width:0;transition:width .2s}\n#ipapp .qgrid{display:grid;grid-template-columns:1fr 1fr;gap:12px}\n@media(max-width:900px){#ipapp .qgrid{grid-template-columns:1fr}\n}\n#ipapp .q{border:1px solid var(--border);border-radius:14px;padding:14px}\n#ipapp .q.miss{border-color:#FCA5A5;background:#FFFBFB}\n#ipapp .q h4{margin:0 0 2px;font-size:15px}\n#ipapp .q .meta{font-size:12px;color:var(--muted);margin-bottom:10px}\n#ipapp .opt{display:flex;gap:10px;align-items:flex-start;border:1px solid var(--border);border-radius:10px;padding:9px 11px;margin-top:7px;cursor:pointer;font-size:14px}\n#ipapp .opt:hover{border-color:var(--blue)}\n#ipapp .opt input{margin-top:3px;accent-color:var(--blue)}\n#ipapp .opt.sel{border-color:var(--blue);background:var(--soft)}\n#ipapp .opt b{color:var(--blue)}\n#ipapp .res{margin-top:16px;display:grid;grid-template-columns:300px 1fr;gap:20px;align-items:start}\n@media(max-width:900px){#ipapp .res{grid-template-columns:1fr}\n}\n#ipapp .recs{display:grid;grid-template-columns:1fr 1fr;gap:12px}\n@media(max-width:700px){#ipapp .recs{grid-template-columns:1fr}\n}\n#ipapp .recs .card{padding:14px 16px}\n#ipapp .recs h4{margin:0 0 6px;font-size:14px}\n#ipapp .recs ul{margin:0;padding-left:18px;font-size:14px}\n#ipapp .recs li{margin:4px 0}\n#ipapp .clockgrid{display:grid;grid-template-columns:minmax(0,1.35fr) minmax(340px,1fr);gap:20px;margin-top:20px;align-items:start}\n@media(max-width:860px){#ipapp .clockgrid{grid-template-columns:1fr}\n}\n#ipapp .clockcard{position:relative;display:flex;flex-direction:column;align-items:center;justify-content:center;padding:44px 14px 40px}\n#ipapp .clockcard svg{display:block !important;width:100% !important;max-width:660px;height:auto !important;aspect-ratio:1/1;visibility:visible !important;opacity:1 !important;overflow:visible}\n#ipapp .corner{position:absolute;font-size:14px;font-weight:800;color:var(--blue);line-height:1.25}\n#ipapp .tl{top:20px;left:22px}\n#ipapp .tr{top:20px;right:22px;text-align:right}\n#ipapp .bl{bottom:20px;left:22px}\n#ipapp .br{bottom:20px;right:22px;text-align:right}\n#ipapp .legend{display:flex;gap:16px;font-size:13px;color:var(--sec);justify-content:center;margin-bottom:6px}\n#ipapp .dot{width:12px;height:12px;border-radius:4px;display:inline-block;vertical-align:-1px;margin-right:6px}\n#ipapp .col{display:flex;flex-direction:column;gap:12px}\n#ipapp .col .card{padding:16px 18px}\n#ipapp .now{background:var(--navy);color:#fff;border:0}\n#ipapp .now .k{font-size:13px;color:#AFC0E4;font-weight:600;display:flex;justify-content:space-between;gap:8px}\n#ipapp .now .t{font-size:34px;font-weight:800;margin:4px 0 0;line-height:1.1}\n#ipapp .now .p{font-size:16px;font-weight:700;color:#C9D7FF;line-height:1.3}\n#ipapp .now .upd{display:inline-block;margin-top:10px;background:#16295A;border-radius:999px;padding:4px 12px;font-size:12px;color:#C9D7FF}\n#ipapp .now ul{margin:12px 0 0;padding:10px 12px 10px 26px;background:#16295A;border-radius:12px;font-size:13.5px;line-height:1.4}\n#ipapp .now li{margin:3px 0}\n#ipapp .ex{background:#FFF7ED;color:#9A3412;border-radius:999px;padding:2px 10px;font-size:12px}\n#ipapp .ph h3{margin:0 0 2px;font-size:16px;display:flex;align-items:center;gap:6px}\n#ipapp .ph p{margin:0 0 10px;color:var(--sec);font-size:13px}\n#ipapp .chips{display:flex;flex-wrap:wrap;gap:8px}\n#ipapp .chip{font-size:13px;font-weight:700;border-radius:9px;padding:6px 10px;white-space:nowrap}\n#ipapp .chip.g{background:var(--upBg);color:var(--up)}\n#ipapp .chip.r{background:var(--downBg);color:var(--downText)}\n#ipapp .chip.b{background:var(--blueBg);color:var(--blue)}\n#ipapp .chip.off{opacity:.65}\n#ipapp details.how{margin-top:4px}\n#ipapp details.how summary{cursor:pointer;font-weight:700;color:var(--blue);font-size:14px}\n#ipapp details.how ol{margin:10px 0 0;padding-left:20px;font-size:14px;color:var(--sec)}\n#ipapp details.how li{margin:5px 0}\n#ipapp details.how li b{color:var(--navy)}\n#ipapp .zoomcard{position:relative}\n#ipapp .goodneg,#ipapp .tbl td.goodneg{color:#15803D !important;font-weight:600}\n#ipapp .tbl td.badneg{color:#B91C1C !important;font-weight:600}\n#ipapp .tbl td.goodneg:not(.lo){background:#F0FDF4}\n#ipapp .notebar{border-left:4px solid var(--blue);background:#F1F5FF;padding:12px 16px;margin:10px 0 14px;font-size:14px;line-height:1.5}\n#ipapp .tbl.canx{cursor:grab}\n#ipapp .tbl.canx.dragging{cursor:grabbing}\n#ipapp .tbl.canx.dragging *{pointer-events:none}\n#ipapp .xbar{position:fixed;left:0;bottom:0;height:16px;overflow-x:auto;overflow-y:hidden;z-index:50;background:rgba(248,250,252,.92);border-top:1px solid var(--border);display:none}\n#ipapp .xbar>div{height:1px}\n#ipapp .xbar::-webkit-scrollbar{height:12px}\n#ipapp .xbar::-webkit-scrollbar-thumb{background:#94A3B8;border-radius:8px;border:3px solid #F8FAFC}\n#ipapp .xbar::-webkit-scrollbar-track{background:transparent}\n#ipapp .xhint{font-size:12px;color:var(--muted);margin:-4px 0 6px}\n#ipapp .navt td:last-child,#ipapp .navt th:last-child{white-space:normal;text-align:left;min-width:200px;max-width:360px}\n#ipapp .navt td:first-child{min-width:180px}\n#ipapp .zoombtn{position:absolute;top:12px;right:12px;z-index:2;display:inline-flex;align-items:center;gap:6px;border:1px solid var(--border);background:var(--surface);color:var(--navy);font:700 13px Manrope,Arial,sans-serif;border-radius:10px;padding:7px 11px;cursor:pointer}\n#ipapp .zoombtn:hover{border-color:var(--blue);color:var(--blue)}\n#ipapp .zoomov{position:fixed;inset:0;z-index:2147483000;background:rgba(15,32,66,.55);display:flex;align-items:center;justify-content:center;padding:12px}\n#ipapp .zoombox{background:#fff;border-radius:16px;width:min(1400px,100%);height:min(900px,100%);display:flex;flex-direction:column;padding:14px 16px 12px;box-shadow:0 20px 60px rgba(15,32,66,.35)}\n#ipapp .zoomhead{display:flex;align-items:center;justify-content:space-between;gap:12px;margin-bottom:8px}\n#ipapp .zoomhead b{font-size:16px;color:var(--navy)}\n#ipapp .zoomx{flex:none;width:40px;height:40px;border-radius:12px;border:1px solid var(--border);background:var(--canvas);color:var(--navy);font:700 22px/1 Arial,sans-serif;cursor:pointer}\n#ipapp .zoomx:hover{background:#FEE2E2;color:#B91C1C;border-color:#FECACA}\n#ipapp .zoombody{position:relative;flex:1;min-height:0}\n#ipapp .nowL{border-left:4px solid var(--blue)}\n#ipapp .nowL .k{font-size:12px;color:var(--muted);font-weight:600;display:flex;justify-content:space-between;gap:8px}\n#ipapp .nowL .ex{background:#FFF7ED;color:#C2410C;border-radius:6px;padding:1px 6px;margin-left:4px}\n#ipapp .nowL .row{display:flex;align-items:baseline;gap:12px;margin:6px 0 0;flex-wrap:wrap}\n#ipapp .nowL .t{font-size:28px;font-weight:700;color:var(--blue);line-height:1}\n#ipapp .nowL .p{font-size:16px;font-weight:700}\n#ipapp .nowL .d{font-size:13px;color:var(--sec);margin-top:3px}\n#ipapp .nowL ul{margin:12px 0 0;padding-left:18px;font-size:14px;line-height:1.45}\n#ipapp .nowL li{margin:3px 0}\n#ipapp .nowL details.how{margin-top:10px}\n#ipapp .nowL details.how summary{font-size:13px;font-weight:600}\n#ipapp .phases{margin-top:12px}\n#ipapp .phases .line{padding:12px 0;border-top:1px solid var(--border)}\n#ipapp .phases .line:first-child{border-top:0;padding-top:2px}\n#ipapp .phases .line:last-child{padding-bottom:2px}\n#ipapp .phases h4{margin:0 0 8px;font-size:14px;font-weight:700;display:flex;gap:8px;align-items:center;flex-wrap:wrap}\n#ipapp .phases h4 span{font-weight:500;color:var(--sec);font-size:13px}\n#ipapp .phases i.sq{width:10px;height:10px;border-radius:3px;display:inline-block}\n#ipapp .clockcard .corner{font-size:12px;font-weight:700}\n#ipapp .tbl{background:var(--surface);border:1px solid var(--border);border-radius:16px;overflow:auto}\n#ipapp table{border-collapse:collapse;width:100%;font-size:13.5px;font-variant-numeric:tabular-nums}\n#ipapp th,#ipapp td{padding:9px 12px;text-align:right;white-space:nowrap;border-bottom:1px solid var(--border)}\n#ipapp th{font-weight:700;color:var(--sec);background:#F8FAFC;position:sticky;top:0}\n#ipapp td:first-child,#ipapp th:first-child{text-align:left;position:sticky;left:0;background:var(--surface);z-index:1}\n#ipapp th:first-child{background:#F8FAFC;z-index:2}\n#ipapp .fin td:first-child{min-width:260px;white-space:normal}\n#ipapp .wrapth th{white-space:normal;vertical-align:bottom;min-width:84px}\n#ipapp tr.grp td{background:var(--soft);font-weight:800;color:var(--navy);text-align:left}\n#ipapp tr.sub td:first-child{color:var(--muted);padding-left:26px}\n#ipapp td.ltm,#ipapp th.ltm{background:#F5F8FF}\n#ipapp td.neg{color:var(--downText)}\n#ipapp td.avg,#ipapp th.avg{background:#FBFCE9}\n#ipapp td.lo{background:#DCFCE7 !important;color:#14532D}\n#ipapp td.hi{background:#FEE2E2 !important;color:#7F1D1D}\n#ipapp td.nm{color:var(--muted)}\n#ipapp tr.off td{color:#94A3B8 !important}\n#ipapp tr.off td:first-child{color:#94A3B8}\n#ipapp tr.link{cursor:pointer}\n#ipapp tr.link:hover td{background:var(--soft)}\n#ipapp tr.total td{font-weight:800;background:#FBFCE9}\n#ipapp .soon{font-size:11px;font-weight:700;color:var(--muted);background:#F1F5F9;border-radius:6px;padding:2px 7px;margin-left:8px}\n#ipapp .go{font-size:11px;font-weight:700;color:var(--blue);background:#EAF0FF;border-radius:6px;padding:2px 7px;margin-left:8px}\n#ipapp .light{display:inline-block;width:11px;height:11px;border-radius:50%;margin-right:6px;vertical-align:-1px}\n#ipapp .l-g{background:#22C55E}\n#ipapp .l-r{background:#EF4444}\n#ipapp .l-y{background:#F59E0B}\n#ipapp .l-s{background:#CBD5E1}\n#ipapp td.c-g{background:#F0FDF4}\n#ipapp td.c-r{background:#FEF2F2}\n#ipapp td.c-y{background:#FFFBEB}\n#ipapp .rcard{margin-top:6px}\n#ipapp .rcard .top{display:flex;align-items:center;gap:12px;flex-wrap:wrap;margin-bottom:12px}\n#ipapp .rcard .top b{font-size:20px}\n#ipapp .rcard .vd{color:var(--sec);font-size:14px;flex-basis:100%}\n#ipapp .mgrid{display:grid;grid-template-columns:repeat(auto-fill,minmax(250px,1fr));gap:10px}\n#ipapp .m{border-radius:12px;padding:12px 14px;border:1px solid var(--border)}\n#ipapp .m span{display:block;font-size:12px;color:var(--muted)}\n#ipapp .m b{font-size:20px;font-weight:800}\n#ipapp .m p{margin:4px 0 0;font-size:13px;color:var(--sec)}\n#ipapp .m.g{background:#F0FDF4;border-color:#BBF7D0}\n#ipapp .m.r{background:#FEF2F2;border-color:#FECACA}\n#ipapp .m.y{background:#FFFBEB;border-color:#FDE68A}\n#ipapp .verdict{white-space:normal;min-width:280px;max-width:420px;text-align:left;color:var(--sec);font-size:13px}\n#ipapp .tiles{display:grid;grid-template-columns:repeat(auto-fill,minmax(170px,1fr));gap:12px;margin-top:16px}\n#ipapp .tile{background:var(--surface);border:1px solid var(--border);border-radius:14px;padding:14px 16px}\n#ipapp .tile span{display:block;font-size:12px;color:var(--muted);margin-bottom:4px}\n#ipapp .tile b{font-size:21px;font-weight:800}\n#ipapp .tile.hl{background:var(--blue);border-color:var(--blue);color:#fff}\n#ipapp .tile.hl span{color:#C9D7FF}\n#ipapp .tile.hl a{display:block;margin-top:10px;padding-top:8px;border-top:1px solid rgba(255,255,255,.25);font-size:13px;font-weight:700;color:#fff}\n#ipapp .bankbtns{display:flex;flex-wrap:wrap;gap:10px}\n#ipapp .bankbtns .btn{padding:11px 18px}\n#ipapp .bankbtns .btn small{font-size:11px;color:var(--muted);font-weight:700}\n#ipapp .sec-head{display:flex;align-items:center;justify-content:space-between;gap:12px;flex-wrap:wrap;margin:34px 0 14px}\n#ipapp .sec-head h2{margin:0}\n#ipapp .charts{display:grid;grid-template-columns:minmax(0,1fr) minmax(0,1fr);gap:16px}\n@media(max-width:900px){#ipapp .charts{grid-template-columns:1fr}\n}\n#ipapp .csel{width:100%;margin-bottom:12px;font-weight:700;padding:10px 14px;border-radius:10px;border:1px solid var(--border);background:var(--soft);color:var(--navy)}\n#ipapp .chart-wrap{position:relative;height:270px}\n#ipapp .fc{display:grid;grid-template-columns:minmax(0,1fr) minmax(0,1fr);gap:16px}\n@media(max-width:900px){#ipapp .fc{grid-template-columns:1fr}\n}\n#ipapp .fc td:first-child{white-space:normal;min-width:0}\n#ipapp .fc th{white-space:normal}\n#ipapp .fc td,#ipapp .fc th{padding:8px 10px}#ipapp .fc.retail27{grid-template-columns:repeat(auto-fit,minmax(min(100%,520px),1fr));gap:12px}#ipapp .retail27 .card{min-width:0;padding:14px}#ipapp .retail27 .hint{display:none}#ipapp .retail27 h3{margin-bottom:10px}#ipapp .retail27 td{padding:6px 8px;line-height:1.25;font-size:13px}#ipapp .retail27 th{padding:7px 8px;line-height:1.25;font-size:13px}#ipapp .fc.retail27 td:first-child{width:44%;min-width:158px;white-space:normal;overflow-wrap:normal}#ipapp .fc.retail27 th:not(:first-child){min-width:90px;white-space:normal}#ipapp .fin.retail27 td:first-child{min-width:150px;width:160px;white-space:normal}\n#ipapp .fc h3{margin:0 0 4px;font-size:16px}\n#ipapp .fc .hint{font-size:12px;color:var(--muted);margin:0 0 12px}\n#ipapp .final{margin-top:16px;display:flex;gap:16px;flex-wrap:wrap}\n#ipapp .final .big{flex:1;min-width:240px;background:var(--navy);color:#fff;border-radius:16px;padding:18px 20px}\n#ipapp .final .big .lbl{font-size:12px;color:#AFC0E4;display:block}\n#ipapp .final .big b{font-size:28px;font-weight:800;margin-right:8px}\n#ipapp .clubbar{margin-top:16px;display:flex;justify-content:space-between;align-items:center;gap:16px;flex-wrap:wrap}\n#ipapp .clubbar .btn{padding:12px 18px}\n#ipapp .legend2{display:flex;gap:16px;font-size:12px;color:var(--sec);margin-top:8px;flex-wrap:wrap}\n#ipapp .legend2 i{display:inline-block;width:12px;height:12px;border-radius:3px;vertical-align:-2px;margin-right:6px}\n#ipapp .compact{width:fit-content;max-width:100%}\n#ipapp .compact table{width:auto}\n#ipapp .compact th,#ipapp .compact td{padding:7px 12px}\n#ipapp .compact td:first-child,#ipapp .compact th:first-child{white-space:normal;width:190px;min-width:150px;max-width:190px}\n#ipapp .cm{white-space:normal;text-align:left;color:var(--muted);font-size:12px;min-width:220px;max-width:360px}\n#ipapp .dv{display:block;font-size:10px;font-weight:800;color:var(--up)}\n#ipapp select.inl{font:inherit;font-weight:700;padding:8px 12px;border-radius:10px;border:1px solid var(--border);background:var(--surface);color:var(--navy)}\n#ipapp .tbl thead th{background:var(--navy) !important;color:#fff !important;border-bottom:0}\n#ipapp .tbl tbody tr:nth-child(even)>td{background:#EEF3FF}\n#ipapp .tbl tbody tr:nth-child(odd)>td{background:#FFFFFF}\n#ipapp .tbl tbody tr.grp>td{background:#DCE6FF !important}\n#ipapp .tbl tbody tr.total>td{background:#FBFCE9 !important}\n#ipapp .tbl tbody tr.link:hover>td{background:#DCE6FF}\n#ipapp .tbl td.gd{background:#DCFCE7 !important;color:#14532D;font-weight:700}\n#ipapp .tbl td.bd{background:#FEE2E2 !important;color:#7F1D1D;font-weight:700}\n#ipapp .tbl td.c-g{background:#DCFCE7 !important}\n#ipapp .tbl td.c-r{background:#FEE2E2 !important}\n#ipapp .tbl td.c-y{background:#FEF3C7 !important}\n#ipapp .tbl td.lo{background:#DCFCE7 !important}\n#ipapp .tbl td.hi{background:#FEE2E2 !important}\n#ipapp .tbl td.avg{background:#F7F9E3 !important}\n#ipapp .rsbu{width:fit-content;max-width:100%}\n#ipapp .rsbu table{width:auto}\n#ipapp .rsbu thead th{white-space:nowrap;line-height:1.25;vertical-align:bottom;padding:8px 7px;font-size:11.5px}\n#ipapp .rsbu thead th:first-child{max-width:none}\n#ipapp .rsbu td{padding:7px 7px}\n#ipapp .rsbu td:first-child{white-space:normal;min-width:88px;max-width:104px;width:104px;line-height:1.25;font-size:12.5px}\n#ipapp .rsbu td:first-child small{display:block;margin-top:1px}\n#ipapp .rsbu .verdict{min-width:180px;max-width:220px;font-size:12px;line-height:1.35}\n@media(min-width:1500px){#ipapp .bar,#ipapp main{max-width:1520px}\n#ipapp{font-size:16px}\n#ipapp .clockgrid{grid-template-columns:minmax(0,1.45fr) minmax(380px,1fr);gap:24px}\n#ipapp .clockcard svg{max-width:780px}\n#ipapp .nowL .t{font-size:32px}\n#ipapp .nowL .p{font-size:17px}\n#ipapp .nowL ul{font-size:15px}\n#ipapp .phases h4{font-size:15px}\n#ipapp .chip{font-size:14px;padding:7px 12px}\n#ipapp h1{font-size:40px}\n#ipapp .sub{font-size:17px}\n#ipapp .col{gap:16px}\n\n}\n@media(min-width:1900px){#ipapp .bar,#ipapp main{max-width:1760px}\n#ipapp .clockcard svg{max-width:880px}\n\n}\n\n\n#ipapp, #ipapp *{-webkit-user-select:none;user-select:none;-webkit-touch-callout:none}\n#ipapp img,#ipapp svg,#ipapp canvas{-webkit-user-drag:none;pointer-events:auto}\n#ipapp select,#ipapp input{-webkit-user-select:auto;user-select:auto}\n@media(max-width:600px){#ipapp .bar{padding:12px 14px;gap:10px}#ipapp nav{width:100%;gap:4px 16px;font-size:14px}#ipapp nav a{padding:8px 0;white-space:nowrap}}@media print{#ipapp{display:none !important}}\n"; head.appendChild(st);
  root.innerHTML="<header><div class=\"bar\">\n  <a class=\"logo\" href=\"#home\"><i>IP</i>Инвест Привет<b>+</b></a>\n  <nav id=\"ipa-nav\"><a href=\"#home\" data-n=\"home\">Инвест-часы</a><a href=\"#sectors\" data-n=\"sectors\">Отрасли</a><a href=\"#macro\" data-n=\"macro\">Макроэкономика</a><a href=\"#dividends\" data-n=\"dividends\">Дивиденды</a></nav>\n  <div class=\"status\" id=\"ipa-status\"></div>\n</div></header>\n<main id=\"ipa-app\"></main>\n<footer>Данные: Google-таблицы Инвест Привет+ и Банк России (РСБУ). Не является индивидуальной инвестиционной рекомендацией.</footer>";
  // на всю ширину экрана, даже если площадка (GetCourse) ставит блок в узкую колонку.
  // Отключить: <div id="ipapp" data-full="0"></div>
  function fit(){
    if(root.getAttribute("data-full")==="0") return;
    var vw=document.documentElement.clientWidth;
    root.style.width="auto"; root.style.maxWidth="none";
    var left=root.getBoundingClientRect().left;          // левый край колонки площадки — не трогаем (там может быть меню)
    var w=Math.max(root.parentNode.clientWidth||0, vw-left-16);
    root.style.width=w+"px";
  }
  fit(); window.addEventListener("resize",fit); setTimeout(fit,500); setTimeout(fit,2000);
  // защита от копирования и сохранения (сдерживающая: скриншот и инструменты разработчика не блокируются)
  ["contextmenu","copy","cut","dragstart","selectstart"].forEach(function(ev){
    root.addEventListener(ev,function(e){ var t=e.target; if(t&&(t.tagName==="SELECT"||t.tagName==="INPUT")) return; e.preventDefault(); });
  });
  document.addEventListener("keydown",function(e){
    var k=(e.key||"").toLowerCase(), mod=e.ctrlKey||e.metaKey;
    if(mod&&(k==="s"||k==="p"||k==="u"||(k==="c"&&root.contains(document.activeElement)))){ e.preventDefault(); }
  },true);
  function start(){

(function(){

/* ================= НАСТРОЙКИ ================= */
const DATA_URL = "https://raw.githubusercontent.com/erikjane/ip-banks/main/docs/data/";                       // где лежат JSON (GitHub Pages)
const COURSE_URL = "https://investprivet.online/oa";
const CLUB_URL = "";                            // ссылка на клуб (пока пусто)
// Кнопки банков (порядок — как во вкладке «риск»). sheet — лист в таблице «Банковский сектор», rsbu — имя в РСБУ.
const BANKS = [
  {short:"Сбер",       sheet:"Сбербанк",             id:"sber",  ticker:"SBER",  rsbu:"Сбербанк",            review:""},
  {short:"Т-Технологии", name:"Т-Технологии", sheet:"Т-Банк",               id:"tbank", ticker:"T",     rsbu:"Т-Банк",              review:""},
  {short:"Дом рф",     sheet:"Дом РФ",               id:"domrf", ticker:"DOMRF", rsbu:"Банк ДОМ.РФ",         review:""},
  {short:"Совкомбанк", sheet:"Совкомбанк",           id:"svcb",  ticker:"SVCB",  rsbu:"Совкомбанк",          review:""},
  {short:"МТС банк",   sheet:"МТС Банк",             id:"mbnk",  ticker:"MBNK",  rsbu:"МТС-Банк",            review:""},
  {short:"БСП",        sheet:"Банк Санкт-Петербург", id:"bspb",  ticker:"BSPB",  rsbu:"Банк Санкт-Петербург",review:""},
  {divForecast:true, short:"ВТБ",        sheet:"ВТБ",                  id:"vtb",   ticker:"VTBR",  rsbu:"ВТБ",                 review:""}
];
const EXCLUDE_FROM_AVG = ["МКБ"];
// Небанковские отрасли: какие листы — какие компании (ticker для подписи, review — ссылка на разбор в клубе)
const SECTORS = {
  construction:{name:"Застройщики", companies:[
    {id:"etln",short:"Эталон",sheet:"Эталон",ticker:"ETLN",compactLabels:true},
    {id:"smlt",short:"Самолёт",sheet:"Самолет",ticker:"SMLT",compactLabels:true},
    {id:"apri",short:"АПРИ",sheet:"Апри",ticker:"APRI",compactLabels:true},
    {id:"glrx",short:"Глоракс",sheet:"Глоракс",ticker:"GLRX",compactLabels:true},
    {id:"pikk",short:"ПИК",sheet:"Пик",ticker:"PIKK",compactLabels:true},
    {id:"lsrg",short:"ЛСР",sheet:"ЛСР",ticker:"LSRG",compactLabels:true}]},
  power:{name:"Электрогенерация", companies:[
    {id:"irao",short:"Интер РАО",sheet:"Интер РАО",ticker:"IRAO",compactLabels:true},
    {id:"upro",short:"Юнипро",sheet:"Юнипро",ticker:"UPRO",compactLabels:true},
    {id:"hydr",short:"Русгидро",sheet:"Русгидро",ticker:"HYDR",compactLabels:true},
    {id:"enpg",short:"ЭН+",sheet:"ЭН+",ticker:"ENPG",compactLabels:true},
    {id:"elfv",short:"ЭЛ5энерго",sheet:"ЭЛ5энерго",ticker:"ELFV",compactLabels:true}]},
  grids:{name:"Электросети", companies:[
    {id:"fees",short:"ФСК Россети",sheet:"ФСК Россети",ticker:"FEES",compactLabels:true},
    {id:"lsngp",short:"Ленэнерго-п",sheet:"Ленэнерго",ticker:"LSNGP",compactLabels:true},
    {id:"mrkc",short:"Россети Центр",sheet:"Россети Центр",ticker:"MRKC",compactLabels:true},
    {id:"mrkp",short:"Россети ЦиП",sheet:"Россети ЦиП",ticker:"MRKP",compactLabels:true},
    {id:"msrs",short:"Россети МР",sheet:"Россети МР",ticker:"MSRS",compactLabels:true},
    {id:"mrku",short:"Россети Урал",sheet:"Россети Урал",ticker:"MRKU",compactLabels:true},
    {id:"mrkv",short:"Россети Волга",sheet:"Россети Волга",ticker:"MRKV",compactLabels:true}]},
  nonferrous:{name:"Цветные металлы", companies:[
    {id:"gmkn",short:"Норникель",sheet:"Норникель",ticker:"GMKN",compactLabels:true},
    {id:"alrs",short:"Алроса",sheet:"Алроса",ticker:"ALRS",compactLabels:true},
    {id:"rual",short:"Русал",sheet:"Русал в долларах",ticker:"RUAL",unit:"млн $",compactLabels:true},
    {id:"vsmo",short:"Ависма",sheet:"Ависма",ticker:"VSMO",compactLabels:true,noAvg:true}]},
  oilgas:{name:"Нефтегаз", companies:[
    {id:"lkoh",short:"Лукойл",sheet:"Лукойл",ticker:"LKOH",compactLabels:true},
    {id:"rosn",short:"Роснефть",sheet:"Роснефть",ticker:"ROSN",compactLabels:true},
    {id:"tatn",short:"Татнефть",sheet:"Татнефть",ticker:"TATN",compactLabels:true},
    {id:"sibn",short:"Газпром нефть",sheet:"Газпромнефть",ticker:"SIBN",compactLabels:true},
    {id:"bane",short:"Башнефть",sheet:"Башнефть",ticker:"BANE",compactLabels:true},
    {id:"nvtk",short:"Новатэк",sheet:"Новатэк",ticker:"NVTK",compactLabels:true},
    {id:"gazp",short:"Газпром",sheet:"Газпром",ticker:"GAZP",compactLabels:true}]},
  retail:{name:"Ретейл", companies:[
    {id:"x5",short:"X5",sheet:"х5",ticker:"X5"},
    {id:"mgnt",short:"Магнит",sheet:"магнит",ticker:"MGNT"},
    {id:"lent",short:"Лента",sheet:"лента",ticker:"LENT"},
    {id:"belu",short:"Новабев",sheet:"Новабев",ticker:"BELU"},
    {id:"hnfg",short:"Henderson",sheet:"хэндерсон",ticker:"HNFG"},
    {id:"vseh",short:"ВсеИнструменты.ру",sheet:"ВИ",ticker:"VSEH"}
  ].map(c=>({...c,compactLabels:true,divForecast:true}))},
  consumer:{name:"Потребительский сектор", companies:[
    {id:"gche",short:"Черкизово",sheet:"Черкизово",ticker:"GCHE",compactLabels:true},
    {id:"ragr",short:"Русагро",sheet:"Русагро",ticker:"RAGR"},
    {id:"aqua",short:"Инарктика",sheet:"Инарктика",ticker:"AQUA"},
    {id:"abrd",short:"Абрау Дюрсо",sheet:"Абрау Дюрсо",ticker:"ABRD"}]},
  metals:{name:"Металлурги", companies:[
    {id:"chmf", short:"Северсталь", sheet:"Северсталь", ticker:"CHMF"},
    {id:"nlmk", short:"НЛМК", sheet:"НЛМК", ticker:"NLMK"},
    {id:"magn", short:"ММК", sheet:"ММК", ticker:"MAGN"},
    {id:"mtlr", short:"Мечел", sheet:"Мечел", ticker:"MTLR", preferred:true, noAvg:true},
    {id:"rasp", short:"Распадская", sheet:"Распадская", ticker:"RASP", noAvg:true}]},
  industry:{name:"Промышленность", companies:[
    {id:"trmk", short:"ТМК", sheet:"ТМК", ticker:"TRMK"},
    {id:"svav", short:"Соллерс", sheet:"Соллерс", ticker:"SVAV", targetNote:"Значительный разброс целевых цен обусловлен высокой базой 2п2025 года и ожидаемым снижением финансовых результатов во 2п2026 года. Компания отчитывается по МСФО раз в полгода, поэтому при расчёте по LTM в оценку попадают высокие показатели, тогда как прогноз на 2026 год учитывает ухудшение финансовых результатов."},
    {id:"sgzh", short:"Сегежа", sheet:"Сегежа", ticker:"SGZH", oibda:true, noAvg:true}]},
  pharma:{name:"Фарма", companies:[
    {id:"ozph", short:"Озон Фармацевтика", sheet:"Озон Фармацевтика", ticker:"OZPH"},
    {id:"prmd", short:"Промомед", sheet:"Промомед", ticker:"PRMD"},
    {id:"binnopharm", short:"Биннофарм", sheet:"Биннофарм", ticker:"Непубличная компания", unlisted:true}]},
  fertilizers:{name:"Удобрения", companies:[
    {id:"phor", short:"ФосАгро", sheet:"Фосагро", ticker:"PHOR"},
    {id:"akrn", short:"Акрон", sheet:"Акрон", ticker:"AKRN"},
    {id:"kazt", short:"КуйбышевАзот", sheet:"Куйбышевазот", ticker:"KAZT", preferred:true}]},
  medicine:{name:"Медицина", companies:[
    {id:"mdmg", short:"Мать и дитя", sheet:"Мать и дитя", ticker:"MDMG", extraCharts:[
      {id:"mdmgVisits", t:"Посещения и средний чек · амбулатория"},
      {id:"mdmgBirths", t:"Количество и средний чек · роды"},
      {id:"mdmgIvf", t:"Количество и средний чек · ЭКО"},
      {id:"mdmgBeds", t:"Количество и средний чек · койко-дни"}
    ], defaultCharts:["fin","mdmgVisits"]},
    {id:"gemc", short:"ЕМС", sheet:"ЕМС в евро", ticker:"GEMC", unit:"млн €"}]},
  telecom:{name:"Телекомы", companies:[
    {id:"rtkm", short:"Ростелеком", sheet:"Ростелеком", ticker:"RTKM", review:""},
    {id:"mtss", short:"МТС",        sheet:"МТС",        ticker:"MTSS", review:"", divForecast:true}]},
  // Финансы: итог берём из таблицы по-разному (fair.mode): last — последнее число под «ИТОГОВАЯ СС», mean — среднее чисел под ним,
  // nav — оценка по стоимости активов (строка «…по стоимости активов…»). noAvg — не участвует в средних по отрасли.
  finance:{name:"Финансы", kind:"fin", companies:[
    {id:"moex", short:"Мосбиржа",  sheet:"Мосбиржа",  ticker:"MOEX", review:"", fair:{mode:"mean"}},
    {id:"leas", short:"Европлан",  sheet:"Европлан",  ticker:"LEAS", review:"",
     extraCharts:[{id:"lpY",t:"Лизинговый портфель и новый бизнес по годам, млрд ₽"},{id:"lpQ",t:"Лизинговый портфель и новый бизнес по кварталам, млрд ₽"}], defaultCharts:["lpY","lpQ"], fair:{mode:"last", labels:["LTM","П2026 (ROE 17%)","П2026 (ROE 30%)","Среднее сценариев 2026"]}},
    {id:"reni", short:"Ренессанс", sheet:"Ренессанс", ticker:"RENI", review:"", fair:{mode:"mean", labels:["LTM","П2026","П2026 с учётом гашения 10% акций"]}},
    {id:"sfin", short:"ЭсЭфАй",    sheet:"Эсэфай",    ticker:"SFIN", review:"", fair:{mode:"nav"}},
    {id:"afks", short:"АФК Система", sheet:"Система", ticker:"AFKS", review:"", fair:{mode:"nav"}, noAvg:true}]},
  services:{name:"ВУШ, Циан, Делимобиль", companies:[
    {id:"cnru", short:"Циан", sheet:"Циан", ticker:"CNRU", review:"", divLast4q:true,
     banner:"Сейчас Т-Технологии и Альфа-Банк хотят выкупить Циан по 993 ₽ за акцию. Ясности по выкупу пока нет: условия и сроки не определены."},
    {id:"wush", short:"ВУШ", sheet:"ВУШ", ticker:"WUSH", review:"", fcOnly:["ev/ebitda"],
     fcNote:"Оценка по P/E для ВУШ не имеет смысла: компания сейчас убыточна (чистая прибыль LTM отрицательная, во многом из‑за высоких процентов по долгу). Поэтому справедливая стоимость считается только по EV/EBITDA — он учитывает и долг, и операционную прибыль до процентов."},
    {id:"deli", short:"Делимобиль", sheet:"Делимобиль", ticker:"DELI", review:"", fcOnly:["ev/ebitda"],
     fcNote:"Оценка по P/E для Делимобиля не имеет смысла: компания убыточна, а прибыль съедают проценты по большому долгу. Поэтому справедливая стоимость считается только по EV/EBITDA. Обратите внимание: по среднеотраслевому мультипликатору долг больше стоимости бизнеса, и целевая цена получается отрицательной — итог это учитывает."}]}
};
// Фазы на часах: с какого по какой час, отрасли (id из каталога) — согласовать
const PHASES = [
  {id:"peak",     name:"Бум / Пик",      from:9,  to:12, sectors:["metals","oilgas","fertilizers","industry","transport"]},
  {id:"slowdown", name:"Замедление",     from:12, to:15, sectors:["gold","consumer","power","telecom"]},
  {id:"recession",name:"Рецессия",       from:15, to:18, sectors:["pharma","medicine","grids"]},
  {id:"recovery", name:"Восстановление", from:18, to:21, sectors:["banks","finance","construction","it","retail"]}
];
const ANSWER_HOUR = {A:7.5, B:10.5, C:1.5, D:4.5};   // ответ теста → середина фазы на циферблате
/* ============================================ */

const EMBED = /*EMBED*/null;
let D = {catalog:null, sectors:{}, rsbu:null, clock:null, test:null};
const charts=[];

/* ---------- утилиты ---------- */
const nf=d=>new Intl.NumberFormat("ru-RU",{minimumFractionDigits:d,maximumFractionDigits:d});
const isNum=v=>typeof v==="number"&&isFinite(v);
const esc=s=>String(s??"").replace(/[&<>"]/g,c=>({"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;"}[c]));
function fmt(v,kind){
  if(!isNum(v)) return (v===""||v==null||/^#(VALUE|DIV|N\/A|REF|NAME|NUM|NULL|ERROR)/i.test(String(v)))?"—":esc(v);
  if(kind==="pct") return nf(1).format(v*100)+"%";
  if(kind==="pp") return nf(1).format(v)+"%";
  const a=Math.abs(v); return nf(a>=1000?0:a>=100?1:2).format(v);
}
const rub=(v,precise=false)=>isNum(v)?(precise&&Math.abs(v)<2?nf(4).format(v):fmt(v))+" ₽":"—";
const pctBadge=v=>!isNum(v)||(v<=-0.999&&v>=-1.0001)?`<span class="badge na">н/д</span>`:`<span class="badge ${v>=0?"up":"down"}">${v>=0?"+":""}${nf(1).format(v*100)}%</span>`;
const norm=s=>String(s??"").trim().toLowerCase().replace(/р/g,"p").replace(/е/g,"e").replace(/в/g,"b").replace(/\s+/g," ");
const isPctLabel=l=>/темп|рентаб|\/ ?прибыль|\/ ?fcf|%|апсайд|^roe|^roa|cost of risk|маржа|npl|ratio|норматив|доля|доходность|cir|покрытие/i.test(l);
function hourLabel(h){ h=((h%12)+12)%12; let H=Math.floor(h), M=Math.round((h-H)*60/15)*15; if(M===60){H+=1;M=0;} if(H===0)H=12; return H+":"+String(M).padStart(2,"0"); }

/* ---------- инвест-часы ---------- */
function phaseOf(h){ const x=((h%12)+12)%12; const hh=x<9? x+12 : x; return PHASES.find(p=>hh>=p.from&&hh<p.to)||PHASES[0]; }
function phaseIdx(p){ return PHASES.indexOf(p); }
function clockFromAnswers(ans){
  let x=0,y=0,n=0;
  ans.forEach(a=>{ if(!ANSWER_HOUR[a]) return; const t=(ANSWER_HOUR[a]/12)*2*Math.PI; x+=Math.sin(t); y+=Math.cos(t); n++; });
  if(!n) return null;
  let t=Math.atan2(x,y); if(t<0) t+=2*Math.PI;
  const hour=t/(2*Math.PI)*12, strength=Math.sqrt(x*x+y*y)/n;
  const score=ans.reduce((s,a)=>s+(D.test.SCORE[a]??0),0);
  const band=score>=23?"recovery":score>=16?"peak":score>=8?"slowdown":"recession";
  return {hour, strength, score, band, phase:phaseOf(hour)};
}
// общие часы: время из теста, либо выставленное вручную в таблице (поле «Время вручную»)
function sharedClock(){
  const ck=D.clock; if(!ck) return null;
  const r=clockFromAnswers(ck.answers||[]);
  if(isNum(ck.hour)){ const p=phaseOf(ck.hour); return Object.assign(r||{}, {hour:ck.hour, phase:p}); }
  return r;
}
// переносим fill/stroke в style — так чужие стили сайта (например, GetCourse) не перекрасят картинку
function inlinePaint(svg){
  return svg.replace(/<(path|line|circle|rect|text)\b([^>]*?)(\/?)>/g,(m,tag,attrs,self)=>{
    const st=[]; attrs=attrs.replace(/\s(fill|stroke|stroke-width|stroke-linecap|stroke-dasharray|font-size|font-weight|paint-order|letter-spacing)="([^"]*)"/g,(x,k,v)=>{st.push(k+":"+v+(/^(stroke-width|font-size|letter-spacing)$/.test(k)&&/^[\d.]+$/.test(v)?"px":"")); return x;});
    if(!/fill:/.test(st.join(";"))&&tag!=="line") st.push("fill:none");
    return `<${tag}${attrs} style="${st.join(";")}"${self}>`;
  });
}
function clockSVG(hour, size, opts={}){
  const S=size, cx=S/2, cy=S/2, R=S*0.36;
  const pt=(h,r)=>{const a=(h*30-90)*Math.PI/180; return [cx+r*Math.cos(a), cy+r*Math.sin(a)]};
  const cur=phaseOf(hour), ci=phaseIdx(cur), next=PHASES[(ci+1)%4], prev=PHASES[(ci+3)%4];
  const st=p=>p===cur?"now":p===next?"next":p===prev?"prev":"far";
  const fill={now:"#E3EBFF",next:"#E3F9EA",prev:"#FDE8E8",far:"#F1F5F9"};
  const tagD={now:["сейчас","#1F5CFF","#FFFFFF"],next:["следующая","#BBF7D0","#15803D"],prev:["прошлая","#FECACA","#B91C1C"]};
  const sector=(h1,h2,r)=>{const [x1,y1]=pt(h1,r),[x2,y2]=pt(h2,r); return `M${cx},${cy} L${x1},${y1} A${r},${r} 0 0 1 ${x2},${y2} Z`};
  let s=`<svg viewBox="0 0 ${S} ${S}" width="${opts.w||S}" xmlns="http://www.w3.org/2000/svg" font-family="Manrope, Arial, sans-serif">`;
  s+=`<circle cx="${cx}" cy="${cy}" r="${R+S*0.045}" fill="#FFFFFF" stroke="#E2E8F0" stroke-width="1.5"/>`;
  PHASES.forEach(p=>{ s+=`<path d="${sector(p.from,p.to,R)}" fill="${fill[st(p)]}" stroke="#FFFFFF" stroke-width="${Math.max(2,S/170)}"/>`; });
  s+=`<path d="${sector(cur.from,cur.to,R)}" fill="none" stroke="#1F5CFF" stroke-width="2.5" stroke-linejoin="round"/>`;
  for(let m=0;m<60;m++){ const h=m/5, big=m%5===0; const [x1,y1]=pt(h,R+S*(big?0.012:0.022)),[x2,y2]=pt(h,R+S*0.034);
    s+=`<line x1="${x1}" y1="${y1}" x2="${x2}" y2="${y2}" stroke="${big?"#0F2042":"#CBD5E1"}" stroke-width="${big?2:1}" stroke-linecap="round"/>`; }
  for(let h=1;h<=12;h++){ const [x,y]=pt(h,R+S*0.075);
    s+=`<text x="${x}" y="${y+S*0.011}" text-anchor="middle" font-size="${S*0.031}" font-weight="${h%3?500:700}" fill="${h%3?"#475569":"#0F2042"}">${h}</text>`; }
  const hand=(hr,len,col,w,dash)=>{const [hx,hy]=pt(hr,len),[bx,by]=pt(hr+6,R*0.08); return `<line x1="${bx}" y1="${by}" x2="${hx}" y2="${hy}" stroke="${col}" stroke-width="${w}" stroke-linecap="round"${dash?` stroke-dasharray="${dash}"`:""}/>`;};
  if(opts.second!=null) s+=hand(opts.second,R*0.62,"#1F5CFF",S*0.009,`${S*0.02} ${S*0.012}`);
  s+=hand(hour,opts.labels===false?R*0.7:R*0.4,"#0F2042",S*0.012);
  if(opts.labels!==false){
    PHASES.forEach(p=>{
      const k=st(p), list=p.sectors.map(id=>secName(id)), [x,y]=pt((p.from+p.to)/2,R*0.6), lh=S*0.033, y0=y-(list.length*lh+S*0.04)/2+S*0.01;
      if(tagD[k]){ const [t,bg,fg]=tagD[k], tw=t.length*S*0.0115+S*0.03;
        s+=`<rect x="${x-tw/2}" y="${y0-S*0.058}" width="${tw}" height="${S*0.03}" rx="${S*0.015}" fill="${bg}"/><text x="${x}" y="${y0-S*0.0375}" text-anchor="middle" font-size="${S*0.0175}" font-weight="700" fill="${fg}">${t}</text>`; }
      s+=`<text x="${x}" y="${y0}" text-anchor="middle" font-size="${S*0.022}" font-weight="700" letter-spacing="0.6" fill="#0F2042" stroke="${fill[k]}" stroke-width="5" paint-order="stroke">${p.name.toUpperCase()}</text>`;
      list.forEach((t,i)=>{ s+=`<text x="${x}" y="${y0+S*0.04+i*lh}" text-anchor="middle" font-size="${S*0.0205}" font-weight="500" fill="#475569" stroke="${fill[k]}" stroke-width="4" paint-order="stroke">${esc(t)}</text>`; });
    });
  }
  s+=`<circle cx="${cx}" cy="${cy}" r="${S*0.02}" fill="#0F2042"/><circle cx="${cx}" cy="${cy}" r="${S*0.008}" fill="#B6F03A"/></svg>`;
  return inlinePaint(s);
}
function secName(id){ const s=(D.catalog?.sectors||[]).find(x=>x.id===id); return s?s.name.replace("Банковский сектор","Банки").replace("Потребительский сектор","Потреб сектор").replace("Сетевые компании","Сетевые"):id; }
function secChip(id,cls){ const s=(D.catalog?.sectors||[]).find(x=>x.id===id); const nm=secName(id);
  return s&&s.active? `<a class="chip ${cls}" href="#${id}">${esc(nm)} →</a>` : `<span class="chip ${cls} off">${esc(nm)}</span>`; }

function renderHome(){
  const T=D.test, ck=D.clock, res=sharedClock();
  const app=document.getElementById("ipa-app");
  let right="";
  if(res){
    const cur=res.phase, ci=phaseIdx(cur), next=PHASES[(ci+1)%4], prev=PHASES[(ci+3)%4], R=T.RECS[cur.id];
    const band=String(R.band||""), m=band.match(/^(.*?)\s*\((.*)\)\s*$/), bandName=m?m[1]:cur.name, bandNote=m?m[2]:"";
    const line=(p,dot,cls,lbl,note)=>`<div class="line"><h4><i class="sq" style="background:${dot}"></i>${lbl}: ${p.name} <span>— ${note}</span></h4><div class="chips">${p.sectors.map(id=>secChip(id,cls)).join("")}</div></div>`;
    right=`<div class="card nowL">
        <div class="k"><span>Сейчас на часах Инвест Привет+${ck.example?' <span class="ex">пример</span>':""}</span><span>обновлено ${esc(ck.date)}</span></div>
        <div class="row"><span class="t">${hourLabel(res.hour)}</span><span class="p">${esc(bandName)}</span></div>
        ${bandNote?`<div class="d">${esc(bandNote.charAt(0).toUpperCase()+bandNote.slice(1))}</div>`:""}
        <ul>${R.stocks.slice(0,2).map(x=>`<li>${esc(x)}</li>`).join("")}${R.bonds.slice(0,1).map(x=>`<li>${esc(x)}</li>`).join("")}</ul>
        <details class="how"><summary>Как определили — 10 сигналов</summary>
          <ol>${T.QUESTIONS.map((q,i)=>{const o=q.options.find(o=>o.key===ck.answers[i]); return `<li><b>${esc(q.title)}:</b> ${o?esc(o.text):"—"}</li>`}).join("")}</ol></details>
      </div>
      <div class="card phases">
        ${line(next,"#86EFAC","g","Следующая","присматриваемся заранее")}
        ${line(cur,"#1F5CFF","b","Текущая","обычно сильнее рынка")}
        ${line(prev,"#FCA5A5","r","Прошлая","фиксируем и перекладываемся")}
      </div>`;
  }
  app.innerHTML=`
    <div class="card test-cta"><div><h3>Определите фазу цикла сами</h3><p>10 вопросов о рынке и экономике — 3 минуты. Увидите своё время на часах и что делать с портфелем.</p></div>
      <button class="btn" id="ipa-openTest">Пройти тест →</button></div>
    <div id="ipa-testBox" class="card test" hidden></div>
    <h1 style="margin-top:30px">Инвестиционные часы</h1>
    <p class="sub">Где сейчас российская экономика в цикле и какие отрасли интересны на следующем шаге</p>
    <div class="clockgrid">
      <div class="card clockcard">
        <div class="corner tl">Портфель<br>в акциях</div><div class="corner tr">Продажа<br>акций</div>
        <div class="corner bl">Покупка<br>акций</div><div class="corner br">Держаться<br>подальше от акций</div>
        ${res?clockSVG(res.hour,640,{w:"100%"}):"<p>Часы ещё не выставлены</p>"}
      </div>
      <div class="col">${right}</div>
    </div>
    <div class="strip"><span>Как определять фазу цикла и выбирать отрасли — подробнее на курсе «Оценка акций»</span><a href="${COURSE_URL}" target="_blank" rel="noopener">investprivet.online/oa →</a></div>`;
  document.getElementById("ipa-openTest").onclick=()=>{const b=document.getElementById("ipa-testBox"); b.hidden=!b.hidden; if(!b.hidden&&!b.dataset.ready) renderTest(b); b.scrollIntoView({behavior:"smooth",block:"start"});};
}

function renderTest(box){
  const T=D.test, ans=Array(T.QUESTIONS.length).fill(null); box.dataset.ready=1;
  box.innerHTML=`<div class="head"><b>Тест: определите фазу экономики (акции и облигации РФ, горизонт 3–6 месяцев)</b>
      <div class="prog"><i id="ipa-pg"></i></div><span id="ipa-cnt" class="note" style="margin:0">0/10</span></div>
    <div class="qgrid">${T.QUESTIONS.map((q,i)=>`<div class="q" id="ipa-q${i}"><h4>${i+1}. ${esc(q.title)}</h4><div class="meta">${esc(q.meta)}</div>
      ${q.options.map(o=>`<label class="opt"><input type="radio" name="q${i}" value="${o.key}"><span><b>${o.key}</b> — ${esc(o.text)}</span></label>`).join("")}</div>`).join("")}</div>
    <div style="display:flex;gap:10px;margin-top:14px;flex-wrap:wrap"><button class="btn primary" id="ipa-calc">Определить фазу цикла</button><button class="btn" id="ipa-rst">Сбросить</button></div>
    <div id="ipa-out"></div>`;
  box.onchange=e=>{const m=e.target.name&&e.target.name.match(/^q(\d+)$/); if(!m) return; ans[+m[1]]=e.target.value;
    box.querySelectorAll(`#ipa-q${m[1]} .opt`).forEach(l=>l.classList.toggle("sel",l.querySelector("input").checked));
    document.getElementById(`q${m[1]}`).classList.remove("miss");
    const n=ans.filter(Boolean).length; document.getElementById("ipa-pg").style.width=(n*10)+"%"; document.getElementById("ipa-cnt").textContent=n+"/10";};
  box.querySelector("#ipa-rst").onclick=()=>{box.dataset.ready="";renderTest(box)};
  box.querySelector("#ipa-calc").onclick=()=>{
    const miss=ans.map((a,i)=>a?null:i).filter(x=>x!==null);
    if(miss.length){ miss.forEach(i=>document.getElementById("ipa-q"+i).classList.add("miss")); document.getElementById("ipa-q"+miss[0]).scrollIntoView({behavior:"smooth",block:"center"}); return; }
    const r=clockFromAnswers(ans), R=D.test.RECS[r.phase.id], shared=sharedClock();
    const li=a=>a.map(x=>`<li>${esc(x)}</li>`).join("");
    document.getElementById("ipa-out").innerHTML=`<div class="res">
      <div style="text-align:center">${clockSVG(r.hour,320,{labels:false,w:"100%",second:shared?shared.hour:null})}
        <div class="note" style="margin:0">чёрная стрелка — ваш ответ${shared?", синяя пунктирная — часы Инвест Привет+":""}</div></div>
      <div><div style="font-size:13px;color:var(--muted)">Ваше время на часах</div>
        <div style="font-size:34px;font-weight:800">${hourLabel(r.hour)} · ${esc(R.band)}</div>
        <div class="note" style="margin:2px 0 12px">Баллы по тесту: ${r.score} из 30 · согласованность сигналов: ${r.strength>0.75?"высокая":r.strength>0.45?"средняя":"низкая — сигналы противоречат друг другу"}</div>
        <div class="recs"><div class="card"><h4>Акции (РФ)</h4><ul>${li(R.stocks)}</ul></div><div class="card"><h4>Облигации (РФ)</h4><ul>${li(R.bonds)}</ul></div>
        <div class="card"><h4>Риск-менеджмент (3–6 месяцев)</h4><ul>${li(R.risk)}</ul></div><div class="card"><h4>Что мониторить</h4><ul>${li(R.indicators)}</ul></div></div>
        <p class="note">Учебный тест на основе книги Г. Маркса и циклических индикаторов. Не является индивидуальной инвестиционной рекомендацией.</p></div></div>`;
    document.getElementById("ipa-out").scrollIntoView({behavior:"smooth",block:"start"});
  };
}

/* ---------- разбор листа компании / банка (по подписям строк) ---------- */
function parseCompany(grid, financeId, pharma=false, isMedicine=false, oilgas=false){
  const head=grid[0]||[], cols=[];
  for(let c=2;c<head.length;c++){
    const h=head[c]; if(h===""||h==null){ if((head[0]==="MDMG"||head[0]==="GCHE") && head.slice(c+1).some(v=>/^LTM$/i.test(String(v).trim()))) continue; if(cols.length) break; else continue; }
    if(/коммент/i.test(String(h))) break;
    const label=isNum(h)?String(Math.round(h)):String(h).trim();
    const kind=/^\d{4}$/.test(label)?"year":/^ltm$/i.test(label)?"ltm":(/прогноз|п$|^п\d{4}/i.test(label))?"fc":"q";
    cols.push({c,label,kind});
  }
  if((financeId||pharma) && /^CAGR$/i.test(String(head[1]).trim())) cols.unshift({c:1,label:"CAGR",kind:"cagr"});
  const L=r=>String((grid[r]||[])[0]??"").trim();
  let multRow=grid.findIndex(r=>norm(r[0])===norm("мультипликаторы")), fcRow=grid.findIndex(r=>norm(r[0])===norm("мультипликаторный прогноз"));
  if(multRow<0) multRow=grid.length;
  if(fcRow<0){ // нет строки «Мультипликаторный прогноз»: блок прогноза начинается с первого заголовка P/E, P/B, EV/EBITDA
    fcRow=grid.length; for(let r=multRow+1;r<grid.length;r++){ const row=grid[r]||[]; if(["p/e","ev/ebitda","p/b"].includes(norm(row[0]))&&((typeof row[1]==="string"&&row[1].trim())||(typeof row[2]==="string"&&row[2].trim()))){fcRow=r-1;break;} } }
  const blocks=[]; let cur=null;
  for(let r=1;r<multRow;r++){ const l=L(r); if(!l||isNum(grid[r][0])){cur=null;continue}
    if(!cur){cur={rows:[]};blocks.push(cur)}
    cur.rows.push({label:l,pct:isPctLabel(l)||((isMedicine||pharma)&&/^инфляция$/i.test(l))||(((financeId||isMedicine)&&/^(free\s*float|e\/p)$/i.test(norm(l)))||(pharma&&/^free\s*float$/i.test(norm(l)))),sub:/^темп|^юридическ|^физическ|^в том числе|^доля/i.test(l),vals:cols.map(k=>grid[r][k.c])}); }
  const title=b=>{ const s=b.rows.map(r=>r.label.toLowerCase()).join("|");
    if(/выручка/.test(s)) return "Финансовые результаты";
    if(/процентные доходы/.test(s)) return "Доходы и прибыль";
    if(/дивиденд/.test(s)) return "Дивиденды";
    if(/денежный поток|fcf/.test(s)) return "Денежный поток";
    if(/(^|\|)roe|cost of risk|npl|процентная маржа/.test(s)) return "Эффективность и качество кредитов";
    if(/норматив/.test(s)) return "Достаточность капитала";
    if(/капитализ|цена акции/.test(s)) return "Рынок";
    if(/актив|капитал|долг|кредитный портфель|депозит/.test(s)) return "Баланс";
    return "Операционные показатели"; };
  blocks.forEach(b=>b.title=title(b));
  const mult=[];
  for(let r=multRow+1;r<fcRow&&r<grid.length;r++){ const l=L(r); if(!l) break; if(/financial data|мировые|^данные|industry/i.test(l)||typeof (grid[r]||[])[1]==="string"&&/^[A-Za-z]/.test(grid[r][1])&&!/^ср/i.test(grid[r][1])) break; mult.push({label:l,avg:grid[r][1],vals:cols.map(k=>grid[r][k.c])}); }
  const fc=[]; let final=null;
  for(let r=fcRow+1;r<grid.length;r++){
    const row=grid[r]||[], l=norm(row[0]);
    if(["p/e","ev/ebitda","p/b"].includes(l) && ((typeof row[1]==="string" && row[1].trim())||(typeof row[2]==="string" && row[2].trim()))){
      const blk={method:String(row[0]).trim(),h1:String(row[1]).trim(),h2:String(row[2]??"").trim(),rows:[]};
      const isHead=k=>["p/e","ev/ebitda","p/b"].includes(norm((grid[k]||[])[0]));
      for(let k=r+1;k<grid.length;k++){ if(isMedicine&&/^итоговая целевая цена/i.test(L(k))) break; if(!L(k)){ const nx=grid[k+1]||[]; if(L(k+1)&&!isHead(k+1)&&(isNum(nx[1])||isNum(nx[2]))) continue; break; } if(/^комментари/i.test(L(k))) break; if(isHead(k)) break; blk.rows.push({label:L(k),v1:grid[k][1],v2:grid[k][2], ...((financeId||pharma||isMedicine)?{v3:grid[k][3]}:{}), ...(oilgas?{v4:grid[k][4]}:{})}); }
      if((pharma||isMedicine) && blk.rows.some(row=>isNum(row.v3))) blk.h3=String(row[3]??"").trim();
      if(oilgas && blk.rows.some(r=>isNum(r.v4))) blk.h4=String(row[4]??"").trim();
      if(financeId && blk.rows.some(row=>isNum(row.v3))){
        const forecasts=cols.filter(col=>col.kind==="fc");
        blk.h2=forecasts[0]?.label||blk.h2;
        blk.h3=financeId==="reni"&&l==="p/e"?"П2026 с учётом гашения акций":forecasts[1]?.label;
        if(financeId==="reni" && l==="p/e" && forecasts[1]){
          const profitRow=blk.rows.find(row=>/^прогнозная прибыль/i.test(row.label));
          const sharesRow=blk.rows.find(row=>/^прогноз количества акций/i.test(row.label));
          const modelProfit=profitRow?.v3;
          const scenarioProfit=grid.find(row=>/^чистая прибыль/i.test(String(row[0])))?.[forecasts[1].c];
          if(isNum(scenarioProfit)&&isNum(modelProfit)&&modelProfit!==0&&isNum(sharesRow?.v3)){
            blk.h4=forecasts[1].label;
            for(const row of blk.rows) row.v4=row===profitRow?scenarioProfit:/^целевая цена/i.test(row.label)&&isNum(row.v3)?row.v3*scenarioProfit/modelProfit:row.v3;
          }
        }
      }
      fc.push(blk);
    }
  }
  // итоговая справедливая стоимость: первая строка «апсайд» правее столбца A после блока прогноза
  if(fcRow<grid.length){
    let it=null; for(let r=fcRow;r<grid.length&&!it;r++){ const c=(grid[r]||[]).findIndex(v=>norm(v)===norm("итоговая сс")); if(c>=0) it={r,c}; }
    for(let r=fcRow+1;r<grid.length;r++){
      const row=grid[r]||[], ca=row.findIndex((v,i)=>i>=3&&norm(v)===norm("апсайд"));
      if(ca>=0&&isNum(row[ca+1])){
        const vr=grid[r-1]||[], isLbl=x=>typeof x==="string"&&x.trim()!==""; let hr=it?grid[it.r+1]||[]:grid[r-2]||[], hc=it?it.c:ca+1;
        if(!it&&!isLbl(hr[hc])&&isLbl((grid[r+1]||[])[hc])) hr=grid[r+1];
        final={labels:[hr[hc],hr[hc+1]].map(x=>String(x??"").trim()),values:[vr[ca+1],vr[ca+2]],upside:[row[ca+1],row[ca+2]]};
        break;
      }
    }
    // запасной формат (Дом РФ): «Целевая цена*» в столбце A, под ней строка значений и «апсайд»
    if(!final) for(let r=fcRow+1;r<grid.length-2;r++){
      const h=grid[r]||[], v=grid[r+1]||[], u=grid[r+2]||[];
      if(/^целевая цена\s*\*?\s*$/i.test(String(h[0]??"").trim()) && typeof h[1]==="string" && h[1].trim() && isNum(v[1]) && norm(u[0])===norm("апсайд")){
        final={labels:[h[1],h[2]].map(x=>String(x??"").trim()),values:[v[1],v[2]],upside:[u[1],u[2]]}; break;
      }
    }
  }
  return {cols,blocks,mult,fc,final,financeId,pharma,isMedicine,oilgas};
}
const findRow=(p,re)=>{for(const b of p.blocks) for(const r of b.rows) if(re.test(r.label)) return r; return null;};
const ltmIdx=p=>p.cols.findIndex(c=>c.kind==="ltm");
const ltm=(p,row)=>{const i=ltmIdx(p); return row&&i>=0?row.vals[i]:null;};
const multRow=(p,re)=>p.mult.find(m=>re.test(norm(m.label)));
const multLtm=(p,re)=>{const r=multRow(p,re); return r?ltm(p,r):null;};
// прогнозная див. доходность: строка «Див доходность» в последнем прогнозном столбце (2026п / Прогноз…)
function bankDivFc(b,p,price){
  if(!b.divForecast) return {};
  let ci=-1; p.cols.forEach((c,i)=>{ if(c.kind==="fc"||/\dп$|прогноз/i.test(String(c.label).trim())) ci=i; }); if(ci<0) return {};
  const yr=findRow(p,/^див\.?\s*доходность/i), dr=findRow(p,/^дивиденды на акцию/i);
  let v=yr&&isNum(yr.vals[ci])?yr.vals[ci]:null; const dps=dr&&isNum(dr.vals[ci])?dr.vals[ci]:null;
  if(v==null&&isNum(dps)&&isNum(price)&&price>0) v=dps/price;
  return v==null?{}:{dyFc:v, dpsFc:dps, fcLabel:String(p.cols[ci].label)};
}
function finalUp(f){ if(!f) return null; for(let i=f.values.length-1;i>=0;i--) if(isNum(f.values[i])&&f.values[i]>0) return f.upside[i]; return null; }

function bankSummary(b){
  const g=D.sectors.banks?.sheets?.[b.sheet]; if(!g) return null;
  const p=parseCompany(g);
  const price=ltm(p,findRow(p,/^цена акции/i)), dps=ltm(p,findRow(p,/^дивиденды на акцию/i));
  return {p, price, cap:ltm(p,findRow(p,/^капитализация/i)), pe:multLtm(p,/^p\/e$/), pb:multLtm(p,/^p\/bv?$/),
    roe:ltm(p,findRow(p,/^roe$/i)), roa:ltm(p,findRow(p,/^roa$/i)), npl:ltm(p,findRow(p,/^просроченные/i)),
    dy: isNum(dps)&&isNum(price)&&price>0? dps/price : null, final:p.final, up:finalUp(p.final), ...bankDivFc(b,p,price)};
}

/* ---------- средние по банковскому сектору (вкладка «средние», без МКБ) ---------- */
function bankAverages(){
  const g=D.sectors.banks?.sheets?.["средние"]; if(!g) return null;
  const h=g.findIndex(r=>r.some(v=>norm(v)===norm("Капитализация"))); if(h<0) return null;
  const head=g[h].map(norm), ci=n=>head.findIndex(x=>x===norm(n));
  const rows=[];
  for(let r=h+1;r<g.length;r++){ const nm=String(g[r][0]??"").trim(); if(!nm) break;
    rows.push({name:nm, cap:g[r][ci("Капитализация")], roe:g[r][ci("ROE")], roa:g[r][ci("ROA")], pb:g[r][ci("P/B")], pe:g[r][ci("Р/Е")],
      avgRow:/^среднее/i.test(nm), excluded:EXCLUDE_FROM_AVG.includes(nm), note:String(g[r][6]??"")}); }
  const use=rows.filter(r=>!r.avgRow&&!r.excluded);
  const avg=k=>{const v=use.map(r=>r[k]).filter(isNum); return v.length? v.reduce((a,b)=>a+b,0)/v.length : null;};
  const dys=BANKS.map(b=>bankSummary(b)?.dy).filter(isNum);
  return {rows, n:use.length, pe:avg("pe"), pb:avg("pb"), roe:avg("roe"), roa:avg("roa"), dy:dys.length?dys.reduce((a,b)=>a+b,0)/dys.length:null};
}

/* ---------- небанковские отрасли ---------- */
const mval=(p,re)=>{const r=p.mult.find(m=>re.test(norm(m.label))); return r?ltm(p,r):null;};
function compSummary(secId,c){
  const g=D.sectors[secId]?.sheets?.[c.sheet]; if(!g) return null;
  const p=parseCompany(g,secId==="finance"?c.id:null,["pharma","consumer","oilgas","nonferrous","grids","power","construction","retail"].includes(secId),secId==="medicine",["oilgas","nonferrous","retail"].includes(secId)), L=re=>ltm(p,findRow(p,re));
  p.percentEarningsYield=["retail","nonferrous","consumer","oilgas","construction"].includes(secId);
  if(secId==="medicine" && c.id==="mdmg") p.activityGrid=g;
  // дивиденд: LTM, либо прогнозный (столбец «Прогноз…»), если для компании так задано
  const dRow=findRow(p,/^дивиденды на акцию/i), fci=p.cols.findIndex(x=>x.kind==="fc");
  const dpsFc=c.divForecast&&dRow&&fci>=0&&isNum(dRow.vals[fci])? dRow.vals[fci] : null;
  let dps4=null; if(c.divLast4q&&dRow){ const qi=p.cols.map((x,i)=>i).filter(i=>p.cols[i].kind==="q").slice(-4); const v=qi.map(i=>dRow.vals[i]).filter(isNum); if(v.length) dps4=v.reduce((a,b)=>a+b,0); }
  const price=L(/^цена акции/i), dps=dpsFc??dps4??L(/^дивиденды на акцию/i), cap=L(/^капитализация/i), np=L(/^чистая прибыль/i), eq=L(/^капитал(,|$)/i);
  const pb=mval(p,/^p\/bv?$/);
  const out={p, price, cap, rev:L(secId==="medicine"?/^(выручка|структура выручки)/i:/^выручка/i), ebitda:L(/^(скорр\.?\s*)?ebitda/i), np, dy4:dps4!=null,
    pe:mval(p,/^p\/e$/), evE:mval(p,/^ev\/ebitda$/), debtE:mval(p,/^долг\/ebitda$/), pb,
    pbOk: isNum(pb)&&pb>0&&pb<5,
    roe: isNum(np)&&isNum(eq)&&eq>0&&isNum(pb)&&pb<5 ? np/eq : null,
    mE:L(/^рентабельность ebitda/i), mOp:L(/^рентабельность операционной/i), mNet:L(/^рентабельность чистой/i),
    dy: isNum(dps)&&isNum(price)&&price>0? dps/price : null, dyFc: dpsFc!=null, dps, final:p.final, ...avgFinal(p.final,price)};
  if(secId==="medicine"){ const shares=L(/^количество акций/i); if(isNum(shares)&&isNum(price))out.cap=price*shares/1000; const target=g.find(row=>row[0]==="Итоговая целевая цена"); if(target && isNum(target[1])){out.fair=target[1];out.up=price>0?out.fair/price-1:null;} }
  if(p.isMedicine&&c.id==="mdmg"){
    const yieldForecast=D.sectors.medicine.dividend_forecast?.mdmg;
    out.dyFc=true;
    out.dy=isNum(yieldForecast)?yieldForecast:null;
    out.dps=isNum(out.dy)&&price>0?out.dy*price:null;
  }
  if(["fertilizers","industry","metals"].includes(secId)){
    const ordinary = c.preferred ? findRow(p,secId==="metals"?/^дивиденды на акцию ао/i:/^дивиденд на ао/i) : dRow;
    out.dps = ordinary?.vals[fci];
    out.dy = isNum(out.dps)&&price>0 ? out.dps/price : null;
    out.dyFc = true;
    if(c.preferred){
      out.pricePref = L(secId==="metals"?/^цена акции ап/i:/^цена акции \(ап\)/i);
      out.dpsPref = findRow(p,secId==="metals"?/^дивиденды на акцию ап/i:/^дивиденд на ап/i)?.vals[fci];
      out.dyPref = isNum(out.dpsPref)&&out.pricePref>0 ? out.dpsPref/out.pricePref : null;
    }
  }
  if(c.fair){ const f=fairFromSheet(g,c.fair); out.fairSpec=f; out.fair=f?f.fair:null; out.up=f&&isNum(price)&&price>0?f.fair/price-1:null; out.nav=navTable(g); }
  if(secId==="metals"){
    p.isMetals=true;
    out.targetNote=g.find(row=>row[0]==="Комментарий к целевой цене")?.[1];
    if(p.final) p.final.values=p.final.values.map(value=>isNum(value)?Math.max(0,value):value);
    out.fair=p.final?.values[1]??null;
    out.up=isNum(out.fair)&&out.fair>=0&&price>0?out.fair/price-1:null;
    if(p.final) p.final.upside=p.final.values.map(value=>isNum(value)&&value>=0&&price>0?value/price-1:null);
  }
  if(secId==="industry"){
    p.isIndustry=true;
    if(p.final){
      p.final.values=p.final.values.map(value=>isNum(value)?Math.max(0,value):value);
      p.final.upside=p.final.values.map(value=>isNum(value)&&price>0?value/price-1:null);
    }
    const forecastTarget=p.final?.values[1];
    out.fair=isNum(forecastTarget)?forecastTarget:null;
    out.up=out.fair!=null&&price>0?out.fair/price-1:null;
    if(c.oibda){
      p.oibda=true;
      out.ebitda=L(/^oibda/i);
      out.mE=L(/^рентабельность oibda/i);
      if(out.ebitda>0){
        out.evE=mval(p,/^ev\/oibda$/);
        out.debtE=mval(p,/^долг\/oibda$/);
      }
    }
  }
  if(["pharma","consumer","oilgas","nonferrous"].includes(secId)){
    const summary=D.sectors[secId].sheets["средние"]||[];
    const row=summary.find(r=>norm(String(r[0]??"").replace(/\*$/,""))===norm(["oilgas","nonferrous"].includes(secId)?c.short:c.sheet));
    const yieldCol=summary[0]?.findIndex(v=>/^прогноз дивидендной доходности/i.test(String(v)));
    const fairCol=summary[0]?.findIndex(v=>/^целевая цена/i.test(String(v)));
    out.dyFc=true;
    out.dy=isNum(row?.[yieldCol])?row[yieldCol]:null;
    out.dps=isNum(out.dy)&&price>0?out.dy*price:null;
    out.fair=isNum(row?.[fairCol])?row[fairCol]:null;
    out.up=out.fair!=null&&price>0?out.fair/price-1:null;
    if(["oilgas","nonferrous"].includes(secId)){
      const [priceValue,capValue,revValue,debtValue,evValue,peValue]=row?.slice(3)??[];
      Object.assign(out,{price:priceValue,cap:capValue,rev:revValue,debtE:debtValue,evE:evValue,pe:peValue});
      out.up=isNum(out.fair)&&priceValue>0?out.fair/priceValue-1:null;
      out.dps=isNum(out.dy)&&priceValue>0?out.dy*priceValue:null;
    }
    if(["consumer","oilgas","nonferrous"].includes(secId)) out.targetNote=g.find(row=>row[0]==="Комментарий к целевой цене")?.[1];
  }
  if(secId==="retail"){
    const sector=D.sectors.retail;
    out.fair=sector.targets?.[c.sheet]??null;
    out.up=isNum(out.fair)&&price>0?out.fair/price-1:null;
    out.dyFc=true;
    const annual=D.retailDividends?.divs?.find(row=>row.ticker===c.ticker);
    out.dps=annual?.div_total_rub??null;
    out.dy=isNum(annual?.total)?annual.total/100:null;
    out.targetNote=sector.notes?.[c.sheet];
    p.final=null;
    p.retail=true;
    p.blocks[0].title="Операционные показатели";
    out.rev=L(/^выручка(,|$)/i);
    if(c.id==="vseh"){
      p.blocks.at(-2).title="Операционные показатели";
      p.blocks.at(-1).title="Денежный поток и долг";
    }
  }
  if(secId==="construction"){
    const row=D.sectors.construction.sheets["средние"].find(r=>norm(String(r[0]).replace(/\*$/,""))===norm(c.sheet));
    if(row){
      const [,cap,rev,debtE,,,evE,pe,,,dy]=row;
      Object.assign(out,{cap,rev,debtE,evE,pe,dy,dyFc:true});
      out.dps=isNum(dy)&&out.price>0?dy*out.price:null;
    }
    out.fair=null;
    out.up=0;
    out.listingNote="н/д";
    out.targetNote=g.find(r=>r[0]==="Комментарий к целевой цене")?.[1];
    const scenarios=g.find(r=>r[0]==="Сценарии итоговой оценки")??[];
    const index=scenarios.findIndex(label=>/^FWD/i.test(String(label)));
    p.constructionFwd={label:scenarios[index]||"FWD",value:g.find(r=>r[0]==="Итоговые цели")?.[index]};
  }
  if(["grids","power"].includes(secId)){
    const summary=D.sectors[secId].sheets["Средние"]?.find(row=>norm(String(row[0]).replace(/\*$/,""))===norm(c.short));
    const dividend=c.id==="lsngp"?findRow(p,/^дивиденд на ап/i):dRow;
    out.price=isNum(summary?.[6])?summary[6]:price;
    out.dps=dividend?.vals[fci];
    out.dyFc=true;
    out.dy=isNum(out.dps)&&out.price>0?out.dps/out.price:null;
    const series=(label,values)=>({labels:g.find(row=>row[0]===label)?.slice(1)??[],
      values:g.find(row=>row[0]===values)?.slice(1)??[]});
    out.dividendNote=c.id==="mrkc"?"Компания часто меняет свои прогнозы, снижает дивидендные выплаты.":g.find(row=>row[0]==="Комментарий к дивидендам")?.[1];
    p.gridValuation=series("Сценарии итоговой оценки","Итоговые цели");
    p.wideGridValuation=true;
    p.isElectricGrid=secId==="grids";
    p.floorPowerTargets=secId==="power"&&["hydr","enpg"].includes(c.id);
    if(secId==="power"&&c.id==="enpg"){
      p.holding={benchmark:g.find(r=>r[0]==="EV/EBITDA энерго")?.[1],
        scenarios:g.filter(r=>r[0]==="Сценарий дисконта"),
        average:g.find(r=>r[0]==="Средняя по дисконтам")};
    }
    p.gridDividendValuation=series("Периоды дивидендной оценки","Цели дивидендным методом");
    out.fair=p.gridValuation.values[1];
    out.up=isNum(out.fair)&&out.price>0?out.fair/out.price-1:null;
    out.targetNote=g.find(row=>row[0]==="Комментарий к целевой цене")?.[1];
  }
  if(secId==="finance"){
    const summary=D.sectors.finance.sheets["средние"]||[];
    const header=summary.find(row=>row.some(value=>/^дивидендная дох/i.test(String(value))));
    const row=summary.find(row=>norm(row[0])===norm(c.sheet)||norm(row[0])===norm(c.short));
    const yieldValue=row?.[header?.findIndex(value=>/^дивидендная дох/i.test(String(value)))];
    const target=row?.[header?.findIndex(value=>/^целевая цена/i.test(String(value)))];
    if(isNum(yieldValue)){out.dy=yieldValue;out.dyFc=true;out.dps=isNum(price)?yieldValue*price:null;}
    if(isNum(target)){out.fair=target;out.up=isNum(price)&&price>0?target/price-1:null;}
    if(c.id==="afks"&&out.nav) for(const item of out.nav.rows) if(/^биннофарм$/i.test(item.label)) item.note="";
  }
  const roeM=mval(p,/^roe$/); if(isNum(roeM)) out.roe=roeM;
  return out;
}
// Финансы: итоговая СС по правилу компании и таблица оценки по стоимости активов
function fairFromSheet(g,spec){
  const cs=v=>String(v??"").trim();
  if(spec.mode==="nav"){ let r=-1; g.forEach((row,i)=>{ if(/по стоимости активов/i.test(cs((row||[])[0]))) r=i; });
    if(r<0) return null; const v=g[r][3]; return isNum(v)?{fair:v,parts:[],label:cs(g[r][0])}:null; }
  let it=null; for(let r=0;r<g.length&&!it;r++){ const c=(g[r]||[]).findIndex(v=>/^итоговая сс/i.test(cs(v))); if(c>=0) it={r,c}; }
  if(!it) return null;
  for(let r=it.r+1;r<=it.r+3&&r<g.length;r++){ const row=g[r]||[], vals=[]; for(let c=it.c;c<row.length;c++){ if(isNum(row[c])) vals.push({c,v:row[c]}); else if(vals.length) break; }
    if(vals.length>=2){ const lr=g[it.r+1]||[], parts=vals.map((x,i)=>({label:(spec.labels&&spec.labels[i])||(typeof lr[x.c]==="string"&&lr[x.c].trim())||`вариант ${i+1}`, value:x.v}));
      const pos=vals.map(x=>x.v).filter(v=>v>0); if(!pos.length) return null;
      const fair=spec.mode==="last"?vals[vals.length-1].v:pos.reduce((a,b)=>a+b,0)/pos.length;
      return {fair,parts,label:cs(g[it.r][it.c])}; } }
  return null;
}
function navTable(g){
  const cs=v=>String(v??"").trim(); let a=-1,b=-1;
  g.forEach((row,i)=>{ row=row||[]; if(a<0&&norm(row[0])===norm("активы")&&typeof row[1]==="string"&&row[1].trim()) a=i; if(/по стоимости активов/i.test(cs(row[0]))) b=i; });
  if(a<0||b<a) return null;
  const head=g[a].slice(1,4).map(cs), rows=[];
  for(let r=a+1;r<=b;r++){ const row=g[r]||[]; if(!row.some(v=>v!==""&&v!=null)) continue;
    let l=row[0]; if(isNum(l)) l=`Дисконт за холдинг ${nf(0).format(l*100)}%`; l=cs(l);
    let note=[4,5].map(c=>row[c]).filter(v=>typeof v==="string"&&v.trim()&&v.length<220&&!/^https?:/.test(v)).join(" · ");
    if(!l&&note){ l=note.charAt(0).toUpperCase()+note.slice(1); note=""; }
    const disc=isNum(row[0])||/по стоимости активов/i.test(l);
    rows.push({label:l, v:[row[1],row[2],row[3]], up:disc&&isNum(row[4])?row[4]:null, note:disc?"":note, total:/^итого|^расчетная|по стоимости активов/i.test(l), disc, head:![1,2,3,4].some(c=>isNum(row[c]))}); }
  return {head,rows};
}
// Итоговая СС небанковских отраслей = среднее двух итоговых значений, апсайд — к текущей цене
function avgFinal(f,price){
  const v=f?f.values.filter(x=>isNum(x)&&x>0):[]; if(!v.length) return {fair:null,up:null};
  const fair=v.reduce((a,b)=>a+b,0)/v.length; return {fair, up: isNum(price)&&price>0? fair/price-1 : null};
}
function secAverages(secId){
  const S=SECTORS[secId]; if(!S||!D.sectors[secId]) return null;
  const rows=S.companies.map(c=>({c, s:compSummary(secId,c)})).filter(x=>x.s);
  return summarizeSectorRows(rows);
}
function summarizeSectorRows(rows){
  const avg=(k,ok)=>{const v=rows.filter(x=>!x.c.noAvg&&(!ok||x.s[ok])).map(x=>x.s[k]).filter(isNum); return v.length? v.reduce((a,b)=>a+b,0)/v.length : null;};
  const pePos=(()=>{const v=rows.filter(x=>!x.c.noAvg).map(x=>x.s.pe).filter(v=>isNum(v)&&v>0); return v.length? v.reduce((a,b)=>a+b,0)/v.length : null;})();
  return {rows, n:rows.length, nAvg:rows.filter(x=>!x.c.noAvg).length, noAvg:rows.filter(x=>x.c.noAvg).map(x=>x.c.short), pe:pePos, peLoss:rows.filter(x=>isNum(x.s.pe)&&x.s.pe<=0).map(x=>x.c.short), evE:avg("evE"), debtE:avg("debtE"), pb:avg("pb","pbOk"), roe:avg("roe"),
    mE:avg("mE"), mOp:avg("mOp"), mNet:avg("mNet"), dy:avg("dy"), up:avg("up"),
    pbOut:rows.filter(x=>isNum(x.s.pb)&&!x.s.pbOk).map(x=>x.c.short)};
}
function constructionNav(bonds){
  return `<div class="bankbtns" style="margin-bottom:16px" aria-label="Разделы отрасли «Застройщики»">
    <a class="btn${bonds?"":" on"}" href="#construction"${bonds?"":' aria-current="page"'}>Обзор сектора</a>
    <a class="btn${bonds?" on":""}" href="#construction-bonds"${bonds?' aria-current="page"':""}>Эмитенты облигаций</a>
  </div>`;
}
function renderConstructionBonds(){
  const app=document.getElementById("ipa-app"), rows=D.sectors.construction?.bonds??[];
  const metrics=[[3,"Выручка"],[4,"Операционная прибыль"],[5,"EBITDA"],[6,"Прибыль"],
    [7,"Прибыль с учётом капитализированных процентов"],[8,"Эскроу"],
    [9,"Проектный и корпоративный долг"],[12,"Проценты к уплате"],
    [14,"Проценты к уплате / общий долг", "pct"]];
  const ratio=value=>isNum(value)?fmt(value)+"×":"—";
  const article=(row,i)=>`<details class="card" id="construction-issuer-${i}" style="margin-bottom:10px">
    <summary style="cursor:pointer;font-weight:700">${esc(row[0])}</summary>
    <dl style="display:grid;grid-template-columns:minmax(0,1fr) auto;gap:8px 18px;font-size:14px">
      ${metrics.map(([col,label,kind])=>`<dt>${label}</dt><dd style="margin:0;text-align:right">${fmt(row[col],kind)}</dd>`).join("")}
    </dl>
    ${row[1]?`<p style="white-space:pre-line;overflow-wrap:anywhere">${esc(row[1])}</p>`:""}
  </details>`;
  app.innerHTML=`<div class="crumbs"><a href="#sectors">Отрасли</a> / <a href="#construction">Застройщики</a> / Эмитенты облигаций</div>
    <h1>Эмитенты облигаций</h1>${constructionNav(true)}
    ${rows.length?`<p class="sub">${rows.length} эмитентов · суммы в млрд ₽</p>
    <div class="tbl"><table style="min-width:540px"><thead><tr><th scope="col">Эмитент</th><th scope="col">Кредитный рейтинг</th>
      <th scope="col">Эскроу /<br> проектный долг</th><th scope="col">Чистый долг /<br> EBITDA</th><th scope="col">EBITDA /<br> проценты</th></tr></thead>
      <tbody>${rows.map((row,i)=>{const [,rating,date]=String(row[2]??"").match(/^(.*?)\s*\(([^)]+)\)$/)||[null,row[2],""];return `<tr>
      <td><button type="button" class="btn" data-issuer="${i}">${esc(row[0])}</button></td>
      <td>${esc(rating)}${date?`<br><small>${esc(date)}</small>`:""}</td>
      <td class="${isNum(row[10])&&row[10]<0.51?"badneg":""}">${fmt(row[10],"pct")}</td>
      <td class="${isNum(row[11])&&row[11]>5?"badneg":""}">${ratio(row[11])}</td>
      <td class="${isNum(row[13])&&row[13]<1.1?"badneg":""}">${ratio(row[13])}</td></tr>`;}).join("")}</tbody>
    </table></div><h2>Показатели и комментарии</h2>${rows.map(article).join("")}`:`<p class="note">Сводная таблица недоступна.</p>`}`;
  app.querySelectorAll("[data-issuer]").forEach(button=>button.addEventListener("click",()=>{
    const detail=document.getElementById("construction-issuer-"+button.dataset.issuer);
    detail.open=true;
    detail.querySelector("summary").focus();
    detail.scrollIntoView({block:"start"});
  }));
}
function renderSector(secId){
  const S=SECTORS[secId], A=secAverages(secId), app=document.getElementById("ipa-app");
  if(!A||!A.n){ app.innerHTML=`<div class="crumbs"><a href="#sectors">Отрасли</a> / ${esc(S.name)}</div><h1>${esc(S.name)}</h1><p class="note">Данные загружаются из Google-таблицы — обновите страницу через несколько минут.</p>`; return; }
  const btns=A.rows.map(x=>`<a class="btn" href="#${secId}-${x.c.id}">${esc(x.c.short)} <small>${x.c.ticker}</small></a>`).join("");
  const c=(v,avg,d)=>!isNum(v)||!isNum(avg)?"":(v-avg)*d>Math.abs(avg)*0.03?"gd":(avg-v)*d>Math.abs(avg)*0.03?"bd":"";
  const up=v=>secId==="construction"?"0%":isNum(v)&&v>-0.999?pctBadge(v):"—";
  if(S.kind==="fin") return renderSectorFin(secId,S,A,app,btns,c,up);
  const isOilGas=secId==="oilgas";
  const sheets=D.sectors[secId].sheets;
  const segments=isOilGas?[["oil","Нефтяной сегмент"],["gas","Газовый сегмент"]].map(([key,title])=>{
    const gasIds=["gazp","nvtk"];
    const summary=summarizeSectorRows(A.rows.filter(({c})=>gasIds.includes(c.id)===(key==="gas")));
    const benchmarks=(sheets["Сегментные мультипликаторы"]??[]).filter(row=>row[0]===key);
    const ltm=benchmarks.find(row=>row[1]==="Среднее LTM");
    return {key,title,benchmarks,summary:ltm?{...summary,evE:ltm[2],pe:ltm[3]}:summary};
  }):[];
  const companyRows=A=>A.rows.map(({c:co,s})=>`<tr class="link" onclick="location.hash='${secId}-${co.id}'"><td>${esc(co.short)} <small style="color:var(--muted)">${co.ticker}</small></td>
    <td>${fmt(s.cap)}</td><td>${fmt(s.rev)}${secId==="medicine"?" "+(co.unit||"млрд ₽"):""}</td><td class="${isOilGas&&co.id==="rosn"&&isNum(s.mE)&&isNum(A.mE)&&s.mE>A.mE?"gd":c(s.mE,A.mE,1)}">${fmt(s.mE,"pct")}</td><td class="${c(s.mNet,A.mNet,1)}">${fmt(s.mNet,"pct")}</td>
    <td class="${isNum(s.pe)&&s.pe>0?c(s.pe,A.pe,-1):""}">${isNum(s.pe)&&s.pe<=0?'<span style="color:var(--muted)">убыток</span>':fmt(s.pe)}</td><td class="${secId==="metals"&&isNum(s.evE)&&s.evE<0&&s.ebitda<0?"bd":c(s.evE,A.evE,-1)}">${fmt(s.evE)}</td><td class="${isNum(s.debtE)&&s.debtE<0?(isNum(s.ebitda)&&s.ebitda<0?"bd":"gd"):c(s.debtE,A.debtE,-1)}">${fmt(s.debtE)}</td>
    <td class="${c(s.dy,A.dy,1)}">${secId==="retail"&&!isNum(s.dy)?"н/д":fmt(s.dy,"pct")}${s.dyFc?' <small style="color:var(--muted)">(прогноз)</small>':""}</td><td>${up(s.up)}</td></tr>`).join("");
  const notes=[A.peLoss.length?`P/E: ${A.peLoss.join(", ")} — убыток, в средний P/E не ${A.peLoss.length>1?"входят":"входит"}.`:"", A.pbOut.length?`P/B: ${A.pbOut.join(", ")} — собственный капитал маленький, в средний P/B не ${A.pbOut.length>1?"входят":"входит"}.`:"", secId==="nonferrous"&&isNum(A.evE)?`Средний EV/EBITDA (${fmt(A.evE)}×) рассчитан без аномального значения Ависмы.`:""].filter(Boolean).join(" ");
  const chartGroups=isOilGas?segments:[{key:"",title:S.name,summary:A}];
  const averageRow=A=>`<tr class="total"><td>${isOilGas?"Среднее LTM":"Среднее"}</td><td></td><td></td><td>${fmt(A.mE,"pct")}</td><td>${fmt(A.mNet,"pct")}</td><td>${fmt(A.pe)}</td><td>${fmt(A.evE)}</td><td>${fmt(A.debtE)}</td><td>${fmt(A.dy,"pct")}</td><td></td></tr>`;
  app.innerHTML=`<div class="crumbs"><a href="#sectors">Отрасли</a> / ${esc(S.name)}</div>
    <h1>${esc(S.name)}</h1><p class="sub">${["industry","metals","nonferrous"].includes(secId)?`${A.nAvg} компании в среднем`:`${A.n} компании в среднем`} · МСФО · LTM — последние 12 месяцев · ${secId==="medicine"?"капитализация в млрд ₽":"суммы в млрд ₽"}</p>
    ${secId==="construction"?constructionNav(false):""}
    ${A.rows.filter(x=>x.c.banner).map(x=>`<div class="card notebar"><b>${esc(x.c.short)}:</b> ${esc(x.c.banner)}</div>`).join("")}
    ${isOilGas?"":`<div class="tiles">
      <div class="tile"><span>Средний P/E</span><b>${fmt(A.pe)}</b></div>
      <div class="tile"><span>Средний EV/EBITDA</span><b>${fmt(A.evE)}</b></div>
      <div class="tile"><span>Средний Долг/EBITDA</span><b>${fmt(A.debtE)}</b></div>
      <div class="tile"><span>Рентабельность EBITDA</span><b>${fmt(A.mE,"pct")}</b></div>
      <div class="tile"><span>Средняя див. доходность${["fertilizers","pharma","industry","metals","consumer","oilgas","nonferrous","grids","power","construction","retail"].includes(secId)?" (прогноз)":""}</span><b>${fmt(A.dy,"pct")}</b></div>
    </div>`}
    <h2>Компании</h2><div class="bankbtns">${btns}${isOilGas&&D.sectors.oilgas.surgutPref?'<a class="btn" href="#oilgas-sngsp">Сургутнефтегаз, ап <small>SNGSP</small></a>':""}</div>
    <h2>Сравнение компаний</h2>
    <div class="tbl compact wrapth"><table><thead><tr><th>Компания</th><th>Капитализация, млрд ₽</th><th>Выручка LTM${secId==="medicine"?"":", млрд ₽"}</th><th>Рентаб. EBITDA</th><th>Чистая рентаб.</th><th>P/E</th><th>EV/EBITDA</th><th>Долг/EBITDA</th><th>Див. доходность</th><th>Апсайд к справедливой</th></tr></thead><tbody>${isOilGas?segments.map(({title,summary,benchmarks})=>`
      <tr class="grp"><td colspan="10">${title}</td></tr>${companyRows(summary)}${averageRow(summary)}
      ${benchmarks.filter(row=>row[1]==="Историческое среднее").map(([,label,evE,pe])=>`
        <tr class="total"><td>${esc(label)}</td><td colspan="4"></td><td>${fmt(pe)}</td><td>${fmt(evE)}</td><td colspan="3"></td></tr>`).join("")}`).join(""):`${companyRows(A)}${averageRow(A)}`}</tbody></table></div>
    <div class="legend2"><span><i style="background:#DCFCE7"></i>лучше среднего: рентабельность и дивиденды выше, мультипликаторы и долг ниже</span><span><i style="background:#FEE2E2"></i>хуже среднего</span></div>
    ${(sheets["Примечания к сводной"]??[]).filter(([note])=>secId!=="construction"||!/^Для расчета форвардной|^Данные методы/i.test(note)).map(([note])=>`<p class="note">${esc(note)}</p>`).join("")}
    ${notes?`<p class="note">${esc(notes)}</p>`:""}
    ${secId==="metals"?`<p class="note">Средние рассчитаны по ММК, «Северстали» и НЛМК. В средний P/E входят только положительные значения.</p>`:""}
    ${secId==="industry"?`<p class="note">«Сегежа» использует OIBDA и исключена из средних по сектору согласно сводному листу. При отрицательной OIBDA мультипликаторы на её основе не показываются в сводной.</p>`:""}
    <h2>Оценка компаний: Долг/EBITDA и EV/EBITDA (LTM)</h2>
    ${chartGroups.map(({key,title})=>`<div class="card zoomcard">${isOilGas?`<h3>${title}</h3>`:""}${zoomBtn()}
      <div class="chart-wrap" style="height:420px"><canvas id="ipa-bub${key}"></canvas></div>
      <p class="note" style="margin:10px 0 0">Размер кружка — капитализация. Пунктир — средние по ${isOilGas?"сегменту":"отрасли"}. Левее и ниже — дешевле и с меньшим долгом.</p></div>`).join("")}`;
  if(window.Chart){
    Chart.defaults.font.family="Manrope"; Chart.defaults.color="#475569";
    chartGroups.forEach(({key,title,summary},i)=>{
      charts.push(new Chart(document.getElementById("ipa-bub"+key),bubbleChart(summary,false,secId)));
      app.querySelectorAll(".zoombtn")[i].onclick=()=>openZoom(`${title}: Долг/EBITDA и EV/EBITDA (LTM)`,big=>bubbleChart(summary,big,secId));
    });
  }
}
// увеличенный график во всплывающем окне
function openZoom(title, cfgFn){
  const host=document.getElementById("ipa-app"), ov=document.createElement("div"); ov.className="zoomov";
  ov.innerHTML=`<div class="zoombox"><div class="zoomhead"><b>${esc(title)}${window.innerWidth<700&&window.innerHeight>window.innerWidth?'<span style="display:block;font-size:12px;font-weight:500;color:#64748B;margin-top:2px">Поверните телефон горизонтально — график станет шире</span>':""}</b><button class="zoomx" aria-label="Закрыть">×</button></div><div class="zoombody"><canvas></canvas></div></div>`;
  host.appendChild(ov); const prev=document.body.style.overflow; document.body.style.overflow="hidden";
  const ch=new Chart(ov.querySelector("canvas"), cfgFn(true));
  const close=()=>{ ch.destroy(); ov.remove(); document.body.style.overflow=prev; document.removeEventListener("keydown",esc_); };
  const esc_=e=>{ if(e.key==="Escape") close(); };
  ov.querySelector(".zoomx").onclick=close; ov.onclick=e=>{ if(e.target===ov) close(); }; document.addEventListener("keydown",esc_);
}
function zoomBtn(){ return `<button class="zoombtn" type="button">⤢ Увеличить</button>`; }
function bubbleChart(A,big,secId){
  const compact=secId==="metals";
  const rows=compact?A.rows.filter(x=>x.c.id!=="mtlr"):A.rows;
  return bubble(rows.map(x=>({name:x.c.short,x:x.s.evE,y:x.s.debtE,cap:x.s.cap})), A.evE, A.debtE, {x:"EV/EBITDA",y:"Долг/EBITDA",padX:1,padY:0.8,big,compact});
}
function bubble(all, avgX, avgY, o){
  const pts=all.filter(p=>isNum(p.x)&&isNum(p.y)), A={evE:avgX,debtE:avgY}, fx=v=>o.xPct?fmt(v,"pct"):fmt(v);
  const capMax=Math.max(...pts.map(p=>isNum(p.cap)?p.cap:0),1);
  const COLS=["#1F5CFF","#0F2042","#15803D","#94A3B8","#DC2626","#7C3AED","#D97706","#0891B2"];
  const W=window.innerWidth, k=o.big?Math.max(0.5,Math.min(1.15,W/1000)):(W<700?0.5:1);
  const ds=pts.map((p,i)=>({label:p.name, data:[{x:p.x,y:p.y,r:(o.compact?6+14*Math.sqrt((p.cap||0)/capMax):7+33*Math.sqrt((p.cap||0)/capMax))*k,cap:p.cap}],
    backgroundColor:COLS[i%COLS.length]+"CC", borderColor:COLS[i%COLS.length], borderWidth:1.5}));
  const xs=pts.map(p=>p.x), ys=pts.map(p=>p.y), st=o.step||0.5;
  const pad=(a,b,k)=>{
    const margin=o.compact?Math.max(k,(b-a)*0.24):k;
    return [Math.floor((a-margin)/st)*st, Math.ceil((b+margin)/st)*st];
  };
  const [x0,x1]=pad(Math.min(...xs,avgX??Infinity),Math.max(...xs,avgX??-Infinity),o.padX), [y0,y1]=pad(Math.min(...ys,avgY??Infinity,0),Math.max(...ys,avgY??-Infinity),o.padY);
  const marks={id:"marks",afterDatasetsDraw(ch){const {ctx,scales:{x,y}}=ch; ctx.save();
    ctx.setLineDash([5,5]); ctx.strokeStyle="#94A3B8"; ctx.lineWidth=1;
    if(isNum(A.evE)){ctx.beginPath();ctx.moveTo(x.getPixelForValue(A.evE),y.top);ctx.lineTo(x.getPixelForValue(A.evE),y.bottom);ctx.stroke();}
    if(isNum(A.debtE)){ctx.beginPath();ctx.moveTo(x.left,y.getPixelForValue(A.debtE));ctx.lineTo(x.right,y.getPixelForValue(A.debtE));ctx.stroke();}
    ctx.setLineDash([]);
    if(isNum(o.refY)&&o.refY>=y.min&&o.refY<=y.max){ const py=y.getPixelForValue(o.refY); ctx.strokeStyle="#0F2042"; ctx.lineWidth=4; ctx.beginPath(); ctx.moveTo(x.left,py); ctx.lineTo(x.right,py); ctx.stroke();
      ctx.font="700 12px Manrope"; ctx.fillStyle="#0F2042"; ctx.textAlign="left"; ctx.fillText(o.refLabel||"", x.left+6, py-7); }
    ctx.font="600 13px Manrope"; ctx.fillStyle="#0F2042"; ctx.textAlign="center";
    // подписи без наложений: пробуем сверху, снизу, справа, слева; кружки и служебные подписи — препятствия
    const placed=[], hit=(a)=>placed.some(b=>a.x<b.x+b.w&&a.x+a.w>b.x&&a.y<b.y+b.h&&a.y+a.h>b.y);
    ch.data.datasets.forEach((d,i)=>{const m=ch.getDatasetMeta(i).data[0]; if(m){const r=d.data[0].r*0.92; placed.push({x:m.x-r,y:m.y-r,w:2*r,h:2*r});}});
    ctx.save(); ctx.font="500 11px Manrope"; ctx.fillStyle="#64748B"; ctx.textAlign="left"; ctx.textBaseline="alphabetic";
    const note=(t,px,py)=>{ctx.fillText(t,px,py); placed.push({x:px,y:py-11,w:ctx.measureText(t).width,h:13});};
    if(isNum(A.evE)) note("среднее "+fx(A.evE), x.getPixelForValue(A.evE)+6, y.top+12);
    if(isNum(A.debtE)) note("среднее "+fmt(A.debtE), x.left+6, y.getPixelForValue(A.debtE)-6);
    if(isNum(o.refY)&&o.refY>=y.min&&o.refY<=y.max) placed.push({x:x.left+4,y:y.getPixelForValue(o.refY)-20,w:70,h:16});
    ctx.restore();
    const items=ch.data.datasets.map((d,i)=>({d,m:ch.getDatasetMeta(i).data[0]})).filter(t=>t.m&&!t.m.skip).sort((a,b)=>b.d.data[0].r-a.d.data[0].r);
    items.forEach(({d,m})=>{ const r=d.data[0].r, tw=ctx.measureText(d.label).width, th=14;
      const opts=[[m.x-tw/2,m.y-r-6-th],[m.x-tw/2,m.y+r+6],[m.x+r+6,m.y-th/2],[m.x-r-6-tw,m.y-th/2],[m.x-tw/2,m.y-r-24-th],[m.x-tw/2,m.y+r+24]];
      let pos=opts.find(([px,py])=>!hit({x:px,y:py,w:tw,h:th})&&px>=x.left-4&&px+tw<=x.right+4&&(!o.compact||(py>=y.top&&py+th<=y.bottom)))||opts[0];
      placed.push({x:pos[0],y:pos[1],w:tw,h:th}); ctx.textAlign="left"; ctx.textBaseline="top"; ctx.fillText(d.label,pos[0],pos[1]); });
    ctx.textBaseline="alphabetic";

    ctx.restore();}};
  return {type:"bubble",data:{datasets:ds},plugins:[marks],options:{maintainAspectRatio:false,
    plugins:{legend:{position:"bottom",labels:{boxWidth:12,usePointStyle:true}},
      tooltip:{callbacks:{label:c=>`${c.dataset.label}: ${o.x} ${fx(c.raw.x)}, ${o.y} ${fmt(c.raw.y)}, капитализация ${fmt(c.raw.cap)} млрд ₽`}}},
    scales:{x:{min:x0,max:x1,title:{display:true,text:o.x},grid:{color:"#E2E8F0"},ticks:o.xPct?{callback:v=>nf(1).format(v*100)+"%"}:{}},
            y:{min:!o.compact&&Math.min(...ys)>=0?0:y0,max:y1,title:{display:true,text:o.y},grid:{color:c=>c.tick.value===0?"#0F2042":"#E2E8F0"}}}}};
}
function renderSectorFin(secId,S,A,app,btns,c,up){
  const pos=v=>isNum(v)&&v>0?v:null, cc=(co,cl)=>co.noAvg?"":cl;
  const body=A.rows.map(({c:co,s})=>`<tr class="link" onclick="location.hash='${secId}-${co.id}'"><td>${esc(co.short)} <small style="color:var(--muted)">${co.ticker}</small>${co.noAvg?' <small style="color:var(--muted)">*</small>':""}</td>
    <td>${fmt(s.cap)}</td><td>${rub(s.price)}</td><td class="${cc(co,c(s.roe,A.roe,1))}">${fmt(s.roe,"pct")}</td>
    <td class="${cc(co,c(pos(s.pe),A.pe,-1))}">${pos(s.pe)!=null?fmt(s.pe):"—"}</td><td class="${cc(co,c(pos(s.pb),A.pb,-1))}">${pos(s.pb)!=null?fmt(s.pb):"—"}</td>
    <td class="${cc(co,c(s.dy,A.dy,1))}">${fmt(s.dy,"pct")}</td><td>${rub(s.fair)}${s.fairSpec&&S.companies.find(x=>x.id===co.id).fair.mode==="nav"?' <small style="color:var(--muted)">по активам</small>':""}</td><td>${up(s.up)}</td></tr>`).join("");
  app.innerHTML=`<div class="crumbs"><a href="#sectors">Отрасли</a> / ${esc(S.name)}</div>
    <h1>${esc(S.name)}</h1><p class="sub">МСФО · LTM — последние 12 месяцев · суммы в млрд ₽${A.noAvg.length?` · средние без ${A.noAvg.join(", ")}`:""}</p>
    <div class="tiles">
      <div class="tile"><span>Средний P/E</span><b>${fmt(A.pe)}</b></div>
      <div class="tile"><span>Средний P/B</span><b>${fmt(A.pb)}</b></div>
      <div class="tile"><span>Средний ROE</span><b>${fmt(A.roe,"pct")}</b></div>
      <div class="tile"><span>Средняя див. доходность</span><b>${fmt(A.dy,"pct")}</b></div>
    </div>
    <h2>Компании</h2><div class="bankbtns">${btns}</div>
    <h2>Сравнение компаний</h2>
    <div class="tbl compact wrapth"><table><thead><tr><th>Компания</th><th>Капитализация, млрд ₽</th><th>Цена акции</th><th>ROE</th><th>P/E</th><th>P/B</th><th>Див. доходность</th><th>Справедливая стоимость</th><th>Апсайд к справедливой</th></tr></thead><tbody>${body}
      <tr class="total"><td>Среднее${A.noAvg.length?" *":""}</td><td></td><td></td><td>${fmt(A.roe,"pct")}</td><td>${fmt(A.pe)}</td><td>${fmt(A.pb)}</td><td>${fmt(A.dy,"pct")}</td><td></td><td></td></tr></tbody></table></div>
    <div class="legend2"><span><i style="background:#DCFCE7"></i>лучше среднего: ROE и дивиденды выше, мультипликаторы ниже</span><span><i style="background:#FEE2E2"></i>хуже среднего</span></div>
    ${A.noAvg.length?`<p class="note">* ${A.noAvg.join(", ")} — холдинг с отрицательным капиталом и убытком: P/E и P/B не имеют смысла, оценка — по стоимости активов. В средние не входит.</p>`:""}
    <h2>Оценка компаний: P/B и ROE (LTM)</h2>
    <div class="card zoomcard">${zoomBtn()}<div class="chart-wrap" style="height:420px"><canvas id="ipa-bub"></canvas></div>
      <p class="note" style="margin:10px 0 0">Размер кружка — капитализация. Пунктир — средние по отрасли. Жирная линия — P/B = 1. Правее и ниже — выше рентабельность капитала при более низкой оценке.</p></div>`;
  const cfg=big=>bubble(A.rows.filter(x=>!x.c.noAvg).map(x=>({name:x.c.short,x:x.s.roe,y:x.s.pb,cap:x.s.cap})), A.roe, A.pb, {x:"ROE",y:"P/B",xPct:true,padX:0.03,padY:0.3,step:0.05,refY:1,refLabel:"P/B = 1",big});
  if(window.Chart){ Chart.defaults.font.family="Manrope"; Chart.defaults.color="#475569"; charts.push(new Chart(document.getElementById("ipa-bub"),cfg(false)));
    app.querySelector(".zoombtn").onclick=()=>openZoom(`${S.name}: P/B и ROE (LTM)`, cfg); }
}
const COMP_CHARTS_FIN=[
  {id:"np",t:"Чистая прибыль, млрд ₽"},
  {id:"cash",t:"Денежные потоки, прибыль и дивиденды, млрд ₽"},
  {id:"roe",t:"ROE"},
  {id:"multf",t:"P/E и P/BV"}];
const COMP_CHARTS=[
  {id:"fin",t:"Выручка, EBITDA и чистая прибыль, млрд ₽ и темпы роста"},
  {id:"cash",t:"Денежные потоки, прибыль и дивиденды, млрд ₽"},
  {id:"mrg",t:"Рентабельность: EBITDA, операционная, чистая"},
  {id:"debt",t:"Чистый долг, млрд ₽ и Долг/EBITDA"},
  {id:"fcf",t:"FCF и дивиденды, млрд ₽"},
  {id:"mult",t:"P/E и EV/EBITDA"}];
// столбцы + линии темпов роста (из строки «темпы роста» под показателем) с аккуратными подписями
function barsGrowth(p,idx,specs){
  const labels=idx.map(i=>p.cols[i].label), flat=p.blocks.flatMap(x=>x.rows);
  const rowOf=re=>findRow(p,re), grOf=r=>{const k=flat.indexOf(r), t=flat[k+1]; return t&&/^темп/i.test(t.label)?t:null;};
  const ds=[], gds=[];
  specs.forEach(sp=>{ const r=rowOf(sp.re); if(!r) return; const t=grOf(r);
    ds.push({label:sp.label,data:idx.map(i=>isNum(r.vals[i])?r.vals[i]:null),backgroundColor:sp.color,borderRadius:3,maxBarThickness:26});
    gds.push({type:"line",label:"Рост: "+sp.label.toLowerCase(),data:idx.map(i=>t&&isNum(t.vals[i])&&isNum(r.vals[i])?t.vals[i]:null),yAxisID:"y1",borderColor:sp.line,backgroundColor:"#FFFFFF",borderWidth:1.5,borderDash:sp.dash||[],pointRadius:2.5,pointBorderWidth:1.5,tension:.25,spanGaps:true,_g:true,order:-1}); });
  // убрать периоды без данных по всем столбцам
  const keep=labels.map((_,j)=>ds.some(d=>isNum(d.data[j])));
  const f=a=>a.filter((_,j)=>keep[j]); ds.forEach(d=>d.data=f(d.data)); gds.forEach(d=>d.data=f(d.data));
  const L=f(labels), bars=ds.flatMap(d=>d.data).filter(isNum), gs=gds.flatMap(d=>d.data).filter(isNum);
  const bmax=Math.max(...bars,0), gmin=gs.length?Math.min(...gs):0, gmax=gs.length?Math.max(...gs):0.1, gr_=Math.max(gmax-gmin,0.1);
  return {type:"bar",data:{labels:L,datasets:ds.concat(gds)},options:{maintainAspectRatio:false,
    plugins:{legend:{position:"bottom",labels:{boxWidth:10,font:{size:11}}},tooltip:{callbacks:{label:c=>c.dataset._g?`${c.dataset.label}: ${nf(0).format(c.parsed.y*100)}%`:`${c.dataset.label}: ${fmt(c.parsed.y)} млрд ₽`}}},
    scales:{x:{grid:{display:false},ticks:{font:{size:11},maxRotation:0,autoSkip:true}},
      y:{min:0,max:bmax*1.75,grid:{color:c=>c.tick&&c.tick.value>bmax*1.12?"rgba(0,0,0,0)":"#E2E8F0"},ticks:{callback:v=>v>bmax*1.12?"":nf(0).format(v)}},
      y1:{position:"right",min:gmin-gr_*1.35,max:gmax+gr_*0.18,grid:{display:false},ticks:{display:false}}}},
    plugins:[{id:"glabels2",afterDatasetsDraw(ch){const ctx=ch.ctx, used=[]; ctx.save(); ctx.font="600 10px Manrope, Arial"; ctx.textAlign="center"; ctx.lineWidth=3; ctx.strokeStyle="rgba(255,255,255,.95)";
      ch.data.datasets.forEach((d,di)=>{ if(!d._g||!ch.isDatasetVisible(di)) return; ch.getDatasetMeta(di).data.forEach((pt,k)=>{ const v=d.data[k]; if(!isNum(v)) return;
        const t=(Math.round(v*100)===0?"0":nf(0).format(v*100))+"%", w=ctx.measureText(t).width;
        const hit=y=>used.some(u=>Math.abs(u.x-pt.x)<(u.w+w)/2+2&&Math.abs(u.y-y)<11);
        const cand=[pt.y-7,pt.y+15,pt.y-18,pt.y+26,pt.y-29,pt.y+37]; let y=cand.find(c=>!hit(c)); if(y==null) y=cand[0];
        used.push({x:pt.x,y,w}); ctx.fillStyle=d.borderColor; ctx.strokeText(t,pt.x,y); ctx.fillText(t,pt.x,y); }); }); ctx.restore(); }}]};
}
function mdmgActivityChart(p, kind){
  const specs = {
    mdmgVisits: ["Амбулаторные посещения", "Амбулаторные посещения"],
    mdmgBirths: ["Количество родов", "Роды"],
    mdmgIvf: ["Количество ЭКО", "Эко"],
    mdmgBeds: ["Койко-дни", "Койко-дни"]
  };
  const [volumeLabel, checkLabel] = specs[kind];
  const rows = p.activityGrid || [];
  const checkStart = rows.findIndex(row => /^средний чек/i.test(String(row[0])));
  const volume = rows.slice(0, checkStart).find(row => norm(row[0]) === norm(volumeLabel));
  const check = rows.slice(checkStart + 1).find(row => norm(row[0]) === norm(checkLabel));
  const periods = p.cols.map(column => ({column, index: column.c}))
    .filter(({column, index}) => column.kind === "year" && isNum(volume?.[index]) && isNum(check?.[index]));
  return {
    type: "bar",
    data: {
      labels: periods.map(({column}) => column.label),
      datasets: [
        {label: volumeLabel, data: periods.map(({index}) => volume[index]), backgroundColor: "#2563EB", borderRadius: 4, yAxisID: "y", order: 2},
        {type: "line", label: "Средний чек", data: periods.map(({index}) => check[index]), borderColor: "#4A9B18", backgroundColor: "#4A9B18", yAxisID: "y1", order: 1}
      ]
    },
    options: {
      maintainAspectRatio: false,
      interaction: {mode: "index", intersect: false},
      plugins: {legend: {position: "bottom"}, tooltip: {callbacks: {
        label: item => item.dataset.label + ": " + nf(item.datasetIndex ? 2 : 0).format(item.parsed.y) + (item.datasetIndex ? " тыс. ₽" : "")
      }}},
      scales: {
        x: {grid: {display: false}},
        y: {beginAtZero: true, title: {display: true, text: "Количество"}},
        y1: {beginAtZero: true, position: "right", grid: {drawOnChartArea: false}, title: {display: true, text: "Средний чек, тыс. ₽"}}
      }
    }
  };
}

function compChart(p,kind,unit="млрд ₽"){
  if(kind.startsWith("mdmg")) return mdmgActivityChart(p,kind);
  if(kind==="lpY"||kind==="lpQ"){ const idx=p.cols.map((c,i)=>i).filter(i=>kind==="lpY"?(p.cols[i].kind==="year"||p.cols[i].kind==="ltm"):p.cols[i].kind==="q");
    return barsGrowth(p,idx,[{label:"Новый бизнес",re:/^новый бизнес/i,color:"#1F5CFF",line:"#1F5CFF"},{label:"Лизинговый портфель",re:/^лизинговый портфель/i,color:"#0F2042",line:"#0F2042",dash:[4,3]}]); }
  const yi=p.cols.map((c,i)=>i).filter(i=>p.cols[i].kind==="year"||p.cols[i].kind==="ltm"), labels=yi.map(i=>p.cols[i].label);
  const ser=re=>{const r=findRow(p,re); return yi.map(i=>r&&isNum(r.vals[i])?r.vals[i]:null)};
  const mser=re=>{const r=p.mult.find(m=>re.test(norm(m.label))); return yi.map(i=>r&&isNum(r.vals[i])&&Math.abs(r.vals[i])<60?r.vals[i]:null)};
  const grid={color:"#E2E8F0"}, legend={position:"bottom",labels:{boxWidth:12}}, pctT={callback:v=>nf(0).format(v*100)+"%"};
  const bar=(l,d,i)=>({label:l,data:d,backgroundColor:PAL[i],borderRadius:4}), line=(l,d,i,ax)=>({type:"line",label:l,data:d,borderColor:PAL[i],backgroundColor:PAL[i],tension:.3,spanGaps:true,pointRadius:3,yAxisID:ax||"y"});
  const base=(type,ds,pct,y1)=>({type,data:{labels,datasets:ds},options:{maintainAspectRatio:false,plugins:{legend,tooltip:pct?{callbacks:{label:c=>c.dataset.label+": "+fmt(c.parsed.y,"pct")}}:{}},
    scales:Object.assign({x:{grid:{display:false}},y:{grid,ticks:pct?pctT:{}}}, y1?{y1:{position:"right",grid:{display:false}}}:{})}});
  if(kind==="fin"){
    // темпы роста год к году (для LTM — из строки «темпы роста» таблицы); при убытке рост не считаем
    const flat=p.blocks.flatMap(x=>x.rows);
    const gr=re=>{const r=findRow(p,re); if(!r) return yi.map(()=>null); const k=flat.indexOf(r), tr=flat[k+1]&&/^темп/i.test(flat[k+1].label)?flat[k+1]:null;
      return yi.map((i,j)=>{ const v=r.vals[i]; if(!isNum(v)||v<=0) return null;
        if(p.cols[i].kind==="ltm") return tr&&isNum(tr.vals[i])?tr.vals[i]:null;
        const pv=j>0?r.vals[yi[j-1]]:null; return isNum(pv)&&pv>0&&p.cols[yi[j-1]].kind==="year"? v/pv-1 : null; }); };
    const GC=["#1F5CFF","#0F2042","#64748B"];
    const gl=(l,d,i)=>({type:"line",label:l,data:d,yAxisID:"y1",borderColor:GC[i],backgroundColor:"#FFFFFF",borderWidth:1.5,borderDash:i===2?[4,3]:[],pointRadius:2.5,pointBorderWidth:1.5,tension:.25,spanGaps:true,_g:true,order:-1});
    const reR=p.retail?/^выручка(,|$)/i:p.isMedicine?/^(выручка|структура выручки)/i:/^выручка/i, reE=p.oibda?/^oibda/i:/^(скорр\.?\s*)?ebitda/i, reN=/^чистая прибыль/i;
    const cfg=base("bar",[bar("Выручка",ser(reR),0),bar(p.oibda?"OIBDA":"EBITDA",ser(reE),1),bar("Чистая прибыль",ser(reN),2),
      gl("Рост выручки",gr(reR),0),gl(p.oibda?"Рост OIBDA":"Рост EBITDA",gr(reE),1),gl("Рост прибыли",gr(reN),2)],false,true);
    // столбцы — в нижней части, линии роста — в верхней, чтобы не налезали
    const bars=cfg.data.datasets.filter(d=>!d._g).flatMap(d=>d.data).filter(isNum), gs=cfg.data.datasets.filter(d=>d._g).flatMap(d=>d.data).filter(isNum);
    if(bars.length){ const bmax=Math.max(...bars,0), bmin=Math.min(...bars,0); cfg.options.scales.y.max=bmax*1.75; if(bmin<0) cfg.options.scales.y.min=bmin*1.15;
      cfg.options.scales.y.ticks={callback:(v,i,t)=>(v>bmax*1.12||(bmin<0&&i===0))?"":nf(0).format(v)};
      cfg.options.scales.y.grid={color:c=>c.tick&&c.tick.value>bmax*1.12?"rgba(0,0,0,0)":"#E2E8F0"}; }
    const gmin=gs.length?Math.min(...gs):0, gmax=gs.length?Math.max(...gs):0.1, gr_=Math.max(gmax-gmin,0.1);
    cfg.options.scales.y1={position:"right",min:gmin-gr_*1.35,max:gmax+gr_*0.18,grid:{display:false},ticks:{display:false}};
    cfg.options.plugins.tooltip={callbacks:{label:c=>c.dataset._g?`${c.dataset.label}: ${nf(0).format(c.parsed.y*100)}%`:`${c.dataset.label}: ${fmt(c.parsed.y)} ${unit}`}};
    cfg.options.plugins.legend={position:"bottom",labels:{boxWidth:10,font:{size:11}}};
    cfg.plugins=[{id:"glabels",afterDatasetsDraw(ch){const ctx=ch.ctx, used=[]; ctx.save(); ctx.font="600 10px Manrope, Arial"; ctx.textAlign="center"; ctx.lineWidth=3; ctx.strokeStyle="rgba(255,255,255,.95)";
      ch.data.datasets.forEach((d,di)=>{ if(!d._g||!ch.isDatasetVisible(di)) return; ch.getDatasetMeta(di).data.forEach((pt,k)=>{ const v=d.data[k]; if(!isNum(v)) return;
        const t=(Math.round(v*100)===0?"0":nf(0).format(v*100))+"%", w=ctx.measureText(t).width;
        const hit=y=>used.some(u=>Math.abs(u.x-pt.x)<(u.w+w)/2+2&&Math.abs(u.y-y)<11);
        const cand=[pt.y-7,pt.y+15,pt.y-18,pt.y+26,pt.y-29,pt.y+37]; let y=cand.find(c=>!hit(c)); if(y==null) y=cand[0];
        used.push({x:pt.x,y,w}); ctx.fillStyle=d.borderColor; ctx.strokeText(t,pt.x,y); ctx.fillText(t,pt.x,y); }); }); ctx.restore(); }}];
    return cfg; }
  if(kind==="mrg") return base("line",[line(p.oibda?"OIBDA":"EBITDA",ser(p.oibda?/^рентабельность oibda/i:/^рентабельность ebitda/i),0),line("Операционная",ser(/^рентабельность операционной/i),1),line("Чистая",ser(/^рентабельность чистой/i),2)],true);
  if(kind==="debt") return base("bar",[bar("Чистый долг",ser(/^чистый долг/i),0),line(p.oibda?"Долг/OIBDA":"Долг/EBITDA",mser(p.oibda?/^долг\/oibda$/:/^долг\/ebitda$/),1,"y1")],false,true);
  if(kind==="cash"){ const neg=a=>a.map(v=>isNum(v)?-Math.abs(v):null), cb=(l,d,c)=>({label:l,data:d,backgroundColor:c,borderRadius:3,maxBarThickness:22});
    const cfg=base("bar",[cb("Операционный денежный поток",ser(/^операционный денежный поток/i),"#F2B33D"),cb("Свободный денежный поток (FCF)",ser(/^fcf/i),"#1F5CFF"),
      cb("Чистая прибыль",ser(/^чистая прибыль/i),"#15803D"),cb("Выплаченные дивиденды",neg(ser(/^дивиденды всего/i)),"#7C3AED")]);
    cfg.options.scales.y.grid={color:c=>c.tick.value===0?"#0F2042":"#E2E8F0"}; return cfg; }
  if(kind==="np") return base("bar",[bar("Чистая прибыль",ser(/^чистая прибыль/i),0)]);
  if(kind==="roe") return base("line",[line("ROE",mser(/^roe$/),0)],true);
  if(kind==="multf") return base("line",[line("P/E",mser(/^p\/e$/),0),line("P/BV",mser(/^p\/bv?$/),1)]);
  if(kind==="fcf") return base("bar",[bar("FCF",ser(/^fcf/i),0),bar("Дивиденды",ser(/^дивиденды всего/i),1)]);
  return base("line",[line("P/E",mser(/^p\/e$/),0),line(p.oibda?"EV/OIBDA":"EV/EBITDA",mser(p.oibda?/^ev\/oibda$/:/^ev\/ebitda$/),1)]);
}
// Цели в рублях на акцию, декабрь 2026. Пропуски и пересмотр не показываем.
const brokers27=["Альфа","ПСБ","Синара","БКС","ТБИ","АТОН","ВТБ","Финам"];
const targets27={
  SNGSP:[null,50,36,59,41,null,null,null],
  LKOH:[6515,7500,6600,6600,6500,7500,null,6050],
  ROSN:[479,500,525,430,390,450,null,460.8],
  SIBN:[581,615,595,550,560,650,null,510],
  NVTK:[null,1450,1400,1200,1390,1350,1351,null],
  GAZP:[null,150,135,110,120,132,168,160.5],
  TATN:[714,747,660,690,720,750,null,null],
  NLMK:[100,109,69,80,74,100,null,74.1],
  GMKN:[165,142,129,140,127,140,169.6,112.9],
  CHMF:[809,940,728,760,650,800,null,844],
  RUAL:[36,40,25,23,23,30,null,32.3],
  TRMK:[78,null,79,77,null,70,null,null],
  MAGN:[28,36,23,25,23,30,null,20.8],
  BSPB:[290,340,330,280,null,256,null,null],
  VTBR:[80,113,80,70,null,60,null,null],
  MOEX:[175,250,219,180,null,190,212.6,223.4],
  SBER:[390,420,380,360,388,380,null,399],
  RENI:[null,null,97,null,null,85,null,99.5],
  SVCB:[19.5,18,null,15,null,15,null,null],
  T:[410,400,420,390,436,450,null,375],
  DOMRF:[3150,null,null,2600,2950,2600,3078.3,2592],
  X5:[3100,3200,3000,2700,2300,2500,null,2510],
  LENT:[2500,2450,2130,null,2100,2540,null,null],
  MGNT:[3300,2200,1800,2100,1930,2000,null,null],
  HNFG:[null,null,460,340,340,340,null,null],
  MTSS:[300,245,250,220,null,220,null,214.21],
  RTKM:[71,70,88,60,null,65,null,75.28],
  CNRU:[820,993,1040,null,null,null,null,null],
  SMLT:[null,null,280,240,null,null,null,null],
  GLRX:[70,null,null,null,62,85,null,null],
  LSRG:[null,null,600,null,null,null,null,null]
};
function brokerForecast27(ticker,price){
  const targets=targets27[ticker];
  if(!targets?.some(isNum)) return "";
  const money=n=>n.toLocaleString("ru-RU",{maximumFractionDigits:2})+" ₽";
  const valid=isNum(price)&&price>0;
  const rows=targets.map((target,i)=>isNum(target)?
    `<tr><td>${brokers27[i]}</td><td>${valid?money(price):"н/д"}</td><td><b>${money(target)}</b></td><td>${valid?pctBadge(target/price-1):"н/д"}</td></tr>`:"").join("");
  const notes=["Оценки на декабрь 2026 года.",targets[5]&&"АТОН — сценарий 1 на 12 месяцев.",targets[6]&&"ВТБ — из топ-10 на 2027 год.",targets[7]&&"Финам — обзоры за октябрь–декабрь 2026 года."];
  return `<h2>Прогноз брокеров на 2027 год</h2>
    <div class="tbl compact wrapth" style="overflow-x:auto"><table><thead><tr><th>Брокер</th><th>Текущая цена</th><th>Целевая цена</th><th>Апсайд</th></tr></thead><tbody>${rows}</tbody></table></div>
    <p class="note">${notes.filter(Boolean).join(" ")}</p>`;
}

function renderSurgutPref(){
  const d=D.sectors.oilgas?.surgutPref;
  if(!d) return renderSector("oilgas");
  const amount=v=>isNum(v)?nf(2).format(v)+" ₽":"н/д";
  const span=(values,format)=>[Math.min(...values),Math.max(...values)].map(format).join(" – ");
  const tile=(title,value)=>`<div class="tile"><span>${title}</span><b>${value}</b></div>`;
  const table=(title,headers,rows)=>`<div class="tbl compact wrapth"><table><thead><tr><th>${title}</th>${headers.map(h=>`<th>${esc(h)}</th>`).join("")}</tr></thead><tbody>${rows.map(([label,values,show=v=>fmt(v)])=>`<tr><td>${label}</td>${values.map(v=>`<td>${show(v)}</td>`).join("")}</tr>`).join("")}</tbody></table></div>`;
  const percent=v=>fmt(v,"pct");
  document.getElementById("ipa-app").innerHTML=`<div class="crumbs"><a href="#sectors">Отрасли</a> / <a href="#oilgas">Нефтегаз</a> / Сургутнефтегаз, ап</div>
    <h1>Сургутнефтегаз, ап <small class="ticker">SNGSP</small></h1>
    <p class="sub">Привилегированные акции · прогноз по итогам 2026 года</p>
    <div class="tiles">${tile("Текущая цена",amount(d.price))}${tile("Дивиденд на акцию",span(d.dividend,amount))}${tile("Див. доходность",span(d.yields,percent))}${tile("Целевая цена",span(d.targets,amount))}</div>
    <h2>Пять сценариев дивиденда</h2>
    ${table("Курс доллара, ₽",d.rates,[["Операционная прибыль, млрд ₽",d.operating],["Проценты к получению, млрд ₽",d.interest],["Курсовая разница, млрд ₽",d.fx],["Чистая прибыль, млрд ₽",d.profit],["Дивиденд на акцию",d.dividend,amount],["Див. доходность",d.yields,percent],["Целевая цена",d.targets,amount],["Апсайд",d.upside,pctBadge]])}
    <p class="note">Целевая цена рассчитана при требуемой дивидендной доходности ${percent(d.required)}. В модели проценты начисляются только на рублёвую часть денежных средств.</p>
    <h2>Операционные показатели</h2>
    ${table("Показатель",d.years,[["Добыча, млн т",d.history[0]],["Переработка, млн т",d.history[1]],["Доля переработки",d.history[2],percent],["CAPEX, млрд ₽",d.history[3]]])}
    <p class="note">Прогноз выручки за 2026 год — ${fmt(d.revenue)} млрд ₽.</p>
    ${brokerForecast27("SNGSP",d.price)}`;
}

function renderCompany(secId,co){
  const S=SECTORS[secId], s=compSummary(secId,co), app=document.getElementById("ipa-app");
  if(!s){app.innerHTML=`<p>Лист «${esc(co.sheet)}» не найден.</p>`;return}
  if(co.id==="mdmg"){for(const col of s.p.cols){if(col.kind==="fc" && col.label.length>25) col.label=col.label.includes("верхней")?"2026П · верхняя граница":"2026П · посещения";} }
  const p=s.p, club=co.review||CLUB_URL||"#"; let mode="year"; const fin=S.kind==="fin", CH=(co.extraCharts||[]).concat(fin?COMP_CHARTS_FIN:COMP_CHARTS), defs=co.defaultCharts||(fin?["np","cash"]:["fin","mrg"]);
  p.compactLabels=co.compactLabels;
  p.isAlrosa=secId==="nonferrous"&&co.id==="alrs";
  p.consumer=["consumer","retail"].includes(secId);
  app.innerHTML=`<div class="crumbs"><a href="#sectors">Отрасли</a> / <a href="#${secId}">${esc(S.name)}</a> / ${esc(co.short)}</div>
    <h1>${esc(co.short)} <span class="go" style="font-size:14px;vertical-align:middle">${co.ticker}</span></h1>
    <p class="sub">МСФО · суммы в ${co.unit||"млрд ₽"} · LTM — последние 12 месяцев</p>
    ${co.banner?`<div class="card notebar"><b>Важно:</b> ${esc(co.banner)}</div>`:""}
    <div class="bankbtns" style="margin-bottom:6px">${S.companies.map(x=>`<a class="btn" style="${x===co?"border-color:#1F5CFF;background:#F1F5FF":""}" href="#${secId}-${x.id}">${esc(x.short)}</a>`).join("")}</div>
    <div class="tiles">
      ${co.unlisted?"":`<div class="tile"><span>Цена акции (ао)</span><b>${rub(s.price)}</b></div>`}
      ${co.preferred?`<div class="tile"><span>Цена акции (ап)</span><b>${rub(s.pricePref)}</b></div>`:""}
      <div class="tile"><span>Капитализация, млрд${(secId==="medicine"||secId==="nonferrous")?" ₽":""}</span><b>${fmt(s.cap)}</b></div>
      <div class="tile"><span>P/E LTM</span><b>${isNum(s.pe)&&s.pe<=0?'<span style="color:var(--muted);font-size:.8em">убыток</span>':fmt(s.pe)}</b></div>
      ${fin?`<div class="tile"><span>P/BV LTM</span><b>${fmt(s.pb)}</b></div><div class="tile"><span>ROE LTM</span><b>${fmt(s.roe,"pct")}</b></div>`
         :`<div class="tile"><span>EV/${co.oibda?"OIBDA":"EBITDA"} LTM</span><b>${fmt(s.evE)}</b></div><div class="tile"><span>Долг/${co.oibda?"OIBDA":"EBITDA"} LTM</span><b>${fmt(s.debtE)}</b></div>`}
      <div class="tile"><span>${s.dyFc?"Див. доходность (прогноз)":"Див. доходность 12 мес"}</span><b>${(["fertilizers","pharma","industry","metals","consumer","oilgas","nonferrous","retail"].includes(secId)||p.isMedicine&&s.dyFc)&&!isNum(s.dy)?"н/д":fmt(s.dy,"pct")}</b>${s.dy4?`<small style="display:block;color:var(--muted);font-size:12px;margin-top:4px">выплаты за 4 квартала: ${rub(s.dps)}</small>`:""}${s.dyFc&&(!["fertilizers","pharma","industry","medicine","metals","oilgas","retail"].includes(secId)||isNum(s.dps))?`<small style="display:block;color:var(--muted);font-size:12px;margin-top:4px">дивиденд ${rub(s.dps,["grids","power"].includes(secId))}${(()=>{if(secId==="retail") return " за 2026 г."; const m=String(p.cols.find(x=>x.kind==="fc")?.label||"").match(/(\d{2,4})/); return m?" за "+(m[1].length===2?"20"+m[1]:m[1])+" г.":""})()}</small>`:""}${co.id==="mrkc"&&s.dividendNote?`<small style="display:block;color:var(--sec);font-size:12px;margin-top:8px;line-height:1.35">${esc(s.dividendNote)}</small>`:""}</div>
      ${co.preferred?`<div class="tile"><span>Див. доходность (ап, прогноз)</span><b>${isNum(s.dyPref)?fmt(s.dyPref,"pct"):"н/д"}</b>${isNum(s.dpsPref)?`<small style="display:block;color:var(--muted);font-size:12px;margin-top:4px">дивиденд ${rub(s.dpsPref)}</small>`:""}</div>`:""}
      ${(["medicine","fertilizers","metals"].includes(secId)||["pharma","consumer","oilgas","nonferrous","grids","power","construction","retail"].includes(secId)&&!co.unlisted)?`<div class="tile"><span>Целевая цена</span><b>${secId==="retail"&&!isNum(s.fair)?"н/д":s.listingNote?esc(s.listingNote):rub(s.fair,["grids","power"].includes(secId))}</b></div>`:""}<div class="tile hl"><span>Апсайд к справедливой</span><b>${secId==="construction"?"0%":isNum(s.up)&&s.up>-0.999?(s.up>=0?"+":"")+nf(1).format(s.up*100)+"%":"н/д"}</b><a href="${club}" target="_blank" rel="noopener">Обзор в Клубе →</a></div>
    </div>
    ${s.dividendNote&&co.id!=="mrkc"?`<p class="note">Прогноз дивидендов: ${esc(s.dividendNote)}</p>`:""}
    <div class="card clubbar"><div><b style="font-size:16px">Разбор ${esc(co.short)} в клубе Инвест Привет+</b><div class="note" style="margin:4px 0 0">Почему такая справедливая стоимость, риски и что делать с акцией.</div></div><a class="btn lime" href="${club}" target="_blank" rel="noopener">Обзор в Клубе →</a></div>
    <h2>Динамика</h2>
    <div class="charts">${[0,1].map(k=>`<div class="card"><select class="csel" id="ipa-sel${k}">${CH.map(c=>`<option value="${c.id}"${c.id===defs[k]?" selected":""}>${co.unit?c.t.replace("млрд ₽",co.unit):c.t}</option>`).join("")}</select><div class="chart-wrap"><canvas id="ipa-c${k}"></canvas></div></div>`).join("")}</div>
    <div class="sec-head"><h2>Финансовые показатели</h2><div class="toggle" id="ipa-tg"><button data-m="year" class="on">Годы</button><button data-m="q">${co.preferred||secId==="industry"?"Кварталы / полугодия":"Кварталы"}</button><button data-m="all">Все</button></div></div>
    <div id="ipa-fin"></div><h2>Мультипликаторы</h2><div id="ipa-mult"></div>
    ${!co.unlisted&&(p.fc.length||!s.nav)?`<h2>Мультипликаторный прогноз</h2>${co.fcNote?`<div class="card notebar"><b>Почему только EV/EBITDA.</b> ${esc(co.fcNote)}</div>`:""}${fcHTML(co.fcOnly?{...p,fc:p.fc.filter(b=>co.fcOnly.includes(norm(b.method)))}:p,s.price,s)}${(co.targetNote||s.targetNote)?`<p class="note"${["oilgas","nonferrous"].includes(secId)?' style="white-space:pre-line"':""}>${["oilgas","nonferrous","grids","power","construction","retail"].includes(secId)?"<strong>Комментарий</strong><br>":""}${esc(co.targetNote||s.targetNote)}</p>`:""}`:""}${s.nav?navHTML(s):""}${brokerForecast27(co.ticker,s.price)}`;
  const draw=()=>{document.getElementById("ipa-fin").innerHTML=tableHTML(p,mode);document.getElementById("ipa-mult").innerHTML=multHTML(p,mode);if(co.id==="mdmg")app.querySelectorAll("td:first-child,th").forEach(el=>{el.style.whiteSpace="normal";el.style.maxWidth=el.cellIndex===0?"220px":"100px";});}; draw();
  document.getElementById("ipa-tg").onclick=e=>{const x=e.target.closest("button"); if(!x) return; mode=x.dataset.m; [...e.currentTarget.children].forEach(y=>y.classList.toggle("on",y===x)); draw();};
  if(window.Chart){ Chart.defaults.font.family="Manrope"; Chart.defaults.color="#475569";
    [0,1].forEach(k=>{const sel=document.getElementById("ipa-sel"+k); let ch=null; const go=()=>{if(ch){ch.destroy();charts.splice(charts.indexOf(ch),1)} ch=new Chart(document.getElementById("ipa-c"+k),compChart(p,sel.value,co.unit)); charts.push(ch)}; sel.onchange=go; go();}); }
}

/* ---------- страница «Отрасли» ---------- */
function renderSectors(){
  const A=bankAverages();
  const rows=(D.catalog?.sectors||[]).map(s=>{
    const on=s.active&&(s.id==="banks"||SECTORS[s.id]);
    if(s.id!=="banks"&&SECTORS[s.id]){ const T=on?secAverages(s.id):null, w=(x,k)=>T&&isNum(x)?fmt(x,k):"—";
      return `<tr class="${on?"link":"off"}" ${on?`onclick="location.hash='${s.id}'"`:""}>
      <td>${esc(s.name)}${on?'<span class="go">открыть</span>':'<span class="soon">скоро</span>'}</td>
      <td>${T?(T.nAvg??T.n):"—"}</td><td>${w(T?.pe)}</td><td>${w(T?.pb)}</td><td>${SECTORS[s.id].kind==="fin"?'<span title="Для финансовых компаний не применимо">н/п</span>':w(T?.debtE)}</td><td>${w(T?.roe,"pct")}</td>
      <td>${SECTORS[s.id].kind==="fin"?'<span title="Для финансовых компаний не применимо">н/п</span>':w(T?.mOp,"pct")}</td><td>${SECTORS[s.id].kind==="fin"?'<span title="Для финансовых компаний не применимо">н/п</span>':w(T?.mNet,"pct")}</td><td>${w(T?.dy,"pct")}${["fertilizers","pharma","industry","metals","consumer","oilgas","nonferrous","grids","power","construction","retail"].includes(s.id)&&isNum(T?.dy)?' <small style="color:var(--muted)">(прогноз)</small>':""}</td></tr>`; }
    const a = s.id==="banks"? A : null;
    const na=`<span title="Для банков не применимо: у банков нет EBITDA и выручки в привычном смысле">н/п</span>`;
    const v=(x,k)=>a? (x===null? na : fmt(x,k)) : "—";
    return `<tr class="${on?"link":"off"}" ${on?`onclick="location.hash='${s.id}'"`:""}>
      <td>${esc(s.name)}${on?'<span class="go">открыть</span>':'<span class="soon">скоро</span>'}</td>
      <td>${a?a.n:"—"}</td><td>${v(a?.pe)}</td><td>${v(a?.pb)}</td><td>${v(a?null:undefined)}</td><td>${v(a?.roe,"pct")}</td>
      <td>${v(a?null:undefined)}</td><td>${v(a?null:undefined)}</td><td>${v(a?.dy,"pct")}</td></tr>`;}).join("");
  document.getElementById("ipa-app").innerHTML=`<div class="crumbs">Отрасли</div><h1>Отрасли</h1>
    <p class="sub">Средние показатели по отраслям российского рынка. Нажмите на активную отрасль, чтобы открыть компании.</p>
    <div class="tbl wrapth"><table><thead><tr><th>Отрасль</th><th>Компаний в среднем</th><th>P/E</th><th>P/B</th><th>Долг/EBITDA</th><th>ROE</th><th>Опер. рентабельность</th><th>Чистая рентабельность</th><th>Средняя див. доходность</th></tr></thead><tbody>${rows}</tbody></table></div>
    <p class="note">Банки: среднее по ${A?A.n:"—"} банкам без МКБ. Дивидендная доходность — дивиденды за 12 мес. на обыкновенную акцию к текущей цене. н/п — не применимо для банков.${(()=>{const T=D.sectors.telecom?secAverages("telecom"):null; return T&&T.pbOut.length?` Телекомы: ${T.pbOut.join(", ")} не участвует в среднем P/B и ROE — собственный капитал близок к нулю.`:""})()}</p>`;
}

/* ---------- банковский сектор ---------- */
function renderBanks(view, selBank){
  const A=bankAverages(), app=document.getElementById("ipa-app");
  app.innerHTML=`<div class="crumbs"><a href="#sectors">Отрасли</a> / Банковский сектор</div>
    <h1>Банковский сектор</h1><p class="sub">${A?A.n:""} банков в среднем · МКБ в среднем не участвует · суммы в млрд ₽</p>
    <div class="seg" style="flex-wrap:wrap" id="ipa-seg"><button data-v="overview" class="${view==="overview"?"on":""}">Обзор сектора</button><button data-v="rsbu" class="${view==="rsbu"?"on":""}">Ежемесячное РСБУ</button><button data-v="reserves" class="${view==="reserves"?"on":""}">Резервы/проблемка</button></div>
    <div id="ipa-bview"></div>`;
  document.getElementById("ipa-seg").onclick=e=>{const b=e.target.closest("button"); if(b) location.hash=b.dataset.v==="overview"?"banks":"banks-"+b.dataset.v;};
  const box=document.getElementById("ipa-bview");
  if(view==="rsbu") return renderRsbu(box, selBank);
  if(view==="reserves"){
    box.innerHTML=`<iframe src="https://erikjane.github.io/ip-banks/bank-reserves.html" title="Резервы и проблемные кредиты" sandbox="allow-scripts" style="display:block;width:100%;height:80vh;border:0;border-radius:16px"></iframe>`;
    return;
  }
  const btns=BANKS.map(b=>{const s=bankSummary(b); return `<a class="btn" href="#bank-${b.id}">${esc(b.short)} <small>${b.ticker}</small></a>`}).join("");
  box.innerHTML=`
    <div class="tiles">
      <div class="tile"><span>Средний P/E</span><b>${fmt(A?.pe)}</b></div>
      <div class="tile"><span>Средний P/B</span><b>${fmt(A?.pb)}</b></div>
      <div class="tile"><span>Средний ROE</span><b>${fmt(A?.roe,"pct")}</b></div>
      <div class="tile"><span>Средний ROA</span><b>${fmt(A?.roa,"pct")}</b></div>
      <div class="tile"><span>Средняя див. доходность</span><b>${fmt(A?.dy,"pct")}</b></div>
    </div>
    <h2>Банки</h2><div class="bankbtns">${btns}</div>
    <h2>Сравнение банков: маржа, риск, капитал</h2>${riskTable()}
    <h2>Мультипликаторы банков</h2>${multTableBanks(A)}
    <h2>Оценка банков: P/B и ROE (LTM)</h2>
    <div class="card zoomcard">${zoomBtn()}<div class="chart-wrap" style="height:440px"><canvas id="ipa-bub"></canvas></div>
      <p class="note" style="margin:10px 0 0">Размер кружка — капитализация. Пунктир — средние по сектору (без МКБ). Жирная линия — P/B = 1: ниже неё банк стоит дешевле своего капитала. Правее и ниже — выше рентабельность капитала при более низкой оценке.</p></div>`;
  if(window.Chart&&A){ Chart.defaults.font.family="Manrope"; Chart.defaults.color="#475569";
    const cfg=big=>bubble(A.rows.filter(r=>!r.avgRow&&!r.excluded).map(r=>({name:r.name,x:r.roe,y:r.pb,cap:r.cap})), A.roe, A.pb, {x:"ROE",y:"P/B",xPct:true,padX:0.02,padY:0.2,step:0.025,refY:1,refLabel:"P/B = 1",big});
    charts.push(new Chart(document.getElementById("ipa-bub"), cfg(false)));
    box.querySelector(".zoombtn").onclick=()=>openZoom("Банки: P/B и ROE (LTM)", cfg); }
}
function riskTable(){
  const g=D.sectors.banks?.sheets?.["риск"]; if(!g) return "";
  const h=g.findIndex(r=>String(r[1]??"").trim()==="Сбер"); if(h<0) return "";
  const names=g[h].slice(1).map(x=>String(x??"").trim()).filter(Boolean);
  const rows=[]; for(let r=h+1;r<g.length;r++){ const l=String(g[r][0]??"").trim(); if(!l||l.startsWith("@")) break; rows.push(r); }
  const cap=t=>/^[pр]\/[eеbв]$/i.test(t)?t.toUpperCase().replace("Р","P").replace("Е","E").replace("В","B"):t.charAt(0).toUpperCase()+t.slice(1);
  // направление: больше — лучше (+1) или меньше — лучше (-1)
  const dir=l=>/риск/i.test(l)?-1:/^[pр]\/[eеbв]/i.test(l)?-1:/маржа|рентаб|roe|норматив|достаточн/i.test(l)?1:0;
  const body=rows.map(r=>{const l=String(g[r][0]).trim(), pct=/маржа|риск|рентаб|норматив|достаточн/i.test(l), d=dir(l);
    const vals=names.map((n,i)=>g[r][i+1]), nums=vals.filter(isNum), avg=nums.length?nums.reduce((a,b)=>a+b,0)/nums.length:null;
    const cls=v=>!d||!isNum(v)||!isNum(avg)?"":(v-avg)*d>avg*0.03?"gd":(avg-v)*d>avg*0.03?"bd":"";
    return `<tr><td>${esc(cap(l))}</td>${vals.map(v=>`<td class="${cls(v)}">${fmt(v,pct?"pct":"")}</td>`).join("")}</tr>`}).join("");
  return `<div class="tbl compact"><table><thead><tr><th>Показатель</th>${names.map(n=>`<th>${esc(n)}</th>`).join("")}</tr></thead><tbody>${body}</tbody></table></div>
    <div class="legend2"><span><i style="background:#DCFCE7"></i>лучше среднего по банкам</span><span><i style="background:#FEE2E2"></i>хуже среднего</span><span>для P/E и P/B зелёный — дешевле среднего</span></div>`;
}
function multTableBanks(A){
  if(!A) return "";
  const c=(v,avg,d,r)=>r.excluded||!isNum(v)||!isNum(avg)?"":(v-avg)*d>Math.abs(avg)*0.03?"gd":(avg-v)*d>Math.abs(avg)*0.03?"bd":"";
  const b=A.rows.filter(r=>!r.avgRow).map(r=>`<tr class="${r.excluded?"off":""}"><td>${esc(r.name)}${r.excluded?'<span class="soon">не в среднем</span>':""}</td><td>${fmt(r.cap)}</td><td class="${c(r.roe,A.roe,1,r)}">${fmt(r.roe,"pct")}</td><td class="${c(r.roa,A.roa,1,r)}">${fmt(r.roa,"pct")}</td><td class="${c(r.pb,A.pb,-1,r)}">${fmt(r.pb)}</td><td class="${c(r.pe,A.pe,-1,r)}">${fmt(r.pe)}</td></tr>`).join("");
  return `<div class="tbl compact"><table><thead><tr><th>Банк</th><th>Капитализация, млрд ₽</th><th>ROE</th><th>ROA</th><th>P/B</th><th>P/E</th></tr></thead><tbody>${b}
    <tr class="total"><td>Среднее (без МКБ)</td><td></td><td>${fmt(A.roe,"pct")}</td><td>${fmt(A.roa,"pct")}</td><td>${fmt(A.pb)}</td><td>${fmt(A.pe)}</td></tr></tbody></table></div>
    <div class="legend2"><span><i style="background:#DCFCE7"></i>лучше среднего: ROE и ROA выше, P/B и P/E ниже (дешевле)</span><span><i style="background:#FEE2E2"></i>хуже среднего</span></div>`;
}

/* ---------- РСБУ ---------- */
const RSBU_NAMES={"Т-Банк":"Т-Технологии","ВБ Банк (Wildberries)":"ВБ Банк"};
function rsbuName(n){return RSBU_NAMES[n]||n}
// Отображаемые имена в таблицах (ключи листов не трогаем)
function renameCells(sec){ if(!sec||!sec.sheets) return; for(const k in sec.sheets){ for(const row of sec.sheets[k]||[]) if(Array.isArray(row)) for(let i=0;i<row.length;i++) if(typeof row[i]==="string"&&/^\s*Т-?\s?[Бб]анк\s*$/.test(row[i])) row[i]="Т-Технологии"; } }
function rsbuCard(r){
  if(!r) return "";
  const n1=v=>isNum(v)?nf(1).format(v):"—", n0=v=>isNum(v)?nf(0).format(v):"—", sg=v=>isNum(v)?(v>0?"+":"")+nf(1).format(v):"—";
  const up=v=>isNum(v)&&v>0;
  const items=[
    ["Прибыль с начала года", n0(r.profit_ytd)+" млрд ₽", r.s_profit,
      isNum(r.profit_ytd_yoy_pct)? `${up(r.profit_ytd_yoy_pct)?"Больше":"Меньше"}, чем год назад (${n0(r.profit_ytd_prev)} млрд ₽): ${sg(r.profit_ytd_yoy_pct)}%` : "Сравнить с прошлым годом нельзя"],
    ["ROE за 12 месяцев", n1(r.roe_ltm)+"%", r.s_roe,
      isNum(r.roe_ltm)? `На каждый рубль капитала банк заработал ${n0(r.roe_ltm)} копеек за год` : ""],
    ["Кредиты", n0(r.loans)+" млрд ₽", r.s_loans,
      isNum(r.loans_yoy_pct)? (r.s_loans==="жёлтый"? `Выросли на ${n1(r.loans_yoy_pct)}% за год — очень быстро, важно следить за качеством` : up(r.loans_yoy_pct)? `Основной бизнес растёт: +${n1(r.loans_yoy_pct)}% за год` : `Кредитный портфель сократился на ${n1(Math.abs(r.loans_yoy_pct))}% за год`) : ""],
    ["Доля просрочки", n1(r.overdue_pct)+"%", r.s_overdue,
      isNum(r.overdue_pct_chg_pp)? (r.overdue_pct_chg_pp>0? `Выросла с ${n1(r.overdue_pct_prev)}% до ${n1(r.overdue_pct)}% — заёмщики стали хуже платить` : `Снизилась с ${n1(r.overdue_pct_prev)}% до ${n1(r.overdue_pct)}% — заёмщики платят лучше`) : ""],
    ["Резервы к просрочке", n0(r.reserve_cover)+"%", r.s_cover,
      isNum(r.reserve_cover)? (r.reserve_cover>=100? "Плохие долги уже покрыты резервами с запасом" : "Резервов меньше, чем просрочки — возможны новые расходы") : ""],
    ["Вклады населения", n0(r.dep_retail)+" млрд ₽", r.s_deposits,
      isNum(r.dep_retail_yoy_pct)? (up(r.dep_retail_yoy_pct)? `Выросли на ${n1(r.dep_retail_yoy_pct)}% за год — люди доверяют банку` : `Уменьшились на ${n1(Math.abs(r.dep_retail_yoy_pct))}% за год — вклады уходят`) : ""],
    ["Достаточность капитала H1.0", n1(r.h1_0)+"%", r.s_h1,
      isNum(r.h1_0)? (r.h1_0>=12? "Запас капитала комфортный — есть из чего платить дивиденды" : r.h1_0<10? "Запас у самой границы — дивиденды могут урезать" : "Запас капитала умеренный") : ""]
  ];
  return `<div class="card rcard"><div class="top"><span class="light l-${LIGHT[r.light]||"s"}" style="width:16px;height:16px"></span><b>${esc(rsbuName(r.bank))}</b>
      <span class="badge ${r.light==="зелёный"?"up":r.light==="красный"?"down":"na"}">${r.greens} зелёных · ${r.reds} красных</span>
      <div class="vd">${esc(r.verdict)}</div></div>
    <div class="mgrid">${items.map(([t,v,st,txt])=>`<div class="m ${LIGHT[st]||""}"><span>${t}</span><b>${v}</b><p>${esc(txt)}</p></div>`).join("")}</div></div>`;
}
const LIGHT={"зелёный":"g","красный":"r","жёлтый":"y","серый":"s"};
function renderRsbu(box, selBank){
  const R=D.rsbu; if(!R){box.innerHTML="<p>Нет данных РСБУ</p>";return}
  const m=new Date(R.month), mLbl=m.toLocaleDateString("ru-RU",{month:"long",year:"numeric"});
  const c=(v,s,k)=>`<td class="${s?"c-"+(LIGHT[s]||""):""}">${isNum(v)?(k==="sign"?(v>0?"+":"")+nf(0).format(v):k==="pp"?(v>0?"+":"")+nf(2).format(v):fmt(v)):"—"}</td>`;
  const rows=R.summary.map(r=>`<tr class="link" onclick="location.hash='banks-rsbu-${encodeURIComponent(r.bank)}'"><td><span class="light l-${LIGHT[r.light]||"s"}"></span>${esc(rsbuName(r.bank))} ${r.ticker?`<small style="color:var(--muted)">${esc(r.ticker)}</small>`:""}</td>
    <td class="verdict">${esc(r.verdict)}</td>${c(r.profit_ytd,r.s_profit)}${c(r.profit_ytd_yoy_pct,r.s_profit,"sign")}${c(r.roe_ltm,r.s_roe)}${c(r.loans,r.s_loans)}${c(r.loans_yoy_pct,r.s_loans,"sign")}
    ${c(r.overdue_pct,r.s_overdue)}${c(r.overdue_pct_chg_pp,r.s_overdue,"pp")}${c(r.reserve_cover,r.s_cover)}${c(r.dep_retail,r.s_deposits)}${c(r.dep_retail_yoy_pct,r.s_deposits,"sign")}${c(r.h1_0,r.s_h1)}</tr>`).join("");
  const banks=Object.keys(R.monthly.banks), sel=selBank&&banks.includes(selBank)?selBank:banks[0];
  box.innerHTML=`<h2>Здоровье банков по отчётности ЦБ · ${mLbl}</h2>
    <p class="note" style="margin-top:-6px">РСБУ самого банка, без дочерних компаний — цифры отличаются от МСФО группы. Сравнение с тем же месяцем прошлого года. Зелёный — хорошо для акционера, красный — плохо.</p>
    <div class="tbl rsbu"><table><thead><tr><th>Банк</th><th style="text-align:left;max-width:none">Что происходит</th><th>Прибыль с нач.<br>года, млрд ₽</th><th>к прошл.<br>году, %</th><th>ROE<br>12 мес, %</th><th>Кредиты,<br>млрд ₽</th><th>к прошл.<br>году, %</th><th>Просрочка,<br>%</th><th>за год,<br>п.п.</th><th>Резервы к<br>просрочке, %</th><th>Вклады нас.,<br>млрд ₽</th><th>к прошл.<br>году, %</th><th>H1.0,<br>%</th></tr></thead><tbody>${rows}</tbody></table></div>
    <div class="sec-head"><h2>Банк подробно</h2><select class="inl" id="ipa-rsbuSel">${banks.map(b=>`<option value="${esc(b)}"${b===sel?" selected":""}>${esc(rsbuName(b))}</option>`).join("")}</select></div>
    <div id="ipa-rsbuMonthly"></div>
    <p class="note">Источник: Банк России, формы 0409101, 0409102, 0409123, 0409135. Обновляется автоматически (GitHub: ip-banks).</p>`;
  const draw=b=>{
    const M=R.monthly, ci=n=>M.cols.indexOf(n);
    const spec=[["month","Месяц"],["profit_m","Прибыль<br>за месяц"],["profit_ytd","Прибыль<br>с нач. года"],["profit_ltm","Прибыль<br>за 12 мес"],["roe_ltm","ROE<br>12 мес, %"],["loans","Кредиты"],["overdue_pct","Просрочка,<br>%"],["reserve_cover","Резервы к<br>просрочке, %"],["dep_retail","Вклады<br>населения"],["ldr","Кредиты /<br>средства, %"],["h1_0","H1.0,<br>%"],["nii_ytd","Чист. проц.<br>доходы с нач. г."],["pre_prov_ytd","Прибыль до<br>резервов с н. г."]];
    const body=M.banks[b].map(row=>`<tr>${spec.map(([k],j)=>{const v=row[ci(k)]; if(!j){const d=new Date(v); return `<td>${d.toLocaleDateString("ru-RU",{month:"short",year:"numeric"})}</td>`} return `<td class="${isNum(v)&&v<0?"neg":""}">${isNum(v)?nf(Math.abs(v)>=100?0:1).format(v):"—"}</td>`}).join("")}</tr>`).join("");
    document.getElementById("ipa-rsbuMonthly").innerHTML=rsbuCard(R.summary.find(x=>x.bank===b))+`<h3 style="margin:22px 0 10px">История по месяцам</h3><div class="tbl rsbu" style="max-height:560px"><table><thead><tr>${spec.map(([,t])=>`<th>${t}</th>`).join("")}</tr></thead><tbody>${body}</tbody></table></div><p class="note">Суммы в млрд ₽.</p>`;
  };
  document.getElementById("ipa-rsbuSel").onchange=e=>{history.replaceState(null,"","#banks-rsbu-"+encodeURIComponent(e.target.value)); draw(e.target.value)};
  draw(sel);
}

/* ---------- страница банка ---------- */
function periodTH(p,label,cls=""){
  const heading=(p.pharma||p.isMedicine)&&label.match(/^(Прогноз\s+2026|П2026)(?:\s+(.+))?$/i);
  if(heading){
    const [,period,detail]=heading;
    return `<th style="width:7rem;max-width:7rem;white-space:normal;line-height:1.25;vertical-align:bottom">${esc(period)}${detail?`<br>${esc(detail)}`:""}</th>`;
  }
  return `<th${cls===null?"":` class="${cls}"`}>${esc(label)}</th>`;
}
function compactLabelStyle(p){
  if(p.isElectricGrid) return ' style="width:16rem;min-width:14rem;max-width:16rem;white-space:normal;line-height:1.35"';
  return p.compactLabels?' style="width:13rem;min-width:11rem;max-width:13rem;white-space:normal;overflow-wrap:anywhere;line-height:1.3"':"";
}
function tableHTML(p,mode){
  const cols=p.cols.map((c,i)=>i).filter(i=>mode==="all"||(mode==="year"?p.cols[i].kind!=="q":p.cols[i].kind!=="year")).filter(i=>p.blocks.some(b=>b.rows.some(r=>isNum(r.vals[i]))));
  const th=cols.map(i=>periodTH(p,p.cols[i].label,p.cols[i].kind==="ltm"?"ltm":"")).join("");
  const compact=p.financeId==="moex"||p.financeId==="sfin";
  const labelStyle=compactLabelStyle(p)||(compact?' style="min-width:180px;max-width:210px;white-space:normal"':"");
  const shortLabel=label=>{
    if(p.isAlrosa&&/^себестоимость\./i.test(label)) return "Себестоимость в долларах";
    if(p.financeId==="moex"&&/^комиссионные доходы,/i.test(label)) return "Комиссионные доходы";
    if(p.financeId==="sfin"){
      if(/^чистый процентный доход после расходов/i.test(label)) return "Чистый процентный доход после резервов";
      if(/^чистый процентный доход,/i.test(label)) return "Чистый процентный доход";
      if(/^общий доход от опер\. деятельности/i.test(label)) return "Операционный и финансовый доход";
    }
    return label;
  };
  const body=p.blocks.map(b=>`<tr class="grp"><td colspan="${cols.length+1}">${b.title}</td></tr>`+b.rows.map(r=>{const nd=/чистый долг|net debt|^долг\s*\/\s*ebitda/i.test(r.label); const label=shortLabel(r.label); const growth=(p.oilgas||p.consumer||p.gridValuation)&&/^темп(?:ы)?\s+роста/i.test(label); return `<tr class="${r.sub&&!growth?"sub":""}"${growth?' style="font-style:italic"':""}><td${labelStyle}${label!==r.label&&!p.isAlrosa?` title="${esc(r.label)}"`:""}>${esc(label)}</td>${cols.map(i=>{const v=r.vals[i];
    if(p.financeId==="moex"&&label==="Комиссионные доходы"&&p.cols[i].kind==="cagr"&&typeof v==="string"){
      const rate=v.match(/\d[\d.,]*\s*[-–]\s*\d[\d.,]*%/);
      if(rate) return `<td title="${esc(v)}">${esc(rate[0])} оборота</td>`;
    }
    return `<td class="${p.cols[i].kind==="ltm"?"ltm":""} ${isNum(v)&&v<0?(nd?"goodneg":"neg"):""}">${(p.isMedicine||p.pharma)&&/^инфляция$/i.test(r.label)&&typeof v==="string"&&v.endsWith("%")?esc(v):fmt(v,r.pct||p.cols[i].kind==="cagr"?"pct":"")}</td>`}).join("")}</tr>`}).join("")).join("");
  return `<div class="tbl fin"><table><thead><tr><th${labelStyle}>Показатель</th>${th}</tr></thead><tbody>${body}</tbody></table></div>`;
}
function multHTML(p,mode){
  const cols=p.cols.map((c,i)=>i).filter(i=>mode==="all"||(mode==="year"?p.cols[i].kind!=="q":p.cols[i].kind!=="year")).filter(i=>!(p.pharma&&p.cols[i].kind==="cagr")).filter(i=>p.mult.some(m=>isNum(m.vals[i])&&m.vals[i]!==0));
  const th=cols.map(i=>periodTH(p,p.cols[i].label,p.cols[i].kind==="ltm"?"ltm":"")).join("");
  // отрицательный Долг/EBITDA: при отрицательной EBITDA — плохо (красный), при отрицательном чистом долге — хорошо (зелёный)
  const ebRow=findRow(p,/^(скорр\.?\s*)?(ebitda|oibda)/i);
  const body=p.mult.map(m=>{const label=norm(m.label);
    const roe=(p.financeId||p.isMedicine)&&/^roe(?:\s*[,(:]\s*%\)?)?$/i.test(label);
    const pct=roe||(p.percentEarningsYield&&label==="e/p")||(p.pharma&&/^(roe(?:\s*[,(:]\s*%\)?)?|free\s*float|инфляция)$/i.test(label))||((p.financeId||p.isMedicine)&&/^(free\s*float|e\/p)$/i.test(label)); const val=v=>fmt(v,pct?"pct":""); const debt=/^долг/.test(norm(m.label)), cls=(v,i)=>!isNum(v)?"":p.isMetals&&label==="ev/ebitda"&&v<0&&ebRow?.vals[i]<0?"hi":(debt&&v<0)?(ebRow&&isNum(ebRow.vals[i])&&ebRow.vals[i]<0?"hi badneg":"lo goodneg"):!isNum(m.avg)?"":((p.financeId||roe)&&(val(v)===val(m.avg)||(pct&&Math.abs(v-m.avg)<0.001)))?"nm":roe?(v>m.avg?"lo":"hi"):(v<0&&!debt)?"nm":v<m.avg?"lo":v>m.avg?"hi":"";
    return `<tr><td${p.retail?"":compactLabelStyle(p)}>${esc(m.label)}</td><td class="avg"><b>${val(m.avg)}</b></td>${cols.map(i=>`<td class="${p.cols[i].kind==="ltm"?"ltm":""} ${cls(m.vals[i],i)}">${val(m.vals[i])}</td>`).join("")}</tr>`}).join("");
  return `<div class="tbl fin${p.retail?" retail27":""}"><table><thead><tr><th>Мультипликатор</th><th class="avg">Среднее</th>${th}</tr></thead><tbody>${body}</tbody></table></div>
    <div class="legend2"><span><i style="background:#DCFCE7"></i>ниже своего среднего — дешевле истории</span><span><i style="background:#FEE2E2"></i>выше среднего — дороже истории</span><span><i style="background:#F1F5F9"></i>${p.financeId||p.isMedicine?"серым — на уровне среднего или отрицательный (убыток)":"серым — отрицательный (убыток), не сравнивается"}</span>${p.financeId||p.isMedicine?'<span>ROE: выше среднего — зелёный, ниже — красный.</span>':""}</div>`;
}
function fairBlock(s,price){
  const F=s.p?.financeId&&s.fairSpec&&isNum(s.fair)?{...s.fairSpec,fair:s.fair,parts:s.fair===s.fairSpec.fair?s.fairSpec.parts:[]}:s.fairSpec; if(!F) return `<p class="note">Итоговая справедливая стоимость на листе не найдена.</p>`;
  const parts=F.parts.length?`<span class="lbl" style="display:block;margin-top:6px;font-size:12px">${F.parts.map(x=>`${esc(x.label)}: ${rub(x.value)}`).join(" · ")}</span>`:"";
  return `<div class="final"><div class="big"><span class="lbl">Итоговая справедливая стоимость${F.parts.length>1?" · "+(s.fairSpec&&F.parts.length&&Math.abs(F.parts[F.parts.length-1].value-F.fair)<1e-9?esc(F.parts[F.parts.length-1].label.toLowerCase()):"среднее"):""}</span><b>${rub(F.fair)}</b>${pctBadge(s.up)}${parts}</div><div class="tile"><span>Текущая цена</span><b>${rub(price)}</b></div></div>`;
}
function navHTML(s){
  const N=s.nav, h=N.head;
  const nv=(v,k)=>isNum(v)?fmt(v,k):"";
  const rows=N.rows.map(r=>r.head?`<tr><td colspan="5" style="font-weight:700;padding-top:12px">${esc(r.label.charAt(0)+r.label.slice(1).toLowerCase())}</td></tr>`:`<tr class="${r.total?"total":""}"><td>${esc(r.label)}</td>
    <td>${r.disc?"":nv(r.v[0])}</td><td>${r.disc?"":nv(r.v[1],"pct")}</td><td>${r.disc?`<b>${rub(r.v[2])}</b>`:nv(r.v[2])}</td>
    <td>${r.disc&&isNum(r.up)?pctBadge(r.up):r.note?`<small style="color:var(--muted)">${esc(r.note)}</small>`:""}</td></tr>`).join("");
  return `<h2>Оценка по стоимости активов (сумма частей)</h2>
    <div class="tbl compact wrapth navt"><table><thead><tr><th>Актив</th><th>${esc(h[0]||"Стоимость")}${/млрд/.test(h[0])?"":", млрд ₽"}</th><th>${esc(h[1]||"Доля")}</th><th>${esc(h[2]||"Стоимость доли, млрд ₽")}</th><th>Апсайд / комментарий</th></tr></thead><tbody>${rows}</tbody></table></div>
    <p class="note">Для «Итого» и расчётной цены акции в последнем столбце — суммы в млрд ₽ и ₽ на акцию; дисконт за холдинг — цена акции в ₽.</p>
    ${fairBlock(s,s.price)}`;
}
function powerHoldingHTML({benchmark,scenarios,average}){
  return `<div class="card"><h3>Оценка с дисконтом за холдинг</h3>
    <p class="hint">EV/EBITDA энергосегмента · ${fmt(benchmark)}×</p>
    <div class="tbl"><table><thead><tr><th>Дисконт за холдинг</th><th>EV/EBITDA</th>
    <th>Отклонение от<br>EV/EBITDA энергосегмента</th><th>Целевая цена</th></tr></thead>
    <tbody>${scenarios.map(([,discount,multiple,difference,target])=>`<tr><td>${fmt(discount,"pct")}</td>
      <td>${fmt(multiple)}×</td><td>${fmt(difference,"pct")}</td><td>${rub(target)}</td></tr>`).join("")}
    <tr><td colspan="3"><b>Средняя целевая цена по сценариям</b></td><td><b>${rub(average[1])}</b> ${pctBadge(average[2])}</td></tr>
    </tbody></table></div></div>`;
}
function fcHTML(p,price,avg){
  if(p.constructionFwd){
    const {label,value}=p.constructionFwd;
    return `<div class="final"><div class="big"><span class="lbl">${esc(label)}</span><b>${isNum(value)?rub(value):"н/д"}</b></div></div>`;
  }
  if(!p.fc.length) return `<p class="note">На листе нет блока «Мультипликаторный прогноз».</p>`;
  const floorTargets=p.isIndustry||p.isMetals||p.floorPowerTargets;
  const forecastUp=v=>floorTargets&&v===-1?`<span class="badge down">−100%</span>`:pctBadge(v);
  const nm={"p/e":"По P/E (цена / прибыль)","ev/ebitda":"По EV/EBITDA","p/b":"По P/B (цена / капитал)"};
  const cards=p.fc.map(b=>{const cnt={};
    const ml={}; b.rows.forEach(r=>{const m=r.label.match(p.pharma||p.isMedicine?/^([123])\.?\s*мультипликатор\s*(.*)$/i:/^([12])\s*мультипликатор\s*(.*)$/i); if(m) ml[m[1]]=m[2].trim();});
    const by=n=>{const t=ml[n]; if(!t) return n===1?"по среднему мультипликатору компании":"по среднеотраслевому мультипликатору";
      return "по мультипликатору: "+t.replace(/^средний компании/i,"средний компании").toLowerCase();};
    const rows=b.rows.map((r,index)=>{
      if(p.isElectricGrid&&r.label.trim().toLowerCase()==="собственное значение чистой прибыли") return "";
      let l=r.label; const m=l.match(/^целевая цена\s*(\d)?\s*(\(.+\))?/i);
      if(m&&!p.gridValuation&&!(p.retail&&r.label==="Целевая цена")){const suf=m[2]||""; cnt[suf]=(cnt[suf]||0)+1; l=`Целевая цена ${suf} · ${by(cnt[suf])}`;}
      if(p.retail){
        const basis=["","история компании","отрасль","история отрасли"];
        const multiple=r.label.match(/^([123])\.?\s*Мультипликатор/i);
        if(multiple) l="Средний "+b.method+" · "+basis[+multiple[1]];
        if(m&&ml[cnt[m[2]||""]]) l="Цель · "+basis[cnt[m[2]||""]];
        if(l==="Прогноз количества акций") l="Акции, млн шт.";
        if(l==="Прогнозная чистая прибыль") l="Прогноз ЧП, млрд ₽";
        if(l==="Прогнозная EBITDA") l="EBITDA, млрд ₽";
        if(l==="Прогноз чистого долга") l="Чистый долг, млрд ₽";
      }
      const up=/^апсайд/i.test(r.label), tp=/^целевая цена/i.test(r.label);
      const nd=/чистого долга|чистый долг/i.test(r.label);
      const cell=v=>nd&&isNum(v)&&v<0?`<span class="goodneg">${fmt(v)}</span>`:up?forecastUp(v):tp?(floorTargets&&isNum(v)?`<b>${rub(Math.max(0,v),Boolean(p.gridValuation))}</b>`:isNum(v)&&v>0?`<b>${rub(v,Boolean(p.gridValuation))}</b>`:isNum(v)&&v<0?`<b style="color:#B91C1C" title="Отрицательная: долг больше оценки бизнеса">${rub(v,Boolean(p.gridValuation))}</b>`:`<span class="badge na">н/д</span>`):fmt(v);
      const values=[r.v1,r.v2,...(b.h3?[r.v3]:[]),...(b.h4?[r.v4]:[])];
      const prev=b.rows[index-1];
      const keys=["v1","v2","v3","v4"];
      return `<tr><td${p.retail?"":p.wideGridValuation?' style="width:48%;min-width:180px;white-space:normal"':compactLabelStyle(p)}>${esc(l)}</td>${values.map((value,i)=>{const target=prev?.[keys[i]];
        if(p.floorPowerTargets&&up&&target<=0&&isNum(target)&&/^целевая цена/i.test(prev.label)) return `<td>${forecastUp(-1)}</td>`;return `<td>${cell((p.financeId||p.pharma||p.isIndustry||p.isMetals)&&!p.gridValuation&&up&&isNum(price)&&price>0&&/^целевая цена/i.test(prev?.label||"")&&isNum(target)?(floorTargets?Math.max(0,target):target)/price-1:value)}</td>`;}).join("")}</tr>`}).join("");
    return `<div class="card"><h3>${nm[norm(b.method)]||esc(b.method)}</h3><p class="hint">Сценарии: «${esc(b.h1)}» и «${esc(b.h2)}»${b.h3?` · «${esc(b.h3)}»`:""}${b.h4?` · «${esc(b.h4)}»`:""}</p><div class="tbl" style="border:0"><table><thead><tr><th></th><th>${esc(b.h1)}</th>${periodTH(p,b.h2,null)}${b.h3?periodTH(p,b.h3,null):""}${b.h4?periodTH(p,b.h4,null):""}</tr></thead><tbody>${rows}</tbody></table></div></div>`}).join("");
  if(p.wideGridValuation&&p.gridValuation){
    const holding=p.holding?.average&&p.holding.scenarios.length?powerHoldingHTML(p.holding):"";
    const result=p.gridValuation.values.map((value,i)=>`<div class="big"><span class="lbl">Итоговая целевая цена · ${esc(p.gridValuation.labels[i])}</span><b>${rub(value,true)}</b>${pctBadge(isNum(value)&&price>0?value/price-1:null)}</div>`).join("");
    const dividend=p.gridDividendValuation.values.map((value,i)=>`<div class="tile"><span>Дивидендная оценка · ${esc(p.gridDividendValuation.labels[i])}</span><b>${rub(value,true)}</b>${p.isElectricGrid?pctBadge(isNum(value)&&price>0?value/price-1:null):""}</div>`).join("");
    return `<div class="fc" style="grid-template-columns:minmax(0,1fr)">${cards}</div>${holding}<div class="final">${result}<div class="tile"><span>Текущая цена</span><b>${rub(price,true)}</b></div>${dividend}</div>`;
  }
  if(p.gridValuation){
    const tiles=(title,series)=>series.values.map((value,i)=>`<div class="tile"><span>${title} · ${esc(series.labels[i])}</span><b>${rub(value,true)}</b>${pctBadge(isNum(value)&&price>0?value/price-1:null)}</div>`).join("");
    return `<div class="fc">${cards}</div><div class="tiles">${tiles("Итоговая целевая цена",p.gridValuation)}${tiles("Дивидендная оценка",p.gridDividendValuation)}</div>`;
  }
  const f=p.final;
  if(avg&&avg.fairSpec!==undefined){ if(avg.nav) return `<div class="fc">${cards}</div>`; return `<div class="fc">${cards}</div>${fairBlock(avg,price)}`; }
  const fin=!p.isIndustry&&!p.isMetals&&(f||p.pharma)&&avg&&isNum(avg.fair)?`<div class="final"><div class="big"><span class="lbl">${p.pharma?"Итоговая целевая цена":`Итоговая справедливая стоимость · среднее ${f.labels.map((l,i)=>isNum(f.values[i])&&f.values[i]>0?`${esc(l)}: ${rub(f.values[i])}`:"").filter(Boolean).join(" и ")}`}</span><b>${rub(avg.fair)}</b>${pctBadge(avg.up)}</div><div class="tile"><span>Текущая цена</span><b>${rub(price)}</b></div></div>`
    : f?`<div class="final">${f.labels.map((l,i)=>`<div class="big"><span class="lbl">Итоговая справедливая стоимость · ${esc(l)}</span><b>${isNum(f.values[i])&&(p.isIndustry||p.isMetals||f.values[i]>0)?rub(f.values[i]):"н/д"}</b>${forecastUp(f.upside[i])}</div>`).join("")}<div class="tile"><span>Текущая цена</span><b>${rub(price)}</b></div></div>`:"";
  return `<div class="fc${p.retail?" retail27":""}"${p.isAlrosa?' style="grid-template-columns:minmax(0,1fr)"':""}>${cards}</div>${fin}`;
}
const BANK_CHARTS=[
  {id:"inc",t:"Чистые процентные и комиссионные доходы, прибыль, млрд ₽"},
  {id:"bal",t:"Кредитный портфель и депозиты, млрд ₽"},
  {id:"roe",t:"ROE и ROA"},
  {id:"qual",t:"Качество: просрочка (NPL) и стоимость риска"},
  {id:"nim",t:"Чистая процентная маржа"},
  {id:"mult",t:"P/E и P/BV"}];
const PAL=["#1F5CFF","#0F2042","#94A3B8","#15803D"];
function bankChart(p,kind){
  const yi=p.cols.map((c,i)=>i).filter(i=>p.cols[i].kind==="year"||p.cols[i].kind==="ltm"), labels=yi.map(i=>p.cols[i].label);
  const pick=r=>yi.map(i=>r&&isNum(r.vals[i])?r.vals[i]:null), ser=re=>pick(findRow(p,re));
  const mser=re=>{const r=multRow(p,re); return yi.map(i=>r&&isNum(r.vals[i])&&Math.abs(r.vals[i])<60?r.vals[i]:null)};
  const grid={color:"#E2E8F0"}, legend={position:"bottom",labels:{boxWidth:12}}, pctT={callback:v=>nf(1).format(v*100)+"%"};
  const bar=(l,d,i)=>({label:l,data:d,backgroundColor:PAL[i],borderRadius:4}), line=(l,d,i)=>({label:l,data:d,borderColor:PAL[i],backgroundColor:PAL[i],tension:.3,spanGaps:true,pointRadius:3});
  const base=(type,ds,pct)=>({type,data:{labels,datasets:ds},options:{maintainAspectRatio:false,plugins:{legend,tooltip:pct?{callbacks:{label:c=>c.dataset.label+": "+fmt(c.parsed.y,"pct")}}:{}},scales:{x:{grid:{display:false}},y:{grid,ticks:pct?pctT:{}}}}});
  if(kind==="inc") return base("bar",[bar("Чистые процентные доходы",ser(/^чистые процентные доходы/i),0),bar("Чистые комиссионные доходы",ser(/^чистые комиссионные/i),1),bar("Прибыль",ser(/^(чистая )?прибыль/i),2)]);
  if(kind==="bal") return base("bar",[bar("Кредитный портфель",ser(/^кредитный портфель/i),0),bar("Депозиты",ser(/^депозиты/i),1)]);
  if(kind==="roe") return base("line",[line("ROE",ser(/^roe$/i),0),line("ROA",ser(/^roa$/i),1)],true);
  if(kind==="qual") return base("line",[line("Просрочка (NPL)",ser(/^просроченные/i),0),line("Стоимость риска",ser(/^cost of risk/i),1)],true);
  if(kind==="nim") return base("line",[line("Чистая процентная маржа",ser(/процентная маржа/i),0)],true);
  return base("line",[line("P/E",mser(/^p\/e$/),0),line("P/BV",mser(/^p\/bv?$/),1)]);
}
function renderBank(b){
  const s=bankSummary(b), app=document.getElementById("ipa-app");
  if(!s){app.innerHTML=`<p>Лист «${esc(b.sheet)}» не найден.</p>`;return}
  const p=s.p, club=b.review||CLUB_URL||"#"; let mode="year";
  app.innerHTML=`<div class="crumbs"><a href="#sectors">Отрасли</a> / <a href="#banks">Банковский сектор</a> / ${esc(b.name||b.sheet)}</div>
    <h1>${esc(b.name||b.sheet)} <span class="go" style="font-size:14px;vertical-align:middle">${b.ticker}</span></h1>
    <p class="sub">МСФО · суммы в млрд ₽ · LTM — последние 12 месяцев · <a href="#banks-rsbu-${encodeURIComponent(b.rsbu)}">ежемесячное РСБУ →</a></p>
    <div class="bankbtns" style="margin-bottom:6px">${BANKS.map(x=>`<a class="btn" style="${x===b?"border-color:#1F5CFF;background:#F1F5FF":""}" href="#bank-${x.id}">${esc(x.short)}</a>`).join("")}</div>
    <div class="tiles">
      <div class="tile"><span>Цена акции (ао)</span><b>${rub(s.price)}</b></div>
      <div class="tile"><span>Капитализация, млрд</span><b>${fmt(s.cap)}</b></div>
      <div class="tile"><span>P/E LTM</span><b>${isNum(s.pe)&&s.pe<=0?'<span style="color:var(--muted);font-size:.8em">убыток</span>':fmt(s.pe)}</b></div>
      <div class="tile"><span>P/BV LTM</span><b>${fmt(s.pb)}</b></div>
      <div class="tile"><span>ROE LTM</span><b>${fmt(s.roe,"pct")}</b></div>
      ${isNum(s.dyFc)?`<div class="tile"><span>Див. доходность 12 мес (прогноз)</span><b>${fmt(s.dyFc,"pct")}</b><small style="display:block;color:var(--muted);font-size:12px;margin-top:4px">${isNum(s.dpsFc)?`дивиденд ${rub(s.dpsFc)} · `:""}${esc(s.fcLabel)}</small></div>`:`<div class="tile"><span>Див. доходность 12 мес</span><b>${fmt(s.dy,"pct")}</b></div>`}
      <div class="tile hl"><span>Апсайд к справедливой</span><b>${isNum(s.up)&&s.up>-0.999?(s.up>=0?"+":"")+nf(1).format(s.up*100)+"%":"н/д"}</b><a href="${club}" target="_blank" rel="noopener">Обзор в Клубе →</a></div>
    </div>
    <div class="card clubbar"><div><b style="font-size:16px">Разбор ${esc(b.name||b.sheet)} в клубе Инвест Привет+</b><div class="note" style="margin:4px 0 0">Почему такая справедливая стоимость, риски и что делать с акцией.</div></div><a class="btn lime" href="${club}" target="_blank" rel="noopener">Обзор в Клубе →</a></div>
    <h2>Динамика</h2>
    <div class="charts">${[0,1].map(k=>`<div class="card"><select class="csel" id="ipa-sel${k}">${BANK_CHARTS.map(c=>`<option value="${c.id}"${c.id===(k?"roe":"inc")?" selected":""}>${c.t}</option>`).join("")}</select><div class="chart-wrap"><canvas id="ipa-c${k}"></canvas></div></div>`).join("")}</div>
    <div class="sec-head"><h2>Финансовые показатели</h2><div class="toggle" id="ipa-tg"><button data-m="year" class="on">Годы</button><button data-m="q">Кварталы</button><button data-m="all">Все</button></div></div>
    <div id="ipa-fin"></div><h2>Мультипликаторы</h2><div id="ipa-mult"></div>
    <h2>Мультипликаторный прогноз</h2>${fcHTML(p,s.price)}${brokerForecast27(b.ticker,s.price)}`;
  const draw=()=>{document.getElementById("ipa-fin").innerHTML=tableHTML(p,mode);document.getElementById("ipa-mult").innerHTML=multHTML(p,mode)}; draw();
  document.getElementById("ipa-tg").onclick=e=>{const x=e.target.closest("button"); if(!x) return; mode=x.dataset.m; [...e.currentTarget.children].forEach(y=>y.classList.toggle("on",y===x)); draw();};
  if(window.Chart){ Chart.defaults.font.family="Manrope"; Chart.defaults.color="#475569";
    [0,1].forEach(k=>{const sel=document.getElementById("ipa-sel"+k); let ch=null; const go=()=>{if(ch){ch.destroy();charts.splice(charts.indexOf(ch),1)} ch=new Chart(document.getElementById("ipa-c"+k),bankChart(p,sel.value)); charts.push(ch)}; sel.onchange=go; go();}); }
}

/* ---------- роутинг ---------- */
// водяной знак на всех графиках
let wmOn=false;
function regWatermark(){
  if(wmOn||!window.Chart) return; wmOn=true;
  Chart.register({id:"ipWatermark", beforeDatasetsDraw(ch){
    const a=ch.chartArea; if(!a) return; const ctx=ch.ctx, w=a.right-a.left, h=a.bottom-a.top;
    const fs=Math.max(14,Math.min(46,w/13)); ctx.save();
    ctx.font=`800 ${fs}px Manrope, Arial, sans-serif`; ctx.textBaseline="middle";
    const t="Инвест Привет", tw=ctx.measureText(t).width, pw=ctx.measureText(" +").width, x0=a.left+w/2-(tw+pw)/2, y0=a.top+h/2;
    ctx.globalAlpha=0.07; ctx.fillStyle="#0F2042"; ctx.textAlign="left"; ctx.fillText(t,x0,y0);
    ctx.globalAlpha=0.16; ctx.fillStyle="#1F5CFF"; ctx.fillText(" +",x0+tw,y0);
    ctx.restore(); }});
}
// Широкие таблицы: тянуть мышью в любом месте + плавающая полоса прокрутки внизу экрана
let xbar=null, xcur=null, xsync=false;
function tblSetup(){
  const host=document.getElementById("ipa-app"); if(!host) return;
  if(!xbar){ xbar=document.createElement("div"); xbar.className="xbar"; xbar.innerHTML="<div></div>"; (host.parentNode||document.body).appendChild(xbar);
    xbar.addEventListener("scroll",()=>{ if(xcur&&!xsync){ xsync=true; xcur.scrollLeft=xbar.scrollLeft; xsync=false; } });
    window.addEventListener("scroll",xbarPlace,{passive:true}); window.addEventListener("resize",()=>{tblScan();xbarPlace();}); }
  tblScan(); xbarPlace();
}
function tblScan(){
  document.querySelectorAll("#ipa-app .tbl").forEach(t=>{
    const can=t.scrollWidth>t.clientWidth+4; t.classList.toggle("canx",can);
    if(t._x) return; t._x=1;
    t.addEventListener("scroll",()=>{ if(t===xcur&&!xsync){ xsync=true; xbar.scrollLeft=t.scrollLeft; xsync=false; } },{passive:true});
    let sx=0, sl=0, down=false, moved=false;
    t.addEventListener("mousedown",e=>{ if(e.button!==0||!t.classList.contains("canx")||e.target.closest("a,button,select,input,summary")) return; down=true; moved=false; sx=e.clientX; sl=t.scrollLeft; });
    window.addEventListener("mousemove",e=>{ if(!down) return; const dx=e.clientX-sx; if(Math.abs(dx)>4){ moved=true; t.classList.add("dragging"); } if(moved){ t.scrollLeft=sl-dx; e.preventDefault(); } });
    window.addEventListener("mouseup",()=>{ if(!down) return; down=false; setTimeout(()=>t.classList.remove("dragging"),0); });
    t.addEventListener("click",e=>{ if(moved){ e.stopPropagation(); e.preventDefault(); moved=false; } },true);
  });
}
function xbarPlace(){
  if(!xbar) return; const vh=window.innerHeight; let pick=null;
  document.querySelectorAll("#ipa-app .tbl.canx").forEach(t=>{ if(pick) return; const r=t.getBoundingClientRect(); if(r.top<vh-60&&r.bottom>vh) pick=t; });
  xcur=pick; if(!pick){ xbar.style.display="none"; return; }
  const r=pick.getBoundingClientRect(); xbar.style.display="block"; xbar.style.left=r.left+"px"; xbar.style.width=r.width+"px";
  xbar.firstChild.style.width=pick.scrollWidth+"px"; xsync=true; xbar.scrollLeft=pick.scrollLeft; xsync=false;
}
let tblObs=null;
function tblWatch(){ const host=document.getElementById("ipa-app"); if(!host||tblObs) return;
  tblObs=new MutationObserver(()=>{ clearTimeout(tblObs._t); tblObs._t=setTimeout(tblSetup,60); }); tblObs.observe(host,{childList:true,subtree:true}); tblSetup(); }
function route(){
  tblWatch();
  regWatermark();
  charts.splice(0).forEach(c=>c.destroy());
  const h=decodeURIComponent(location.hash.replace("#",""))||"home";
  document.querySelectorAll("#ipa-nav a").forEach(a=>a.classList.toggle("on", a.dataset.n===(h==="dividends"?"dividends":h==="macro"?"macro":h==="home"?"home":h==="club"?"club":"sectors")));
  if(h==="home") renderHome();
  else if(h==="dividends"){
    const frame=document.createElement("iframe");
    frame.title="Дивиденды";
    frame.style.cssText="display:block;width:100%;height:88vh;border:0";
    frame.src="https://erikjane.github.io/ip-banks/dividends.html";
    document.getElementById("ipa-app").replaceChildren(frame);
  }
  else if(h==="macro"){
    // Generated by site/tools/embed_macro.py from docs/macro.html.
    const host = document.createElement('div');
    document.getElementById('ipa-app').replaceChildren(host);
    const panel = host.attachShadow({mode:'open'});
    panel.innerHTML = "<style>*{box-sizing:border-box}:host{margin:0;background:#F8FAFC;color:#0F2042;font:16px/1.5 system-ui}main{max-width:980px;margin:auto;padding:20px}header,section{background:white;border-radius:20px;padding:clamp(16px,4vw,36px);margin:16px 0}.notice{font-size:14px;color:#58657c}h1{font-size:clamp(32px,6vw,60px);margin:.2em 0}h2{font-size:clamp(22px,4vw,32px);line-height:1.15}.stats{display:flex;flex-wrap:wrap;gap:12px 48px}.stats b{display:block;font-size:32px;color:#1F5CFF}.plot{height:320px}a{color:#1F5CFF}table{width:100%;border-collapse:collapse;font-variant-numeric:tabular-nums}th,td{text-align:right;border-bottom:1px solid #ddd;padding:6px}th:first-child{text-align:left}summary{cursor:pointer}small{color:#53617a}header{background:#0F2042;color:white}header small{color:#CBD5E1}.stats b{color:#B6F03A}.notice{border-left:4px solid #B6F03A;padding-left:10px}section{border:1px solid #E2E8F0}header{display:flex;align-items:center;justify-content:space-between;gap:12px 24px;padding:14px 20px;margin:10px 0;border-radius:14px}header h1{font-size:clamp(22px,3vw,30px);line-height:1.15;margin:3px 0 0}header small{font-size:12px}.stats{gap:8px 24px;font-size:13px}.stats b{font-size:clamp(17px,2vw,21px);line-height:1.25}@media(max-width:640px){header{flex-wrap:wrap;padding:12px 14px}.stats{gap:8px 18px}}.metrics{display:grid;grid-template-columns:repeat(auto-fit,minmax(min(215px,100%),1fr));gap:10px}.metrics div{background:#F1F5FF;color:#475569;padding:16px;border-radius:14px;font-size:14px}.metrics strong{color:#0F2042;display:block;font-size:28px;margin:6px 0}.switch{display:flex;flex-wrap:wrap;gap:6px}.switch button{cursor:pointer;background:#F1F5FF;color:#0F2042;border:0;border-radius:10px;font:600 14px system-ui;padding:10px 14px}.switch button[aria-pressed=true]{background:#1F5CFF;color:white}.sources,#chartNote{font-size:14px}.pulse h2{margin-top:0}\n.macroMenu{display:flex;gap:4px;padding:4px;border-radius:14px;background:#e6edfc}\n.macroMenu button{flex:1;background:transparent;color:#24436b;font:600 15px/1.3 system-ui;border:none;border-radius:11px;padding:11px 5px;cursor:pointer}\n.macroMenu [aria-pressed=true]{background:#1F5CFF;color:white}\n#business h2{margin:0 0 10px}\n#business .scroll{overflow-x:auto;margin:18px 0}\n#business table{font-size:14px;border-collapse:separate;border-spacing:2px;color:#0a2f52}\n#business th,#business td{padding:9px 6px;border:none;text-align:center;min-width:60px;font-weight:600}\n#business th:first-child{position:sticky;left:0;background:white;min-width:130px;text-align:left;line-height:1.2}\n#business tr:last-child>*{font-weight:800;border-top:3px solid white}\n#business .plot{position:relative}\n@media(max-width:600px){#business th:first-child{min-width:104px;max-width:104px;overflow-wrap:anywhere}#business th,#business td{font-size:12px;padding:8px 3px;min-width:48px}.macroMenu button{font-size:13px}}\n#business #pmiRussia th:first-child{min-width:62px}#business #pmiRussia th{white-space:normal}#business #pmiRussia td,#business #pmiRussia th{min-width:40px}#pmiRows small{display:block;font-weight:400}\n.macroMenu{flex-wrap:wrap}.macroMenu button{flex:1 1 145px}\n#transport h2{margin-top:0}.portTools,#portChoices{display:flex;flex-wrap:wrap;gap:8px;margin:12px 0}\n.portTools label{flex:1 1 180px;min-width:0;font-size:13px}\n#transport select{padding:9px;border:1px solid #c5d3ed;background:white;color:#0f2042;border-radius:9px;font:inherit}\n.portTools select{width:100%;display:block}\n#portChoices label{font-size:13px;background:#f1f5ff;padding:6px;border-radius:7px;cursor:pointer}\n#transport summary{margin-top:16px;color:#1f5cff}\n.portScroll{overflow:auto;max-height:460px;margin:12px 0}\n.portScroll td,.portScroll th{font-size:13px;white-space:nowrap;padding:8px}\n.portScroll th{background:white;position:sticky;left:0;text-align:left}\n.portScroll tr:first-child th{top:0;z-index:2;background:#edf3ff}\n.portScroll tr:first-child th:first-child{z-index:3}\n@media(max-width:550px){.macroMenu button{flex-basis:100%}.portScroll th:first-child{max-width:107px;white-space:normal;overflow-wrap:anywhere}}\n#transportNav{display:flex;padding:4px;background:#e7edf7;border-radius:14px;gap:3px}\n#transportNav button{flex:1;min-width:0;background:transparent;color:#13294c;border:none;border-radius:11px;padding:12px 3px;font:600 clamp(12px,2vw,16px) system-ui;cursor:pointer}\n#transportNav button[aria-pressed=true]{background:#102342;color:#b6f03a}\n#transport [hidden]{display:none!important}\n#transport select{max-width:100%}\n.cargoBar{display:flex;flex-wrap:wrap;justify-content:space-between;font-size:14px;margin:12px 0;gap:4px}\n.cargoBar i{height:6px;border-radius:6px;background:#215bfa;margin-right:auto;flex-shrink:0}\n.cargoBar b{margin-left:auto}\n.cargoBar:after{content:\"\";flex-basis:100%;order:1}\n.cargoBar i{order:2}\n@media(max-width:370px){#transportNav button{font-size:11px}}\n@media(max-width:600px){main{padding:0}section{padding:12px}th,td{padding:4px;font-size:13px}}</style><main><div class=\"notice\">Сайт в процессе разработки</div><header><div class=\"heading\"><small>Инвест Привет+ · 18 декабря 2026</small><h1>Макроэкономика</h1></div><div class=\"stats\"><div>ЦБ сохранил ставку<b>14% годовых</b></div><div>Следующее заседание ЦБ<b>12 февраля 2027</b></div></div></header><div class=\"macroMenu\" role=\"group\" aria-label=\"Раздел макроэкономики\">\n<button type=\"button\" aria-controls=\"inflation\" aria-pressed=\"true\">Ставка и инфляция</button>\n<button type=\"button\" aria-controls=\"business\" aria-pressed=\"false\">Деловая активность</button>\n<button type=\"button\" aria-controls=\"transport\" aria-pressed=\"false\">Транспорт и грузопотоки</button>\n</div><div id=\"inflation\"><section><h2>Ключевая ставка и годовая инфляция</h2><p>Сентябрь 2013 — ноябрь 2026. В ноябре ставка составила 14%, годовая инфляция — 7,29%. Ставка на конец месяца и изменение цен за 12 месяцев, %.</p><div class=\"plot\"><canvas id=\"monthly\"></canvas></div><a href=\"https://cbr.ru/statistics/ddkp/infl/\">Банк России</a></section><section class=\"pulse\">\n<h2>Ставка и инфляционные ожидания</h2>\n<div class=\"metrics\">\n<div>Реальная ставка · ноябрь<strong>+6,71 п. п.</strong>14% минус годовая инфляция 7,29%. В октябре разница составляла 7,13 п. п.</div>\n<div>Ожидания населения · декабрь<strong>13,8%</strong>Медиана ответов о росте цен на ближайшие 12 месяцев. В ноябре ожидали 13,5%.</div>\n<div>Текущий рост цен · октябрь–ноябрь<strong>9,2%</strong>В среднем за два месяца с поправкой на сезонность в пересчёте на год. В III квартале было 8,0%.</div>\n</div>\n<p>В декабре ключевая ставка превышает ожидания населения всего на <b>0,2 п. п.</b> В ноябре разница была 0,5 п. п. При той же ставке люди ожидают более быстрого роста цен.</p>\n<div class=\"switch\"><button aria-pressed=\"true\" data-view=\"gap\">Реальная ставка</button><button aria-pressed=\"false\" data-view=\"expect\">Ожидания и ставка</button></div>\n<p id=\"chartNote\"></p><div class=\"plot\"><canvas id=\"pulseChart\"></canvas></div>\n<small>Реальная ставка рассчитана упрощённо как разница между ключевой ставкой и инфляцией за прошедшие 12 месяцев. Текущий темп показывает, как выросли бы цены за год при сохранении недавней скорости роста.</small>\n<p class=\"sources\"><a href=\"https://cbr.ru/Collection/Collection/File/64629/inFOM_26-12.pdf\">Опрос инФОМ</a> · <a href=\"https://www.cbr.ru/dkp/cal_mp/\">Банк России · решение от 18 декабря</a></p>\n</section><section><h2>Недельная инфляция</h2><p>С 8 по 14 декабря 2026 года цены выросли на <b>0,25%</b> после 0,31% неделей ранее. Недельная инфляция замедлилась на <b>0,06 п.п.</b> За четыре недели с 17 ноября по 14 декабря цены выросли примерно на <b>1,05%</b>. Для расчёта мы перемножили четыре недельных индекса Росстата.</p><div class=\"plot\"><canvas id=\"week\"></canvas></div><small>По горизонтали — номер календарной недели, в которой закончился отчётный период. В праздничные недели период может быть короче или длиннее семи дней. Тире означает, что отдельного значения за неделю нет.</small><details><summary>Данные по неделям, %</summary><table><thead><tr><th>Неделя</th><th>2026</th><th>2025</th><th>2024</th></tr></thead><tbody id=\"values\"></tbody></table></details><p><a href=\"https://max.ru/rosstatistika/AaJ_lezxbkc\">Росстат · выпуск за 8–14 декабря</a></p><small>Сборка и расчёты — Инвест Привет+. Из общероссийского индекса Росстата к предыдущей дате регистрации вычитаем 100. В таблице указаны даты окончания периодов. <a href=\"https://rosstat.gov.ru/compendium/document/50798\">Архив статистических выпусков Росстата</a></small></section></div><div id=\"business\" hidden>\n<section><h2>Как менялся спрос по отраслям</h2>\n<p>В 2026 году предприятия 8 из 10 отраслей чаще сообщали о снижении спроса. Положительный баланс сохранился в энергетике и водоснабжении.</p>\n<small>Среднегодовой баланс ответов, пункты. Зелёным отмечен рост спроса, красным — снижение. Чем насыщеннее цвет, тем больше разница между долями ответов.</small>\n<div class=\"scroll\" tabindex=\"0\"><table aria-label=\"Спрос по отраслям\"><thead><tr><th>Отрасль</th><th>2020</th><th>2021</th><th>2022</th><th>2023</th><th>2024</th><th>2025</th><th>2026</th></tr></thead><tbody><tr><th scope=\"row\">Добыча</th><td style=\"background:rgba(235,68,65,0.290)\">−10,5</td><td style=\"background:rgba(34,188,82,0.072)\">+0,1</td><td style=\"background:rgba(235,68,65,0.083)\">−0,6</td><td style=\"background:rgba(34,188,82,0.081)\">+0,5</td><td style=\"background:rgba(34,188,82,0.118)\">+2,3</td><td style=\"background:rgba(235,68,65,0.160)\">−4,3</td><td style=\"background:rgba(235,68,65,0.215)\">−6,9</td></tr>\n<tr><th scope=\"row\">Обработка</th><td style=\"background:rgba(235,68,65,0.339)\">−12,8</td><td style=\"background:rgba(34,188,82,0.072)\">+0,1</td><td style=\"background:rgba(235,68,65,0.152)\">−3,9</td><td style=\"background:rgba(34,188,82,0.175)\">+5,0</td><td style=\"background:rgba(34,188,82,0.148)\">+3,7</td><td style=\"background:rgba(235,68,65,0.244)\">−8,3</td><td style=\"background:rgba(235,68,65,0.257)\">−8,9</td></tr>\n<tr><th scope=\"row\">Энергетика</th><td style=\"background:rgba(235,68,65,0.135)\">−3,1</td><td style=\"background:rgba(34,188,82,0.167)\">+4,6</td><td style=\"background:rgba(34,188,82,0.165)\">+4,5</td><td style=\"background:rgba(34,188,82,0.167)\">+4,6</td><td style=\"background:rgba(34,188,82,0.181)\">+5,3</td><td style=\"background:rgba(34,188,82,0.175)\">+5,0</td><td style=\"background:rgba(34,188,82,0.146)\">+3,6</td></tr>\n<tr><th scope=\"row\">Водоснабжение</th><td style=\"background:rgba(235,68,65,0.171)\">−4,8</td><td style=\"background:rgba(34,188,82,0.139)\">+3,3</td><td style=\"background:rgba(34,188,82,0.087)\">+0,8</td><td style=\"background:rgba(34,188,82,0.137)\">+3,2</td><td style=\"background:rgba(34,188,82,0.160)\">+4,3</td><td style=\"background:rgba(34,188,82,0.127)\">+2,7</td><td style=\"background:rgba(34,188,82,0.102)\">+1,5</td></tr>\n<tr><th scope=\"row\">Сельское хозяйство</th><td style=\"background:rgba(34,188,82,0.188)\">+5,6</td><td style=\"background:rgba(34,188,82,0.307)\">+11,3</td><td style=\"background:rgba(34,188,82,0.154)\">+4,0</td><td style=\"background:rgba(34,188,82,0.108)\">+1,8</td><td style=\"background:rgba(34,188,82,0.272)\">+9,6</td><td style=\"background:rgba(34,188,82,0.230)\">+7,6</td><td style=\"background:rgba(235,68,65,0.118)\">−2,3</td></tr>\n<tr><th scope=\"row\">Строительство</th><td style=\"background:rgba(235,68,65,0.372)\">−14,4</td><td style=\"background:rgba(235,68,65,0.129)\">−2,8</td><td style=\"background:rgba(235,68,65,0.293)\">−10,6</td><td style=\"background:rgba(34,188,82,0.083)\">+0,6</td><td style=\"background:rgba(235,68,65,0.137)\">−3,2</td><td style=\"background:rgba(235,68,65,0.267)\">−9,4</td><td style=\"background:rgba(235,68,65,0.303)\">−11,1</td></tr>\n<tr><th scope=\"row\">Оптовая торговля</th><td style=\"background:rgba(235,68,65,0.389)\">−15,2</td><td style=\"background:rgba(235,68,65,0.131)\">−2,9</td><td style=\"background:rgba(235,68,65,0.251)\">−8,6</td><td style=\"background:rgba(235,68,65,0.095)\">−1,2</td><td style=\"background:rgba(34,188,82,0.078)\">+0,4</td><td style=\"background:rgba(235,68,65,0.255)\">−8,8</td><td style=\"background:rgba(235,68,65,0.307)\">−11,3</td></tr>\n<tr><th scope=\"row\">Розничная торговля</th><td style=\"background:rgba(235,68,65,0.347)\">−13,2</td><td style=\"background:rgba(235,68,65,0.238)\">−8,0</td><td style=\"background:rgba(235,68,65,0.265)\">−9,3</td><td style=\"background:rgba(235,68,65,0.207)\">−6,5</td><td style=\"background:rgba(235,68,65,0.125)\">−2,6</td><td style=\"background:rgba(235,68,65,0.228)\">−7,5</td><td style=\"background:rgba(235,68,65,0.293)\">−10,6</td></tr>\n<tr><th scope=\"row\">Транспорт и хранение</th><td style=\"background:rgba(235,68,65,0.431)\">−17,2</td><td style=\"background:rgba(235,68,65,0.112)\">−2,0</td><td style=\"background:rgba(235,68,65,0.209)\">−6,6</td><td style=\"background:rgba(235,68,65,0.072)\">−0,1</td><td style=\"background:rgba(34,188,82,0.078)\">+0,4</td><td style=\"background:rgba(235,68,65,0.156)\">−4,1</td><td style=\"background:rgba(235,68,65,0.181)\">−5,3</td></tr>\n<tr><th scope=\"row\">Услуги</th><td style=\"background:rgba(235,68,65,0.423)\">−16,8</td><td style=\"background:rgba(235,68,65,0.135)\">−3,1</td><td style=\"background:rgba(235,68,65,0.251)\">−8,6</td><td style=\"background:rgba(34,188,82,0.093)\">+1,1</td><td style=\"background:rgba(34,188,82,0.095)\">+1,2</td><td style=\"background:rgba(235,68,65,0.099)\">−1,4</td><td style=\"background:rgba(235,68,65,0.221)\">−7,2</td></tr>\n<tr><th scope=\"row\">Все отрасли</th><td style=\"background:rgba(235,68,65,0.356)\">−13,6</td><td style=\"background:rgba(235,68,65,0.102)\">−1,5</td><td style=\"background:rgba(235,68,65,0.196)\">−6,0</td><td style=\"background:rgba(34,188,82,0.093)\">+1,1</td><td style=\"background:rgba(34,188,82,0.104)\">+1,6</td><td style=\"background:rgba(235,68,65,0.152)\">−3,9</td><td style=\"background:rgba(235,68,65,0.228)\">−7,5</td></tr>\n</tbody></table></div>\n<small>Баланс равен разнице между долями предприятий, отметивших рост и снижение спроса. Строка «Все отрасли» рассчитана по общему ряду Банка России.</small></section>\n<section><h2>Спрос и ценовые ожидания бизнеса</h2>\n<p>В декабре 2026 года баланс оценок спроса снизился с −6,8 до <b>−8,6 п.</b> Ценовые ожидания на три месяца выросли с 18,6 до <b>20,2 п.</b></p>\n<div class=\"plot\"><canvas id=\"prices\"></canvas></div></section>\n<section><h2>Спрос и издержки бизнеса</h2>\n<p>В декабре баланс оценок издержек вырос с 41,2 до <b>42,1 п.</b> При ослаблении спроса компаниям может быть сложнее переложить рост затрат на покупателей.</p>\n<div class=\"plot\"><canvas id=\"costs\"></canvas></div>\n<small>На обоих графиках показан баланс ответов по всем отраслям в пунктах с исключением сезонности. Даты соответствуют месяцам опросов.</small>\n<p><a href=\"https://www.cbr.ru/analytics/dkp/monitoring/1226/\">Банк России · Мониторинг предприятий, декабрь 2026</a></p></section>\n<section id=\"pmiRussia\">\n<h2>Индексы PMI России</h2><small>Декабрь 2023 — ноябрь 2026 · 36 месяцев</small>\n<p>В ноябре 2026 года все три индекса были ниже 50 пунктов. Обработка — <b>48,9</b>, сводный индекс — <b>49,1</b>, услуги — <b>49,2</b>.</p>\n<small>Выше 50 — рост по сравнению с предыдущим месяцем, ниже 50 — снижение. Значение 50 означает отсутствие изменений.</small>\n<div class=\"plot\"><canvas id=\"pmiGraph\"></canvas></div>\n<details><summary>Все 36 месяцев · декабрь 2023 — ноябрь 2026</summary>\n<div class=\"scroll\"><table aria-label=\"Индексы PMI по месяцам, пункты\">\n<thead><tr><th>Месяц</th><th>Обработка</th><th>Сводный</th><th>Услуги</th></tr></thead>\n<tbody id=\"pmiRows\"></tbody></table></div></details>\n<p>Сводный PMI объединяет выпуск в промышленности и деловую активность в услугах с учётом веса секторов. В промышленный PMI также входят заказы, занятость, сроки поставок и запасы.</p>\n<small>Индексы S&amp;P Global за декабрь 2023 — ноябрь 2026 года по ежемесячным сообщениям о результатах опросов. <a href=\"https://www.pmi.spglobal.com/Public/Home/PressRelease/bfdae496ff1a46d38388fd70f5fee439#page=2\">Методика S&amp;P Global</a></small>\n</section></div><div id=\"transport\" hidden><div id=\"transportNav\" role=\"group\" aria-label=\"Транспорт и грузопотоки\">\n<button aria-pressed=\"true\" aria-controls=\"seaPanel\">Морские порты</button>\n<button aria-pressed=\"false\" aria-controls=\"railPanel\">Железные дороги</button>\n<button aria-pressed=\"false\" aria-controls=\"cargoPanel\">Структура грузов</button>\n</div>\n<div id=\"railPanel\" hidden>\n<section><h2>Погрузка на сети РЖД</h2>\n<div class=\"metrics\"><div>Ноябрь 2026<strong>90,5 млн т</strong>−3,9% год к году</div><div>Январь–ноябрь 2026<strong>1 010,4 млн т</strong>−1,1% год к году</div></div>\n<p>В ноябре погрузка снизилась на 3,9%, а грузооборот вырос на 2,3%. По оценке РЖД, грузы стали перевозить на большие расстояния.</p>\n<label>Показатель <select id=\"railMode\"><option>За месяц, млн т</option><option>За месяц, % год к году</option><option>С начала года, млн т</option></select></label>\n<div class=\"plot\"><canvas id=\"railChart\"></canvas></div>\n<small>Сравнение по месяцам. Данные округлены. Для динамики используем опубликованные РЖД темпы, где они доступны. Накопленные объёмы рассчитаны суммированием месяцев, с заменой на официальные итоги за полные годы и за 11 месяцев 2025 и 2026 годов.</small>\n<div class=\"portScroll\"><table id=\"railTable\"></table></div>\n<small>Ссылки на сводки РЖД открываются по объёму в таблице. Прочерк означает отсутствие данных.</small>\n</section></div>\n<div id=\"cargoPanel\" hidden>\n<section><h2>Погрузка РЖД по видам грузов</h2>\n<p>Ноябрь 2026 года к ноябрю 2025 года. РЖД раскрыли динамику отдельных грузов. Проценты показывают изменение объёма каждой категории.</p>\n<div id=\"railBars\"></div>\n<a href=\"https://t.me/telerzd/9079\">РЖД · ноябрь 2026 года</a></section>\n<section><h2>Доли грузов в перевалке морских портов</h2>\n<label>С начала года по <select id=\"cargoDate\"></select></label>\n<div id=\"portBars\"></div>\n<small>Доля в перевалке всех морских портов России по массе. Остаток включает категории без отдельной оценки. Железнодорожную погрузку и портовую перевалку нельзя складывать — один груз может пройти оба этапа.</small>\n<p><a id=\"cargoLink\">АСОП · исходные данные</a></p></section>\n<div id=\"cargoPlot\"></div></div>\n<div id=\"seaPanel\">\n\n<section><h2>Морские порты России</h2>\n<div class=\"metrics\">\n<div>Россия · январь–октябрь 2026<strong>747,8 млн т</strong>+2,0% к тем же месяцам 2025 года по данным АСОП</div>\n<div>Новороссийск · январь–апрель 2026<strong>51,0 млн т</strong>−4,0% год к году. За тот же период 2025 года — 53,1 млн т.</div>\n</div>\n<p>За первые четыре месяца 2026 года перевалка в Новороссийске снизилась, а в порту Восточный выросла с 27,0 до 29,7 млн тонн. Это объёмы всех терминалов каждого порта.</p>\n<small>В открытых выпусках АСОП разбивка по портам и видам грузов доступна по апрель 2026 года, по бассейнам и направлениям — по июнь. За десять месяцев опубликован общий итог по России.</small>\n</section>\n<section><h2>Динамика перевалки</h2>\n<div class=\"portTools\">\n<label>Что сравнить<select id=\"portGroup\"><option>Порты</option><option>Россия и направления</option><option>Виды грузов</option><option>Морские бассейны</option></select></label>\n<label>Показатель<select id=\"portMode\"><option>За месяц, млн т</option><option>С начала года, млн т</option><option>Месяц к тому же месяцу год назад, %</option></select></label>\n<label>Период<select id=\"portRange\"><option value=\"2020\">С 2020 года</option><option value=\"2022\">С 2022 года</option><option value=\"2024\">С 2024 года</option><option value=\"2025\">С 2025 года</option></select></label>\n</div>\n<div id=\"portChoices\"></div>\n<div class=\"plot\"><canvas id=\"portChart\"></canvas></div>\n<small>Выберите один или несколько рядов. Контейнерные грузы показаны по массе в тоннах. Для зерна, нефти и других видов грузов приведены итоги по всей России.</small>\n<details><summary>Таблица по месяцам и выпуски АСОП</summary><div class=\"portScroll\"><table id=\"portTable\"></table></div></details>\n</section>\n<section><h2>Какие порты растут быстрее</h2>\n<label>Год <select id=\"portYear\"></select></label>\n<p>Изменение за месяц к тому же месяцу предыдущего года, %. Зелёный цвет означает рост, красный — снижение.</p>\n<div class=\"portScroll\"><table id=\"portHeat\"></table></div>\n<p><small>За месяц берём разницу между двумя итогами с начала года. В январе используем опубликованный объём. Из-за округления и пересмотров оценки могут отличаться от статистики операторов. Тире означает, что для расчёта недостаточно сопоставимых данных. В 2026 году отдельные порты показаны по апрель.</small></p>\n<a href=\"https://morport.com/rus/news/zasedaniya-soveta-direktorov-i-obshchego-sobraniya-associacii-morskih-torgovyh-portov\">АСОП · итоги десяти месяцев 2026 года</a>\n</section></div></div></main>";
    charts.push({destroy(){
      panel.querySelectorAll('canvas').forEach(canvas => window.Chart?.getChart(canvas)?.destroy());
    }});

const observations=[["2024-01-09",2,0.26,null],["2024-01-15",3,0.13,null],["2024-01-22",4,0.07,null],["2024-01-29",5,0.16,null],["2024-02-05",6,0.16,null],["2024-02-12",7,0.21,null],["2024-02-19",8,0.11,null],["2024-02-26",9,0.13,null],["2024-03-04",10,0.09,"https://rosstat.gov.ru/storage/mediabank/34_06-03-2024.pdf#page=1"],["2024-03-11",11,0.0,null],["2024-03-18",12,0.06,null],["2024-03-25",13,0.11,null],["2024-04-01",14,0.1,null],["2024-04-08",15,0.16,null],["2024-04-15",16,0.12,null],["2024-04-22",17,0.08,null],["2024-05-02",18,0.06,null],["2024-05-06",19,0.09,null],["2024-05-13",20,0.17,null],["2024-05-20",21,0.11,null],["2024-05-27",22,0.1,null],["2024-06-03",23,0.17,null],["2024-06-10",24,0.12,null],["2024-06-17",25,0.17,null],["2024-06-24",26,0.22,null],["2024-07-01",27,0.66,null],["2024-07-08",28,0.27,null],["2024-07-15",29,0.11,null],["2024-07-22",30,0.11,null],["2024-07-29",31,0.08,null],["2024-08-05",32,0.0,null],["2024-08-12",33,0.05,null],["2024-08-19",34,0.04,null],["2024-08-26",35,0.03,null],["2024-09-02",36,-0.02,null],["2024-09-09",37,0.09,null],["2024-09-16",38,0.1,null],["2024-09-23",39,0.06,null],["2024-09-30",40,0.19,"https://rosstat.gov.ru/storage/mediabank/155_02-10-2024.pdf#page=1"],["2024-10-07",41,0.14,null],["2024-10-14",42,0.12,null],["2024-10-21",43,0.2,"https://rosstat.gov.ru/storage/mediabank/166_23-10-2024.pdf#page=1"],["2024-10-28",44,0.27,null],["2024-11-05",45,0.19,null],["2024-11-11",46,0.3,null],["2024-11-18",47,0.37,null],["2024-11-25",48,0.36,null],["2024-12-02",49,0.5,null],["2024-12-09",50,0.48,"https://rosstat.gov.ru/storage/mediabank/192_11-12-2024.pdf#page=1"],["2024-12-16",51,0.35,null],["2024-12-23",52,0.33,"https://rosstat.gov.ru/storage/mediabank/203_25-12-2024.pdf#page=1"],["2025-01-13",3,0.67,"https://www.rosstat.gov.ru/storage/mediabank/2_15-01-2025.html"],["2025-01-20",4,0.25,"https://www.rosstat.gov.ru/storage/mediabank/4_22-01-2025.html"],["2025-01-27",5,0.22,"https://www.rosstat.gov.ru/storage/mediabank/8_29-01-2025.html"],["2025-02-03",6,0.16,"https://www.rosstat.gov.ru/storage/mediabank/14_05-02-2025.html"],["2025-02-10",7,0.23,"https://rosstat.gov.ru/storage/mediabank/17_12-02-2025.html"],["2025-02-17",8,0.17,"https://www.rosstat.gov.ru/storage/mediabank/21_19-02-2025.html"],["2025-02-24",9,0.23,"https://www.rosstat.gov.ru/storage/mediabank/26_26-02-2025.html"],["2025-03-03",10,0.15,"https://rosstat.gov.ru/storage/mediabank/31_05-03-2025.html"],["2025-03-10",11,0.11,"https://rosstat.gov.ru/storage/mediabank/35_12-03-2025.pdf#page=1"],["2025-03-17",12,0.06,"https://rosstat.gov.ru/storage/mediabank/39_19-03-2025.html"],["2025-03-24",13,0.12,"https://rosstat.gov.ru/storage/mediabank/45_26-03-2025.html"],["2025-03-31",14,0.2,"https://rosstat.gov.ru/storage/mediabank/48_02-04-2025.html"],["2025-04-07",15,0.16,"https://rosstat.gov.ru/storage/mediabank/51_09-04-2025.html"],["2025-04-14",16,0.11,"https://www.rosstat.gov.ru/storage/mediabank/55_16-04-2025.html"],["2025-04-21",17,0.09,"https://www.rosstat.gov.ru/storage/mediabank/61_23-04-2025.html"],["2025-04-28",18,0.11,"https://rosstat.gov.ru/storage/mediabank/64_30-04-2025.html"],["2025-05-05",19,0.03,"https://www.rosstat.gov.ru/storage/mediabank/66_07-05-2025.html"],["2025-05-12",20,0.06,"https://rosstat.gov.ru/storage/mediabank/68_14-05-2025.html"],["2025-05-19",21,0.07,"https://rosstat.gov.ru/storage/mediabank/71_21-05-2025.html"],["2025-05-26",22,0.06,"https://rosstat.gov.ru/storage/mediabank/76_28-05-2025.html"],["2025-06-02",23,0.05,"https://rosstat.gov.ru/storage/mediabank/82_04-06-2025.html"],["2025-06-09",24,0.03,"https://rosstat.gov.ru/storage/mediabank/86_11-06-2025.html"],["2025-06-16",25,0.04,"https://www.rosstat.gov.ru/storage/mediabank/90_18-06-2025.html"],["2025-06-23",26,0.04,"https://rosstat.gov.ru/storage/mediabank/95_25-06-2025.html"],["2025-06-30",27,0.07,"https://rosstat.gov.ru/storage/mediabank/101_02-07-2025.html"],["2025-07-07",28,0.79,"https://rosstat.gov.ru/storage/mediabank/103_09-07-2025.html"],["2025-07-14",29,0.02,"https://rosstat.gov.ru/storage/mediabank/107_16-07-2025.pdf#page=1"],["2025-07-21",30,-0.05,"https://rosstat.gov.ru/storage/mediabank/113_23-07-2025.html"],["2025-07-28",31,-0.05,"https://rosstat.gov.ru/storage/mediabank/116_30-07-2025.pdf#page=1"],["2025-08-04",32,-0.13,"https://rosstat.gov.ru/storage/mediabank/118_06-08-2025.pdf#page=1"],["2025-08-11",33,-0.08,"https://rosstat.gov.ru/storage/mediabank/121_13-08-2025.html"],["2025-08-18",34,-0.04,"https://www.rosstat.gov.ru/storage/mediabank/125_20-08-2025.html"],["2025-08-25",35,0.02,"https://www.rosstat.gov.ru/storage/mediabank/131_27-08-2025.html"],["2025-09-01",36,-0.08,"https://rosstat.gov.ru/storage/mediabank/134_03-09-2025.pdf#page=1"],["2025-09-08",37,0.1,"https://www.rosstat.gov.ru/storage/mediabank/138_10-09-2025.html"],["2025-09-15",38,0.04,"https://rosstat.gov.ru/storage/mediabank/143_17-09-2025.pdf#page=1"],["2025-09-22",39,0.08,"https://rosstat.gov.ru/storage/mediabank/149_24-09-2025.pdf#page=1"],["2025-09-29",40,0.13,"https://rosstat.gov.ru/storage/mediabank/153_01-10-2025.html"],["2025-10-06",41,0.23,"https://rosstat.gov.ru/storage/mediabank/155_08-10-2025.pdf#page=1"],["2025-10-13",42,0.21,"https://www.rosstat.gov.ru/storage/mediabank/158_15-10-2025.html"],["2025-10-20",43,0.22,"https://rosstat.gov.ru/storage/mediabank/163_22-10-2025.pdf#page=1"],["2025-10-27",44,0.16,"https://rosstat.gov.ru/storage/mediabank/168_29-10-2025.pdf#page=1"],["2025-11-05",45,0.11,"https://www.rosstat.gov.ru/storage/mediabank/170_07-11-2025.html"],["2025-11-10",46,0.09,"https://www.rosstat.gov.ru/storage/mediabank/172_12-11-2025.html"],["2025-11-17",47,0.11,"https://www.rosstat.gov.ru/storage/mediabank/176_19-11-2025.html"],["2025-11-24",48,0.14,"https://rosstat.gov.ru/storage/mediabank/182_26-11-2025.html"],["2025-12-01",49,0.04,"https://www.rosstat.gov.ru/storage/mediabank/186_03-12-2025.html"],["2025-12-08",50,0.05,"https://rosstat.gov.ru/storage/mediabank/190_10-12-2025.pdf#page=1"],["2025-12-15",51,0.05,"https://rosstat.gov.ru/storage/mediabank/195_17-12-2025.pdf#page=1"],["2025-12-22",52,0.2,"https://www.rosstat.gov.ru/storage/mediabank/201_24-12-2025.html"],["2026-01-12",3,1.26,"https://rosstat.gov.ru/storage/mediabank/1_14-01-2026.html"],["2026-01-19",4,0.45,"https://rosstat.gov.ru/storage/mediabank/4_21-01-2026.html"],["2026-01-26",5,0.19,"https://rosstat.gov.ru/storage/mediabank/7_28-01-2026.html"],["2026-02-02",6,0.2,"https://rosstat.gov.ru/storage/mediabank/11_04-02-2026.html"],["2026-02-09",7,0.13,"https://rosstat.gov.ru/storage/mediabank/17_11-02-2026.html"],["2026-02-16",8,0.12,"https://rosstat.gov.ru/storage/mediabank/21_18-02-2026.html"],["2026-02-24",9,0.19,"https://rosstat.gov.ru/storage/mediabank/26_27-02-2026.html"],["2026-03-02",10,0.08,"https://rosstat.gov.ru/storage/mediabank/30_04-03-2026.html"],["2026-03-10",11,0.11,"https://rosstat.gov.ru/storage/mediabank/35_13-03-2026.html"],["2026-03-16",12,0.08,"https://rosstat.gov.ru/storage/mediabank/38_18-03-2026.html"],["2026-03-23",13,0.19,"https://rosstat.gov.ru/storage/mediabank/44_25-03-2026.html"],["2026-03-30",14,0.17,"https://www.rosstat.gov.ru/storage/mediabank/48_01-04-2026.html"],["2026-04-06",15,0.19,"https://rosstat.gov.ru/storage/mediabank/50_08-04-2026.html"],["2026-04-13",16,0.0,"https://rosstat.gov.ru/storage/mediabank/54_15-04-2026.html"],["2026-04-20",17,0.01,"https://rosstat.gov.ru/storage/mediabank/59_22-04-2026.html"],["2026-04-27",18,0.05,"https://rosstat.gov.ru/storage/mediabank/64_29-04-2026.pdf#page=1"],["2026-05-04",19,-0.02,"https://rosstat.gov.ru/storage/mediabank/66_06-05-2026.html"],["2026-05-12",20,0.07,"https://www.rosstat.gov.ru/storage/mediabank/69_15-05-2026.html"],["2026-05-18",21,-0.02,"https://rosstat.gov.ru/storage/mediabank/72_20-05-2026.html"],["2026-05-25",22,0.07,"https://www.rosstat.gov.ru/storage/mediabank/77_27-05-2026.html"],["2026-06-01",23,0.15,"https://www.rosstat.gov.ru/storage/mediabank/82_03-06-2026.html"],["2026-06-08",24,0.2,"https://rosstat.gov.ru/storage/mediabank/86_10-06-2026.html"],["2026-06-15",25,0.15,"https://rosstat.gov.ru/storage/mediabank/90_17-06-2026.html"],["2026-06-22",26,0.25,"https://rosstat.gov.ru/storage/mediabank/96_24-06-2026.html"],["2026-06-29",27,0.22,"https://rosstat.gov.ru/storage/mediabank/101_01-07-2026.html"],["2026-07-06",28,0.31,"https://rosstat.gov.ru/storage/mediabank/103_08-07-2026.html"],["2026-07-13",29,0.17,"https://rosstat.gov.ru/storage/mediabank/106_15-07-2026.html"],["2026-07-20",30,0.17,"https://rosstat.gov.ru/storage/mediabank/111_22-07-2026.html"],["2026-07-27",31,0.04,"https://rosstat.gov.ru/storage/mediabank/116_29-07-2026.html"],["2026-08-03",32,-0.02,"https://rosstat.gov.ru/storage/mediabank/118_05-08-2026.html"],["2026-08-10",33,-0.06,"https://rosstat.gov.ru/storage/mediabank/121_12-08-2026.html"],["2026-08-17",34,-0.02,"https://rosstat.gov.ru/storage/mediabank/124_19-08-2026.html"],["2026-08-24",35,0.01,"https://rosstat.gov.ru/storage/mediabank/129_26-08-2026.html"],["2026-08-31",36,-0.01,"https://rosstat.gov.ru/storage/mediabank/134_02-09-2026.html"],["2026-09-07",37,0.05,"https://www.rosstat.gov.ru/storage/mediabank/137_09-09-2026.html"],["2026-09-14",38,0.02,"https://rosstat.gov.ru/storage/mediabank/142_16-09-2026.html"],["2026-09-21",39,0.06,"https://rosstat.gov.ru/storage/mediabank/148_23-09-2026.html"],["2026-09-28",40,0.12,"https://rosstat.gov.ru/storage/mediabank/152_30-09-2026.html"],["2026-10-05",41,0.96,"https://rosstat.gov.ru/storage/mediabank/155_07-10-2026.html"],["2026-10-12",42,0.11,"https://rosstat.gov.ru/storage/mediabank/158_14-10-2026.html"],["2026-10-19",43,0.05,"https://rosstat.gov.ru/storage/mediabank/162_21-10-2026.html"],["2026-10-26",44,0.08,"https://rosstat.gov.ru/storage/mediabank/168_28-10-2026.html"],["2026-11-02",45,-0.04,"https://t.me/rosstat_official/4066"],["2026-11-09",46,0.12,"https://t.me/rosstat_official/4077"],["2026-11-16",47,0.19,"https://t.me/rosstat_official/4085"],["2026-11-23",48,0.3,"https://t.me/rosstat_official/4101"],["2026-11-30",49,0.19,"https://t.me/rosstat_official/4135"],["2026-12-07",50,0.31,"https://t.me/rosstat_official/4147"],["2026-12-14",51,0.25,"https://max.ru/rosstatistika/AaJ_lezxbkc"]];
const years=['2026','2025','2024'];
const colors=['#1F5CFF','#B6F03A','#0F2042'];
function series(label,data,color){return {label,data,borderColor:color,backgroundColor:color,borderWidth:2,pointRadius:2}}
function plot(id,labels,datasets,unit='%'){if (!window.Chart) {
    panel.getElementById(id).parentNode.textContent = 'График недоступен. Обновите урок.';
    return;
  }
  new Chart(panel.getElementById(id),{type:'line',data:{labels,datasets},options:{responsive:true,maintainAspectRatio:false,interaction:{mode:'index',intersect:false},scales:{x:{ticks:{maxTicksLimit:id==='week'?12:7,maxRotation:0}},y:{title:{display:true,text:unit}}}}})}
const monthlyHistory=[["09.2013",5.5,6.14,null],["10.2013",5.5,6.27,null],["11.2013",5.5,6.5,null],["12.2013",5.5,6.47,null],["01.2014",5.5,6.07,null],["02.2014",5.5,6.21,null],["03.2014",7.0,6.92,null],["04.2014",7.5,7.33,null],["05.2014",7.5,7.59,null],["06.2014",7.5,7.81,null],["07.2014",8.0,7.45,null],["08.2014",8.0,7.55,null],["09.2014",8.0,8.03,null],["10.2014",8.0,8.29,null],["11.2014",9.5,9.06,null],["12.2014",17.0,11.35,null],["01.2015",17.0,14.96,null],["02.2015",15.0,16.7,null],["03.2015",14.0,16.9,null],["04.2015",14.0,16.4,null],["05.2015",12.5,15.8,null],["06.2015",11.5,15.3,null],["07.2015",11.5,15.6,null],["08.2015",11.0,15.8,null],["09.2015",11.0,15.7,null],["10.2015",11.0,15.6,null],["11.2015",11.0,15.0,null],["12.2015",11.0,12.9,null],["01.2016",11.0,9.8,null],["02.2016",11.0,8.1,null],["03.2016",11.0,7.3,null],["04.2016",11.0,7.3,null],["05.2016",11.0,7.3,null],["06.2016",10.5,7.5,null],["07.2016",10.5,7.2,null],["08.2016",10.5,6.9,null],["09.2016",10.0,6.4,null],["10.2016",10.0,6.1,null],["11.2016",10.0,5.8,null],["12.2016",10.0,5.4,null],["01.2017",10.0,5.0,4],["02.2017",10.0,4.6,4],["03.2017",9.75,4.3,4],["04.2017",9.75,4.1,4],["05.2017",9.25,4.1,4],["06.2017",9.0,4.4,4],["07.2017",9.0,3.9,4],["08.2017",9.0,3.3,4],["09.2017",8.5,3.0,4],["10.2017",8.25,2.7,4],["11.2017",8.25,2.5,4],["12.2017",7.75,2.5,4],["01.2018",7.75,2.2,4],["02.2018",7.5,2.2,4],["03.2018",7.25,2.4,4],["04.2018",7.25,2.4,4],["05.2018",7.25,2.4,4],["06.2018",7.25,2.3,4],["07.2018",7.25,2.5,4],["08.2018",7.25,3.1,4],["09.2018",7.5,3.4,4],["10.2018",7.5,3.5,4],["11.2018",7.5,3.8,4],["12.2018",7.75,4.3,4],["01.2019",7.75,5.0,4],["02.2019",7.75,5.2,4],["03.2019",7.75,5.3,4],["04.2019",7.75,5.2,4],["05.2019",7.75,5.1,4],["06.2019",7.5,4.7,4],["07.2019",7.25,4.6,4],["08.2019",7.25,4.3,4],["09.2019",7.0,4.0,4],["10.2019",6.5,3.8,4],["11.2019",6.5,3.5,4],["12.2019",6.25,3.0,4],["01.2020",6.25,2.4,4],["02.2020",6.0,2.3,4],["03.2020",6.0,2.5,4],["04.2020",5.5,3.1,4],["05.2020",5.5,3.0,4],["06.2020",4.5,3.2,4],["07.2020",4.25,3.4,4],["08.2020",4.25,3.6,4],["09.2020",4.25,3.7,4],["10.2020",4.25,4.0,4],["11.2020",4.25,4.4,4],["12.2020",4.25,4.9,4],["01.2021",4.25,5.2,4],["02.2021",4.25,5.7,4],["03.2021",4.5,5.8,4],["04.2021",5.0,5.5,4],["05.2021",5.0,6.0,4],["06.2021",5.5,6.5,4],["07.2021",6.5,6.5,4],["08.2021",6.5,6.68,4],["09.2021",6.75,7.4,4],["10.2021",7.5,8.13,4],["11.2021",7.5,8.4,4],["12.2021",8.5,8.39,4],["01.2022",8.5,8.73,4],["02.2022",20.0,9.15,4],["03.2022",20.0,16.69,4],["04.2022",17.0,17.83,4],["05.2022",11.0,17.1,4],["06.2022",9.5,15.9,4],["07.2022",8.0,15.1,4],["08.2022",8.0,14.3,4],["09.2022",7.5,13.68,4],["10.2022",7.5,12.63,4],["11.2022",7.5,11.98,4],["12.2022",7.5,11.94,4],["01.2023",7.5,11.77,4],["02.2023",7.5,10.99,4],["03.2023",7.5,3.51,4],["04.2023",7.5,2.31,4],["05.2023",7.5,2.51,4],["06.2023",7.5,3.25,4],["07.2023",8.5,4.3,4],["08.2023",12.0,5.15,4],["09.2023",13.0,6.0,4],["10.2023",15.0,6.69,4],["11.2023",15.0,7.48,4],["12.2023",16.0,7.42,4],["01.2024",16.0,7.44,4],["02.2024",16.0,7.69,4],["03.2024",16.0,7.72,4],["04.2024",16.0,7.84,4],["05.2024",16.0,8.3,4],["06.2024",16.0,8.59,4],["07.2024",18.0,9.13,4],["08.2024",18.0,9.05,4],["09.2024",19.0,8.63,4],["10.2024",21.0,8.54,4],["11.2024",21.0,8.88,4],["12.2024",21.0,9.52,4],["01.2025",21.0,9.92,4],["02.2025",21.0,10.06,4],["03.2025",21.0,10.34,4],["04.2025",21.0,10.23,4],["05.2025",21.0,9.88,4],["06.2025",20.0,9.4,4],["07.2025",18.0,8.79,4],["08.2025",18.0,8.14,4],["09.2025",17.0,7.98,4],["10.2025",16.5,7.71,4],["11.2025",16.5,6.64,4],["12.2025",16.0,5.59,4],["01.2026",16.0,6.0,4],["02.2026",15.5,5.91,4],["03.2026",15.0,5.86,4],["04.2026",14.5,5.58,4],["05.2026",14.5,5.31,4],["06.2026",14.25,6.02,4],["07.2026",14.0,5.98,4],["08.2026",14.0,6.33,4],["09.2026",14.0,6.35,4],["10.2026",14.0,6.87,4],["11.2026",14,7.29,4]];
plot('monthly',monthlyHistory.map(row=>row[0]),[
 {...series('Ключевая ставка',monthlyHistory.map(row=>row[1]),colors[0]),pointRadius:0},
 {...series('Инфляция г/г',monthlyHistory.map(row=>row[2]),colors[1]),pointRadius:0},
 {...series('Цель 4%',monthlyHistory.map(row=>row[3]),'#64748B'),borderDash:[6,5],pointRadius:0}
]);

const expectations = [12.7, 11.9, 11.5, 11.0, 11.7, 11.9, 12.4, 12.9, 12.5, 13.4, 13.4, 13.9, 14.0, 13.7, 12.9, 13.1, 13.4, 13.0, 13.0, 13.5, 12.6, 12.6, 13.3, 13.7, 13.7, 13.1, 13.4, 12.9, 13.0, 12.4, 14.7, 13.7, 14.2, 13.2, 13.5, 13.8];
const actual = monthlyHistory.filter(row => Number(row[0].slice(3)) >= 2024);
const rates = actual.map(row => row[1]).concat(14);
const dates = actual.map(row => row[0]).concat('12.2026');
function showPulse(view) {
  const gap = view === 'gap';
  panel.querySelectorAll('.switch button').forEach(button => {
    button.setAttribute('aria-pressed',String(button.dataset.view === view));
  });
  panel.getElementById('chartNote').textContent = gap
    ? 'Ключевая ставка минус годовая инфляция за тот же месяц, п. п. Данные по ноябрь 2026 года.'
    : 'Ставка на конец месяца и ожидания на год вперёд, %. За декабрь показана ставка на 18 декабря.';
  window.Chart?.getChart(panel.getElementById('pulseChart'))?.destroy();
  if (gap) {
    const spread = actual.map(row => Math.round((row[1]-row[2])*100)/100);
    plot('pulseChart',actual.map(row=>row[0]),[series('Разница, п. п.',spread,colors[0])],'п. п.');
  } else {
    plot('pulseChart',dates,[series('Ключевая ставка',rates,colors[0]),series('Ожидания населения',expectations,'#528410')]);
  }
}
panel.querySelectorAll('.switch button').forEach(button=>{
  button.onclick=()=>showPulse(button.dataset.view);
});
showPulse('gap');
const labels=Array.from({length:Math.max(...observations.map(row=>row[1]))},(_,i)=>i+1);
const points=Object.fromEntries(years.map(year=>[year,new Map()]));
for(const [date,week,change,source] of observations){
  points[date.slice(0,4)].set(week,{date,change,source});
}
const weeks=Object.fromEntries(years.map(year=>[year,labels.map(week=>points[year].get(week)?.change ?? null)]));
plot('week',labels,years.map((y,i)=>series(y,weeks[y],colors[i])));
const format=new Intl.NumberFormat('ru',{minimumFractionDigits:2,maximumFractionDigits:2});
for(const week of labels){
  const row=panel.getElementById('values').insertRow();
  row.insertCell().textContent=week;
  for(const year of years){
    const cell=row.insertCell();
    const point=points[year].get(week);
    if(!point){cell.textContent='—';continue}
    cell.append(format.format(point.change)+'%');
    const date=document.createElement(point.source?'a':'span');
    if(point.source)date.href=point.source;
    date.textContent=point.date.slice(8)+'.'+point.date.slice(5,7);
    date.style.cssText='display:block;font-size:12px';
    cell.append(date);
  }
}

const businessData = [["01.2020", -7.0, 5.6, 18.3], ["02.2020", -4.7, 12.1, 18.6], ["03.2020", -5.4, 15.1, 19.8], ["04.2020", -25.6, 12.4, 26.6], ["05.2020", -40.1, 12.3, 26.4], ["06.2020", -27.5, 13.0, 26.7], ["07.2020", -13.2, 13.1, 26.4], ["08.2020", -7.3, 13.6, 26.7], ["09.2020", -5.5, 14.8, 26.2], ["10.2020", -6.2, 16.1, 26.4], ["11.2020", -10.0, 16.1, 29.2], ["12.2020", -10.1, 14.2, 29.4], ["01.2021", -7.0, 15.5, 27.9], ["02.2021", -4.6, 16.3, 28.9], ["03.2021", -3.2, 18.3, 30.2], ["04.2021", 0.6, 20.0, 31.5], ["05.2021", 3.0, 21.5, 33.5], ["06.2021", 0.4, 22.8, 36.3], ["07.2021", -0.1, 22.5, 37.0], ["08.2021", -1.3, 21.4, 36.8], ["09.2021", -0.5, 20.1, 35.7], ["10.2021", -0.1, 20.7, 36.4], ["11.2021", -2.7, 20.4, 36.5], ["12.2021", -1.9, 20.8, 37.0], ["01.2022", 0.5, 22.9, 37.3], ["02.2022", -2.4, 22.3, 36.7], ["03.2022", -8.8, 42.4, 50.2], ["04.2022", -11.2, 33.2, 58.6], ["05.2022", -11.0, 23.8, 50.6], ["06.2022", -8.4, 18.8, 42.1], ["07.2022", -5.1, 16.9, 38.1], ["08.2022", -5.1, 14.8, 32.6], ["09.2022", -2.3, 15.1, 30.7], ["10.2022", -8.2, 15.6, 31.1], ["11.2022", -7.3, 17.1, 29.7], ["12.2022", -3.0, 17.7, 31.0], ["01.2023", -2.8, 15.9, 33.4], ["02.2023", -1.3, 16.5, 31.2], ["03.2023", 0.5, 17.1, 29.5], ["04.2023", 2.5, 17.8, 29.8], ["05.2023", 1.1, 17.3, 29.2], ["06.2023", 3.7, 17.0, 30.5], ["07.2023", 2.3, 18.8, 31.6], ["08.2023", 1.5, 23.3, 35.4], ["09.2023", 3.0, 24.5, 41.2], ["10.2023", 0.7, 23.9, 42.7], ["11.2023", 0.0, 22.0, 39.3], ["12.2023", 1.6, 21.0, 37.5], ["01.2024", 1.3, 20.4, 34.4], ["02.2024", 0.4, 19.3, 33.2], ["03.2024", 5.0, 19.4, 31.3], ["04.2024", 3.8, 20.3, 32.4], ["05.2024", 5.2, 21.2, 32.1], ["06.2024", 6.1, 22.9, 32.9], ["07.2024", 2.6, 22.7, 32.9], ["08.2024", 1.4, 22.1, 35.7], ["09.2024", -1.8, 22.3, 36.2], ["10.2024", -1.1, 23.2, 36.8], ["11.2024", -1.4, 25.3, 39.4], ["12.2024", -2.8, 26.9, 42.7], ["01.2025", -2.8, 26.3, 40.6], ["02.2025", -1.3, 23.0, 40.7], ["03.2025", -2.6, 20.2, 36.5], ["04.2025", -3.4, 19.6, 35.3], ["05.2025", -1.7, 18.9, 33.7], ["06.2025", -3.2, 19.0, 31.3], ["07.2025", -5.6, 18.5, 34.1], ["08.2025", -4.5, 18.2, 35.5], ["09.2025", -5.8, 17.1, 33.6], ["10.2025", -6.1, 19.1, 36.6], ["11.2025", -4.5, 22.5, 35.0], ["12.2025", -5.6, 24.1, 32.9], ["01.2026", -3.3, 29.1, 36.2], ["02.2026", -8.8, 20.1, 45.1], ["03.2026", -9.0, 19.6, 37.4], ["04.2026", -6.6, 18.6, 38.5], ["05.2026", -5.5, 16.7, 38.1], ["06.2026", -5.3, 16.1, 35.0], ["07.2026", -9.3, 20.4, 46.2], ["08.2026", -10.2, 21.0, 44.4], ["09.2026", -10.5, 22.0, 42.8], ["10.2026", -6.5, 20.7, 42.7], ["11.2026", -6.8, 18.6, 41.2], ["12.2026", -8.6, 20.2, 42.1]];
function initPorts(){
  const el=id=>panel.getElementById(id);
  const choices=el('portChoices');
  if(choices.children.length) return;
  const [names,reports]=[["Новороссийск","Усть-Луга","Восточный","Приморск","Санкт-Петербург","Владивосток","Ванино","Тамань","Находка","Туапсе","Мурманск","Сабетта","Все порты России","Сухие грузы","Наливные грузы","Экспорт","Импорт","Транзит","Каботаж","Уголь","Зерно","Контейнеры","Удобрения","Чёрные металлы","Нефть","Нефтепродукты","Сжиженный газ","Арктический","Балтийский","Азово-Черноморский","Каспийский","Дальневосточный"],{"2020-01":["gruzooborot-morskih-portov-rossii-za-yanvar-2020-g",[12.9,9.1,6.1,6.0,4.7,1.7,2.4,1.7,2.1,2.0,5.2,2.4,68.6,28.7,39.9,54.1,2.8,5.8,5.9,13.4,2.7,4.6,1.4,2.3,23.2,13.2,3.1,8.6,22.2,20.5,0.7,16.5]],"2020-02":["gruzooborot-morskih-portov-rossii-za-2-mesyaca-2020-g",[24.9,17.9,12.3,11.2,9.2,3.4,4.3,3.3,4.3,3.9,9.7,4.8,132.4,54.9,77.5,104.1,5.6,11.1,11.6,24.9,5.5,9.1,2.5,4.5,44.5,26.1,5.8,16.4,43.0,39.3,1.4,32.2]],"2020-03":["gruzooborot-morskih-portov-rossii-za-3-mesyaca-2020-g",[39.7,27.0,19.4,16.3,14.8,5.3,7.2,5.6,6.7,6.5,14.5,7.3,207.1,88.3,118.8,162.6,8.8,17.7,18.0,39.9,10.0,14.3,4.1,6.5,68.6,39.7,8.9,24.9,65.1,64.1,2.2,50.8]],"2020-04":["gruzooborot-morskih-portov-rossii-za-4-mesyaca-2020-g",[53.1,36.3,26.0,21.9,19.7,7.2,10.3,7.2,9.1,8.6,19.5,9.7,280.1,121.8,158.3,220.5,12.1,23.0,24.5,54.9,14.4,19.3,5.8,8.4,92.0,52.3,11.8,33.1,87.8,86.5,3.0,69.7]],"2020-05":["gruzooborot-morskih-portov-rossii-za-5-mesyacev-2020-g",[63.7,45.3,32.9,27.9,24.9,9.3,13.7,8.7,11.3,11.3,23.4,12.0,351.5,155.9,195.6,277.9,15.1,27.9,30.6,71.5,17.0,24.1,7.6,null,112.7,65.6,14.6,41.0,110.9,105.8,3.5,90.4]],"2020-06":["gruzooborot-morskih-portov-rossii-za-6-mesyacev-2020-g-0",[73.5,53.8,39.0,29.5,29.9,11.3,16.2,10.0,13.5,13.5,27.4,14.1,410.4,185.7,224.7,324.1,17.9,32.2,36.2,86.0,17.5,28.5,9.4,null,128.8,75.8,16.7,46.8,127.9,122.8,4.2,108.7]],"2020-07":["gruzooborot-morskih-portov-rossii-za-7-mesyacev-2020-g",[83.7,61.2,45.6,31.8,34.6,13.6,19.1,11.5,16.0,15.3,32.0,16.2,474.8,221.3,253.5,374.1,21.0,36.8,42.9,103.3,21.7,33.1,11.0,null,145.3,85.5,19.0,54.5,144.9,141.7,4.9,128.8]],"2020-08":["gruzooborot-morskih-portov-rossii-za-8-mesyacev-2020-g",[94.2,69.1,51.9,34.8,39.5,15.8,21.8,13.3,18.2,17.8,37.1,18.5,544.2,259.4,284.8,427.2,23.9,42.0,51.1,120.8,28.5,37.9,12.7,null,163.1,96.0,21.5,63.6,162.9,163.8,5.6,148.2]],"2020-09":["gruzooborot-morskih-portov-rossii-za-9-mesyacev-2020-g",[105.4,76.6,58.2,38.4,44.3,17.8,25.1,15.2,20.1,19.0,41.4,20.8,611.5,295.8,315.7,480.6,26.9,46.2,57.8,138.1,34.4,42.4,14.1,null,181.0,106.3,24.0,71.5,181.1,185.4,6.2,167.3]],"2020-10":["gruzooborot-morskih-portov-rossii-za-10-mesyacev-2020-goda",[117.4,85.0,65.0,41.8,49.4,20.2,28.1,17.4,22.2,22.0,46.6,23.1,681.9,333.3,348.6,535.8,30.2,51.2,64.7,155.4,40.4,47.6,15.8,22.2,198.9,118.1,26.7,79.9,200.6,208.2,6.9,186.2]],"2020-11":["gruzooborot-morskih-portov-rossii-za-11-mesyacev-2020-g",[129.5,93.4,71.1,45.4,54.5,22.3,30.7,19.6,24.4,24.3,51.1,25.4,750.7,369.1,381.6,590.6,33.2,56.1,70.8,171.9,45.8,52.5,17.5,24.3,216.4,130.3,29.6,87.8,220.2,230.8,7.5,204.5]],"2020-12":["gruzooborot-morskih-portov-rossii-za-12-mesyacev-2020-goda",[141.8,102.6,77.4,49.3,59.9,24.7,33.5,22.0,26.8,26.8,56.1,27.8,820.8,404.7,416.1,646.6,36.6,61.6,76.0,188.6,50.3,57.7,19.2,26.9,235.1,142.6,32.6,96.0,241.5,252.0,8.1,223.2]],"2021-01":["gruzooborot-morskih-portov-rossii-za-yanvar-2021-g",[10.0,9.4,5.8,4.4,4.7,2.0,2.9,1.2,2.1,2.1,4.5,2.4,63.5,30.2,33.3,51.0,2.8,4.4,5.4,14.2,3.8,4.5,1.3,2.4,18.1,11.8,3.0,7.6,21.1,17.5,0.6,16.7]],"2021-02":["gruzooborot-morskih-portov-rossii-za-2-mesyaca-2021-g",[22.8,16.9,11.8,8.4,9.2,4.3,5.9,4.1,4.4,4.2,9.1,4.5,128.3,61.0,67.3,102.6,5.6,10.1,10.0,28.4,8.1,9.2,2.7,4.7,36.7,23.9,5.8,14.9,39.0,39.2,1.2,34.0]],"2021-03":["gruzooborot-morskih-portov-rossii-za-3-mesyaca-2021-g",[35.0,25.5,18.8,12.6,14.4,7.0,9.3,7.4,6.9,6.4,13.8,6.9,198.1,95.3,102.8,158.0,9.0,15.7,15.4,45.8,10.8,14.6,4.4,7.3,55.8,37.0,8.5,23.0,59.1,60.9,1.9,53.2]],"2021-04":["gruzooborot-morskih-portov-rossii-za-4-mesyaca-2021-goda",[46.9,34.5,25.3,16.9,20.0,9.7,12.5,10.7,9.6,8.9,18.8,9.2,268.8,130.1,138.7,215.0,12.5,21.1,20.2,64.7,12.6,19.9,6.1,10.0,75.1,49.7,11.8,30.9,80.4,81.9,2.5,73.1]],"2021-05":["gruzooborot-morskih-portov-rossii-za-5-mesyacev-2021-g",[58.5,43.8,31.9,21.6,25.4,12.2,15.7,13.5,12.1,11.3,23.1,11.7,340.5,165.3,175.2,271.9,16.3,26.5,25.8,83.4,14.4,25.3,7.7,12.5,95.8,62.5,14.7,38.7,102.3,102.6,3.1,93.8]],"2021-06":["gruzooborot-morskih-portov-rossii-za-6-mesyacev-2021-g",[71.5,52.9,38.2,26.1,30.6,14.6,18.3,16.5,14.4,13.6,27.5,13.9,412.1,200.8,211.3,328.7,20.0,32.0,31.4,101.5,17.1,30.4,9.2,15.1,116.8,74.7,17.3,46.3,123.5,125.5,3.7,113.1]],"2021-07":["gruzooborot-morskih-portov-rossii-za-7-mesyacev-2021-g",[82.7,61.5,44.6,30.2,36.3,17.0,21.6,20.0,16.5,15.5,32.4,16.3,482.9,237.8,245.1,382.4,23.3,37.4,39.8,120.5,20.3,35.6,10.8,17.7,136.5,86.4,19.3,54.8,144.4,147.2,4.2,132.3]],"2021-08":["gruzooborot-morskih-portov-rossii-za-8-mesyacev-2021-g",[93.7,null,50.6,null,null,19.5,24.3,23.1,18.3,17.7,37.0,18.0,552.8,274.2,278.6,439.6,26.6,41.8,44.8,137.4,26.4,40.5,12.1,19.4,154.9,99.4,20.9,62.5,165.6,169.9,4.8,150.0]],"2021-09":["gruzooborot-morskih-portov-rossii-za-9-mesyacev-2021-g",[104.8,80.0,56.7,38.3,46.5,22.1,27.4,25.7,20.3,19.6,41.3,20.3,621.5,309.8,311.7,493.7,29.5,46.7,51.6,154.4,31.8,45.0,13.8,21.5,173.8,110.5,23.6,70.4,186.2,191.0,5.4,168.5]],"2021-10":["gruzooborot-morskih-portov-rossii-za-10-mesyacev-2021-g",[117.5,89.4,64.3,43.2,51.8,24.7,30.4,29.4,22.6,21.7,45.9,22.9,695.4,346.5,348.9,551.4,33.2,52.5,58.2,172.2,35.6,50.6,15.3,24.4,195.8,122.7,26.2,78.7,208.2,213.9,6.0,188.6]],"2021-11":["gruzooborot-morskih-portov-rossii-za-11-mesyacev-2021-g",[128.8,99.2,70.8,48.2,56.8,27.1,32.9,32.3,24.6,23.1,50.3,25.4,763.7,379.1,384.6,605.2,36.8,57.9,63.8,187.5,38.7,55.6,17.3,26.7,216.3,134.2,29.3,86.6,230.5,233.8,6.5,206.2]],"2021-12":["gruzooborot-morskih-portov-rossii-za-12-mesyacev-2021-g",[142.8,109.2,77.7,53.0,62.0,29.6,35.4,35.8,26.8,24.7,54.5,27.9,835.2,412.8,422.4,660.9,40.5,64.2,69.5,202.7,42.4,61.2,19.3,29.0,238.1,146.7,32.3,94.3,252.8,256.8,7.0,224.3]],"2022-01":["gruzooborot-morskih-portov-rossii-za-yanvar-2022-g",[12.3,9.4,6.7,5.3,4.9,2.5,2.8,3.0,2.0,1.6,5.0,2.4,69.4,30.8,38.6,54.4,3.9,5.6,5.5,14.2,2.4,5.4,1.9,2.4,21.9,13.0,3.3,8.5,22.1,20.4,0.5,17.9]],"2022-02":["gruzooborot-morskih-portov-rossii-za-2-mesyaca-2022-g",[24.7,17.8,13.1,9.9,9.6,5.1,5.8,6.7,4.1,3.6,9.5,4.8,136.7,62.2,74.5,107.1,7.5,11.3,10.8,28.8,5.2,10.6,3.6,5.0,41.4,25.7,6.4,16.3,41.9,42.3,0.9,35.3]],"2022-03":["gruzooborot-morskih-portov-rossii-za-1-kvartal-2022-g",[36.6,26.1,19.8,14.8,12.7,7.6,8.8,10.5,6.2,5.1,13.5,7.3,200.2,90.1,null,157.2,10.3,16.3,16.4,43.2,7.6,14.4,4.7,6.9,62.8,36.1,9.8,23.9,60.5,61.0,1.3,53.5]],"2022-04":["gruzooborot-morskih-portov-rossii-za-4-mesyaca-2022-g",[49.6,36.6,26.6,20.4,15.5,10.2,12.1,14.1,8.2,6.1,17.8,9.8,269.2,121.0,148.2,212.6,12.6,21.5,22.5,59.1,10.6,17.8,6.3,9.0,86.0,47.4,12.9,31.9,81.2,82.0,1.7,72.4]],"2022-05":["gruzooborot-morskih-portov-rossii-za-5-mesyaca-2022-g",[64.1,47.4,33.0,25.8,18.7,12.8,15.2,17.1,10.3,7.5,23.3,12.3,340.7,155.0,185.7,269.3,15.4,27.4,28.6,77.7,13.0,21.0,8.3,11.2,109.7,57.7,16.0,40.7,102.7,104.0,2.2,91.1]],"2022-06":["gruzooborot-morskih-portov-rossii-za-6-mesyacev-2022-g",[74.7,58.4,39.8,30.5,21.4,15.4,18.7,21.4,12.5,9.3,27.9,14.5,410.0,190.0,220.0,325.9,17.8,31.9,34.4,97.3,15.3,24.1,10.7,13.5,130.6,68.3,18.6,48.4,123.3,124.7,2.6,111.0]],"2022-07":["gruzooborot-morskih-portov-rossii-za-7-mesyacev-2022-g",[86.4,69.1,46.7,35.3,24.2,18.2,21.8,25.4,15.0,11.3,32.4,16.8,482.0,225.8,256.2,383.1,20.6,36.3,41.9,116.8,18.6,27.2,12.6,15.6,151.9,80.1,21.1,56.5,143.6,147.6,3.1,131.2]],"2022-08":["gruzooborot-morskih-portov-rossii-za-8-mesyacev-2022-g",[97.9,79.8,53.9,39.8,26.6,21.4,25.1,28.4,17.4,13.6,37.5,18.9,553.3,260.9,292.4,439.3,24.1,40.6,49.3,133.8,23.6,30.8,14.8,17.9,173.2,91.9,23.5,65.2,163.5,169.9,3.7,151.0]],"2022-09":["gruzooborot-morskih-portov-rossii-za-9-mesyacev-2022-g",[108.6,89.6,60.6,44.0,29.4,24.0,28.1,31.2,19.4,15.5,41.7,21.2,619.2,293.3,325.9,491.8,26.7,44.6,56.2,150.3,28.4,34.1,16.7,19.5,192.6,102.7,26.2,72.9,182.0,190.7,4.2,169.4]],"2022-10":["gruzooborot-morskih-portov-rossii-za-10-mesyacev-2022-g",[120.3,101.4,68.6,48.2,32.6,26.8,31.3,35.0,21.8,17.6,46.6,23.6,694.5,332.8,361.7,552.6,29.7,48.5,63.7,171.0,34.1,37.8,19.2,21.4,213.3,114.1,29.2,81.9,203.6,214.3,4.7,190.0]],"2022-11":["gruzooborot-morskih-portov-rossii-za-11-mesyacev-2022-g",[133.0,113.0,75.4,52.9,35.6,29.6,34.2,38.7,23.7,19.5,51.2,25.9,768.2,369.2,399.0,610.3,33.0,54.4,70.4,189.0,39.9,41.4,21.8,22.9,234.9,126.2,32.0,89.9,225.2,238.3,5.4,209.4]],"2022-12":["gruzooborot-morskih-portov-rossii-za-12-mesyacev-2022-g",[147.4,124.1,82.3,57.1,38.8,32.2,37.6,42.8,25.8,21.7,56.3,28.4,841.5,404.7,436.8,667.5,36.3,60.7,77.0,206.5,45.1,45.3,24.2,24.5,256.0,138.8,35.2,98.5,245.5,263.6,6.0,227.8]],"2023-01":["gruzooborot-morskih-portov-rossii-za-yanvar-2023-g",[14.3,11.5,7.7,6.0,3.0,2.7,2.8,4.2,2.2,2.2,5.1,2.4,74.9,34.3,40.6,59.4,3.3,5.7,6.5,15.9,5.1,4.0,2.5,1.6,24.0,12.8,2.9,8.3,22.4,25.2,0.4,18.6]],"2023-02":["gruzooborot-morskih-portov-rossii-za-yanvar-fevral-2023-g",[24.7,22.6,14.9,11.3,6.0,5.1,5.2,6.9,4.4,3.7,9.5,4.6,140.3,65.4,74.9,111.4,6.0,10.7,12.3,31.7,9.4,7.7,4.7,3.2,44.1,23.4,6.0,15.9,43.5,43.8,0.9,36.2]],"2023-03":["gruzooborot-morskih-portov-rossii-za-yanvar-mart-2023-g",[40.6,32.8,22.8,16.9,9.6,8.1,9.0,11.4,7.1,6.0,15.0,7.0,220.2,105.4,114.8,173.9,9.5,17.2,19.6,51.1,15.7,12.1,7.4,5.2,68.6,35.0,8.9,24.6,64.8,72.2,1.6,57.0]],"2023-04":["gruzooborot-morskih-portov-rossii-za-yanvar-aprel-2023-g",[55.2,43.0,30.1,23.1,13.9,10.9,12.1,15.4,9.4,8.2,20.1,9.6,300.5,146.4,154.1,236.7,13.0,22.8,28.0,70.0,22.4,16.5,10.5,7.4,92.5,46.0,12.4,33.0,87.7,100.1,2.1,77.6]],"2023-05":["gruzooborot-morskih-portov-rossii-za-yanvar-may-2023-g",[69.4,52.8,37.3,29.1,18.1,13.8,15.7,18.8,11.6,10.7,25.1,11.8,379.0,186.2,192.8,298.4,16.4,28.2,36.0,88.9,28.2,20.9,13.5,9.4,117.4,56.1,15.4,41.1,109.6,126.6,2.8,98.9]],"2023-06":["gruzooborot-morskih-portov-rossii-za-yanvar-iyun-2023-g",[82.9,61.6,44.0,34.2,22.4,16.7,18.6,22.3,13.6,12.8,30.5,13.9,453.3,224.7,228.6,356.4,19.8,33.5,43.6,107.5,33.4,24.9,16.6,11.2,140.3,65.6,17.9,49.5,129.8,151.2,3.6,119.2]],"2023-07":["gruzooborot-morskih-portov-rossii-za-yanvar-iyul-2023-g",[96.3,70.2,51.2,38.6,26.4,19.7,21.9,25.2,15.9,14.9,35.2,16.1,526.8,263.9,262.9,413.0,22.8,38.9,52.1,125.9,39.7,28.9,19.8,13.0,161.5,75.5,20.2,57.7,149.0,174.9,4.3,140.9]],"2023-08":["gruzooborot-morskih-portov-rossii-za-yanvar-avgust-2023-g",[109.8,78.3,58.4,43.3,31.1,22.4,24.5,28.9,18.1,17.1,40.1,18.1,601.3,304.3,297.0,470.9,25.9,44.3,60.2,143.8,47.7,33.0,23.3,14.7,182.7,85.5,22.4,65.8,168.6,200.9,5.0,161.0]],"2023-09":["gruzooborot-morskih-portov-rossii-za-yanvar-sentyabr-2023-g",[123.1,87.6,65.4,47.5,35.5,25.3,27.4,32.6,20.5,19.4,44.3,20.3,675.3,344.4,330.9,527.9,29.0,49.8,68.6,161.6,54.8,37.3,26.5,16.4,204.3,94.5,25.0,73.5,188.6,226.5,5.7,181.0]],"2023-10":["gruzooborot-morskih-portov-rossii-za-yanvar-oktyabr-2023-g",[136.7,96.0,72.2,52.6,40.2,28.1,30.1,35.6,23.0,21.6,48.7,22.9,749.3,382.0,367.3,585.4,32.3,55.1,76.5,177.6,61.7,41.3,30.1,18.2,228.3,103.2,28.0,81.8,208.8,251.3,6.5,200.9]],"2023-11":["gruzooborot-morskih-portov-rossii-za-yanvar-noyabr-2023-g",[146.7,104.0,79.3,57.7,44.9,30.8,32.5,37.3,25.3,22.8,53.0,25.3,811.9,413.0,398.9,634.5,35.3,59.2,82.9,191.1,65.8,45.4,33.4,19.8,248.0,111.5,30.9,89.6,228.3,267.5,7.2,219.3]],"2023-12":["gruzooborot-morskih-portov-rossii-za-yanvar-dekabr-2023-g",[161.4,112.5,86.6,63.1,49.6,33.5,35.0,40.5,27.6,24.8,57.8,27.8,883.8,446.9,436.9,690.5,38.6,65.2,89.5,205.6,70.6,50.1,36.7,21.3,272.2,121.5,34.1,97.9,248.6,291.4,7.8,238.1]],"2024-01":["gruzooborot-morskih-portov-rossii-za-yanvar-2024-g",[14.0,9.0,7.0,6.2,4.4,2.8,1.6,3.5,2.2,2.0,4.4,2.6,71.0,32.8,38.2,55.9,3.2,6.2,5.8,14.4,5.4,4.2,3.3,1.6,23.2,10.6,3.4,7.8,21.6,24.0,0.7,16.9]],"2024-02":["gruzooborot-morskih-portov-rossii-za-2-mesyaca-2024-g",[27.6,17.6,14.5,11.4,8.9,5.7,4.2,6.5,4.5,3.3,8.5,5.0,139.6,67.2,72.4,109.7,6.5,11.7,11.7,28.9,11.3,8.9,6.6,3.1,44.5,19.9,6.2,15.0,41.8,46.2,1.4,35.2]],"2024-03":["gruzooborot-morskih-portov-rossii-za-1-kvartal-2024-g",[43.0,27.7,21.8,16.8,13.4,8.9,6.4,8.1,7.1,4.9,13.6,7.4,214.3,103.5,110.8,167.9,9.8,17.5,19.1,43.4,18.0,13.6,10.2,4.9,69.0,29.7,9.4,23.5,63.7,70.6,2.2,54.3]],"2024-04":["gruzooborot-morskih-portov-rossii-za-4-mesyaca-2024-g",[58.0,36.8,29.3,22.8,18.2,12.3,9.2,9.0,9.6,6.5,17.9,9.8,288.4,141.8,146.6,225.9,13.4,23.2,25.8,59.5,25.3,18.3,13.9,6.7,92.6,37.8,12.7,31.0,85.5,93.8,3.0,75.1]],"2024-05":["gruzooborot-morskih-portov-rossii-za-5-mesyacev-2024-g",[71.5,57.0,36.7,27.8,22.9,15.6,11.7,10.8,12.1,8.8,22.8,12.4,373.0,181.0,192.0,295.1,17.0,28.4,32.5,77.2,31.5,23.1,17.6,8.3,115.3,56.2,16.0,39.3,117.1,116.8,3.8,96.0]],"2024-06":["gruzooborot-morskih-portov-rossii-za-pervoe-polugodie-2024-goda",[86.1,68.7,44.1,32.6,27.4,18.8,14.1,13.1,14.4,10.4,27.3,14.7,448.6,219.9,228.7,354.7,20.7,34.3,38.8,95.4,37.1,27.7,21.3,9.7,138.2,66.7,18.5,null,null,null,null,null]],"2024-07":["gruzooborot-morskih-portov-rossii-za-7-mesyacev-2024-g",[99.4,79.7,51.3,37.1,31.6,21.8,16.6,15.8,16.7,12.4,31.7,17.0,521.8,257.8,264.0,411.6,24.2,40.1,46.0,112.6,42.6,32.1,25.0,11.0,160.0,77.5,20.6,55.0,162.0,162.8,5.0,137.0]],"2024-08":["gruzooborot-morskih-portov-rossii-za-8-mesyacev-2024-g",[113.0,91.1,58.4,41.5,35.4,25.0,18.9,18.2,19.0,14.5,35.7,19.4,596.2,296.4,299.8,470.2,27.8,45.1,null,128.8,50.2,36.4,28.6,12.5,181.6,88.1,23.4,62.6,183.8,186.9,5.6,157.3]],"2024-09":["gruzooborot-morskih-portov-rossii-za-yanvar-sentyabr-2024-goda",[125.8,102.8,65.3,46.1,39.7,27.6,21.6,20.8,21.0,16.4,38.9,21.7,667.4,332.4,335.0,526.5,31.5,50.0,59.3,143.4,56.9,40.8,32.2,14.1,202.4,98.9,26.1,69.4,206.5,209.4,6.2,175.9]],"2024-10":["gruzooborot-morskih-portov-rossii-za-yanvar-oktyabr-2024-goda",[139.1,113.3,72.9,51.6,43.8,31.1,24.5,23.3,23.7,18.1,43.4,24.2,743.0,370.8,372.2,586.6,35.2,54.8,66.5,159.1,64.2,45.5,35.9,15.6,225.0,109.3,29.6,77.4,228.8,233.0,6.9,197.1]],"2024-11":["gruzooborot-morskih-portov-rossii-za-yanvar-noyabr-2024-goda",[151.9,124.3,79.8,56.1,48.5,34.2,26.5,25.7,26.2,19.6,47.6,26.6,815.1,407.1,408.0,643.3,39.1,59.6,73.1,173.7,69.7,50.6,39.3,17.4,246.4,119.7,32.6,85.9,251.1,254.2,7.6,216.2]],"2024-12":["gruzooborot-morskih-portov-rossii-za-yanvar-dekabr-2024-goda",[164.8,135.0,87.7,60.7,52.0,37.4,29.3,28.3,28.7,21.4,52.1,29.2,886.3,441.1,445.2,699.7,42.9,64.9,78.7,188.1,74.8,55.5,42.5,19.0,267.5,131.1,36.3,92.9,273.0,275.7,8.1,236.5]],"2025-01":["gruzooborot-morskih-portov-rossii-za-yanvar-2025-goda",[12.9,11.0,6.5,6.1,4.8,3.2,2.6,3.0,2.5,1.8,4.4,2.4,71.6,34.2,37.3,57.3,3.6,5.2,5.5,15.3,3.8,4.6,3.9,2.1,21.2,11.6,3.4,7.5,23.6,21.7,0.7,18.1]],"2025-02":["gruzooborot-morskih-portov-rossii-za-yanvar-fevral-2025-goda",[25.3,20.9,12.5,11.1,9.5,6.1,5.2,5.7,4.7,3.4,8.0,4.7,135.5,64.5,71.0,107.7,6.6,11.2,9.9,29.2,6.5,8.8,7.6,3.8,41.5,21.3,6.4,13.9,44.9,40.6,1.2,34.9]],"2025-03":["gruzooborot-morskih-portov-rossii-za-pervyy-kvartal-2025-goda",[39.3,32.2,19.7,16.4,14.3,9.5,8.2,7.8,7.2,5.3,12.4,7.1,208.2,98.4,109.8,164.4,10.1,18.0,15.7,43.9,9.2,13.7,12.1,5.9,65.0,32.5,9.7,21.5,68.1,62.6,1.7,54.4]],"2025-04":["gruzooborot-morskih-portov-rossii-za-4-mesyaca-2025-goda",[53.1,43.3,27.0,21.3,19.1,12.9,11.3,9.7,9.5,6.9,16.4,9.6,280.7,133.7,146.9,221.3,13.7,24.2,21.5,60.8,12.1,18.2,15.6,8.0,87.6,42.9,13.0,28.7,90.6,83.3,2.2,75.8]],"2025-05":["gruzooborot-morskih-portov-rossii-za-yanvar-may-2025-goda",[67.2,54.6,34.2,26.2,24.0,16.3,14.3,11.7,11.9,8.9,21.0,12.0,355.3,170.6,184.7,279.8,17.6,30.2,27.7,78.3,14.6,23.1,19.8,10.3,110.8,53.3,16.2,36.4,113.6,104.5,2.7,98.0]],"2025-06":["gruzooborot-morskih-portov-rossii-za-yanvar-iyun-2025-goda",[80.3,65.9,40.7,31.2,28.1,19.7,17.9,12.9,14.0,10.7,25.3,14.4,425.2,204.4,220.8,334.4,20.9,36.4,33.5,95.7,16.4,27.3,23.2,12.0,133.5,63.3,19.0,44.0,135.8,123.5,3.1,118.7]],"2025-07":["gruzooborot-morskih-portov-rossii-za-yanvar-iyul-2025-goda",[94.1,77.4,48.1,36.0,32.6,23.6,21.8,14.8,16.3,12.8,28.7,16.4,498.8,242.2,256.7,391.6,24.2,43.1,40.0,114.7,19.7,31.3,27.1,13.8,156.9,73.1,21.1,50.8,158.4,144.5,3.9,141.2]],"2025-08":["gruzooborot-morskih-portov-rossii-za-yanvar-avgust-2025-goda",[108.8,88.0,56.0,41.5,37.1,27.3,25.7,17.3,18.8,15.2,31.9,18.1,576.3,283.0,293.3,452.4,27.6,49.4,46.9,132.8,26.0,35.8,31.2,15.9,179.7,84.0,23.2,57.0,181.1,169.4,4.9,164.0]],"2025-09":["gruzooborot-morskih-portov-rossii-za-yanvar-sentyabr-2025-goda",[124.2,99.1,63.1,47.2,41.3,30.7,29.2,19.9,21.0,16.8,36.3,20.4,653.4,322.6,330.8,512.3,30.9,56.1,54.1,150.8,32.1,40.1,35.0,17.4,204.9,92.9,26.0,65.1,203.9,193.2,5.7,185.5]],"2025-10":["gruzooborot-morskih-portov-rossii-za-yanvar-oktyabr-2025-goda",[140.1,110.3,70.0,52.6,45.5,34.0,32.9,23.0,23.1,18.7,40.0,23.9,732.6,362.9,369.7,574.7,34.1,62.1,61.9,168.8,39.4,44.4,38.7,19.3,229.5,102.1,30.4,73.3,226.6,219.1,6.5,207.1]],"2025-11":["gruzooborot-morskih-portov-rossii-za-yanvar-noyabr-2025-goda",[153.9,119.8,77.5,57.7,50.1,37.9,37.5,26.5,25.6,20.0,43.5,26.6,808.7,403.7,405.0,635.6,37.7,66.9,null,187.0,46.5,49.1,42.1,21.2,251.7,110.8,33.8,80.4,247.8,242.7,7.6,230.2]],"2025-12":["gruzooborot-morskih-portov-rossii-za-2025-god",[168.0,130.5,84.7,63.9,54.6,41.6,42.1,29.5,28.1,21.8,47.0,29.1,884.5,441.7,442.8,696.6,41.2,71.5,75.2,202.9,52.2,54.0,45.9,23.0,274.9,121.1,37.2,87.1,271.3,265.4,8.6,252.1]],"2026-01":["gruzooborot-morskih-portov-rossii-za-yanvar-2026-goda",[10.6,11.1,6.8,6.3,4.3,2.6,3.6,1.9,2.2,1.2,4.5,2.9,66.9,31.0,35.9,54.2,3.1,3.8,5.8,13.6,3.4,4.1,3.8,1.7,21.5,10.4,3.5,8.2,23.3,16.0,0.5,18.9]],"2026-02":["gruzooborot-morskih-portov-rossii-za-yanvar-fevral-2026-goda",[21.5,19.4,13.8,11.2,7.6,5.2,7.7,4.8,4.7,2.4,9.0,5.4,129.5,61.0,68.5,103.2,6.2,8.1,11.8,27.1,7.0,8.5,6.9,3.3,40.7,19.5,7.1,15.9,41.3,33.1,1.2,38.0]],"2026-03":["gruzooborot-morskih-portov-rossii-za-yanvar-mart-2026-goda",[36.8,30.0,21.7,17.0,12.7,8.3,12.6,9.6,7.5,4.5,13.8,8.1,210.1,102.5,107.6,166.7,9.9,14.5,19.0,45.4,13.1,13.4,11.6,5.6,64.9,29.7,10.8,24.2,64.3,59.3,2.1,60.2]],"2026-04":["gruzooborot-morskih-portov-rossii-za-yanvar-aprel-2026-goda",[51.0,38.8,29.7,23.2,17.5,11.6,16.8,13.6,10.0,5.9,18.5,10.9,288.6,142.6,146.0,228.0,13.6,20.7,26.3,63.7,18.8,18.6,15.1,7.4,89.5,38.8,15.0,32.6,85.9,83.1,3.7,83.3]],"2026-05":["gruzooborot-morskih-portov-rossii-za-yanvar-may-2026-goda",[null,null,null,null,null,null,null,null,null,null,null,null,369.6,182.1,187.5,290.6,17.4,27.7,33.9,null,null,null,null,null,null,null,null,41.8,108.4,108.5,4.3,106.6]],"2026-06":["gruzooborot-morskih-portov-rossii-za-yanvar-iyun-2026-goda",[null,null,null,null,null,null,null,null,null,null,null,null,451.5,224.3,227.1,354.7,21.3,34.2,41.3,null,null,null,null,null,null,null,null,51.2,130.3,132.0,5.3,132.7]],"2026-10":["zasedaniya-soveta-direktorov-i-obshchego-sobraniya-associacii-morskih-torgovyh-portov",[null,null,null,null,null,null,null,null,null,null,null,null,747.8,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null]]}];
  const groups=[[0,12],[12,19],[19,27],[27,32]];
  const palette=['#1f5cff','#008467','#c35900','#833fbe','#ad2959','#08456e','#986400','#416930','#c13638','#0c94a3','#705951','#667085'];
  const group=el('portGroup'), mode=el('portMode'), range=el('portRange'), year=el('portYear');
  const months=Array.from({length:82},(_,i)=>2020+Math.floor(i/12)+'-'+String(i%12+1).padStart(2,'0'));
  function monthly(i,col){
    const value=reports[months[i]]?.[1][col];
    const previous=i%12===0?0:reports[months[i-1]]?.[1][col];
    return value==null||previous==null?null:Math.round((value-previous)*10)/10;
  }
  function change(i,col){
    const now=monthly(i,col), prior=monthly(i-12,col);
    return now==null||!prior?null:Math.round(1000*(now/prior-1))/10;
  }
  function cell(row,text,heading=false){
    const node=document.createElement(heading?'th':'td');
    node.textContent=text;
    row.append(node);
    return node;
  }
  function number(value){
    return value==null?'—':value.toFixed(1).replace('.',',');
  }
  function draw(){
    const columns=Array.from(choices.querySelectorAll('input:checked'),input=>Number(input.value));
    const start=(Number(range.value)-2020)*12;
    const end=[76,82,76,78][group.selectedIndex];
    const labels=months.slice(start,end).map(k=>k.slice(5)+'.'+k.slice(0,4));
    const lines=columns.map(col=>{
      const values=labels.map((_,j)=>{
        const i=start+j;
        if(mode.selectedIndex===1)return reports[months[i]]?.[1][col]??null;
        return mode.selectedIndex===2?change(i,col):monthly(i,col);
      });
      return series(names[col],values,palette[col%palette.length]);
    });
    window.Chart?.getChart(el('portChart'))?.destroy();
    plot('portChart',labels,lines,mode.selectedIndex===2?'%':'млн т');
    const table=el('portTable');
    table.replaceChildren();
    const header=table.insertRow();
    cell(header,'Месяц',true);
    lines.forEach(line=>cell(header,line.label,true));
    for(let j=labels.length-1;j>=0;j--){
      const row=table.insertRow();
      const title=cell(row,labels[j],true);
      const entry=reports[months[start+j]];
      if(entry){
        const link=document.createElement('a');
        link.href='https://morport.com/rus/news/'+entry[0];
        link.textContent=labels[j];
        title.replaceChildren(link);
      }
      lines.forEach(line=>cell(row,number(line.data[j])));
    }
  }
  function pick(){
    choices.replaceChildren();
    const [start,end]=groups[group.selectedIndex];
    for(let i=start;i<end;i++){
      const label=document.createElement('label');
      const box=document.createElement('input');
      box.type='checkbox';
      box.value=i;
      box.checked=i<start+3;
      box.onchange=()=>{
        if(!choices.querySelector('input:checked'))box.checked=true;
        draw();
      };
      label.append(box,names[i]);
      choices.append(label);
    }
    mode.selectedIndex=group.selectedIndex===1?1:0;
    draw();
  }
  function heat(){
    const table=el('portHeat');
    table.replaceChildren();
    const header=table.insertRow();
    cell(header,'Порт',true);
    const count=Number(year.value)===2026?4:12;
    const labels='Янв Фев Мар Апр Май Июн Июл Авг Сен Окт Ноя Дек'.split(' ');
    labels.slice(0,count).forEach(name=>cell(header,name,true));
    for(let i=0;i<12;i++){
      const row=table.insertRow();
      cell(row,names[i],true);
      for(let j=0;j<count;j++){
        const value=change((Number(year.value)-2020)*12+j,i);
        const td=cell(row,(value>0?'+':'')+number(value));
        if(value)td.style.background='rgba('+(value>0?'31,182,97':'235,67,61')+','+Math.min(.48,.08+Math.abs(value)/100)+')';
      }
    }
  }
  for(let y=2026;y>=2021;y--) year.add(new Option(y,y));
  year.onchange=heat;
  group.onchange=pick;
  mode.onchange=range.onchange=draw;
  pick();
  heat();
  const rail={"2024": [[94.8, -4.3, 4362], [95.9, -1.4, 4499], [105.3, -3.5, 4610], [101.7, -3.6, 4758], [104.4, -2.1, 4909], [98.3, -3, 5089], [97.4, -5.6, 5249], [97.5, -6, 5409], [94.5, -6.3, 5521], [96.9, -6.2, 5627], [95.6, -5.8, 5744], [99.3, -1.4, 5944, 1181.4]], "2025": [[93.1, -1.8, 6035], [87, -9.3, 6156], [97.7, -7.2, 6256], [92.9, -8.6, 6374], [94.6, -9.4, 6553], [89.3, -9.2, 6703], [92.1, -5.4, 6838], [92.2, -5.4, 6965], [91.4, -3.3, 7100], [96.9, 0.1, 7224], [94.2, -1.5, 7334, 1021.3], [94.5, -4.8, 7492, 1116]], "2026": [[89.3, -4, 7582], [84.2, -3.2, 7686], [95.6, -2.1, 7820], [94.7, 1.9, 7995], [95, 0.5, 8132], [90.2, 1, 8290], [92.2, 0.1, 8444], [93, 0.9, 8568], [90.3, -1.2, 8760], [95.6, -1.4, 8939], [90.5, -3.9, 9079, 1010.4], null]};
  const labelsRail='Янв Фев Мар Апр Май Июн Июл Авг Сен Окт Ноя Дек'.split(' ');
  function railDraw(){
    const mode=el('railMode').selectedIndex;
    const table=el('railTable');
    table.replaceChildren();
    const head=table.insertRow();
    cell(head,'Месяц',true);
    const rows=labelsRail.map(m=>{const row=table.insertRow();cell(row,m,true);return row});
    const lines=Object.entries(rail).map(([y,data],k)=>{
      cell(head,y,true);
      let total=0;
      const vals=data.map((point,i)=>{
        total=point&&total!=null?total+point[0]:null;
        const value=mode===2?(point?.[3]??total):point?.[mode];
        const node=cell(rows[i],number(value));
        if(value!=null){
          const a=document.createElement('a');
          a.href='https://t.me/telerzd/'+point[2];
          a.textContent=number(value);
          node.replaceChildren(a);
        }
        return value??null;
      });
      return series(y,vals,['#71839f','#008467','#1f5cff'][k]);
    });
    window.Chart?.getChart(el('railChart'))?.destroy();
    plot('railChart',labelsRail,lines,mode===1?'%':'млн т');
  }
  el('railMode').onchange=railDraw;
  function bar(box,label,value,width){
    const row=document.createElement('div');
    row.className='cargoBar';
    row.textContent=label;
    const b=document.createElement('b');
    b.textContent=value;
    const line=document.createElement('i');
    line.style.width=width+'%';
    row.append(b,line);
    box.append(row);
  }
  for(const [name,v] of [['Зерно',9.5],['Цветная руда',7.3],['Цемент',6.6],['Чёрные металлы',4.1],['Химикаты',0.4],['Промышленное сырьё',0.3]])bar(el('railBars'),name,'+'+number(v)+'%',v*10);
  const date=el('cargoDate');
  months.slice(0,76).reverse().forEach(m=>date.add(new Option(labelsRail[+m.slice(5)-1]+' '+m.slice(0,4),m)));
  date.onchange=()=>{
    const [slug,row]=reports[date.value];
    const box=el('portBars');
    box.replaceChildren();
    const parts=row.slice(19,27).map((v,i)=>[names[19+i],v]).filter(p=>p[1]!=null);
    parts.push(['Остальные грузы',row[12]-parts.reduce((sum,p)=>sum+p[1],0)]);
    for(const [label,v] of parts.sort((a,b)=>b[1]-a[1])){
      const share=v/row[12]*100;
      bar(box,label,number(v)+' млн т · '+number(share)+'%',share);
    }
    el('cargoLink').href='https://morport.com/rus/news/'+slug;
  };
  date.onchange();
  const nav=el('transportNav');
  const chartSection=group.closest('section');
  const place=document.createElement('div');
  chartSection.before(place);
  let seaIndex=0;
  for(const btn of nav.children)btn.onclick=()=>{
    for(const item of nav.children){
      item.setAttribute('aria-pressed',String(item===btn));
      el(item.getAttribute('aria-controls')).hidden=item!==btn;
    }
    if(!el('railPanel').hidden){railDraw();return}
    const cargo=!el('cargoPanel').hidden;
    if(group.selectedIndex!==2)seaIndex=group.selectedIndex;
    const next=cargo?2:seaIndex;
    (cargo?el('cargoPlot'):place).append(chartSection);
    group.parentElement.hidden=cargo;
    if(group.selectedIndex!==next){group.selectedIndex=next;pick()}
    else draw();
  };
  group.options[2].hidden=true;
  group.options[2].disabled=true;

}

const menuButtons = panel.querySelectorAll('.macroMenu button');
function drawPMI() {
  const body = panel.getElementById('pmiRows');
  if (body.rows.length) return;
  const data = [[54.6, 55.7, 56.2],
    [52.4, 55.1, 55.8],
    [54.7, 52.2, 51.1],
    [55.7, 52.7, 51.4],
    [54.3, 51.9, 50.5],
    [54.4, 51.4, 49.8],
    [54.9, 49.8, 47.6],
    [53.6, 51.9, 51.1],
    [52.1, 52.1, 52.3],
    [49.5, 49.4, 50.5],
    [50.6, 50.9, 51.6],
    [51.3, 52.6, 53.2],
    [50.8, 51.1, 51.2],
    [53.1, 54.7, 54.6],
    [50.2, 50.4, 50.5],
    [48.2, 49.1, 50.1],
    [49.3, 49.8, 50.1],
    [50.2, 51.4, 52.2],
    [47.5, 48.5, 49.2],
    [47, 47.8, 48.6],
    [48.7, 49.1, 50],
    [48.2, 46.6, 47],
    [48, 50.2, 51.7],
    [48.3, 50.1, 52.2],
    [48.1, 50, 52.3],
    [49.4, 52.1, 53.1],
    [49.5, 50.8, 51.3],
    [48.3, 48.8, 49.5],
    [48.1, 49.1, 49.7],
    [48.8, 49.2, 48.7],
    [50.3, 48.9, 48.2],
    [50.7, 49.6, 49],
    [48.8, 50.6, 51.3],
    [49.8, 50.8, 51.3],
    [49.9, 50, 50.1],
    [48.9, 49.1, 49.2]];
  const months = data.map((_,i) => new Date(2023,11+i,1).toLocaleDateString('ru-RU',{month:'2-digit',year:'numeric'}));
  for (let i=data.length-1;i>=0;i--) {
    const row = body.insertRow();
    const title = document.createElement('th');
    title.scope = 'row';
    title.textContent = months[i];
    row.append(title);
    for (const value of data[i]) {
      const cell = row.insertCell();
      cell.textContent = value.toFixed(1).replace('.',',');
      cell.style.background = value < 50 ? '#ffe7e6' : value > 50 ? '#def7e7' : '#f1f5ff';
    }
  }
  const lines = [
    series('Обработка',data.map(row=>row[0]),'#2456ef'),
    series('Сводный',data.map(row=>row[1]),'#0f2042'),
    series('Услуги',data.map(row=>row[2]),'#08836b'),
    {...series('Без изменений',months.map(()=>50),'#8490a2'),borderDash:[5,5],pointRadius:0,borderWidth:1}
  ];
  plot('pmiGraph',months,lines,'пункты');
}
function drawBusiness() {
  drawPMI();
  const months = businessData.map(row => row[0]);
  const demand = businessData.map(row => row[1]);
  for(const [id,column,label] of [['prices',2,'Ожидания по ценам на 3 месяца'],['costs',3,'Изменение издержек']]){
    const canvas = panel.getElementById(id);
    if(window.Chart?.getChart(canvas)) continue;
    plot(id,months,[
      {...series('Изменение спроса',demand,'#305fea'),pointRadius:0,pointHitRadius:10},
      {...series(label,businessData.map(row=>row[column]),'#0f4c81'),pointRadius:0,pointHitRadius:10}
    ],'пункты');
  }
}
menuButtons.forEach(button=>{
  button.onclick=()=>{
    menuButtons.forEach(item=>{
      item.setAttribute('aria-pressed',String(item===button));
      panel.getElementById(item.getAttribute('aria-controls')).hidden=item!==button;
    });
    if(button.getAttribute('aria-controls')==='business') drawBusiness();
    if(button.getAttribute('aria-controls')==='transport') initPorts();
  };
});
  }
  else if(h==="sectors") renderSectors();
  else if(h==="banks") renderBanks("overview");
  else if(h==="banks-reserves") renderBanks("reserves");
  else if(h.startsWith("banks-rsbu")) renderBanks("rsbu", h.slice("banks-rsbu-".length)||null);
  else if(h.startsWith("bank-")){ const b=BANKS.find(x=>x.id===h.slice(5)); b?renderBank(b):renderSectors(); }
  else if(h==="oilgas-sngsp") renderSurgutPref();
  else if(h==="construction-bonds") renderConstructionBonds();
  else if(SECTORS[h]) renderSector(h);
  else if(SECTORS[h.split("-")[0]]){ const sid=h.split("-")[0], co=SECTORS[sid].companies.find(x=>x.id===h.slice(sid.length+1)); co?renderCompany(sid,co):renderSector(sid); }
  else if(h==="club") location.hash="home";
  else if(false) document.getElementById("ipa-app").innerHTML=`<h1>Клуб Инвест Привет+</h1><p class="sub">Разборы компаний, портфель и обучение.</p>${CLUB_URL?`<a class="btn lime" href="${CLUB_URL}">Перейти в клуб →</a>`:'<p class="note">Ссылка на клуб появится здесь.</p>'}`;
  else renderSectors();
  {const a=document.getElementById("ipapp"); const y=a.getBoundingClientRect().top+window.scrollY-10; if(window.scrollY>y) window.scrollTo(0,y);}
}

async function getJSON(name){
  try{ const r=await fetch(DATA_URL+name+"?v="+Date.now()); if(r.ok) return await r.json(); }catch(e){}
  return null;
}
async function load(){
  if(EMBED){ D=EMBED; renameCells(D.sectors&&D.sectors.banks); }
  else{
    const [catalog,banks,rsbu,clock,test,retailDividends]=await Promise.all([getJSON("catalog.json"),getJSON("sectors/banks.json"),getJSON("rsbu.json"),getJSON("clock.json"),getJSON("test.json"),getJSON("dividends.json")]);
    renameCells(banks); D={catalog,sectors:{banks},rsbu,clock,test,retailDividends};
    const extra=(catalog?.sectors||[]).filter(x=>x.active&&SECTORS[x.id]);
    (await Promise.all(extra.map(x=>getJSON("sectors/"+x.id+".json")))).forEach((j,i)=>{ if(j) D.sectors[extra[i].id]=j; });
  }
  const medicineEntry=D.catalog?.sectors?.find(x=>x.id==="medicine");
  if(medicineEntry){
    try{
      const response=await fetch("https://raw.githubusercontent.com/erikjane/ip-banks/main/docs/data/sectors/medicine.json",{cache:"no-cache"});
      if(response.ok){
        const medicine=await response.json();
        if(medicine.sheets?.["Мать и дитя"]?.length && medicine.sheets?.["ЕМС в евро"]?.length){
          D.sectors.medicine=medicine;
          medicineEntry.active=true;
        }
      }
    }catch(e){}
  }
  const u=D.catalog?.updated? new Date(D.catalog.updated).toLocaleString("ru-RU",{day:"2-digit",month:"2-digit",hour:"2-digit",minute:"2-digit"}) : "";
  document.getElementById("ipa-status").textContent=u? "данные обновлены "+u : "";
  window.addEventListener("hashchange",route); route();
}
load();

})();

  }
  if(window.Chart){ start(); }
  else{ var s=document.createElement("script"); s.src="https://cdnjs.cloudflare.com/ajax/libs/Chart.js/4.4.1/chart.umd.min.js"; s.onload=start; s.onerror=start; head.appendChild(s); }
})();
