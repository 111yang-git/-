// 网页框架集：10 套结构互不相同的页面骨架（只学版式语言，不标注品牌）
// 每套都用中性模块名与骨架占位，不写营销文案

const BASE = `*{margin:0;padding:0;box-sizing:border-box}
body{font-family:"PingFang SC","Microsoft YaHei",sans-serif;-webkit-font-smoothing:antialiased;background:var(--bg);color:var(--ink)}
a{color:inherit;text-decoration:none}
.wrap{max-width:1120px;margin:0 auto;padding:0 clamp(16px,3.2vw,30px)}
.ln{height:8px;border-radius:3px;background:var(--sk)}
.ln.t{height:12px;width:56%;background:var(--sk2)}
.ln.s{width:34%}
.ph{background:var(--sk);border-radius:var(--r)}
.acc{background:var(--accent)}
@media (max-width:860px){.hide-sm{display:none}}`

// 01 大卡栅格 —— 消费电子首页
const F1 = `<!doctype html><html lang="zh-CN"><head><meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1"><title>框架 01 · 大卡栅格</title>
<style>
:root{--bg:#ffffff;--tile:#ffffff;--line:#eaeaea;--ink:#191919;--muted:#8a8a8a;--accent:#ff6a00;--sk:#f1f1f1;--sk2:#e4e4e4;--r:8px}
${BASE}
header{border-bottom:1px solid var(--line);position:sticky;top:0;background:#fff;z-index:5}
.bar{display:flex;align-items:center;gap:14px;height:58px}
.logo{width:64px;height:12px;background:var(--sk2);border-radius:3px}
nav{display:flex;gap:18px;margin-left:auto}
nav i{display:block;width:38px;height:7px;background:var(--sk);border-radius:3px}
.cta{width:76px;height:28px;border-radius:6px}
.grid{display:grid;grid-template-columns:repeat(6,1fr);grid-auto-rows:minmax(94px,1fr);gap:12px;padding:20px 0;min-height:calc(100vh - 150px)}
.tile{position:relative;overflow:hidden;border:1px solid var(--line);border-radius:var(--r);padding:14px;display:flex;flex-direction:column;gap:9px}
.hero{grid-column:1/span 3;grid-row:1/span 2}
.hero .phone{position:absolute;right:12%;bottom:-14%;width:32%;aspect-ratio:1/1.9;border-radius:calc(var(--r) + 10px);background:var(--sk2);border:1px solid var(--line);transform:rotate(6deg)}
.hero .big{height:16px;width:60%;background:var(--sk2);margin-top:auto}
.s3{grid-column:span 3}.s2{grid-column:span 2}
@media (max-width:820px){.grid{grid-template-columns:repeat(2,1fr)}.hero,.s2,.s3{grid-column:span 2}}
</style></head><body>
<header><div class="wrap bar"><span class="logo"></span><nav><i></i><i></i><i></i><i></i></nav><span class="cta acc"></span></div></header>
<main class="wrap"><div class="grid">
<div class="tile hero"><div class="phone"></div><div class="ln s"></div><div class="big"></div><div class="ln s" style="width:24%"></div></div>
<div class="tile s3"><div class="ph" style="flex:1"></div><div class="ln s"></div></div>
<div class="tile s3"><div class="ln t" style="width:44%"></div><div class="ln s"></div><div class="ln" style="width:62%"></div></div>
<div class="tile s2"><div class="ln"></div><div class="ln s"></div></div>
<div class="tile s2"><div class="ph" style="min-height:36px"></div><div class="ln s"></div></div>
<div class="tile s2"><div class="ln"></div><div class="acc" style="height:22px;width:74px;border-radius:4px"></div></div>
</div></main>
</body></html>`

