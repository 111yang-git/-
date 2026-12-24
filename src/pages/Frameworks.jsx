import { useEffect, useState } from 'react'
import { frameworks } from '../data/frameworks.js'

// 网页框架：10 套结构各异的页面骨架，点卡片在弹层预览，可切桌面/手机
export default function Frameworks() {
  const [openId, setOpenId] = useState(null)
  const [device, setDevice] = useState('desktop')

  const current = frameworks.find((f) => f.id === openId) || null

  useEffect(() => {
    if (!openId) return
    const onKey = (e) => { if (e.key === 'Escape') setOpenId(null) }
    window.addEventListener('keydown', onKey)
    return () => window.removeEventListener('keydown', onKey)
  }, [openId])

  const open = (id) => {
    setDevice('desktop')
    setOpenId(id)
  }

  return (
    <div className="page-enter">
      <section className="section">
        <div className="container">
          <div className="section-head">
            <h2>网页框架</h2>
            <span className="en">Frameworks</span>
          </div>
          <p className="fw-note">
            10 套结构完全不同的页面骨架：栅格拼图、通栏分段、左栏后台、杂志编辑、瀑布流、分屏图文、横滑轨道、窄栏阅读、表单转化、数据看板。
            只有版式与组件语言，内容一律留白，点开可切桌面/手机查看。
          </p>

          <div className="fw-grid">
            {frameworks.map((f, i) => (
              <button className="fw-card" key={f.id} onClick={() => open(f.id)} type="button">
                <div className="fw-head">
                  <span className="fw-index">{String(i + 1).padStart(2, '0')}</span>
                  <span className="fw-type">{f.use}</span>
                </div>
                <div className="fw-name">{f.name}</div>
                <p className="fw-desc">{f.note}</p>
                <div className="fw-colors">
                  {f.colors.map((c, k) => (
                    <i key={k} style={{ background: c }} />
                  ))}
                </div>
                <span className="fw-open">打开框架 →</span>
              </button>
            ))}
          </div>
        </div>
      </section>

      {current && (
        <div className="fw-modal" role="dialog" aria-modal="true" aria-label={current.name + ' 框架预览'}>
          <div className="fw-modal-head">
            <div className="fw-modal-title">
              <b>{current.name}</b>
              <span>{current.use}</span>
            </div>
            <div className="fw-modal-tools">
              <div className="seg">
                <button className={device === 'desktop' ? 'on' : ''} onClick={() => setDevice('desktop')}>桌面</button>
                <button className={device === 'mobile' ? 'on' : ''} onClick={() => setDevice('mobile')}>手机</button>
              </div>
              <button className="fw-close" onClick={() => setOpenId(null)} aria-label="关闭">✕</button>
            </div>
          </div>
          <div className={'fw-stage ' + device}>
            <iframe
              title={current.name + ' 框架预览'}
              srcDoc={current.html}
              sandbox="allow-scripts allow-same-origin"
            />
          </div>
        </div>
      )}
    </div>
  )
}
