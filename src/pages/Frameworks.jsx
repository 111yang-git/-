import { useEffect, useState } from 'react'
import { frameworks } from '../data/frameworks.js'

// 单行里的一个界面预览：与首页风格收录同款卡片（3:2 缩略 + 角标）
function FrameThumb({ item, variant, title, onClick }) {
  const phone = variant === 'phone'
  return (
    <button type="button" className="preview-card" onClick={() => onClick(item.id)}>
      <span className={'preview-thumb' + (phone ? ' phone' : '')}>
        {phone ? (
          <span className="phone-frame">
            <iframe title={item.name + ' ' + title + ' 缩略预览'} srcDoc={item.html} sandbox="" tabIndex={-1} aria-hidden="true" />
          </span>
        ) : (
          <iframe title={item.name + ' ' + title + ' 缩略预览'} srcDoc={item.html} sandbox="" tabIndex={-1} aria-hidden="true" />
        )}
        <span className="preview-badge ai">框架</span>
        <span className="preview-open">打开预览 →</span>
      </span>
      <span className="preview-cap">
        <b>{title}</b>
        <small>{item.name} · {item.use}</small>
      </span>
    </button>
  )
}

// 网页框架：与首页风格收录同样的行式展示（左标签 + 右侧界面预览），点开进入弹层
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
            10 套结构完全不同的页面骨架，每套都给出桌面首屏与窄屏视图两张实时预览，点开可看整页并切换视口。
          </p>

          <div className="style-list">
            <div className="style-list-head">
              <div>
                <h3>框架总览</h3>
                <p>共 {frameworks.length} 套骨架 · 桌面与窄屏双预览</p>
              </div>
              <span className="style-list-tip">点击界面预览即可打开</span>
            </div>

            {frameworks.map((f, i) => (
              <article className="style-block" key={f.id}>
                <div className="style-label">
                  <span className="style-index">{String(i + 1).padStart(2, '0')}</span>
                  <h3>{f.name}</h3>
                  <p>{f.note}</p>
                  <div className="style-meta">
                    <span>{f.use}</span>
                    <span>桌面 + 窄屏</span>
                  </div>
                  <button className="style-more fw-open-btn" type="button" onClick={() => open(f.id)}>
                    打开框架 →
                  </button>
                </div>

                <div className="preview-grid">
                  <FrameThumb item={f} title="桌面首屏" onClick={open} />
                  <FrameThumb item={f} variant="phone" title="窄屏视图" onClick={open} />
                  <button type="button" className="preview-card fw-cta" onClick={() => open(f.id)}>
                    <span className="preview-thumb fw-cta-thumb">
                      <span className="fw-cta-colors">
                        {f.colors.map((c, k) => <i key={k} style={{ background: c }} />)}
                      </span>
                      <span className="fw-cta-text">打开整页<br />可切桌面 / 手机</span>
                      <span className="preview-open">打开预览 →</span>
                    </span>
                    <span className="preview-cap">
                      <b>打开框架</b>
                      <small>{f.use}</small>
                    </span>
                  </button>
                </div>
              </article>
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
