import { Component } from 'react'

class ErrorBoundary extends Component {
  constructor(props) {
    super(props)
    this.state = { hasError: false, error: null }
  }

  static getDerivedStateFromError(error) {
    return { hasError: true, error }
  }

  componentDidCatch(error, info) {
    console.error('[ErrorBoundary]', error, info)
  }

  render() {
    if (!this.state.hasError) return this.props.children
    return (
      <div style={{
        height: '100vh', display: 'flex', flexDirection: 'column',
        alignItems: 'center', justifyContent: 'center',
        gap: '12px', fontFamily: 'Inter, sans-serif',
      }}>
        <span style={{ fontSize: '36px' }}>⚠️</span>
        <div style={{ fontWeight: 600, fontSize: '16px', color: '#09090b' }}>Something went wrong</div>
        <div style={{ fontSize: '13px', color: '#71717a', maxWidth: '360px', textAlign: 'center' }}>
          {this.state.error?.message || 'An unexpected error occurred.'}
        </div>
        <button
          onClick={() => this.setState({ hasError: false, error: null })}
          style={{
            marginTop: '8px', padding: '8px 20px',
            background: '#7c3aed', color: 'white', border: 'none',
            borderRadius: '8px', fontSize: '13px', fontWeight: 600,
            cursor: 'pointer',
          }}
        >
          Try again
        </button>
      </div>
    )
  }
}

export default ErrorBoundary
