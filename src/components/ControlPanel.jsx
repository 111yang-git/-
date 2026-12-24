// AI 工坊控制面板：常驻可见的实时调节工具，改动即时反映到参数摘要
const PAGE_TYPES = ['落地页', '个人主页', '作品集', '企业官网', '电商详情', '博客', '活动页']
const MOTIONS = ['无', '轻微', '丰富']
const LANGS = ['中文', 'English']
const SWATCHES = ['#ff5a36', '#3b82f6', '#f2a93b', '#ff9db8', '#3f9d63', '#8b5cf6']

export default function ControlPanel({ params, setParam, categories, status, stage, busy, autoGen, setAutoGen, onOptimize, onGenerate, onStop, onRandom, onReset }) {
  const styleName = params.style === 'any' ? '不限风格' : (categories.find((c) => c.id === params.style)?.name || params.style)
  const summary = `${params.pageType} · ${styleName} · 主色 ${params.color} · ${params.sections} 板块 · ${params.motion}动效 · ${params.dark ? '深色' : '浅色'} · ${params.lang}`
  const canGen = status?.configured

  return (
    <aside className="gen-controls">
      <div className="gc-title">构想与参数</div>

      {/* 1. 构想描述 */}
      <div className="field">
        <label htmlFor="g-idea">网页构想 *</label>
        <textarea id="g-idea" rows={4} value={params.idea} onChange={(e) => setParam('idea', e.target.value)} placeholder="例如：为一个独立咖啡品牌做落地页，温暖治愈，展示招牌饮品和门店故事…" />
        <div className="gc-count">{params.idea.length} 字</div>
      </div>

      {/* 2. 页面类型 */}
      <div className="field">
        <label htmlFor="g-type">页面类型</label>
        <select id="g-type" value={params.pageType} onChange={(e) => setParam('pageType', e.target.value)}>
          {PAGE_TYPES.map((t) => <option key={t} value={t}>{t}</option>)}
        </select>
      </div>

      {/* 3. 风格 */}
      <div className="field">
        <label htmlFor="g-style">风格</label>
        <select id="g-style" value={params.style} onChange={(e) => setParam('style', e.target.value)}>
          <option value="any">不限风格</option>
          {categories.map((c) => <option key={c.id} value={c.id}>{c.name}</option>)}
        </select>
      </div>

      {/* 4. 主色调 */}
      <div className="field">
        <label>主色调</label>
        <div className="gc-color">
          <input type="color" value={params.color} onChange={(e) => setParam('color', e.target.value)} aria-label="自定义主色" />
          <div className="gc-swatches">
            {SWATCHES.map((c) => (
              <button key={c} className={'swatch' + (params.color === c ? ' on' : '')} style={{ background: c }} onClick={() => setParam('color', c)} aria-label={'主色 ' + c} />
            ))}
          </div>
        </div>
      </div>

      {/* 5. 板块数量 */}
      <div className="field">
        <label>板块数量</label>
        <div className="stepper">
          <button onClick={() => setParam('sections', Math.max(1, params.sections - 1))} aria-label="减少板块">−</button>
          <span>{params.sections}</span>
          <button onClick={() => setParam('sections', Math.min(8, params.sections + 1))} aria-label="增加板块">＋</button>
        </div>
      </div>

      {/* 6. 动效强度 */}
      <div className="field">
        <label>动效强度</label>
        <div className="seg gc-seg">
          {MOTIONS.map((m) => <button key={m} className={params.motion === m ? 'on' : ''} onClick={() => setParam('motion', m)}>{m}</button>)}
        </div>
      </div>

      {/* 7. 深色模式 */}
      <div className="field row">
        <label htmlFor="g-dark">深色模式</label>
        <input id="g-dark" type="checkbox" className="switch" checked={params.dark} onChange={(e) => setParam('dark', e.target.checked)} />
      </div>

      {/* 8. 文案语言 */}
      <div className="field">
        <label>文案语言</label>
        <div className="seg gc-seg">
          {LANGS.map((l) => <button key={l} className={params.lang === l ? 'on' : ''} onClick={() => setParam('lang', l)}>{l}</button>)}
        </div>
      </div>

      {/* 实时参数摘要 */}
      <div className="gc-summary" aria-live="polite">{summary}</div>

      <label className="gc-auto">
        <input type="checkbox" checked={autoGen} onChange={(e) => setAutoGen(e.target.checked)} />
        优化后自动开始生成
      </label>

      {/* 动作区 */}
      <div className="gc-actions">
        {busy ? (
          <button className="btn btn-danger gc-main" onClick={onStop}>停止生成</button>
        ) : stage === 'prompt' ? (
          <>
            <button className="btn btn-dark gc-main" onClick={onGenerate} disabled={!canGen}>生成网页</button>
            <button className="btn btn-ghost" onClick={onOptimize}>重新优化</button>
          </>
        ) : (
          <button className="btn btn-dark gc-main" onClick={onOptimize} disabled={!canGen}>优化提示词</button>
        )}
        <div className="gc-sub">
          <button className="btn btn-ghost btn-sm" onClick={onRandom}>随机灵感</button>
          <button className="btn btn-ghost btn-sm" onClick={onReset}>重置</button>
        </div>
      </div>

      {status && !status.configured && (
        <div className="gc-nokey">
          尚未配置密钥：设置环境变量 <code>DEEPSEEK_API_KEY</code> 后重启后端即可生成。
          <a href="https://platform.deepseek.com/" target="_blank" rel="noopener noreferrer">前往 DeepSeek 开放平台 ↗</a>
        </div>
      )}
    </aside>
  )
}
