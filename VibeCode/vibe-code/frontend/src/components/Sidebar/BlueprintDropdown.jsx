import { useState, useEffect, useRef } from 'react'
import { LuChevronDown, LuFolderOpen, LuPlus, LuCheck } from 'react-icons/lu'

const PROJECT_ICONS = {
  velocity: '🚀',
  ecommerce: '🛍️',
  dashboard: '📊',
  blog: '✍️',
}

function BlueprintDropdown({ projects, selectedProjectId, onSelect }) {
  const [isOpen, setIsOpen] = useState(false)
  const dropdownRef = useRef(null)
  const selectedProject = projects.find(p => p.id === selectedProjectId)

  useEffect(() => {
    if (!isOpen) return
    const handler = (e) => {
      if (dropdownRef.current && !dropdownRef.current.contains(e.target)) setIsOpen(false)
    }
    document.addEventListener('mousedown', handler)
    return () => document.removeEventListener('mousedown', handler)
  }, [isOpen])

  return (
    <div style={{ padding: '10px 12px', borderBottom: '1px solid var(--border)', flexShrink: 0 }}>
      <div style={{
        fontSize: '10px', fontWeight: '700',
        color: 'var(--text-3)', letterSpacing: '0.08em',
        marginBottom: '6px', textTransform: 'uppercase',
      }}>Blueprint</div>

      <div style={{ position: 'relative' }} ref={dropdownRef}>
        <button
          onClick={() => setIsOpen(!isOpen)}
          style={{
            width: '100%',
            display: 'flex', alignItems: 'center', justifyContent: 'space-between',
            padding: '8px 10px',
            border: `1px solid ${isOpen ? 'var(--accent-border)' : 'var(--border)'}`,
            borderRadius: 'var(--radius-md)',
            background: isOpen ? 'var(--accent-bg)' : 'var(--bg)',
            cursor: 'pointer',
            fontSize: '13px', fontWeight: '500',
            color: 'var(--text-1)',
            transition: 'all 0.15s',
            textAlign: 'left',
          }}
        >
          <div style={{ display: 'flex', alignItems: 'center', gap: '7px' }}>
            <span style={{ fontSize: '14px' }}>{PROJECT_ICONS[selectedProjectId] || '📁'}</span>
            <span style={{ overflow: 'hidden', textOverflow: 'ellipsis', whiteSpace: 'nowrap' }}>
              {selectedProject?.name || 'Select blueprint'}
            </span>
          </div>
          <LuChevronDown
            size={14}
            style={{
              color: 'var(--text-3)',
              transform: isOpen ? 'rotate(180deg)' : 'rotate(0deg)',
              transition: 'transform 0.2s',
              flexShrink: 0,
            }}
          />
        </button>

        {isOpen && (
          <div style={{
            position: 'absolute',
            top: 'calc(100% + 4px)',
            left: 0, right: 0,
            background: 'var(--bg)',
            border: '1px solid var(--border)',
            borderRadius: 'var(--radius-lg)',
            boxShadow: 'var(--shadow-lg)',
            zIndex: 999,
            overflow: 'hidden',
            animation: 'fadeDown 0.12s ease',
          }}>
            {projects.map(proj => {
              const active = selectedProjectId === proj.id
              return (
                <div
                  key={proj.id}
                  onClick={() => { onSelect(proj.id); setIsOpen(false) }}
                  style={{
                    display: 'flex', alignItems: 'center', justifyContent: 'space-between',
                    padding: '8px 12px',
                    cursor: 'pointer', fontSize: '13px',
                    color: active ? 'var(--accent)' : 'var(--text-1)',
                    background: active ? 'var(--accent-bg)' : 'transparent',
                    fontWeight: active ? '600' : '400',
                    transition: 'background 0.12s',
                  }}
                  onMouseEnter={e => { if (!active) e.currentTarget.style.background = 'var(--bg-muted)' }}
                  onMouseLeave={e => { if (!active) e.currentTarget.style.background = 'transparent' }}
                >
                  <div style={{ display: 'flex', alignItems: 'center', gap: '8px' }}>
                    <span>{PROJECT_ICONS[proj.id] || '📁'}</span>
                    <span>{proj.name}</span>
                  </div>
                  {active && <LuCheck size={13} style={{ color: 'var(--accent)' }} />}
                </div>
              )
            })}

            <div style={{ height: '1px', background: 'var(--border)' }} />
            <div
              style={{
                padding: '8px 12px', cursor: 'pointer',
                fontSize: '13px', color: 'var(--accent)', fontWeight: '500',
                display: 'flex', alignItems: 'center', gap: '7px',
                transition: 'background 0.12s',
              }}
              onMouseEnter={e => e.currentTarget.style.background = 'var(--accent-bg)'}
              onMouseLeave={e => e.currentTarget.style.background = 'transparent'}
            >
              <LuPlus size={14} />
              New Project
            </div>
          </div>
        )}
      </div>

      <style>{`
        @keyframes fadeDown {
          from { opacity: 0; transform: translateY(-4px); }
          to   { opacity: 1; transform: translateY(0); }
        }
      `}</style>
    </div>
  )
}

export default BlueprintDropdown
