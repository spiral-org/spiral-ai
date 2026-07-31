import { usePlugin } from '../context/PluginContext'
import { X } from 'phosphor-react'
import { generateJS } from '../generators/jsGenerator'

const FIELD_DEFS = {
  spiral_slash_command: [
    { key: 'name', label: 'Command Name' },
    { key: 'description', label: 'Description' },
  ],
  spiral_command: [
    { key: 'name', label: 'Command Name' },
    { key: 'description', label: 'Description' },
    { key: 'aliases', label: 'Aliases (comma separated)' },
  ],
  spiral_reply: [
    { key: 'text', label: 'Text', hint: 'Use {user.name}, {guild.name}, {db_value} for variables' },
  ],
  spiral_embed: [
    { key: 'color', label: 'Color', hint: 'Hex color like #00FF00' },
    { key: 'title', label: 'Title' },
    { key: 'description', label: 'Description' },
    { key: 'thumbnail', label: 'Thumbnail URL' },
    { key: 'image', label: 'Image URL' },
    { key: 'footer', label: 'Footer Text' },
    { key: 'author', label: 'Author Name' },
  ],
  spiral_field: [
    { key: 'name', label: 'Name' },
    { key: 'value', label: 'Value' },
    { key: 'inline', label: 'Inline', type: 'select', options: [['No', 'false'], ['Yes', 'true']] },
  ],
  spiral_button: [
    { key: 'label', label: 'Label' },
    { key: 'style', label: 'Style', type: 'select', options: [['Primary', 'primary'], ['Secondary', 'secondary'], ['Success', 'success'], ['Danger', 'danger']] },
    { key: 'actionId', label: 'Action ID' },
  ],
  spiral_select: [
    { key: 'placeholder', label: 'Placeholder' },
  ],
  spiral_option: [
    { key: 'label', label: 'Label' },
    { key: 'value', label: 'Value' },
  ],
  spiral_if: [
    { key: 'condition', label: 'Condition', hint: '$variable > 0, $db_value == "yes"' },
  ],
  spiral_if_else: [
    { key: 'condition', label: 'Condition' },
  ],
  spiral_for_range: [
    { key: 'variable', label: 'Variable Name' },
    { key: 'from', label: 'From' },
    { key: 'to', label: 'To' },
  ],
  spiral_for_list: [
    { key: 'variable', label: 'Variable Name' },
    { key: 'list', label: 'List Expression' },
  ],
  spiral_while: [
    { key: 'condition', label: 'Condition' },
  ],
  spiral_db_get: [
    { key: 'scope', label: 'Scope', type: 'select', options: [['User', 'user'], ['Guild', 'guild'], ['Global', 'global']] },
    { key: 'key', label: 'Key' },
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
    { key: 'responses', label: 'Responses (one per line)', type: 'textarea' },
  ],
  spiral_cooldown: [
    { key: 'seconds', label: 'Seconds', type: 'number' },
    { key: 'message', label: 'Cooldown Message' },
  ],
  spiral_requires_permission: [
    { key: 'permission', label: 'Permission', type: 'select', options: [
      ['Administrator', 'Administrator'], ['Ban Members', 'BanMembers'],
      ['Kick Members', 'KickMembers'], ['Manage Messages', 'ManageMessages'],
    ]},
  ],
  spiral_hidden: [],
}

export default function PropertiesPanel() {
  const { selectedBlock, selectedBlockId, setSelectedBlockId, updateBlock, removeBlock, plugin, setBlocks, setGeneratedCode } = usePlugin()

  const refresh = () => {
    setBlocks(prev => {
      const code = generateJS(prev, plugin)
      setGeneratedCode(code)
      return prev
    })
  }

  if (!selectedBlock) {
    return (
      <div className="properties-panel">
        <div className="properties-header">Properties</div>
        <div className="properties-body">
          <div className="empty-state">
            <div className="empty-state-desc">Select a block to edit its properties.</div>
          </div>
        </div>
      </div>
    )
  }

  const configs = FIELD_DEFS[selectedBlock.type] || []

  return (
    <div className="properties-panel">
      <div className="properties-header" style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
        <span>{selectedBlock.type?.replace('spiral_', '').replace(/_/g, ' ')}</span>
        <button className="btn-icon btn-xs" onClick={() => setSelectedBlockId(null)}>
          <X size={13} />
        </button>
      </div>
      <div className="properties-body">
        {configs.length === 0 && (
          <div style={{ fontSize: 12, color: 'var(--text-muted)' }}>No editable properties for this block.</div>
        )}
        {configs.map(config => (
          <div key={config.key} className="form-group">
            <label className="form-label">{config.label}</label>
            {config.hint && (
              <div style={{ fontSize: 10, color: 'var(--text-muted)', marginBottom: 4 }}>{config.hint}</div>
            )}
            {config.type === 'select' ? (
              <select
                className="form-input"
                value={selectedBlock.fields?.[config.key] || ''}
                onChange={e => { updateBlock(selectedBlockId, { fields: { ...selectedBlock.fields, [config.key]: e.target.value } }); refresh() }}
              >
                {config.options.map(([l, v]) => <option key={v} value={v}>{l}</option>)}
              </select>
            ) : config.type === 'number' ? (
              <input type="number" className="form-input" value={selectedBlock.fields?.[config.key] || ''}
                onChange={e => { updateBlock(selectedBlockId, { fields: { ...selectedBlock.fields, [config.key]: e.target.value } }); refresh() }} />
            ) : config.type === 'textarea' ? (
              <textarea className="form-input" rows={4} value={selectedBlock.fields?.[config.key] || ''}
                onChange={e => { updateBlock(selectedBlockId, { fields: { ...selectedBlock.fields, [config.key]: e.target.value } }); refresh() }} />
            ) : (
              <input className="form-input" value={selectedBlock.fields?.[config.key] || ''}
                onChange={e => { updateBlock(selectedBlockId, { fields: { ...selectedBlock.fields, [config.key]: e.target.value } }); refresh() }} />
            )}
          </div>
        ))}

        <button
          className="btn btn-danger btn-sm"
          style={{ width: '100%', marginTop: 16 }}
          onClick={() => { removeBlock(selectedBlockId); setSelectedBlockId(null); refresh() }}
        >
          Delete Block
        </button>
      </div>
    </div>
  )
}
