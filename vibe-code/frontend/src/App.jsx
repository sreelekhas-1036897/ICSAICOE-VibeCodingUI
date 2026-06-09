import { useState, useCallback, useEffect } from 'react'
import { Panel, PanelGroup, PanelResizeHandle } from 'react-resizable-panels'
import { LuPlay, LuSettings, LuGitBranch } from 'react-icons/lu'
import Sidebar from './components/Sidebar/index'
import PreviewPanel from './components/PreviewPanel'
import FileExplorer from './components/FileExplorer'
import FileContent from './components/FileContent'
import ErrorBoundary from './components/ErrorBoundary'
import LoadingSpinner from './components/LoadingSpinner'
import { ToastContainer } from './components/Toast'
import { getBlueprints, getBlueprintFiles } from './services/blueprintService'

const BLUEPRINT_KEY = 'lastBlueprint'

const getDefaultIndexHtml = (fileTree) => {
  const findFile = (nodes) => {
    for (const node of nodes) {
      if (node.type === 'file' && node.name === 'index.html') return node.content
      if (node.children) {
        const found = findFile(node.children)
        if (found) return found
      }
    }
    return ''
  }
  return findFile(fileTree)
}

// ─── Toast hook ─────────────────────────────────────────────────────────────
function useToast() {
  const [toasts, setToasts] = useState([])
  const addToast = useCallback(({ type = 'info', title, message, duration }) => {
    setToasts(prev => [...prev, { id: Date.now(), type, title, message, duration }])
  }, [])
  const removeToast = useCallback((id) => {
    setToasts(prev => prev.filter(t => t.id !== id))
  }, [])
  return { toasts, addToast, removeToast }
}

// ─── Top Nav ─────────────────────────────────────────────────────────────────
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

      <div style={{ display: 'flex', alignItems: 'center', gap: '6px', fontSize: '13px', color: 'var(--text-2)' }}>
        <LuGitBranch size={13} />
        <span>{selectedProject?.name || 'Select a project'}</span>
      </div>

      <div style={{ flex: 1 }} />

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

      <button
        style={{
          display: 'flex', alignItems: 'center', gap: '6px',
          background: 'linear-gradient(135deg, #7c3aed, #a855f7)',
          color: 'white', border: 'none',
          borderRadius: 'var(--radius-md)',
          padding: '6px 14px',
          fontSize: '13px', fontWeight: '600',
          boxShadow: '0 2px 8px rgba(124,58,237,0.3)',
          transition: 'opacity 0.15s, transform 0.15s',
        }}
        onMouseEnter={e => { e.currentTarget.style.opacity = '0.9'; e.currentTarget.style.transform = 'translateY(-1px)' }}
        onMouseLeave={e => { e.currentTarget.style.opacity = '1'; e.currentTarget.style.transform = 'translateY(0)' }}
      >
        <LuPlay size={13} />
        Deploy
      </button>

      <button
        style={{
          display: 'flex', alignItems: 'center', justifyContent: 'center',
          width: '32px', height: '32px',
          border: '1px solid var(--border)', borderRadius: 'var(--radius-md)',
          background: 'transparent', color: 'var(--text-2)',
          transition: 'all 0.15s',
        }}
        onMouseEnter={e => { e.currentTarget.style.background = 'var(--bg-muted)'; e.currentTarget.style.color = 'var(--text-1)' }}
        onMouseLeave={e => { e.currentTarget.style.background = 'transparent'; e.currentTarget.style.color = 'var(--text-2)' }}
      >
        <LuSettings size={15} />
      </button>
    </header>
  )
}

const HANDLE_H = { width: '1px', background: 'var(--border)', cursor: 'col-resize' }
const HANDLE_V = { height: '1px', background: 'var(--border)', cursor: 'row-resize' }

