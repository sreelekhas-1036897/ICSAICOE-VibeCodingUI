import { useState, useEffect } from 'react'
import {
  LuMonitor, LuTablet, LuSmartphone,
  LuRefreshCw, LuExternalLink, LuCheck, LuGlobe, LuCopy,
  LuTimer, LuTimerOff,
} from 'react-icons/lu'

const DEVICE_SIZES = {
  desktop: { width: '100%' },
  tablet:  { width: '768px' },
  phone:   { width: '390px' },
}

const DEVICES = [
  { name: 'desktop', icon: LuMonitor,    label: 'Desktop' },
  { name: 'tablet',  icon: LuTablet,     label: 'Tablet'  },
  { name: 'phone',   icon: LuSmartphone, label: 'Phone'   },
]

// Auto-refresh interval in seconds
const AUTO_REFRESH_INTERVAL = 5

function DeviceBtn({ name, icon: Icon, label, active, onClick }) {
  return (
    <button
      onClick={() => onClick(name)}
      title={label}
      style={{
        display: 'flex', alignItems: 'center', justifyContent: 'center',
        width: '30px', height: '28px',
        border: `1px solid ${active ? 'var(--accent-border)' : 'var(--border)'}`,
        borderRadius: 'var(--radius-sm)',
        background: active ? 'var(--accent-bg)' : 'transparent',
        color: active ? 'var(--accent)' : 'var(--text-3)',
        cursor: 'pointer', transition: 'all 0.15s',
      }}
      onMouseEnter={e => { if (!active) { e.currentTarget.style.background = 'var(--bg-muted)'; e.currentTarget.style.color = 'var(--text-1)' } }}
      onMouseLeave={e => { if (!active) { e.currentTarget.style.background = 'transparent'; e.currentTarget.style.color = 'var(--text-3)' } }}
    >
      <Icon size={14} />
    </button>
  )
}

function IconBtn({ onClick, title, children, active }) {
  return (
    <button
      onClick={onClick}
      title={title}
      style={{
        display: 'flex', alignItems: 'center', justifyContent: 'center',
        width: '28px', height: '28px',
        border: active ? '1px solid var(--accent-border)' : 'none',
        borderRadius: 'var(--radius-sm)',
        background: active ? 'var(--accent-bg)' : 'transparent',
        color: active ? 'var(--accent)' : 'var(--text-2)',
        cursor: 'pointer', transition: 'all 0.15s',
      }}
      onMouseEnter={e => { if (!active) { e.currentTarget.style.background = 'var(--bg-muted)'; e.currentTarget.style.color = 'var(--text-1)' } }}
      onMouseLeave={e => { if (!active) { e.currentTarget.style.background = active ? 'var(--accent-bg)' : 'transparent'; e.currentTarget.style.color = active ? 'var(--accent)' : 'var(--text-2)' } }}
    >
      {children}
    </button>
  )
}

