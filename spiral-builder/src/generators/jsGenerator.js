/**
 * Unified Code Generator
 * Input:  blocks[] + plugin{} (context format)
 * Output: complete JS plugin module string
 *
 * Block format:
 * { id, type, fields: {lowercase}, children: [] }
 */

const HELPER_DEPS = `function buildEmbed(data) {
  const embed = new EmbedBuilder();
  if (data.color) embed.setColor(data.color);
  if (data.title) embed.setTitle(data.title);
  if (data.description) embed.setDescription(data.description);
  if (data.thumbnail) embed.setThumbnail(data.thumbnail);
  if (data.image) embed.setImage(data.image);
  if (data.footer) embed.setFooter({ text: data.footer });
  if (data.author) embed.setAuthor({ name: data.author });
  if (data.url) embed.setURL(data.url);
  if (data.fields) {
    for (const f of data.fields) {
      embed.addFields({ name: f.name, value: String(f.value), inline: f.inline || false });
    }
  }
  return embed;
}

function buildComponents(buttons, selects) {
  const rows = [];
  if (buttons && buttons.length > 0) {
    const row = new ActionRowBuilder();
    const styleMap = { primary: 1, secondary: 2, success: 3, danger: 4 };
    for (const btn of buttons) {
      row.addComponents(
        new ButtonBuilder()
          .setCustomId(btn.actionId || 'btn_' + Math.random().toString(36).slice(2, 8))
          .setLabel(btn.label)
          .setStyle(styleMap[btn.style] || 2)
      );
    }
    rows.push(row);
  }
  if (selects && selects.length > 0) {
    for (const sel of selects) {
      const row = new ActionRowBuilder();
      const menu = new StringSelectMenuBuilder()
        .setCustomId(sel.customId || 'select_' + Math.random().toString(36).slice(2, 8))
        .setPlaceholder(sel.placeholder || 'Select an option');
      for (const opt of (sel.options || [])) {
        menu.addOptions({ label: opt.label, value: opt.value });
      }
      row.addComponents(menu);
      rows.push(row);
    }
  }
  return rows;
}

function resolveDBKey(key, userId, guildId) {
  if (!key) return '';
  const parts = key.split(':');
  if (parts.length >= 2) {
    const scope = parts[0];
    const dbKey = parts.slice(1).join(':');
    if (scope === 'user') return (userId || 'unknown') + '.' + dbKey;
    if (scope === 'guild') return (guildId || 'dm') + '.' + dbKey;
    return dbKey;
  }
  return (userId || 'unknown') + '.' + key;
}`

export function generateJS(blocks, plugin) {
  const commands = []
  const hooks = {}

  for (const block of (blocks || [])) {
    if (block.type === 'spiral_slash_command') {
      commands.push(generateCommand(block, true))
    } else if (block.type === 'spiral_command') {
      commands.push(generateCommand(block, false))
    } else if (block.type === 'spiral_on_hook') {
      const hookName = block.fields?.hook || 'bot_ready'
      if (!hooks[hookName]) hooks[hookName] = []
      hooks[hookName].push(generateBody(block.children || []))
    }
  }

  const commandsBlock = commands.length > 0
    ? `\n  commands: {\n${commands.map(c => renderCommand(c)).join(',\n\n')}\n  },`
    : ''

  const hooksBlock = Object.keys(hooks).length > 0
    ? `\n  hooks: {\n${Object.entries(hooks).map(([name, bodies]) => renderHook(name, bodies)).join(',\n\n')}\n  },`
    : ''

  const pluginName = plugin?.name || 'plugin'

  return `const { EmbedBuilder, ActionRowBuilder, ButtonBuilder, StringSelectMenuBuilder } = require('discord.js');

module.exports = {
  init: async (config, runtime) => {
    console.log('[${pluginName}] Loaded');
  },${commandsBlock}${hooksBlock}
};

${HELPER_DEPS}
`
}

function generateCommand(block, isSlash) {
  const f = block.fields || {}
  const name = f.name || 'unnamed'
  const description = f.description || ''
  const aliases = f.aliases ? String(f.aliases).split(',').map(a => a.trim()).filter(Boolean) : []

  let hidden = false
  let cooldownSeconds = 0
  let cooldownMessage = ''
  let requiresPermission = ''
  const slashOptions = []

  const body = generateBody(block.children || [])

  for (const child of (block.children || [])) {
    if (child.type === 'spiral_hidden') hidden = true
    if (child.type === 'spiral_cooldown') {
      cooldownSeconds = parseInt(child.fields?.seconds) || 0
      cooldownMessage = child.fields?.message || ''
    }
    if (child.type === 'spiral_requires_permission') {
      requiresPermission = child.fields?.permission || ''
    }
    if (child.type === 'spiral_option') {
      const typeMap = { string: 3, integer: 4, boolean: 5, user: 6, channel: 7, role: 8 }
      slashOptions.push({
        type: typeMap[child.fields?.optionType || 'string'] || 3,
        name: child.fields?.name || '',
        description: child.fields?.description || '',
        required: child.fields?.required === 'true' || child.fields?.required === true
      })
    }
  }

  return {
    name,
    description,
    slash: isSlash,
    hidden,
    aliases,
    cooldownSeconds,
    cooldownMessage,
    requiresPermission,
    slashOptions,
    body
  }
}

