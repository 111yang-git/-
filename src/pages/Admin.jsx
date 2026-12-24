import { useCallback, useEffect, useMemo, useRef, useState } from 'react'
import { api } from '../api.js'
import { useData } from '../store.jsx'
import SiteDrawer from '../components/SiteDrawer.jsx'
import Toasts from '../components/Toasts.jsx'

// 收录管理后台：搜索/筛选/排序 + 新增/编辑抽屉 + 上下架 + 批量操作 + 删除撤销
export default function Admin() {
  const { categories, refresh: refreshPublic } = useData()
  const [list, setList] = useState([])
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState(null)
  const [q, setQ] = useState('')
  const [categoryId, setCategoryId] = useState('')
  const [type, setType] = useState('')
  const [status, setStatus] = useState('')
  const [sort, setSort] = useState('newest')
  const [selected, setSelected] = useState(new Set())
  const [drawer, setDrawer] = useState({ open: false, site: null })
  const [toasts, setToasts] = useState([])
  const toastSeq = useRef(0)

  // 提示条（带动作的停留更久）
  const pushToast = useCallback((msg, kind = 'info', action = null) => {
    const id = ++toastSeq.current
    setToasts((t) => [...t, { id, msg, kind, action }])
    setTimeout(() => setToasts((t) => t.filter((x) => x.id !== id)), action ? 6000 : 4000)
  }, [])
  const dismissToast = (id) => setToasts((t) => t.filter((x) => x.id !== id))

  // 加载管理列表
  const load = useCallback(async () => {
    setLoading(true)
    setError(null)
    try {
      const data = await api.adminSites({ q, categoryId, type, status, sort })
      setList(data || [])
      setSelected(new Set())
    } catch (e) {
      setError(e.message)
    } finally {
      setLoading(false)
    }
  }, [q, categoryId, type, status, sort])

  // 搜索防抖，筛选即时
  useEffect(() => {
    const t = setTimeout(load, q ? 300 : 0)
    return () => clearTimeout(t)
  }, [load, q])

  const catName = (id) => categories.find((c) => c.id === id)?.name || id

  // 上架/下架：乐观更新，失败回滚
  const toggleStatus = async (site) => {
    const next = site.status === 1 ? 0 : 1
    setList((l) => l.map((s) => (s.id === site.id ? { ...s, status: next } : s)))
    try {
      await api.setStatus(site.id, next)
      pushToast((next === 1 ? '已上架：' : '已下架：') + site.name, 'success')
      refreshPublic()
    } catch (e) {
      setList((l) => l.map((s) => (s.id === site.id ? { ...s, status: site.status } : s)))
      pushToast('操作失败：' + e.message, 'error')
    }
  }

  // 删除：软删除 + 撤销
  const removeSites = async (sites) => {
    const ids = sites.map((s) => s.id)
    setList((l) => l.filter((s) => !ids.includes(s.id)))
    setSelected(new Set())
    try {
      await Promise.all(ids.map((id) => api.deleteSite(id)))
      refreshPublic()
      pushToast('已删除 ' + ids.length + ' 条收录', 'info', {
        label: '撤销',
        run: async () => {
          try {
            await Promise.all(ids.map((id) => api.restoreSite(id)))
            await load()
            refreshPublic()
            pushToast('已恢复删除的收录', 'success')
          } catch (e) {
            pushToast('恢复失败：' + e.message, 'error')
          }
        }
      })
    } catch (e) {
      pushToast('删除失败：' + e.message, 'error')
      load()
    }
  }

  // 批量上下架
  const bulkStatus = async (next) => {
    const ids = [...selected]
    try {
      await Promise.all(ids.map((id) => api.setStatus(id, next)))
      pushToast('已批量' + (next === 1 ? '上架' : '下架') + ' ' + ids.length + ' 条', 'success')
      setSelected(new Set())
      await load()
      refreshPublic()
    } catch (e) {
      pushToast('操作失败：' + e.message, 'error')
      load()
    }
  }

  // 抽屉保存完成
  const onSaved = async (saved, isNew) => {
    setDrawer({ open: false, site: null })
    pushToast((isNew ? '已新增：' : '已保存：') + saved.name, 'success')
    await load()
    refreshPublic()
  }

  const allChecked = list.length > 0 && list.every((s) => selected.has(s.id))
  const toggleAll = () => setSelected(allChecked ? new Set() : new Set(list.map((s) => s.id)))
  const toggleOne = (id) => setSelected((prev) => {
    const n = new Set(prev)
    n.has(id) ? n.delete(id) : n.add(id)
    return n
  })

  const stats = useMemo(() => ({
    total: list.length,
    on: list.filter((s) => s.status === 1).length,
    off: list.filter((s) => s.status === 0).length
  }), [list])

  return (
    <div className="page-enter">
      <div className="container admin-top">
        <div className="admin-head">
          <div>
            <div className="section-head" style={{ marginBottom: 6 }}>
              <h2>收录管理</h2>
              <span className="en">Admin</span>
            </div>
            <p className="admin-stats">
              当前 <b>{stats.total}</b> 条 · 上架 <b>{stats.on}</b> · 下架 <b>{stats.off}</b>
            </p>
          </div>
          <button className="btn btn-dark" onClick={() => setDrawer({ open: true, site: null })}>＋ 新增收录</button>
        </div>

        {/* 工具条：搜索 + 筛选 + 排序 */}
        <div className="admin-toolbar">
          <input className="admin-search" type="search" value={q} onChange={(e) => setQ(e.target.value)} placeholder="搜索名称 / 简介 / 标签…" aria-label="搜索收录" />
          <select value={categoryId} onChange={(e) => setCategoryId(e.target.value)} aria-label="按分类筛选">
            <option value="">全部分类</option>
            {categories.map((c) => <option key={c.id} value={c.id}>{c.name}</option>)}
          </select>
          <select value={type} onChange={(e) => setType(e.target.value)} aria-label="按类型筛选">
            <option value="">全部类型</option>
            <option value="external">外部网页</option>
            <option value="ai">AI 示例</option>
          </select>
          <select value={status} onChange={(e) => setStatus(e.target.value)} aria-label="按状态筛选">
            <option value="">全部状态</option>
            <option value="1">已上架</option>
            <option value="0">已下架</option>
          </select>
          <select value={sort} onChange={(e) => setSort(e.target.value)} aria-label="排序">
            <option value="newest">最新收录</option>
            <option value="name">按名称</option>
            <option value="category">按分类</option>
          </select>
        </div>

        {/* 批量操作条 */}
        {selected.size > 0 && (
          <div className="bulk-bar">
            <span>已选 <b>{selected.size}</b> 条</span>
            <button className="btn btn-ghost btn-sm" onClick={() => bulkStatus(1)}>批量上架</button>
            <button className="btn btn-ghost btn-sm" onClick={() => bulkStatus(0)}>批量下架</button>
            <button className="btn btn-danger btn-sm" onClick={() => removeSites(list.filter((s) => selected.has(s.id)))}>批量删除</button>
            <button className="btn btn-ghost btn-sm" onClick={() => setSelected(new Set())}>取消选择</button>
          </div>
        )}
      </div>

      <div className="container">
        {loading ? (
          <div className="admin-table-wrap">
            {Array.from({ length: 6 }).map((_, i) => <div key={i} className="skeleton-row shimmer" />)}
          </div>
        ) : error ? (
          <div className="error-block">
            <div className="error-icon">!</div>
            <h3>无法加载管理数据</h3>
            <p>{error}</p>
            <button className="btn btn-dark" onClick={load}>重试</button>
          </div>
        ) : list.length === 0 ? (
          <div className="empty">
            暂无符合条件的收录。<br />
            <button className="btn btn-dark btn-sm" style={{ marginTop: 16 }} onClick={() => setDrawer({ open: true, site: null })}>新增第一条收录</button>
          </div>
        ) : (
          <div className="admin-table-wrap">
            <table className="admin-table">
              <thead>
                <tr>
                  <th className="col-check"><input type="checkbox" checked={allChecked} onChange={toggleAll} aria-label="全选" /></th>
                  <th>收录项</th>
                  <th>分类</th>
                  <th>类型</th>
                  <th className="col-tags">标签</th>
                  <th>状态</th>
                  <th className="col-time">更新时间</th>
                  <th>操作</th>
                </tr>
              </thead>
              <tbody>
                {list.map((s) => (
                  <tr key={s.id} className={selected.has(s.id) ? 'selected' : ''}>
                    <td className="col-check"><input type="checkbox" checked={selected.has(s.id)} onChange={() => toggleOne(s.id)} aria-label={'选择 ' + s.name} /></td>
                    <td>
                      <div className="cell-site">
                        <span className="cell-cover" style={s.coverUrl ? {} : { background: 'linear-gradient(135deg,#eee,#ddd)' }}>
                          {s.coverUrl ? <img src={s.coverUrl} alt="" /> : (s.name || '?')[0]}
                        </span>
                        <span className="cell-text">
                          <b>{s.name}</b>
                          <small>{s.desc}</small>
                        </span>
                      </div>
                    </td>
                    <td><span className="tag">{catName(s.categoryId)}</span></td>
                    <td><span className={'type-badge' + (s.type === 'ai' ? ' ai' : '')}>{s.type === 'ai' ? 'AI' : '外部'}</span></td>
                    <td className="col-tags">{(s.tags || []).slice(0, 2).map((t) => <span key={t} className="tag">{t}</span>)}</td>
                    <td>
                      <button className={'mini-switch' + (s.status === 1 ? ' on' : '')} role="switch" aria-checked={s.status === 1} aria-label="上架状态" onClick={() => toggleStatus(s)}>
                        <span className="knob" />
                      </button>
                    </td>
                    <td className="col-time"><small>{(s.updatedAt || '').slice(0, 16)}</small></td>
                    <td>
                      <div className="row-actions">
                        <button className="btn btn-ghost btn-sm" onClick={() => setDrawer({ open: true, site: s })}>编辑</button>
                        <button className="btn btn-danger btn-sm" onClick={() => removeSites([s])}>删除</button>
                      </div>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        )}
      </div>

      <SiteDrawer
        open={drawer.open}
        site={drawer.site}
        categories={categories}
        onClose={() => setDrawer({ open: false, site: null })}
        onSaved={onSaved}
        pushToast={pushToast}
      />
      <Toasts items={toasts} onDismiss={dismissToast} />
    </div>
  )
}