// 02 通栏分段 —— 品牌形象页
const F2 = `<!doctype html><html lang="zh-CN"><head><meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1"><title>框架 02 · 通栏分段</title>
<style>
:root{--bg:#ffffff;--ink:#10251b;--muted:#7d8f86;--accent:#16a34a;--sk:#e8f0eb;--sk2:#d3e4da;--r:14px;--band:#f4f8f5}
${BASE}
.top{display:flex;align-items:center;gap:14px;height:64px}
.logo{width:70px;height:12px;background:var(--sk2);border-radius:3px}
.links{display:flex;gap:20px;margin-left:auto}
.links i{display:block;width:36px;height:7px;background:var(--sk)}
.band{padding:48px 0}
.band.alt{background:var(--band)}
.center{text-align:center;display:flex;flex-direction:column;align-items:center;gap:14px}
.center .ln.t{width:44%}
.center .ln{width:52%}
.wide{width:100%;aspect-ratio:16/6;border-radius:var(--r);margin-top:26px}
.cards{display:grid;grid-template-columns:repeat(3,1fr);gap:18px;margin-top:8px}
.card{display:flex;flex-direction:column;gap:10px}
.card .ph{aspect-ratio:4/3}
.split{display:grid;grid-template-columns:1.15fr .85fr;gap:34px;align-items:center}
.split .ph{aspect-ratio:4/3}
.mini{display:grid;grid-template-columns:repeat(4,1fr);gap:14px}
.mini div{display:flex;flex-direction:column;gap:8px}
.mini .ph{aspect-ratio:1}
@media (max-width:820px){.cards,.mini{grid-template-columns:1fr 1fr}.split{grid-template-columns:1fr}.center .ln,.center .ln.t{width:80%}}
</style></head><body>
<div class="wrap top"><span class="logo"></span><span class="links"><i></i><i></i><i></i><i></i></span><span style="width:70px;height:26px;border-radius:999px" class="acc"></span></div>
<section class="band"><div class="wrap center"><div class="ln s"></div><div class="ln t"></div><div class="ln"></div><div class="ph wide"></div></div></section>
<section class="band alt"><div class="wrap"><div class="cards"><div class="card"><div class="ph"></div><div class="ln t" style="width:64%"></div><div class="ln s"></div></div><div class="card"><div class="ph"></div><div class="ln t" style="width:52%"></div><div class="ln s"></div></div><div class="card"><div class="ph"></div><div class="ln t" style="width:58%"></div><div class="ln s"></div></div></div></div></section>
<section class="band"><div class="wrap split"><div class="ph"></div><div style="display:flex;flex-direction:column;gap:12px"><div class="ln s"></div><div class="ln t"></div><div class="ln"></div><div class="ln s"></div><div class="acc" style="height:26px;width:96px;border-radius:999px;margin-top:8px"></div></div></div></section>
<section class="band alt"><div class="wrap mini"><div><div class="ph"></div><div class="ln s"></div></div><div><div class="ph"></div><div class="ln s"></div></div><div><div class="ph"></div><div class="ln s"></div></div><div><div class="ph"></div><div class="ln s"></div></div></div></section>
</body></html>`

