import { useMemo, useState } from 'react'
import { useData } from '../store.jsx'
import SiteCard from '../components/SiteCard.jsx'
import Async from '../components/Async.jsx'

// 分类列表页：风格横幅 + 外部网页（可按标签筛选）+ AI 示例
export default function Category({ id }) {
  const { categories, sites, loading, error, refresh, getCategory } = useData()
  const category = getCategory(id)
  const [tag, setTag] = useState('all')

  const externals = useMemo(() => sites.filter((s) => s.categoryId === id && s.type === 'external'), [sites, id])
  const aiSamples = useMemo(() => sites.filter((s) => s.categoryId === id && s.type === 'ai'), [sites, id])

  // 该分类下外部网页出现过的全部标签
  const tags = useMemo(() => [...new Set(externals.flatMap((s) => s.tags || []))], [externals])
  const shownExternals = tag === 'all' ? externals : externals.filter((s) => (s.tags || []).includes(tag))

  // 分类不存在（数据加载完成后才判定）
  if (!loading && !error && !category) {
    return (
      <div className="container page-enter">
        <div className="empty">
          没有找到这个分类。<br />
          <a href="#/" className="btn btn-dark btn-sm" style={{ marginTop: 16 }}>返回首页</a>
        </div>
      </div>
    )
  }

  const openPreview = (sid) => {
    window.location.hash = '#/preview/' + sid
  }
  const palette = category ? category.palette : { from: '#eee', to: '#ddd', text: '#333' }

  return (
    <div className="page-enter">
      {/* 风格横幅 */}
      <section className="banner" style={{ '--from': palette.from, '--to': palette.to, '--text': palette.text }}>
        <div className="container">
          <div className="kicker">{category ? category.en : ''}</div>
          <h1>{category ? category.name : '加载中'}</h1>
          <p>{category ? category.desc : ''}</p>
          <div className="banner-stats">
            <div><b>{externals.length}</b>外部来源</div>
            <div><b>{aiSamples.length}</b>原生生成</div>
          </div>
        </div>
      </section>

      <Async loading={loading} error={error} onRetry={refresh} skeleton={3}>
        {/* 外部来源资源 */}
        <section className="section">
          <div className="container">
            <div className="section-head">
              <h2>外部来源资源</h2>
              <span className="en">External</span>
            </div>
            <div className="note">按需求约定：外部站点不做站内预览，点击卡片按钮或缩略图直接跳转原站。</div>
            {tags.length > 0 && (
              <div className="chip-group" role="group" aria-label="标签筛选" style={{ marginBottom: 20 }}>
                <button className={'chip' + (tag === 'all' ? ' on' : '')} onClick={() => setTag('all')}>全部</button>
                {tags.map((t) => (
                  <button key={t} className={'chip' + (tag === t ? ' on' : '')} onClick={() => setTag(t)}>{t}</button>
                ))}
              </div>
            )}
            {shownExternals.length === 0 ? (
              <div className="empty">该标签下暂无外部网页</div>
            ) : (
              <div className="site-grid">
                {shownExternals.map((s) => <SiteCard key={s.id} site={s} type="external" />)}
              </div>
            )}
          </div>
        </section>

        {/* 网站原生生成资源 */}
        <section className="section">
          <div className="container">
            <div className="section-head">
              <h2>网站原生生成资源</h2>
              <span className="en">AI Generated</span>
            </div>
            {aiSamples.length === 0 ? (
              <div className="empty">该风格暂无 AI 示例</div>
            ) : (
              <div className="site-grid">
                {aiSamples.map((s) => <SiteCard key={s.id} site={s} type="ai" onOpen={openPreview} />)}
              </div>
            )}
          </div>
        </section>
      </Async>
    </div>
  )
}