function generateBody(children) {
  const lines = []
  for (const child of children) {
    if (child.type === 'spiral_hidden' || child.type === 'spiral_cooldown' ||
        child.type === 'spiral_requires_permission' || child.type === 'spiral_option') continue
    lines.push(...generateBlock(child))
  }
  return lines.join('\n')
}

function generateBlock(block) {
  const f = block.fields || {}
  const kids = block.children || []

  switch (block.type) {
    case 'spiral_reply': {
      return [`await message.reply({ content: ${q(f.text || '')}, components: buildComponents(_buttons, _selects) });`]
    }
    case 'spiral_embed': {
      const embedData = {
        color: f.color || '#00FF00',
        title: f.title || '',
        description: f.description || '',
        thumbnail: f.thumbnail || '',
        image: f.image || '',
        footer: f.footer || '',
        author: f.author || '',
        fields: []
      }
      for (const kid of kids) {
        if (kid.type === 'spiral_field') {
          embedData.fields.push({
            name: kid.fields?.name || '',
            value: kid.fields?.value || '',
            inline: kid.fields?.inline === 'true' || kid.fields?.inline === true
          })
        }
      }
      return [`_embed = ${JSON.stringify(embedData, null, 2).replace(/\n/g, '\n  ')};`,
              `await message.reply({ embeds: [buildEmbed(_embed)], components: buildComponents(_buttons, _selects) });`]
    }
    case 'spiral_field': {
      return [`_embed.fields = _embed.fields || [];`,
              `_embed.fields.push({ name: ${q(f.name || '')}, value: ${q(f.value || '')}, inline: ${f.inline === 'true' || f.inline === true} });`]
    }
    case 'spiral_button': {
      return [`_buttons.push({ label: ${q(f.label || 'Button')}, style: ${q(f.style || 'secondary')}, actionId: ${q(f.actionId || '')} });`]
    }
    case 'spiral_select': {
      const opts = kids.filter(c => c.type === 'spiral_option').map(c => ({
        label: c.fields?.label || '',
        value: c.fields?.value || ''
      }))
      return [`_selects.push({ placeholder: ${q(f.placeholder || 'Select...')}, options: ${JSON.stringify(opts)} });`]
    }
    case 'spiral_option': {
      return [] // handled by parent spiral_select
    }
    case 'spiral_response_pool': {
      const responses = parseResponses(f.responses)
      if (responses.length === 0) return []
      if (responses.length === 1) {
        return [`await message.reply({ content: ${q(responses[0])} });`]
      }
      return [`{ const _pool = ${JSON.stringify(responses)};`,
              `await message.reply({ content: _pool[Math.floor(Math.random() * _pool.length)] }); }`]
    }
    case 'spiral_db_get': {
      const key = `${f.scope || 'user'}:${f.key || 'key'}`
      return [`ctx.set("db_value", String(runtime.db.get(resolveDBKey(${q(key)}, userId, guildId)) ?? "0"));`]
    }
    case 'spiral_db_set': {
      const key = `${f.scope || 'user'}:${f.key || 'key'}`
      return [`runtime.db.set(resolveDBKey(${q(key)}, userId, guildId), ${q(f.value || '0')});`]
    }
    case 'spiral_db_add': {
      const key = `${f.scope || 'user'}:${f.key || 'key'}`
      return [`{ const _k = resolveDBKey(${q(key)}, userId, guildId);`,
              `runtime.db.set(_k, (Number(runtime.db.get(_k)) || 0) + ${Number(f.amount) || 0}); }`]
    }
    case 'spiral_db_sub': {
      const key = `${f.scope || 'user'}:${f.key || 'key'}`
      return [`{ const _k = resolveDBKey(${q(key)}, userId, guildId);`,
              `runtime.db.set(_k, (Number(runtime.db.get(_k)) || 0) - ${Number(f.amount) || 0}); }`]
    }
    case 'spiral_if': {
      const lines = [`if (${f.condition || 'true'}) {`]
      for (const child of kids) {
        lines.push(...generateBlock(child).map(l => '  ' + l))
      }
      lines.push('}')
      return lines
    }
    case 'spiral_if_else': {
      const thenKids = kids[0]?.children || []
      const elseKids = kids[1]?.children || []
      const lines = [`if (${f.condition || 'true'}) {`]
      for (const child of thenKids) {
        lines.push(...generateBlock(child).map(l => '  ' + l))
      }
      lines.push('} else {')
      for (const child of elseKids) {
        lines.push(...generateBlock(child).map(l => '  ' + l))
      }
      lines.push('}')
      return lines
    }
    case 'spiral_for_range': {
      const v = f.variable || 'i'
      const lines = [`for (let ${v} = ${f.from || 0}; ${v} <= ${f.to || 10}; ${v}++) {`]
      for (const child of kids) {
        lines.push(...generateBlock(child).map(l => '  ' + l))
      }
      lines.push('}')
      return lines
    }
    case 'spiral_for_list': {
      const v = f.variable || 'item'
      const lines = [`for (const ${v} of String(${f.list || ''}).split(',')) {`]
      for (const child of kids) {
        lines.push(...generateBlock(child).map(l => '  ' + l))
      }
      lines.push('}')
      return lines
    }
    case 'spiral_while': {
      const lines = [`{ let _w = 0; while ((${f.condition || 'true'}) && _w < 1000) { _w++;`]
      for (const child of kids) {
        lines.push(...generateBlock(child).map(l => '  ' + l))
      }
      lines.push('}}')
      return lines
    }
    case 'spiral_try': {
      const lines = ['try {']
      for (const child of kids) {
        lines.push(...generateBlock(child).map(l => '  ' + l))
      }
      lines.push('} catch (_err) {')
      lines.push(`  ctx.set("error", _err.message || String(_err));`)
      lines.push('}')
      return lines
    }
    case 'spiral_send': {
      return [`await message.channel.send({ content: ${q(f.text || '')} });`]
    }
    case 'spiral_cooldown': {
      return [] // handled as metadata in generateCommand
    }
    case 'spiral_requires_permission': {
      return [] // handled as metadata in generateCommand
    }
    case 'spiral_hidden': {
      return [] // handled as metadata in generateCommand
    }
    case 'spiral_on_hook': {
      return [] // handled at top level
    }
    default: {
      return [`// Unknown block: ${block.type}`]
    }
  }
}

