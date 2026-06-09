import { useState, useEffect, useRef } from 'react'
import { LuSend, LuSparkles } from 'react-icons/lu'
import { sendMessage } from '../../services/chatService'

const SUGGESTED_PROMPTS = [
  'Add a dark mode toggle',
  'Make the hero section taller',
  'Change primary color to blue',
]

function Message({ msg }) {
  const isUser = msg.role === 'user'
  return (
    <div style={{
      display: 'flex',
      justifyContent: isUser ? 'flex-end' : 'flex-start',
      alignItems: 'flex-end',
      gap: '7px',
      animation: 'msgIn 0.2s ease',
    }}>
      {!isUser && (
        <div style={{
          width: '24px', height: '24px', borderRadius: '7px',
          background: 'linear-gradient(135deg, #7c3aed, #a855f7)',
          color: 'white', fontSize: '10px', fontWeight: '800',
          display: 'flex', alignItems: 'center', justifyContent: 'center',
          flexShrink: 0, boxShadow: '0 2px 6px rgba(124,58,237,0.3)',
        }}>S</div>
      )}
      <div style={{
        maxWidth: '82%',
        padding: '8px 12px',
        borderRadius: isUser ? '14px 14px 3px 14px' : '14px 14px 14px 3px',
        background: isUser
          ? 'linear-gradient(135deg, #7c3aed, #9333ea)'
          : 'var(--bg-muted)',
        color: isUser ? '#fff' : 'var(--text-1)',
        fontSize: '13px', lineHeight: 1.55,
        boxShadow: isUser ? '0 2px 8px rgba(124,58,237,0.25)' : 'none',
      }}>
        {msg.text}
      </div>
    </div>
  )
}

function ThinkingDots() {
  return (
    <div style={{ display: 'flex', alignItems: 'flex-end', gap: '7px' }}>
      <div style={{
        width: '24px', height: '24px', borderRadius: '7px',
        background: 'linear-gradient(135deg, #7c3aed, #a855f7)',
        color: 'white', fontSize: '10px', fontWeight: '800',
        display: 'flex', alignItems: 'center', justifyContent: 'center',
        flexShrink: 0,
      }}>S</div>
      <div style={{
        padding: '10px 14px', borderRadius: '14px 14px 14px 3px',
        background: 'var(--bg-muted)',
        display: 'flex', gap: '4px', alignItems: 'center',
      }}>
        {[0, 0.18, 0.36].map((delay, i) => (
          <div key={i} style={{
            width: '6px', height: '6px', borderRadius: '50%',
            background: 'var(--text-3)',
            animation: `bounce 1s infinite ${delay}s`,
          }} />
        ))}
      </div>
    </div>
  )
}

