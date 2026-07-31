import { useState } from 'react'
import { usePlugin } from '../context/PluginContext'
import api from '../api'

export default function ExportDialog({ onClose }) {
  const { plugin, generatedCode } = usePlugin()
  const [saving, setSaving] = useState(false)
  const [msg, setMsg] = useState('')
  const [msgOk, setMsgOk] = useState(false)

  const saveToBot = async () => {
    if (!generatedCode) {
      setMsg('No code generated yet. Add some blocks first.')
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
        code: generatedCode,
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
    if (!generatedCode) return

    const blob = new Blob([generatedCode], { type: 'text/javascript' })
    const url = URL.createObjectURL(blob)
    const a = document.createElement('a')
    a.href = url
    a.download = 'index.js'
    a.click()
    URL.revokeObjectURL(url)

    const manifest = JSON.stringify({
      name: plugin.name,
      version: plugin.version,
      description: plugin.description,
      author: plugin.author,
      enabled: true,
      dependencies: {},
      collision_policy: 'last-wins'
    }, null, 2)

    const blob2 = new Blob([manifest], { type: 'application/json' })
    const url2 = URL.createObjectURL(blob2)
    const a2 = document.createElement('a')
    a2.href = url2
    a2.download = 'plugin.json'
    a2.click()
    URL.revokeObjectURL(url2)
  }

  return (
    <div className="modal-overlay" onClick={onClose}>
      <div className="modal" onClick={e => e.stopPropagation()}>
        <div className="modal-title">Export Plugin</div>

        <div className="form-group">
          <label className="form-label">Plugin Name</label>
          <div style={{ fontSize: 14, fontWeight: 600 }}>{plugin.name}</div>
        </div>

        <div className="form-group">
          <label className="form-label">Output Format</label>
          <div style={{ padding: '8px 12px', background: 'var(--bg)', borderRadius: 'var(--radius)', fontSize: 13 }}>
            <span className="badge badge-blue">JavaScript (.js)</span>
          </div>
        </div>

        {!generatedCode && (
          <div style={{ padding: 12, background: '#fdf0f0', borderRadius: 'var(--radius)', fontSize: 12, color: 'var(--danger)', marginBottom: 12 }}>
            No code to export. Add blocks or use AI generation first.
          </div>
        )}

        {msg && (
          <div style={{
            padding: 12,
            background: msgOk ? '#e6f0e6' : '#fdf0f0',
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
          <button className="btn btn-secondary" onClick={download} disabled={!generatedCode}>
            Download Files
          </button>
          <button className="btn btn-primary" onClick={saveToBot} disabled={saving || !generatedCode}>
            {saving ? 'Saving...' : 'Save to Bot'}
          </button>
        </div>
      </div>
    </div>
  )
}