// 03 左栏后台 —— 管理后台
const F3 = `<!doctype html><html lang="zh-CN"><head><meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1"><title>框架 03 · 左栏后台</title>
<style>
:root{--bg:#f6f7fb;--ink:#1a2032;--muted:#8a92a6;--accent:#2563eb;--sk:#e6e9f2;--sk2:#d5dae8;--r:6px;--panel:#ffffff;--line:#e4e8f0}
${BASE}
.app{display:grid;grid-template-columns:212px minmax(0,1fr);min-height:100vh}
.side{background:#101828;padding:18px 14px;display:flex;flex-direction:column;gap:8px}
.side .logo{width:74px;height:12px;background:#2b3852;border-radius:3px;margin-bottom:14px}
.side .it{display:flex;align-items:center;gap:9px;padding:9px 10px;border-radius:6px}
.side .it i{width:14px;height:14px;border-radius:4px;background:#2b3852}
.side .it span{display:block;height:7px;width:62%;background:#2b3852;border-radius:3px}
.side .it.on{background:rgba(37,99,235,.22)}
.side .it.on i,.side .it.on span{background:#6f9bff}
.main{padding:0}
.topbar{display:flex;align-items:center;gap:12px;height:60px;padding:0 24px;background:#fff;border-bottom:1px solid var(--line)}
.search{flex:1;max-width:320px;height:30px;border-radius:999px;background:var(--sk)}
.topbar .dot{width:28px;height:28px;border-radius:50%;background:var(--sk2);margin-left:auto}
.content{padding:22px 24px;display:flex;flex-direction:column;gap:16px}
.kpis{display:grid;grid-template-columns:repeat(3,1fr);gap:14px}
.kpi{background:var(--panel);border:1px solid var(--line);border-radius:8px;padding:14px;display:flex;flex-direction:column;gap:8px}
.kpi .num{height:16px;width:46%;background:var(--sk2)}
.table{background:var(--panel);border:1px solid var(--line);border-radius:8px;overflow:hidden}
.thead,.trow{display:grid;grid-template-columns:44px 1.6fr 1fr .9fr 64px;gap:12px;align-items:center;padding:12px 16px}
.thead{background:#f2f5fa;border-bottom:1px solid var(--line)}
.trow{border-bottom:1px solid var(--line)}
.trow:last-child{border-bottom:none}
.trow .ln{height:7px;width:100%}
.trow .chip{height:18px;width:52px;border-radius:999px;background:#e4edff}
.pager{display:flex;gap:6px;justify-content:flex-end;padding:12px 16px}
.pager i{width:24px;height:24px;border-radius:5px;background:var(--sk)}
.pager i.on{background:var(--accent)}
@media (max-width:820px){.app{grid-template-columns:1fr}.side{display:none}.kpis{grid-template-columns:1fr}.thead,.trow{grid-template-columns:30px 1.4fr 1fr 52px}}
</style></head><body>
<div class="app">
<aside class="side"><span class="logo"></span>
<div class="it on"><i></i><span></span></div><div class="it"><i></i><span></span></div><div class="it"><i></i><span></span></div><div class="it"><i></i><span></span></div><div class="it"><i></i><span></span></div>
</aside>
<main class="main">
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
</div>
</main>
</div>
</body></html>`

// 04 杂志编辑 —— 内容专题
const F4 = `<!doctype html><html lang="zh-CN"><head><meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1"><title>框架 04 · 杂志编辑</title>
<style>
:root{--bg:#faf8f4;--ink:#171512;--muted:#8b857c;--accent:#b3441e;--sk:#e8e3d9;--sk2:#d8d1c3;--r:2px;--serif:Georgia,"Songti SC","SimSun",serif}
${BASE}
body{background:var(--bg)}
.mast{display:flex;align-items:center;gap:16px;padding:14px 0;border-bottom:3px double var(--ink)}
.mast .date{font-size:10px;letter-spacing:.2em;color:var(--muted)}
.mast .title{font-family:var(--serif);font-size:22px;letter-spacing:.32em;margin:0 auto;color:var(--ink)}
.mast .menu{display:flex;gap:10px}
.mast .menu i{width:22px;height:2px;background:var(--ink);display:block;box-shadow:0 5px 0 var(--ink),0 -5px 0 var(--ink)}
.lead{display:grid;grid-template-columns:1.25fr .75fr;gap:30px;padding:32px 0 6px}
.lead .h{font-family:var(--serif);font-size:38px;line-height:1.25;letter-spacing:.02em}
.lead .h em{font-style:normal;color:var(--accent)}
.kicker{font-size:10px;letter-spacing:.24em;color:var(--accent);margin-bottom:12px}
.lead .text{display:flex;flex-direction:column;gap:10px;margin-top:20px;max-width:30em}
.lead .ph{aspect-ratio:3/4}
.byline{display:flex;gap:10px;align-items:center;margin-top:18px;font-size:11px;color:var(--muted)}
.byline .av{width:22px;height:22px;border-radius:50%;background:var(--sk2)}
.rule{height:1px;background:var(--ink);opacity:.2;margin:26px 0}
.cols{display:grid;grid-template-columns:repeat(3,1fr);gap:26px}
.item{display:flex;flex-direction:column;gap:9px;border-top:1px solid var(--ink);padding-top:12px}
.item .no{font-size:10px;letter-spacing:.2em;color:var(--muted)}
.item .ph{aspect-ratio:16/10}
.quote{grid-column:span 2;font-family:var(--serif);font-size:20px;line-height:1.7;border-left:3px solid var(--accent);padding-left:16px;color:var(--ink)}
@media (max-width:820px){.lead,.cols{grid-template-columns:1fr}.quote{grid-column:auto}.lead .ph{aspect-ratio:16/10}}
</style></head><body>
<div class="wrap">
<div class="mast"><span class="date">2026 · 第 07 期</span><span class="title">版式样本</span><span class="menu"><i></i></span></div>
<div class="lead">
<div>
<div class="kicker">专题 · FEATURE</div>
<div class="h">标题<br>占位<em>示例</em></div>
<div class="text"><div class="ln" style="width:100%"></div><div class="ln" style="width:92%"></div><div class="ln" style="width:86%"></div><div class="ln" style="width:48%"></div></div>
<div class="byline"><span class="av"></span><span class="ln s" style="width:70px"></span></div>
</div>
<div class="ph"></div>
</div>
<div class="rule"></div>
<div class="cols">
<div class="item"><span class="no">01</span><div class="ph"></div><div class="ln t" style="width:72%"></div><div class="ln s"></div></div>
<div class="item"><span class="no">02</span><div class="ph"></div><div class="ln t" style="width:60%"></div><div class="ln s"></div></div>
<div class="item"><span class="no">03</span><div class="ph"></div><div class="ln t" style="width:66%"></div><div class="ln s"></div></div>
<div class="quote"><div class="ln" style="width:100%;height:10px"></div><div class="ln" style="width:78%;height:10px;margin-top:10px"></div><div class="ln" style="width:88%;height:10px;margin-top:10px"></div></div>
<div class="item"><span class="no">04</span><div class="ln t" style="width:70%"></div><div class="ln s"></div><div class="ln"></div></div>
</div>
</div>
</body></html>`

