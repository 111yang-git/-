// 异步状态块：加载中骨架 / 错误重试 / 正常内容
export default function Async({ loading, error, onRetry, children, skeleton = 6 }) {
  if (loading) {
    return (
      <div className="container">
        <div className="skeleton-grid" aria-label="加载中">
          {Array.from({ length: skeleton }).map((_, i) => (
            <div key={i} className="skeleton-card">
              <div className="skeleton-cover shimmer" />
              <div className="skeleton-line shimmer" style={{ width: '60%' }} />
              <div className="skeleton-line shimmer" style={{ width: '90%' }} />
            </div>
          ))}
        </div>
      </div>
    )
  }
  if (error) {
    return (
      <div className="container">
        <div className="error-block">
          <div className="error-icon">!</div>
          <h3>暂时无法加载数据</h3>
          <p>{error}</p>
          <p className="error-hint">请确认后端服务已启动（server 目录：java -jar target/wsg-server-0.1.0.jar）</p>
          <button className="btn btn-dark" onClick={onRetry}>重试</button>
        </div>
      </div>
    )
  }
  return children
}
