// 轻量提示条：成功/错误/信息，支持撤销等动作按钮
export default function Toasts({ items, onDismiss }) {
  return (
    <div className="toast-stack" role="status" aria-live="polite">
      {items.map((t) => (
        <div key={t.id} className={'toast ' + t.kind}>
          <span className="toast-msg">{t.msg}</span>
          {t.action && (
            <button className="toast-action" onClick={() => { t.action.run(); onDismiss(t.id) }}>
              {t.action.label}
            </button>
          )}
          <button className="toast-close" onClick={() => onDismiss(t.id)} aria-label="关闭提示">×</button>
        </div>
      ))}
    </div>
  )
}
