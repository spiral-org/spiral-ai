import { useState } from 'react'
import { usePlugin } from '../context/PluginContext'
import { generateJS } from '../generators/jsGenerator'
import api from '../api'

export default function ExportDialog({ onClose }) {
  const { plugin, blocks } = usePlugin()
  const [saving, setSaving] = useState(false)
  const [msg, setMsg] = useState('')
  const [msgOk, setMsgOk] = useState(false)

  const code = generateJS(blocks, plugin)

  const saveToBot = async () => {
    if (!code) {
      setMsg('No code to export. Add some blocks first.')
      setMsgOk(false)
      return
    }
    setSaving(true)
    setMsg('')
    try {
      const result = await api.post('/api/plugins', {
        name: plugin.name,
        description: plugin.description,
        author: plugin.author,
        version: plugin.version,
        code,
        config: plugin.config || { enabled: true }
      })
      setMsgOk(result.ok)
      setMsg(result.ok ? `Plugin "${plugin.name}" saved to plugins/${plugin.name}/` : (result.error || 'Failed'))
    } catch (e) {
      setMsgOk(false)
      setMsg(e.message || 'Failed to save')
    }
    setSaving(false)
  }

  const download = () => {
    if (!code) return

    const a = document.createElement('a')
    a.href = URL.createObjectURL(new Blob([code], { type: 'text/javascript' }))
    a.download = 'index.js'
    a.click()

    const manifest = JSON.stringify({
      name: plugin.name,
      version: plugin.version,
      description: plugin.description,
      author: plugin.author,
      enabled: true,
      dependencies: {},
      collision_policy: 'last-wins'
    }, null, 2)

    const b = document.createElement('a')
    b.href = URL.createObjectURL(new Blob([manifest], { type: 'application/json' }))
    b.download = 'plugin.json'
    b.click()
  }

  return (
    <div className="modal-overlay" onClick={onClose}>
      <div className="modal" onClick={e => e.stopPropagation()}>
        <div className="modal-title">Export Plugin</div>

        <div className="form-group">
          <label className="form-label">Plugin</label>
          <div style={{ fontSize: 14, fontWeight: 600 }}>{plugin.name}</div>
          {plugin.description && <div style={{ fontSize: 12, color: 'var(--text-dim)' }}>{plugin.description}</div>}
        </div>

        <div className="form-group">
          <label className="form-label">Format</label>
          <span className="badge badge-blue">JavaScript (.js)</span>
        </div>

        <div className="form-group">
          <label className="form-label">Blocks</label>
          <div style={{ fontSize: 13 }}>{blocks.length} block{blocks.length !== 1 ? 's' : ''}</div>
        </div>

        {!code && (
          <div style={{ padding: 12, background: 'var(--danger-light)', borderRadius: 'var(--radius)', fontSize: 12, color: 'var(--danger)', marginBottom: 12 }}>
            No code to export. Add blocks first.
          </div>
        )}

        {msg && (
          <div style={{
            padding: 12,
            background: msgOk ? 'var(--success-light)' : 'var(--danger-light)',
            borderRadius: 'var(--radius)',
            fontSize: 12,
            color: msgOk ? 'var(--success)' : 'var(--danger)',
            marginBottom: 12
          }}>
            {msg}
          </div>
        )}

        <div className="modal-actions">
          <button className="btn btn-secondary" onClick={onClose}>Close</button>
          <button className="btn btn-secondary" onClick={download} disabled={!code}>Download Files</button>
          <button className="btn btn-primary" onClick={saveToBot} disabled={saving || !code}>
            {saving ? 'Saving...' : 'Save to Bot'}
          </button>
        </div>
      </div>
    </div>
  )
}
