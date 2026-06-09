import { Component } from 'react'

class ErrorBoundary extends Component {
  constructor(props) {
    super(props)
    this.state = { hasError: false, error: null }
  }

  static getDerivedStateFromError(error) {
    return { hasError: true, error }
  }

  render() {
    if (this.state.hasError) {
      return (
        <div style={{
          height: '100%',
          display: 'flex',
          flexDirection: 'column',
          alignItems: 'center',
          justifyContent: 'center',
          gap: '12px',
          padding: '24px',
          background: '#fff5f5',
        }}>
          <span style={{ fontSize: '40px' }}>⚠️</span>
          <div style={{ fontSize: '15px', fontWeight: '600', color: '#1a202c' }}>
            Something went wrong
          </div>
          <div style={{ fontSize: '13px', color: '#888', textAlign: 'center', maxWidth: '260px', lineHeight: 1.6 }}>
            {this.state.error?.message || 'An unexpected error occurred'}
          </div>
          <button
            onClick={() => this.setState({ hasError: false, error: null })}
            style={{
              background: '#1a202c', color: '#fff',
              border: 'none', borderRadius: '8px',
              padding: '8px 20px', fontSize: '13px',
              cursor: 'pointer', marginTop: '4px',
            }}
          >Try Again</button>
        </div>
      )
    }
    return this.props.children
  }
}

export default ErrorBoundary