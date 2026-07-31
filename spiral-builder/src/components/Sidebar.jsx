import { usePlugin } from '../context/PluginContext'
import { Cube, ListChecks, Sparkle, ArrowsOutSimple, FolderOpen, GearSix, Plus, PuzzlePiece } from 'phosphor-react'

const TEMPLATES = [
  {
    name: 'Fun',
    desc: '8ball, coinflip, dice',
    plugin: { name: 'spiral_fun', description: 'Fun commands' },
    blocks: [
      { type: 'spiral_slash_command', fields: { name: '8ball', description: 'Ask the magic 8-ball' }, children: [
        { type: 'spiral_response_pool', fields: { responses: 'It is certain.\nAsk again later.\nVery doubtful.\nYes.\nNo.\nCannot predict now.' } }
      ]},
      { type: 'spiral_slash_command', fields: { name: 'coinflip', description: 'Flip a coin' }, children: [
        { type: 'spiral_response_pool', fields: { responses: 'Heads!\nTails!' } }
      ]},
      { type: 'spiral_slash_command', fields: { name: 'dice', description: 'Roll a die' }, children: [
        { type: 'spiral_response_pool', fields: { responses: 'You rolled a 1!\nYou rolled a 2!\nYou rolled a 3!\nYou rolled a 4!\nYou rolled a 5!\nYou rolled a 6!' } }
      ]}
    ]
  },
  {
    name: 'Moderation',
    desc: 'Ban, kick, mute',
    plugin: { name: 'spiral_mod', description: 'Moderation tools' },
    blocks: [
      { type: 'spiral_slash_command', fields: { name: 'ban', description: 'Ban a user' }, children: [
        { type: 'spiral_requires_permission', fields: { permission: 'BanMembers' } },
        { type: 'spiral_embed', fields: { color: '#FF0000', title: 'User Banned', description: '{user.name} has been banned from the server.' }, children: [] }
      ]},
      { type: 'spiral_slash_command', fields: { name: 'kick', description: 'Kick a user' }, children: [
        { type: 'spiral_requires_permission', fields: { permission: 'KickMembers' } },
        { type: 'spiral_embed', fields: { color: '#FFA500', title: 'User Kicked', description: '{user.name} has been kicked.' }, children: [] }
      ]}
    ]
  },
  {
    name: 'Economy',
    desc: 'Balance, daily, pay',
    plugin: { name: 'spiral_economy', description: 'Currency system' },
    blocks: [
      { type: 'spiral_slash_command', fields: { name: 'balance', description: 'Check your coin balance' }, children: [
        { type: 'spiral_db_get', fields: { scope: 'user', key: 'balance' } },
        { type: 'spiral_embed', fields: { color: '#FFD700', title: 'Your Balance', description: '{db_value} coins' }, children: [] }
      ]},
      { type: 'spiral_slash_command', fields: { name: 'daily', description: 'Claim daily reward' }, children: [
        { type: 'spiral_db_add', fields: { scope: 'user', key: 'balance', amount: '100' } },
        { type: 'spiral_reply', fields: { text: 'You claimed 100 coins!' } }
      ]}
    ]
  },
  {
    name: 'Welcome',
    desc: 'Join/leave messages',
    plugin: { name: 'spiral_welcome', description: 'Welcome system' },
    blocks: [
      { type: 'spiral_on_hook', fields: { hook: 'guild_member_add' }, children: [
        { type: 'spiral_embed', fields: { color: '#00FF00', title: 'Welcome!', description: 'Welcome to the server, {user.name}!' }, children: [] }
      ]},
      { type: 'spiral_on_hook', fields: { hook: 'guild_member_remove' }, children: [
        { type: 'spiral_embed', fields: { color: '#FF0000', title: 'Goodbye!', description: '{user.name} has left.' }, children: [] }
      ]}
    ]
  },
  {
    name: 'Blank',
    desc: 'Start fresh',
    plugin: { name: 'my-plugin', description: '' },
    blocks: []
  }
]

