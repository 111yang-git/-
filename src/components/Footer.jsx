// 页脚：简介 + 免责说明
export default function Footer() {
  return (
    <footer className="footer">
      <div className="container footer-inner">
        <div>
          <span className="brand-name">网页风格集 · WebStyleHub</span>
          <p>收录并分类展示各式网页设计风格，用实例启发灵感，用 AI 生成属于你的页面。</p>
        </div>
        <div>
          <p>外部网页均为第三方站点，点击后离开本站；</p>
          <p>AI 示例网页仅用于设计学习与交流；<a href="#/generate" style={{ textDecoration: 'underline' }}>AI 生成工坊</a>已上线，描述构想即可生成你的网页。</p>
          <p><a href="#/admin" style={{ textDecoration: 'underline' }}>收录管理入口</a></p>
        </div>
      </div>
    </footer>
  )
}
