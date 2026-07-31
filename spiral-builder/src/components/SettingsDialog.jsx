import { useState } from 'react'

export default function SettingsDialog({ onClose }) {
  const [apiKey, setApiKey] = useState(() => localStorage.getItem('spiral_ai_key') || '')
  const [model, setModel] = useState(() => localStorage.getItem('spiral_ai_model') || 'opencode/mimo-v2.5-free')
  const [botUrl, setBotUrl] = useState(() => localStorage.getItem('spiral_bot_url') || 'http://localhost:3001')

  const save = () => {
    localStorage.setItem('spiral_ai_key', apiKey)
    localStorage.setItem('spiral_ai_model', model)
    localStorage.setItem('spiral_bot_url', botUrl)
    onClose()
  }

  return (
    <div className="modal-overlay" onClick={onClose}>
      <div className="modal" onClick={e => e.stopPropagation()}>
        <div className="modal-title">Settings</div>

        <div className="form-group">
          <label className="form-label">OpenCode Zen API Key (BYOK)</label>
          <input
            className="form-input"
            type="password"
            placeholder="sk-..."
            value={apiKey}
            onChange={e => setApiKey(e.target.value)}
          />
          <div style={{ fontSize: 11, color: 'var(--text-dim)', marginTop: 4 }}>
            Get your key at <a href="https://opencode.ai/auth" target="_blank" rel="noopener" style={{ color: 'var(--accent)' }}>opencode.ai/auth</a>
          </div>
        </div>

        <div className="form-group">
          <label className="form-label">Default AI Model</label>
          <select className="form-input" value={model} onChange={e => setModel(e.target.value)}>
            <optgroup label="Free">
              <option value="opencode/mimo-v2.5-free">MiMo V2.5 Free</option>
              <option value="opencode/deepseek-v4-flash-free">DeepSeek V4 Flash Free</option>
              <option value="opencode/big-pickle">Big Pickle</option>
            </optgroup>
            <optgroup label="Paid">
              <option value="opencode/gpt-5.5">GPT 5.5</option>
              <option value="opencode/claude-sonnet-4-5">Claude Sonnet 4.5</option>
            </optgroup>
          </select>
        </div>

        <div className="form-group">
          <label className="form-label">Bot API URL</label>
          <input
            className="form-input"
            value={botUrl}
            onChange={e => setBotUrl(e.target.value)}
            placeholder="http://localhost:3001"
          />
          <div style={{ fontSize: 11, color: 'var(--text-dim)', marginTop: 4 }}>
            URL of the running Spiral bot's web server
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
