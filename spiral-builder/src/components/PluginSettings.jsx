import { useState } from 'react'
import { usePlugin } from '../context/PluginContext'

export default function PluginSettings({ onClose }) {
  const { plugin, updatePlugin } = usePlugin()
  const [form, setForm] = useState({ ...plugin })

  const save = () => {
    updatePlugin(form)
    onClose()
  }

  const update = (key, value) => {
    setForm(prev => ({ ...prev, [key]: value }))
  }

  return (
    <div className="modal-overlay" onClick={onClose}>
      <div className="modal" onClick={e => e.stopPropagation()}>
        <div className="modal-title">Plugin Settings</div>

        <div className="form-group">
          <label className="form-label">Plugin Name</label>
          <input
            className="form-input"
            value={form.name}
            onChange={e => update('name', e.target.value)}
            placeholder="my-plugin"
          />
        </div>

        <div className="form-group">
          <label className="form-label">Description</label>
          <input
            className="form-input"
            value={form.description}
            onChange={e => update('description', e.target.value)}
            placeholder="A cool plugin"
          />
        </div>

        <div className="form-row">
          <div className="form-group">
            <label className="form-label">Author</label>
            <input
              className="form-input"
              value={form.author}
              onChange={e => update('author', e.target.value)}
              placeholder="Your name"
            />
          </div>
          <div className="form-group">
            <label className="form-label">Version</label>
            <input
              className="form-input"
              value={form.version}
              onChange={e => update('version', e.target.value)}
              placeholder="1.0.0"
            />
          </div>
        </div>

        <div className="modal-actions">
          <button className="btn btn-secondary" onClick={onClose}>Cancel</button>
          <button className="btn btn-primary" onClick={save}>Save</button>
        </div>
      </div>
    </div>
  )
}