function VibeChat({ selectedProjectId }) {
  const [messages, setMessages] = useState([{
    id: 1, role: 'assistant',
    text: 'Hi! Describe what changes you want and I\'ll update the code and preview in real-time.',
  }])
  const [prompt, setPrompt] = useState('')
  const [isThinking, setIsThinking] = useState(false)
  const chatEndRef = useRef(null)
  const inputRef = useRef(null)
  const [showSuggestions, setShowSuggestions] = useState(true)

  useEffect(() => {
    chatEndRef.current?.scrollIntoView({ behavior: 'smooth' })
  }, [messages, isThinking])

  const handleSend = (text) => {
    const msgText = (text || prompt).trim()
    if (!msgText) return
    setShowSuggestions(false)

    setMessages(prev => [...prev, { id: Date.now(), role: 'user', text: msgText }])
    setPrompt('')
    setIsThinking(true)
    setTimeout(() => inputRef.current?.focus(), 50)

    // Calls chatService → real API when backend ready, mock response until then
    sendMessage(msgText, selectedProjectId).then(reply => {
      setMessages(prev => [...prev, { id: Date.now() + 1, role: 'assistant', text: reply }])
      setIsThinking(false)
    }).catch(() => {
      setMessages(prev => [...prev, { id: Date.now() + 1, role: 'assistant', text: 'Something went wrong. Please try again.' }])
      setIsThinking(false)
    })
  }

  return (
    <div style={{ display: 'flex', flexDirection: 'column', flex: 1, minHeight: 0, overflow: 'hidden' }}>
      {/* Header */}
      <div style={{
        padding: '8px 14px 7px',
        fontSize: '10px', fontWeight: '700',
        color: 'var(--text-3)', letterSpacing: '0.08em',
        textTransform: 'uppercase',
        flexShrink: 0,
        borderBottom: '1px solid var(--border)',
        display: 'flex', alignItems: 'center', gap: '5px',
      }}>
        <LuSparkles size={11} style={{ color: 'var(--accent)' }} />
        Vibe Coding
      </div>

      {/* Messages */}
      <div style={{
        flex: 1, overflowY: 'auto',
        padding: '12px 12px',
        display: 'flex', flexDirection: 'column', gap: '10px',
        minHeight: 0,
      }}>
        {messages.map(msg => <Message key={msg.id} msg={msg} />)}
        {isThinking && <ThinkingDots />}
        <div ref={chatEndRef} />
      </div>

      {/* Suggested prompts */}
      {showSuggestions && messages.length <= 1 && (
        <div style={{ padding: '0 12px 10px', display: 'flex', flexDirection: 'column', gap: '5px', flexShrink: 0 }}>
          <div style={{ fontSize: '10px', color: 'var(--text-3)', fontWeight: '600', letterSpacing: '0.06em', marginBottom: '2px' }}>
            TRY ASKING
          </div>
          {SUGGESTED_PROMPTS.map((p, i) => (
            <button
              key={i}
              onClick={() => handleSend(p)}
              style={{
                padding: '6px 10px',
                border: '1px solid var(--border)',
                borderRadius: 'var(--radius-md)',
                background: 'var(--bg)',
                color: 'var(--text-2)',
                fontSize: '12px',
                textAlign: 'left',
                cursor: 'pointer',
                transition: 'all 0.12s',
              }}
              onMouseEnter={e => { e.currentTarget.style.borderColor = 'var(--accent-border)'; e.currentTarget.style.color = 'var(--accent)'; e.currentTarget.style.background = 'var(--accent-bg)' }}
              onMouseLeave={e => { e.currentTarget.style.borderColor = 'var(--border)'; e.currentTarget.style.color = 'var(--text-2)'; e.currentTarget.style.background = 'var(--bg)' }}
            >
              {p}
            </button>
          ))}
        </div>
      )}

      {/* Input */}
      <div style={{
        padding: '10px 12px',
        borderTop: '1px solid var(--border)',
        flexShrink: 0,
        display: 'flex', gap: '7px', alignItems: 'flex-end',
        background: 'var(--bg)',
      }}>
        <textarea
          ref={inputRef}
          value={prompt}
          rows={1}
          placeholder="Describe changes..."
          onChange={(e) => {
            setPrompt(e.target.value)
            e.target.style.height = 'auto'
            e.target.style.height = Math.min(e.target.scrollHeight, 80) + 'px'
          }}
          onKeyDown={(e) => {
            if (e.key === 'Enter' && !e.shiftKey) { e.preventDefault(); handleSend() }
          }}
          style={{
            flex: 1,
            border: '1px solid var(--border)',
            borderRadius: 'var(--radius-md)',
            padding: '8px 11px',
            fontSize: '13px',
            outline: 'none',
            background: 'var(--bg-muted)',
            color: 'var(--text-1)',
            resize: 'none',
            fontFamily: 'inherit',
            lineHeight: 1.5,
            transition: 'border-color 0.15s',
            overflow: 'hidden',
          }}
          onFocus={e => e.target.style.borderColor = 'var(--accent-border)'}
          onBlur={e => e.target.style.borderColor = 'var(--border)'}
        />

        <button
          onClick={() => handleSend()}
          disabled={!prompt.trim()}
          style={{
            background: prompt.trim()
              ? 'linear-gradient(135deg, #7c3aed, #a855f7)'
              : 'var(--bg-muted)',
            color: prompt.trim() ? 'white' : 'var(--text-3)',
            border: 'none',
            borderRadius: 'var(--radius-md)',
            width: '36px', height: '36px',
            cursor: prompt.trim() ? 'pointer' : 'not-allowed',
            display: 'flex', alignItems: 'center', justifyContent: 'center',
            transition: 'all 0.15s',
            flexShrink: 0,
            boxShadow: prompt.trim() ? '0 2px 8px rgba(124,58,237,0.3)' : 'none',
          }}
        >
          <LuSend size={15} />
        </button>
      </div>

      <style>{`
        @keyframes bounce {
          0%, 100% { transform: translateY(0); opacity: 0.4; }
          50% { transform: translateY(-4px); opacity: 1; }
        }
        @keyframes msgIn {
          from { opacity: 0; transform: translateY(6px); }
          to { opacity: 1; transform: translateY(0); }
        }
      `}</style>
    </div>
  )
}

export default VibeChat
