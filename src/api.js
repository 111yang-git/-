// 后端 API 封装：统一错误处理，兼容后端重启期的空响应体
const BASE = '/api'

// 去掉空参数，避免向后端传 undefined
function clean(params) {
  return Object.fromEntries(Object.entries(params).filter(([, v]) => v !== '' && v != null))
}

async function request(path, options = {}) {
  const res = await fetch(BASE + path, {
    ...options,
    headers: options.body ? { 'Content-Type': 'application/json' } : undefined
  })
  if (!res.ok) {
    let msg = '请求失败（' + res.status + '）'
    try {
      const data = await res.json()
      if (data.error) msg = data.error
    } catch {}
    throw new Error(msg)
  }
  const text = await res.text()
  if (!text) return null // 代理空体容错
  return JSON.parse(text)
}

export const api = {
  // 公开
  categories: () => request('/categories'),
  sites: (params = {}) => request('/sites?' + new URLSearchParams(clean(params))),
  site: (id) => request('/sites/' + encodeURIComponent(id)),
  // 管理
  adminSites: (params = {}) => request('/admin/sites?' + new URLSearchParams(clean(params))),
  createSite: (s) => request('/admin/sites', { method: 'POST', body: JSON.stringify(s) }),
  updateSite: (id, s) => request('/admin/sites/' + encodeURIComponent(id), { method: 'PUT', body: JSON.stringify(s) }),
  setStatus: (id, status) => request('/admin/sites/' + encodeURIComponent(id) + '/status', { method: 'PATCH', body: JSON.stringify({ status }) }),
  deleteSite: (id) => request('/admin/sites/' + encodeURIComponent(id), { method: 'DELETE' }),
  restoreSite: (id) => request('/admin/sites/' + encodeURIComponent(id) + '/restore', { method: 'POST' }),
  // 封面上传（multipart，不设 JSON 头）
  upload: async (file) => {
    const fd = new FormData()
    fd.append('file', file)
    const res = await fetch(BASE + '/admin/upload', { method: 'POST', body: fd })
    if (!res.ok) {
      let msg = '上传失败'
      try { const d = await res.json(); if (d.error) msg = d.error } catch {}
      throw new Error(msg)
    }
    return res.json()
  },
  // AI
  aiStatus: () => request('/ai/status'),
  aiHistory: () => request('/ai/history'),
  aiHistoryItem: (id) => request('/ai/history/' + id),
  aiDeleteHistory: (id) => request('/ai/history/' + id, { method: 'DELETE' }),
  // 参考克隆：抓取参考页 + 抽取设计特征（可中断）
  aiReference: (payload, signal) => request('/ai/reference', { method: 'POST', body: JSON.stringify(payload), signal })
}

// SSE 流式调用（POST + fetch reader 解析）：delta 原始文本、done/error 为 JSON
// data 多行按 SSE 规范以换行拼接，保留 HTML 源码换行
export async function streamAi(path, body, { onDelta, onDone, onError, signal }) {
  const res = await fetch(BASE + path, {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify(body),
    signal
  })
  if (!res.ok) {
    let msg = '请求失败（' + res.status + '）'
    try { const d = await res.json(); if (d.error) msg = d.error } catch {}
    throw new Error(msg)
  }
  const reader = res.body.getReader()
  const decoder = new TextDecoder()
  let buf = ''
  while (true) {
    const { done, value } = await reader.read()
    if (done) break
    buf += decoder.decode(value, { stream: true })
    let idx
    while ((idx = buf.indexOf('\n\n')) >= 0) {
      const raw = buf.slice(0, idx)
      buf = buf.slice(idx + 2)
      let event = 'message'
      const dataLines = []
      for (const line of raw.split('\n')) {
        if (line.startsWith('event:')) event = line.slice(6).trim()
        else if (line.startsWith('data:')) dataLines.push(line.slice(5).replace(/^ /, ''))
      }
      const data = dataLines.join('\n')
      if (event === 'delta') onDelta(data)
      else if (event === 'done') onDone(JSON.parse(data))
      else if (event === 'error') onError(JSON.parse(data).message || '生成失败')
    }
  }
}
