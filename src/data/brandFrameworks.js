// 品牌网页框架：10 个消费电子/科技品牌的官网骨架（与风格收录无关的独立功能）
// 每个框架只表达该品牌的版式语言：主色、圆角、栅格跨度、字重，内容一律用骨架占位

const FRAME_CSS = `
  *{margin:0;padding:0;box-sizing:border-box}
  body{font-family:"PingFang SC","Microsoft YaHei",sans-serif;background:var(--bg);color:var(--ink);-webkit-font-smoothing:antialiased}
  .wrap{max-width:1120px;margin:0 auto;padding:0 clamp(16px,3.2vw,30px)}
  header{border-bottom:1px solid var(--line);position:sticky;top:0;background:var(--bg);z-index:5}
  .bar{display:flex;align-items:center;gap:14px;height:58px}
  .logo{font-size:15px;font-weight:700;letter-spacing:.08em;color:var(--ink)}
  .logo em{font-style:normal;font-size:10px;letter-spacing:.24em;color:var(--muted);margin-left:8px}
  nav{display:flex;gap:20px;margin-left:auto}
  nav span{font-size:13px;color:var(--muted)}
  nav span.on{color:var(--accent);font-weight:600}
  .btn{height:28px;padding:0 16px;border-radius:calc(var(--r) - 2px);background:var(--accent);display:grid;place-items:center;
       font-size:12px;color:#fff;letter-spacing:.04em}
  .grid{display:grid;grid-template-columns:repeat(6,1fr);grid-auto-rows:minmax(94px,1fr);
        gap:var(--gap);padding:20px 0;min-height:calc(100vh - 140px)}
  .tile{position:relative;overflow:hidden;background:var(--tile);border:1px solid var(--line);border-radius:var(--r);padding:14px;
        display:flex;flex-direction:column;gap:9px;transition:border-color .25s ease,transform .25s ease}
  .tile:hover{border-color:var(--accent);transform:translateY(-2px)}
  .k{font-size:10px;letter-spacing:.18em;color:var(--muted)}
  .k b{color:var(--accent);font-weight:600}
  .ln{height:7px;border-radius:2px;background:var(--sk)}
  .ln.t{height:11px;width:56%;background:var(--sk2)}
  .ln.s{width:34%}
  .ph{flex:1;min-height:26px;border-radius:calc(var(--r) - 2px);background:var(--sk);border:1px solid var(--line)}
  .hero{grid-column:1 / span 3;grid-row:1 / span 2;background:linear-gradient(180deg,var(--tile),var(--bg))}
  .hero .shape{position:absolute;right:12%;bottom:-14%;width:32%;aspect-ratio:1/1.9;border-radius:calc(var(--r) + 10px);
        background:var(--sk2);border:1px solid var(--line);transform:rotate(var(--tilt))}
  .hero .shape::after{content:"";position:absolute;inset:8px;border-radius:inherit;border:1px solid var(--line)}
  .hero .big{height:16px;width:62%;background:var(--sk2);margin-top:auto}
  .s2{grid-column:span 2}
  .s3{grid-column:span 3}
  .row{display:flex;gap:10px;align-items:center}
  footer{border-top:1px solid var(--line);display:flex;align-items:center;gap:12px;height:48px;font-size:11px;color:var(--muted)}
`

// 生成单个品牌骨架页
function buildFrame(c) {
  const navs = c.navs.map((n, i) => `<span class="${i === 0 ? 'on' : ''}">${n}</span>`).join('')
  const gap = c.gap ?? 12
  const tilt = c.tilt ?? '6deg'
  return `<!doctype html>
<html lang="zh-CN">
<head>
<meta charset="utf-8">
<meta name="viewport" content="width=device-width, initial-scale=1">
<title>${c.brand} · 品牌网页框架</title>
<style>
  :root{--bg:${c.bg};--tile:${c.tile};--line:${c.line};--ink:${c.ink};--muted:${c.muted};
        --accent:${c.accent};--sk:${c.sk};--sk2:${c.sk2};--r:${c.radius}px;--gap:${gap}px;--tilt:${tilt}}
  ${FRAME_CSS}
  @media (max-width:820px){
    .grid{grid-template-columns:repeat(2,1fr)}
    .hero,.s2,.s3{grid-column:span 2}
    nav span:nth-child(n+4){display:none}
  }
</style>
</head>
<body>
<header>
  <div class="wrap bar">
    <div class="logo">${c.brand}<em>${c.en}</em></div>
    <nav>${navs}</nav>
    <div class="btn">${c.cta}</div>
  </div>
</header>
<main class="wrap">
  <div class="grid">
    <div class="tile hero">
      <div class="shape"></div>
      <span class="k"><b>主视觉</b> / HERO</span>
      <div class="ln t"></div><div class="ln s"></div>
      <div class="big"></div>
      <div class="ln s" style="width:26%"></div>
    </div>

    <div class="tile s3"><span class="k"><b>产品位</b> / PRODUCT</span><div class="ph"></div><div class="ln s"></div></div>
    <div class="tile s3"><span class="k"><b>分类</b> / CATEGORY</span><div class="ln t" style="width:44%"></div><div class="ln s"></div></div>

    <div class="tile s2"><span class="k"><b>参数</b> / SPEC</span><div class="ln"></div><div class="ln s"></div><div class="ln" style="width:62%"></div></div>
    <div class="tile s2"><span class="k"><b>服务</b> / SERVICE</span><div class="row"><div class="ph" style="min-height:34px"></div><div class="ph" style="min-height:34px"></div><div class="ph" style="min-height:34px"></div></div></div>
    <div class="tile s2"><span class="k"><b>活动</b> / CAMPAIGN</span><div class="ph"></div></div>

    <div class="tile s3"><span class="k"><b>资讯</b> / NEWS</span><div class="ln"></div><div class="ln s"></div></div>
    <div class="tile s3"><span class="k"><b>表单</b> / FORM</span><div class="row"><div class="ln" style="flex:1;height:22px"></div><div class="ln" style="width:74px;height:22px;background:var(--accent);opacity:.85"></div></div></div>
  </div>
</main>
<footer class="wrap">
  <span>${c.brand} · 品牌框架示意</span>
  <span style="margin-left:auto">© 2026</span>
</footer>
</body>
</html>`
}

