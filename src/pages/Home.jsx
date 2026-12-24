import { useData } from '../store.jsx'
import StyleList from '../components/StyleList.jsx'
import Async from '../components/Async.jsx'

// 首页：一条 AI 生成入口 + 风格收录（背景为全站网格）
export default function Home() {
  const { categories, sites, loading, error, refresh } = useData()

  const openPreview = (id) => {
    window.location.hash = '#/preview/' + id
  }

  return (
    <div className="page-enter">
      <section className="hero">
        <div className="container hero-row">
          <a className="btn btn-dark" href="#/generate">AI 生成网页 →</a>
        </div>
      </section>

      {/* 网页框架入口：点进去是独立页面 */}
      <section className="section fw-entry-section">
        <div className="container">
          <a className="fw-entry" href="#/frameworks">
            <div className="fw-entry-main">
              <span className="fw-entry-kicker">FRAMEWORKS</span>
              <b>网页框架 · 10 套</b>
              <span className="fw-entry-desc">十种结构不同的页面骨架：后台、杂志、瀑布流、看板…点开可切桌面与手机</span>
            </div>
            <span className="fw-entry-go">进入 →</span>
          </a>
        </div>
      </section>

      <Async loading={loading} error={error} onRetry={refresh} skeleton={4}>
        <section className="section styles-section" id="styles">
          <div className="container">
            <div className="section-head">
              <h2>风格收录</h2>
              <span className="en">Styles</span>
            </div>
            <StyleList
              categories={categories}
              sites={sites}
              onPreview={openPreview}
            />
          </div>
        </section>
      </Async>
    </div>
  )
}
