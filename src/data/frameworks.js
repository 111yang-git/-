// 网页框架集：10 套结构互不相同的页面骨架（只学版式语言，不标注品牌）
// 每个框架都有两屏以上内容与页脚：主视觉 → 内容区 → 次级内容 → 页脚
// 配色统一为「浅底 + 一块淡色带 + 少量强调色」，避免死白与死黑

const BASE = `*{margin:0;padding:0;box-sizing:border-box}
body{font-family:"PingFang SC","Hiragino Sans GB","Microsoft YaHei",sans-serif;background:var(--bg);color:var(--ink);-webkit-font-smoothing:antialiased}
.wrap{max-width:1120px;margin:0 auto;padding:0 clamp(16px,3.2vw,30px)}
.ln{height:8px;border-radius:3px;background:var(--sk)}
.ln.t{height:12px;width:56%;background:var(--sk2)}
.ln.s{width:34%}
.ph{background:var(--sk);border-radius:var(--r)}
.acc{background:var(--accent)}
.sec{padding:34px 0}
.sec-head{display:flex;align-items:center;gap:14px;margin-bottom:18px}
.sec-head::before{content:'';width:3px;height:14px;border-radius:2px;background:var(--accent)}
.sec-head .more{margin-left:auto;font-size:11px;letter-spacing:.16em;color:var(--muted)}
.c3{display:grid;grid-template-columns:repeat(3,1fr);gap:18px}
.c4{display:grid;grid-template-columns:repeat(4,1fr);gap:14px}
.foot{border-top:1px solid var(--line);padding:24px 0 28px;display:grid;grid-template-columns:1.4fr 1fr 1fr 1fr;gap:20px}
.foot .ln{height:6px;width:70%}
.foot .col{display:flex;flex-direction:column;gap:9px}
@media (max-width:860px){.c3,.c4{grid-template-columns:1fr 1fr}.foot{grid-template-columns:1fr 1fr;gap:24px}}`

// 01 大卡栅格 —— 消费电子首页
const F1 = `<!doctype html><html lang="zh-CN"><head><meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1"><title>框架 01 · 大卡栅格</title>
<style>
:root{--bg:#ffffff;--tile:#ffffff;--band:#f5f2ee;--ink:#191919;--muted:#8a8a8a;--accent:#ff6a00;--sk:#f2f1ef;--sk2:#e6e4e0;--r:8px}
${BASE}
:root{--line:#ecebe7}
header{border-bottom:1px solid var(--line);position:sticky;top:0;background:#fff;z-index:5}
.bar{display:flex;align-items:center;gap:14px;height:58px}
.logo{width:64px;height:12px;background:var(--sk2);border-radius:3px}
nav{display:flex;gap:18px;margin-left:auto}
nav i{display:block;width:38px;height:7px;background:var(--sk)}
.nav-cta{width:76px;height:28px;border-radius:6px}
.grid{display:grid;grid-template-columns:repeat(6,1fr);grid-auto-rows:minmax(96px,1fr);gap:12px;padding:20px 0 6px}
.tile{border:1px solid var(--line);border-radius:var(--r);padding:14px;display:flex;flex-direction:column;gap:9px;position:relative;overflow:hidden;background:var(--tile)}
.hero{grid-column:1/span 3;grid-row:1/span 2;background:linear-gradient(150deg,#fff6ee,#ffe7d4)}
.hero .phone{position:absolute;right:12%;bottom:-12%;width:30%;aspect-ratio:1/1.95;border-radius:calc(var(--r) + 12px);background:var(--sk2);border:1px solid var(--line);transform:rotate(6deg)}
.hero .big{height:16px;width:58%;background:var(--sk2);margin-top:auto}
.s3{grid-column:span 3}.s2{grid-column:span 2}
.band{background:var(--band);border-top:1px solid var(--line);border-bottom:1px solid var(--line)}
.cat-row{display:grid;grid-template-columns:repeat(4,1fr);gap:14px}
.cat{display:grid;grid-template-columns:60px minmax(0,1fr);gap:12px;align-items:center;background:#fff;border:1px solid var(--line);border-radius:var(--r);padding:10px}
.cat .ph{aspect-ratio:1;border-radius:6px}
.cat .ln{width:78%}
.spec{border:1px solid var(--line);border-radius:var(--r);overflow:hidden;margin-top:18px}
.spec .row{display:grid;grid-template-columns:1.2fr 1fr 1fr;gap:12px;padding:12px 14px;border-bottom:1px solid var(--line);align-items:center}
.spec .row:last-child{border-bottom:none}
.spec .row.hd{background:#faf9f7}
@media (max-width:820px){.grid{grid-template-columns:repeat(2,1fr)}.hero,.s2,.s3{grid-column:span 2}.cat-row{grid-template-columns:1fr 1fr}}
</style></head><body>
<header><div class="wrap bar"><span class="logo"></span><nav><i></i><i></i><i></i><i></i></nav><span class="nav-cta acc"></span></div></header>
<main class="wrap">
<div class="grid">
<div class="tile hero"><div class="phone"></div><div class="ln s"></div><div class="big"></div><div class="ln s" style="width:24%"></div></div>
<div class="tile s3"><div class="ph" style="flex:1"></div><div class="ln s"></div></div>
<div class="tile s3"><div class="ln t" style="width:44%"></div><div class="ln s"></div><div class="ln" style="width:62%"></div></div>
<div class="tile s2"><div class="ln"></div><div class="ln s"></div></div>
<div class="tile s2"><div class="ph" style="min-height:38px"></div><div class="ln s"></div></div>
<div class="tile s2"><div class="ln"></div><div class="acc" style="height:22px;width:74px;border-radius:4px"></div></div>
</div>

<section class="sec band"><div class="wrap" style="padding-left:0;padding-right:0">
<div class="sec-head"><div class="ln t" style="width:120px"></div><span class="more">VIEW ALL →</span></div>
<div class="cat-row">
<div class="cat"><div class="ph"></div><div class="ln s"></div></div>
<div class="cat"><div class="ph"></div><div class="ln s"></div></div>
<div class="cat"><div class="ph"></div><div class="ln s"></div></div>
<div class="cat"><div class="ph"></div><div class="ln s"></div></div>
</div>
</div></section>

<section class="sec"><div class="sec-head"><div class="ln t" style="width:96px"></div><span class="more">SPEC →</span></div>
<div class="spec">
<div class="row hd"><div class="ln s"></div><div class="ln s"></div><div class="ln s"></div></div>
<div class="row"><div class="ln"></div><div class="ln s"></div><div class="ln s"></div></div>
<div class="row"><div class="ln"></div><div class="ln s"></div><div class="ln s"></div></div>
<div class="row"><div class="ln"></div><div class="ln s"></div><div class="ln s"></div></div>
<div class="row"><div class="ln"></div><div class="ln s"></div><div class="ln s"></div></div>
</div>
</section>

<footer class="foot"><div class="col"><div class="ln t" style="width:50%"></div><div class="ln" style="width:80%"></div></div>
<div class="col"><div class="ln"></div><div class="ln"></div><div class="ln"></div></div>
<div class="col"><div class="ln"></div><div class="ln"></div><div class="ln"></div></div>
<div class="col"><div class="ln"></div><div class="ln"></div><div class="ln"></div></div></footer>
</main>
</body></html>`

