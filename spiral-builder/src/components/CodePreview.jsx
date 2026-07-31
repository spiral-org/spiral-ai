import { useMemo } from 'react'
import { usePlugin } from '../context/PluginContext'
import { Copy, Check } from 'phosphor-react'
import { useState } from 'react'

function highlightJS(code) {
  if (!code) return ''
  const lines = code.split('\n')
  return lines.map(line => {
    let out = escHtml(line)

    if (out.trim().startsWith('//') || out.trim().startsWith('*')) {
      return `<span class="hl-comment">${out}</span>`
    }

    out = out.replace(/\b(const|let|var|function|return|if|else|for|while|async|await|new|true|false|null|undefined|this|try|catch|throw|typeof|instanceof|import|export|default|module|exports|require|class|switch|case|break|continue|do|in|of)\b/g,
      '<span class="hl-keyword">$1</span>')

    out = out.replace(/(&quot;[^&]*&quot;|&#39;[^&]*&#39;|"[^"]*"|'[^']*')/g,
      '<span class="hl-string">$1</span>')

    out = out.replace(/\b(\d+)\b/g, '<span class="hl-number">$1</span>')

    return out
  }).join('\n')
}

function escHtml(s) {
  return s.replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;')
}

export default function CodePreview() {
  const { generatedCode } = usePlugin()
  const [copied, setCopied] = useState(false)

  const highlighted = useMemo(() => highlightJS(generatedCode), [generatedCode])

  const copy = async () => {
    try {
      await navigator.clipboard.writeText(generatedCode)
      setCopied(true)
      setTimeout(() => setCopied(false), 2000)
    } catch {}
  }

  return (
    <div className="code-preview">
      <div className="code-preview-header">
        <span className="code-tab active">index.js</span>
        <div style={{ flex: 1 }} />
        <button className="btn btn-ghost btn-xs" onClick={copy} disabled={!generatedCode}
          style={{ color: copied ? 'var(--success)' : undefined, fontFamily: 'var(--mono)', fontSize: 11 }}>
          {copied ? <><Check size={12} /> Copied</> : <><Copy size={12} /> Copy</>}
        </button>
      </div>
      <div className="code-preview-content">
        {generatedCode
          ? <div dangerouslySetInnerHTML={{ __html: highlighted }} />
          : <span className="hl-comment">{'// Add blocks or use AI to generate code.\n// The output will appear here in real-time.'}</span>
        }
      </div>
    </div>
  )
}
