import { useEffect, useRef, useState } from 'react'
import { api } from '../api.js'
import { aiSamples } from '../data/sites.js'

// 收录编辑抽屉：新增/编辑表单 + 封面上传 + 内置示例填充
const EMPTY = { type: 'external', name: '', categoryId: 'minimal', desc: '', url: '', tagsText: '', coverUrl: '', html: '', status: 1 }

export default function SiteDrawer({ open, site, prefill, categories, onClose, onSaved, pushToast }) {
  const [form, setForm] = useState(EMPTY)
  const [saving, setSaving] = useState(false)
  const [uploading, setUploading] = useState(false)
  const [err, setErr] = useState('')
  const fileRef = useRef(null)
  const isNew = !site

  // 打开时初始化表单（site=编辑，prefill=带内容的新建）
  useEffect(() => {
    if (open) {
      setErr('')
      const init = site || prefill
      setForm(init
        ? { type: init.type || 'external', name: init.name || '', categoryId: init.categoryId || categories[0]?.id || 'minimal', desc: init.desc || '', url: init.url || '', tagsText: (init.tags || []).join(', '), coverUrl: init.coverUrl || '', html: init.html || '', status: init.status ?? 1 }
        : { ...EMPTY, categoryId: categories[0]?.id || 'minimal' })
    }
  }, [open, site, prefill, categories])

  // Esc 关闭
  useEffect(() => {
    if (!open) return
    const onKey = (e) => { if (e.key === 'Escape') onClose() }
    window.addEventListener('keydown', onKey)
    return () => window.removeEventListener('keydown', onKey)
  }, [open, onClose])

  if (!open) return null
  const set = (k, v) => setForm((f) => ({ ...f, [k]: v }))

  // 上传封面
  const upload = async (file) => {
    if (!file) return
    setUploading(true)
    try {
      const { url } = await api.upload(file)
      set('coverUrl', url)
      pushToast('封面已上传', 'success')
    } catch (e) {
      pushToast(e.message, 'error')
    } finally {
      setUploading(false)
    }
  }

  // 用内置示例快速填充 AI 模板
  const fillBuiltin = (id) => {
    const s = aiSamples.find((x) => x.id === id)
    if (!s) return
    setForm((f) => ({ ...f, type: 'ai', name: s.title, desc: s.desc, html: s.html, categoryId: s.categoryId }))
  }

  // 保存
  const save = async () => {
    setErr('')
    if (!form.name.trim()) { setErr('请填写名称'); return }
    if (form.type === 'external' && !form.url.trim()) { setErr('外部网页请填写链接'); return }
    const payload = {
      type: form.type, name: form.name.trim(), categoryId: form.categoryId,
      desc: form.desc, url: form.url, coverUrl: form.coverUrl,
      tags: form.tagsText.split(/[,，]/).map((t) => t.trim()).filter(Boolean),
      html: form.type === 'ai' ? form.html : null, status: form.status
    }
    setSaving(true)
    try {
      const saved = isNew ? await api.createSite(payload) : await api.updateSite(site.id, payload)
      onSaved(saved, isNew)
    } catch (e) {
      setErr(e.message)
    } finally {
      setSaving(false)
    }
  }

  return (
    <div className="drawer-overlay" onClick={onClose}>
      <aside className="drawer" onClick={(e) => e.stopPropagation()} role="dialog" aria-label={isNew ? '新增收录' : '编辑收录'}>
        <div className="drawer-head">
          <h2>{isNew ? '新增收录' : '编辑收录'}</h2>
          <button className="drawer-close" onClick={onClose} aria-label="关闭">×</button>
        </div>

        <div className="drawer-body">
          {/* 类型 */}
          <div className="field">
            <label>类型</label>
            <div className="seg">
              <button className={form.type === 'external' ? 'on' : ''} onClick={() => set('type', 'external')}>外部网页</button>
              <button className={form.type === 'ai' ? 'on' : ''} onClick={() => set('type', 'ai')}>AI 示例</button>
            </div>
          </div>

          <div className="field">
            <label htmlFor="f-name">名称 *</label>
            <input id="f-name" value={form.name} onChange={(e) => set('name', e.target.value)} placeholder={form.type === 'ai' ? '示例标题' : '网站名称'} />
          </div>

          <div className="field">
            <label htmlFor="f-cat">所属分类</label>
            <select id="f-cat" value={form.categoryId} onChange={(e) => set('categoryId', e.target.value)}>
              {categories.map((c) => <option key={c.id} value={c.id}>{c.name}</option>)}
            </select>
          </div>

          <div className="field">
            <label htmlFor="f-desc">简介</label>
            <textarea id="f-desc" rows={2} value={form.desc} onChange={(e) => set('desc', e.target.value)} placeholder="一句话介绍这个网页的风格特点" />
          </div>

          {form.type === 'external' ? (
            <div className="field">
              <label htmlFor="f-url">外部链接 *</label>
              <input id="f-url" value={form.url} onChange={(e) => set('url', e.target.value)} placeholder="https://…" />
            </div>
          ) : (
            <>
              <div className="field">
                <label htmlFor="f-builtin">从内置示例填充</label>
                <select id="f-builtin" value="" onChange={(e) => fillBuiltin(e.target.value)}>
                  <option value="">选择一个内置模板…</option>
                  {aiSamples.map((s) => <option key={s.id} value={s.id}>{s.title}</option>)}
                </select>
              </div>
              <div className="field">
                <label htmlFor="f-html">单文件 HTML 源码</label>
                <textarea id="f-html" className="code" rows={10} value={form.html} onChange={(e) => set('html', e.target.value)} placeholder="<!doctype html>…" />
              </div>
            </>
          )}

          <div className="field">
            <label htmlFor="f-tags">标签（逗号分隔）</label>
            <input id="f-tags" value={form.tagsText} onChange={(e) => set('tagsText', e.target.value)} placeholder="日式, 留白" />
          </div>

          {/* 封面上传 */}
          <div className="field">
            <label>封面截图</label>
            <div className="cover-edit">
              <div className="cover-preview">
                {form.coverUrl
                  ? <img src={form.coverUrl} alt="封面预览" />
                  : <span className="cover-placeholder">{(form.name || '预')[0]}</span>}
              </div>
              <div className="cover-btns">
                <button className="btn btn-ghost btn-sm" disabled={uploading} onClick={() => fileRef.current?.click()}>
                  {uploading ? '上传中…' : '上传截图'}
                </button>
                {form.coverUrl && (
                  <button className="btn btn-ghost btn-sm" onClick={() => set('coverUrl', '')}>移除</button>
                )}
                <input ref={fileRef} type="file" accept="image/*" hidden onChange={(e) => { upload(e.target.files?.[0]); e.target.value = '' }} />
              </div>
            </div>
          </div>

          {/* 上架状态 */}
          <div className="field row">
            <label htmlFor="f-status">上架展示</label>
            <input id="f-status" type="checkbox" className="switch" checked={form.status === 1} onChange={(e) => set('status', e.target.checked ? 1 : 0)} />
          </div>

          {err && <div className="form-error">{err}</div>}
        </div>

        <div className="drawer-foot">
          <button className="btn btn-ghost" onClick={onClose}>取消</button>
          <button className="btn btn-dark" disabled={saving} onClick={save}>{saving ? '保存中…' : '保存'}</button>
        </div>
      </aside>
    </div>
  )
}