function renderCommand(cmd) {
  const lines = []
  lines.push(`    ${JSON.stringify(cmd.name)}: {`)
  lines.push(`      description: ${JSON.stringify(cmd.description)},`)
  lines.push(`      slash: ${cmd.slash},`)
  lines.push(`      hidden: ${cmd.hidden},`)

  if (cmd.aliases.length > 0) {
    lines.push(`      aliases: ${JSON.stringify(cmd.aliases)},`)
  }
  if (cmd.slashOptions.length > 0) {
    lines.push(`      options: ${JSON.stringify(cmd.slashOptions)},`)
  }

  lines.push(`      execute: async (message, args, runtime) => {`)
  lines.push(`        const userId = message.author?.id || message.user?.id || '';`)
  lines.push(`        const guildId = message.guild?.id || 'dm';`)
  lines.push(`        const ctx = new Map();`)
  lines.push(`        const _buttons = [];`)
  lines.push(`        const _selects = [];`)
  lines.push(`        let _embed = {};`)

  if (cmd.requiresPermission) {
    lines.push('')
    lines.push(`        if (message.member && !message.member.permissions.has('${cmd.requiresPermission}')) {`)
    lines.push(`          return message.reply({ content: 'You need the ${cmd.requiresPermission} permission.' });`)
    lines.push(`        }`)
  }

  if (cmd.cooldownSeconds > 0) {
    lines.push('')
    lines.push(`        const _cdKey = '${cmd.name}:' + userId;`)
    lines.push(`        const _cdMap = runtime._cooldowns || (runtime._cooldowns = new Map());`)
    lines.push(`        const _cdNow = Date.now();`)
    lines.push(`        if (_cdNow - (_cdMap.get(_cdKey) || 0) < ${cmd.cooldownSeconds * 1000}) {`)
    lines.push(`          return message.reply({ content: ${q(cmd.cooldownMessage || `Wait ${cmd.cooldownSeconds} seconds.`)} });`)
    lines.push(`        }`)
    lines.push(`        _cdMap.set(_cdKey, _cdNow);`)
  }

  if (cmd.body) {
    lines.push('')
    const bodyLines = cmd.body.split('\n')
    for (const line of bodyLines) {
      lines.push(`        ${line}`)
    }
  }

  lines.push(`      }`)
  lines.push(`    }`)
  return lines.join('\n')
}

function renderHook(name, bodies) {
  const lines = []
  lines.push(`    ${JSON.stringify(name)}: async (payload, runtime) => {`)
  lines.push(`      const { message, interaction, client, guild, user } = payload || {};`)
  lines.push(`      const userId = user?.id || message?.author?.id || '';`)
  lines.push(`      const guildId = guild?.id || message?.guild?.id || 'dm';`)
  lines.push(`      const ctx = new Map();`)

  for (let i = 0; i < bodies.length; i++) {
    if (bodies.length > 1) lines.push(`      // Handler ${i + 1}`)
    const bodyLines = bodies[i].split('\n')
    for (const line of bodyLines) {
      lines.push(`      ${line}`)
    }
  }

  lines.push(`    }`)
  return lines.join('\n')
}

function parseResponses(input) {
  if (!input) return []
  if (Array.isArray(input)) return input.filter(Boolean)
  return String(input).split(/[|\n]/).map(s => s.trim()).filter(Boolean)
}

function q(s) {
  return JSON.stringify(String(s || ''))
}
