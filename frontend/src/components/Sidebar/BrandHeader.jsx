import { LuSparkles } from 'react-icons/lu'

function BrandHeader() {
  return (
    <div style={{
      display: 'flex',
      alignItems: 'center',
      justifyContent: 'space-between',
      padding: '12px 14px',
      borderBottom: '1px solid var(--border)',
      flexShrink: 0,
      background: 'var(--bg)',
    }}>
      <div style={{ display: 'flex', alignItems: 'center', gap: '9px' }}>
        <div style={{
          width: '30px', height: '30px',
          background: 'linear-gradient(135deg, #7c3aed, #a855f7)',
          borderRadius: '8px',
          display: 'flex', alignItems: 'center', justifyContent: 'center',
          color: 'white', fontSize: '13px', fontWeight: '800',
          boxShadow: '0 2px 8px rgba(124,58,237,0.3)',
        }}>S</div>
        <div>
          <div style={{ fontWeight: '700', fontSize: '13px', color: 'var(--text-1)', letterSpacing: '-0.2px', lineHeight: 1.2 }}>
            SenzAI
          </div>
          <div style={{ fontSize: '10px', color: 'var(--text-3)', lineHeight: 1.3 }}>Factory v1.0</div>
        </div>
      </div>

      <div style={{
        display: 'flex', alignItems: 'center', gap: '4px',
        padding: '3px 8px',
        background: 'var(--accent-bg)',
        border: '1px solid var(--accent-border)',
        borderRadius: '999px',
        fontSize: '11px', fontWeight: '600',
        color: 'var(--accent)',
      }}>
        <LuSparkles size={10} />
        AI
      </div>
    </div>
  )
}

export default BrandHeader
