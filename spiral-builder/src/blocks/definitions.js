import * as Blockly from 'blockly/core'
import { javascriptGenerator, Order } from 'blockly/javascript'

const SPIRAL_COLOUR = {
  command: 210,
  response: 120,
  embed: 270,
  component: 170,
  logic: 30,
  loop: 60,
  data: 0,
  event: 240,
  setting: 180
}

const blockDefs = [
  {
    type: 'spiral_slash_command',
    message0: 'SLASH COMMAND %1 %2',
    args0: [
      { type: 'field_input', name: 'NAME', text: 'command_name' },
      { type: 'field_input', name: 'DESCRIPTION', text: 'Description' }
    ],
    message1: 'do %1',
    args1: [{ type: 'input_statement', name: 'BODY' }],
    colour: SPIRAL_COLOUR.command,
    tooltip: 'A Discord slash command',
    previousStatement: null,
    nextStatement: null
  },
  {
    type: 'spiral_command',
    message0: 'PREFIX COMMAND %1 %2 aliases: %3',
    args0: [
      { type: 'field_input', name: 'NAME', text: 'command_name' },
      { type: 'field_input', name: 'DESCRIPTION', text: 'Description' },
      { type: 'field_input', name: 'ALIASES', text: '' }
    ],
    message1: 'do %1',
    args1: [{ type: 'input_statement', name: 'BODY' }],
    colour: SPIRAL_COLOUR.command,
    tooltip: 'A prefix-based command (!command)',
    previousStatement: null,
    nextStatement: null
  },
  {
    type: 'spiral_reply',
    message0: 'REPLY %1',
    args0: [{ type: 'field_input', name: 'TEXT', text: 'Hello!' }],
    colour: SPIRAL_COLOUR.response,
    tooltip: 'Reply to the user',
    previousStatement: null,
    nextStatement: null
  },
  {
    type: 'spiral_embed',
    message0: 'EMBED color: %1 title: %2',
    args0: [
      { type: 'field_input', name: 'COLOR', text: '#00FF00' },
      { type: 'field_input', name: 'TITLE', text: 'Title' }
    ],
    message1: 'description: %1',
    args1: [{ type: 'field_input', name: 'DESCRIPTION', text: 'Description' }],
    message2: 'fields %1',
    args2: [{ type: 'input_statement', name: 'FIELDS' }],
    colour: SPIRAL_COLOUR.embed,
    tooltip: 'A rich Discord embed',
    previousStatement: null,
    nextStatement: null
  },
  {
    type: 'spiral_field',
    message0: 'FIELD %1 = %2 inline: %3',
    args0: [
      { type: 'field_input', name: 'NAME', text: 'Field Name' },
      { type: 'field_input', name: 'VALUE', text: 'Field Value' },
      { type: 'field_dropdown', name: 'INLINE', options: [['false', 'false'], ['true', 'true']] }
    ],
    colour: SPIRAL_COLOUR.embed,
    tooltip: 'Add a field to an embed',
    previousStatement: null,
    nextStatement: null
  },
  {
    type: 'spiral_button',
    message0: 'BUTTON "%1" style: %2 id: %3',
    args0: [
      { type: 'field_input', name: 'LABEL', text: 'Click Me' },
      { type: 'field_dropdown', name: 'STYLE', options: [
        ['primary', 'primary'],
        ['secondary', 'secondary'],
        ['success', 'success'],
        ['danger', 'danger']
      ]},
      { type: 'field_input', name: 'ACTION_ID', text: 'btn_id' }
    ],
    colour: SPIRAL_COLOUR.component,
    tooltip: 'Add a button component',
    previousStatement: null,
    nextStatement: null
  },
  {
    type: 'spiral_select',
    message0: 'SELECT MENU "%1"',
    args0: [{ type: 'field_input', name: 'PLACEHOLDER', text: 'Pick an option...' }],
    message1: 'options %1',
    args1: [{ type: 'input_statement', name: 'OPTIONS' }],
    colour: SPIRAL_COLOUR.component,
    tooltip: 'A select menu',
    previousStatement: null,
    nextStatement: null
  },
  {
    type: 'spiral_option',
    message0: 'OPTION "%1" value: "%2"',
    args0: [
      { type: 'field_input', name: 'LABEL', text: 'Option Label' },
      { type: 'field_input', name: 'VALUE', text: 'option_value' }
    ],
    colour: SPIRAL_COLOUR.component,
    tooltip: 'A select menu option',
    previousStatement: null,
    nextStatement: null
  },
  {
    type: 'spiral_if',
    message0: 'IF %1',
    args0: [{ type: 'field_input', name: 'CONDITION', text: '$db_value > 0' }],
    message1: 'do %1',
    args1: [{ type: 'input_statement', name: 'BODY' }],
    colour: SPIRAL_COLOUR.logic,
    tooltip: 'If condition is true',
    previousStatement: null,
    nextStatement: null
  },
  {
    type: 'spiral_if_else',
    message0: 'IF %1',
    args0: [{ type: 'field_input', name: 'CONDITION', text: '$db_value > 0' }],
    message1: 'then %1',
    args1: [{ type: 'input_statement', name: 'THEN' }],
    message2: 'else %1',
    args2: [{ type: 'input_statement', name: 'ELSE' }],
    colour: SPIRAL_COLOUR.logic,
    tooltip: 'If/else',
    previousStatement: null,
    nextStatement: null
  },
  {
    type: 'spiral_for_range',
    message0: 'FOR %1 FROM %2 TO %3',
    args0: [
      { type: 'field_input', name: 'VARIABLE', text: 'i' },
      { type: 'field_input', name: 'FROM', text: '1' },
      { type: 'field_input', name: 'TO', text: '10' }
    ],
    message1: 'do %1',
    args1: [{ type: 'input_statement', name: 'BODY' }],
    colour: SPIRAL_COLOUR.loop,
    tooltip: 'Loop from A to B',
    previousStatement: null,
    nextStatement: null
  },
  {
    type: 'spiral_for_list',
    message0: 'FOR EACH %1 IN %2',
    args0: [
      { type: 'field_input', name: 'VARIABLE', text: 'item' },
      { type: 'field_input', name: 'LIST', text: '$myList' }
    ],
    message1: 'do %1',
    args1: [{ type: 'input_statement', name: 'BODY' }],
    colour: SPIRAL_COLOUR.loop,
    tooltip: 'Loop through a list',
    previousStatement: null,
    nextStatement: null
  },
  {
    type: 'spiral_while',
    message0: 'WHILE %1',
    args0: [{ type: 'field_input', name: 'CONDITION', text: '$counter < 10' }],
    message1: 'do %1',
    args1: [{ type: 'input_statement', name: 'BODY' }],
    colour: SPIRAL_COLOUR.loop,
    tooltip: 'While condition is true',
    previousStatement: null,
    nextStatement: null
  },
  {
    type: 'spiral_db_get',
    message0: 'DB GET %1 : %2',
    args0: [
      { type: 'field_dropdown', name: 'SCOPE', options: [['user', 'user'], ['guild', 'guild'], ['global', 'global']] },
      { type: 'field_input', name: 'KEY', text: 'balance' }
    ],
    colour: SPIRAL_COLOUR.data,
    tooltip: 'Read from database',
    previousStatement: null,
    nextStatement: null
  },
  {
    type: 'spiral_db_set',
    message0: 'DB SET %1 : %2 = %3',
    args0: [
      { type: 'field_dropdown', name: 'SCOPE', options: [['user', 'user'], ['guild', 'guild'], ['global', 'global']] },
      { type: 'field_input', name: 'KEY', text: 'balance' },
      { type: 'field_input', name: 'VALUE', text: '0' }
    ],
    colour: SPIRAL_COLOUR.data,
    tooltip: 'Write to database',
    previousStatement: null,
    nextStatement: null
  },
  {
    type: 'spiral_db_add',
    message0: 'DB ADD %1 : %2 + %3',
    args0: [
      { type: 'field_dropdown', name: 'SCOPE', options: [['user', 'user'], ['guild', 'guild'], ['global', 'global']] },
      { type: 'field_input', name: 'KEY', text: 'balance' },
      { type: 'field_input', name: 'AMOUNT', text: '100' }
    ],
    colour: SPIRAL_COLOUR.data,
    tooltip: 'Add to database value',
    previousStatement: null,
    nextStatement: null
  },
  {
    type: 'spiral_db_sub',
    message0: 'DB SUB %1 : %2 - %3',
    args0: [
      { type: 'field_dropdown', name: 'SCOPE', options: [['user', 'user'], ['guild', 'guild'], ['global', 'global']] },
      { type: 'field_input', name: 'KEY', text: 'balance' },
      { type: 'field_input', name: 'AMOUNT', text: '100' }
    ],
    colour: SPIRAL_COLOUR.data,
    tooltip: 'Subtract from database value',
    previousStatement: null,
    nextStatement: null
  },
  {
    type: 'spiral_on_hook',
    message0: 'ON EVENT %1',
    args0: [{
      type: 'field_dropdown',
      name: 'HOOK',
      options: [
        ['Member Join', 'guild_member_add'],
        ['Member Leave', 'guild_member_remove'],
        ['Bot Ready', 'bot_ready'],
        ['Message Received', 'message_received'],
        ['Reaction Add', 'reaction_add'],
        ['Reaction Remove', 'reaction_remove']
      ]
    }],
    message1: 'do %1',
    args1: [{ type: 'input_statement', name: 'BODY' }],
    colour: SPIRAL_COLOUR.event,
    tooltip: 'Listen for a bot event',
    previousStatement: null,
    nextStatement: null
  },
  {
    type: 'spiral_response_pool',
    message0: 'RANDOM RESPONSE',
    args0: [],
    message1: 'options %1',
    args1: [{ type: 'field_input', name: 'RESPONSES', text: 'Option 1 | Option 2 | Option 3' }],
    colour: SPIRAL_COLOUR.response,
    tooltip: 'Pick a random response',
    previousStatement: null,
    nextStatement: null
  },
  {
    type: 'spiral_cooldown',
    message0: 'COOLDOWN %1 sec %2',
    args0: [
      { type: 'field_number', name: 'SECONDS', value: 5, min: 1, max: 3600 },
      { type: 'field_input', name: 'MESSAGE', text: '' }
    ],
    colour: SPIRAL_COLOUR.setting,
    tooltip: 'Add cooldown to command',
    previousStatement: null,
    nextStatement: null
  },
  {
    type: 'spiral_requires_permission',
    message0: 'REQUIRES PERMISSION %1',
    args0: [{
      type: 'field_dropdown',
      name: 'PERMISSION',
      options: [
        ['Administrator', 'Administrator'],
        ['Ban Members', 'BanMembers'],
        ['Kick Members', 'KickMembers'],
        ['Manage Messages', 'ManageMessages'],
        ['Manage Channels', 'ManageChannels'],
        ['Manage Roles', 'ManageRoles']
      ]
    }],
    colour: SPIRAL_COLOUR.setting,
    tooltip: 'Require a permission to use this command',
    previousStatement: null,
    nextStatement: null
  },
  {
    type: 'spiral_hidden',
    message0: 'HIDDEN',
    args0: [],
    colour: SPIRAL_COLOUR.setting,
    tooltip: 'Hide command from help listing',
    previousStatement: null,
    nextStatement: null
  }
]