// 02 通栏分段 —— 品牌形象页
const F2 = `<!doctype html><html lang="zh-CN"><head><meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1"><title>框架 02 · 通栏分段</title>
<style>
:root{--bg:#ffffff;--band:#ecf5ef;--ink:#12251b;--muted:#7b8e84;--accent:#16a34a;--sk:#e9f1eb;--sk2:#d6e6dc;--r:16px;--line:#e6eee8}
${BASE}
.top{display:flex;align-items:center;gap:14px;height:64px;border-bottom:1px solid var(--line)}
.logo{width:70px;height:12px;background:var(--sk2);border-radius:3px}
.links{display:flex;gap:20px;margin-left:auto}
.links i{display:block;width:36px;height:7px;background:var(--sk)}
.pill{width:70px;height:26px;border-radius:999px}
.band{padding:52px 0}
.band.alt{background:var(--band);border-top:1px solid var(--line);border-bottom:1px solid var(--line)}
.center{text-align:center;display:flex;flex-direction:column;align-items:center;gap:14px}
.center .ln.t{width:42%}.center .ln{width:50%}
.wide{width:100%;aspect-ratio:16/6;border-radius:var(--r);margin-top:26px}
.card{display:flex;flex-direction:column;gap:10px;background:#fff;border:1px solid var(--line);border-radius:var(--r);padding:14px}
.card .ph{aspect-ratio:4/3}
.split{display:grid;grid-template-columns:1.1fr .9fr;gap:34px;align-items:center}
.split .ph{aspect-ratio:4/3;border-radius:var(--r)}
.mini{display:grid;grid-template-columns:repeat(4,1fr);gap:14px}
.mini div{display:grid;grid-template-columns:52px minmax(0,1fr);gap:12px;align-items:center;background:#fff;border:1px solid var(--line);border-radius:12px;padding:10px}
.mini .ph{aspect-ratio:1;border-radius:6px}
@media (max-width:820px){.c3,.mini{grid-template-columns:1fr 1fr}.split{grid-template-columns:1fr}.center .ln,.center .ln.t{width:82%}}
</style></head><body>
<div class="wrap top"><span class="logo"></span><span class="links"><i></i><i></i><i></i><i></i></span><span class="pill acc"></span></div>
<section class="band"><div class="wrap center"><div class="ln s"></div><div class="ln t"></div><div class="ln"></div><div class="ph wide"></div></div></section>
<section class="band alt"><div class="wrap">
<div class="sec-head"><div class="ln t" style="width:130px"></div><span class="more">MORE →</span></div>
<div class="c3"><div class="card"><div class="ph"></div><div class="ln t" style="width:64%"></div><div class="ln s"></div></div><div class="card"><div class="ph"></div><div class="ln t" style="width:52%"></div><div class="ln s"></div></div><div class="card"><div class="ph"></div><div class="ln t" style="width:58%"></div><div class="ln s"></div></div></div>
</div></section>
<section class="band"><div class="wrap split"><div class="ph"></div><div style="display:flex;flex-direction:column;gap:12px"><div class="ln s"></div><div class="ln t"></div><div class="ln"></div><div class="ln s"></div><div class="acc" style="height:26px;width:96px;border-radius:999px;margin-top:8px"></div></div></div></section>
<section class="band alt"><div class="wrap"><div class="mini"><div><div class="ph"></div><div class="ln s"></div></div><div><div class="ph"></div><div class="ln s"></div></div><div><div class="ph"></div><div class="ln s"></div></div><div><div class="ph"></div><div class="ln s"></div></div></div></div></section>
<footer class="wrap foot"><div class="col"><div class="ln t" style="width:52%"></div><div class="ln" style="width:78%"></div></div><div class="col"><div class="ln"></div><div class="ln"></div><div class="ln"></div></div><div class="col"><div class="ln"></div><div class="ln"></div><div class="ln"></div></div><div class="col"><div class="ln"></div><div class="ln"></div><div class="ln"></div></div></footer>
</body></html>`

