import { useCallback, useEffect, useRef, useState } from 'react'
import { api, streamAi } from '../api.js'
import { useData } from '../store.jsx'
import ControlPanel from '../components/ControlPanel.jsx'
import ClonePanel from '../components/ClonePanel.jsx'
import Stage from '../components/Stage.jsx'
import SiteDrawer from '../components/SiteDrawer.jsx'
import Toasts from '../components/Toasts.jsx'
import '../styles/generate.css'

// 默认参数
const DEFAULTS = { idea: '', pageType: '落地页', style: 'any', color: '#ff5a36', sections: 4, motion: '轻微', dark: false, lang: '中文' }

// 参考页地址 → 域名
function hostOf(url) {
  try { return new URL(url).host } catch { return url }
}

// 灵感示例（点击填充）
export const EXAMPLES = [
  { idea: '为一个独立设计师做极简作品集首页，大量留白，展示 4 个代表作品', pageType: '作品集', style: 'minimal', color: '#1b1d21', sections: 4, motion: '轻微', dark: false, lang: '中文' },
  { idea: '一款 AI 笔记工具的落地页，深色科技感，突出实时同步与隐私安全', pageType: '落地页', style: 'tech', color: '#3b82f6', sections: 5, motion: '丰富', dark: true, lang: '中文' },
  { idea: '一家猫咪主题咖啡店的可爱主页，粉嫩配色，展示菜单和门店信息', pageType: '落地页', style: 'cute', color: '#ff9db8', sections: 4, motion: '轻微', dark: false, lang: '中文' }
]

