import { useMemo, useState } from 'react'
import { useData } from '../store.jsx'
import SiteCard from '../components/SiteCard.jsx'
import Async from '../components/Async.jsx'

// 全站搜索页：关键词匹配名称/简介/标签/风格，支持类型与分类筛选（前端即时过滤）
export default function Search({ query }) {
  const { categories, sites, loading, error, refresh, getCategory } = useData()
  const [text, setText] = useState(query)
  const [type, setType] = useState('all')   // all | external | ai
  const [cat, setCat] = useState('all')     // 分类 id 或 all

  // 输入时同步地址栏（replaceState 不产生历史记录、不触发路由重渲染）
  const onInput = (v) => {
    setText(v)
    window.history.replaceState(null, '', '#/search/' + encodeURIComponent(v))
  }

  const results = useMemo(() => {
    const q = text.trim().toLowerCase()
    const match = (s) => {
      if (!q) return true
      const categoryName = getCategory(s.categoryId)?.name || ''
      const hay = [s.name, s.desc, categoryName, ...(s.tags || [])].join(' ').toLowerCase()
      return hay.includes(q)
    }
    const filtered = sites
      .filter((s) => (type === 'all' || s.type === type) && (cat === 'all' || s.categoryId === cat))
      .filter(match)
    return {
      ext: filtered.filter((s) => s.type === 'external'),
      ai: filtered.filter((s) => s.type === 'ai')
    }
  }, [sites, text, type, cat, getCategory])

  const total = results.ext.length + results.ai.length
  const openPreview = (id) => { window.location.hash = '#/preview/' + id }

  return (
    <div className="page-enter">
      <div className="container search-top">
        <div className="section-head">
          <h2>搜索</h2>
          <span className="en">Search</span>
        </div>
        <input
          className="search-input"
          type="search"
          value={text}
          onChange={(e) => onInput(e.target.value)}
          placeholder="输入关键词：网页名、风格、标签…"
          aria-label="搜索关键词"
          autoFocus
        />
        {/* 筛选条：类型 + 分类 */}
        <div className="filter-row">
          <div className="chip-group" role="group" aria-label="类型筛选">
            {[['all', '全部'], ['external', '外部网页'], ['ai', 'AI 示例']].map(([v, label]) => (
              <button key={v} className={'chip' + (type === v ? ' on' : '')} onClick={() => setType(v)}>{label}</button>
            ))}
          </div>
          <div className="chip-group" role="group" aria-label="分类筛选">
            <button className={'chip' + (cat === 'all' ? ' on' : '')} onClick={() => setCat('all')}>全部风格</button>
            {categories.map((c) => (
              <button key={c.id} className={'chip' + (cat === c.id ? ' on' : '')} onClick={() => setCat(c.id)}>{c.name}</button>
            ))}
          </div>
        </div>
        <p className="result-count">
          {text.trim() ? <>「{text.trim()}」共 <b>{total}</b> 条结果</> : <>全部收录共 <b>{total}</b> 条</>}
        </p>
      </div>

      <div className="container">
        <Async loading={loading} error={error} onRetry={refresh} skeleton={4}>
          {total === 0 ? (
            <div className="empty">
              没有匹配的网页，换个关键词试试。<br />
              <button className="btn btn-ghost btn-sm" style={{ marginTop: 16 }} onClick={() => { setType('all'); setCat('all'); onInput('') }}>
                清空筛选
              </button>
            </div>
          ) : (
            <>
              {results.ext.length > 0 && (
                <section className="section" style={{ paddingTop: 8 }}>
                  <div className="section-head"><h2>外部网页</h2><span className="en">{results.ext.length}</span></div>
                  <div className="site-grid">
                    {results.ext.map((s) => <SiteCard key={s.id} site={s} type="external" />)}
                  </div>
                </section>
              )}
              {results.ai.length > 0 && (
                <section className="section" style={{ paddingTop: 8 }}>
                  <div className="section-head"><h2>AI 示例</h2><span className="en">{results.ai.length}</span></div>
                  <div className="site-grid">
                    {results.ai.map((s) => <SiteCard key={s.id} site={s} type="ai" onOpen={openPreview} />)}
                  </div>
                </section>
              )}
            </>
          )}
        </Async>
      </div>
    </div>
  )
}
