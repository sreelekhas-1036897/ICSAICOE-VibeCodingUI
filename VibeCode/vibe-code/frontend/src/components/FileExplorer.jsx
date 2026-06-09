import { useState, useRef, useEffect } from 'react'
import {
  LuFile, LuFolder, LuFolderOpen, LuFilePlus, LuFolderPlus,
  LuSearch, LuChevronRight, LuPencil, LuTrash2, LuCheck, LuX
} from 'react-icons/lu'

// file type colors
const FILE_ICONS = {
  '.py':     { color: '#3572A5' },
  '.js':     { color: '#f7df1e' },
  '.jsx':    { color: '#61dafb' },
  '.html':   { color: '#e34c26' },
  '.css':    { color: '#563d7c' },
  '.json':   { color: '#cbcb41' },
  '.env':    { color: '#888' },
  '.md':     { color: '#555' },
  'default': { color: '#888' },
}

const getFileColor = (name) => {
  const ext = '.' + name.split('.').pop()
  return (FILE_ICONS[ext] || FILE_ICONS['default']).color
}

function countFiles(nodes) {
  return nodes.reduce((count, node) => {
    if (node.type === 'file') return count + 1
    if (node.children) return count + countFiles(node.children)
    return count
  }, 0)
}

const filterTree = (nodes, term) => {
  if (!term.trim()) return nodes
  return nodes.reduce((acc, node) => {
    if (node.type === 'file' && node.name.toLowerCase().includes(term.toLowerCase())) {
      acc.push(node)
    } else if (node.type === 'folder' && node.children) {
      const filteredChildren = filterTree(node.children, term)
      if (filteredChildren.length > 0) acc.push({ ...node, children: filteredChildren })
    }
    return acc
  }, [])
}

const removeFromTree = (nodes, id) => {
  return nodes.reduce((acc, node) => {
    if (node.id === id) return acc
    if (node.type === 'folder' && node.children) {
      acc.push({ ...node, children: removeFromTree(node.children, id) })
    } else {
      acc.push(node)
    }
    return acc
  }, [])
}

const findNode = (nodes, id) => {
  for (const node of nodes) {
    if (node.id === id) return node
    if (node.children) {
      const found = findNode(node.children, id)
      if (found) return found
    }
  }
  return null
}

const addToFolder = (nodes, folderId, newNode) => {
  return nodes.map(node => {
    if (node.id === folderId && node.type === 'folder') {
      return { ...node, children: [...node.children, newNode] }
    }
    if (node.type === 'folder' && node.children) {
      return { ...node, children: addToFolder(node.children, folderId, newNode) }
    }
    return node
  })
}

const renameInTree = (nodes, id, newName) => {
  return nodes.map(node => {
    if (node.id === id) return { ...node, name: newName, path: newName }
    if (node.type === 'folder' && node.children) {
      return { ...node, children: renameInTree(node.children, id, newName) }
    }
    return node
  })
}

// context menu item component — reusable
function MenuItem({ onClick, color = '#1a202c', hoverBg = '#f9fafb', icon: Icon, label }) {
  return (
    <div
      onClick={onClick}
      style={{ padding: '8px 14px', fontSize: '13px', cursor: 'pointer', color, display: 'flex', gap: '8px', alignItems: 'center' }}
      onMouseEnter={e => e.currentTarget.style.background = hoverBg}
      onMouseLeave={e => e.currentTarget.style.background = 'transparent'}
    >
      <Icon size={13} />
      {label}
    </div>
  )
}

function ContextMenu({ menuRef, pos, items }) {
  return (
    <div
      ref={menuRef}
      style={{
        position: 'fixed', top: pos.y, left: pos.x,
        background: '#fff', border: '1px solid #e5e7eb',
        borderRadius: '8px', boxShadow: '0 4px 16px rgba(0,0,0,0.12)',
        zIndex: 9999, overflow: 'hidden', minWidth: '160px',
      }}
    >
      {items.map((item, i) => (
        item === 'divider'
          ? <div key={i} style={{ height: '1px', background: '#e5e7eb' }} />
          : <MenuItem key={i} {...item} />
      ))}
    </div>
  )
}