// Register blocks
Blockly.common.defineBlocks(blockDefs)

// Generators
javascriptGenerator.forBlock['spiral_slash_command'] = function(block) {
  const name = block.getFieldValue('NAME')
  const desc = block.getFieldValue('DESCRIPTION')
  const body = javascriptGenerator.statementToCode(block, 'BODY')
  return `// SLASH_COMMAND ${name} "${desc}"\n${body}\n`
}

javascriptGenerator.forBlock['spiral_command'] = function(block) {
  const name = block.getFieldValue('NAME')
  const desc = block.getFieldValue('DESCRIPTION')
  const aliases = block.getFieldValue('ALIASES')
  const body = javascriptGenerator.statementToCode(block, 'BODY')
  return `// COMMAND ${name} "${desc}"${aliases ? ` aliases: ${aliases}` : ''}\n${body}\n`
}

javascriptGenerator.forBlock['spiral_reply'] = function(block) {
  const text = block.getFieldValue('TEXT')
  return `await message.reply({ content: ${JSON.stringify(text)} });\n`
}

javascriptGenerator.forBlock['spiral_embed'] = function(block) {
  const color = block.getFieldValue('COLOR')
  const title = block.getFieldValue('TITLE')
  const desc = block.getFieldValue('DESCRIPTION')
  const fields = javascriptGenerator.statementToCode(block, 'FIELDS')
  return `_embed = { color: ${JSON.stringify(color)}, title: ${JSON.stringify(title)}, description: ${JSON.stringify(desc)}, fields: [] };\n${fields}await message.reply({ embeds: [buildEmbed(_embed)] });\n`
}