// 05 瀑布流 —— 资讯内容站
const F5 = `<!doctype html><html lang="zh-CN"><head><meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1"><title>框架 05 · 瀑布流</title>
<style>
:root{--bg:#f7f8f9;--ink:#141a20;--muted:#7d8894;--accent:#0f766e;--sk:#e8ecef;--sk2:#d7dee3;--r:12px;--card:#ffffff}
${BASE}
.top{position:sticky;top:0;background:rgba(247,248,249,.94);backdrop-filter:blur(8px);border-bottom:1px solid #e7ebee;z-index:5}
.bar{display:flex;align-items:center;gap:14px;height:60px}
.logo{width:66px;height:12px;background:var(--sk2);border-radius:3px}
.chips{display:flex;gap:8px;margin-left:auto}
.chips i{display:block;width:52px;height:26px;border-radius:999px;background:var(--sk)}
.chips i.on{background:var(--accent);opacity:.9}
.feed{columns:3;column-gap:16px;padding:22px 0}
.card{break-inside:avoid;background:var(--card);border-radius:var(--r);margin-bottom:16px;overflow:hidden;border:1px solid #e9edf0}
.card .cover{background:var(--sk)}
.card .cover.h1{height:190px}.card .cover.h2{height:130px}.card .cover.h3{height:240px}.card .cover.h4{height:96px}
.card .body{padding:14px;display:flex;flex-direction:column;gap:9px}
.card .meta{display:flex;gap:8px;align-items:center}
.card .av{width:18px;height:18px;border-radius:50%;background:var(--sk2)}
.more{display:flex;justify-content:center;padding:6px 0 30px}
.more span{width:110px;height:34px;border-radius:999px;background:#fff;border:1px solid #dfe5e9}
@media (max-width:860px){.feed{columns:2}}
@media (max-width:560px){.feed{columns:1}}
</style></head><body>
<div class="top"><div class="wrap bar"><span class="logo"></span><span class="chips"><i class="on"></i><i></i><i></i><i></i></span></div></div>
<main class="wrap"><div class="feed">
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
</body></html>`

