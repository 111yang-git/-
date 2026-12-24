// AI 示例 · 时尚风：墨黑编辑式大格子骨架（细线、衬线标签、竖向格）
export const fashion = {
  title: 'NOIR · 时装系列落地页',
  desc: '墨黑底 + 米白细线，三栏竖向大格子骨架，靠字距与格律撑出杂志感。',
  html: `<!doctype html>
<html lang="zh-CN">
<head>
<meta charset="utf-8">
<meta name="viewport" content="width=device-width, initial-scale=1">
<title>MAISON NOIR · 时尚风骨架</title>
<style>
  :root {
    --ink: #0e0d0b; --tile: #131110;
    --line: rgba(244, 239, 230, .16); --line-2: rgba(244, 239, 230, .3);
    --cream: #f4efe6; --muted: #8f8578; --gold: #c8ab7f;
    --sk: #211d19; --sk-2: #2c2721;
  }
  * { margin: 0; padding: 0; box-sizing: border-box; }
  body {
    font-family: "PingFang SC", "Microsoft YaHei", sans-serif;
    background: var(--ink); color: var(--cream); -webkit-font-smoothing: antialiased;
  }
  .wrap { max-width: 1080px; margin: 0 auto; padding: 0 clamp(16px, 3.4vw, 30px); }

  header { border-bottom: 1px solid var(--line); }
  .bar { display: flex; align-items: center; gap: 12px; height: 58px; }
  .brand { width: 96px; height: 8px; background: var(--sk-2); }
  .navs { display: flex; gap: 20px; margin-left: auto; }
  .navs i { display: block; width: 36px; height: 6px; background: var(--sk); }
  .lang { width: 42px; height: 7px; background: var(--gold); opacity: .55; margin-left: 14px; }

  /* 三栏竖格：行高更大，格子之间只有细线，不用底色区分 */
  .grid {
    display: grid; grid-template-columns: repeat(3, 1fr); grid-auto-rows: minmax(118px, 1fr); min-height: calc(100vh - 150px);
    gap: 1px; background: var(--line);
    margin: clamp(18px, 3vw, 28px) 0;
  }
  .tile {
    position: relative; overflow: hidden; background: var(--ink); padding: 16px;
    display: flex; flex-direction: column; gap: 9px; transition: background .3s ease;
  }
  .tile:hover { background: var(--tile); }
  .tile .k {
    font-size: 10px; letter-spacing: .26em; color: var(--muted); text-transform: uppercase;
  }
  .ln { height: 6px; background: var(--sk); }
  .ln.t { height: 9px; width: 52%; background: var(--sk-2); }
  .ln.s { width: 32%; }
  .blk { flex: 1; min-height: 24px; background: linear-gradient(160deg, #241f1b, #3a322a); }

  /* 主视觉：占两栏两行，中央留一条金色细线做“刊线” */
  .hero-tile { grid-column: span 2; grid-row: span 2; padding: 20px; }
  .hero-tile::after {
    content: ""; position: absolute; left: 20px; right: 20px; top: 52%; height: 1px; background: var(--line-2);
  }
  .hero-tile .k { color: var(--gold); }
  .hero-tile .big { height: 22px; width: 58%; background: var(--sk-2); margin-top: auto; }
  .hero-tile .thin { height: 1px; width: 34%; background: var(--line-2); }

  /* 造型格：竖向图块 + 底部小标签 */
  .look { padding: 0; }
  .look .ph { flex: 1; background: linear-gradient(165deg, #221d19, #4b3d32 70%, #6d5947); }
  .look:nth-child(3) .ph { background: linear-gradient(165deg, #1d1a1f, #413644 70%, #5c4c58); }
  .look:nth-child(4) .ph { background: linear-gradient(165deg, #191d1c, #303e39 70%, #475349); }
  .look .cap { display: flex; justify-content: space-between; padding: 10px 12px; border-top: 1px solid var(--line); }
  .look .cap i { height: 6px; width: 46px; background: var(--sk-2); }
  .look .cap i:last-child { width: 28px; background: var(--sk); }
  .span2 { grid-column: span 2; }
  .tall { grid-row: span 2; }

  footer { border-top: 1px solid var(--line); }
  .foot { display: flex; align-items: center; gap: 12px; height: 50px; }
  .foot .ln { height: 6px; width: 88px; }
  .foot .ln:last-child { margin-left: auto; width: 48px; }

  /* 宽屏用固定格位，保证三栏严丝合缝、不留空洞 */
  @media (min-width: 801px) {
    .grid > .tile:nth-child(1) { grid-column: 1 / span 2; grid-row: 1 / span 2; }
    .grid > .tile:nth-child(2) { grid-column: 3; grid-row: 1 / span 2; }
    .grid > .tile:nth-child(3) { grid-column: 1; grid-row: 3 / span 2; }
    .grid > .tile:nth-child(4) { grid-column: 2; grid-row: 3; }
    .grid > .tile:nth-child(5) { grid-column: 2; grid-row: 4; }
    .grid > .tile:nth-child(6) { grid-column: 3; grid-row: 3 / span 2; }
    .grid > .tile:nth-child(7) { grid-column: 1; grid-row: 5; }
    .grid > .tile:nth-child(8) { grid-column: 2; grid-row: 5; }
    .grid > .tile:nth-child(9) { grid-column: 3; grid-row: 5; }
  }

  @media (max-width: 800px) {
    .grid { grid-template-columns: repeat(2, 1fr); grid-auto-rows: minmax(100px, 1fr); min-height: calc(100vh - 150px); }
    .hero-tile, .span2 { grid-column: span 2; }
    .tall { grid-row: auto; }
    .navs i:nth-child(n+3) { display: none; }
  }
</style>
</head>
<body>
<header>
  <div class="wrap bar">
    <span class="brand"></span>
    <span class="navs"><i></i><i></i><i></i></span>
    <span class="lang"></span>
  </div>
</header>

<main class="wrap">
  <div class="grid">
    <div class="tile hero-tile">
      <span class="k">Campaign / 主视觉</span>
      <div class="ln t"></div>
      <div class="thin"></div>
      <div class="big"></div>
    </div>

    <div class="tile tall look"><div class="ph"></div><div class="cap"><i></i><i></i></div></div>
    <div class="tile tall look"><div class="ph"></div><div class="cap"><i></i><i></i></div></div>
    <div class="tile"><span class="k">Editorial / 编辑</span><div class="ln t" style="width:44%"></div><div class="ln s"></div></div>
    <div class="tile"><span class="k">Index / 目录</span><div class="ln"></div><div class="ln s"></div></div>

    <div class="tile tall look"><div class="ph"></div><div class="cap"><i></i><i></i></div></div>
    <div class="tile"><span class="k">Store / 门店</span><div class="ln"></div><div class="ln s"></div></div>
    <div class="tile"><span class="k">About / 关于</span><div class="ln"></div><div class="ln s"></div></div>

    <div class="tile span3"><span class="k">Newsletter / 订阅</span><div style="display:flex;gap:10px;align-items:center"><div class="ln" style="flex:1;height:22px"></div><div class="ln" style="width:64px;height:22px;background:var(--gold);opacity:.6"></div></div></div>
  </div>
</main>

<footer><div class="wrap foot"><span class="ln"></span><span class="ln"></span><span class="ln"></span></div></footer>
</body>
</html>`
}
