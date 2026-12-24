// AI 示例 · 可爱风：奶油底大格子骨架（圆角块 + 粉彩填充，只给框架）
export const cute = {
  title: '糖豆猫咖 · 可爱落地页',
  desc: '奶油底 + 单支玫瑰粉，大圆角格子骨架：主视觉、菜单、成员、预约各占一块。',
  html: `<!doctype html>
<html lang="zh-CN">
<head>
<meta charset="utf-8">
<meta name="viewport" content="width=device-width, initial-scale=1">
<title>糖豆猫咖 · 可爱风骨架</title>
<style>
  /* 可爱但克制：奶油底 + 一支玫瑰粉，圆角与大色块取代渐变糊 */
  :root {
    --cream: #fffaf3; --tile: #ffffff; --tile-2: #fff4f6;
    --line: #f3e3d8; --text: #3d2b28; --muted: #b39189;
    --rose: #e8657f; --butter: #f9dfae; --mint: #dcefe2;
    --sk: #f4e6de; --sk-2: #eed9cf;
  }
  * { margin: 0; padding: 0; box-sizing: border-box; }
  body {
    font-family: "PingFang SC", "Microsoft YaHei", sans-serif;
    background: var(--cream); color: var(--text); -webkit-font-smoothing: antialiased;
  }
  .wrap { max-width: 1040px; margin: 0 auto; padding: 0 clamp(16px, 3vw, 28px); }

  header { border-bottom: 1px solid var(--line); background: rgba(255, 250, 243, .9); }
  .bar { display: flex; align-items: center; gap: 12px; height: 56px; }
  .mark { width: 22px; height: 20px; border-radius: 50% 50% 44% 44%; background: var(--rose); position: relative; }
  .mark::before, .mark::after {
    content: ""; position: absolute; top: -5px; width: 9px; height: 9px; background: var(--rose);
    clip-path: polygon(50% 0%, 100% 100%, 0% 100%);
  }
  .mark::before { left: -1px; }
  .mark::after { right: -1px; }
  .brand { width: 74px; height: 10px; border-radius: 5px; background: var(--sk-2); }
  .navs { display: flex; gap: 16px; margin-left: auto; }
  .navs i { display: block; width: 38px; height: 8px; border-radius: 4px; background: var(--sk); }
  .cta { width: 72px; height: 28px; border-radius: 999px; background: var(--rose); margin-left: 14px; }

  /* 四栏大格子：每格一个模块，圆角 + 柔和描边 */
  .grid {
    display: grid; grid-template-columns: repeat(4, 1fr); grid-auto-rows: minmax(104px, 1fr); min-height: calc(100vh - 150px);
    gap: 12px; padding: clamp(16px, 2.6vw, 26px) 0;
  }
  .tile {
    position: relative; overflow: hidden; display: flex; flex-direction: column; gap: 9px;
    background: var(--tile); border: 1px solid var(--line); border-radius: 18px; padding: 15px;
    transition: transform .3s ease, border-color .3s ease, box-shadow .3s ease;
  }
  .tile:hover { transform: translateY(-3px); border-color: #f0cfc4; box-shadow: 0 10px 22px rgba(232, 101, 127, .12); }
  .tile .k { font-size: 10px; letter-spacing: .16em; color: var(--muted); }
  .ln { height: 7px; border-radius: 4px; background: var(--sk); }
  .ln.t { height: 11px; width: 58%; background: var(--sk-2); }
  .ln.s { width: 38%; }
  .blk { flex: 1; min-height: 24px; border-radius: 12px; background: var(--tile-2); }
  .dot-rows { display: flex; gap: 10px; flex: 1; align-items: center; }
  .dot-rows i { width: 44px; height: 44px; border-radius: 50%; background: var(--tile-2); }

  /* 主视觉格：占 2×2，用大圆与圆点做图形，不放文案 */
  .hero-tile { grid-column: span 2; grid-row: span 2; background: linear-gradient(180deg, #fff6f7, #fffaf3); }
  .hero-tile .blob {
    position: absolute; right: -50px; bottom: -60px; width: 190px; height: 190px; border-radius: 50%;
    background: radial-gradient(circle at 34% 30%, #ffd9e2, #ffc0cf);
  }
  .hero-tile .blob::after {
    content: ""; position: absolute; inset: 34px; border-radius: 50%; background: #fffaf3; opacity: .5;
  }
  .hero-tile .dots {
    position: absolute; inset: 0;
    background-image: radial-gradient(rgba(232, 101, 127, .18) 1.6px, transparent 2px);
    background-size: 18px 18px;
  }
  .pill { width: 92px; height: 26px; border-radius: 999px; background: var(--butter); }
  .span2 { grid-column: span 2; }
  .span4 { grid-column: span 4; }

  footer { border-top: 1px solid var(--line); padding: 16px 0 22px; display: flex; gap: 12px; align-items: center; }
  footer .ln { width: 88px; }
  footer .ln:last-child { margin-left: auto; width: 58px; }

  @media (max-width: 760px) {
    .grid { grid-template-columns: repeat(2, 1fr); grid-auto-rows: minmax(96px, 1fr); min-height: calc(100vh - 150px); }
    .hero-tile, .span2, .span4 { grid-column: span 2; }
    .navs i:nth-child(n+3) { display: none; }
  }
</style>
</head>
<body>
<header>
  <div class="wrap bar">
    <span class="mark"></span><span class="brand"></span>
    <span class="navs"><i></i><i></i><i></i></span>
    <span class="cta"></span>
  </div>
</header>

<main class="wrap">
  <div class="grid">
    <div class="tile hero-tile">
      <div class="dots"></div><div class="blob"></div>
      <span class="k">主视觉 / Hero</span>
      <div class="ln t"></div><div class="ln s"></div>
      <div class="pill" style="margin-top:auto"></div>
    </div>

    <div class="tile span2"><span class="k">菜单 / Menu</span><div class="ln t" style="width:44%"></div><div class="ln"></div><div class="ln s"></div></div>
    <div class="tile"><span class="k">分类 / Category</span><div class="ln t" style="width:50%"></div><div class="ln s"></div></div>
    <div class="tile"><span class="k">数据 / Stats</span><div class="ln t" style="width:40%"></div><div class="ln s"></div></div>

    <div class="tile span2"><span class="k">成员 / Members</span><div class="dot-rows"><i></i><i></i><i></i><i></i></div></div>
    <div class="tile span2"><span class="k">门店 / Store</span><div class="blk" style="background:var(--mint)"></div></div>

    <div class="tile span4"><span class="k">预约 / Form</span><div style="display:flex;gap:8px"><div class="ln" style="flex:1;height:24px;border-radius:8px"></div><div class="ln" style="flex:1;height:24px;border-radius:8px"></div><div class="ln" style="width:88px;height:24px;border-radius:999px;background:var(--rose);opacity:.75"></div></div></div>
  </div>
</main>

<footer class="wrap"><div class="ln"></div><div class="ln"></div><div class="ln"></div></footer>
</body>
</html>`
}
