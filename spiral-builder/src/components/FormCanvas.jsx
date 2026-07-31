import { useState } from 'react'
import { usePlugin } from '../context/PluginContext'
import { Plus, Trash, CaretDown, CaretRight, PencilSimple } from 'phosphor-react'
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
  spiral_field: 'var(--purple)',
  spiral_button: 'var(--teal)',
  spiral_select: 'var(--teal)',
  spiral_option: 'var(--teal)',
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
  spiral_response_pool: 'var(--success)',
  spiral_cooldown: 'var(--text-dim)',
  spiral_requires_permission: 'var(--text-dim)',
  spiral_hidden: 'var(--text-dim)',
}

const CHILD_TYPES = {
  spiral_embed: ['spiral_field'],
  spiral_select: ['spiral_option'],
  spiral_slash_command: ['spiral_reply', 'spiral_embed', 'spiral_button', 'spiral_select', 'spiral_response_pool', 'spiral_db_get', 'spiral_db_set', 'spiral_db_add', 'spiral_db_sub', 'spiral_if', 'spiral_if_else', 'spiral_for_range', 'spiral_while', 'spiral_cooldown', 'spiral_requires_permission', 'spiral_hidden'],
  spiral_command: ['spiral_reply', 'spiral_embed', 'spiral_button', 'spiral_select', 'spiral_response_pool', 'spiral_db_get', 'spiral_db_set', 'spiral_db_add', 'spiral_db_sub', 'spiral_if', 'spiral_if_else', 'spiral_for_range', 'spiral_while', 'spiral_cooldown', 'spiral_requires_permission', 'spiral_hidden'],
  spiral_if: ['spiral_reply', 'spiral_embed', 'spiral_button', 'spiral_db_get', 'spiral_db_set', 'spiral_db_add', 'spiral_if'],
  spiral_if_else: ['spiral_reply', 'spiral_embed', 'spiral_button', 'spiral_db_get', 'spiral_db_set', 'spiral_db_add'],
  spiral_for_range: ['spiral_reply', 'spiral_embed', 'spiral_db_get', 'spiral_db_set', 'spiral_db_add'],
  spiral_for_list: ['spiral_reply', 'spiral_embed', 'spiral_db_get', 'spiral_db_set', 'spiral_db_add'],
  spiral_while: ['spiral_reply', 'spiral_embed', 'spiral_db_get', 'spiral_db_set', 'spiral_db_add'],
  spiral_on_hook: ['spiral_reply', 'spiral_embed', 'spiral_button', 'spiral_select', 'spiral_db_get', 'spiral_db_set', 'spiral_db_add', 'spiral_response_pool'],
}

const FIELD_DEFS = {
  spiral_slash_command: [
    { key: 'name', label: 'Name', placeholder: 'hello' },
    { key: 'description', label: 'Description', placeholder: 'Say hello' },
  ],
  spiral_command: [
    { key: 'name', label: 'Name', placeholder: 'hello' },
    { key: 'description', label: 'Description', placeholder: 'Say hello' },
    { key: 'aliases', label: 'Aliases', placeholder: 'hi,hey' },
  ],
  spiral_reply: [
    { key: 'text', label: 'Text', placeholder: 'Hello {user.name}!' },
  ],
  spiral_embed: [
    { key: 'color', label: 'Color', placeholder: '#00FF00' },
    { key: 'title', label: 'Title' },
    { key: 'description', label: 'Description' },
  ],
  spiral_field: [
    { key: 'name', label: 'Name' },
    { key: 'value', label: 'Value' },
    { key: 'inline', label: 'Inline', type: 'select', options: [['No', 'false'], ['Yes', 'true']] },
  ],
  spiral_button: [
    { key: 'label', label: 'Label', placeholder: 'Click Me' },
    { key: 'style', label: 'Style', type: 'select', options: [['Primary', 'primary'], ['Secondary', 'secondary'], ['Success', 'success'], ['Danger', 'danger']] },
    { key: 'actionId', label: 'Action ID', placeholder: 'my_btn' },
  ],
  spiral_select: [
    { key: 'placeholder', label: 'Placeholder' },
  ],
  spiral_option: [
    { key: 'label', label: 'Label' },
    { key: 'value', label: 'Value' },
  ],
  spiral_if: [{ key: 'condition', label: 'Condition', placeholder: '$db_value > 0' }],
  spiral_if_else: [{ key: 'condition', label: 'Condition', placeholder: '$db_value > 0' }],
  spiral_for_range: [
    { key: 'variable', label: 'Variable', placeholder: 'i' },
    { key: 'from', label: 'From', placeholder: '1' },
    { key: 'to', label: 'To', placeholder: '10' },
  ],
  spiral_for_list: [
    { key: 'variable', label: 'Variable', placeholder: 'item' },
    { key: 'list', label: 'List', placeholder: '$myList' },
  ],
  spiral_while: [{ key: 'condition', label: 'Condition', placeholder: '$counter < 10' }],
  spiral_db_get: [
    { key: 'scope', label: 'Scope', type: 'select', options: [['User', 'user'], ['Guild', 'guild'], ['Global', 'global']] },
    { key: 'key', label: 'Key', placeholder: 'balance' },
  ],
  spiral_db_set: [
    { key: 'scope', label: 'Scope', type: 'select', options: [['User', 'user'], ['Guild', 'guild'], ['Global', 'global']] },
    { key: 'key', label: 'Key' },
    { key: 'value', label: 'Value' },
  ],
  spiral_db_add: [
    { key: 'scope', label: 'Scope', type: 'select', options: [['User', 'user'], ['Guild', 'guild'], ['Global', 'global']] },
    { key: 'key', label: 'Key' },
    { key: 'amount', label: 'Amount' },
  ],
  spiral_db_sub: [
    { key: 'scope', label: 'Scope', type: 'select', options: [['User', 'user'], ['Guild', 'guild'], ['Global', 'global']] },
    { key: 'key', label: 'Key' },
    { key: 'amount', label: 'Amount' },
  ],
  spiral_on_hook: [
    { key: 'hook', label: 'Event', type: 'select', options: [
      ['Member Join', 'guild_member_add'], ['Member Leave', 'guild_member_remove'],
      ['Bot Ready', 'bot_ready'], ['Message Received', 'message_received'],
      ['Reaction Add', 'reaction_add'], ['Reaction Remove', 'reaction_remove'],
    ]},
  ],
  spiral_response_pool: [
    { key: 'responses', label: 'Responses (one per line)', type: 'textarea', placeholder: 'Option 1\nOption 2\nOption 3' },
  ],
  spiral_cooldown: [
    { key: 'seconds', label: 'Seconds', type: 'number' },
    { key: 'message', label: 'Message' },
  ],
  spiral_requires_permission: [
    { key: 'permission', label: 'Permission', type: 'select', options: [
      ['Administrator', 'Administrator'], ['Ban Members', 'BanMembers'],
      ['Kick Members', 'KickMembers'], ['Manage Messages', 'ManageMessages'],
    ]},
  ],
  spiral_hidden: [],
}