function TreeNode({ item, selectedPath, onSelect, onDelete, onRename, onDragStart, onDropOnFolder, depth = 0 }) {
  const [isOpen, setIsOpen] = useState(true)
  const [menuPos, setMenuPos] = useState(null)
  const [isRenaming, setIsRenaming] = useState(false)
  const [renameValue, setRenameValue] = useState(item.name)
  const [isDragOver, setIsDragOver] = useState(false)
  const menuRef = useRef(null)
  const renameRef = useRef(null)

  useEffect(() => {
    if (!menuPos) return
    const handleClickOutside = (e) => {
      if (menuRef.current && !menuRef.current.contains(e.target)) setMenuPos(null)
    }
    document.addEventListener('mousedown', handleClickOutside)
    return () => document.removeEventListener('mousedown', handleClickOutside)
  }, [menuPos])

  useEffect(() => {
    if (isRenaming && renameRef.current) {
      renameRef.current.focus()
      renameRef.current.select()
    }
  }, [isRenaming])

  const submitRename = () => {
    if (renameValue.trim() && renameValue.trim() !== item.name) {
      onRename && onRename(item.id, renameValue.trim())
    }
    setIsRenaming(false)
  }

  if (item.type === 'folder') {
    return (
      <div>
        <div
          onClick={() => setIsOpen(!isOpen)}
          onContextMenu={(e) => { e.preventDefault(); setMenuPos({ x: e.clientX, y: e.clientY }) }}
          onDragOver={(e) => { e.preventDefault(); setIsDragOver(true) }}
          onDragLeave={() => setIsDragOver(false)}
          onDrop={(e) => {
            e.preventDefault()
            setIsDragOver(false)
            setIsOpen(true)
            onDropOnFolder && onDropOnFolder(item.id)
          }}
          style={{
            display: 'flex', alignItems: 'center', gap: '4px',
            padding: '4px 8px', paddingLeft: `${8 + depth * 12}px`,
            cursor: 'pointer', fontSize: '13px', fontWeight: '600',
            color: '#1a202c', userSelect: 'none',
            background: isDragOver ? 'var(--accent-bg)' : 'transparent',
            borderRadius: '4px', transition: 'background 0.15s',
          }}
        >
          <LuChevronRight size={12} style={{
            transform: isOpen ? 'rotate(90deg)' : 'rotate(0deg)',
            transition: 'transform 0.15s', color: '#888', flexShrink: 0,
          }} />
          {isOpen
            ? <LuFolderOpen size={14} style={{ color: '#e8b84b', flexShrink: 0 }} />
            : <LuFolder size={14} style={{ color: '#e8b84b', flexShrink: 0 }} />
          }
          <span>{item.name}</span>
        </div>

        {menuPos && (
          <ContextMenu
            menuRef={menuRef}
            pos={menuPos}
            items={[
              { icon: LuPencil, label: 'Rename folder', color: 'var(--accent)', hoverBg: 'var(--accent-bg)', onClick: () => { setRenameValue(item.name); setIsRenaming(true); setMenuPos(null) } },
              'divider',
              { icon: LuTrash2, label: 'Delete folder', color: '#e06c75', hoverBg: '#fff5f5', onClick: () => { onDelete && onDelete(item.id); setMenuPos(null) } },
            ]}
          />
        )}

        {isOpen && (
          <div>
            {item.children.map(child => (
              <TreeNode
                key={child.id} item={child}
                selectedPath={selectedPath}
                onSelect={onSelect} onDelete={onDelete}
                onRename={onRename} onDragStart={onDragStart}
                onDropOnFolder={onDropOnFolder}
                depth={depth + 1}
              />
            ))}
          </div>
        )}
      </div>
    )
  }

  const isActive = selectedPath === item.path
  const color = getFileColor(item.name)

  return (
    <div style={{ position: 'relative' }}>
      {isRenaming ? (
        <div style={{
          display: 'flex', alignItems: 'center', gap: '6px',
          padding: '4px 8px', paddingLeft: `${8 + depth * 12}px`,
          background: 'var(--accent-bg)',
        }}>
          <LuFile size={13} style={{ color, flexShrink: 0 }} />
          <input
            ref={renameRef}
            value={renameValue}
            onChange={(e) => setRenameValue(e.target.value)}
            onKeyDown={(e) => {
              if (e.key === 'Enter') submitRename()
              if (e.key === 'Escape') setIsRenaming(false)
            }}
            onBlur={submitRename}
            style={{
              flex: 1, border: '1.5px solid var(--accent)', borderRadius: '4px',
              padding: '2px 6px', fontSize: '13px', outline: 'none',
              background: '#fff', color: '#1a202c', fontFamily: 'inherit',
            }}
          />
        </div>
      ) : (
        <div
          draggable
          onDragStart={(e) => { e.dataTransfer.effectAllowed = 'move'; onDragStart && onDragStart(item.id) }}
          onClick={() => onSelect(item)}
          onContextMenu={(e) => { e.preventDefault(); setMenuPos({ x: e.clientX, y: e.clientY }) }}
          style={{
            display: 'flex', alignItems: 'center', justifyContent: 'space-between',
            padding: '4px 8px', paddingLeft: `${8 + depth * 12}px`,
            cursor: 'grab', fontSize: '13px', fontWeight: '500',
            background: isActive ? 'var(--accent-bg)' : 'transparent',
            color: isActive ? 'var(--accent)' : '#1a202c',
            userSelect: 'none', borderRadius: '4px', transition: 'background 0.15s',
          }}
          onMouseEnter={e => { if (!isActive) e.currentTarget.style.background = '#f9fafb' }}
          onMouseLeave={e => { if (!isActive) e.currentTarget.style.background = 'transparent' }}
        >
          <div style={{ display: 'flex', alignItems: 'center', gap: '6px' }}>
            <LuFile size={13} style={{ color, flexShrink: 0 }} />
            <span>{item.name}</span>
          </div>
          <LuCheck size={12} style={{ color: 'var(--accent)', flexShrink: 0 }} />
        </div>
      )}

      {menuPos && (
        <ContextMenu
          menuRef={menuRef}
          pos={menuPos}
          items={[
            { icon: LuFile, label: 'Open file', color: '#1a202c', hoverBg: '#f9fafb', onClick: () => { onSelect(item); setMenuPos(null) } },
            'divider',
            { icon: LuPencil, label: 'Rename file', color: 'var(--accent)', hoverBg: 'var(--accent-bg)', onClick: () => { setRenameValue(item.name); setIsRenaming(true); setMenuPos(null) } },
            'divider',
            { icon: LuTrash2, label: 'Delete file', color: '#e06c75', hoverBg: '#fff5f5', onClick: () => { onDelete && onDelete(item.id); setMenuPos(null) } },
          ]}
        />
      )}
    </div>
  )
}

