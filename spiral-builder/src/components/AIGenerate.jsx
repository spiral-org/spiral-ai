import { useState } from 'react'
import { usePlugin } from '../context/PluginContext'
import { Sparkle } from 'phosphor-react'
import api from '../api'
import { generateJS } from '../generators/jsGenerator'

export default function AIGenerate() {
  const { setBlocks, setMode, plugin, setGeneratedCode, makeId, updatePlugin } = usePlugin()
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
        const assignIds = (list) => list.map(b => ({
          ...b,
          id: makeId(),
          fields: b.fields || {},
          children: b.children ? assignIds(b.children) : []
        }))
        const blocks = assignIds(result.blocks)
        setBlocks(blocks)
        const code = generateJS(blocks, plugin)
        setGeneratedCode(code)
        setMode('form')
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
    'A fun plugin with 8ball, coinflip, and dice commands',
    'Welcome and goodbye messages with custom embeds',
    'A ticket system with buttons and select menus',
    'Leveling system with XP tracking and leaderboards',
  ]

  return (
    <div className="ai-container">
      <div className="ai-prompt-box">
        <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: 10 }}>
          <div style={{ display: 'flex', alignItems: 'center', gap: 8, fontWeight: 700, fontSize: 15 }}>
            <div style={{ width: 28, height: 28, borderRadius: 'var(--radius)', background: 'var(--accent-light)', display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
              <Sparkle size={15} color="var(--accent)" weight="fill" />
            </div>
            AI Plugin Generator
          </div>
          <button className="btn btn-ghost btn-xs" onClick={() => setShowConfig(!showConfig)}>
            {showConfig ? 'Hide' : 'Config'}
          </button>
        </div>

        {showConfig && (
          <div style={{ padding: 14, background: 'var(--bg)', borderRadius: 'var(--radius)', marginBottom: 10, display: 'grid', gap: 10 }}>
            <div className="form-group" style={{ marginBottom: 0 }}>
              <label className="form-label">API Key (OpenCode Zen BYOK)</label>
              <input className="form-input" type="password" placeholder="sk-..." value={apiKey} onChange={e => setApiKey(e.target.value)} />
              <div style={{ fontSize: 10, color: 'var(--text-muted)', marginTop: 3 }}>
                Get yours at <a href="https://opencode.ai/auth" target="_blank" rel="noopener" style={{ color: 'var(--accent)' }}>opencode.ai/auth</a>
              </div>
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
          className="ai-textarea"
          placeholder="Describe your plugin in plain English...&#10;&#10;e.g. &quot;A moderation plugin with ban, kick, and mute commands that reply with embeds&quot;"
          value={prompt}
          onChange={e => setPrompt(e.target.value)}
          onKeyDown={e => { if (e.key === 'Enter' && (e.metaKey || e.ctrlKey)) generate() }}
        />

        <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginTop: 10 }}>
          <div className={`ai-status ${loading ? 'generating' : ''}`} style={{ fontSize: 12, color: loading ? 'var(--accent)' : 'var(--text-muted)' }}>
            {loading && <div className="spinner" />}
            {loading ? 'Generating...' : 'Ctrl+Enter to generate'}
          </div>
          <button className="btn btn-primary btn-sm" onClick={generate} disabled={loading || !prompt.trim()}>
            <Sparkle size={13} /> Generate
          </button>
        </div>

        {error && (
          <div style={{ marginTop: 10, padding: 10, background: 'var(--danger-light)', borderRadius: 'var(--radius)', fontSize: 12, color: 'var(--danger)' }}>
            {error}
          </div>
        )}
      </div>

      <div className="ai-results">
        <div style={{ fontSize: 11, fontWeight: 600, color: 'var(--text-muted)', textTransform: 'uppercase', letterSpacing: '0.5px', marginBottom: 10 }}>
          Try an example
        </div>
        <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 8 }}>
          {EXAMPLES.map((ex, i) => (
            <button key={i} className="template-card" style={{ textAlign: 'left', fontSize: 12 }} onClick={() => setPrompt(ex)}>
              {ex}
            </button>
          ))}
        </div>
      </div>
    </div>
  )
}