function PreviewPanel({ selectedProject, indexHtml, isDragging, addToast }) {
  const [device, setDevice]           = useState('desktop')
  const [copied, setCopied]           = useState(false)
  const [refreshKey, setRefreshKey]   = useState(0)
  const [autoRefresh, setAutoRefresh] = useState(false)
  const [countdown, setCountdown]     = useState(AUTO_REFRESH_INTERVAL)

  const size = DEVICE_SIZES[device]

  // AC11 — auto-refresh: re-key iframe every AUTO_REFRESH_INTERVAL seconds
  useEffect(() => {
    if (!autoRefresh) {
      setCountdown(AUTO_REFRESH_INTERVAL)
      return
    }

    // countdown ticker
    const ticker = setInterval(() => {
      setCountdown(c => {
        if (c <= 1) {
          setRefreshKey(k => k + 1)
          return AUTO_REFRESH_INTERVAL
        }
        return c - 1
      })
    }, 1000)

    return () => clearInterval(ticker)
  }, [autoRefresh])

  const handleManualRefresh = () => {
    setRefreshKey(k => k + 1)
    setCountdown(AUTO_REFRESH_INTERVAL)
  }

  const handleCopy = () => {
    navigator.clipboard.writeText('http://localhost:5173')
    setCopied(true)
    setTimeout(() => setCopied(false), 2000)
  }

  const handleOpenNewTab = () => {
    const blob = new Blob([indexHtml], { type: 'text/html' })
    window.open(URL.createObjectURL(blob), '_blank')
  }

  const toggleAutoRefresh = () => {
    setAutoRefresh(prev => {
      const next = !prev
      if (addToast) {
        addToast(next
          ? { type: 'info', title: 'Auto-refresh on', message: `Preview will refresh every ${AUTO_REFRESH_INTERVAL}s` }
          : { type: 'info', message: 'Auto-refresh disabled' }
        )
      }
      return next
    })
  }

  return (
    <main style={{ display: 'flex', flexDirection: 'column', height: '100%', overflow: 'hidden', background: 'var(--bg-subtle)' }}>

      {/* Top toolbar */}
      <div style={{
        display: 'flex', alignItems: 'center', justifyContent: 'space-between',
        padding: '0 12px', height: '44px',
        borderBottom: '1px solid var(--border)',
        background: 'var(--bg)', flexShrink: 0,
      }}>
        <div style={{ display: 'flex', alignItems: 'center', gap: '10px' }}>
          <span style={{ fontSize: '10px', fontWeight: '700', letterSpacing: '0.08em', color: 'var(--text-3)', textTransform: 'uppercase' }}>
            Live Preview
          </span>
          <div style={{ width: '1px', height: '16px', background: 'var(--border)' }} />
          <div style={{ display: 'flex', gap: '3px' }}>
            {DEVICES.map(d => (
              <DeviceBtn key={d.name} {...d} active={device === d.name} onClick={setDevice} />
            ))}
          </div>
        </div>

        <div style={{ display: 'flex', alignItems: 'center', gap: '4px' }}>
          {/* Manual refresh */}
          <IconBtn title="Refresh preview" onClick={handleManualRefresh}>
            <LuRefreshCw size={14} />
          </IconBtn>

          {/* AC11 — auto-refresh toggle */}
          <IconBtn
            title={autoRefresh ? `Auto-refresh ON (${countdown}s)` : 'Enable auto-refresh (every 5s)'}
            onClick={toggleAutoRefresh}
            active={autoRefresh}
          >
            {autoRefresh ? <LuTimer size={14} /> : <LuTimerOff size={14} />}
          </IconBtn>

          {/* Auto-refresh countdown badge */}
          {autoRefresh && (
            <div style={{
              fontSize: '11px', fontWeight: '600',
              color: 'var(--accent)',
              minWidth: '18px', textAlign: 'center',
            }}>
              {countdown}s
            </div>
          )}

          <div style={{ width: '1px', height: '16px', background: 'var(--border)', margin: '0 4px' }} />

          {/* Copy URL */}
          <button
            onClick={handleCopy}
            style={{
              display: 'flex', alignItems: 'center', gap: '5px',
              height: '28px', padding: '0 10px',
              border: '1px solid var(--border)', borderRadius: 'var(--radius-sm)',
              background: copied ? 'var(--success-bg)' : 'transparent',
              fontSize: '12px', fontWeight: '500',
              color: copied ? 'var(--success)' : 'var(--text-2)',
              cursor: 'pointer', transition: 'all 0.15s',
            }}
            onMouseEnter={e => { if (!copied) e.currentTarget.style.background = 'var(--bg-muted)' }}
            onMouseLeave={e => { if (!copied) e.currentTarget.style.background = 'transparent' }}
          >
            {copied ? <LuCheck size={13} /> : <LuCopy size={13} />}
            {copied ? 'Copied!' : 'Copy URL'}
          </button>

          <IconBtn title="Open in new tab" onClick={handleOpenNewTab}>
            <LuExternalLink size={14} />
          </IconBtn>
        </div>
      </div>

      {/* Browser address bar */}
      <div style={{
        display: 'flex', alignItems: 'center', gap: '8px',
        padding: '7px 12px',
        borderBottom: '1px solid var(--border)',
        background: 'var(--bg)', flexShrink: 0,
      }}>
        <LuGlobe size={13} style={{ color: 'var(--text-3)', flexShrink: 0 }} />
        <div style={{
          flex: 1, padding: '4px 10px',
          background: 'var(--bg-muted)',
          border: '1px solid var(--border)',
          borderRadius: 'var(--radius-sm)',
          fontSize: '12px', color: 'var(--text-2)',
          display: 'flex', alignItems: 'center', gap: '6px',
        }}>
          <span style={{ color: '#16a34a', fontSize: '10px' }}>🔒</span>
          <span>localhost:5173 / preview</span>
        </div>
        <div style={{
          fontSize: '11px', fontWeight: '500',
          padding: '2px 8px',
          background: autoRefresh ? 'var(--accent-bg)' : 'var(--bg-muted)',
          border: `1px solid ${autoRefresh ? 'var(--accent-border)' : 'var(--border)'}`,
          borderRadius: '999px',
          color: autoRefresh ? 'var(--accent)' : 'var(--text-3)',
          transition: 'all 0.2s',
        }}>
          {autoRefresh ? `↻ ${countdown}s` : device}
        </div>
      </div>

      {/* Preview area */}
      <div style={{
        flex: 1, overflow: 'auto',
        display: 'flex', justifyContent: 'center', alignItems: 'flex-start',
        padding: device === 'desktop' ? '0' : '24px',
        background: device === 'desktop' ? 'var(--bg-subtle)' : '#d4d4d8',
        transition: 'background 0.3s',
      }}>
        <div style={{
          width: size.width, minHeight: '100%',
          background: 'white',
          borderRadius: device === 'desktop' ? '0' : '16px',
          boxShadow: device === 'desktop'
            ? 'none'
            : '0 20px 60px rgba(0,0,0,0.2), 0 0 0 1px rgba(0,0,0,0.05)',
          overflow: 'hidden', flexShrink: 0,
          transition: 'width 0.3s ease, border-radius 0.3s ease',
          display: 'flex', flexDirection: 'column',
        }}>
          <iframe
            key={refreshKey}
            srcDoc={indexHtml}
            style={{
              width: '100%', flex: 1, minHeight: '500px', border: 'none',
              pointerEvents: isDragging ? 'none' : 'auto',
            }}
            title="Live Preview"
            sandbox="allow-scripts"
          />
        </div>
      </div>
    </main>
  )
}

export default PreviewPanel