// 06 分屏图文 —— 产品故事页
const F6 = `<!doctype html><html lang="zh-CN"><head><meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1"><title>框架 06 · 分屏图文</title>
<style>
:root{--bg:#0f1113;--ink:#f2f3f4;--muted:#8d949a;--accent:#e8b04b;--sk:#1c2023;--sk2:#282d31;--r:4px}
${BASE}
body{background:var(--bg);color:var(--ink)}
.top{display:flex;align-items:center;gap:14px;height:58px;border-bottom:1px solid #22262a}
.logo{width:62px;height:11px;background:var(--sk2)}
.links{display:flex;gap:16px;margin-left:auto}
.links i{width:34px;height:6px;background:var(--sk);display:block}
.split{display:grid;grid-template-columns:.85fr 1.15fr;gap:44px;padding:44px 0}
.left{position:sticky;top:80px;align-self:start;display:flex;flex-direction:column;gap:14px}
.tag{font-size:10px;letter-spacing:.26em;color:var(--accent)}
.h{height:22px;width:82%;background:var(--sk2)}
.h2{height:22px;width:54%;background:var(--sk2)}
.steps{display:flex;flex-direction:column;gap:14px;margin-top:12px}
.step{display:grid;grid-template-columns:26px 1fr;gap:12px;align-items:start}
.step .n{font-size:11px;color:var(--accent);letter-spacing:.1em}
.step .b{display:flex;flex-direction:column;gap:7px}
.right{display:flex;flex-direction:column;gap:22px}
.panel{position:relative;border-radius:var(--r);overflow:hidden;background:var(--sk)}
.panel.a{aspect-ratio:4/3}.panel.b{aspect-ratio:16/10;margin-left:12%}.panel.c{aspect-ratio:16/9;margin-right:10%}
.panel::after{content:"";position:absolute;left:14px;bottom:12px;width:38%;height:7px;background:rgba(255,255,255,.14);border-radius:3px}
@media (max-width:860px){.split{grid-template-columns:1fr;gap:24px}.left{position:static}.panel.b,.panel.c{margin:0}}
</style></head><body>
<div class="wrap top"><span class="logo"></span><span class="links"><i></i><i></i><i></i></span></div>
<main class="wrap"><div class="split">
<div class="left"><span class="tag">STORY / 产品故事</span><div class="h"></div><div class="h2"></div><div class="ln" style="width:70%"></div>
<div class="steps">
<div class="step"><span class="n">01</span><div class="b"><div class="ln t" style="width:64%"></div><div class="ln s"></div></div></div>
<div class="step"><span class="n">02</span><div class="b"><div class="ln t" style="width:52%"></div><div class="ln s"></div></div></div>
<div class="step"><span class="n">03</span><div class="b"><div class="ln t" style="width:58%"></div><div class="ln s"></div></div></div>
</div>
<div class="acc" style="height:30px;width:104px;border-radius:999px;margin-top:10px;opacity:.9"></div>
</div>
<div class="right"><div class="panel a"></div><div class="panel b"></div><div class="panel c"></div></div>
</div></main>
</body></html>`

// 07 横滑轨道 —— 影音流媒体
const F7 = `<!doctype html><html lang="zh-CN"><head><meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1"><title>框架 07 · 横滑轨道</title>
<style>
:root{--bg:#0b0c13;--ink:#f4f4f8;--muted:#8b8fa3;--accent:#7c3aed;--sk:#1a1c26;--sk2:#262a38;--r:10px}
${BASE}
body{background:var(--bg);color:var(--ink);overflow-x:hidden}
.top{display:flex;align-items:center;gap:16px;height:60px;padding:0 clamp(16px,3vw,30px)}
.logo{width:64px;height:12px;background:var(--sk2);border-radius:3px}
.links{display:flex;gap:18px;margin-left:auto}
.links i{width:34px;height:6px;background:var(--sk);display:block;border-radius:3px}
.search{width:120px;height:26px;border-radius:999px;background:var(--sk)}
.hero{position:relative;margin:0 clamp(16px,3vw,30px);border-radius:var(--r);overflow:hidden;aspect-ratio:16/6;background:linear-gradient(120deg,var(--sk2),var(--sk))}
.hero .play{position:absolute;left:26px;bottom:26px;display:flex;flex-direction:column;gap:10px;width:44%}
.hero .play .ln{background:rgba(255,255,255,.16)}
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
.card .ph{aspect-ratio:16/9}
.card .ln{height:6px;width:80%}
@media (max-width:860px){.track{grid-auto-columns:calc((100% - 28px)/2.2)}.hero{aspect-ratio:4/3}.hero .play{width:70%}}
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
</body></html>`