// AI 生成工坊：描述生成（用法 A）+ 参考克隆（用法 B），共用预览/迭代/收录
export default function Generate() {
  const { categories, refresh: refreshPublic } = useData()
  const [mode, setMode] = useState('describe') // describe | clone
  const [params, setParams] = useState(DEFAULTS)
  const [status, setStatus] = useState(null)
  // idle|analyzing|refReady|optimizing|prompt|generating|done|error
  const [stage, setStage] = useState('idle')
  const [streamText, setStreamText] = useState('')
  const [promptText, setPromptText] = useState('')
  const [result, setResult] = useState(null) // {html,id,refUrl}
  const [errorMsg, setErrorMsg] = useState('')
  const [autoGen, setAutoGen] = useState(true)
  const [feedback, setFeedback] = useState('')
  const [device, setDevice] = useState('desktop')
  const [elapsed, setElapsed] = useState(0)
  const [history, setHistory] = useState([])
  const [historyOpen, setHistoryOpen] = useState(false)
  const [publishOpen, setPublishOpen] = useState(false)
  const [toasts, setToasts] = useState([])
  // 参考克隆（用法 B）
  const [refUrl, setRefUrl] = useState('')
  const [supplement, setSupplement] = useState('')
  const [refInfo, setRefInfo] = useState(null)
  const [refError, setRefError] = useState('')
  const toastSeq = useRef(0)
  const abortRef = useRef(null)

  const setParam = (k, v) => setParams((p) => ({ ...p, [k]: v }))

  const pushToast = useCallback((msg, kind = 'info') => {
    const id = ++toastSeq.current
    setToasts((t) => [...t, { id, msg, kind }])
    setTimeout(() => setToasts((t) => t.filter((x) => x.id !== id)), 4000)
  }, [])

  // 加载配置状态与历史
  const loadHistory = useCallback(async () => {
    try { setHistory(await api.aiHistory()) } catch {}
  }, [])
  useEffect(() => {
    api.aiStatus().then(setStatus).catch(() => setStatus({ configured: false, model: 'deepseek-flash', mock: false }))
    loadHistory()
  }, [loadHistory])

  // 生成计时
  useEffect(() => {
    if (stage !== 'generating') return
    setElapsed(0)
    const t = setInterval(() => setElapsed((e) => e + 1), 1000)
    return () => clearInterval(t)
  }, [stage])

  // 切换用法：中断当前流程并回到稳定状态
  const switchMode = (m) => {
    if (m === mode) return
    abortRef.current?.abort()
    setMode(m)
    setStage(result ? 'done' : 'idle')
    setStreamText(''); setErrorMsg(''); setFeedback(''); setRefError('')
  }

  // 优化提示词（用法 A）
  const startOptimize = async () => {
    if (!params.idea.trim()) { pushToast('先描述一下你想要的网页', 'error'); return }
    setStage('optimizing'); setStreamText(''); setErrorMsg('')
    abortRef.current = new AbortController()
    try {
      await streamAi('/ai/optimize', params, {
        signal: abortRef.current.signal,
        onDelta: (c) => setStreamText((t) => t + c),
        onDone: ({ text }) => {
          setPromptText(text)
          if (autoGen) startGenerate(text)
          else setStage('prompt')
        },
        onError: (m) => { setErrorMsg(m); setStage('error') }
      })
    } catch (e) {
      if (e.name !== 'AbortError') { setErrorMsg(e.message); setStage('error') }
    }
  }

  // 分析参考页（用法 B）：抓取 + 抽取设计特征 + 生成提示词
  const analyzeRef = async () => {
    const url = refUrl.trim()
    if (!url) { pushToast('先粘贴一个参考网页地址', 'error'); return }
    setStage('analyzing'); setErrorMsg(''); setRefError(''); setStreamText('')
    abortRef.current = new AbortController()
    try {
      const res = await api.aiReference({
        url, idea: supplement, pageType: params.pageType,
        sections: params.sections, motion: params.motion, lang: params.lang
      }, abortRef.current.signal)
      if (!res || !res.ok) {
        const reason = res?.reason || '参考页分析失败'
        setRefInfo(null); setRefError(reason); setErrorMsg(reason); setStage('error')
        return
      }
      setRefInfo(res)
      setPromptText(res.prompt || '')
      setStage('refReady')
      pushToast('已提取参考页设计特征', 'success')
    } catch (e) {
      if (e.name === 'AbortError') return
      setRefError(e.message); setErrorMsg(e.message); setStage('error')
    }
  }

  // 生成网页（可基于上一版迭代；参考克隆会带上来源网址）
  const startGenerate = async (prompt, previousHtml = null, fb = null) => {
    const attachRef = previousHtml ? (result?.refUrl || null) : (mode === 'clone' && refInfo?.ok ? refInfo.url : null)
    const body = { ...params, prompt, previousHtml, feedback: fb }
    if (attachRef) {
      body.refUrl = attachRef
      body.idea = supplement.trim() || ('参考克隆自 ' + hostOf(attachRef))
    }
    setStage('generating'); setStreamText(''); setErrorMsg('')
    abortRef.current = new AbortController()
    try {
      await streamAi('/ai/generate', body, {
        signal: abortRef.current.signal,
        onDelta: (c) => setStreamText((t) => t + c),
        onDone: ({ text, id }) => {
          setResult({ html: text, id, refUrl: attachRef })
          setStage('done')
          setFeedback('')
          loadHistory()
        },
        onError: (m) => { setErrorMsg(m); setStage('error') }
      })
    } catch (e) {
      if (e.name !== 'AbortError') { setErrorMsg(e.message); setStage('error') }
    }
  }

  const stop = () => {
    abortRef.current?.abort()
    if (stage === 'analyzing') { setStage('idle'); pushToast('已停止分析', 'info'); return }
    setStage(promptText ? (mode === 'clone' ? 'refReady' : 'prompt') : 'idle')
    pushToast('已停止生成', 'info')
  }

  const randomize = () => {
    const ex = EXAMPLES[Math.floor(Math.random() * EXAMPLES.length)]
    const colors = ['#ff5a36', '#3b82f6', '#f2a93b', '#ff9db8', '#3f9d63', '#8b5cf6']
    setParams({ ...ex, color: colors[Math.floor(Math.random() * colors.length)], sections: 3 + Math.floor(Math.random() * 4) })
    pushToast('已随机填充灵感', 'success')
  }

  // 重置：描述模式清空参数，克隆模式清空参考与分析结果
  const reset = () => {
    abortRef.current?.abort()
    setStage('idle'); setResult(null); setPromptText(''); setStreamText(''); setFeedback(''); setErrorMsg('')
    if (mode === 'clone') {
      setRefUrl(''); setSupplement(''); setRefInfo(null); setRefError('')
      setParams((p) => ({ ...DEFAULTS, pageType: p.pageType }))
    } else {
      setParams(DEFAULTS)
    }
  }

  // 载入历史记录（自动识别是否参考克隆）
  const loadItem = async (id) => {
    try {
      const item = await api.aiHistoryItem(id)
      setResult({ html: item.html, id: item.id, refUrl: item.refUrl || null })
      setPromptText(item.prompt || '')
      if (item.refUrl) {
        setMode('clone'); setRefUrl(item.refUrl); setSupplement(item.idea || '')
        setRefInfo({ ok: true, url: item.refUrl, host: hostOf(item.refUrl), title: '', features: {} })
      } else {
        setMode('describe')
        setParams((p) => ({ ...p, idea: item.idea || p.idea }))
      }
      setStage('done'); setHistoryOpen(false)
    } catch (e) { pushToast(e.message, 'error') }
  }

  const removeItem = async (id) => {
    try {
      await api.aiDeleteHistory(id)
      setHistory((h) => h.filter((x) => x.id !== id))
      pushToast('已删除记录', 'info')
    } catch (e) { pushToast(e.message, 'error') }
  }

  // 下载 / 复制 / 新窗口
  const download = () => {
    const blob = new Blob([result.html], { type: 'text/html;charset=utf-8' })
    const url = URL.createObjectURL(blob)
    const a = document.createElement('a'); a.href = url; a.download = 'ai-page-' + (result.id || 'demo') + '.html'; a.click()
    URL.revokeObjectURL(url)
  }
  const copy = async () => {
    try { await navigator.clipboard.writeText(result.html); pushToast('源码已复制', 'success') }
    catch { pushToast('复制失败，请手动选择', 'error') }
  }
  const openFull = () => {
    const blob = new Blob([result.html], { type: 'text/html;charset=utf-8' })
    window.open(URL.createObjectURL(blob), '_blank', 'noopener')
  }

  const busy = stage === 'optimizing' || stage === 'generating' || stage === 'analyzing'
  // 收录时的默认名称：参考克隆优先用补充描述
  const nameSource = result?.refUrl ? (supplement.trim() || params.idea.trim()) : params.idea.trim()
  const publishPrefill = result ? {
    type: 'ai', name: (nameSource.slice(0, 24) || 'AI 生成页面'),
    desc: result.refUrl ? 'AI 生成 · 风格参考自 ' + hostOf(result.refUrl)
      : 'AI 生成 · ' + (categories.find((c) => c.id === params.style)?.name || '自定义风格'),
    html: result.html, categoryId: params.style !== 'any' ? params.style : 'minimal', status: 1
  } : null

  return (
    <div className="page-enter gen-page">
      <div className="container gen-head">
        <div className="section-head" style={{ marginBottom: 4 }}>
          <h2>AI 生成工坊</h2>
          <span className="en">Generate</span>
        </div>
        <div className="gen-head-right">
          {status && (
            <span className={'ai-status' + (status.configured ? ' ok' : ' off')}>
              {status.configured ? (status.mock ? '测试流模式' : '已连接 ' + status.model) : '未配置密钥'}
            </span>
          )}
          <button className="btn btn-ghost btn-sm" onClick={() => { setHistoryOpen((o) => !o); loadHistory() }}>
            生成记录{history.length ? ' · ' + history.length : ''}
          </button>
        </div>
      </div>

      {/* 两种用法切换 */}
      <div className="container">
        <div className="gen-modes" role="tablist" aria-label="生成方式">
          <button role="tab" aria-selected={mode === 'describe'} className={'gen-mode' + (mode === 'describe' ? ' on' : '')} onClick={() => switchMode('describe')}>
            <b>描述生成</b><small>用法 A · 把构想变成网页</small>
          </button>
          <button role="tab" aria-selected={mode === 'clone'} className={'gen-mode' + (mode === 'clone' ? ' on' : '')} onClick={() => switchMode('clone')}>
            <b>参考克隆</b><small>用法 B · 克隆参考网页的风格</small>
          </button>
        </div>
      </div>

      <div className="container gen-workspace">
        {mode === 'clone' ? (
          <ClonePanel
            refUrl={refUrl} setRefUrl={setRefUrl} supplement={supplement} setSupplement={setSupplement}
            refInfo={refInfo} refError={refError} params={params} setParam={setParam}
            status={status} stage={stage} busy={busy}
            onAnalyze={analyzeRef} onGenerate={() => startGenerate(promptText)} onStop={stop} onReset={reset}
          />
        ) : (
          <ControlPanel
            params={params} setParam={setParam} categories={categories} status={status}
            stage={stage} busy={busy} autoGen={autoGen} setAutoGen={setAutoGen}
            onOptimize={startOptimize} onGenerate={() => startGenerate(promptText)} onStop={stop}
            onRandom={randomize} onReset={reset}
          />
        )}
        <Stage
          mode={mode} stage={stage} streamText={streamText} promptText={promptText} setPromptText={setPromptText}
          result={result} device={device} setDevice={setDevice} feedback={feedback} setFeedback={setFeedback}
          errorMsg={errorMsg} status={status} elapsed={elapsed} examples={EXAMPLES}
          refInfo={refInfo} refSummary={refInfo?.summary}
          onExample={(ex) => { setParams(ex); pushToast('已填充示例构想', 'success') }}
          onGenerate={() => startGenerate(promptText)} onIterate={() => startGenerate(promptText, result?.html, feedback)}
          onRegenerate={() => startGenerate(promptText)} onRetry={mode === 'clone' ? analyzeRef : startOptimize}
          onAnalyze={analyzeRef} onSwitchDescribe={() => switchMode('describe')}
          onDownload={download} onCopy={copy} onOpenFull={openFull} onPublish={() => setPublishOpen(true)}
        />
      </div>

      {/* 历史记录面板 */}
      {historyOpen && (
        <div className="container">
          <div className="gen-history">
            <div className="section-head"><h2 style={{ fontSize: 22 }}>生成记录</h2><span className="en">History</span></div>
            {history.length === 0 ? (
              <div className="empty" style={{ padding: 24 }}>还没有生成记录</div>
            ) : (
              <ul>
                {history.map((h) => (
                  <li key={h.id}>
                    <button className="hist-load" onClick={() => loadItem(h.id)}>
                      <b>
                        {h.idea || '（无描述）'}
                        {h.refUrl && <span className="hist-badge">克隆</span>}
                      </b>
                      <small>{h.refUrl ? hostOf(h.refUrl) + ' · ' : ''}{h.createdAt}</small>
                    </button>
                    <button className="btn btn-danger btn-sm" onClick={() => removeItem(h.id)}>删除</button>
                  </li>
                ))}
              </ul>
            )}
          </div>
        </div>
      )}

      {/* 收录到画廊（复用编辑抽屉，预填生成结果） */}
      <SiteDrawer
        open={publishOpen} site={null} prefill={publishPrefill} categories={categories}
        onClose={() => setPublishOpen(false)}
        onSaved={(saved) => { setPublishOpen(false); pushToast('已收录到画廊：' + saved.name, 'success'); refreshPublic() }}
        pushToast={pushToast}
      />
      <Toasts items={toasts} onDismiss={(id) => setToasts((t) => t.filter((x) => x.id !== id))} />
    </div>
  )
}
