import { createContext, useCallback, useContext, useEffect, useState } from 'react'
import { api } from './api.js'

// 全局数据上下文：分类 + 公开收录项，统一从后端加载（数据库为唯一数据源）
const DataContext = createContext(null)

export function DataProvider({ children }) {
  const [categories, setCategories] = useState([])
  const [sites, setSites] = useState([])
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState(null)

  // 加载/刷新全部公开数据
  const refresh = useCallback(async () => {
    setLoading(true)
    setError(null)
    try {
      const [cats, list] = await Promise.all([api.categories(), api.sites()])
      setCategories(cats || [])
      setSites(list || [])
    } catch (e) {
      setError(e.message || '无法连接后端服务')
    } finally {
      setLoading(false)
    }
  }, [])

  useEffect(() => { refresh() }, [refresh])

  const value = {
    categories, sites, loading, error, refresh,
    getCategory: (id) => categories.find((c) => c.id === id),
    getSite: (id) => sites.find((s) => s.id === id)
  }
  return <DataContext.Provider value={value}>{children}</DataContext.Provider>
}

export function useData() {
  return useContext(DataContext)
}