// 03 左栏后台 —— 管理后台
const F3 = `<!doctype html><html lang="zh-CN"><head><meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1"><title>框架 03 · 左栏后台</title>
<style>
:root{--bg:#f5f7fb;--panel:#ffffff;--ink:#1a2032;--muted:#8a92a6;--accent:#2563eb;--sk:#e8ebf4;--sk2:#d8dded;--r:8px;--line:#e3e8f1;--side:#141c2e}
${BASE}
.app{display:grid;grid-template-columns:212px minmax(0,1fr);min-height:100vh}
.side{background:var(--side);padding:18px 14px;display:flex;flex-direction:column;gap:8px}
.side .logo{width:74px;height:12px;background:#2b3852;border-radius:3px;margin-bottom:14px}
.side .it{display:flex;align-items:center;gap:9px;padding:9px 10px;border-radius:6px}
.side .it i{width:14px;height:14px;border-radius:4px;background:#2b3852}
.side .it span{display:block;height:7px;width:62%;background:#2b3852;border-radius:3px}
.side .it.on{background:rgba(37,99,235,.24)}
.side .it.on i,.side .it.on span{background:#86aaff}
.side .foot-box{margin-top:auto;display:flex;flex-direction:column;gap:8px}
.topbar{display:flex;align-items:center;gap:12px;height:60px;padding:0 24px;background:#fff;border-bottom:1px solid var(--line)}
.search{flex:1;max-width:320px;height:30px;border-radius:999px;background:var(--sk)}
.topbar .dot{width:28px;height:28px;border-radius:50%;background:var(--sk2);margin-left:auto}
.content{padding:22px 24px 30px;display:flex;flex-direction:column;gap:16px}
.kpis{display:grid;grid-template-columns:repeat(3,1fr);gap:14px}
.kpi{background:var(--panel);border:1px solid var(--line);border-radius:8px;padding:14px;display:flex;flex-direction:column;gap:8px}
.kpi .num{height:16px;width:46%;background:var(--sk2)}
.table{background:var(--panel);border:1px solid var(--line);border-radius:8px;overflow:hidden}
.thead,.trow{display:grid;grid-template-columns:44px 1.6fr 1fr .9fr 64px;gap:12px;align-items:center;padding:12px 16px}
.thead{background:#f1f4fa;border-bottom:1px solid var(--line)}
.trow{border-bottom:1px solid var(--line)}
.trow:last-child{border-bottom:none}
.trow .ln{height:7px;width:100%}
.trow .chip{height:18px;width:52px;border-radius:999px;background:#e4edff}
.pager{display:flex;gap:6px;justify-content:flex-end;padding:12px 16px}
.pager i{width:24px;height:24px;border-radius:5px;background:var(--sk)}
.pager i.on{background:var(--accent)}
.panel2{display:grid;grid-template-columns:1.5fr 1fr;gap:14px}
.chart,.side-list{background:var(--panel);border:1px solid var(--line);border-radius:8px;padding:16px;display:flex;flex-direction:column;gap:12px}
.chart .plot{flex:1;min-height:150px;border-radius:6px;background-image:linear-gradient(var(--sk) 1px,transparent 1px),linear-gradient(90deg,var(--sk) 1px,transparent 1px);background-size:100% 25%,12.5% 100%;position:relative}
.chart .plot svg{position:absolute;inset:0;width:100%;height:100%}
.side-list .it{display:flex;align-items:center;gap:10px}
.side-list .it .bar{margin-left:auto;height:6px;width:34%;background:var(--sk2);border-radius:3px}
@media (max-width:820px){.app{grid-template-columns:1fr}.side{display:none}.kpis{grid-template-columns:1fr}.panel2{grid-template-columns:1fr}.thead,.trow{grid-template-columns:30px 1.4fr 1fr 52px}}
</style></head><body>
<div class="app">
<aside class="side"><span class="logo"></span>
<div class="it on"><i></i><span></span></div><div class="it"><i></i><span></span></div><div class="it"><i></i><span></span></div><div class="it"><i></i><span></span></div><div class="it"><i></i><span></span></div>
<div class="foot-box"><div class="it"><i></i><span></span></div><div class="it"><i></i><span></span></div></div>
</aside>
<main>
<div class="topbar"><span class="search"></span><span class="dot"></span><span class="dot"></span></div>
<div class="content">
<div class="kpis"><div class="kpi"><div class="ln s"></div><div class="num"></div></div><div class="kpi"><div class="ln s"></div><div class="num"></div></div><div class="kpi"><div class="ln s"></div><div class="num"></div></div></div>
<div class="table">
<div class="thead"><div class="ln s"></div><div class="ln s"></div><div class="ln s"></div><div class="ln s"></div><div class="ln s"></div></div>
<div class="trow"><div class="ln"></div><div class="ln"></div><div class="ln"></div><div class="chip"></div><div class="ln"></div></div>
<div class="trow"><div class="ln"></div><div class="ln"></div><div class="ln"></div><div class="chip"></div><div class="ln"></div></div>
<div class="trow"><div class="ln"></div><div class="ln"></div><div class="ln"></div><div class="chip"></div><div class="ln"></div></div>
<div class="trow"><div class="ln"></div><div class="ln"></div><div class="ln"></div><div class="chip"></div><div class="ln"></div></div>
<div class="trow"><div class="ln"></div><div class="ln"></div><div class="ln"></div><div class="chip"></div><div class="ln"></div></div>
<div class="pager"><i class="on"></i><i></i><i></i></div>
</div>
<div class="panel2">
<div class="chart"><div class="ln t" style="width:110px"></div>
<div class="plot"><svg viewBox="0 0 400 160" preserveAspectRatio="none"><polyline points="0,120 50,96 100,108 150,64 200,82 250,48 300,66 350,30 400,44" fill="none" stroke="rgba(37,99,235,.75)" stroke-width="2"/><polygon points="0,120 50,96 100,108 150,64 200,82 250,48 300,66 350,30 400,44 400,160 0,160" fill="rgba(37,99,235,.1)"/></svg></div>
</div>
<div class="side-list"><div class="ln t" style="width:88px"></div>
<div class="it"><div class="ln s" style="width:50%"></div><span class="bar"></span></div>
<div class="it"><div class="ln s" style="width:42%"></div><span class="bar" style="width:28%"></span></div>
<div class="it"><div class="ln s" style="width:58%"></div><span class="bar" style="width:38%"></span></div>
<div class="it"><div class="ln s" style="width:36%"></div><span class="bar" style="width:22%"></span></div>
</div>
</div>
</div>
<div class="panel2" style="grid-template-columns:1fr 1fr">
<div class="chart"><div class="ln t" style="width:96px"></div><div class="plot"><svg viewBox="0 0 400 160" preserveAspectRatio="none"><polyline points="0,140 60,120 120,126 180,96 240,104 300,72 360,84 400,60" fill="none" stroke="rgba(37,99,235,.6)" stroke-width="2"/></svg></div></div>
<div class="side-list"><div class="ln t" style="width:82px"></div>
<div class="it"><div class="ln s" style="width:46%"></div><span class="bar"></span></div>
<div class="it"><div class="ln s" style="width:56%"></div><span class="bar" style="width:30%"></span></div>
<div class="it"><div class="ln s" style="width:40%"></div><span class="bar" style="width:24%"></span></div>
<div class="it"><div class="ln s" style="width:52%"></div><span class="bar" style="width:34%"></span></div>
</div>
</div>
<div class="table">
<div class="thead"><div class="ln s"></div><div class="ln s"></div><div class="ln s"></div><div class="ln s"></div><div class="ln s"></div></div>
<div class="trow"><div class="ln"></div><div class="ln"></div><div class="ln"></div><div class="chip"></div><div class="ln"></div></div>
<div class="trow"><div class="ln"></div><div class="ln"></div><div class="ln"></div><div class="chip"></div><div class="ln"></div></div>
<div class="trow"><div class="ln"></div><div class="ln"></div><div class="ln"></div><div class="chip"></div><div class="ln"></div></div>
<div class="trow"><div class="ln"></div><div class="ln"></div><div class="ln"></div><div class="chip"></div><div class="ln"></div></div>
</div>
<footer class="foot"><div class="col"><div class="ln t" style="width:52%"></div><div class="ln" style="width:78%"></div></div><div class="col"><div class="ln"></div><div class="ln"></div><div class="ln"></div></div><div class="col"><div class="ln"></div><div class="ln"></div><div class="ln"></div></div><div class="col"><div class="ln"></div><div class="ln"></div><div class="ln"></div></div></footer>
</main></div>
</body></html>`

// 04 杂志编辑 —— 内容专题
const F4 = `<!doctype html><html lang="zh-CN"><head><meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1"><title>框架 04 · 杂志编辑</title>
<style>
:root{--bg:#faf8f4;--ink:#171512;--muted:#8b857c;--accent:#b3441e;--sk:#eae5db;--sk2:#dbd4c6;--r:2px;--line:#d9d2c4;--serif:Georgia,"Songti SC","SimSun",serif}
${BASE}
.mast{display:flex;align-items:center;gap:16px;padding:14px 0;border-bottom:3px double var(--ink)}
.mast .date{font-size:10px;letter-spacing:.2em;color:var(--muted)}
.mast .title{font-family:var(--serif);font-size:22px;letter-spacing:.32em;margin:0 auto}
.mast .menu{display:flex;gap:10px}
.mast .menu i{width:22px;height:2px;background:var(--ink);display:block;box-shadow:0 5px 0 var(--ink),0 -5px 0 var(--ink)}
.lead{display:grid;grid-template-columns:1.25fr .75fr;gap:30px;padding:30px 0 8px}
.lead .h{font-family:var(--serif);font-size:36px;line-height:1.25}
.lead .h em{font-style:normal;color:var(--accent)}
.kicker{font-size:10px;letter-spacing:.24em;color:var(--accent);margin-bottom:12px}
.lead .text{display:flex;flex-direction:column;gap:10px;margin-top:18px;max-width:30em}
.lead .ph{aspect-ratio:3/4}
.byline{display:flex;gap:10px;align-items:center;margin-top:16px;font-size:11px;color:var(--muted)}
.byline .av{width:22px;height:22px;border-radius:50%;background:var(--sk2)}
.rule{height:1px;background:var(--ink);opacity:.18;margin:24px 0}
.item{display:flex;flex-direction:column;gap:9px;border-top:1px solid var(--ink);padding-top:12px}
.item .no{font-size:10px;letter-spacing:.2em;color:var(--muted)}
.item .ph{aspect-ratio:16/10}
.quote{grid-column:span 2;font-family:var(--serif);font-size:19px;line-height:1.75;border-left:3px solid var(--accent);padding-left:16px}
.list2{display:grid;grid-template-columns:1fr 1fr;gap:6px 36px}
.list2 .row{display:flex;justify-content:space-between;gap:16px;align-items:center;padding:11px 0;border-bottom:1px solid var(--line)}
.list2 .row .ln{width:70%}
@media (max-width:820px){.lead,.c3,.list2{grid-template-columns:1fr}.quote{grid-column:auto}.lead .ph{aspect-ratio:16/10}}
</style></head><body>
<div class="wrap">
<div class="mast"><span class="date">2026 · 第 07 期</span><span class="title">版式样本</span><span class="menu"><i></i></span></div>
<div class="lead">
<div><div class="kicker">专题 · FEATURE</div><div class="h">标题<br>占位<em>示例</em></div>
<div class="text"><div class="ln" style="width:100%"></div><div class="ln" style="width:92%"></div><div class="ln" style="width:86%"></div><div class="ln" style="width:48%"></div></div>
<div class="byline"><span class="av"></span><span class="ln s" style="width:70px"></span></div></div>
<div class="ph"></div>
</div>
<div class="rule"></div>
<div class="c3">
<div class="item"><span class="no">01</span><div class="ph"></div><div class="ln t" style="width:72%"></div><div class="ln s"></div></div>
<div class="item"><span class="no">02</span><div class="ph"></div><div class="ln t" style="width:60%"></div><div class="ln s"></div></div>
<div class="item"><span class="no">03</span><div class="ph"></div><div class="ln t" style="width:66%"></div><div class="ln s"></div></div>
<div class="quote"><div class="ln" style="width:100%;height:10px"></div><div class="ln" style="width:78%;height:10px;margin-top:10px"></div><div class="ln" style="width:88%;height:10px;margin-top:10px"></div></div>
<div class="item"><span class="no">04</span><div class="ln t" style="width:70%"></div><div class="ln s"></div><div class="ln"></div></div>
</div>
<div class="rule"></div>
<div class="list2">
<div class="row"><div class="ln"></div><div class="ln s" style="width:40px"></div></div>
<div class="row"><div class="ln"></div><div class="ln s" style="width:40px"></div></div>
<div class="row"><div class="ln"></div><div class="ln s" style="width:40px"></div></div>
<div class="row"><div class="ln"></div><div class="ln s" style="width:40px"></div></div>
</div>
<footer class="foot"><div class="col"><div class="ln t" style="width:56%"></div><div class="ln" style="width:82%"></div></div><div class="col"><div class="ln"></div><div class="ln"></div><div class="ln"></div></div><div class="col"><div class="ln"></div><div class="ln"></div><div class="ln"></div></div><div class="col"><div class="ln"></div><div class="ln"></div><div class="ln"></div></div></footer>
</div>
</body></html>`

