import { useState } from 'react'
import { useData } from '../store.jsx'

// AI 示例预览页：sandbox iframe 预览 + 桌面/手机视口切换 + 下载/复制/新窗口打开
export default function Preview({ id }) {
  const { getSite, getCategory, loading } = useData()
  const site = getSite(id)
  const [frameKey, setFrameKey] = useState(0)
  const [device, setDevice] = useState('desktop') // desktop | mobile

  // 加载中
  if (loading) {
    return <div className="container page-enter"><div className="empty">加载中…</div></div>
  }

  // 示例不存在或已下架
  if (!site || site.type !== 'ai') {
    return (
      <div className="container page-enter">
        <div className="empty">
          没有找到这个示例。<br />
          <a href="#/" className="btn btn-dark btn-sm" style={{ marginTop: 16 }}>返回首页</a>
        </div>
      </div>
    )
  }

  const category = getCategory(site.categoryId)
  const html = site.html || ''

  // 下载单文件 HTML
  const download = () => {
    const blob = new Blob([html], { type: 'text/html;charset=utf-8' })
    const url = URL.createObjectURL(blob)
    const a = document.createElement('a')
    a.href = url
    a.download = site.id + '.html'
    a.click()
    URL.revokeObjectURL(url)
  }

  // 在新窗口打开完整页面（blob 地址，内容为本站自有示例）
  const openFull = () => {
    const blob = new Blob([html], { type: 'text/html;charset=utf-8' })
    window.open(URL.createObjectURL(blob), '_blank', 'noopener')
  }

  // 复制源码（优先剪贴板 API，失败降级为选中文本）
  const copy = async () => {
    try {
      await navigator.clipboard.writeText(html)
      alert('源码已复制到剪贴板')
    } catch {
      const ta = document.createElement('textarea')
      ta.value = html
      document.body.appendChild(ta)
      ta.select()
      document.execCommand('copy')
      document.body.removeChild(ta)
      alert('源码已复制到剪贴板')
    }
  }

  return (
    <div className="page-enter">
      <div className="container preview-top">
        <a className="back" href={'#/category/' + site.categoryId}>
          ← 返回{category ? category.name : ''}
        </a>
        <div className="preview-title">
          <h1>{site.name}</h1>
          {category && <span className="tag">{category.name}</span>}
          <span className="tag">AI 生成示例</span>
        </div>
        <p className="preview-desc">{site.desc}</p>
        <div className="preview-actions">
          <button className="btn btn-dark" onClick={download}>下载 HTML</button>
          <button className="btn btn-ghost" onClick={copy}>复制代码</button>
          <button className="btn btn-ghost" onClick={openFull}>新窗口打开</button>
          <button className="btn btn-ghost" onClick={() => setFrameKey((k) => k + 1)}>重新预览</button>
          {/* 视口切换：桌面全宽 / 手机 390px */}
          <div className="seg" role="group" aria-label="预览视口">
            <button className={device === 'desktop' ? 'on' : ''} onClick={() => setDevice('desktop')}>桌面</button>
            <button className={device === 'mobile' ? 'on' : ''} onClick={() => setDevice('mobile')}>手机</button>
          </div>
        </div>
      </div>
      <div className="container">
        <div className="preview-stage">
          <div className={'preview-frame' + (device === 'mobile' ? ' mobile' : '')}>
            {/* sandbox 隔离 AI 页面脚本，禁止同源访问与弹窗 */}
            <iframe key={frameKey} title={site.name} srcDoc={html} sandbox="allow-scripts" />
          </div>
        </div>
      </div>
    </div>
  )
}