function BlockCard({ block, depth = 0, onRemove, parentType }) {
  const { updateBlock, setSelectedBlockId, selectedBlockId, addChildBlock, removeChildBlock, makeId, plugin, setGeneratedCode, setBlocks } = usePlugin()
  const [expanded, setExpanded] = useState(true)
  const [showAddChild, setShowAddChild] = useState(false)
  const canHaveChildren = CHILD_TYPES[block.type]
  const fields = FIELD_DEFS[block.type] || []
  const name = block.fields?.name || block.fields?.label || block.fields?.hook || block.fields?.condition || LABELS[block.type] || block.type

  const update = (key, value) => {
    updateBlock(block.id, { fields: { ...block.fields, [key]: value } })
  }

  const refresh = () => {
    setBlocks(prev => {
      const code = generateJS(prev, plugin)
      setGeneratedCode(code)
      return prev
    })
  }

  return (
    <div className={`block-card ${selectedBlockId === block.id ? 'selected' : ''}`} style={{ marginLeft: depth > 0 ? 0 : 0 }}>
      <div className="block-card-header" onClick={() => setExpanded(!expanded)}>
        <span className="block-card-type" style={{ background: COLORS[block.type] + '20', color: COLORS[block.type] }}>
          {LABELS[block.type] || block.type}
        </span>
        <span className="block-card-name">{name}</span>
        <div className="block-card-actions">
          <button className="btn-icon btn-xs" onClick={e => { e.stopPropagation(); setSelectedBlockId(block.id) }} title="Properties">
            <PencilSimple size={12} />
          </button>
          {onRemove && (
            <button className="btn-icon btn-xs danger" onClick={e => { e.stopPropagation(); onRemove(); refresh() }} title="Delete">
              <Trash size={12} />
            </button>
          )}
        </div>
      </div>

      {expanded && (
        <>
          <div className="block-card-body">
            {fields.map(f => (
              <div key={f.key} className="form-group" style={{ marginBottom: 6 }}>
                <label className="form-label">{f.label}</label>
                {f.type === 'select' ? (
                  <select className="form-input" value={block.fields?.[f.key] || ''} onChange={e => { update(f.key, e.target.value); refresh() }}>
                    {f.options.map(([l, v]) => <option key={v} value={v}>{l}</option>)}
                  </select>
                ) : f.type === 'textarea' ? (
                  <textarea className="form-input" rows={3} value={block.fields?.[f.key] || ''} onChange={e => { update(f.key, e.target.value); refresh() }} placeholder={f.placeholder || ''} />
                ) : f.type === 'number' ? (
                  <input type="number" className="form-input" value={block.fields?.[f.key] || ''} onChange={e => { update(f.key, e.target.value); refresh() }} />
                ) : (
                  <input className="form-input" value={block.fields?.[f.key] || ''} onChange={e => { update(f.key, e.target.value); refresh() }} placeholder={f.placeholder || ''} />
                )}
              </div>
            ))}
          </div>

          {canHaveChildren && (
            <div className="block-card-children">
              <div className="child-blocks-label">Children ({(block.children || []).length})</div>
              {(block.children || []).map(child => (
                <BlockCard
                  key={child.id}
                  block={child}
                  depth={depth + 1}
                  parentType={block.type}
                  onRemove={() => { removeChildBlock(block.id, child.id); refresh() }}
                />
              ))}
              <div style={{ position: 'relative' }}>
                <button className="btn btn-ghost btn-xs" onClick={() => setShowAddChild(!showAddChild)} style={{ marginTop: 4 }}>
                  <Plus size={10} /> Add child block
                </button>
                {showAddChild && (
                  <div style={{ position: 'absolute', top: '100%', left: 0, background: 'var(--surface)', border: '1px solid var(--border)', borderRadius: 'var(--radius)', padding: 4, zIndex: 20, minWidth: 160, boxShadow: 'var(--shadow-md)' }}>
                    {(CHILD_TYPES[block.type] || []).map(ct => (
                      <button
                        key={ct}
                        className="btn btn-ghost btn-xs"
                        style={{ width: '100%', justifyContent: 'flex-start', fontSize: 11 }}
                        onClick={() => {
                          addChildBlock(block.id, { type: ct, fields: { ...(BLOCK_DEFAULTS[ct] || {}) }, children: [] })
                          setShowAddChild(false)
                          refresh()
                        }}
                      >
                        <span style={{ width: 5, height: 5, borderRadius: '50%', background: COLORS[ct], flexShrink: 0 }} />
                        {LABELS[ct]}
                      </button>
                    ))}
                  </div>
                )}
              </div>
            </div>
          )}
        </>
      )}
    </div>
  )
}

