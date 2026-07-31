import { useState } from 'react'
import { usePlugin } from '../context/PluginContext'
import { Copy, Check } from 'phosphor-react'

function highlightSPI(code) {
  if (!code) return ''
  const keywords = [
    'SLASH_COMMAND', 'COMMAND', 'REPLY', 'EMBED', 'FIELD', 'TITLE', 'DESCRIPTION',
    'THUMBNAIL', 'IMAGE', 'FOOTER', 'AUTHOR', 'URL', 'TIMESTAMP',
    'BUTTON', 'SELECT', 'OPTION', 'IF', 'ELSE', 'END',
    'FOR', 'FROM', 'TO', 'WHILE', 'DO',
    'DB_GET', 'DB_SET', 'DB_ADD', 'DB_SUB', 'DB_DELETE', 'DB_HAS',
    'ON_BUTTON', 'ON_SELECT', 'ON_HOOK',
    'RESPONSE_POOL', 'RESPONSE', 'COOLDOWN', 'REQUIRES_PERMISSION',
    'REQUIRES_ARGS', 'ALIASES', 'HIDDEN', 'SET',
    'SEND', 'SEND_EMBED', 'PLUGIN_API', 'RUNTIME', 'GET_CONFIG', 'EMIT_HOOK',
    'BREAK', 'CONTINUE', 'TRY', 'CATCH'
  ]

  return code.split('\n').map(line => {
    const trimmed = line.trim()
    if (trimmed.startsWith('//')) {
      return `<span class="code-comment">${escHtml(line)}</span>`
    }

    let result = escHtml(line)

    for (const kw of keywords) {
      const regex = new RegExp(`\\b(${kw})\\b`, 'g')
      result = result.replace(regex, '<span class="code-keyword">$1</span>')
    }

    result = result.replace(/"([^"]*)"/g, '<span class="code-string">"$1"</span>')
    result = result.replace(/'([^']*)'/g, `<span class="code-string">'$1'</span>`)
    result = result.replace(/\$([a-zA-Z_]\w*)/g, '<span class="code-variable">$$$1</span>')
    result = result.replace(/\{(\w+)\}/g, '<span class="code-variable">{$1}</span>')

    return result
  }).join('\n')
}

function highlightJS(code) {
  if (!code) return ''
  const keywords = [
    'const', 'let', 'var', 'function', 'return', 'if', 'else', 'for', 'while',
    'async', 'await', 'new', 'true', 'false', 'null', 'undefined', 'this',
    'try', 'catch', 'throw', 'typeof', 'instanceof', 'import', 'export', 'default',
    'module', 'exports', 'require', 'class', 'extends', 'switch', 'case', 'break',
    'continue', 'do', 'in', 'of', 'with'
  ]

  return code.split('\n').map(line => {
    let result = escHtml(line)

    if (result.trim().startsWith('//') || result.trim().startsWith('*')) {
      return `<span class="code-comment">${result}</span>`
    }

    for (const kw of keywords) {
      const regex = new RegExp(`\\b(${kw})\\b`, 'g')
      result = result.replace(regex, '<span class="code-keyword">$1</span>')
    }

    result = result.replace(/"([^"\\]*)"/g, '<span class="code-string">"$1"</span>')
    result = result.replace(/'([^'\\]*)'/g, `<span class="code-string">'$1'</span>`)

    return result
  }).join('\n')
}

function escHtml(s) {
  return s
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
}

export default function CodePreview() {
  const { generatedCode } = usePlugin()
  const [copied, setCopied] = useState(false)

  const copy = async () => {
    try {
      await navigator.clipboard.writeText(generatedCode)
      setCopied(true)
      setTimeout(() => setCopied(false), 2000)
    } catch {}
  }

  const highlighted = generatedCode
    ? highlightJS(generatedCode)
    : '<span class="code-comment">// Generated code will appear here.\n// Use the builder to add blocks.</span>'

  return (
    <div className="code-preview">
      <div className="code-preview-header">
        <div className="code-preview-tabs">
          <span className="code-tab active">index.js</span>
        </div>
        <div style={{ flex: 1 }} />
        <button className="btn btn-secondary btn-sm" onClick={copy} disabled={!generatedCode}>
          {copied ? <><Check size={12} /> Copied</> : <><Copy size={12} /> Copy</>}
        </button>
      </div>
      <div className="code-preview-content" dangerouslySetInnerHTML={{ __html: highlighted }} />
    </div>
  )
}