// 10 个品牌的基础参数（颜色取各品牌常见主色，仅作风格示意）
const CONFIGS = [
  { id: 'xiaomi', brand: '小米', en: 'XIAOMI', type: '手机官网', accent: '#ff6900', bg: '#ffffff', tile: '#ffffff', line: '#eaeaea', ink: '#191919', muted: '#8a8a8a', sk: '#f1f1f1', sk2: '#e4e4e4', radius: 8, cols: 6, hero: 3, navs: ['手机', '平板', '穿戴', '智能家居', '服务'], cta: '立即购买' },
  { id: 'oppo', brand: 'OPPO', en: 'OPPO', type: '手机官网', accent: '#0aa344', bg: '#f6f8f6', tile: '#ffffff', line: '#e6ece7', ink: '#1b2b1f', muted: '#7d8c81', sk: '#eef3ef', sk2: '#dfe9e1', radius: 16, cols: 6, hero: 3, navs: ['Find 系列', 'Reno', '平板', '穿戴', '服务'], cta: '了解更多' },
  { id: 'vivo', brand: 'vivo', en: 'VIVO', type: '手机官网', accent: '#415fff', bg: '#ffffff', tile: '#ffffff', line: '#e9eaf3', ink: '#14172b', muted: '#858aa3', sk: '#eef0f8', sk2: '#dde1f3', radius: 12, cols: 6, hero: 2, navs: ['X 系列', 'S 系列', 'iQOO', '穿戴', '商城'], cta: '选购' },
  { id: 'huawei', brand: '华为', en: 'HUAWEI', type: '科技官网', accent: '#cf0a2c', bg: '#ffffff', tile: '#fbfbfb', line: '#ebe8e8', ink: '#1a1a1a', muted: '#8b8686', sk: '#f2f0f0', sk2: '#e3e0e0', radius: 6, cols: 6, hero: 3, navs: ['手机', '电脑', '平板', '穿戴', '服务'], cta: '了解更多' },
  { id: 'honor', brand: '荣耀', en: 'HONOR', type: '手机官网', accent: '#00b3d6', bg: '#f5f9fb', tile: '#ffffff', line: '#e3edf2', ink: '#0f2430', muted: '#7c93a0', sk: '#eaf3f7', sk2: '#d8e9f1', radius: 10, cols: 6, hero: 2, navs: ['Magic', '数字系列', '平板', '穿戴', '服务'], cta: '立即购买' },
  { id: 'oneplus', brand: '一加', en: 'ONEPLUS', type: '手机官网', accent: '#eb0028', bg: '#0f0f10', tile: '#161617', line: '#28282a', ink: '#f2f2f2', muted: '#8d8d92', sk: '#26262a', sk2: '#34343a', radius: 4, cols: 6, hero: 3, navs: ['旗舰', 'Ace', '配件', '社区', '服务'], cta: '购买' },
  { id: 'meizu', brand: '魅族', en: 'MEIZU', type: '手机官网', accent: '#0093d0', bg: '#ffffff', tile: '#fcfdfe', line: '#e7eef4', ink: '#122029', muted: '#8494a1', sk: '#eef4f9', sk2: '#dce9f2', radius: 8, cols: 6, hero: 3, navs: ['手机', '配件', 'Flyme', '社区', '服务'], cta: '立即购买' },
  { id: 'apple', brand: '苹果', en: 'APPLE', type: '消费电子官网', accent: '#0071e3', bg: '#f5f5f7', tile: '#ffffff', line: '#e6e6e9', ink: '#1d1d1f', muted: '#86868b', sk: '#f0f0f2', sk2: '#e2e2e6', radius: 14, cols: 6, hero: 2, navs: ['Mac', 'iPad', 'iPhone', 'Watch', '支持'], cta: '购买' },
  { id: 'samsung', brand: '三星', en: 'SAMSUNG', type: '科技官网', accent: '#1428a0', bg: '#ffffff', tile: '#ffffff', line: '#e8eaf2', ink: '#111322', muted: '#82869c', sk: '#eef0f7', sk2: '#dde1ef', radius: 10, cols: 6, hero: 3, navs: ['Galaxy', '电视', '家电', '显示器', '服务'], cta: '了解更多' },
  { id: 'sony', brand: '索尼', en: 'SONY', type: '影音官网', accent: '#b4984f', bg: '#0d0d0e', tile: '#151516', line: '#2a2a2c', ink: '#f0efec', muted: '#8f8e8a', sk: '#26262a', sk2: '#34343a', radius: 2, cols: 6, hero: 3, navs: ['影像', '音频', '游戏', '电视', '支持'], cta: '查看产品' }
]

export const brandFrameworks = CONFIGS.map((c) => ({
  id: 'frame-' + c.id,
  brand: c.brand,
  en: c.en,
  type: c.type,
  colors: [c.accent, c.bg, c.sk2],
  html: buildFrame(c)
}))
