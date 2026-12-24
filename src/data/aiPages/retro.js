// AI 示例 · 复古风：牛皮纸大格子骨架（双线边框、编号、只给框架）
export const retro = {
  title: '胶卷年代 · 复古影像集',
  desc: '牛皮纸底 + 棕墨双线，三栏图版骨架，编号与齿孔条撑出旧刊物的秩序。',
  html: `<!doctype html>
<html lang="zh-CN">
<head>
<meta charset="utf-8">
<meta name="viewport" content="width=device-width, initial-scale=1">
<title>胶卷年代 · 复古风骨架</title>
<style>
  :root {
    --paper: #f2e7d1; --tile: #fffdf3;
    --ink: #4a3319; --ink-2: #7a5c33; --muted: #a2875c;
    --seal: #a03a2a; --line: #d9c49c;
    --sk: #e6d7b8; --sk-2: #d8c5a1;
    --serif: "Songti SC", "SimSun", Georgia, serif;
  }
  * { margin: 0; padding: 0; box-sizing: border-box; }
  body {
    font-family: var(--serif); color: var(--ink); -webkit-font-smoothing: antialiased;
    background:
      repeating-linear-gradient(0deg, rgba(120, 92, 51, .05) 0 1px, transparent 1px 4px),
      var(--paper);
  }
  .wrap { max-width: 1000px; margin: 0 auto; padding: 0 clamp(16px, 3.4vw, 28px); }

  header { border-bottom: 4px double var(--ink); }
  .bar { display: flex; align-items: center; gap: 12px; height: 56px; }
  .brand { width: 92px; height: 10px; background: var(--sk-2); }
  .navs { display: flex; gap: 18px; margin-left: auto; }
  .navs i { display: block; width: 34px; height: 6px; background: var(--sk); }
  .issue { width: 56px; height: 6px; background: var(--seal); opacity: .5; margin-left: 12px; }

  /* 胶片齿孔条：深棕底 + 上下两排孔，替代普通分隔线 */
  .strip {
    height: 24px; margin: 16px 0;
    background:
      repeating-linear-gradient(90deg, rgba(242, 231, 209, .92) 0 7px, transparent 7px 20px) 0 4px / 100% 6px repeat-x,
      repeating-linear-gradient(90deg, rgba(242, 231, 209, .92) 0 7px, transparent 7px 20px) 0 calc(100% - 10px) / 100% 6px repeat-x,
      linear-gradient(180deg, #4a3319, #38260f);
  }

  /* 三栏图版：白卡 + 细描边，格子内自带编号与图块 */
  .grid {
    display: grid; grid-template-columns: repeat(3, 1fr); grid-auto-rows: minmax(116px, 1fr); min-height: calc(100vh - 150px);
    gap: 10px; margin-bottom: 18px;
  }
  .tile {
    position: relative; overflow: hidden; background: var(--tile); padding: 12px;
    border: 1px solid var(--line); box-shadow: 3px 3px 0 rgba(74, 51, 25, .12);
    display: flex; flex-direction: column; gap: 8px; transition: transform .3s ease, box-shadow .3s ease;
  }
  .tile:hover { transform: translateY(-3px); box-shadow: 5px 6px 0 rgba(74, 51, 25, .18); }
  .tile .k {
    display: flex; justify-content: space-between; gap: 8px;
    font-size: 10px; letter-spacing: .16em; color: var(--muted);
  }
  .tile .k em { font-style: normal; color: var(--seal); opacity: .75; }
  .ln { height: 6px; background: var(--sk); }
  .ln.t { height: 9px; width: 54%; background: var(--sk-2); }
  .ln.s { width: 34%; }
  .ph { flex: 1; min-height: 26px; background: linear-gradient(178deg, #e9d6ae 0 42%, #cfa870 100%); }

  /* 主视觉：两栏两行，带地平线的“照片”块 */
  .hero-tile { grid-column: span 2; grid-row: span 2; }
  .hero-tile .ph {
    background:
      linear-gradient(180deg, #f0e2c2 0 34%, #e0c89c 58%, #c19a63 100%);
    box-shadow: inset 0 0 40px rgba(74, 51, 25, .3);
  }
  .hero-tile .ln.t { width: 44%; }
  .span2 { grid-column: span 2; }
  .tall { grid-row: span 2; }

  footer { border-top: 1px solid var(--line); }
  .foot { display: flex; align-items: center; gap: 12px; height: 48px; }
  .foot .ln { height: 6px; width: 84px; }
  .foot .ln:last-child { margin-left: auto; width: 52px; }

  @media (max-width: 740px) {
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
    <span class="issue"></span>
  </div>
</header>

<main class="wrap">
  <div class="strip"></div>
  <div class="grid">
    <div class="tile hero-tile">
      <span class="k"><span>主视觉 / COVER</span><em>NO.01</em></span>
      <div class="ph"></div>
      <div class="ln t"></div><div class="ln s"></div>
    </div>

    <div class="tile"><span class="k"><span>图版 / PLATE</span><em>NO.02</em></span><div class="ph"></div></div>
    <div class="tile"><span class="k"><span>图版 / PLATE</span><em>NO.03</em></span><div class="ph" style="background:linear-gradient(196deg,#ecdcb9 0 40%,#b9925f 100%)"></div></div>
    <div class="tile"><span class="k"><span>说明 / TEXT</span><em>NO.04</em></span><div class="ln"></div><div class="ln s"></div><div class="ln" style="width:66%"></div></div>
    <div class="tile"><span class="k"><span>目录 / INDEX</span><em>NO.05</em></span><div class="ln"></div><div class="ln s"></div></div>

    <div class="tile span2"><span class="k"><span>图集 / SPREAD</span><em>NO.06</em></span><div style="display:flex;gap:8px;flex:1"><div class="ph"></div><div class="ph" style="background:linear-gradient(172deg,#f5e7c4 0 44%,#b38c5c 100%)"></div></div></div>
    <div class="tile tall"><span class="k"><span>后记 / NOTE</span><em>NO.07</em></span><div class="ln"></div><div class="ln"></div><div class="ln s"></div><div class="ph" style="flex:1"></div></div>
  </div>
</main>

<footer><div class="wrap foot"><span class="ln"></span><span class="ln"></span><span class="ln"></span></div></footer>
</body>
</html>`
}