export default function FormCanvas() {
  const { blocks, removeBlock, plugin, setBlocks, setGeneratedCode, makeId, addBlock } = usePlugin()
  const [showAdd, setShowAdd] = useState(false)

  const refresh = () => {
    setBlocks(prev => {
      const code = generateJS(prev, plugin)
      setGeneratedCode(code)
      return prev
    })
  }

  const moveBlock = (index, dir) => {
    const next = [...blocks]
    const target = index + dir
    if (target < 0 || target >= next.length) return
    const temp = next[index]
    next[index] = next[target]
    next[target] = temp
    setBlocks(next)
    refresh()
  }

  return (
    <div style={{ flex: 1, overflow: 'auto', padding: 20 }}>
      <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: 16 }}>
        <h2 style={{ fontSize: 16, fontWeight: 700 }}>Form Builder</h2>
        <div style={{ position: 'relative' }}>
          <button className="btn btn-primary btn-sm" onClick={() => setShowAdd(!showAdd)}>
            <Plus size={13} /> Add Block
          </button>
          {showAdd && (
            <div style={{ position: 'absolute', top: '100%', right: 0, marginTop: 4, background: 'var(--surface)', border: '1px solid var(--border)', borderRadius: 'var(--radius)', padding: 4, zIndex: 20, minWidth: 180, boxShadow: 'var(--shadow-md)' }}>
              {Object.entries(LABELS).map(([type, label]) => (
                <button
                  key={type}
                  className="btn btn-ghost btn-xs"
                  style={{ width: '100%', justifyContent: 'flex-start', fontSize: 11 }}
                  onClick={() => {
                    addBlock({ type, fields: { ...(BLOCK_DEFAULTS[type] || {}) }, children: type === 'spiral_embed' || type === 'spiral_select' ? [] : undefined })
                    setShowAdd(false)
                    refresh()
                  }}
                >
                  <span style={{ width: 5, height: 5, borderRadius: '50%', background: COLORS[type], flexShrink: 0 }} />
                  {label}
                </button>
              ))}
            </div>
          )}
        </div>
      </div>

      {blocks.length === 0 && (
        <div className="empty-state">
          <div className="empty-state-icon">🧩</div>
          <div className="empty-state-title">No blocks yet</div>
          <div className="empty-state-desc">Add a block or pick a template to get started.</div>
        </div>
      )}

      {blocks.map((block, index) => (
        <div key={block.id} style={{ display: 'flex', gap: 6, alignItems: 'flex-start' }}>
          <div style={{ display: 'flex', flexDirection: 'column', gap: 2, paddingTop: 10 }}>
            <button className="btn-icon btn-xs" onClick={() => moveBlock(index, -1)} disabled={index === 0} title="Move up">↑</button>
            <button className="btn-icon btn-xs" onClick={() => moveBlock(index, 1)} disabled={index === blocks.length - 1} title="Move down">↓</button>
          </div>
          <div style={{ flex: 1 }}>
            <BlockCard block={block} onRemove={() => { removeBlock(block.id); refresh() }} />
          </div>
        </div>
      ))}
    </div>
  )
}