// 08 窄栏阅读 —— 文档博客
const F8 = `<!doctype html><html lang="zh-CN"><head><meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1"><title>框架 08 · 窄栏阅读</title>
<style>
:root{--bg:#ffffff;--ink:#1e2430;--muted:#8892a0;--accent:#0ea5e9;--sk:#eef1f5;--sk2:#dde3ea;--r:6px;--side:#fafbfc}
${BASE}
.progress{position:fixed;top:0;left:0;height:2px;width:38%;background:var(--accent);z-index:10}
.top{display:flex;align-items:center;gap:14px;height:56px;border-bottom:1px solid var(--sk);padding:0 clamp(16px,3vw,30px)}
.logo{width:58px;height:11px;background:var(--sk2);border-radius:3px}
.top .nav{display:flex;gap:16px;margin-left:auto}
.top .nav i{width:32px;height:6px;background:var(--sk);display:block}
.doc{display:grid;grid-template-columns:minmax(0,720px) 200px;gap:56px;justify-content:center;padding:36px 0 60px}
.article{display:flex;flex-direction:column;gap:14px;min-width:0}
.crumb{display:flex;gap:8px;align-items:center}
.crumb i{width:8px;height:8px;border-radius:50%;background:var(--sk2)}
.h1{height:26px;width:86%;background:var(--sk2);border-radius:4px}
.h1.s{width:52%}
.meta{display:flex;gap:10px;align-items:center;margin:4px 0 8px}
.meta .av{width:22px;height:22px;border-radius:50%;background:var(--sk2)}
.body{display:flex;flex-direction:column;gap:11px}
.body .ln{width:100%}
.body .ln:nth-child(odd){width:96%}
.quote{border-left:3px solid var(--accent);padding:4px 0 4px 14px;display:flex;flex-direction:column;gap:9px;background:var(--side)}
.code{background:#12161c;border-radius:var(--r);height:104px;display:flex;flex-direction:column;gap:8px;padding:14px}
.code .ln{background:rgba(255,255,255,.14);height:7px}
.pager{display:flex;gap:12px;margin-top:18px}
.pager div{flex:1;border:1px solid var(--sk);border-radius:var(--r);padding:12px;display:flex;flex-direction:column;gap:8px}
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
<div class="body">
<div class="ln"></div><div class="ln"></div><div class="ln"></div><div class="ln" style="width:64%"></div>
</div>
<div class="quote"><div class="ln" style="width:88%"></div><div class="ln" style="width:70%"></div></div>
<div class="body"><div class="ln"></div><div class="ln"></div><div class="ln" style="width:86%"></div></div>
<div class="code"><div class="ln" style="width:56%"></div><div class="ln" style="width:78%"></div><div class="ln" style="width:40%"></div></div>
<div class="pager"><div><div class="ln s"></div><div class="ln" style="width:76%"></div></div><div><div class="ln s"></div><div class="ln" style="width:64%"></div></div></div>
</article>
<aside class="toc"><div class="tt">ON THIS PAGE</div>
<div class="it on"><i></i><div class="ln s" style="width:80%"></div></div>
<div class="it"><i></i><div class="ln s" style="width:66%"></div></div>
<div class="it"><i></i><div class="ln s" style="width:74%"></div></div>
<div class="it"><i></i><div class="ln s" style="width:58%"></div></div>
</aside>
</div>
</body></html>`