// 05 瀑布流 —— 资讯内容站
const F5 = `<!doctype html><html lang="zh-CN"><head><meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1"><title>框架 05 · 瀑布流</title>
<style>
:root{--bg:#f8fafa;--card:#ffffff;--ink:#121a1c;--muted:#7d8a8e;--accent:#0f766e;--sk:#e8eef0;--sk2:#d6e0e3;--r:14px;--line:#e6ecee}
${BASE}
.top{position:sticky;top:0;background:rgba(247,249,249,.95);backdrop-filter:blur(8px);border-bottom:1px solid var(--line);z-index:5}
.bar{display:flex;align-items:center;gap:14px;height:60px}
.logo{width:66px;height:12px;background:var(--sk2);border-radius:3px}
.chips{display:flex;gap:8px;margin-left:auto}
.chips i{display:block;width:52px;height:26px;border-radius:999px;background:var(--sk)}
.chips i.on{background:var(--accent);opacity:.9}
.feed{columns:3;column-gap:16px;padding:22px 0 6px}
.card{break-inside:avoid;background:var(--card);border:1px solid var(--line);border-radius:var(--r);margin-bottom:16px;overflow:hidden}
.card .cover{background:var(--sk)}
.card .cover.h1{height:180px}.card .cover.h2{height:120px}.card .cover.h3{height:220px}.card .cover.h4{height:92px}
.card .body{padding:14px;display:flex;flex-direction:column;gap:9px}
.card .meta{display:flex;gap:8px;align-items:center}
.card .av{width:18px;height:18px;border-radius:50%;background:var(--sk2)}
.more{display:flex;justify-content:center;padding:6px 0 30px}
.more span{width:110px;height:34px;border-radius:999px;background:#fff;border:1px solid var(--line)}
.band{background:#e7f2f1;border-top:1px solid var(--line);border-bottom:1px solid var(--line)}
.topics{display:grid;grid-template-columns:repeat(4,1fr);gap:14px}
.topics div{background:#fff;border:1px solid var(--line);border-radius:12px;padding:14px;display:flex;flex-direction:column;gap:9px}
@media (max-width:860px){.feed{columns:2}.topics{grid-template-columns:1fr 1fr}}
@media (max-width:560px){.feed{columns:1}}
</style></head><body>
<div class="top"><div class="wrap bar"><span class="logo"></span><span class="chips"><i class="on"></i><i></i><i></i><i></i></span></div></div>
<main class="wrap">
<div class="feed">
<div class="card"><div class="cover h1"></div><div class="body"><div class="meta"><span class="av"></span><span class="ln s" style="width:56px"></span></div><div class="ln t"></div><div class="ln"></div><div class="ln s"></div></div></div>
<div class="card"><div class="cover h2"></div><div class="body"><div class="ln t" style="width:72%"></div><div class="ln s"></div></div></div>
<div class="card"><div class="cover h3"></div><div class="body"><div class="ln t"></div><div class="ln"></div><div class="ln s"></div></div></div>
<div class="card"><div class="body"><div class="ln t" style="width:64%"></div><div class="ln"></div><div class="ln" style="width:88%"></div><div class="ln s"></div></div></div>
<div class="card"><div class="cover h4"></div><div class="body"><div class="ln t" style="width:58%"></div><div class="ln s"></div></div></div>
<div class="card"><div class="cover h2"></div><div class="body"><div class="ln t" style="width:70%"></div><div class="ln"></div><div class="ln s"></div></div></div>
<div class="card"><div class="cover h1"></div><div class="body"><div class="ln t"></div><div class="ln s"></div></div></div>
<div class="card"><div class="body"><div class="ln t" style="width:50%"></div><div class="ln"></div><div class="ln s"></div></div></div>
<div class="card"><div class="cover h2"></div><div class="body"><div class="ln t" style="width:66%"></div><div class="ln s"></div></div></div>
</div>
<div class="more"><span></span></div>
</main>
<section class="sec band"><div class="wrap"><div class="sec-head"><div class="ln t" style="width:100px"></div><span class="more">ALL →</span></div>
<div class="topics"><div><div class="ln s"></div><div class="ln"></div></div><div><div class="ln s"></div><div class="ln"></div></div><div><div class="ln s"></div><div class="ln"></div></div><div><div class="ln s"></div><div class="ln"></div></div></div>
</div></section>
<footer class="wrap foot"><div class="col"><div class="ln t" style="width:52%"></div><div class="ln" style="width:80%"></div></div><div class="col"><div class="ln"></div><div class="ln"></div><div class="ln"></div></div><div class="col"><div class="ln"></div><div class="ln"></div><div class="ln"></div></div><div class="col"><div class="ln"></div><div class="ln"></div><div class="ln"></div></div></footer>
</body></html>`

