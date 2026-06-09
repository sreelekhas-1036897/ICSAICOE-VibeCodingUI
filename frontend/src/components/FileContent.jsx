import { useState, useEffect } from 'react'
import { Highlight, themes } from 'prism-react-renderer'

const getLanguage = (filename) => {
  if (!filename) return 'text'
  const ext = filename.split('.').pop()
  const map = { py: 'python', js: 'javascript', jsx: 'jsx', html: 'html', css: 'css', json: 'json', md: 'markdown' }
  return map[ext] || 'text'
}

const getFileBadge = (filename) => {
  if (!filename) return ''
  return filename.split('.').pop().toUpperCase()
}

// AC7.2 — list of unsupported file types
const UNSUPPORTED_EXTENSIONS = [
  'png', 'jpg', 'jpeg', 'gif', 'svg', 'ico',
  'pdf', 'zip', 'exe', 'bin', 'mp4', 'mp3',
  'woff', 'ttf', 'otf', 'eot', 'webp',
]

const isUnsupported = (filename) => {
  if (!filename) return false
  const ext = filename.split('.').pop().toLowerCase()
  return UNSUPPORTED_EXTENSIONS.includes(ext)
}

function FileContent({ selectedFile, onEdit }) {
  const [editableContent, setEditableContent] = useState('')
  const [isEditing, setIsEditing] = useState(false)

  useEffect(() => {
    if (selectedFile) {
      setEditableContent(selectedFile.content || '')
      setIsEditing(false)
    }
  }, [selectedFile?.path])

  // empty state — AC7.1
  if (!selectedFile) {
    return (
      <div style={{
        height: '100%',
        display: 'flex',
        flexDirection: 'column',
        alignItems: 'center',
        justifyContent: 'center',
        color: '#888',
        fontSize: '13px',
        borderTop: '1px solid #e5e7eb',
        background: '#ffffff',
        gap: '8px',
      }}>
        <span style={{ fontSize: '28px' }}>📄</span>
        <span>Select a file to view contents</span>
      </div>
    )
  }

  const language = getLanguage(selectedFile.name)
  const unsupported = isUnsupported(selectedFile.name)

  return (
    <div style={{ height: '100%', display: 'flex', flexDirection: 'column', overflow: 'hidden', borderTop: '1px solid #e5e7eb', background: '#ffffff' }}>

      {/* Header */}
      <div style={{
        display: 'flex',
        alignItems: 'center',
        justifyContent: 'space-between',
        padding: '6px 12px',
        borderBottom: '1px solid #e5e7eb',
        fontSize: '12px',
        color: '#888',
        flexShrink: 0,
      }}>
        <div style={{ display: 'flex', alignItems: 'center', gap: '8px' }}>
          <span style={{ color: '#888' }}>&lt;/&gt;</span>
          <span style={{ color: '#1a202c', fontWeight: 500 }}>{selectedFile.name}</span>
        </div>
        <div style={{ display: 'flex', gap: '8px', alignItems: 'center' }}>
          {/* only show Edit button for supported files */}
          {!unsupported && (
            <button
              onClick={() => {
                if (isEditing) onEdit(selectedFile.path, editableContent)
                setIsEditing(!isEditing)
              }}
              style={{
                background: isEditing ? 'linear-gradient(135deg, #7c3aed, #a855f7)' : '#f3f4f6',
                color: isEditing ? '#fff' : '#1a202c',
                border: 'none',
                borderRadius: '4px',
                padding: '2px 10px',
                fontSize: '11px',
                cursor: 'pointer',
                fontWeight: 500,
              }}
            >
              {isEditing ? 'Save' : 'Edit'}
            </button>
          )}
          <span style={{
            background: unsupported ? '#fff5f5' : '#f3f4f6',
            border: `1px solid ${unsupported ? '#fecaca' : '#e5e7eb'}`,
            borderRadius: '4px',
            padding: '1px 7px',
            fontSize: '11px',
            color: unsupported ? '#e06c75' : '#888',
          }}>
            {getFileBadge(selectedFile.name)}
          </span>
        </div>
      </div>

      {/* AC7.2 — unsupported file message */}
      {unsupported ? (
        <div style={{
          flex: 1,
          display: 'flex',
          flexDirection: 'column',
          alignItems: 'center',
          justifyContent: 'center',
          gap: '10px',
          background: '#ffffff',
        }}>
          <span style={{ fontSize: '40px' }}>🚫</span>
          <div style={{ fontSize: '14px', fontWeight: '600', color: '#1a202c' }}>
            Preview not available
          </div>
          <div style={{ fontSize: '12px', color: '#888', textAlign: 'center', maxWidth: '200px', lineHeight: 1.6 }}>
            This file type <strong>.{selectedFile.name.split('.').pop()}</strong> cannot be displayed in the editor
          </div>
        </div>

      ) : isEditing ? (
        /* Edit mode — textarea */
        <textarea
          value={editableContent}
          onChange={(e) => setEditableContent(e.target.value)}
          style={{
            flex: 1,
            width: '100%',
            resize: 'none',
            border: 'none',
            outline: 'none',
            fontFamily: 'monospace',
            fontSize: '13px',
            lineHeight: '1.6',
            padding: '12px 16px',
            boxSizing: 'border-box',
            background: '#f9fafb',
            color: '#1a202c',
          }}
        />
      ) : (
        /* View mode — syntax highlighted */
        <div style={{ flex: 1, overflowY: 'auto' }}>
          <Highlight theme={themes.github} code={editableContent} language={language}>
            {({ style, tokens, getLineProps, getTokenProps }) => (
              <pre style={{
                ...style,
                margin: 0,
                padding: '8px 0',
                fontSize: '13px',
                lineHeight: '1.6',
                background: 'transparent',
                fontFamily: 'monospace',
              }}>
                {tokens.map((line, i) => (
                  <div key={i} {...getLineProps({ line })} style={{ display: 'flex' }}>
                    <span style={{
                      minWidth: '36px',
                      textAlign: 'right',
                      paddingRight: '12px',
                      color: '#bbb',
                      fontSize: '12px',
                      userSelect: 'none',
                      flexShrink: 0,
                    }}>
                      {i + 1}
                    </span>
                    <span>
                      {line.map((token, key) => (
                        <span key={key} {...getTokenProps({ token })} />
                      ))}
                    </span>
                  </div>
                ))}
              </pre>
            )}
          </Highlight>
        </div>
      )}
    </div>
  )
}

export default FileContent