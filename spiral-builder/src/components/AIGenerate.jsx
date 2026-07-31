import { useState } from 'react'
import { usePlugin } from '../context/PluginContext'
import { Sparkle } from 'phosphor-react'
import api from '../api'

export default function AIGenerate() {
  const { setBlocks, setMode, plugin } = usePlugin()
  const [prompt, setPrompt] = useState('')
  const [loading, setLoading] = useState(false)
  const [error, setError] = useState('')
  const [apiKey, setApiKey] = useState(() => localStorage.getItem('spiral_ai_key') || '')
  const [model, setModel] = useState(() => localStorage.getItem('spiral_ai_model') || 'opencode/mimo-v2.5-free')
  const [showConfig, setShowConfig] = useState(false)

  const generate = async () => {
    if (!prompt.trim() || loading) return
    setLoading(true)
    setError('')

    try {
      if (apiKey) localStorage.setItem('spiral_ai_key', apiKey)
      if (model) localStorage.setItem('spiral_ai_model', model)

      const result = await api.post('/api/ai/generate', {
        prompt: prompt.trim(),
        model,
        apiKey: apiKey || undefined
      })

      if (result.ok && result.blocks) {
        const withIds = (blockList) => blockList.map(b => ({
          ...b,
          id: 'block_' + Date.now() + '_' + Math.random().toString(36).slice(2, 8),
          fields: b.fields || {},
          children: b.children ? withIds(b.children) : []
        }))
        setBlocks(withIds(result.blocks))
        setMode('blockly')
      } else {
        setError(result.error || 'Generation failed')
      }
    } catch (e) {
      setError(e.message || 'Generation failed')
    }
    setLoading(false)
  }

  const EXAMPLES = [
    'A moderation plugin with ban, kick, and mute commands',
    'An economy plugin with balance, daily rewards, and pay',
    'A fun plugin with 8ball, coinflip, and dice',
    'Welcome and goodbye messages with custom embeds',
    'A ticket system with buttons and select menus'
  ]

  return (
    <div style={{ display: 'flex', flexDirection: 'column', height: '100%', overflow: 'hidden' }}>
      <div className="ai-prompt-area" style={{ flexShrink: 0 }}>
        <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: 8 }}>
          <div style={{ display: 'flex', alignItems: 'center', gap: 6, fontWeight: 600, fontSize: 14 }}>
            <Sparkle size={16} color="var(--accent)" /> AI Plugin Generator
          </div>
          <button className="btn btn-secondary btn-sm" onClick={() => setShowConfig(!showConfig)}>
            Config
          </button>
        </div>

        {showConfig && (
          <div style={{ display: 'grid', gap: 8, marginBottom: 8, padding: 12, background: 'var(--bg)', borderRadius: 'var(--radius)' }}>
            <div className="form-group" style={{ marginBottom: 0 }}>
              <label className="form-label">API Key (OpenCode Zen BYOK)</label>
              <input
                className="form-input"
                type="password"
                placeholder="sk-..."
                value={apiKey}
                onChange={e => setApiKey(e.target.value)}
              />
            </div>
            <div className="form-group" style={{ marginBottom: 0 }}>
              <label className="form-label">Model</label>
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
          </div>
        )}

        <textarea
          className="ai-prompt-input"
          placeholder="Describe the plugin you want to build..."
          value={prompt}
          onChange={e => setPrompt(e.target.value)}
          onKeyDown={e => {
            if (e.key === 'Enter' && (e.metaKey || e.ctrlKey)) generate()
          }}
        />

        <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginTop: 8 }}>
          <div className={`ai-status ${loading ? 'generating' : ''}`}>
            {loading && <div className="spinner" />}
            {loading ? 'Generating plugin...' : 'Ctrl+Enter to generate'}
          </div>
          <button className="btn btn-primary btn-sm" onClick={generate} disabled={loading || !prompt.trim()}>
            <Sparkle size={14} /> Generate
          </button>
        </div>

        {error && (
          <div style={{ marginTop: 8, padding: 8, background: '#fdf0f0', borderRadius: 'var(--radius)', fontSize: 12, color: 'var(--danger)' }}>
            {error}
          </div>
        )}
      </div>

      <div style={{ flex: 1, overflow: 'auto', padding: 16 }}>
        <div style={{ fontSize: 12, color: 'var(--text-dim)', marginBottom: 8 }}>Try an example:</div>
        <div style={{ display: 'flex', flexDirection: 'column', gap: 6 }}>
          {EXAMPLES.map((ex, i) => (
            <button
              key={i}
              className="btn btn-secondary btn-sm"
              style={{ justifyContent: 'flex-start', textAlign: 'left' }}
              onClick={() => setPrompt(ex)}
            >
              {ex}
            </button>
          ))}
        </div>
      </div>
    </div>
  )
}
