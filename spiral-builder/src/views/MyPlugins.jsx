import { useState, useEffect } from 'react'
import api from '../api'
import { ArrowLeft, Trash } from 'phosphor-react'

export default function MyPlugins({ onBack }) {
  const [plugins, setPlugins] = useState([])
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState('')

  const load = async () => {
    setLoading(true)
    try {
      const data = await api.get('/api/plugins')
      setPlugins(Array.isArray(data) ? data : [])
    } catch (e) {
      setError(e.message)
    }
    setLoading(false)
  }

  useEffect(() => { load() }, [])

  const remove = async (name) => {
    if (!confirm(`Delete plugin "${name}"?`)) return
    try {
      await api.delete(`/api/plugins/${name}`)
      setPlugins(plugins.filter(p => p.name !== name))
    } catch (e) {
      setError(e.message)
    }
  }

  return (
    <div className="builder-layout" style={{ flexDirection: 'column' }}>
      <div className="toolbar">
        <button className="btn btn-secondary btn-sm" onClick={onBack}>
          <ArrowLeft size={14} /> Back to Builder
        </button>
        <div className="toolbar-separator" />
        <span style={{ fontWeight: 600 }}>My Plugins</span>
      </div>

      <div style={{ flex: 1, padding: 24, overflow: 'auto' }}>
        {loading && <div style={{ color: 'var(--text-dim)' }}>Loading plugins...</div>}
        {error && <div style={{ color: 'var(--danger)', fontSize: 13 }}>{error}</div>}

        {!loading && plugins.length === 0 && (
          <div className="empty-state">
            <div className="empty-state-title">No plugins yet</div>
            <div className="empty-state-desc">Build a plugin and save it to see it here.</div>
          </div>
        )}

        <div className="plugin-grid">
          {plugins.map(p => (
            <div key={p.name} className="plugin-card">
              <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start' }}>
                <div>
                  <div className="plugin-card-name">{p.name}</div>
                  <div className="plugin-card-desc">{p.desc || 'No description'}</div>
                </div>
                <button
                  className="btn-icon"
                  onClick={() => remove(p.name)}
                  style={{ color: 'var(--danger)', flexShrink: 0 }}
                >
                  <Trash size={14} />
                </button>
              </div>
              <div style={{ display: 'flex', gap: 6, marginTop: 8 }}>
                <span className="badge badge-blue">v{p.version}</span>
                <span className={`badge ${p.enabled ? 'badge-green' : 'badge-red'}`}>
                  {p.enabled ? 'Enabled' : 'Disabled'}
                </span>
              </div>
              {p.author && (
                <div style={{ fontSize: 11, color: 'var(--text-dim)', marginTop: 6 }}>
                  by {p.author}
                </div>
              )}
            </div>
          ))}
        </div>
      </div>
    </div>
  )
}
