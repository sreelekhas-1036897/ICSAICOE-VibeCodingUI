function LoadingSpinner({ message = 'Loading...' }) {
  return (
    <div style={{
      height: '100vh',
      display: 'flex', flexDirection: 'column',
      alignItems: 'center', justifyContent: 'center',
      gap: '20px',
      background: '#fafafa',
      fontFamily: 'Inter, -apple-system, sans-serif',
    }}>
      {/* Animated logo mark */}
      <div style={{
        width: '60px', height: '60px',
        background: 'linear-gradient(135deg, #7c3aed, #a855f7)',
        borderRadius: '16px',
        display: 'flex', alignItems: 'center', justifyContent: 'center',
        color: 'white', fontSize: '26px', fontWeight: '800',
        animation: 'logoPulse 1.6s ease-in-out infinite',
        boxShadow: '0 4px 20px rgba(124,58,237,0.4)',
        letterSpacing: '-1px',
      }}>V</div>

      {/* App name */}
      <div style={{ textAlign: 'center' }}>
        <div style={{ fontSize: '18px', fontWeight: '700', color: '#09090b', letterSpacing: '-0.4px' }}>
          VibeCode
        </div>
        <div style={{ fontSize: '13px', color: '#a1a1aa', marginTop: '3px' }}>{message}</div>
      </div>

      {/* Progress bar */}
      <div style={{
        width: '140px', height: '3px',
        background: '#e4e4e7', borderRadius: '999px', overflow: 'hidden',
      }}>
        <div style={{
          height: '100%',
          background: 'linear-gradient(90deg, #7c3aed, #a855f7)',
          borderRadius: '999px',
          animation: 'progressBar 1.2s ease-in-out infinite',
          width: '45%',
        }} />
      </div>

      <style>{`
        @keyframes logoPulse {
          0%, 100% { transform: scale(1); box-shadow: 0 4px 20px rgba(124,58,237,0.4); }
          50% { transform: scale(1.06); box-shadow: 0 8px 32px rgba(124,58,237,0.55); }
        }
        @keyframes progressBar {
          0%   { transform: translateX(-200%); }
          100% { transform: translateX(400%); }
        }
      `}</style>
    </div>
  )
}

export default LoadingSpinner
