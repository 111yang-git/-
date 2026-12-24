import { useEffect, useRef } from 'react'

// 参考页地址 → 域名（结果页来源标注用）
function hostOf(url) {
  try { return new URL(url).host } catch { return url }
}

// AI 工坊舞台区：按模式与阶段渲染引导/分析/流式过程/预览结果
export default function Stage({
  mode, stage, streamText, promptText, setPromptText, result, device, setDevice, feedback, setFeedback,
  errorMsg, status, elapsed, examples, refInfo, refSummary,
  onExample, onGenerate, onIterate, onRegenerate, onRetry, onDownload, onCopy, onOpenFull, onPublish, onAnalyze, onSwitchDescribe
}) {
  const codeRef = useRef(null)

  // 流式输出时自动滚动到底部
  useEffect(() => {
    if (codeRef.current) codeRef.current.scrollTop = codeRef.current.scrollHeight
  }, [streamText])

  // 空闲：描述生成的引导 + 示例
  if (stage === 'idle' && mode !== 'clone') {
    return (
      <section className="gen-stage">
        <div className="gen-idle">
          <div className="gen-idle-mark">AI</div>
          <h3>描述你的构想，生成一个网页</h3>
          <p>填写左侧构想与参数，AI 会先优化成结构化提示词，再流式生成完整的单文件网页，可预览、下载、继续修改或收录到画廊。</p>
          <ol className="gen-flow">
            <li><b>1</b>描述构想</li>
            <li><b>2</b>优化提示词</li>
            <li><b>3</b>生成与迭代</li>
          </ol>
          <div className="gen-examples">
            <span className="gen-ex-label">试试这些构想：</span>
            {examples.map((ex, i) => (
              <button key={i} className="gen-example" onClick={() => onExample(ex)}>{ex.idea}</button>
            ))}
          </div>
        </div>
      </section>
    )
  }

  // 空闲：参考克隆的引导
  if (stage === 'idle' && mode === 'clone') {
    return (
      <section className="gen-stage">
        <div className="gen-idle">
          <div className="gen-idle-mark clone">B</div>
          <h3>粘贴喜欢的网页，克隆它的风格</h3>
          <p>填入参考网址，AI 先抓取并分析它的配色、字体、板块结构与动效节奏，再结合你的补充描述，生成一个风格相似但内容全新的网页。</p>
          <ol className="gen-flow">
            <li><b>1</b>粘贴参考网址</li>
            <li><b>2</b>分析设计特征</li>
            <li><b>3</b>生成与迭代</li>
          </ol>
          <ul className="clone-notes">
            <li>只借鉴配色、版式与氛围，生成页会标注「风格参考自 xxx」。</li>
            <li>参考页禁止抓取时，可切换到「描述生成」仅用文字继续。</li>
          </ul>
        </div>
      </section>
    )
  }

  // 参考页分析中
  if (stage === 'analyzing') {
    return (
      <section className="gen-stage">
        <div className="gen-panel-head"><span className="gen-dot pulse" />正在抓取并分析参考页…</div>
        <div className="gen-progress"><div className="gen-progress-bar" /></div>
        <ol className="ref-steps">
          <li className="on">1 抓取页面结构</li>
          <li className="on">2 提取配色、字体与板块</li>
          <li>3 生成结构化提示词</li>
        </ol>
        <p className="ref-tip">通常几秒内完成；若页面禁止外部抓取，会提示降级方案。</p>
      </section>
    )
  }

  // 分析完成：设计特征 + 可编辑提示词
  if (stage === 'refReady' && mode === 'clone' && refInfo?.ok) {
    const feats = refInfo.features || {}
    const palette = feats.palette || []
    const fonts = feats.fonts || []
    const headings = feats.headings || []
    return (
      <section className="gen-stage">
        <div className="gen-panel-head">
          <span className="gen-dot" />设计特征已提取
          <small>{refInfo.title || refInfo.host} · {refInfo.host}</small>
        </div>
        <p className="ref-summary">{refSummary || refInfo.summary}</p>
        <div className="ref-feats">
          <div className="ref-feat">
            <span>配色</span>
            <div className="ref-colors">
              {palette.length === 0 && <em>未识别到颜色</em>}
              {palette.map((c) => (
                <span key={c} className="ref-color">
                  <i style={{ background: c }} />{c}
                </span>
              ))}
            </div>
          </div>
          <div className="ref-feat">
            <span>字体</span>
            <div>{fonts.length ? fonts.join('、') : '未识别到自定义字体'}</div>
          </div>
          <div className="ref-feat">
            <span>结构</span>
            <div>
              约 {feats.sections} 个板块 · 动效{feats.motion} · {feats.dark ? '深色主题' : '浅色主题'} · {feats.rounded ? '圆角' : '直角'}排版
            </div>
          </div>
          {headings.length > 0 && (
            <div className="ref-feat">
              <span>板块标题</span>
              <div className="ref-headings">
                {headings.map((h) => <em key={h}>{h}</em>)}
              </div>
            </div>
          )}
        </div>
        <div className="gen-panel-head" style={{ marginTop: 18 }}>
          结构化提示词 <small>可编辑，确认后生成</small>
        </div>
        <textarea className="gen-prompt-edit ref-prompt" value={promptText} onChange={(e) => setPromptText(e.target.value)} rows={12} />
        <div className="gen-panel-actions">
          <button className="btn btn-dark" onClick={onGenerate} disabled={!status?.configured || !promptText.trim()}>生成同风格网页</button>
          <button className="btn btn-ghost" onClick={onAnalyze}>重新分析</button>
        </div>
        {!status?.configured && (
          <p className="ref-tip">尚未配置密钥：设置环境变量 DEEPSEEK_API_KEY 后重启后端即可生成。</p>
        )}
      </section>
    )
  }

  // 优化中：流式提示词
  if (stage === 'optimizing') {
    return (
      <section className="gen-stage">
        <div className="gen-panel-head"><span className="gen-dot pulse" />正在优化提示词…</div>
        <pre className="gen-stream prompt">{streamText}<span className="caret" /></pre>
      </section>
    )
  }

  // 提示词就绪：可编辑
  if (stage === 'prompt') {
    return (
      <section className="gen-stage">
        <div className="gen-panel-head">优化后的提示词 <small>（可编辑，确认后生成）</small></div>
        <textarea className="gen-prompt-edit" value={promptText} onChange={(e) => setPromptText(e.target.value)} rows={12} />
        <div className="gen-panel-actions">
          <button className="btn btn-dark" onClick={onGenerate} disabled={!status?.configured}>生成网页</button>
          <button className="btn btn-ghost" onClick={onRetry}>重新优化</button>
        </div>
      </section>
    )
  }

  // 生成中：流式代码
  if (stage === 'generating') {
    return (
      <section className="gen-stage">
        <div className="gen-panel-head">
          <span className="gen-dot pulse" />正在生成网页… <small>{elapsed}s · {streamText.length} 字符</small>
        </div>
        <div className="gen-progress"><div className="gen-progress-bar" /></div>
        <pre className="gen-stream code" ref={codeRef}>{streamText}<span className="caret" /></pre>
      </section>
    )
  }

  // 错误态
  if (stage === 'error') {
    return (
      <section className="gen-stage">
        <div className="error-block">
          <div className="error-icon">!</div>
          <h3>{mode === 'clone' ? '参考分析或生成遇到问题' : '生成遇到问题'}</h3>
          <p>{errorMsg}</p>
          <div className="gen-panel-actions" style={{ justifyContent: 'center' }}>
            <button className="btn btn-dark" onClick={onRetry}>重试</button>
            {mode === 'clone' && onSwitchDescribe && (
              <button className="btn btn-ghost" onClick={onSwitchDescribe}>改用文字描述</button>
            )}
          </div>
        </div>
      </section>
    )
  }

  // 完成：预览 + 工具 + 迭代
  return (
    <section className="gen-stage">
      <div className="gen-result-bar">
        <div className="gen-result-left">
          <div className="seg">
            <button className={device === 'desktop' ? 'on' : ''} onClick={() => setDevice('desktop')}>桌面</button>
            <button className={device === 'mobile' ? 'on' : ''} onClick={() => setDevice('mobile')}>手机</button>
          </div>
          {result?.refUrl && (
            <a className="ref-badge" href={result.refUrl} target="_blank" rel="noopener noreferrer" title="风格参考来源">
              风格参考自 {hostOf(result.refUrl)}
            </a>
          )}
        </div>
        <div className="gen-result-actions">
          <button className="btn btn-dark btn-sm" onClick={onDownload}>下载 HTML</button>
          <button className="btn btn-ghost btn-sm" onClick={onCopy}>复制</button>
          <button className="btn btn-ghost btn-sm" onClick={onOpenFull}>新窗口</button>
          <button className="btn btn-ghost btn-sm" onClick={onRegenerate}>重新生成</button>
          <button className="btn btn-ghost btn-sm gen-publish" onClick={onPublish}>收录到画廊</button>
        </div>
      </div>
      <div className="gen-preview-stage">
        <div className={'preview-frame' + (device === 'mobile' ? ' mobile' : '')}>
          <iframe title="AI 生成结果" srcDoc={result?.html || ''} sandbox="allow-scripts" />
        </div>
      </div>
      {/* 继续修改 */}
      <div className="gen-iterate">
        <input value={feedback} onChange={(e) => setFeedback(e.target.value)} placeholder="想怎么改？例如：主色换成墨绿，首屏加一句标语…" aria-label="修改要求" onKeyDown={(e) => { if (e.key === 'Enter' && feedback.trim()) onIterate() }} />
        <button className="btn btn-dark" onClick={onIterate} disabled={!feedback.trim()}>继续修改</button>
      </div>
    </section>
  )
}
