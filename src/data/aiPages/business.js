// AI 示例 · 商务风：藏青金线大格子骨架（严格栅格，只给框架）
export const business = {
  title: '恒远集团 · 企业官网',
  desc: '藏青主色与金色细线，六栏大格子骨架：主视觉、业务、数据、新闻各占一块。',
  html: `<!doctype html>
<html lang="zh-CN">
<head>
<meta charset="utf-8">
<meta name="viewport" content="width=device-width, initial-scale=1">
<title>恒远集团 · 商务风骨架</title>
<style>
  /* 商务骨架：藏青 + 金色细线，直角与小圆角，密度比科技风更高 */
  :root {
    --bg: #eef2f7; --tile: #ffffff; --tile-2: #f6f8fb;
    --line: #dde5ee; --text: #16304d; --muted: #7a8ba0;
    --navy: #0e2b46; --gold: #b9924a;
    --sk: #e6ecf4; --sk-2: #d6e0eb;
  }
  * { margin: 0; padding: 0; box-sizing: border-box; }
  body {
    font-family: "PingFang SC", "Microsoft YaHei", sans-serif;
    background: var(--bg); color: var(--text); -webkit-font-smoothing: antialiased;
  }
  .wrap { max-width: 1120px; margin: 0 auto; padding: 0 clamp(16px, 3vw, 30px); }

  /* 双层头：上面一条深色信息条，下面白色主导航 */
  .utility { background: var(--navy); }
  .utility .wrap { display: flex; align-items: center; gap: 12px; height: 26px; }
  .utility .ln { height: 6px; border-radius: 1px; background: rgba(185, 146, 74, .5); width: 76px; }
  .utility .ln:last-child { margin-left: auto; width: 108px; background: rgba(255, 255, 255, .22); }
  header { background: #fff; border-bottom: 2px solid var(--gold); }
  .bar { display: flex; align-items: center; gap: 12px; height: 54px; }
  .mark { width: 22px; height: 22px; background: var(--gold); }
  .mark::after { content: ""; display: block; width: 10px; height: 10px; margin: 6px; background: var(--navy); }
  .brand { width: 82px; height: 11px; background: var(--sk-2); }
  .navs { display: flex; gap: 20px; margin-left: auto; }
  .navs i { display: block; width: 44px; height: 8px; background: var(--sk); }
  .cta { width: 76px; height: 26px; background: var(--navy); margin-left: 14px; }

  /* 六栏严格栅格，行高统一，像企业站的模块拼图 */
  .grid {
    display: grid; grid-template-columns: repeat(6, 1fr); grid-auto-rows: minmax(92px, 1fr); min-height: calc(100vh - 150px);
    gap: 1px; background: var(--line);
    border: 1px solid var(--line); margin: clamp(16px, 2.4vw, 24px) 0;
  }
  .tile {
    position: relative; overflow: hidden; background: var(--tile); padding: 14px;
    display: flex; flex-direction: column; gap: 8px; transition: background .25s ease;
  }
  .tile:hover { background: var(--tile-2); }
  .tile .k {
    font-size: 10px; letter-spacing: .16em; color: var(--gold); text-transform: uppercase;
  }
  .ln { height: 7px; background: var(--sk); }
  .ln.t { height: 11px; width: 56%; background: var(--sk-2); }
  .ln.s { width: 36%; }
  .blk { flex: 1; min-height: 22px; background: var(--tile-2); border: 1px solid var(--line); }
  .figures { display: flex; gap: 10px; flex: 1; align-items: flex-end; }
  .figures div { flex: 1; display: flex; flex-direction: column; gap: 4px; }
  .figures b { height: 16px; background: var(--sk-2); }
  .figures i { height: 6px; background: var(--sk); }

  /* 主视觉格：藏青底 + 天际线剪影，金色地平线 */
  .hero-tile {
    grid-column: span 3; grid-row: span 2; background: var(--navy);
    border-right: 2px solid var(--gold);
  }
  .hero-tile .k { color: var(--gold); }
  .hero-tile .ln { background: rgba(255, 255, 255, .18); }
  .hero-tile .ln.t { background: rgba(255, 255, 255, .3); }
  .hero-tile .sky {
    position: absolute; left: 0; right: 0; bottom: 0; height: 46%; display: flex; align-items: flex-end; gap: 6px; padding: 0 12px;
  }
  .hero-tile .sky i {
    flex: 1; background: linear-gradient(180deg, rgba(185, 146, 74, .34), rgba(185, 146, 74, .08));
    border-top: 1px solid rgba(185, 146, 74, .55);
  }
  .span2 { grid-column: span 2; }
  .span3 { grid-column: span 3; }
  .tall { grid-row: span 2; }

  footer { background: var(--navy); }
  .foot { display: flex; align-items: center; gap: 12px; height: 46px; }
  .foot .ln { height: 7px; width: 96px; background: rgba(255, 255, 255, .16); }
  .foot .ln:last-child { margin-left: auto; width: 62px; }

  @media (max-width: 860px) {
    .grid { grid-template-columns: repeat(2, 1fr); grid-auto-rows: minmax(84px, 1fr); min-height: calc(100vh - 150px); }
    .hero-tile, .span2, .span3 { grid-column: span 2; }
    .tall { grid-row: auto; }
    .navs i:nth-child(n+3) { display: none; }
  }
</style>
</head>
<body>
<div class="utility"><div class="wrap"><span class="ln"></span><span class="ln"></span></div></div>
<header>
  <div class="wrap bar">
    <span class="mark"></span><span class="brand"></span>
    <span class="navs"><i></i><i></i><i></i><i></i></span>
    <span class="cta"></span>
  </div>
</header>

<main class="wrap">
  <div class="grid">
    <div class="tile hero-tile">
      <span class="k">主视觉 / Hero</span>
      <div class="ln t"></div><div class="ln s"></div><div class="ln s" style="width:24%"></div>
      <div class="sky"><i style="height:52%"></i><i style="height:78%"></i><i style="height:40%"></i><i style="height:92%"></i><i style="height:62%"></i><i style="height:34%"></i></div>
    </div>

    <div class="tile span3"><span class="k">业务板块 / Segment</span><div class="ln t" style="width:48%"></div><div class="ln"></div><div class="ln s"></div></div>
    <div class="tile span3"><span class="k">数据 / Figures</span><div class="figures"><div><b></b><i></i></div><div><b></b><i></i></div><div><b></b><i></i></div></div></div>
    <div class="tile span2"><span class="k">新闻 / News</span><div class="ln"></div><div class="ln s"></div><div class="ln" style="width:72%"></div></div>
    <div class="tile span2"><span class="k">图文 / Content</span><div class="blk"></div><div class="ln s"></div></div>
    <div class="tile span2"><span class="k">列表 / List</span><div class="ln"></div><div class="ln s"></div><div class="ln" style="width:64%"></div></div>

    <div class="tile span3"><span class="k">项目 / Projects</span><div class="blk" style="min-height:52px"></div><div class="ln s"></div></div>
    <div class="tile span3"><span class="k">表单 / Form</span><div class="ln" style="height:22px"></div><div class="ln" style="height:22px"></div><div class="ln" style="width:40%;height:22px;background:var(--gold);opacity:.7"></div></div>
  </div>
</main>

<footer><div class="wrap foot"><span class="ln"></span><span class="ln"></span><span class="ln"></span></div></footer>
</body>
</html>`
}
