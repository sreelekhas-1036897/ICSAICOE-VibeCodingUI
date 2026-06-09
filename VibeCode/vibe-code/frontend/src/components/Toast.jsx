import { useEffect } from 'react'
import { createPortal } from 'react-dom'
import { LuX, LuCircleCheck, LuTriangleAlert, LuInfo } from 'react-icons/lu'

const STYLES = {
  success: { bg: '#f0fdf4', border: '#bbf7d0', color: '#15803d', iconColor: '#16a34a' },
  error:   { bg: '#fef2f2', border: '#fecaca', color: '#b91c1c', iconColor: '#dc2626' },
  info:    { bg: '#f5f3ff', border: '#ddd6fe', color: '#5b21b6', iconColor: '#7c3aed' },
}

const ICONS = {
  success: LuCircleCheck,
  error:   LuTriangleAlert,
  info:    LuInfo,
}

function ToastItem({ toast, onRemove }) {
  const s = STYLES[toast.type] || STYLES.info
  const Icon = ICONS[toast.type] || LuInfo

  useEffect(() => {
    const t = setTimeout(() => onRemove(toast.id), toast.duration ?? 4000)
    return () => clearTimeout(t)
  }, [toast.id])

  return (
    <div style={{
      display: 'flex', alignItems: 'flex-start', gap: '10px',
      padding: '12px 14px',
      background: s.bg,
      border: `1px solid ${s.border}`,
      borderRadius: '12px',
      boxShadow: '0 8px 24px rgba(0,0,0,0.12), 0 2px 8px rgba(0,0,0,0.08)',
      minWidth: '280px', maxWidth: '360px',
      animation: 'toastIn 0.25s cubic-bezier(0.34, 1.56, 0.64, 1)',
    }}>
      <Icon size={16} style={{ color: s.iconColor, flexShrink: 0, marginTop: '1px' }} />
      <div style={{ flex: 1, minWidth: 0 }}>
        {toast.title && (
          <div style={{ fontWeight: '600', fontSize: '13px', color: s.color, marginBottom: '2px', fontFamily: 'Inter, sans-serif' }}>
            {toast.title}
          </div>
        )}
        <div style={{ fontSize: '12px', color: s.color, lineHeight: 1.5, fontFamily: 'Inter, sans-serif' }}>
          {toast.message}
        </div>
      </div>
      <button
        onClick={() => onRemove(toast.id)}
        style={{
          border: 'none', background: 'transparent',
          color: s.iconColor, cursor: 'pointer',
          display: 'flex', alignItems: 'center', padding: 0,
          opacity: 0.6, flexShrink: 0, transition: 'opacity 0.15s',
        }}
        onMouseEnter={e => e.currentTarget.style.opacity = '1'}
        onMouseLeave={e => e.currentTarget.style.opacity = '0.6'}
      >
        <LuX size={14} />
      </button>
    </div>
  )
}

// Uses createPortal → renders directly on document.body,
// bypasses any overflow:hidden / stacking context from parent divs
export function ToastContainer({ toasts, removeToast }) {
  if (!toasts.length) return null

  return createPortal(
    <div style={{
      position: 'fixed',
      bottom: '24px',
      right: '24px',
      display: 'flex',
      flexDirection: 'column',
      gap: '8px',
      zIndex: 999999,
      pointerEvents: 'none',
    }}>
      {toasts.map(t => (
        <div key={t.id} style={{ pointerEvents: 'all' }}>
          <ToastItem toast={t} onRemove={removeToast} />
        </div>
      ))}

      <style>{`
        @keyframes toastIn {
          from { opacity: 0; transform: translateX(20px) scale(0.95); }
          to   { opacity: 1; transform: translateX(0)   scale(1);    }
        }
      `}</style>
    </div>,
    document.body
  )
}
