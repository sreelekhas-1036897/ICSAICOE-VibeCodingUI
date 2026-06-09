import BrandHeader from './BrandHeader'
import BlueprintDropdown from './BlueprintDropdown'
import VibeChat from './VibeChat'

function Sidebar({ projects, selectedProjectId, onProjectSelect }) {
  return (
    <aside style={{
      display: 'flex',
      flexDirection: 'column',
      height: '100%',
      overflow: 'hidden',
      background: '#ffffff',
      borderRight: '1px solid #e5e7eb',
    }}>

      {/* 1 — Brand */}
      <BrandHeader />

      {/* 2 — Blueprint dropdown */}
      <BlueprintDropdown
        projects={projects}
        selectedProjectId={selectedProjectId}
        onSelect={onProjectSelect}
      />

      {/* 3 — Vibe chat */}
      <VibeChat selectedProjectId={selectedProjectId} />

    </aside>
  )
}

export default Sidebar