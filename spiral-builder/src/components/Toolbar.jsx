import { usePlugin } from '../context/PluginContext'
import { FloppyDisk, Download, GearSix, PuzzlePiece, List } from 'phosphor-react'

export default function Toolbar({ onExport, onSettings, onPluginSettings }) {
  const { plugin } = usePlugin()

  return (
    <div className="toolbar">
      <div className="toolbar-brand">
        <PuzzlePiece size={18} weight="fill" />
        Spiral Builder
      </div>

      <div className="toolbar-separator" />

      <div className="toolbar-group">
        <span style={{ fontSize: 13, fontWeight: 600 }}>{plugin.name}</span>
        {plugin.description && (
          <span style={{ fontSize: 12, color: 'var(--text-dim)' }}>— {plugin.description}</span>
        )}
      </div>

      <div className="toolbar-spacer" />

      <div className="toolbar-group">
        <button className="btn btn-secondary btn-sm" onClick={onPluginSettings}>
          <GearSix size={14} /> Plugin
        </button>
        <button className="btn btn-secondary btn-sm" onClick={onSettings}>
          <GearSix size={14} /> Settings
        </button>
        <button className="btn btn-primary btn-sm" onClick={onExport}>
          <Download size={14} /> Export
        </button>
      </div>
    </div>
  )
}