// 06 分屏图文 —— 产品故事页
const F6 = `<!doctype html><html lang="zh-CN"><head><meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1"><title>框架 06 · 分屏图文</title>
<style>
:root{--bg:#f6f2ea;--panel:#ffffff;--ink:#1e2a24;--muted:#7f8b83;--accent:#2f6b57;--sk:#e9e2d5;--sk2:#d9d0bf;--r:6px;--line:#e4ddcf;--deep:#22403a}
${BASE}
.top{display:flex;align-items:center;gap:14px;height:58px;border-bottom:1px solid var(--line)}
.logo{width:62px;height:11px;background:var(--sk2)}
.links{display:flex;gap:16px;margin-left:auto}
.links i{width:34px;height:6px;background:var(--sk);display:block}
.split{display:grid;grid-template-columns:.85fr 1.15fr;gap:44px;padding:36px 0 10px}
.left{position:sticky;top:80px;align-self:start;display:flex;flex-direction:column;gap:14px}
.tag{font-size:10px;letter-spacing:.26em;color:var(--accent)}
.h{height:22px;width:82%;background:var(--sk2)}
.h2{height:22px;width:54%;background:var(--sk2)}
.steps{display:flex;flex-direction:column;gap:14px;margin-top:10px}
.step{display:grid;grid-template-columns:26px 1fr;gap:12px;align-items:start}
.step .n{font-size:11px;color:var(--accent);letter-spacing:.1em}
.step .b{display:flex;flex-direction:column;gap:7px}
.right{display:flex;flex-direction:column;gap:20px}
.panel{position:relative;border-radius:var(--r);overflow:hidden;background:var(--sk)}
.panel.a{aspect-ratio:4/3}
.panel.b{aspect-ratio:16/10;margin-left:10%;background:linear-gradient(150deg,var(--deep),#2f5a4d)}
.panel.b::after{content:"";position:absolute;left:16px;bottom:14px;width:34%;height:8px;background:rgba(255,255,255,.35);border-radius:4px}
.panel.c{aspect-ratio:16/9;margin-right:8%}
.spec-strip{display:grid;grid-template-columns:repeat(3,1fr);gap:18px;padding:26px 0 0;border-top:1px solid var(--line);margin-top:26px}
.spec-strip div{display:flex;flex-direction:column;gap:9px;background:var(--panel);border:1px solid var(--line);border-radius:var(--r);padding:16px}
@media (max-width:860px){.split{grid-template-columns:1fr;gap:24px}.left{position:static}.panel.b,.panel.c{margin:0}.spec-strip{grid-template-columns:1fr}}
</style></head><body>
<div class="wrap top"><span class="logo"></span><span class="links"><i></i><i></i><i></i></span></div>
<main class="wrap"><div class="split">
<div class="left"><span class="tag">STORY / 产品故事</span><div class="h"></div><div class="h2"></div><div class="ln" style="width:70%"></div>
<div class="steps">
<div class="step"><span class="n">01</span><div class="b"><div class="ln t" style="width:64%"></div><div class="ln s"></div></div></div>
<div class="step"><span class="n">02</span><div class="b"><div class="ln t" style="width:52%"></div><div class="ln s"></div></div></div>
<div class="step"><span class="n">03</span><div class="b"><div class="ln t" style="width:58%"></div><div class="ln s"></div></div></div>
</div>
<div class="acc" style="height:30px;width:104px;border-radius:999px;margin-top:8px"></div>
</div>
<div class="right"><div class="panel a"></div><div class="panel b"></div><div class="panel c"></div></div>
</div>
<div class="spec-strip">
<div><div class="ln s"></div><div class="ln t" style="width:70%"></div><div class="ln"></div></div>
<div><div class="ln s"></div><div class="ln t" style="width:58%"></div><div class="ln"></div></div>
<div><div class="ln s"></div><div class="ln t" style="width:64%"></div><div class="ln"></div></div>
</div>
<footer class="foot"><div class="col"><div class="ln t" style="width:52%"></div><div class="ln" style="width:80%"></div></div><div class="col"><div class="ln"></div><div class="ln"></div><div class="ln"></div></div><div class="col"><div class="ln"></div><div class="ln"></div><div class="ln"></div></div><div class="col"><div class="ln"></div><div class="ln"></div><div class="ln"></div></div></footer>
</main>
</body></html>`

// 07 横滑轨道 —— 影音流媒体
const F7 = `<!doctype html><html lang="zh-CN"><head><meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1"><title>框架 07 · 横滑轨道</title>
<style>
:root{--bg:#1a1726;--panel:#241f33;--ink:#f2f0f6;--muted:#928da6;--accent:#8b5cf6;--sk:#2a2538;--sk2:#3a3350;--r:12px;--line:#2a2538}
${BASE}
body{background:var(--bg);color:var(--ink);overflow-x:hidden}
.top{display:flex;align-items:center;gap:16px;height:60px;padding:0 clamp(16px,3vw,30px)}
.logo{width:64px;height:12px;background:var(--sk2);border-radius:3px}
.links{display:flex;gap:18px;margin-left:auto}
.links i{width:34px;height:6px;background:var(--sk);display:block;border-radius:3px}
.search{width:120px;height:26px;border-radius:999px;background:var(--sk)}
.hero{position:relative;margin:0 clamp(16px,3vw,30px);border-radius:var(--r);overflow:hidden;aspect-ratio:16/6;background:linear-gradient(120deg,#2b2340,#191527 70%)}
.hero .play{position:absolute;left:26px;bottom:24px;display:flex;flex-direction:column;gap:10px;width:44%}
.hero .play .ln{background:rgba(255,255,255,.18)}
.hero .play .btn{width:96px;height:28px;border-radius:6px;background:var(--accent)}
.hero .dots{position:absolute;right:24px;bottom:22px;display:flex;gap:6px}
.hero .dots i{width:16px;height:4px;border-radius:2px;background:rgba(255,255,255,.28)}
.hero .dots i.on{width:26px;background:#fff}
.rail{padding:26px clamp(16px,3vw,30px) 0}
.rail-head{display:flex;align-items:center;gap:14px;margin-bottom:12px}
.rail-head .ln.t{width:130px}
.rail-head .arw{margin-left:auto;display:flex;gap:8px}
.rail-head .arw i{width:26px;height:26px;border-radius:50%;background:var(--sk2)}
.track{display:grid;grid-auto-flow:column;grid-auto-columns:calc((100% - 54px)/4.2);gap:14px;overflow:hidden}
.card{display:flex;flex-direction:column;gap:8px}
.card .ph{aspect-ratio:16/9;background:var(--sk);border-radius:8px}
.card .ln{height:6px;width:80%}
.grid-sec{padding:30px clamp(16px,3vw,30px) 0}
.g4{display:grid;grid-template-columns:repeat(4,1fr);gap:14px}
.g4 div{background:var(--panel);border:1px solid var(--line);border-radius:10px;padding:12px;display:flex;flex-direction:column;gap:8px}
.g4 .ph{aspect-ratio:16/10;border-radius:6px}
@media (max-width:860px){.track{grid-auto-columns:calc((100% - 28px)/2.2)}.hero{aspect-ratio:4/3}.hero .play{width:70%}.g4{grid-template-columns:1fr 1fr}}
</style></head><body>
<div class="top"><span class="logo"></span><span class="links"><i></i><i></i><i></i></span><span class="search"></span></div>
<div class="hero"><div class="play"><div class="ln" style="width:58%;height:14px"></div><div class="ln" style="width:76%"></div><div class="btn"></div></div><div class="dots"><i class="on"></i><i></i><i></i></div></div>
<div class="rail"><div class="rail-head"><div class="ln t"></div><div class="arw"><i></i><i></i></div></div>
<div class="track">
<div class="card"><div class="ph"></div><div class="ln"></div><div class="ln" style="width:48%"></div></div>
<div class="card"><div class="ph"></div><div class="ln"></div><div class="ln" style="width:56%"></div></div>
<div class="card"><div class="ph"></div><div class="ln"></div><div class="ln" style="width:44%"></div></div>
<div class="card"><div class="ph"></div><div class="ln"></div><div class="ln" style="width:60%"></div></div>
<div class="card"><div class="ph"></div><div class="ln"></div><div class="ln" style="width:52%"></div></div>
</div></div>
<div class="rail"><div class="rail-head"><div class="ln t" style="width:110px"></div><div class="arw"><i></i><i></i></div></div>
<div class="track">
<div class="card"><div class="ph"></div><div class="ln"></div><div class="ln" style="width:52%"></div></div>
<div class="card"><div class="ph"></div><div class="ln"></div><div class="ln" style="width:44%"></div></div>
<div class="card"><div class="ph"></div><div class="ln"></div><div class="ln" style="width:58%"></div></div>
<div class="card"><div class="ph"></div><div class="ln"></div><div class="ln" style="width:48%"></div></div>
</div></div>
<div class="grid-sec"><div class="g4">
<div><div class="ph"></div><div class="ln s"></div></div>
<div><div class="ph"></div><div class="ln s"></div></div>
<div><div class="ph"></div><div class="ln s"></div></div>
<div><div class="ph"></div><div class="ln s"></div></div>
</div></div>
<footer class="wrap foot" style="margin-top:26px"><div class="col"><div class="ln t" style="width:52%"></div><div class="ln" style="width:78%"></div></div><div class="col"><div class="ln"></div><div class="ln"></div><div class="ln"></div></div><div class="col"><div class="ln"></div><div class="ln"></div><div class="ln"></div></div><div class="col"><div class="ln"></div><div class="ln"></div><div class="ln"></div></div></footer>
</body></html>`