// 09 表单转化 —— 注册结算页
const F9 = `<!doctype html><html lang="zh-CN"><head><meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1"><title>框架 09 · 表单转化</title>
<style>
:root{--bg:#f2f4ff;--ink:#1b2140;--muted:#7c84a8;--accent:#4f46e5;--sk:#e6e9f7;--sk2:#d6dbf0;--r:10px;--panel:#ffffff}
${BASE}
.top{display:flex;align-items:center;justify-content:center;height:72px}
.logo{width:66px;height:12px;background:var(--sk2);border-radius:3px}
.stage{display:grid;grid-template-columns:1.05fr .95fr;gap:24px;max-width:940px;margin:10px auto 60px;padding:0 clamp(16px,3vw,24px);align-items:start}
.form{background:var(--panel);border-radius:16px;padding:clamp(20px,3vw,32px);display:flex;flex-direction:column;gap:16px;box-shadow:0 18px 40px rgba(27,33,64,.08)}
.form .hd{display:flex;flex-direction:column;gap:10px;margin-bottom:4px}
.form .hd .h{height:16px;width:52%;background:var(--sk2);border-radius:4px}
.field{display:flex;flex-direction:column;gap:7px}
.field .lb{height:7px;width:96px;background:var(--sk)}
.field .in{height:40px;border-radius:8px;background:#f7f8fd;border:1px solid var(--sk)}
.field.two{display:grid;grid-template-columns:1fr 1fr;gap:12px}
.field.two .col{display:flex;flex-direction:column;gap:7px}
.check{display:flex;gap:9px;align-items:center}
.check i{width:16px;height:16px;border-radius:4px;border:1px solid var(--sk2);flex:0 0 auto}
.submit{height:44px;border-radius:9px;margin-top:6px}
.alt{display:flex;align-items:center;gap:10px}
.alt .line{flex:1;height:1px;background:var(--sk)}
.social{display:grid;grid-template-columns:1fr 1fr;gap:10px}
.social span{height:40px;border-radius:8px;border:1px solid var(--sk)}
.summary{background:#101433;color:#e8eaf6;border-radius:16px;padding:24px;display:flex;flex-direction:column;gap:14px;position:sticky;top:24px}
.summary .row{display:flex;justify-content:space-between;gap:12px;align-items:center}
.summary .ln{background:rgba(255,255,255,.16)}
.summary .thumb{height:74px;border-radius:8px;background:rgba(255,255,255,.1)}
.summary .total{border-top:1px solid rgba(255,255,255,.16);padding-top:14px;margin-top:4px}
.summary .total .ln{height:14px}
@media (max-width:860px){.stage{grid-template-columns:1fr}.summary{position:static;order:-1}}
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
<div class="row"><div class="thumb" style="width:74px"></div><div style="flex:1;display:flex;flex-direction:column;gap:8px"><div class="ln" style="width:80%"></div><div class="ln" style="width:52%"></div></div></div>
<div class="row"><div class="ln s" style="width:56px"></div><div class="ln s" style="width:40px"></div></div>
<div class="row"><div class="ln s" style="width:48px"></div><div class="ln s" style="width:36px"></div></div>
<div class="row total"><div class="ln" style="width:56px"></div><div class="ln" style="width:72px"></div></div>
<div class="acc" style="height:40px;border-radius:8px;opacity:.92;margin-top:2px"></div>
</aside>
</div>
</body></html>`

