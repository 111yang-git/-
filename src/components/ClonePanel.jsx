// AI 工坊 · 参考克隆面板：粘贴参考网址 → 分析设计特征 → 生成同风格网页
const PAGE_TYPES = ['落地页', '个人主页', '作品集', '企业官网', '电商详情', '博客', '活动页']
const MOTIONS = ['无', '轻微', '丰富']

export default function ClonePanel({ refUrl, setRefUrl, supplement, setSupplement, refInfo, refError, params, setParam, status, stage, busy, onAnalyze, onGenerate, onStop, onReset }) {
  const ready = !!refInfo?.ok
  const canGen = status?.configured
  const analyzing = stage === 'analyzing'
  const btnLabel = refError ? '重新分析' : ready ? '重新分析' : '分析参考页'

  return (
    <aside className="gen-controls clone-panel">
      <div className="gc-title">参考页与要求</div>

      {/* 1. 参考网址 */}
      <div className="field">
        <label htmlFor="g-ref-url">参考网页地址 *</label>
        <input
          id="g-ref-url" type="url" value={refUrl} spellCheck={false}
          onChange={(e) => setRefUrl(e.target.value)}
          onKeyDown={(e) => { if (e.key === 'Enter' && refUrl.trim() && !busy) onAnalyze() }}
          placeholder="https://example.com"
        />
        {refInfo?.ok && (
          <div className="ref-status ok">
            已分析 · {refInfo.title || refInfo.host}（{refInfo.host}）
          </div>
        )}
        {refError && <div className="ref-status bad">{refError}</div>}
      </div>

      {/* 2. 补充描述 */}
      <div className="field">
        <label htmlFor="g-ref-idea">补充描述</label>
        <textarea
          id="g-ref-idea" rows={4} value={supplement}
          onChange={(e) => setSupplement(e.target.value)}
          placeholder="想保留什么、改动什么？例如：保留它的配色与卡片节奏，内容换成摄影作品集…"
        />
        <div className="gc-count">{supplement.length} 字</div>
      </div>

      {/* 3. 页面类型 */}
      <div className="field">
        <label htmlFor="g-ref-type">页面类型</label>
        <select id="g-ref-type" value={params.pageType} onChange={(e) => setParam('pageType', e.target.value)}>
          {PAGE_TYPES.map((t) => <option key={t} value={t}>{t}</option>)}
        </select>
      </div>

      {/* 4. 板块数量 */}
      <div className="field">
        <label>板块数量</label>
        <div className="stepper">
          <button onClick={() => setParam('sections', Math.max(1, params.sections - 1))} aria-label="减少板块">−</button>
          <span>{params.sections}</span>
          <button onClick={() => setParam('sections', Math.min(8, params.sections + 1))} aria-label="增加板块">＋</button>
        </div>
      </div>

      {/* 5. 动效强度 */}
      <div className="field">
        <label>动效强度</label>
        <div className="seg gc-seg">
          {MOTIONS.map((m) => <button key={m} className={params.motion === m ? 'on' : ''} onClick={() => setParam('motion', m)}>{m}</button>)}
        </div>
      </div>

      <div className="gc-summary">
        {params.pageType} · {params.sections} 板块 · {params.motion}动效 · {params.lang}
        <br />只借鉴配色、版式与氛围，不复制参考页的文案、图片与代码。
      </div>

      {/* 动作区 */}
      <div className="gc-actions">
        {busy ? (
          <button className="btn btn-danger gc-main" onClick={onStop}>停止{analyzing ? '分析' : '生成'}</button>
        ) : (
          <>
            {ready && (
              <button className="btn btn-dark gc-main" onClick={onGenerate} disabled={!canGen}>生成同风格网页</button>
            )}
            <button className={'btn ' + (ready ? 'btn-ghost' : 'btn-dark') + ' gc-main'} onClick={onAnalyze} disabled={!refUrl.trim()}>
              {btnLabel}
            </button>
            <div className="gc-sub">
              <button className="btn btn-ghost btn-sm" onClick={onReset}>清空</button>
            </div>
          </>
        )}
      </div>

      {status && !status.configured && (
        <div className="gc-nokey">
          可先分析参考页，但生成需要配置密钥：设置环境变量 <code>DEEPSEEK_API_KEY</code> 后重启后端。
          <a href="https://platform.deepseek.com/" target="_blank" rel="noopener noreferrer">前往 DeepSeek 开放平台 ↗</a>
        </div>
      )}
    </aside>
  )
}