// 08 窄栏阅读 —— 文档博客
const F8 = `<!doctype html><html lang="zh-CN"><head><meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1"><title>框架 08 · 窄栏阅读</title>
<style>
:root{--bg:#ffffff;--panel:#fafbfc;--ink:#1e2430;--muted:#8892a0;--accent:#0ea5e9;--sk:#eef1f5;--sk2:#dde3ea;--r:6px;--line:#e9edf2}
${BASE}
.progress{position:fixed;top:0;left:0;height:2px;width:36%;background:var(--accent);z-index:10}
.top{display:flex;align-items:center;gap:14px;height:56px;border-bottom:1px solid var(--sk);padding:0 clamp(16px,3vw,30px)}
.logo{width:58px;height:11px;background:var(--sk2);border-radius:3px}
.top .nav{display:flex;gap:16px;margin-left:auto}
.top .nav i{width:32px;height:6px;background:var(--sk);display:block}
.doc{display:grid;grid-template-columns:minmax(0,720px) 200px;gap:56px;justify-content:center;padding:34px 0 10px}
.article{display:flex;flex-direction:column;gap:14px;min-width:0}
.crumb{display:flex;gap:8px;align-items:center}
.crumb i{width:8px;height:8px;border-radius:50%;background:var(--sk2)}
.h1{height:26px;width:86%;background:var(--sk2);border-radius:4px}
.h1.s{width:52%}
.meta{display:flex;gap:10px;align-items:center;margin:2px 0 6px}
.meta .av{width:22px;height:22px;border-radius:50%;background:var(--sk2)}
.body{display:flex;flex-direction:column;gap:11px}
.body .ln{width:96%}
.quote{border-left:3px solid var(--accent);padding:10px 0 10px 14px;display:flex;flex-direction:column;gap:9px;background:var(--panel)}
.code{background:#12161c;border-radius:var(--r);height:100px;display:flex;flex-direction:column;gap:8px;padding:14px}
.code .ln{background:rgba(255,255,255,.14);height:7px}
.pager{display:flex;gap:12px;margin-top:16px}
.pager div{flex:1;border:1px solid var(--line);border-radius:var(--r);padding:12px;display:flex;flex-direction:column;gap:8px}
.toc{position:sticky;top:80px;align-self:start;display:flex;flex-direction:column;gap:10px}
.toc .tt{font-size:10px;letter-spacing:.2em;color:var(--muted);margin-bottom:4px}
.toc .it{display:flex;gap:8px;align-items:center}
.toc .it i{width:2px;height:14px;background:var(--sk)}
.toc .it.on i{background:var(--accent)}
@media (max-width:900px){.doc{grid-template-columns:1fr}.toc{display:none}}
</style></head><body>
<div class="progress"></div>
<div class="top"><span class="logo"></span><span class="nav"><i></i><i></i><i></i></span></div>
<div class="wrap doc">
<article class="article">
<div class="crumb"><i></i><div class="ln s" style="width:60px"></div><i></i><div class="ln s" style="width:80px"></div></div>
<div class="h1"></div><div class="h1 s"></div>
<div class="meta"><span class="av"></span><div class="ln s" style="width:72px"></div><div class="ln s" style="width:48px"></div></div>
<div class="body"><div class="ln"></div><div class="ln"></div><div class="ln"></div><div class="ln" style="width:64%"></div></div>
<div class="quote"><div class="ln" style="width:88%"></div><div class="ln" style="width:70%"></div></div>
<div class="body"><div class="ln"></div><div class="ln"></div><div class="ln" style="width:86%"></div><div class="ln" style="width:52%"></div></div>
<div class="code"><div class="ln" style="width:56%"></div><div class="ln" style="width:78%"></div><div class="ln" style="width:40%"></div></div>
<div class="body"><div class="ln"></div><div class="ln" style="width:92%"></div><div class="ln" style="width:70%"></div></div>
<div class="c3" style="gap:14px;margin-top:4px">
<div><div class="ln s"></div><div class="ln t" style="width:76%;margin-top:9px"></div><div class="ln" style="margin-top:9px"></div></div>
<div><div class="ln s"></div><div class="ln t" style="width:62%;margin-top:9px"></div><div class="ln" style="margin-top:9px"></div></div>
<div><div class="ln s"></div><div class="ln t" style="width:70%;margin-top:9px"></div><div class="ln" style="margin-top:9px"></div></div>
</div>
<div class="quote"><div class="ln" style="width:92%"></div><div class="ln" style="width:74%"></div><div class="ln" style="width:58%"></div></div>
<div class="body"><div class="ln"></div><div class="ln" style="width:98%"></div><div class="ln" style="width:90%"></div><div class="ln" style="width:56%"></div></div>
<div class="pager"><div><div class="ln s"></div><div class="ln" style="width:76%"></div></div><div><div class="ln s"></div><div class="ln" style="width:64%"></div></div></div>
</article>
<aside class="toc"><div class="tt">ON THIS PAGE</div>
<div class="it on"><i></i><div class="ln s" style="width:80%"></div></div>
<div class="it"><i></i><div class="ln s" style="width:66%"></div></div>
<div class="it"><i></i><div class="ln s" style="width:74%"></div></div>
<div class="it"><i></i><div class="ln s" style="width:58%"></div></div>
</aside>
</div>
<footer class="wrap foot"><div class="col"><div class="ln t" style="width:52%"></div><div class="ln" style="width:80%"></div></div><div class="col"><div class="ln"></div><div class="ln"></div><div class="ln"></div></div><div class="col"><div class="ln"></div><div class="ln"></div><div class="ln"></div></div><div class="col"><div class="ln"></div><div class="ln"></div><div class="ln"></div></div></footer>
</body></html>`

