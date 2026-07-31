import { usePlugin } from '../context/PluginContext'
import { PuzzlePiece, GearSix, Download } from 'phosphor-react'

export default function Toolbar({ onExport, onSettings, onPluginSettings }) {
  const { plugin } = usePlugin()

  return (
    <div className="toolbar">
      <div className="toolbar-brand">
        <div className="sidebar-brand-icon"><PuzzlePiece size={14} weight="fill" /></div>
        Spiral Builder
      </div>

      <div className="toolbar-separator" />

      <div style={{ display: 'flex', alignItems: 'center', gap: 6, minWidth: 0 }}>
        <span style={{ fontSize: 13, fontWeight: 600, overflow: 'hidden', textOverflow: 'ellipsis', whiteSpace: 'nowrap' }}>
          {plugin.name}
        </span>
        {plugin.description && (
          <span style={{ fontSize: 12, color: 'var(--text-dim)', overflow: 'hidden', textOverflow: 'ellipsis', whiteSpace: 'nowrap' }}>
            — {plugin.description}
          </span>
        )}
      </div>

      <div className="toolbar-spacer" />

      <div className="toolbar-group">
        <button className="btn btn-secondary btn-sm" onClick={onPluginSettings}>
          <PuzzlePiece size={13} /> Plugin
        </button>
        <button className="btn btn-secondary btn-sm" onClick={onSettings}>
          <GearSix size={13} /> Settings
        </button>
        <button className="btn btn-primary btn-sm" onClick={onExport}>
          <Download size={13} /> Export
        </button>
      </div>
    </div>
  )
}
