import { useEffect, useState } from 'react'
import { DataProvider } from './store.jsx'
import Home from './pages/Home.jsx'
import Category from './pages/Category.jsx'
import Preview from './pages/Preview.jsx'
import Search from './pages/Search.jsx'
import Admin from './pages/Admin.jsx'
import Generate from './pages/Generate.jsx'
import Frameworks from './pages/Frameworks.jsx'
import Header from './components/Header.jsx'
import Footer from './components/Footer.jsx'

// 极简 hash 路由，不引入额外依赖：
//   #/               首页
//   #/category/:id   分类列表页
//   #/preview/:id    AI 示例预览页
//   #/search/:q      全站搜索结果页
//   #/admin          收录管理后台
//   #/generate       AI 生成工坊
//   #/frameworks     品牌框架（10 个品牌官网骨架）
function parseHash() {
  const raw = window.location.hash.replace(/^#/, '') || '/'
  const parts = raw.split('/').filter(Boolean)
  return { path: parts[0] ?? '', param: parts[1] ?? '' }
}

export default function App() {
  const [route, setRoute] = useState(parseHash)

  // 监听 hash 变化，切换页面并回到顶部
  useEffect(() => {
    const onChange = () => {
      setRoute(parseHash())
      window.scrollTo({ top: 0 })
    }
    window.addEventListener('hashchange', onChange)
    return () => window.removeEventListener('hashchange', onChange)
  }, [])

  // key 绑定路由参数：切换分类/关键词时重挂载页面，避免筛选状态残留
  let page
  if (route.path === '' || route.path === 'home') page = <Home />
  else if (route.path === 'category' && route.param) page = <Category key={route.param} id={route.param} />
  else if (route.path === 'preview' && route.param) page = <Preview id={route.param} />
  else if (route.path === 'search') page = <Search key={route.param} query={decodeURIComponent(route.param)} />
  else if (route.path === 'admin') page = <Admin />
  else if (route.path === 'generate') page = <Generate />
  else if (route.path === 'frameworks') page = <Frameworks />
  else page = <Home />

  return (
    <DataProvider>
      <div className="app">
        <Header route={route} />
        <main className="app-main">{page}</main>
        <Footer />
      </div>
    </DataProvider>
  )
}
