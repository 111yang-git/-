// AI 示例 · 科技风：深色大格子骨架（只给版式与组件框架，不放营销文案）
export const tech = {
  title: 'NOVA · 数据智能平台',
  desc: '深色底 + 单一电光蓝，六栏大格子骨架：主视觉、分类、数据、列表各占一块。',
  html: `<!doctype html>
<html lang="zh-CN">
<head>
<meta charset="utf-8">
<meta name="viewport" content="width=device-width, initial-scale=1">
<title>NOVA · 科技风骨架</title>
<style>
  /* 骨架屏语言：深色 + 单支电光蓝，方块靠描边与层级区分，不放任何文案 */
  :root {
    --bg: #0b0e13; --tile: #11151c; --tile-2: #151a23;
    --line: #1e2634; --line-2: #2a3446;
    --text: #dfe6f2; --muted: #7d8a9f;
    --accent: #4f8cff; --sk: #1d2634; --sk-2: #263242;
  }
  * { margin: 0; padding: 0; box-sizing: border-box; }
  body {
    font-family: "PingFang SC", "Microsoft YaHei", sans-serif;
    background: var(--bg); color: var(--text); -webkit-font-smoothing: antialiased;
  }
  .wrap { max-width: 1100px; margin: 0 auto; padding: 0 clamp(16px, 3vw, 28px); }

  /* 顶栏骨架：品牌块 + 导航条 + 按钮块 */
  header { border-bottom: 1px solid var(--line); }
  .bar { display: flex; align-items: center; gap: 14px; height: 56px; }
  .mark { width: 22px; height: 22px; border-radius: 5px; background: var(--accent); }
  .brand { width: 68px; height: 10px; border-radius: 2px; background: var(--sk-2); }
  .navs { display: flex; gap: 18px; margin-left: auto; }
  .navs i { display: block; width: 40px; height: 8px; border-radius: 2px; background: var(--sk); }
  .navs i:nth-child(2) { width: 52px; }
  .cta { width: 74px; height: 26px; border-radius: 5px; background: var(--accent); margin-left: 16px; }

  /* 大格子：六栏栅格，每格一个模块，靠 span 排布 */
  .grid {
    display: grid; grid-template-columns: repeat(6, 1fr); grid-auto-rows: minmax(96px, 1fr); min-height: calc(100vh - 150px);
    gap: 10px; padding: clamp(16px, 2.6vw, 24px) 0;
  }
  .tile {
    position: relative; display: flex; flex-direction: column; gap: 9px;
    background: var(--tile); border: 1px solid var(--line); border-radius: 4px; padding: 14px;
    overflow: hidden; transition: border-color .28s ease, background .28s ease;
  }
  .tile:hover { border-color: var(--line-2); background: var(--tile-2); }
  .tile .k {
    font-size: 10px; letter-spacing: .18em; color: var(--accent); text-transform: uppercase;
  }
  /* 骨架组件：标题条 / 正文条 / 图片块 / 数据条 */
  .ln { height: 7px; border-radius: 2px; background: var(--sk); }
  .ln.t { height: 11px; background: var(--sk-2); width: 62%; }
  .ln.s { width: 40%; }
  .blk { flex: 1; min-height: 26px; border-radius: 3px; background: var(--tile-2); border: 1px solid var(--line); }
  .bars { display: flex; align-items: flex-end; gap: 5px; flex: 1; }
  .bars i { flex: 1; background: linear-gradient(180deg, rgba(79, 140, 255, .75), rgba(79, 140, 255, .18)); border-radius: 2px 2px 0 0; }
  .rows { display: flex; flex-direction: column; gap: 6px; flex: 1; justify-content: center; }
  .rows i { height: 6px; border-radius: 2px; background: var(--sk); }
  .rows i:nth-child(2) { width: 78%; }

  /* 主视觉格：占 3×2，用同心圆与网格线做科技感图形 */
  .hero-tile { grid-column: span 3; grid-row: span 2; background: radial-gradient(120% 100% at 78% 0%, rgba(79, 140, 255, .16), transparent 62%), var(--tile); }
  .hero-tile .rings { position: absolute; right: -40px; bottom: -50px; width: 220px; height: 220px; border-radius: 50%; border: 1px solid rgba(79, 140, 255, .3); }
  .hero-tile .rings::before, .hero-tile .rings::after {
    content: ""; position: absolute; border-radius: 50%; border: 1px solid rgba(79, 140, 255, .22);
  }
  .hero-tile .rings::before { inset: 26px; }
  .hero-tile .rings::after { inset: 56px; border-color: rgba(79, 140, 255, .16); }
  .hero-tile .grid-lines {
    position: absolute; inset: 0;
    background-image: linear-gradient(rgba(79, 140, 255, .07) 1px, transparent 1px), linear-gradient(90deg, rgba(79, 140, 255, .07) 1px, transparent 1px);
    background-size: 34px 34px;
  }
  .span2 { grid-column: span 2; }
  .span3 { grid-column: span 3; }
  .span4 { grid-column: span 4; }
  .tall { grid-row: span 2; }

  /* 页脚骨架 */
  footer { border-top: 1px solid var(--line); padding: 16px 0 22px; display: flex; align-items: center; gap: 12px; }
  footer .ln { width: 90px; }
  footer .ln:last-child { margin-left: auto; width: 60px; }

  @media (max-width: 820px) {
    .grid { grid-template-columns: repeat(2, 1fr); grid-auto-rows: minmax(88px, 1fr); min-height: calc(100vh - 150px); }
    .hero-tile, .span2, .span3, .span4 { grid-column: span 2; }
    .tall { grid-row: auto; }
    .navs i:nth-child(n+3) { display: none; }
  }
</style>
</head>
<body>
<header>
  <div class="wrap bar">
    <span class="mark"></span>
    <span class="brand"></span>
    <span class="navs"><i></i><i></i><i></i><i></i></span>
    <span class="cta"></span>
  </div>
</header>

<main class="wrap">
  <div class="grid">
    <div class="tile hero-tile">
      <div class="grid-lines"></div>
      <div class="rings"></div>
      <span class="k">主视觉 / Hero</span>
      <div class="ln t"></div>
      <div class="ln s"></div>
      <div class="ln s" style="width:26%"></div>
      <div class="blk" style="margin-top:auto;max-width:120px;height:26px;flex:none;border-radius:3px;background:rgba(79,140,255,.18);border-color:rgba(79,140,255,.4)"></div>
    </div>

    <div class="tile span3"><span class="k">分类 / Category</span><div class="ln t" style="width:46%"></div><div class="ln s"></div><div class="ln" style="width:66%"></div></div>
    <div class="tile span3"><span class="k">数据 / Metrics</span><div class="bars"><i style="height:38%"></i><i style="height:62%"></i><i style="height:48%"></i><i style="height:78%"></i><i style="height:58%"></i><i style="height:70%"></i></div></div>

    <div class="tile span2"><span class="k">列表 / List</span><div class="rows"><i></i><i></i><i></i></div></div>
    <div class="tile span4"><span class="k">图文 / Content</span><div class="blk"></div><div class="ln s"></div></div>

    <div class="tile span3"><span class="k">表单 / Form</span><div class="ln" style="width:100%;height:22px;border-radius:3px"></div><div class="ln" style="width:100%;height:22px;border-radius:3px"></div><div class="ln" style="width:34%;height:22px;border-radius:3px;background:rgba(79,140,255,.28)"></div></div>
    <div class="tile span3"><span class="k">数据看板 / Dashboard</span><div class="bars"><i style="height:30%"></i><i style="height:52%"></i><i style="height:44%"></i><i style="height:70%"></i><i style="height:56%"></i><i style="height:86%"></i><i style="height:64%"></i></div><div class="ln s"></div></div>
  </div>
</main>

<footer class="wrap">
  <div class="ln"></div><div class="ln"></div><div class="ln"></div>
</footer>
</body>
</html>`
}