const BLOCK_TYPES = [
  { type: 'spiral_slash_command', label: 'Slash Command', color: 'var(--accent)' },
  { type: 'spiral_command', label: 'Prefix Command', color: 'var(--accent)' },
  { type: 'spiral_reply', label: 'Reply', color: 'var(--success)' },
  { type: 'spiral_embed', label: 'Embed', color: 'var(--purple)' },
  { type: 'spiral_button', label: 'Button', color: 'var(--teal)' },
  { type: 'spiral_select', label: 'Select Menu', color: 'var(--teal)' },
  { type: 'spiral_response_pool', label: 'Random Response', color: 'var(--success)' },
  { type: 'spiral_if', label: 'If', color: 'var(--warning)' },
  { type: 'spiral_if_else', label: 'If/Else', color: 'var(--warning)' },
  { type: 'spiral_for_range', label: 'For Loop', color: 'var(--warning)' },
  { type: 'spiral_while', label: 'While Loop', color: 'var(--warning)' },
  { type: 'spiral_db_get', label: 'DB Get', color: 'var(--danger)' },
  { type: 'spiral_db_set', label: 'DB Set', color: 'var(--danger)' },
  { type: 'spiral_db_add', label: 'DB Add', color: 'var(--danger)' },
  { type: 'spiral_on_hook', label: 'Event Hook', color: 'var(--text-dim)' },
  { type: 'spiral_cooldown', label: 'Cooldown', color: 'var(--text-dim)' },
  { type: 'spiral_requires_permission', label: 'Permission', color: 'var(--text-dim)' },
  { type: 'spiral_hidden', label: 'Hidden', color: 'var(--text-dim)' },
]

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
  spiral_hidden: {},
}

export default function Sidebar({ onOpenMyPlugins, onOpenSettings }) {
  const { mode, setMode, addBlock, setBlocks, updatePlugin, makeId } = usePlugin()

  const loadTemplate = (template) => {
    const assignIds = (list) => list.map(b => ({
      ...b,
      id: makeId(),
      children: b.children ? assignIds(b.children) : []
    }))
    setBlocks(assignIds(template.blocks))
    if (template.plugin) updatePlugin(template.plugin)
  }

  const handleAddBlock = (type) => {
    addBlock({
      type,
      fields: { ...(BLOCK_DEFAULTS[type] || {}) },
      children: type === 'spiral_embed' ? [] : type === 'spiral_select' ? [] : type === 'spiral_command' || type === 'spiral_slash_command' ? [] : undefined
    })
  }

  return (
    <div className="sidebar">
      <div className="sidebar-brand">
        <div className="sidebar-brand-icon"><PuzzlePiece size={14} weight="fill" /></div>
        Spiral Builder
      </div>

      <div className="mode-tabs">
        {[
          { id: 'form', icon: ListChecks, label: 'Forms' },
          { id: 'blockly', icon: Cube, label: 'Blocks' },
          { id: 'dragdrop', icon: ArrowsOutSimple, label: 'Drag' },
          { id: 'ai', icon: Sparkle, label: 'AI' },
        ].map(m => (
          <button
            key={m.id}
            className={`mode-tab ${mode === m.id ? 'active' : ''}`}
            onClick={() => setMode(m.id)}
          >
            <m.icon size={14} /> {m.label}
          </button>
        ))}
      </div>

      <div className="sidebar-content">
        <div className="sidebar-section">
          <div className="sidebar-section-title">Templates</div>
          <div className="template-grid">
            {TEMPLATES.map(t => (
              <div key={t.name} className="template-card" onClick={() => loadTemplate(t)}>
                <div className="template-card-name">{t.name}</div>
                <div className="template-card-desc">{t.desc}</div>
              </div>
            ))}
          </div>
        </div>

        <div className="sidebar-section">
          <div className="sidebar-section-title">Add Block</div>
          <div style={{ display: 'flex', flexDirection: 'column', gap: 3 }}>
            {BLOCK_TYPES.map(item => (
              <button
                key={item.type}
                className="btn btn-ghost btn-sm"
                style={{ justifyContent: 'flex-start', paddingLeft: 8, fontSize: 12 }}
                onClick={() => handleAddBlock(item.type)}
              >
                <span style={{ width: 6, height: 6, borderRadius: '50%', background: item.color, flexShrink: 0 }} />
                <Plus size={10} style={{ opacity: 0.4 }} /> {item.label}
              </button>
            ))}
          </div>
        </div>

        <div className="sidebar-section">
          <div className="sidebar-section-title">Saved</div>
          <button className="btn btn-secondary btn-sm" style={{ width: '100%' }} onClick={onOpenMyPlugins}>
            <FolderOpen size={13} /> My Plugins
          </button>
        </div>
      </div>
    </div>
  )
}