function FileExplorer({ fileTree, selectedFile, onFileSelect }) {
  const [allFiles, setAllFiles] = useState(fileTree)
  const [isAdding, setIsAdding] = useState(null)
  const [newFileName, setNewFileName] = useState('')
  const [searchTerm, setSearchTerm] = useState('')
  const dragItemId = useRef(null)

  const handleDelete = (id) => setAllFiles(prev => removeFromTree(prev, id))

  const handleRename = (id, newName) => setAllFiles(prev => renameInTree(prev, id, newName))

  const handleDragStart = (id) => { dragItemId.current = id }

  const handleDropOnFolder = (folderId) => {
    if (!dragItemId.current || dragItemId.current === folderId) return
    const draggedNode = findNode(allFiles, dragItemId.current)
    if (!draggedNode) return
    const withoutDragged = removeFromTree(allFiles, dragItemId.current)
    setAllFiles(addToFolder(withoutDragged, folderId, draggedNode))
    dragItemId.current = null
  }

  const handleAdd = () => {
    if (!newFileName.trim()) { setIsAdding(null); return }
    const id = `${isAdding}-${Date.now()}`
    const newNode = isAdding === 'file'
      ? { id, name: newFileName.trim(), type: 'file', path: newFileName.trim(), content: '// new file' }
      : { id, name: newFileName.trim(), type: 'folder', children: [] }
    setAllFiles(prev => [...prev, newNode])
    setNewFileName('')
    setIsAdding(null)
  }

  const filteredTree = filterTree(allFiles, searchTerm)

  return (
    <div style={{ height: '100%', display: 'flex', flexDirection: 'column', overflow: 'hidden', background: '#ffffff' }}>

      {/* Header */}
      <div style={{
        display: 'flex', alignItems: 'center', justifyContent: 'space-between',
        padding: '6px 12px', borderBottom: '1px solid #e5e7eb',
        fontSize: '11px', fontWeight: '700', letterSpacing: '0.08em',
        color: '#1a202c', flexShrink: 0,
      }}>
        <span>EXPLORER</span>
        <div style={{ display: 'flex', gap: '8px', alignItems: 'center' }}>
          <span style={{ fontSize: '11px', color: '#888' }}>{countFiles(allFiles)} files</span>
          <div style={{ display: 'flex', gap: '4px', alignItems: 'center' }}>
            {[
              { icon: LuFilePlus, action: 'file', title: 'New File' },
              { icon: LuFolderPlus, action: 'folder', title: 'New Folder' },
            ].map(({ icon: Icon, action, title }) => (
              <button
                key={action}
                onClick={() => setIsAdding(action)}
                title={title}
                style={{ border: 'none', background: 'transparent', cursor: 'pointer', color: '#6b7280', display: 'flex', alignItems: 'center', padding: '2px', borderRadius: '4px' }}
                onMouseEnter={e => { e.currentTarget.style.color = '#1a202c'; e.currentTarget.style.background = '#f3f4f6' }}
                onMouseLeave={e => { e.currentTarget.style.color = '#6b7280'; e.currentTarget.style.background = 'transparent' }}
              >
                <Icon size={15} />
              </button>
            ))}
          </div>
        </div>
      </div>

      {/* Search */}
      <div style={{ padding: '6px 12px', borderBottom: '1px solid #e5e7eb', flexShrink: 0, position: 'relative' }}>
        <LuSearch size={13} style={{ position: 'absolute', left: '20px', top: '50%', transform: 'translateY(-50%)', color: '#9ca3af' }} />
        <input
          value={searchTerm}
          onChange={(e) => setSearchTerm(e.target.value)}
          placeholder="Search files..."
          style={{
            width: '100%', padding: '4px 8px 4px 28px', fontSize: '12px',
            border: '1px solid #e5e7eb', borderRadius: '6px',
            outline: 'none', background: '#f9fafb', color: '#1a202c', boxSizing: 'border-box',
          }}
        />
      </div>

      {/* New file/folder input */}
      {isAdding && (
        <div style={{ display: 'flex', alignItems: 'center', gap: '6px', padding: '6px 12px', borderBottom: '1px solid #e5e7eb', flexShrink: 0 }}>
          {isAdding === 'folder'
            ? <LuFolder size={14} style={{ color: '#e8b84b', flexShrink: 0 }} />
            : <LuFile size={14} style={{ color: '#888', flexShrink: 0 }} />
          }
          <input
            autoFocus
            value={newFileName}
            onChange={(e) => setNewFileName(e.target.value)}
            onKeyDown={(e) => {
              if (e.key === 'Enter') handleAdd()
              if (e.key === 'Escape') { setIsAdding(null); setNewFileName('') }
            }}
            placeholder={isAdding === 'folder' ? 'folder name...' : 'filename.js'}
            style={{ flex: 1, background: '#f9fafb', border: '1px solid #d1d5db', borderRadius: '4px', padding: '3px 8px', color: '#1a202c', fontSize: '13px', outline: 'none' }}
          />
          <LuCheck size={16} onClick={handleAdd} style={{ color: 'var(--accent)', cursor: 'pointer', flexShrink: 0 }} />
          <LuX size={16} onClick={() => { setIsAdding(null); setNewFileName('') }} style={{ color: '#e06c75', cursor: 'pointer', flexShrink: 0 }} />
        </div>
      )}

      {/* Tree */}
      <div style={{ flex: 1, overflowY: 'auto', padding: '4px 0' }}>
        {filteredTree.length === 0 ? (
          <div style={{ padding: '16px', textAlign: 'center', color: '#888', fontSize: '12px' }}>
            No files found for "{searchTerm}"
          </div>
        ) : (
          filteredTree.map(node => (
            <TreeNode
              key={node.id} item={node}
              selectedPath={selectedFile?.path}
              onSelect={onFileSelect}
              onDelete={handleDelete}
              onRename={handleRename}
              onDragStart={handleDragStart}
              onDropOnFolder={handleDropOnFolder}
              depth={0}
            />
          ))
        )}
      </div>

    </div>
  )
}

export default FileExplorer