function LoadingSpinner({ message = 'Loading...' }) {
  return (
    <div style={{
      height: '100vh', display: 'flex', flexDirection: 'column',
      alignItems: 'center', justifyContent: 'center',
      background: '#fafafa', gap: '20px',
    }}>
      {/* Animated logo */}
      <div style={{
        width: '56px', height: '56px',
        background: 'linear-gradient(135deg, #7c3aed, #a855f7)',
        borderRadius: '14px',
        display: 'flex', alignItems: 'center', justifyContent: 'center',
        color: 'white', fontSize: '22px', fontWeight: '800',
        boxShadow: '0 4px 20px rgba(124,58,237,0.35)',
        animation: 'pulse 1.4s ease-in-out infinite',
      }}>
        V
      </div>

      <div style={{ textAlign: 'center' }}>
        <div style={{ fontWeight: 600, fontSize: '15px', color: '#09090b', marginBottom: '6px' }}>
          {message}
        </div>
        {/* Progress bar */}
        <div style={{ width: '160px', height: '3px', background: '#e4e4e7', borderRadius: '99px', overflow: 'hidden' }}>
          <div style={{
            height: '100%',
            background: 'linear-gradient(90deg, #7c3aed, #a855f7)',
            borderRadius: '99px',
            animation: 'slide 1.4s ease-in-out infinite',
          }} />
        </div>
      </div>

      <style>{`
        @keyframes pulse {
          0%, 100% { transform: scale(1); box-shadow: 0 4px 20px rgba(124,58,237,0.35); }
          50% { transform: scale(1.06); box-shadow: 0 8px 28px rgba(124,58,237,0.5); }
        }
        @keyframes slide {
          0% { transform: translateX(-100%); width: 60%; }
          50% { width: 80%; }
          100% { transform: translateX(200%); width: 60%; }
        }
      `}</style>
    </div>
  )
}

export default LoadingSpinner