// 09 表单转化 —— 注册结算页
const F9 = `<!doctype html><html lang="zh-CN"><head><meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1"><title>框架 09 · 表单转化</title>
<style>
:root{--bg:#f3f4fb;--panel:#ffffff;--ink:#1b2140;--muted:#7c84a8;--accent:#4f46e5;--sk:#e8eaf7;--sk2:#d9dcf0;--r:16px;--line:#e6e8f4;--deep:#1b2140}
${BASE}
.top{display:flex;align-items:center;justify-content:center;height:70px}
.logo{width:66px;height:12px;background:var(--sk2);border-radius:3px}
.stage{display:grid;grid-template-columns:1.05fr .95fr;gap:24px;max-width:960px;margin:6px auto 0;padding:0 clamp(16px,3vw,24px);align-items:start}
.form{background:var(--panel);border:1px solid var(--line);border-radius:var(--r);padding:28px;display:flex;flex-direction:column;gap:15px}
.form .hd{display:flex;flex-direction:column;gap:10px;margin-bottom:2px}
.form .hd .h{height:16px;width:52%;background:var(--sk2);border-radius:4px}
.field{display:flex;flex-direction:column;gap:7px}
.field .lb{height:7px;width:96px;background:var(--sk)}
.field .in{height:40px;border-radius:8px;background:#f8f9fd;border:1px solid var(--sk)}
.field.two{display:grid;grid-template-columns:1fr 1fr;gap:12px}
.field.two .col{display:flex;flex-direction:column;gap:7px}
.check{display:flex;gap:9px;align-items:center}
.check i{width:16px;height:16px;border-radius:4px;border:1px solid var(--sk2);flex:0 0 auto}
.submit{height:44px;border-radius:9px;margin-top:4px}
.alt{display:flex;align-items:center;gap:10px}
.alt .line{flex:1;height:1px;background:var(--sk)}
.social{display:grid;grid-template-columns:1fr 1fr;gap:10px}
.social span{height:40px;border-radius:8px;border:1px solid var(--sk)}
.summary{background:linear-gradient(165deg,#232a4d,#1b2140);color:#e9ebf7;border-radius:var(--r);padding:24px;display:flex;flex-direction:column;gap:14px;position:sticky;top:24px}
.summary .row{display:flex;justify-content:space-between;gap:12px;align-items:center}
.summary .ln{background:rgba(255,255,255,.18)}
.summary .thumb{height:76px;border-radius:10px;background:rgba(255,255,255,.12)}
.summary .total{border-top:1px solid rgba(255,255,255,.18);padding-top:14px;margin-top:2px}
.summary .total .ln{height:14px}
.trust{display:grid;grid-template-columns:repeat(3,1fr);gap:16px;max-width:960px;margin:26px auto 0;padding:0 clamp(16px,3vw,24px)}
.trust div{background:#fff;border:1px solid var(--line);border-radius:12px;padding:16px;display:flex;flex-direction:column;gap:8px}
@media (max-width:860px){.stage{grid-template-columns:1fr}.summary{position:static;order:-1}.trust{grid-template-columns:1fr}}
</style></head><body>
<div class="top"><span class="logo"></span></div>
<div class="stage">
<form class="form">
<div class="hd"><div class="ln s"></div><div class="h"></div><div class="ln" style="width:72%"></div></div>
<div class="field"><div class="lb"></div><div class="in"></div></div>
<div class="field"><div class="lb"></div><div class="in"></div></div>
<div class="field two"><div class="col"><div class="lb" style="width:70px"></div><div class="in"></div></div><div class="col"><div class="lb" style="width:56px"></div><div class="in"></div></div></div>
<div class="check"><i></i><div class="ln s" style="width:64%"></div></div>
<div class="submit acc"></div>
<div class="alt"><span class="line"></span><div class="ln s" style="width:36px"></div><span class="line"></span></div>
<div class="social"><span></span><span></span></div>
</form>
<aside class="summary">
<div class="ln s" style="width:64px"></div>
<div class="row"><div class="thumb" style="width:76px"></div><div style="flex:1;display:flex;flex-direction:column;gap:8px"><div class="ln" style="width:80%"></div><div class="ln" style="width:52%"></div></div></div>
<div class="row"><div class="ln s" style="width:56px"></div><div class="ln s" style="width:40px"></div></div>
<div class="row"><div class="ln s" style="width:48px"></div><div class="ln s" style="width:36px"></div></div>
<div class="row total"><div class="ln" style="width:56px"></div><div class="ln" style="width:72px"></div></div>
<div class="acc" style="height:40px;border-radius:9px;margin-top:2px"></div>
</aside>
</div>
<div class="trust"><div><div class="ln s"></div><div class="ln t" style="width:64%"></div><div class="ln"></div></div><div><div class="ln s"></div><div class="ln t" style="width:58%"></div><div class="ln"></div></div><div><div class="ln s"></div><div class="ln t" style="width:70%"></div><div class="ln"></div></div></div>
<section class="sec" style="max-width:960px;margin:0 auto;padding-left:clamp(16px,3vw,24px);padding-right:clamp(16px,3vw,24px)">
<div class="sec-head"><div class="ln t" style="width:96px"></div><span class="more">FAQ →</span></div>
<div style="display:flex;flex-direction:column">
<div style="display:flex;justify-content:space-between;gap:16px;align-items:center;padding:13px 0;border-bottom:1px solid var(--line)"><div class="ln" style="width:62%"></div><div class="ln s" style="width:16px"></div></div>
<div style="display:flex;justify-content:space-between;gap:16px;align-items:center;padding:13px 0;border-bottom:1px solid var(--line)"><div class="ln" style="width:54%"></div><div class="ln s" style="width:16px"></div></div>
<div style="display:flex;justify-content:space-between;gap:16px;align-items:center;padding:13px 0;border-bottom:1px solid var(--line)"><div class="ln" style="width:68%"></div><div class="ln s" style="width:16px"></div></div>
<div style="display:flex;justify-content:space-between;gap:16px;align-items:center;padding:13px 0"><div class="ln" style="width:48%"></div><div class="ln s" style="width:16px"></div></div>
</div>
</section>
<footer class="wrap foot" style="margin-top:20px"><div class="col"><div class="ln t" style="width:52%"></div><div class="ln" style="width:78%"></div></div><div class="col"><div class="ln"></div><div class="ln"></div><div class="ln"></div></div><div class="col"><div class="ln"></div><div class="ln"></div><div class="ln"></div></div><div class="col"><div class="ln"></div><div class="ln"></div><div class="ln"></div></div></footer>
</body></html>`

