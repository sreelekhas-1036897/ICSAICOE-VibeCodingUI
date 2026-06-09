import { useEffect } from 'react'
import { createPortal } from 'react-dom'
import { LuCircleCheck, LuTriangleAlert, LuInfo, LuX } from 'react-icons/lu'

const STYLES = {
  success: { bg: '#f0fdf4', border: '#bbf7d0', color: '#16a34a', Icon: LuCircleCheck },
  error:   { bg: '#fff5f5', border: '#fecaca', color: '#dc2626', Icon: LuTriangleAlert },
  info:    { bg: '#f5f3ff', border: '#ddd6fe', color: '#7c3aed', Icon: LuInfo },
}

const DEFAULT_DURATION = 4000

function Toast({ id, type = 'info', title, message, duration = DEFAULT_DURATION, onRemove }) {
  const { bg, border, color, Icon } = STYLES[type] ?? STYLES.info

  useEffect(() => {
    const timer = setTimeout(() => onRemove(id), duration)
    return () => clearTimeout(timer)
  }, [id, duration, onRemove])

  return (
    <div style={{
      display: 'flex', alignItems: 'flex-start', gap: '10px',
      padding: '12px 14px',
      background: bg,
      border: `1px solid ${border}`,
      borderRadius: '10px',
      boxShadow: '0 4px 16px rgba(0,0,0,0.10)',
      maxWidth: '320px', width: '100%',
      animation: 'toastIn 0.25s ease',
    }}>
      <Icon size={16} style={{ color, flexShrink: 0, marginTop: '1px' }} />
      <div style={{ flex: 1, minWidth: 0 }}>
        {title && (
          <div style={{ fontWeight: 600, fontSize: '13px', color: '#09090b', marginBottom: message ? '2px' : 0 }}>
            {title}
          </div>
        )}
        {message && (
          <div style={{ fontSize: '12px', color: '#52525b', lineHeight: 1.5 }}>{message}</div>
        )}
      </div>
      <button
        onClick={() => onRemove(id)}
        style={{ background: 'none', border: 'none', cursor: 'pointer', color: '#9ca3af', padding: '1px', flexShrink: 0 }}
      >
        <LuX size={14} />
      </button>

      <style>{`
        @keyframes toastIn {
          from { opacity: 0; transform: translateY(8px) scale(0.97); }
          to   { opacity: 1; transform: translateY(0) scale(1); }
        }
      `}</style>
    </div>
  )
}

export function ToastContainer({ toasts, removeToast }) {
  return createPortal(
    <div style={{
      position: 'fixed', bottom: '20px', right: '20px',
      display: 'flex', flexDirection: 'column', gap: '8px',
      zIndex: 99999, pointerEvents: 'none',
    }}>
      {toasts.map(t => (
        <div key={t.id} style={{ pointerEvents: 'auto' }}>
          <Toast {...t} onRemove={removeToast} />
        </div>
      ))}
    </div>,
    document.body
  )
}
