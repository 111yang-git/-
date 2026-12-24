// AI 示例 · 插画风：奶油纸大格子骨架（虚线段落、圆角块，只给框架）
export const illustration = {
  title: '奇遇绘本 · 插画风格站',
  desc: '奶油纸底 + 蜂蜜橙虚线，四栏圆角格子骨架，像一本手绘本的版面草图。',
  html: `<!doctype html>
<html lang="zh-CN">
<head>
<meta charset="utf-8">
<meta name="viewport" content="width=device-width, initial-scale=1">
<title>奇遇绘本 · 插画风骨架</title>
<style>
  :root {
    --paper: #fff8ea; --tile: #fffdf5;
    --ink: #4a3413; --muted: #a3772c;
    --honey: #e8a33d; --moss: #7fa863;
    --line: #e8d7b4; --dash: 2px dashed #d8b978;
    --sk: #f1e3c6; --sk-2: #e8d5b2;
    --serif: "Songti SC", "SimSun", Georgia, serif;
  }
  * { margin: 0; padding: 0; box-sizing: border-box; }
  body {
    font-family: "PingFang SC", "Microsoft YaHei", sans-serif; color: var(--ink);
    -webkit-font-smoothing: antialiased;
    background:
      radial-gradient(rgba(214, 158, 46, .16) 1.1px, transparent 1.7px) 0 0 / 20px 20px,
      var(--paper);
  }
  .wrap { max-width: 1000px; margin: 0 auto; padding: 0 clamp(16px, 3.4vw, 28px); }

  header { border-bottom: var(--dash); }
  .bar { display: flex; align-items: center; gap: 12px; height: 58px; }
  .mark { width: 20px; height: 20px; background: var(--honey); border-radius: 50% 50% 50% 2px; transform: rotate(-8deg); }
  .brand { width: 82px; height: 9px; background: var(--sk-2); }
  .navs { display: flex; gap: 18px; margin-left: auto; }
  .navs i { display: block; width: 36px; height: 7px; background: var(--sk); border-radius: 4px; }

  /* 四栏圆角格子：虚线描边，格子内部再分层，像绘本分镜 */
  .grid {
    display: grid; grid-template-columns: repeat(4, 1fr); grid-auto-rows: minmax(104px, 1fr); min-height: calc(100vh - 150px);
    gap: 12px; padding: clamp(18px, 3vw, 26px) 0;
  }
  .tile {
    position: relative; overflow: hidden; background: var(--tile); border: var(--dash);
    border-radius: 16px; padding: 14px; display: flex; flex-direction: column; gap: 9px;
    transition: transform .3s ease, box-shadow .3s ease;
  }
  .tile:hover { transform: translateY(-3px) rotate(.3deg); box-shadow: 5px 6px 0 rgba(201, 138, 36, .18); }
  .tile .k { font-family: var(--serif); font-size: 10.5px; letter-spacing: .16em; color: var(--muted); }
  .ln { height: 6px; border-radius: 4px; background: var(--sk); }
  .ln.t { height: 9px; width: 54%; background: var(--sk-2); }
  .ln.s { width: 34%; }
  .ph { flex: 1; min-height: 24px; border-radius: 10px; background: linear-gradient(180deg, #fdf1d6, #f6e2ba); }

  /* 主视觉：两栏两行，带太阳与山丘的手绘场景雏形 */
  .hero-tile { grid-column: span 2; grid-row: span 2; background: #fffdf5; }
  .hero-tile .sun {
    position: absolute; right: 18px; top: 16px; width: 30px; height: 30px; border-radius: 50%;
    background: var(--honey); box-shadow: 0 0 0 7px rgba(232, 163, 61, .18);
  }
  .hero-tile .hill {
    position: absolute; left: 14px; right: 14px; bottom: 0; height: 42%;
    border-radius: 50% 50% 0 0; background: #cfe3ba;
  }
  .hero-tile .hill::after {
    content: ""; position: absolute; left: 26%; right: 20%; bottom: 0; height: 66%;
    border-radius: 50% 50% 0 0; background: var(--moss); opacity: .55;
  }
  .span2 { grid-column: span 2; }
  .span4 { grid-column: span 4; }

  footer { border-top: var(--dash); }
  .foot { display: flex; align-items: center; gap: 12px; height: 48px; }
  .foot .ln { height: 6px; width: 82px; }
  .foot .ln:last-child { margin-left: auto; width: 50px; }

  @media (max-width: 720px) {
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
  </div>
</header>

<main class="wrap">
  <div class="grid">
    <div class="tile hero-tile">
      <span class="k">封面 / Cover</span>
      <div class="sun"></div>
      <div class="hill"></div>
      <div class="ln t" style="margin-top:auto;position:relative"></div>
      <div class="ln s" style="position:relative"></div>
    </div>

    <div class="tile span2"><span class="k">书目 / Books</span><div class="ln t" style="width:44%"></div><div class="ph"></div></div>
    <div class="tile"><span class="k">分镜 / Spread</span><div class="ph"></div></div>
    <div class="tile"><span class="k">作者 / Author</span><div class="ln t" style="width:40%"></div><div class="ln s"></div></div>

    <div class="tile span2"><span class="k">图集 / Gallery</span><div style="display:flex;gap:8px;flex:1"><div class="ph"></div><div class="ph" style="background:linear-gradient(180deg,#e7f1dc,#cfe3ba)"></div></div></div>
    <div class="tile span2"><span class="k">说明 / Text</span><div class="ln"></div><div class="ln" style="width:84%"></div><div class="ln s"></div></div>

    <div class="tile span4"><span class="k">订阅 / Subscribe</span><div style="display:flex;gap:10px;align-items:center"><div class="ln" style="flex:1;height:24px;border-radius:8px"></div><div class="ln" style="width:84px;height:24px;border-radius:999px;background:var(--honey);opacity:.8"></div></div></div>
  </div>
</main>

<footer><div class="wrap foot"><span class="ln"></span><span class="ln"></span><span class="ln"></span></div></footer>
</body>
</html>`
}
