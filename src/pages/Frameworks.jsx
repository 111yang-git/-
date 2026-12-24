import { useEffect, useState } from 'react'
import { brandFrameworks } from '../data/brandFrameworks.js'

// 品牌框架：10 个品牌官网骨架，点击在弹层里预览，可切换桌面/手机视口
export default function Frameworks() {
  const [openId, setOpenId] = useState(null)
  const [device, setDevice] = useState('desktop')

  const current = brandFrameworks.find((f) => f.id === openId) || null

  // Esc 关闭弹层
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
            <h2>品牌框架</h2>
            <span className="en">Brand Frames</span>
          </div>
          <p className="fw-note">
            10 个消费电子品牌官网的版式骨架：主色、圆角、栅格跨度各不相同，内容一律留白占位。点开可切桌面/手机查看。
          </p>

          <div className="fw-grid">
            {brandFrameworks.map((f, i) => (
              <button className="fw-card" key={f.id} onClick={() => open(f.id)} type="button">
                <div className="fw-head">
                  <span className="fw-index">{String(i + 1).padStart(2, '0')}</span>
                  <span className="fw-type">{f.type}</span>
                </div>
                <div className="fw-name">
                  {f.brand}
                  <em>{f.en}</em>
                </div>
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
        <div className="fw-modal" role="dialog" aria-modal="true" aria-label={current.brand + ' 品牌框架'}>
          <div className="fw-modal-head">
            <div className="fw-modal-title">
              <b>{current.brand}</b>
              <span>{current.en} · {current.type}</span>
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
              title={current.brand + ' 框架预览'}
              srcDoc={current.html}
              sandbox="allow-scripts allow-same-origin"
            />
          </div>
        </div>
      )}
    </div>
  )
}
