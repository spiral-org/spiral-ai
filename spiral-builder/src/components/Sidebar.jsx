import { usePlugin } from '../context/PluginContext'
import { Cube, ListChecks, Sparkle, FolderOpen, Plus } from 'phosphor-react'

const TEMPLATES = [
  {
    name: 'Fun Commands',
    desc: '8ball, coinflip, dice',
    blocks: [
      { type: 'spiral_slash_command', fields: { name: '8ball', description: 'Ask the magic 8-ball' }, children: [
        { type: 'spiral_response_pool', fields: { responses: ['It is certain.', 'Ask again later.', 'My reply is no.', 'Very doubtful.', 'Yes.', 'No.'] } }
      ]},
      { type: 'spiral_slash_command', fields: { name: 'coinflip', description: 'Flip a coin' }, children: [
        { type: 'spiral_response_pool', fields: { responses: ['Heads!', 'Tails!'] } }
      ]},
      { type: 'spiral_slash_command', fields: { name: 'dice', description: 'Roll a six-sided die' }, children: [
        { type: 'spiral_response_pool', fields: { responses: ['You rolled a 1!', 'You rolled a 2!', 'You rolled a 3!', 'You rolled a 4!', 'You rolled a 5!', 'You rolled a 6!'] } }
      ]}
    ]
  },
  {
    name: 'Moderation',
    desc: 'Ban, kick, mute, warn',
    blocks: [
      { type: 'spiral_slash_command', fields: { name: 'ban', description: 'Ban a user' }, children: [
        { type: 'spiral_requires_permission', fields: { permission: 'BanMembers' } },
        { type: 'spiral_embed', fields: { color: '#FF0000', title: 'User Banned', description: '{user.name} has been banned.' } }
      ]},
      { type: 'spiral_slash_command', fields: { name: 'kick', description: 'Kick a user' }, children: [
        { type: 'spiral_requires_permission', fields: { permission: 'KickMembers' } },
        { type: 'spiral_embed', fields: { color: '#FFA500', title: 'User Kicked', description: '{user.name} has been kicked.' } }
      ]}
    ]
  },
  {
    name: 'Economy',
    desc: 'Balance, daily, pay',
    blocks: [
      { type: 'spiral_slash_command', fields: { name: 'balance', description: 'Check your coin balance' }, children: [
        { type: 'spiral_db_get', fields: { scope: 'user', key: 'balance' } },
        { type: 'spiral_embed', fields: { color: '#FFD700', title: 'Your Balance', description: '{db_value} coins' } }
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
    blocks: [
      { type: 'spiral_on_hook', fields: { hook: 'guild_member_add' }, children: [
        { type: 'spiral_embed', fields: { color: '#00FF00', title: 'Welcome!', description: 'Welcome to the server, {user.name}!' } }
      ]},
      { type: 'spiral_on_hook', fields: { hook: 'guild_member_remove' }, children: [
        { type: 'spiral_embed', fields: { color: '#FF0000', title: 'Goodbye!', description: '{user.name} has left the server.' } }
      ]}
    ]
  },
  {
    name: 'Blank',
    desc: 'Start from scratch',
    blocks: []
  }
]

export default function Sidebar({ onOpenMyPlugins }) {
  const { mode, setMode, addBlock, setBlocks } = usePlugin()

  const handleTemplate = (template) => {
    const withIds = (blockList) => blockList.map(b => ({
      ...b,
      id: 'block_' + Date.now() + '_' + Math.random().toString(36).slice(2, 8),
      children: b.children ? withIds(b.children) : undefined
    }))
    setBlocks(withIds(template.blocks))
  }

  return (
    <div className="sidebar">
      <div className="sidebar-brand">
        <span>🌀 Spiral Builder</span>
      </div>

      <div className="mode-tabs">
        <button
          className={`mode-tab ${mode === 'blockly' ? 'active' : ''}`}
          onClick={() => setMode('blockly')}
        >
          <Cube size={16} /> Blocks
        </button>
        <button
          className={`mode-tab ${mode === 'form' ? 'active' : ''}`}
          onClick={() => setMode('form')}
        >
          <ListChecks size={16} /> Forms
        </button>
        <button
          className={`mode-tab ${mode === 'ai' ? 'active' : ''}`}
          onClick={() => setMode('ai')}
        >
          <Sparkle size={16} /> AI
        </button>
      </div>

      <div className="sidebar-content">
        <div className="sidebar-section-title">Templates</div>
        <div className="template-grid">
          {TEMPLATES.map(t => (
            <div key={t.name} className="template-card" onClick={() => handleTemplate(t)}>
              <div className="template-card-name">{t.name}</div>
              <div className="template-card-desc">{t.desc}</div>
            </div>
          ))}
        </div>

        {mode === 'blockly' && (
          <>
            <div className="sidebar-section-title">Add Block</div>
            <div style={{ display: 'flex', flexDirection: 'column', gap: 4 }}>
              {[
                { label: 'Slash Command', type: 'spiral_slash_command', color: '#5b7b9a' },
                { label: 'Prefix Command', type: 'spiral_command', color: '#5b7b9a' },
                { label: 'Reply', type: 'spiral_reply', color: '#6b8f6b' },
                { label: 'Embed', type: 'spiral_embed', color: '#7b5ba0' },
                { label: 'Button', type: 'spiral_button', color: '#5b9a8a' },
                { label: 'Select Menu', type: 'spiral_select', color: '#5b9a8a' },
                { label: 'If', type: 'spiral_if', color: '#b09050' },
                { label: 'If/Else', type: 'spiral_if_else', color: '#b09050' },
                { label: 'For Range', type: 'spiral_for_range', color: '#b09050' },
                { label: 'While', type: 'spiral_while', color: '#b09050' },
                { label: 'DB Get', type: 'spiral_db_get', color: '#b06060' },
                { label: 'DB Set', type: 'spiral_db_set', color: '#b06060' },
                { label: 'DB Add', type: 'spiral_db_add', color: '#b06060' },
                { label: 'Event Hook', type: 'spiral_on_hook', color: '#888' },
                { label: 'Response Pool', type: 'spiral_response_pool', color: '#6b8f6b' },
                { label: 'Cooldown', type: 'spiral_cooldown', color: '#888' }
              ].map(item => (
                <button
                  key={item.type}
                  className="btn btn-secondary btn-sm"
                  style={{ justifyContent: 'flex-start', borderLeftColor: item.color, borderLeftWidth: 3 }}
                  onClick={() => addBlock({ type: item.type, fields: {}, children: [] })}
                >
                  <Plus size={12} /> {item.label}
                </button>
              ))}
            </div>
          </>
        )}

        <div className="sidebar-section-title" style={{ marginTop: 20 }}>Saved Plugins</div>
        <button className="btn btn-secondary btn-sm" style={{ width: '100%' }} onClick={onOpenMyPlugins}>
          <FolderOpen size={14} /> My Plugins
        </button>
      </div>
    </div>
  )
}
