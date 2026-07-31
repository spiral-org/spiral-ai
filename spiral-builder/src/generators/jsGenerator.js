export function generateJS(blocks, plugin) {
  const commands = []
  const hooks = {}

  for (const block of blocks) {
    if (block.type === 'spiral_slash_command') {
      commands.push(generateCommand(block, true))
    } else if (block.type === 'spiral_command') {
      commands.push(generateCommand(block, false))
    } else if (block.type === 'spiral_on_hook') {
      const hookName = block.fields.hook || 'bot_ready'
      if (!hooks[hookName]) hooks[hookName] = []
      hooks[hookName].push(generateHookBody(block))
    }
  }

  const commandsObj = commands.map(c => `    ${JSON.stringify(c.name)}: {
      description: ${JSON.stringify(c.description)},
      slash: ${c.slash},
      hidden: ${c.hidden || false},${c.aliases ? `\n      aliases: ${JSON.stringify(c.aliases)},` : ''}${c.usage ? `\n      usage: ${JSON.stringify(c.usage)},` : ''}${c.options.length ? `\n      options: ${JSON.stringify(c.options)},` : ''}
      execute: async (message, args, runtime) => {
${indent(c.body, 8)}
      }
    }`).join(',\n\n')

  const hooksObj = Object.entries(hooks).map(([name, bodies]) => {
    if (bodies.length === 1) {
      return `    ${JSON.stringify(name)}: async (payload, runtime) => {
      const { message, interaction, client, guild, user } = payload || {};
${indent(bodies[0], 6)
      }`
    }
    return `    ${JSON.stringify(name)}: async (payload, runtime) => {
      const { message, interaction, client, guild, user } = payload || {};
${bodies.map((b, i) => `      // Handler ${i + 1}\n${b}`).join('\n\n')}
    }`
  }).join(',\n\n')

  const config = plugin?.config || {}
  const configStr = JSON.stringify(config, null, 6).split('\n').map((l, i) => i === 0 ? l : '      ' + l).join('\n')

  return `const { EmbedBuilder, ActionRowBuilder, ButtonBuilder, StringSelectMenuBuilder } = require('discord.js');

module.exports = {
  init: async (config, runtime) => {
    console.log('[${plugin?.name || 'plugin'}] Loaded');
  },${commandsObj ? `\n\n  commands: {\n${commandsObj}\n  },` : ''}${hooksObj ? `\n\n  hooks: {\n${hooksObj}\n  },` : ''}
};

function buildEmbed(data) {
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
      embed.addFields({ name: f.name, value: f.value, inline: f.inline || false });
    }
  }
  return embed;
}