// 10 数据看板 —— 分析后台
const F10 = `<!doctype html><html lang="zh-CN"><head><meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1"><title>框架 10 · 数据看板</title>
<style>
:root{--bg:#121a24;--panel:#18222e;--ink:#e6eef4;--muted:#8b9bab;--accent:#22d3a6;--sk:#22303d;--sk2:#2c3d4c;--r:10px;--line:#233140}
${BASE}
body{background:var(--bg);color:var(--ink)}
.top{display:flex;align-items:center;gap:12px;height:62px;padding:0 clamp(16px,3vw,28px);border-bottom:1px solid var(--line)}
.logo{width:60px;height:11px;background:var(--sk2);border-radius:3px}
.seg{display:flex;gap:6px;margin-left:auto}
.seg i{width:56px;height:26px;border-radius:6px;background:var(--sk);display:block}
.seg i.on{background:rgba(34,211,166,.22)}
.av{width:28px;height:28px;border-radius:50%;background:var(--sk2)}
.grid{display:grid;grid-template-columns:repeat(4,1fr);gap:14px;padding:20px clamp(16px,3vw,28px)}
.card{background:var(--panel);border:1px solid var(--line);border-radius:var(--r);padding:16px;display:flex;flex-direction:column;gap:10px}
.card .val{height:20px;width:56%;background:var(--sk2);border-radius:4px}
.card .trend{height:7px;width:38%;background:rgba(34,211,166,.5);border-radius:3px}
.main{display:grid;grid-template-columns:1.55fr 1fr;gap:14px;padding:0 clamp(16px,3vw,28px)}
.chart{background:var(--panel);border:1px solid var(--line);border-radius:var(--r);padding:16px;display:flex;flex-direction:column;gap:14px;min-height:270px}
.chart .head{display:flex;gap:10px;align-items:center}
.chart .legend{margin-left:auto;display:flex;gap:6px}
.chart .legend i{width:22px;height:6px;border-radius:3px;background:var(--sk2)}
.plot{flex:1;position:relative;border-radius:8px;overflow:hidden;background-image:linear-gradient(var(--sk) 1px,transparent 1px),linear-gradient(90deg,var(--sk) 1px,transparent 1px);background-size:100% 25%,12.5% 100%}
.plot svg{position:absolute;inset:0;width:100%;height:100%}
.list{background:var(--panel);border:1px solid var(--line);border-radius:var(--r);padding:16px;display:flex;flex-direction:column;gap:12px}
.list .it{display:flex;align-items:center;gap:10px}
.list .it .dot{width:8px;height:8px;border-radius:2px;background:rgba(34,211,166,.7);flex:0 0 auto}
.list .it .bar{margin-left:auto;height:6px;width:34%;background:var(--sk2);border-radius:3px}
.bottom{margin:14px clamp(16px,3vw,28px) 0;background:var(--panel);border:1px solid var(--line);border-radius:var(--r);overflow:hidden}
.brow{display:grid;grid-template-columns:1.4fr 1fr 1fr 1fr;gap:12px;padding:12px 16px;border-bottom:1px solid var(--line);align-items:center}
.brow:last-child{border-bottom:none}
.brow .ln{background:var(--sk2);height:7px}
@media (max-width:900px){.grid{grid-template-columns:1fr 1fr}.main{grid-template-columns:1fr}}
</style></head><body>
<div class="top"><span class="logo"></span><span class="seg"><i class="on"></i><i></i><i></i></span><span class="av"></span></div>
<div class="grid">
<div class="card"><div class="ln s"></div><div class="val"></div><div class="trend"></div></div>
<div class="card"><div class="ln s"></div><div class="val"></div><div class="trend"></div></div>
<div class="card"><div class="ln s"></div><div class="val"></div><div class="trend"></div></div>
<div class="card"><div class="ln s"></div><div class="val"></div><div class="trend"></div></div>
</div>
<div class="main">
<div class="chart"><div class="head"><div class="ln t" style="width:110px"></div><div class="legend"><i></i><i></i></div></div>
<div class="plot"><svg viewBox="0 0 400 160" preserveAspectRatio="none"><polyline points="0,120 50,96 100,108 150,64 200,82 250,48 300,66 350,30 400,44" fill="none" stroke="rgba(34,211,166,.85)" stroke-width="2"/><polygon points="0,120 50,96 100,108 150,64 200,82 250,48 300,66 350,30 400,44 400,160 0,160" fill="rgba(34,211,166,.12)"/></svg></div>
</div>
<div class="list"><div class="ln t" style="width:90px"></div>
<div class="it"><span class="dot"></span><div class="ln s" style="width:52%"></div><span class="bar"></span></div>
<div class="it"><span class="dot"></span><div class="ln s" style="width:44%"></div><span class="bar" style="width:26%"></span></div>
<div class="it"><span class="dot"></span><div class="ln s" style="width:60%"></div><span class="bar" style="width:40%"></span></div>
<div class="it"><span class="dot"></span><div class="ln s" style="width:38%"></div><span class="bar" style="width:20%"></span></div>
<div class="it"><span class="dot"></span><div class="ln s" style="width:50%"></div><span class="bar" style="width:32%"></span></div>
</div>
</div>
<div class="bottom">
<div class="brow"><div class="ln"></div><div class="ln"></div><div class="ln"></div><div class="ln"></div></div>
<div class="brow"><div class="ln"></div><div class="ln"></div><div class="ln"></div><div class="ln"></div></div>
<div class="brow"><div class="ln"></div><div class="ln"></div><div class="ln"></div><div class="ln"></div></div>
</div>
<div class="bottom">
<div class="brow"><div class="ln"></div><div class="ln"></div><div class="ln"></div><div class="ln"></div></div>
<div class="brow"><div class="ln"></div><div class="ln"></div><div class="ln"></div><div class="ln"></div></div>
<div class="brow"><div class="ln"></div><div class="ln"></div><div class="ln"></div><div class="ln"></div></div>
</div>
<div class="main">
<div class="chart"><div class="head"><div class="ln t" style="width:120px"></div><div class="legend"><i></i><i></i></div></div>
<div class="plot"><svg viewBox="0 0 400 160" preserveAspectRatio="none"><polyline points="0,130 50,110 100,118 150,88 200,96 250,70 300,86 350,52 400,66" fill="none" stroke="rgba(34,211,166,.7)" stroke-width="2"/><polygon points="0,130 50,110 100,118 150,88 200,96 250,70 300,86 350,52 400,66 400,160 0,160" fill="rgba(34,211,166,.1)"/></svg></div>
</div>
<div class="list"><div class="ln t" style="width:80px"></div>
<div class="it"><span class="dot"></span><div class="ln s" style="width:48%"></div><span class="bar"></span></div>
<div class="it"><span class="dot"></span><div class="ln s" style="width:58%"></div><span class="bar" style="width:28%"></span></div>
<div class="it"><span class="dot"></span><div class="ln s" style="width:42%"></div><span class="bar" style="width:22%"></span></div>
<div class="it"><span class="dot"></span><div class="ln s" style="width:54%"></div><span class="bar" style="width:36%"></span></div>
</div>
</div>
<footer class="wrap foot" style="margin-top:18px"><div class="col"><div class="ln t" style="width:52%"></div><div class="ln" style="width:78%"></div></div><div class="col"><div class="ln"></div><div class="ln"></div><div class="ln"></div></div><div class="col"><div class="ln"></div><div class="ln"></div><div class="ln"></div></div><div class="col"><div class="ln"></div><div class="ln"></div><div class="ln"></div></div></footer>
</body></html>`

const META = [
  { id: 'grid', name: '大卡栅格', use: '消费电子首页', note: '六栏模块拼图 + 分类行 + 参数表', colors: ['#ff6a00', '#ffffff', '#e6e4e0'], html: F1 },
  { id: 'band', name: '通栏分段', use: '品牌形象页', note: '整幅色带交替，居中构图', colors: ['#16a34a', '#f2f7f3', '#d6e6dc'], html: F2 },
  { id: 'console', name: '左栏后台', use: '管理后台', note: '深色侧栏 + 表格 + 折线面板', colors: ['#2563eb', '#f5f7fb', '#d8dded'], html: F3 },
  { id: 'editorial', name: '杂志编辑', use: '内容专题', note: '衬线大标题，非对称三栏', colors: ['#b3441e', '#faf8f4', '#dbd4c6'], html: F4 },
  { id: 'masonry', name: '瀑布流', use: '资讯内容站', note: '吸顶筛选，多列不等高卡片', colors: ['#0f766e', '#f7f9f9', '#d6e0e3'], html: F5 },
  { id: 'split', name: '分屏图文', use: '产品故事页', note: '左侧固定文案，右侧错位图板', colors: ['#2f6b57', '#f6f2ea', '#22403a'], html: F6 },
  { id: 'rail', name: '横滑轨道', use: '影音流媒体', note: '大图横幅 + 多行横滑卡片', colors: ['#8b5cf6', '#14121c', '#3a3350'], html: F7 },
  { id: 'doc', name: '窄栏阅读', use: '文档博客', note: '居中文栏 + 侧边目录 + 进度线', colors: ['#0ea5e9', '#ffffff', '#dde3ea'], html: F8 },
  { id: 'form', name: '表单转化', use: '注册结算页', note: '左侧表单，右侧摘要卡', colors: ['#4f46e5', '#f3f4fb', '#1b2140'], html: F9 },
  { id: 'dashboard', name: '数据看板', use: '分析后台', note: 'KPI 四格 + 曲线图 + 明细表', colors: ['#22d3a6', '#121a24', '#2c3d4c'], html: F10 }
]

export const frameworks = META