javascriptGenerator.forBlock['spiral_field'] = function(block) {
  const name = block.getFieldValue('NAME')
  const value = block.getFieldValue('VALUE')
  const inline = block.getFieldValue('INLINE')
  return `_embed.fields.push({ name: ${JSON.stringify(name)}, value: ${JSON.stringify(value)}, inline: ${inline} });\n`
}

javascriptGenerator.forBlock['spiral_button'] = function(block) {
  const label = block.getFieldValue('LABEL')
  const style = block.getFieldValue('STYLE')
  const actionId = block.getFieldValue('ACTION_ID')
  return `_buttons.push({ label: ${JSON.stringify(label)}, style: ${JSON.stringify(style)}, actionId: ${JSON.stringify(actionId)} });\n`
}

javascriptGenerator.forBlock['spiral_select'] = function(block) {
  const placeholder = block.getFieldValue('PLACEHOLDER')
  const options = javascriptGenerator.statementToCode(block, 'OPTIONS')
  return `_selects.push({ placeholder: ${JSON.stringify(placeholder)}, options: [] });\n${options}`
}

javascriptGenerator.forBlock['spiral_option'] = function(block) {
  const label = block.getFieldValue('LABEL')
  const value = block.getFieldValue('VALUE')
  return `_selects[_selects.length - 1].options.push({ label: ${JSON.stringify(label)}, value: ${JSON.stringify(value)} });\n`
}

