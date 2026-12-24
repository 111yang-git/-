import { useMemo } from 'react'

// 域名（外部资源缩略图上的地址展示）
function hostOf(url) {
  try { return new URL(url).host.replace(/^www\./, '') } catch { return url }
}

// 单个界面预览：外部站点点击跳转原站，原生示例点击站内预览
function PreviewCard({ site, kind, onPreview }) {
  const ai = kind === 'ai'
  const inner = (
    <>
      <span className="preview-thumb">
        {ai ? (
          site.html
            ? <iframe title={site.name + ' 缩略预览'} srcDoc={site.html} sandbox="" tabIndex={-1} aria-hidden="true" />
            : <span className="preview-letter">{(site.name || '?')[0]}</span>
        ) : site.coverUrl ? (
          <img src={site.coverUrl} alt={site.name + ' 首页缩略预览'} />
        ) : (
          <span className="preview-empty">
            <em>{hostOf(site.url)}</em>
            <b>缩略预览暂不可用</b>
          </span>
        )}
        <span className={'preview-badge' + (ai ? ' ai' : '')}>{ai ? '原生生成' : '外部资源'}</span>
        <span className="preview-open">{ai ? '站内预览 →' : '访问原站 ↗'}</span>
      </span>
      <span className="preview-cap">
        <b>{site.name}</b>
        <small>{ai ? '站内示例 · 可下载源码' : hostOf(site.url)}</small>
      </span>
    </>
  )
  return ai ? (
    <button type="button" className="preview-card ai" onClick={() => onPreview(site.id)}>{inner}</button>
  ) : (
    <a className="preview-card" href={site.url} target="_blank" rel="noopener noreferrer" title={'访问 ' + site.url}>{inner}</a>
  )
}

// 首页风格收录：左侧文字标签（移动端为顶部一条）+ 右侧几个可直接打开的界面预览
export default function StyleList({ categories, sites, onPreview }) {
  const grouped = useMemo(() => {
    const map = {}
    for (const s of sites) (map[s.categoryId] ||= []).push(s)
    return map
  }, [sites])
  const externalCount = sites.filter((s) => s.type === 'external').length
  const aiCount = sites.filter((s) => s.type === 'ai').length

  return (
    <div className="style-list">
      <div className="style-list-head">
        <div>
          <h3>风格收录总览</h3>
          <p>共 {categories.length} 种风格 · {externalCount} 个外部站点 · {aiCount} 个原生生成示例</p>
        </div>
        <span className="style-list-tip">点击界面预览即可打开</span>
      </div>

      {categories.map((c, i) => {
        const list = grouped[c.id] || []
        const externals = list.filter((s) => s.type === 'external')
        const aiSamples = list.filter((s) => s.type === 'ai')
        return (
          <article className="style-block" key={c.id} data-cat={c.id}>
            <div className="style-label">
              <span className="style-index">{String(i + 1).padStart(2, '0')}</span>
              <h3>
                {c.name}
                <em>{c.en}</em>
              </h3>
              <p>{c.desc}</p>
              <div className="style-meta">
                <span>{externals.length} 外部资源</span>
                <span>{aiSamples.length} 原生生成</span>
              </div>
              <a className="style-more" href={'#/category/' + c.id}>查看完整页面 →</a>
            </div>

            <div className="preview-grid">
              {externals.map((s) => <PreviewCard key={s.id} site={s} onPreview={onPreview} />)}
              {aiSamples.map((s) => <PreviewCard key={s.id} site={s} kind="ai" onPreview={onPreview} />)}
            </div>
          </article>
        )
      })}
    </div>
  )
}
