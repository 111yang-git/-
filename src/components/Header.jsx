import { useState } from 'react'

// 顶栏：品牌标识 + 导航（带当前页状态）+ 全站搜索
export default function Header({ route }) {
  const [query, setQuery] = useState('')

  // 回车进入搜索页
  const submit = (e) => {
    e.preventDefault()
    const q = query.trim()
    if (q) window.location.hash = '#/search/' + encodeURIComponent(q)
  }

  const isHome = route.path === '' || route.path === 'home'
  const isStyles = route.path === 'category'
  const isAdmin = route.path === 'admin'
  const isGen = route.path === 'generate'
  const isFrames = route.path === 'frameworks'

  // 「全部风格」：首页即风格总览，点击直接定位到风格收录区；不在首页则先回首页再滚动
  const goStyles = (e) => {
    e.preventDefault()
    const scroll = () => document.getElementById('styles')?.scrollIntoView({ behavior: 'smooth', block: 'start' })
    if (isHome) return scroll()
    window.location.hash = '#/'
    // 等首页渲染出锚点后再滚动
    requestAnimationFrame(() => setTimeout(scroll, 90))
  }

  return (
    <header className="header">
      <div className="container header-inner">
        <a className="brand" href="#/">
          <span className="brand-mark">集</span>
          <span>
            <span className="brand-name">网页风格集</span>
            <span className="brand-sub">WebStyleHub</span>
          </span>
        </a>
        <nav className="header-nav">
          <a href="#/" className={isHome ? 'active' : ''}>首页</a>
          <a href="#/" onClick={goStyles} className={isStyles ? 'active' : ''}>全部风格</a>
          <a href="#/frameworks" className={isFrames ? 'active' : ''}>品牌框架</a>
          <a href="#/generate" className={'nav-gen' + (isGen ? ' active' : '')}>AI 生成</a>
          <a href="#/admin" className={'nav-admin' + (isAdmin ? ' active' : '')}>管理</a>
        </nav>
        <form className="header-search" onSubmit={submit} role="search">
          <input
            type="search"
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            placeholder="搜索网页、风格、标签…"
            aria-label="全站搜索"
          />
          <button type="submit" aria-label="搜索">⌕</button>
        </form>
      </div>
    </header>
  )
}