// 10 数据看板 —— 分析后台
const F10 = `<!doctype html><html lang="zh-CN"><head><meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1"><title>框架 10 · 数据看板</title>
<style>
:root{--bg:#0d1117;--ink:#e6edf3;--muted:#8b949e;--accent:#22d3a6;--sk:#1a2229;--sk2:#243039;--r:10px;--panel:#11181f}
${BASE}
body{background:var(--bg);color:var(--ink)}
.top{display:flex;align-items:center;gap:12px;height:62px;padding:0 clamp(16px,3vw,28px);border-bottom:1px solid var(--sk)}
.logo{width:60px;height:11px;background:var(--sk2);border-radius:3px}
.seg{display:flex;gap:6px;margin-left:auto}
.seg i{width:56px;height:26px;border-radius:6px;background:var(--sk);display:block}
.seg i.on{background:rgba(34,211,166,.22)}
.av{width:28px;height:28px;border-radius:50%;background:var(--sk2)}
.grid{display:grid;grid-template-columns:repeat(4,1fr);gap:14px;padding:20px clamp(16px,3vw,28px)}
.card{background:var(--panel);border:1px solid var(--sk);border-radius:var(--r);padding:16px;display:flex;flex-direction:column;gap:10px}
.card .val{height:20px;width:56%;background:var(--sk2);border-radius:4px}
.card .trend{height:7px;width:38%;background:rgba(34,211,166,.5);border-radius:3px}
.main{display:grid;grid-template-columns:1.55fr 1fr;gap:14px;padding:0 clamp(16px,3vw,28px) 22px}
.chart{background:var(--panel);border:1px solid var(--sk);border-radius:var(--r);padding:16px;display:flex;flex-direction:column;gap:14px;min-height:280px}
.chart .head{display:flex;gap:10px;align-items:center}
.chart .legend{margin-left:auto;display:flex;gap:6px}
.chart .legend i{width:22px;height:6px;border-radius:3px;background:var(--sk2)}
.plot{flex:1;position:relative;border-radius:8px;overflow:hidden;
  background-image:linear-gradient(var(--sk) 1px,transparent 1px),linear-gradient(90deg,var(--sk) 1px,transparent 1px);
  background-size:100% 25%,12.5% 100%}
.plot svg{position:absolute;inset:0;width:100%;height:100%}
.list{background:var(--panel);border:1px solid var(--sk);border-radius:var(--r);padding:16px;display:flex;flex-direction:column;gap:12px}
.list .it{display:flex;align-items:center;gap:10px}
.list .it .dot{width:8px;height:8px;border-radius:2px;background:rgba(34,211,166,.7);flex:0 0 auto}
.list .it .bar{margin-left:auto;height:6px;width:34%;background:var(--sk2);border-radius:3px}
.bottom{margin:0 clamp(16px,3vw,28px) 26px;background:var(--panel);border:1px solid var(--sk);border-radius:var(--r);overflow:hidden}
.brow{display:grid;grid-template-columns:1.4fr 1fr 1fr 1fr;gap:12px;padding:12px 16px;border-bottom:1px solid var(--sk);align-items:center}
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
</body></html>`

const META = [
  { id: 'grid', name: '大卡栅格', use: '消费电子首页', note: '六栏模块拼图，主视觉压两格', colors: ['#ff6a00', '#ffffff', '#e4e4e4'], html: F1 },
  { id: 'band', name: '通栏分段', use: '品牌形象页', note: '整幅色带交替，居中构图', colors: ['#16a34a', '#f4f8f5', '#d3e4da'], html: F2 },
  { id: 'console', name: '左栏后台', use: '管理后台', note: '深色侧栏 + 顶栏 + 表格', colors: ['#2563eb', '#101828', '#e6e9f2'], html: F3 },
  { id: 'editorial', name: '杂志编辑', use: '内容专题', note: '衬线大标题，非对称三栏', colors: ['#b3441e', '#faf8f4', '#d8d1c3'], html: F4 },
  { id: 'masonry', name: '瀑布流', use: '资讯内容站', note: '吸顶筛选，多列不等高卡片', colors: ['#0f766e', '#f7f8f9', '#d7dee3'], html: F5 },
  { id: 'split', name: '分屏图文', use: '产品故事页', note: '左侧固定文案，右侧错位图板', colors: ['#e8b04b', '#0f1113', '#282d31'], html: F6 },
  { id: 'rail', name: '横滑轨道', use: '影音流媒体', note: '大图横幅 + 多行横滑卡片', colors: ['#7c3aed', '#0b0c13', '#262a38'], html: F7 },
  { id: 'doc', name: '窄栏阅读', use: '文档博客', note: '居中文栏 + 侧边目录 + 进度线', colors: ['#0ea5e9', '#ffffff', '#dde3ea'], html: F8 },
  { id: 'form', name: '表单转化', use: '注册结算页', note: '左侧表单，右侧摘要卡', colors: ['#4f46e5', '#f2f4ff', '#d6dbf0'], html: F9 },
  { id: 'dashboard', name: '数据看板', use: '分析后台', note: 'KPI 四格 + 曲线图 + 明细表', colors: ['#22d3a6', '#0d1117', '#243039'], html: F10 }
]

export const frameworks = META
