// AI 示例 · 简约风：纸白大格子骨架（细线分区，只给框架）
export const minimal = {
  title: '留白 · 极简个人主页',
  desc: '纸白底、发丝线、衬线小标签。四栏大格子骨架，留白与秩序本身就是内容。',
  html: `<!doctype html>
<html lang="zh-CN">
<head>
<meta charset="utf-8">
<meta name="viewport" content="width=device-width, initial-scale=1">
<title>LIN YE · 简约风骨架</title>
<style>
  /* 极简骨架：只有黑白灰三阶、发丝线与大留白，标签用衬线小字 */
  :root {
    --paper: #fbfaf8; --tile: #ffffff;
    --line: #e3e1da; --line-2: #cfccc4;
    --ink: #1b1b18; --muted: #9a988f;
    --sk: #eceae3; --sk-2: #dedbd2;
    --serif: Georgia, "Songti SC", "SimSun", serif;
  }
  * { margin: 0; padding: 0; box-sizing: border-box; }
  body {
    font-family: "PingFang SC", "Microsoft YaHei", sans-serif;
    background: var(--paper); color: var(--ink); -webkit-font-smoothing: antialiased;
  }
  .wrap { max-width: 1000px; margin: 0 auto; padding: 0 clamp(18px, 4vw, 34px); }

  header { border-bottom: 1px solid var(--line); }
  .bar { display: flex; align-items: center; gap: 12px; height: 62px; }
  .mark { width: 8px; height: 8px; border-radius: 50%; background: var(--ink); }
  .brand { width: 66px; height: 8px; background: var(--sk-2); }
  .navs { display: flex; gap: 22px; margin-left: auto; }
  .navs i { display: block; width: 34px; height: 6px; background: var(--sk); }

  /* 四栏栅格，格子之间靠 1px 发丝线分隔，卡片不做圆角 */
  .grid {
    display: grid; grid-template-columns: repeat(4, 1fr); grid-auto-rows: minmax(108px, 1fr); min-height: calc(100vh - 150px);
    gap: 1px; background: var(--line); border: 1px solid var(--line);
    margin: clamp(18px, 3vw, 30px) 0;
  }
  .tile {
    position: relative; overflow: hidden; background: var(--tile); padding: 16px;
    display: flex; flex-direction: column; gap: 9px; transition: background .25s ease;
  }
  .tile:hover { background: #f6f4ef; }
  .tile .k {
    font-family: var(--serif); font-size: 10.5px; letter-spacing: .2em;
    color: var(--muted); text-transform: uppercase;
  }
  .ln { height: 6px; background: var(--sk); }
  .ln.t { height: 10px; width: 54%; background: var(--sk-2); }
  .ln.s { width: 34%; }
  .blk { flex: 1; min-height: 22px; background: #f4f2ec; }
  .cols { display: flex; gap: 8px; flex: 1; }
  .cols i { flex: 1; background: #f4f2ec; border: 1px solid #efede7; }

  /* 主视觉格：占 2×2，只有一条刻度线与一条大标题条，靠留白说话 */
  .hero-tile { grid-column: span 2; grid-row: span 2; }
  .hero-tile .rule {
    position: absolute; left: 16px; right: 16px; top: 50%; height: 1px; background: var(--line-2);
  }
  .hero-tile .rule::before, .hero-tile .rule::after {
    content: ""; position: absolute; top: -3px; width: 1px; height: 7px; background: var(--line-2);
  }
  .hero-tile .rule::before { left: 0; }
  .hero-tile .rule::after { right: 0; }
  .hero-tile .big { height: 16px; width: 64%; background: var(--sk-2); margin-top: auto; }
  .span2 { grid-column: span 2; }
  .span4 { grid-column: span 4; }

  footer { border-top: 1px solid var(--line); }
  .foot { display: flex; align-items: center; gap: 12px; height: 54px; }
  .foot .ln { height: 6px; width: 84px; }
  .foot .ln:last-child { margin-left: auto; width: 52px; }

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
      <span class="k">Hero / 主视觉</span>
      <div class="rule"></div>
      <div class="ln s"></div>
      <div class="big"></div>
    </div>

    <div class="tile span2"><span class="k">Works / 作品</span><div class="ln t" style="width:46%"></div><div class="ln"></div><div class="ln s"></div></div>
    <div class="tile"><span class="k">Index / 目录</span><div class="ln t" style="width:40%"></div><div class="ln s"></div></div>
    <div class="tile"><span class="k">About / 关于</span><div class="ln"></div><div class="ln s"></div></div>

    <div class="tile span2"><span class="k">Gallery / 图集</span><div class="cols"><i></i><i></i><i></i></div></div>
    <div class="tile span2"><span class="k">Text / 文本</span><div class="ln" style="width:100%"></div><div class="ln" style="width:88%"></div><div class="ln" style="width:62%"></div></div>

    <div class="tile span4"><span class="k">Contact / 联系</span><div style="display:flex;gap:10px;align-items:center"><div class="ln" style="flex:1;height:24px"></div><div class="ln" style="width:70px;height:24px;background:var(--sk-2)"></div></div></div>
  </div>
</main>

<footer><div class="wrap foot"><span class="ln"></span><span class="ln"></span><span class="ln"></span></div></footer>
</body>
</html>`
}