javascriptGenerator.forBlock['spiral_if'] = function(block) {
  const cond = block.getFieldValue('CONDITION')
  const body = javascriptGenerator.statementToCode(block, 'BODY')
  return `if (${cond}) {\n${body}}\n`
}

javascriptGenerator.forBlock['spiral_if_else'] = function(block) {
  const cond = block.getFieldValue('CONDITION')
  const thenCode = javascriptGenerator.statementToCode(block, 'THEN')
  const elseCode = javascriptGenerator.statementToCode(block, 'ELSE')
  return `if (${cond}) {\n${thenCode}} else {\n${elseCode}}\n`
}

javascriptGenerator.forBlock['spiral_for_range'] = function(block) {
  const v = block.getFieldValue('VARIABLE')
  const from = block.getFieldValue('FROM')
  const to = block.getFieldValue('TO')
  const body = javascriptGenerator.statementToCode(block, 'BODY')
  return `for (let ${v} = ${from}; ${v} <= ${to}; ${v}++) {\n${body}}\n`
}

javascriptGenerator.forBlock['spiral_for_list'] = function(block) {
  const v = block.getFieldValue('VARIABLE')
  const list = block.getFieldValue('LIST')
  const body = javascriptGenerator.statementToCode(block, 'BODY')
  return `for (const ${v} of String(${list}).split(',')) {\n${body}}\n`
}

javascriptGenerator.forBlock['spiral_while'] = function(block) {
  const cond = block.getFieldValue('CONDITION')
  const body = javascriptGenerator.statementToCode(block, 'BODY')
  return `while (${cond}) {\n${body}}\n`
}

javascriptGenerator.forBlock['spiral_db_get'] = function(block) {
  const scope = block.getFieldValue('SCOPE')
  const key = block.getFieldValue('KEY')
  return `ctx.set("db_value", runtime.db.get(${JSON.stringify(scope + ':' + key)}));\n`
}

javascriptGenerator.forBlock['spiral_db_set'] = function(block) {
  const scope = block.getFieldValue('SCOPE')
  const key = block.getFieldValue('KEY')
  const value = block.getFieldValue('VALUE')
  return `runtime.db.set(${JSON.stringify(scope + ':' + key)}, ${JSON.stringify(value)});\n`
}

javascriptGenerator.forBlock['spiral_db_add'] = function(block) {
  const scope = block.getFieldValue('SCOPE')
  const key = block.getFieldValue('KEY')
  const amount = block.getFieldValue('AMOUNT')
  return `runtime.db.set(${JSON.stringify(scope + ':' + key)}, (Number(runtime.db.get(${JSON.stringify(scope + ':' + key)})) || 0) + ${amount});\n`
}

javascriptGenerator.forBlock['spiral_db_sub'] = function(block) {
  const scope = block.getFieldValue('SCOPE')
  const key = block.getFieldValue('KEY')
  const amount = block.getFieldValue('AMOUNT')
  return `runtime.db.set(${JSON.stringify(scope + ':' + key)}, (Number(runtime.db.get(${JSON.stringify(scope + ':' + key)})) || 0) - ${amount});\n`
}

javascriptGenerator.forBlock['spiral_on_hook'] = function(block) {
  const hook = block.getFieldValue('HOOK')
  const body = javascriptGenerator.statementToCode(block, 'BODY')
  return `// ON ${hook}\n${body}\n`
}

javascriptGenerator.forBlock['spiral_response_pool'] = function(block) {
  const responses = block.getFieldValue('RESPONSES')
  const items = responses.split('|').map(s => s.trim()).filter(Boolean)
  if (items.length === 0) return ''
  if (items.length === 1) return `await message.reply({ content: ${JSON.stringify(items[0])} });\n`
  return `{ const _pool = ${JSON.stringify(items)}; await message.reply({ content: _pool[Math.floor(Math.random() * _pool.length)] }); }\n`
}

javascriptGenerator.forBlock['spiral_cooldown'] = function(block) {
  const secs = block.getFieldValue('SECONDS')
  const msg = block.getFieldValue('MESSAGE')
  return `// COOLDOWN ${secs}s${msg ? ` "${msg}"` : ''}\n`
}

javascriptGenerator.forBlock['spiral_requires_permission'] = function(block) {
  const perm = block.getFieldValue('PERMISSION')
  return `if (!message.member.permissions.has('${perm}')) return message.reply({ content: 'You need the ${perm} permission.' });\n`
}

javascriptGenerator.forBlock['spiral_hidden'] = function() {
  return '// HIDDEN\n'
}

export { blockDefs }
