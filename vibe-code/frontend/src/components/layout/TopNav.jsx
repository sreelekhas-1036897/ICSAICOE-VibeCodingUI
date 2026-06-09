import { LuPlay, LuSettings, LuGitBranch } from 'react-icons/lu'

function TopNav({ selectedProject, onTestError }) {
  return (
    <header style={{
      height: '48px',
      borderBottom: '1px solid var(--border)',
      background: 'var(--bg)',
      display: 'flex', alignItems: 'center',
      padding: '0 16px', gap: '12px',
      flexShrink: 0, zIndex: 100,
    }}>
      {/* Logo */}
      <div style={{ display: 'flex', alignItems: 'center', gap: '8px' }}>
        <div style={{
          width: '28px', height: '28px',
          background: 'linear-gradient(135deg, #7c3aed, #a855f7)',
          borderRadius: '7px',
          display: 'flex', alignItems: 'center', justifyContent: 'center',
          color: 'white', fontSize: '13px', fontWeight: '800',
          boxShadow: '0 2px 8px rgba(124,58,237,0.35)',
        }}>V</div>
        <span style={{ fontWeight: '700', fontSize: '15px', color: 'var(--text-1)', letterSpacing: '-0.3px' }}>
          VibeCode
        </span>
      </div>

      <div style={{ width: '1px', height: '18px', background: 'var(--border)' }} />

      {/* Breadcrumb */}
      <div style={{ display: 'flex', alignItems: 'center', gap: '6px', fontSize: '13px', color: 'var(--text-2)' }}>
        <LuGitBranch size={13} />
        <span>{selectedProject?.name || 'Select a project'}</span>
      </div>

      <div style={{ flex: 1 }} />

      {/* Status badge */}
      <button
        onClick={onTestError}
        title="Click to simulate an API error"
        style={{
          display: 'flex', alignItems: 'center', gap: '5px',
          padding: '3px 10px',
          background: 'var(--success-bg)',
          border: '1px solid var(--success-border)',
          borderRadius: '999px',
          fontSize: '12px', fontWeight: '500',
          color: 'var(--success)', cursor: 'pointer',
          transition: 'opacity 0.15s',
        }}
        onMouseEnter={e => e.currentTarget.style.opacity = '0.8'}
        onMouseLeave={e => e.currentTarget.style.opacity = '1'}
      >
        <div style={{ width: '6px', height: '6px', borderRadius: '50%', background: '#22c55e' }} />
        Ready
      </button>

      {/* Deploy button */}
      <button style={{
        display: 'flex', alignItems: 'center', gap: '6px',
        background: 'linear-gradient(135deg, #7c3aed, #a855f7)',
        color: 'white', border: 'none',
        borderRadius: 'var(--radius-md)',
        padding: '6px 14px',
        fontSize: '13px', fontWeight: '600',
        boxShadow: '0 2px 8px rgba(124,58,237,0.3)',
        transition: 'opacity 0.15s, transform 0.15s',
        cursor: 'pointer',
      }}
        onMouseEnter={e => { e.currentTarget.style.opacity = '0.9'; e.currentTarget.style.transform = 'translateY(-1px)' }}
        onMouseLeave={e => { e.currentTarget.style.opacity = '1'; e.currentTarget.style.transform = 'translateY(0)' }}
      >
        <LuPlay size={13} />
        Deploy
      </button>

      {/* Settings icon */}
      <button style={{
        display: 'flex', alignItems: 'center', justifyContent: 'center',
        width: '32px', height: '32px',
        border: '1px solid var(--border)', borderRadius: 'var(--radius-md)',
        background: 'transparent', color: 'var(--text-2)',
        transition: 'all 0.15s', cursor: 'pointer',
      }}
        onMouseEnter={e => { e.currentTarget.style.background = 'var(--bg-muted)'; e.currentTarget.style.color = 'var(--text-1)' }}
        onMouseLeave={e => { e.currentTarget.style.background = 'transparent'; e.currentTarget.style.color = 'var(--text-2)' }}
      >
        <LuSettings size={15} />
      </button>
    </header>
  )
}

export default TopNav
