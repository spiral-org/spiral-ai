import { useState } from 'react'
import { usePlugin } from '../context/PluginContext'
import { Plus, Trash, CaretDown, CaretRight } from 'phosphor-react'

const BLOCK_DEFAULTS = {
  spiral_slash_command: { name: '', description: '' },
  spiral_command: { name: '', description: '', aliases: '' },
  spiral_reply: { text: '' },
  spiral_embed: { color: '#00FF00', title: '', description: '' },
  spiral_field: { name: '', value: '', inline: 'false' },
  spiral_button: { label: 'Click Me', style: 'secondary', actionId: '' },
  spiral_select: { placeholder: 'Pick an option...' },
  spiral_option: { label: '', value: '' },
  spiral_if: { condition: '' },
  spiral_if_else: { condition: '' },
  spiral_for_range: { variable: 'i', from: '1', to: '10' },
  spiral_for_list: { variable: 'item', list: '' },
  spiral_while: { condition: '' },
  spiral_db_get: { scope: 'user', key: 'balance' },
  spiral_db_set: { scope: 'user', key: 'balance', value: '0' },
  spiral_db_add: { scope: 'user', key: 'balance', amount: '100' },
  spiral_db_sub: { scope: 'user', key: 'balance', amount: '100' },
  spiral_on_hook: { hook: 'guild_member_add' },
  spiral_response_pool: { responses: '' },
  spiral_cooldown: { seconds: '5', message: '' },
  spiral_requires_permission: { permission: 'Administrator' },
  spiral_hidden: {}
}

const BLOCK_LABELS = {
  spiral_slash_command: 'Slash Command',
  spiral_command: 'Prefix Command',
  spiral_reply: 'Reply',
  spiral_embed: 'Embed',
  spiral_field: 'Embed Field',
  spiral_button: 'Button',
  spiral_select: 'Select Menu',
  spiral_option: 'Select Option',
  spiral_if: 'If',
  spiral_if_else: 'If/Else',
  spiral_for_range: 'For Range',
  spiral_for_list: 'For Each',
  spiral_while: 'While',
  spiral_db_get: 'DB Get',
  spiral_db_set: 'DB Set',
  spiral_db_add: 'DB Add',
  spiral_db_sub: 'DB Subtract',
  spiral_on_hook: 'Event Hook',
  spiral_response_pool: 'Random Response',
  spiral_cooldown: 'Cooldown',
  spiral_requires_permission: 'Require Permission',
  spiral_hidden: 'Hidden'
}

