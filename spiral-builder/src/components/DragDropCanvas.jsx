import { useState } from 'react'
import { usePlugin } from '../context/PluginContext'
import { Trash, CaretUp, CaretDown, List } from 'phosphor-react'
import { generateJS } from '../generators/jsGenerator'

const LABELS = {
  spiral_slash_command: 'Slash Command',
  spiral_command: 'Prefix Command',
  spiral_reply: 'Reply',
  spiral_embed: 'Embed',
  spiral_field: 'Field',
  spiral_button: 'Button',
  spiral_select: 'Select Menu',
  spiral_option: 'Option',
  spiral_if: 'If',
  spiral_if_else: 'If/Else',
  spiral_for_range: 'For Loop',
  spiral_for_list: 'For Each',
  spiral_while: 'While',
  spiral_db_get: 'DB Get',
  spiral_db_set: 'DB Set',
  spiral_db_add: 'DB Add',
  spiral_db_sub: 'DB Subtract',
  spiral_on_hook: 'Event Hook',
  spiral_response_pool: 'Random Response',
  spiral_cooldown: 'Cooldown',
  spiral_requires_permission: 'Permission',
  spiral_hidden: 'Hidden',
}

const COLORS = {
  spiral_slash_command: 'var(--accent)',
  spiral_command: 'var(--accent)',
  spiral_reply: 'var(--success)',
  spiral_embed: 'var(--purple)',
  spiral_button: 'var(--teal)',
  spiral_select: 'var(--teal)',
  spiral_response_pool: 'var(--success)',
  spiral_if: 'var(--warning)',
  spiral_if_else: 'var(--warning)',
  spiral_for_range: 'var(--warning)',
  spiral_for_list: 'var(--warning)',
  spiral_while: 'var(--warning)',
  spiral_db_get: 'var(--danger)',
  spiral_db_set: 'var(--danger)',
  spiral_db_add: 'var(--danger)',
  spiral_db_sub: 'var(--danger)',
  spiral_on_hook: 'var(--text-dim)',
  spiral_cooldown: 'var(--text-dim)',
  spiral_requires_permission: 'var(--text-dim)',
  spiral_hidden: 'var(--text-dim)',
}

function summarize(block) {
  const f = block.fields || {}
  switch (block.type) {
    case 'spiral_slash_command':
    case 'spiral_command':
      return `/${f.name || '?'} — ${f.description || 'No description'}`
    case 'spiral_reply': return `"${f.text || ''}"`
    case 'spiral_embed': return `${f.color || '#000'} — ${f.title || f.description || ''}`
    case 'spiral_button': return `${f.label || 'Button'} (${f.style || 'secondary'})`
    case 'spiral_select': return f.placeholder || 'Select...'
    case 'spiral_if':
    case 'spiral_if_else': return f.condition || 'condition'
    case 'spiral_for_range': return `$${f.variable} from ${f.from} to ${f.to}`
    case 'spiral_while': return f.condition || 'condition'
    case 'spiral_db_get': return `${f.scope}:${f.key}`
    case 'spiral_db_set': return `${f.scope}:${f.key} = ${f.value}`
    case 'spiral_db_add': return `${f.scope}:${f.key} + ${f.amount}`
    case 'spiral_db_sub': return `${f.scope}:${f.key} - ${f.amount}`
    case 'spiral_on_hook': return f.hook || 'event'
    case 'spiral_response_pool': return 'Random response'
    case 'spiral_cooldown': return `${f.seconds || 0}s`
    case 'spiral_requires_permission': return f.permission || 'perm'
    default: return ''
  }
}

export default function DragDropCanvas() {
  const { blocks, setBlocks, removeBlock, setSelectedBlockId, plugin, setGeneratedCode } = usePlugin()
  const [dragIdx, setDragIdx] = useState(null)
  const [overIdx, setOverIdx] = useState(null)

  const refresh = () => {
    setBlocks(prev => {
      const code = generateJS(prev, plugin)
      setGeneratedCode(code)
      return prev
    })
  }

  const move = (from, to) => {
    if (to < 0 || to >= blocks.length) return
    const next = [...blocks]
    const [moved] = next.splice(from, 1)
    next.splice(to, 0, moved)
    setBlocks(next)
    refresh()
  }

  const onDragStart = (e, idx) => {
    setDragIdx(idx)
    e.dataTransfer.effectAllowed = 'move'
  }

  const onDragOver = (e, idx) => {
    e.preventDefault()
    e.dataTransfer.dropEffect = 'move'
    setOverIdx(idx)
  }

  const onDrop = (e, idx) => {
    e.preventDefault()
    if (dragIdx !== null && dragIdx !== idx) {
      const next = [...blocks]
      const [moved] = next.splice(dragIdx, 1)
      next.splice(idx, 0, moved)
      setBlocks(next)
      refresh()
    }
    setDragIdx(null)
    setOverIdx(null)
  }

  const onDragEnd = () => {
    setDragIdx(null)
    setOverIdx(null)
  }

  return (
    <div style={{ flex: 1, overflow: 'auto', padding: 20 }}>
      <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: 16 }}>
        <h2 style={{ fontSize: 16, fontWeight: 700 }}>Drag & Drop Reorder</h2>
        <div style={{ fontSize: 12, color: 'var(--text-muted)' }}>
          Drag cards to reorder your blocks
        </div>
      </div>

      {blocks.length === 0 && (
        <div className="empty-state">
          <div className="empty-state-icon">↕</div>
          <div className="empty-state-title">No blocks to reorder</div>
          <div className="empty-state-desc">Switch to Forms mode to add blocks first.</div>
        </div>
      )}

      {blocks.map((block, index) => (
        <div
          key={block.id}
          className={`drag-card ${dragIdx === index ? 'dragging' : ''}`}
          draggable
          onDragStart={e => onDragStart(e, index)}
          onDragOver={e => onDragOver(e, index)}
          onDrop={e => onDrop(e, index)}
          onDragEnd={onDragEnd}
          style={{
            borderColor: overIdx === index ? 'var(--accent)' : undefined,
            background: overIdx === index ? 'var(--accent-light)' : undefined,
          }}
        >
          <div className="drag-handle">⋮⋮</div>

          <span className="block-card-type" style={{
            background: (COLORS[block.type] || 'var(--text-dim)') + '20',
            color: COLORS[block.type] || 'var(--text-dim)',
            fontSize: 9,
            padding: '2px 6px',
          }}>
            {LABELS[block.type] || block.type}
          </span>

          <span style={{ flex: 1, fontSize: 13, fontWeight: 500, overflow: 'hidden', textOverflow: 'ellipsis', whiteSpace: 'nowrap' }}>
            {summarize(block)}
          </span>

          <div style={{ display: 'flex', gap: 2 }}>
            <button className="btn-icon btn-xs" onClick={() => move(index, index - 1)} disabled={index === 0} title="Move up">
              <CaretUp size={12} />
            </button>
            <button className="btn-icon btn-xs" onClick={() => move(index, index + 1)} disabled={index === blocks.length - 1} title="Move down">
              <CaretDown size={12} />
            </button>
            <button className="btn-icon btn-xs" onClick={() => setSelectedBlockId(block.id)} title="Edit properties">
              ✎
            </button>
            <button className="btn-icon btn-xs danger" onClick={() => { removeBlock(block.id); refresh() }} title="Delete">
              <Trash size={12} />
            </button>
          </div>
        </div>
      ))}
    </div>
  )
}