// ─── App ─────────────────────────────────────────────────────────────────────
function App() {
  const [projects, setProjects]         = useState([])
  const [fileTree, setFileTree]         = useState([])
  const [selectedProjectId, setSelectedProjectId] = useState(
    () => localStorage.getItem(BLUEPRINT_KEY) || 'velocity'
  )
  const [selectedFile, setSelectedFile] = useState(null)
  const [fileContents, setFileContents] = useState({})
  const [indexHtml, setIndexHtml]       = useState('')
  const [isLoading, setIsLoading]       = useState(true)

  const { toasts, addToast, removeToast } = useToast()

  // ── Load blueprints via service (AC3.1) ──────────────────────────────────
  useEffect(() => {
    async function loadData() {
      try {
        const [blueprints, files] = await Promise.all([
          getBlueprints(),
          getBlueprintFiles(selectedProjectId),
        ])
        setProjects(blueprints)
        setFileTree(files)
        setIndexHtml(getDefaultIndexHtml(files))
      } catch (err) {
        // AC3.2 — show error toast if service fails completely
        addToast({
          type: 'error',
          title: 'Failed to load data',
          message: 'Could not load blueprints. Please try again.',
        })
      } finally {
        setIsLoading(false)
      }
    }
    loadData()
  }, [])

  const selectedProject = projects.find(p => p.id === selectedProjectId)

  // AC11 — persist blueprint selection + reload files immediately
  const handleProjectSelect = useCallback(async (id) => {
    setSelectedProjectId(id)
    localStorage.setItem(BLUEPRINT_KEY, id)
    const name = projects.find(p => p.id === id)?.name
    // Fetch files directly — don't rely on useEffect to avoid race conditions
    const files = await getBlueprintFiles(id)
    setFileTree(files)
    setIndexHtml(getDefaultIndexHtml(files))
    setSelectedFile(null)
    setFileContents({})
    addToast({ type: 'success', title: 'Blueprint loaded', message: `Switched to ${name}` })
  }, [projects, addToast])

  const handleFileEdit = useCallback((path, newContent) => {
    setFileContents(prev => ({ ...prev, [path]: newContent }))
    if (path === 'index.html') setIndexHtml(newContent)
  }, [])

  const getFileContent = useCallback((file) => {
    if (!file) return null
    return { ...file, content: fileContents[file.path] ?? file.content }
  }, [fileContents])

  // AC3.2 — simulate API error toast (click "Ready" badge)
  const handleTestError = useCallback(() => {
    addToast({
      type: 'error',
      title: 'API Unavailable',
      message: 'Could not reach the blueprint API. Using cached data instead.',
    })
  }, [addToast])

  if (isLoading) return <LoadingSpinner message="Loading VibeCode..." />

  return (
    <ErrorBoundary>
      <div style={{ height: '100vh', display: 'flex', flexDirection: 'column', overflow: 'hidden', background: 'var(--bg-subtle)' }}>
        <TopNav selectedProject={selectedProject} onTestError={handleTestError} />

        <div style={{ flex: 1, overflow: 'hidden' }}>
          <PanelGroup direction="horizontal">
            <Panel defaultSize={22} minSize={15}>
              <Sidebar
                projects={projects}
                selectedProjectId={selectedProjectId}
                onProjectSelect={handleProjectSelect}
                addToast={addToast}
              />
            </Panel>

            <PanelResizeHandle style={HANDLE_H} />

            <Panel defaultSize={50} minSize={30}>
              <PreviewPanel
                selectedProject={selectedProject}
                indexHtml={indexHtml}
                addToast={addToast}
              />
            </Panel>

            <PanelResizeHandle style={HANDLE_H} />

            <Panel defaultSize={28} minSize={15}>
              <PanelGroup direction="vertical">
                <Panel defaultSize={50} minSize={20}>
                  <FileExplorer
                    fileTree={fileTree}
                    selectedFile={selectedFile}
                    onFileSelect={setSelectedFile}
                  />
                </Panel>
                <PanelResizeHandle style={HANDLE_V} />
                <Panel defaultSize={50} minSize={20}>
                  <FileContent
                    selectedFile={getFileContent(selectedFile)}
                    onEdit={handleFileEdit}
                  />
                </Panel>
              </PanelGroup>
            </Panel>
          </PanelGroup>
        </div>

        <ToastContainer toasts={toasts} removeToast={removeToast} />
      </div>
    </ErrorBoundary>
  )
}

export default App
