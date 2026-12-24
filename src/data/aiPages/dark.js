// AI 示例 · 暗黑风：近黑大格子骨架（淡紫强调，只给框架）
export const dark = {
  title: '夜航 · 创意工作室',
  desc: '近黑底 + 一支淡紫，六栏非对称大格子骨架：宣言、作品、服务各占一块。',
  html: `<!doctype html>
<html lang="zh-CN">
<head>
<meta charset="utf-8">
<meta name="viewport" content="width=device-width, initial-scale=1">
<title>NIGHTFLIGHT · 暗黑风骨架</title>
<style>
  :root {
    --bg: #0a090e; --tile: #101018; --tile-2: #16141f;
    --line: #232030; --line-2: #322d44;
    --text: #eae6f4; --muted: #7f778f; --violet: #a78bfa;
    --sk: #1e1c28; --sk-2: #2a2538;
  }
  * { margin: 0; padding: 0; box-sizing: border-box; }
  body {
    font-family: "PingFang SC", "Microsoft YaHei", sans-serif;
    background: var(--bg); color: var(--text); -webkit-font-smoothing: antialiased;
  }
  .wrap { max-width: 1080px; margin: 0 auto; padding: 0 clamp(16px, 3.4vw, 30px); }

  header { border-bottom: 1px solid var(--line); }
  .bar { display: flex; align-items: center; gap: 12px; height: 58px; }
  .mark { width: 8px; height: 8px; border-radius: 2px; background: var(--violet); }
  .brand { width: 88px; height: 8px; background: var(--sk-2); }
  .navs { display: flex; gap: 18px; margin-left: auto; }
  .navs i { display: block; width: 36px; height: 6px; background: var(--sk); }
  .est { width: 46px; height: 6px; background: var(--sk); margin-left: 14px; }

  /* 六栏非对称：大格放宣言与作品，小格放服务与联系 */
  .grid {
    display: grid; grid-template-columns: repeat(6, 1fr); grid-auto-rows: minmax(98px, 1fr); min-height: calc(100vh - 150px);
    gap: 10px; padding: clamp(18px, 3vw, 26px) 0;
  }
  .tile {
    position: relative; overflow: hidden; background: var(--tile); border: 1px solid var(--line);
    border-radius: 8px; padding: 14px; display: flex; flex-direction: column; gap: 9px;
    transition: border-color .3s ease, background .3s ease, transform .3s ease;
  }
  .tile:hover { border-color: var(--line-2); background: var(--tile-2); transform: translateY(-2px); }
  .tile .k { font-size: 10px; letter-spacing: .22em; color: var(--violet); opacity: .9; }
  .ln { height: 7px; border-radius: 2px; background: var(--sk); }
  .ln.t { height: 12px; width: 56%; background: var(--sk-2); }
  .ln.s { width: 34%; }
  .blk { flex: 1; min-height: 24px; border-radius: 4px; background: var(--tile-2); border: 1px solid var(--line); }

  /* 主视觉：占三栏两行，字号条更粗，靠一块紫光区分 */
  .hero-tile { grid-column: span 3; grid-row: span 2; background: radial-gradient(120% 100% at 80% 0%, rgba(167, 139, 250, .16), transparent 60%), var(--tile); }
  .hero-tile .big { height: 20px; width: 68%; background: var(--sk-2); margin-top: auto; }
  .hero-tile .big.s { width: 44%; background: linear-gradient(90deg, rgba(167, 139, 250, .55), rgba(167, 139, 250, .18)); }
  .wide-line { height: 1px; background: var(--line-2); margin: 4px 0; }
  .span2 { grid-column: span 2; }
  .span3 { grid-column: span 3; }
  .tall { grid-row: span 2; }
  .rows { display: flex; flex-direction: column; gap: 7px; flex: 1; justify-content: center; }
  .rows i { height: 6px; background: var(--sk); }
  .rows i:nth-child(2) { width: 76%; }

  footer { border-top: 1px solid var(--line); }
  .foot { display: flex; align-items: center; gap: 12px; height: 48px; }
  .foot .ln { height: 6px; width: 86px; }
  .foot .ln:last-child { margin-left: auto; width: 54px; }

  @media (max-width: 820px) {
    .grid { grid-template-columns: repeat(2, 1fr); grid-auto-rows: minmax(90px, 1fr); min-height: calc(100vh - 150px); }
    .hero-tile, .span2, .span3 { grid-column: span 2; }
    .tall { grid-row: auto; }
    .navs i:nth-child(n+3) { display: none; }
  }
</style>
</head>
<body>
<header>
  <div class="wrap bar">
    <span class="mark"></span><span class="brand"></span>
    <span class="navs"><i></i><i></i><i></i></span>
    <span class="est"></span>
  </div>
</header>

<main class="wrap">
  <div class="grid">
    <div class="tile hero-tile">
      <span class="k">Manifesto / 宣言</span>
      <div class="wide-line"></div>
      <div class="big"></div>
      <div class="big s"></div>
      <div class="ln s" style="margin-top:6px"></div>
    </div>

    <div class="tile span3"><span class="k">Works / 作品</span><div class="rows"><i></i><i></i><i></i></div></div>
    <div class="tile span3"><span class="k">Reel / 短片</span><div class="blk"></div></div>

    <div class="tile span3"><span class="k">Featured / 主打项目</span><div class="blk" style="min-height:60px"></div><div class="ln s"></div></div>
    <div class="tile span2"><span class="k">Services / 服务</span><div class="ln"></div><div class="ln s"></div></div>
    <div class="tile"><span class="k">Clients / 客户</span><div class="ln"></div><div class="ln s"></div></div>

    <div class="tile span3"><span class="k">Contact / 联系</span><div style="display:flex;gap:10px;align-items:center"><div class="ln" style="flex:1;height:22px"></div><div class="ln" style="width:66px;height:22px;background:rgba(167,139,250,.35)"></div></div></div>
    <div class="tile span3"><span class="k">News / 资讯</span><div class="ln"></div><div class="ln s"></div></div>
  </div>
</main>

<footer><div class="wrap foot"><span class="ln"></span><span class="ln"></span><span class="ln"></span></div></footer>
</body>
</html>`
}