function buildComponents(buttons, selects) {
  const rows = [];
  if (buttons && buttons.length > 0) {
    const row = new ActionRowBuilder();
    for (const btn of buttons) {
      const styleMap = { primary: 1, secondary: 2, success: 3, danger: 4 };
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

function resolveStr(text, ctx) {
  if (!text) return '';
  let result = String(text);
  for (const [key, val] of (ctx || new Map())) {
    result = result.replace(new RegExp('\\\\{' + key + '\\\\}', 'g'), String(val));
    result = result.replace(new RegExp('\\\\$' + key, 'g'), String(val));
  }
  return result;
}

function resolveDBKey(key, message) {
  if (!key) return '';
  const parts = key.split(':');
  if (parts.length >= 2) {
    const scope = parts[0];
    const dbKey = parts.slice(1).join(':');
    if (scope === 'user') return (message?.author?.id || 'unknown') + '.' + dbKey;
    if (scope === 'guild') return (message?.guild?.id || 'dm') + '.' + dbKey;
    return dbKey;
  }
  return (message?.author?.id || 'unknown') + '.' + key;
}
`
}

function generateCommand(block, isSlash) {
  const name = block.fields.name || 'unnamed'
  const description = block.fields.description || ''
  const aliases = block.fields.aliases ? block.fields.aliases.split(',').map(a => a.trim()).filter(Boolean) : []
  const body = generateBody(block.children || [])

  let hidden = false
  let cooldown = null
  let usage = ''
  let options = []
  let requiresPermission = null

  for (const child of (block.children || [])) {
    if (child.type === 'spiral_hidden') hidden = true
    if (child.type === 'spiral_cooldown') cooldown = child.fields
    if (child.type === 'spiral_requires_permission') requiresPermission = child.fields.permission
    if (child.type === 'spiral_option') {
      const typeMap = { string: 3, integer: 4, boolean: 5, user: 6, channel: 7, role: 8 }
      options.push({
        type: typeMap[child.fields.optionType || 'string'] || 3,
        name: child.fields.name || '',
        description: child.fields.description || '',
        required: child.fields.required === 'true' || child.fields.required === true
      })
    }
  }

  let setupLines = []
  setupLines.push('const ctx = new Map();')
  setupLines.push('const _buttons = [];')
  setupLines.push('const _selects = [];')
  setupLines.push('let _embed = {};')
  setupLines.push('')

  if (requiresPermission) {
    setupLines.push(`if (message.member && !message.member.permissions.has('${requiresPermission}')) {`)
    setupLines.push(`  return message.reply({ content: 'You need the ${requiresPermission} permission to use this command.' });`)
    setupLines.push('}')
    setupLines.push('')
  }

  if (cooldown) {
    const secs = parseInt(cooldown.seconds) || 5
    setupLines.push(`const _cdKey = '${name}:' + (message.author?.id || message.user?.id || '');`)
    setupLines.push(`const _cdMap = runtime._cooldowns || (runtime._cooldowns = new Map());`)
    setupLines.push(`const _cdNow = Date.now();`)
    setupLines.push(`const _cdLast = _cdMap.get(_cdKey) || 0;`)
    setupLines.push(`if (_cdNow - _cdLast < ${secs * 1000}) {`)
    setupLines.push(`  return message.reply({ content: ${JSON.stringify(cooldown.message || `Wait ${cooldown.seconds} seconds before using this command again.`)} });`)
    setupLines.push('}')
    setupLines.push(`_cdMap.set(_cdKey, _cdNow);`)
    setupLines.push('')
  }

  return {
    name,
    description,
    slash: isSlash,
    hidden,
    aliases,
    usage,
    options,
    body: setupLines.join('\n') + '\n' + body
  }
}

function generateBody(children) {
  const lines = []
  for (const child of children) {
    if (child.type === 'spiral_hidden' || child.type === 'spiral_cooldown' || child.type === 'spiral_requires_permission' || child.type === 'spiral_option') continue
    lines.push(...generateBlock(child))
  }
  return lines.join('\n')
}

function generateBlock(block) {
  const lines = []
  const f = block.fields || {}
  const kids = block.children || []

  switch (block.type) {
    case 'spiral_reply': {
      lines.push(`await message.reply({ content: ${jsStr(f.text || '')}, components: buildComponents(_buttons, _selects) });`)
      break
    }
    case 'spiral_embed': {
      lines.push(`_embed = ${JSON.stringify({ color: f.color || '#00FF00', title: f.title || '', description: f.description || '', fields: [], thumbnail: f.thumbnail || '', image: f.image || '', footer: f.footer || '', author: f.author || '' })};`)
      const fieldBlocks = kids.filter(c => c.type === 'spiral_field')
      if (fieldBlocks.length) {
        lines.push(`_embed.fields = [`)
        for (const fb of fieldBlocks) {
          lines.push(`  { name: ${jsStr(fb.fields.name || '')}, value: ${jsStr(fb.fields.value || '')}, inline: ${fb.fields.inline || false} },`)
        }
        lines.push('];')
      }
      lines.push(`await message.reply({ embeds: [buildEmbed(_embed)], components: buildComponents(_buttons, _selects) });`)
      break
    }
    case 'spiral_field': {
      lines.push(`_embed.fields = _embed.fields || [];`)
      lines.push(`_embed.fields.push({ name: ${jsStr(f.name || '')}, value: ${jsStr(f.value || '')}, inline: ${f.inline || false} });`)
      break
    }
    case 'spiral_button': {
      lines.push(`_buttons.push({ label: ${jsStr(f.label || 'Button')}, style: ${jsStr(f.style || 'secondary')}, actionId: ${jsStr(f.actionId || '')} });`)
      break
    }
    case 'spiral_select': {
      const opts = kids.filter(c => c.type === 'spiral_option').map(c => ({
        label: c.fields.label || '',
        value: c.fields.value || ''
      }))
      lines.push(`_selects.push({ placeholder: ${jsStr(f.placeholder || 'Select...')}, options: ${JSON.stringify(opts)} });`)
      break
    }
    case 'spiral_response_pool': {
      const responses = f.responses || []
      if (responses.length === 1) {
        lines.push(`await message.reply({ content: ${jsStr(responses[0])} });`)
      } else if (responses.length > 1) {
        lines.push(`{ const _pool = ${JSON.stringify(responses)};`)
        lines.push(`await message.reply({ content: _pool[Math.floor(Math.random() * _pool.length)] }); }`)
      }
      break
    }
    case 'spiral_db_get': {
      const key = `${f.scope || 'user'}:${f.key || 'key'}`
      lines.push(`ctx.set("db_value", String(runtime.db.get(${jsStr(resolveDBExpr(key))}) ?? "0"));`)
      break
    }
    case 'spiral_db_set': {
      const key = `${f.scope || 'user'}:${f.key || 'key'}`
      lines.push(`runtime.db.set(${jsStr(resolveDBExpr(key))}, ${jsStr(f.value || '0')});`)
      break
    }
    case 'spiral_db_add': {
      const key = `${f.scope || 'user'}:${f.key || 'key'}`
      lines.push(`runtime.db.set(${jsStr(resolveDBExpr(key))}, (Number(runtime.db.get(${jsStr(resolveDBExpr(key))}) || 0) + ${Number(f.amount) || 0}));`)
      break
    }
    case 'spiral_db_sub': {
      const key = `${f.scope || 'user'}:${f.key || 'key'}`
      lines.push(`runtime.db.set(${jsStr(resolveDBExpr(key))}, (Number(runtime.db.get(${jsStr(resolveDBExpr(key))}) || 0) - ${Number(f.amount) || 0}));`)
      break
    }
    case 'spiral_if': {
      lines.push(`if (${jsCondition(f.condition || 'true')}) {`)
      for (const child of kids) {
        lines.push(...generateBlock(child).map(l => '  ' + l))
      }
      lines.push('}')
      break
    }
    case 'spiral_if_else': {
      lines.push(`if (${jsCondition(f.condition || 'true')}) {`)
      const thenBlocks = kids.filter((_, i) => i % 2 === 0)
      const elseBlocks = kids.filter((_, i) => i % 2 === 1)
      for (const child of thenBlocks) {
        lines.push(...generateBlock(child).map(l => '  ' + l))
      }
      lines.push('} else {')
      for (const child of elseBlocks) {
        lines.push(...generateBlock(child).map(l => '  ' + l))
      }
      lines.push('}')
      break
    }
    case 'spiral_for_range': {
      lines.push(`for (let ${f.variable || 'i'} = ${f.from || 0}; ${f.variable || 'i'} <= ${f.to || 10}; ${f.variable || 'i'}++) {`)
      for (const child of kids) {
        lines.push(...generateBlock(child).map(l => '  ' + l))
      }
      lines.push('}')
      break
    }
    case 'spiral_for_list': {
      lines.push(`for (const ${f.variable || 'item'} of String(${jsStr(f.list || '')}).split(',')) {`)
      for (const child of kids) {
        lines.push(...generateBlock(child).map(l => '  ' + l))
      }
      lines.push('}')
      break
    }
    case 'spiral_while': {
      lines.push(`{ let _w = 0; while ((${jsCondition(f.condition || 'true')}) && _w < 1000) { _w++;`)
      for (const child of kids) {
        lines.push(...generateBlock(child).map(l => '  ' + l))
      }
      lines.push('}}')
      break
    }
    case 'spiral_on_hook': {
      for (const child of kids) {
        lines.push(...generateBlock(child))
      }
      break
    }
    case 'spiral_hidden': {
      break
    }
    default: {
      lines.push(`// Unknown block: ${block.type}`)
    }
  }
  return lines
}

function generateHookBody(block) {
  const lines = []
  for (const child of (block.children || [])) {
    lines.push(...generateBlock(child))
  }
  return lines.join('\n')
}

function jsStr(s) {
  return JSON.stringify(String(s || ''))
}

function resolveDBKey(key) {
  if (!key) return ''
  if (key.includes(':')) {
    const [scope, ...rest] = key.split(':')
    const dbKey = rest.join(':')
    if (scope === 'user') return `(message?.author?.id || 'unknown') + '.${dbKey}'`
    if (scope === 'guild') return `(message?.guild?.id || 'dm') + '.${dbKey}'`
    return `'${dbKey}'`
  }
  return `(message?.author?.id || 'unknown') + '.${key}'`
}

function resolveDBExpr(expr) {
  if (expr.includes(':')) {
    const [scope, ...rest] = expr.split(':')
    const dbKey = rest.join(':')
    if (scope === 'user') return `'${dbKey}' + '.' + (message?.author?.id || '')`
    if (scope === 'guild') return `'${dbKey}' + '.' + (message?.guild?.id || 'dm')`
    return `'${dbKey}'`
  }
  return `'${expr}'`
}

function jsCondition(cond) {
  if (!cond) return 'true'
  return cond
    .replace(/\{(\w+)\}/g, (_, k) => `ctx.get("${k}")`)
    .replace(/\$(\w+)/g, (_, k) => `ctx.get("${k}")`)
}

function indent(str, spaces) {
  const pad = ' '.repeat(spaces)
  return str.split('\n').map(l => l.trim() ? pad + l : l).join('\n')
}