export default function FormCanvas() {
  const { blocks, setBlocks, setSelectedBlockId } = usePlugin()
  const [expanded, setExpanded] = useState({})

  const addBlock = (type) => {
    const id = 'block_' + Date.now() + '_' + Math.random().toString(36).slice(2, 8)
    setBlocks([...blocks, { id, type, fields: { ...BLOCK_DEFAULTS[type] }, children: [] }])
  }

  const updateField = (id, key, value) => {
    setBlocks(blocks.map(b => b.id === id ? { ...b, fields: { ...b.fields, [key]: value } } : b))
  }

  const removeBlock = (id) => {
    setBlocks(blocks.filter(b => b.id !== id))
  }

  const toggleExpand = (id) => {
    setExpanded(prev => ({ ...prev, [id]: !prev[id] }))
  }

  const moveBlock = (index, dir) => {
    const newBlocks = [...blocks]
    const target = index + dir
    if (target < 0 || target >= newBlocks.length) return
    const temp = newBlocks[index]
    newBlocks[index] = newBlocks[target]
    newBlocks[target] = temp
    setBlocks(newBlocks)
  }

  const FIELD_CONFIGS = {
    spiral_slash_command: [
      { key: 'name', label: 'Command Name', placeholder: 'hello' },
      { key: 'description', label: 'Description', placeholder: 'Say hello' }
    ],
    spiral_command: [
      { key: 'name', label: 'Command Name', placeholder: 'hello' },
      { key: 'description', label: 'Description', placeholder: 'Say hello' },
      { key: 'aliases', label: 'Aliases (comma separated)', placeholder: 'hi,hey' }
    ],
    spiral_reply: [
      { key: 'text', label: 'Reply Text', placeholder: 'Hello {user.name}!' }
    ],
    spiral_embed: [
      { key: 'color', label: 'Color', placeholder: '#00FF00' },
      { key: 'title', label: 'Title', placeholder: 'Title' },
      { key: 'description', label: 'Description', placeholder: 'Description' }
    ],
    spiral_field: [
      { key: 'name', label: 'Field Name' },
      { key: 'value', label: 'Field Value' },
      { key: 'inline', label: 'Inline', type: 'select', options: [['No', 'false'], ['Yes', 'true']] }
    ],
    spiral_button: [
      { key: 'label', label: 'Button Label' },
      { key: 'style', label: 'Style', type: 'select', options: [['Primary', 'primary'], ['Secondary', 'secondary'], ['Success', 'success'], ['Danger', 'danger']] },
      { key: 'actionId', label: 'Action ID', placeholder: 'my_button' }
    ],
    spiral_select: [
      { key: 'placeholder', label: 'Placeholder' }
    ],
    spiral_option: [
      { key: 'label', label: 'Label' },
      { key: 'value', label: 'Value' }
    ],
    spiral_if: [
      { key: 'condition', label: 'Condition', placeholder: '$db_value > 0' }
    ],
    spiral_if_else: [
      { key: 'condition', label: 'Condition', placeholder: '$db_value > 0' }
    ],
    spiral_for_range: [
      { key: 'variable', label: 'Variable', placeholder: 'i' },
      { key: 'from', label: 'From' },
      { key: 'to', label: 'To' }
    ],
    spiral_for_list: [
      { key: 'variable', label: 'Variable', placeholder: 'item' },
      { key: 'list', label: 'List', placeholder: '$myList' }
    ],
    spiral_while: [
      { key: 'condition', label: 'Condition', placeholder: '$counter < 10' }
    ],
    spiral_db_get: [
      { key: 'scope', label: 'Scope', type: 'select', options: [['User', 'user'], ['Guild', 'guild'], ['Global', 'global']] },
      { key: 'key', label: 'Key', placeholder: 'balance' }
    ],
    spiral_db_set: [
      { key: 'scope', label: 'Scope', type: 'select', options: [['User', 'user'], ['Guild', 'guild'], ['Global', 'global']] },
      { key: 'key', label: 'Key', placeholder: 'balance' },
      { key: 'value', label: 'Value' }
    ],
    spiral_db_add: [
      { key: 'scope', label: 'Scope', type: 'select', options: [['User', 'user'], ['Guild', 'guild'], ['Global', 'global']] },
      { key: 'key', label: 'Key', placeholder: 'balance' },
      { key: 'amount', label: 'Amount', placeholder: '100' }
    ],
    spiral_db_sub: [
      { key: 'scope', label: 'Scope', type: 'select', options: [['User', 'user'], ['Guild', 'guild'], ['Global', 'global']] },
      { key: 'key', label: 'Key', placeholder: 'balance' },
      { key: 'amount', label: 'Amount', placeholder: '100' }
    ],
    spiral_on_hook: [
      { key: 'hook', label: 'Event', type: 'select', options: [
        ['Member Join', 'guild_member_add'],
        ['Member Leave', 'guild_member_remove'],
        ['Bot Ready', 'bot_ready'],
        ['Message Received', 'message_received'],
        ['Reaction Add', 'reaction_add'],
        ['Reaction Remove', 'reaction_remove']
      ]}
    ],
    spiral_response_pool: [
      { key: 'responses', label: 'Responses (one per line)', type: 'textarea', placeholder: 'It is certain\nAsk again later\nVery doubtful' }
    ],
    spiral_cooldown: [
      { key: 'seconds', label: 'Seconds', type: 'number' },
      { key: 'message', label: 'Cooldown Message (optional)' }
    ],
    spiral_requires_permission: [
      { key: 'permission', label: 'Permission', type: 'select', options: [
        ['Administrator', 'Administrator'],
        ['Ban Members', 'BanMembers'],
        ['Kick Members', 'KickMembers'],
        ['Manage Messages', 'ManageMessages']
      ]}
    ],
    spiral_hidden: []
  }

  const renderField = (block, config) => {
    if (config.type === 'select') {
      return (
        <select
          key={config.key}
          className="form-input"
          value={block.fields[config.key] || ''}
          onChange={e => updateField(block.id, config.key, e.target.value)}
        >
          {config.options.map(([label, value]) => (
            <option key={value} value={value}>{label}</option>
          ))}
        </select>
      )
    }
    if (config.type === 'textarea') {
      return (
        <textarea
          key={config.key}
          className="form-input"
          value={block.fields[config.key] || ''}
          onChange={e => updateField(block.id, config.key, e.target.value)}
          placeholder={config.placeholder || ''}
          rows={3}
        />
      )
    }
    if (config.type === 'number') {
      return (
        <input
          key={config.key}
          type="number"
          className="form-input"
          value={block.fields[config.key] || ''}
          onChange={e => updateField(block.id, config.key, e.target.value)}
        />
      )
    }
    return (
      <input
        key={config.key}
        className="form-input"
        value={block.fields[config.key] || ''}
        onChange={e => updateField(block.id, config.key, e.target.value)}
        placeholder={config.placeholder || ''}
      />
    )
  }

  return (
    <div className="form-canvas">
      <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: 16 }}>
        <h2 style={{ fontSize: 16, fontWeight: 600 }}>Form Builder</h2>
        <div style={{ display: 'flex', gap: 4, flexWrap: 'wrap' }}>
          {Object.keys(BLOCK_DEFAULTS).map(type => (
            <button
              key={type}
              className="btn btn-secondary btn-sm"
              onClick={() => addBlock(type)}
            >
              <Plus size={12} /> {BLOCK_LABELS[type]}
            </button>
          ))}
        </div>
      </div>

      {blocks.length === 0 && (
        <div className="empty-state">
          <div className="empty-state-title">No blocks yet</div>
          <div className="empty-state-desc">Click a block button above to add one.</div>
        </div>
      )}

      {blocks.map((block, index) => {
        const configs = FIELD_CONFIGS[block.type] || []
        const isExpanded = expanded[block.id] !== false

        return (
          <div key={block.id} className="form-command-card">
            <div className="form-command-header">
              <div style={{ display: 'flex', alignItems: 'center', gap: 8 }}>
                <button className="btn-icon" onClick={() => toggleExpand(block.id)}>
                  {isExpanded ? <CaretDown size={14} /> : <CaretRight size={14} />}
                </button>
                <span className="form-command-title">
                  {BLOCK_LABELS[block.type] || block.type}
                  {block.fields.name ? `: ${block.fields.name}` : ''}
                </span>
              </div>
              <div style={{ display: 'flex', gap: 4 }}>
                <button className="btn-icon" onClick={() => moveBlock(index, -1)} disabled={index === 0}>↑</button>
                <button className="btn-icon" onClick={() => moveBlock(index, 1)} disabled={index === blocks.length - 1}>↓</button>
                <button className="btn-icon" onClick={() => setSelectedBlockId(block.id)} title="Edit in properties">✎</button>
                <button className="btn-icon" onClick={() => removeBlock(block.id)} style={{ color: 'var(--danger)' }}>
                  <Trash size={14} />
                </button>
              </div>
            </div>

            {isExpanded && configs.length > 0 && (
              <div style={{ display: 'grid', gap: 8 }}>
                {configs.map(config => (
                  <div key={config.key} className="form-group" style={{ marginBottom: 0 }}>
                    <label className="form-label">{config.label}</label>
                    {renderField(block, config)}
                  </div>
                ))}
              </div>
            )}
          </div>
        )
      })}
    </div>
  )
}
