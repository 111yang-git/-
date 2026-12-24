import { useData } from '../store.jsx'

// 站点卡片：type 为 external（跳外链）或 ai（站内预览）
// 封面优先用上传的截图，无图时用分类渐变 + 名称首字
export default function SiteCard({ site, type, onOpen }) {
  const { getCategory } = useData()
  const category = getCategory(site.categoryId)
  const palette = category ? category.palette : { from: '#eee', to: '#ddd', text: '#333' }
  const coverStyle = { '--from': palette.from, '--to': palette.to }

  return (
    <div className="site-card">
      {type === 'external' ? (
        <a className="site-cover" style={coverStyle} href={site.url} target="_blank" rel="noopener noreferrer" title={'访问 ' + site.url}>
          <span className="site-badge">外部</span>
          {site.coverUrl ? (
            <img className="cover-img" src={site.coverUrl} alt={site.name + ' 缩略预览'} loading="lazy" />
          ) : (
            <span className="letter">{(site.name || '?')[0]}</span>
          )}
        </a>
      ) : (
        <div className="site-cover" style={coverStyle}>
          <span className="site-badge ai">AI 示例</span>
          {site.coverUrl ? (
            <img className="cover-img" src={site.coverUrl} alt={site.name + ' 封面'} loading="lazy" />
          ) : (
            <span className="letter">{(site.name || '?')[0]}</span>
          )}
        </div>
      )}
      <div className="site-body">
        <h3>{site.name}</h3>
        <p className="desc">{site.desc}</p>
        <div className="site-tags">
          {(site.tags && site.tags.length > 0)
            ? site.tags.map((t) => <span key={t} className="tag">{t}</span>)
            : <span className="tag">{category ? category.name : ''}</span>}
        </div>
        <div className="site-actions">
          {type === 'external' ? (
            <a
              className="btn btn-ghost btn-sm"
              href={site.url}
              target="_blank"
              rel="noopener noreferrer"
              title={site.url}
            >
              访问网站 ↗
            </a>
          ) : (
            <button className="btn btn-dark btn-sm" onClick={() => onOpen(site.id)}>
              站内预览
            </button>
          )}
        </div>
      </div>
    </div>
  )
}
