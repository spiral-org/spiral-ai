const { stripInlineComment, isBlockStarter, isStatement, STATEMENTS, HIDDEN_KEYWORDS, normalizeTiny } = require('./keywords');
const { compileExpression, compileSetAssignment, splitArgs } = require('./expressions');
const path = require('path');
const fs = require('fs');

class SpiCompiler {
  compile(source, manifest, pluginDir) {
    this.pluginDir = pluginDir || null;
    this.useModules = [];
    const lines = this.parseLines(source);
    const blocks = this.parseBlocks(lines);
    return this.compileModule(blocks, manifest);
  }

  parseLines(source) {
    const lines = [];
    for (const raw of source.split('\n')) {
      const trimmed = raw.trim();
      if (trimmed === '' || trimmed.startsWith('#') || trimmed.startsWith('//')) continue;
      const cleaned = stripInlineComment(trimmed);
      if (cleaned) lines.push(cleaned);
    }
    return lines;
  }

  parseBlocks(lines) {
    const blocks = [];
    let i = 0;
    while (i < lines.length) {
      let line = lines[i];
      const normalized = normalizeTiny(line);
      const expanded = Array.isArray(normalized) ? normalized : [normalized];
      lines.splice(i, 1, ...expanded);
      line = lines[i];

      const firstWord = line.split(/\s/)[0];

      if (firstWord === 'END') { i++; continue; }
      if (firstWord === 'ELSE' || line.trim().startsWith('ELSE IF') || firstWord === 'CATCH') { i++; continue; }

      if (firstWord === 'use') {
        const moduleName = line.slice(3).trim();
        blocks.push({ type: 'use', moduleName, line: -1 });
        i++;
        continue;
      }

      if (isBlockStarter(firstWord)) {
        const block = this.parseBlock(lines, i);
        blocks.push(block.node);
        i = block.nextIndex;
      } else if (STATEMENTS.has(firstWord) || firstWord === 'RESPONSE' || firstWord === 'REPLY') {
        blocks.push({ type: 'statement', line });
        i++;
      } else {
        blocks.push({ type: 'inline_js', line });
        i++;
      }
    }
    return blocks;
  }

  parseBlock(lines, startIndex) {
    const line = lines[startIndex];
    const firstWord = line.split(/\s/)[0];
    const rest = line.slice(firstWord.length).trim();

    const block = { type: firstWord, args: rest, children: [], meta: {} };

    if (firstWord === 'COMMAND' || firstWord === 'SLASH_COMMAND') {
      const m = rest.match(/^(\S+)\s+"([^"]*)"/);
      if (m) { block.meta.name = m[1]; block.meta.description = m[2]; }
      else { block.meta.name = rest.split(/\s/)[0]; block.meta.description = ''; }
      block.meta.isSlash = firstWord === 'SLASH_COMMAND';
      block.meta.options = [];
      block.meta.aliases = [];
      block.meta.cooldown = 0;
      block.meta.cooldownMessage = '';
      block.meta.requiresArgs = '';
      block.meta.requiresPermission = '';
      block.meta.hidden = false;
    } else if (firstWord === 'ON_BUTTON') {
      block.meta.customId = rest.trim();
    } else if (firstWord === 'ON_SELECT') {
      block.meta.customId = rest.trim();
    } else if (firstWord === 'ON_HOOK') {
      block.meta.hookName = rest.trim();
    } else if (firstWord === 'EMBED') {
      block.meta.color = rest.replace(/^"|"$/g, '').trim() || '#00FF00';
      block.meta.fields = [];
      block.meta.title = '';
      block.meta.description = '';
      block.meta.thumbnail = '';
      block.meta.image = '';
      block.meta.footer = '';
      block.meta.footerIcon = '';
      block.meta.author = '';
      block.meta.authorIcon = '';
      block.meta.authorUrl = '';
      block.meta.url = '';
      block.meta.timestamp = false;
    } else if (firstWord === 'SELECT') {
      block.meta.placeholder = rest.replace(/^"|"$/g, '').trim() || 'Select an option';
      block.meta.multi = line.includes('MULTI');
      block.meta.options = [];
    } else if (firstWord === 'FOR') {
      const rangeMatch = rest.match(/^\$(\w+)\s+FROM\s+(.+?)\s+TO\s+(.+)$/);
      if (rangeMatch) {
        block.meta.varName = rangeMatch[1];
        block.meta.from = rangeMatch[2].trim();
        block.meta.to = rangeMatch[3].trim();
        block.meta.forType = 'range';
      } else {
        const listMatch = rest.match(/^\$(\w+)\s+IN\s+(.+)$/);
        if (listMatch) {
          block.meta.varName = listMatch[1];
          block.meta.listExpr = listMatch[2].trim();
          block.meta.forType = 'list';
        }
      }
    } else if (firstWord === 'WHILE') {
      block.meta.condition = rest;
    } else if (firstWord === 'IF') {
      block.meta.condition = rest;
    } else if (firstWord === 'TRY') {
      block.meta.catchVar = '';
    }

    let i = startIndex + 1;
    let depth = 1;
    while (i < lines.length && depth > 0) {
      const current = lines[i];
      const cw = current.split(/\s/)[0];
      const normResult = normalizeTiny(current);
      const cwNorm = Array.isArray(normResult) ? normResult[0].split(/\s/)[0] : normResult.split(/\s/)[0];

      if (cw === 'END') {
        depth--;
        if (depth === 0) { i++; break; }
        block.children.push({ type: 'statement', line: current });
        i++; continue;
      }

      if (firstWord === 'IF' && cw === 'ELSE') { break; }
      if (firstWord === 'IF' && current.trim().startsWith('ELSE IF')) { break; }
      if (firstWord === 'TRY' && cw === 'CATCH') { break; }

      if (isBlockStarter(cw) || isBlockStarter(cwNorm)) {
        const topLevelBlocks = ['COMMAND', 'SLASH_COMMAND', 'ON_HOOK', 'ON_BUTTON', 'ON_SELECT'];
        if (topLevelBlocks.includes(firstWord) && (topLevelBlocks.includes(cw) || topLevelBlocks.includes(cwNorm))) {
          break;
        }
        const nested = this.parseBlock(lines, i);
        block.children.push(nested.node);
        i = nested.nextIndex;
      } else {
        const cNormalized = normalizeTiny(current);
        const cNormLines = Array.isArray(cNormalized) ? cNormalized : [cNormalized];
        let isMeta = false;
        for (const nl of cNormLines) {
          const nw = nl.split(/\s/)[0];
          const metaKeywords = ['ALIASES', 'COOLDOWN', 'REQUIRES_ARGS', 'REQUIRES_PERMISSION', 'OPTION', 'HIDDEN', 'TITLE', 'DESCRIPTION', 'THUMBNAIL', 'IMAGE', 'FOOTER', 'AUTHOR', 'URL', 'TIMESTAMP', 'FIELD'];
          if (metaKeywords.includes(nw)) { isMeta = true; break; }
        }
        if (isMeta) {
          for (const nl of cNormLines) {
            this.processMetaLine(block, nl);
          }
          i++; continue;
        }
        if (cw === 'use' || cwNorm === 'use') {
          block.useStmts = block.useStmts || [];
          block.useStmts.push(current.slice(3).trim());
          i++; continue;
        }
        if (cNormalized === 'RESPONSE_POOL') {
          block.children.push({ type: 'RESPONSE_POOL', children: [], meta: {} });
        } else if (cNormLines.length > 1 && cNormLines[0] === 'RESPONSE_POOL') {
          block.children.push({ type: 'RESPONSE_POOL', children: [], meta: {} });
          for (let idx = 1; idx < cNormLines.length - 1; idx++) {
            block.children.push({ type: 'response', line: cNormLines[idx] });
          }
        } else if (typeof cNormalized === 'string' && cNormalized.startsWith('RESPONSE ')) {
          block.children.push({ type: 'statement', line: cNormalized });
        } else if (typeof cNormalized === 'string' && cNormalized.startsWith('#')) {
          block.children.push({ type: 'statement', line: cNormalized.split('\n')[0] });
        } else {
          block.children.push({ type: 'statement', line: cNormalized });
        }
        i++;
      }
    }

    if (firstWord === 'IF') {
      const elseBranches = this.parseElseChain(lines, i, block);
      if (elseBranches) {
        block.elseChain = elseBranches.elseIfs;
        block.elseBody = elseBranches.elseBody;
        i = elseBranches.nextIndex;
      }
    }

    if (firstWord === 'TRY') {
      const catchBranch = this.parseCatch(lines, i, block);
      if (catchBranch) {
        block.catchBody = catchBranch.body;
        block.catchVar = catchBranch.varName;
        i = catchBranch.nextIndex;
      }
    }

    if (firstWord === 'RESPONSE_POOL') {
      while (i < lines.length) {
        const poolLine = lines[i];
        if (poolLine === 'END') { i++; break; }
        block.children.push({ type: 'response', line: poolLine });
        i++;
      }
    }

    return { node: block, nextIndex: i };
  }

  parseElseChain(lines, startIndex) {
    let i = startIndex;
    const elseIfs = [];
    let elseBody = null;

    while (i < lines.length) {
      const line = lines[i];
      const cw = line.split(/\s/)[0];

      if (line.trim().startsWith('ELSE IF')) {
        const condition = line.slice('ELSE IF'.length).trim();
        i++;
        const childLines = [];
        let depth = 1;
        while (i < lines.length && depth > 0) {
          const cl = lines[i];
          const clw = cl.split(/\s/)[0];
          if (clw === 'END') { depth--; if (depth === 0) { i++; break; } }
          if (isBlockStarter(clw)) depth++;
          childLines.push(cl);
          i++;
        }
        elseIfs.push({ condition, children: this.parseBlocks(childLines) });
      } else if (cw === 'ELSE') {
        i++;
        const childLines = [];
        let depth = 1;
        while (i < lines.length && depth > 0) {
          const cl = lines[i];
          const clw = cl.split(/\s/)[0];
          if (clw === 'END') { depth--; if (depth === 0) { i++; break; } }
          if (isBlockStarter(clw)) depth++;
          childLines.push(cl);
          i++;
        }
        elseBody = this.parseBlocks(childLines);
        break;
      } else { break; }
    }

    return { elseIfs, elseBody, nextIndex: i };
  }

  parseCatch(lines, startIndex) {
    let i = startIndex;
    const line = lines[i];
    const varMatch = line.match(/^CATCH\s+\$(\w+)$/);
    const varName = varMatch ? varMatch[1] : 'error';
    i++;

    const childLines = [];
    let depth = 1;
    while (i < lines.length && depth > 0) {
      const cl = lines[i];
      const clw = cl.split(/\s/)[0];
      if (clw === 'END') { depth--; if (depth === 0) { i++; break; } }
      if (isBlockStarter(clw)) depth++;
      childLines.push(cl);
      i++;
    }

    return { body: this.parseBlocks(childLines), varName, nextIndex: i };
  }

  processMetaLine(block, line) {
    const firstWord = line.split(/\s/)[0];
    const rest = line.slice(firstWord.length).trim();

    if (!block.meta) return false;

    if (firstWord === 'OPTION' && (block.type === 'COMMAND' || block.type === 'SLASH_COMMAND')) {
      const m = rest.match(/^(\w+)\s+(\S+)\s+"([^"]+)"\s*(REQUIRED|OPTIONAL)?/);
      if (m) block.meta.options.push({ type: m[1], name: m[2], description: m[3], required: m[4] === 'REQUIRED' });
      return true;
    } else if (firstWord === 'ALIASES') {
      block.meta.aliases = rest.split(',').map(a => a.trim());
      return true;
    } else if (firstWord === 'COOLDOWN') {
      const parts = rest.split(/\s+/);
      block.meta.cooldown = parseInt(parts[0], 10) || 0;
      if (parts.length > 1) block.meta.cooldownMessage = parts.slice(1).join(' ').replace(/^"|"$/g, '');
      return true;
    } else if (firstWord === 'REQUIRES_ARGS') {
      block.meta.requiresArgs = rest.replace(/^"|"$/g, '');
      return true;
    } else if (firstWord === 'REQUIRES_PERMISSION') {
      block.meta.requiresPermission = rest;
      return true;
    } else if (firstWord === 'HIDDEN') {
      block.meta.hidden = true;
      return true;
    } else if (block.type === 'EMBED') {
      if (firstWord === 'TITLE') { block.meta.title = rest.replace(/^"|"$/g, ''); return true; }
      if (firstWord === 'DESCRIPTION') { block.meta.description = rest.replace(/^"|"$/g, ''); return true; }
      if (firstWord === 'THUMBNAIL') { block.meta.thumbnail = rest.replace(/^"|"$/g, ''); return true; }
      if (firstWord === 'IMAGE') { block.meta.image = rest.replace(/^"|"$/g, ''); return true; }
      if (firstWord === 'FOOTER') {
        const fParts = splitArgs(rest);
        block.meta.footer = (fParts[0] || '').replace(/^"|"$/g, '');
        block.meta.footerIcon = (fParts[1] || '').replace(/^"|"$/g, '');
        return true;
      }
      if (firstWord === 'AUTHOR') {
        const aParts = splitArgs(rest);
        block.meta.author = (aParts[0] || '').replace(/^"|"$/g, '');
        block.meta.authorIcon = (aParts[1] || '').replace(/^"|"$/g, '');
        block.meta.authorUrl = (aParts[2] || '').replace(/^"|"$/g, '');
        return true;
      }
      if (firstWord === 'URL') { block.meta.url = rest.replace(/^"|"$/g, ''); return true; }
      if (firstWord === 'TIMESTAMP') { block.meta.timestamp = true; return true; }
      if (firstWord === 'FIELD') {
        const fMatch = rest.match(/"([^"]+)"\s+"([^"]+)"(?:\s+INLINE)?/);
        if (fMatch) block.meta.fields.push({ name: fMatch[1], value: fMatch[2], inline: rest.includes('INLINE') });
        return true;
      }
    } else if (block.type === 'SELECT') {
      if (firstWord === 'OPTION') {
        const oMatch = rest.match(/"([^"]+)"\s+VALUE\s+(\S+)/);
        if (oMatch) block.meta.options.push({ label: oMatch[1], value: oMatch[2] });
        return true;
      }
    }
    return false;
  }

  compileModule(blocks, manifest) {
    const commands = {};
    const hooks = {};
    const useStmts = [];

    for (const block of blocks) {
      if (block.type === 'use') {
        useStmts.push(block.moduleName);
      } else if (block.type === 'COMMAND' || block.type === 'SLASH_COMMAND') {
        if (block.useStmts) useStmts.push(...block.useStmts);
        const compiled = this.compileCommand(block);
        commands[compiled.name] = compiled;
      } else if (block.type === 'ON_BUTTON') {
        const handler = this.compileEventHandler(block, 'interaction_received', 'customId');
        hooks.interaction_received = hooks.interaction_received || [];
        hooks.interaction_received.push(handler);
      } else if (block.type === 'ON_SELECT') {
        const handler = this.compileEventHandler(block, 'interaction_received', 'customId');
        hooks.interaction_received = hooks.interaction_received || [];
        hooks.interaction_received.push(handler);
      } else if (block.type === 'ON_HOOK') {
        const hookName = block.meta.hookName;
        if (block.useStmts) useStmts.push(...block.useStmts);
        const code = this.compileChildren(block.children);
        hooks[hookName] = hooks[hookName] || [];
        hooks[hookName].push({ customId: null, code, useStmts });
      }
    }

    return this.buildModule(commands, hooks, manifest, useStmts);
  }

  resolveUse(moduleName) {
    if (!this.pluginDir) return null;
    const names = [moduleName, moduleName + '.js', moduleName + '.mjs', moduleName + '.cjs'];
    const dirs = ['src', 'lib', ''];
    for (const dir of dirs) {
      const base = dir ? path.join(this.pluginDir, dir) : this.pluginDir;
      for (const name of names) {
        const p = path.join(base, name);
        if (fs.existsSync(p)) return p;
      }
    }
    return null;
  }

  compileCommand(block) {
    const name = block.meta.name;
    const description = block.meta.description || '';
    const isSlash = block.meta.isSlash;
    const options = block.meta.options || [];
    const aliases = block.meta.aliases || [];
    const cooldown = block.meta.cooldown || 0;
    const cooldownMessage = block.meta.cooldownMessage || '';
    const requiresArgs = block.meta.requiresArgs || '';
    const requiresPermission = block.meta.requiresPermission || '';
    const hidden = block.meta.hidden || false;

    const bodyCode = this.compileChildren(block.children);

    const guardCode = [];
    if (requiresArgs) guardCode.push(`if (!args || args.length === 0) return message.reply("${requiresArgs}");`);
    if (requiresPermission) guardCode.push(`if (message.member && !message.member.permissions.has("${requiresPermission}")) return message.reply("You need \\\`${requiresPermission}\\\` permission.");`);
    if (cooldown > 0) {
      guardCode.push(`const _cmdKey = "${name}:" + message.author.id;`);
      guardCode.push(`const _now = Date.now();`);
      guardCode.push(`const _last = (runtime._cooldowns || (runtime._cooldowns = new Map())).get(_cmdKey) || 0;`);
      guardCode.push(`if (_now - _last < ${cooldown * 1000}) {`);
      guardCode.push(`  const _remaining = Math.ceil((${cooldown * 1000} - (_now - _last)) / 1000);`);
      guardCode.push(`  const _msg = ${cooldownMessage ? JSON.stringify(cooldownMessage) : '"Slow down! Wait "'} + _remaining + ${cooldownMessage ? '""' : '" seconds."'};`);
      guardCode.push(`  return message.reply(_msg);`);
      guardCode.push(`}`);
      guardCode.push(`runtime._cooldowns.set(_cmdKey, _now);`);
    }

    const result = {
      name,
      description,
      slash: isSlash,
      hidden,
      options: options.map(o => ({ type: this.optionTypeNum(o.type), name: o.name, description: o.description, required: o.required })),
      usage: requiresArgs || '',
      guardCode: guardCode.join('\n'),
      bodyCode,
      contextCode: this.buildContextCode(),
      helpersCode: this.buildHelpersCode()
    };

    if (aliases.length > 0) result.aliases = aliases;

    return result;
  }

  compileEventHandler(block, hookType, filterField) {
    const customId = block.meta.customId;
    const bodyCode = this.compileChildren(block.children);

    return {
      customId,
      code: `
        const _customId = interaction.customId || '';
        if (_customId !== "${customId}") return;
        ctx.set('interaction.value', interaction.values?.[0] || '');
        ctx.set('interaction.custom_id', interaction.customId || '');
        ctx.set('user.id', (interaction.user || interaction.member?.user)?.id || '');
        ctx.set('user.name', (interaction.user || interaction.member?.user)?.username || '');
        ctx.set('guild.id', interaction.guild?.id || 'dm');
        ctx.set('guild.name', interaction.guild?.name || 'DM');
        ctx.set('channel.id', interaction.channel?.id || '');
        ${bodyCode}
      `
    };
  }

  compileChildren(children) {
    let code = '';
    for (const child of children) {
      if (child.type === 'statement') {
        code += this.compileStatement(child.line) + '\n';
      } else if (child.type === 'response') {
        code += `_pool.push(${JSON.stringify(child.line)});\n`;
      } else if (child.type === 'IF') {
        code += this.compileIf(child);
      } else if (child.type === 'FOR') {
        code += this.compileFor(child);
      } else if (child.type === 'WHILE') {
        code += this.compileWhile(child);
      } else if (child.type === 'TRY') {
        code += this.compileTry(child);
      } else if (child.type === 'EMBED') {
        code += this.compileEmbedBlock(child);
      } else if (child.type === 'SELECT') {
        code += this.compileSelectBlock(child);
      } else if (child.type === 'RESPONSE_POOL') {
        code += this.compileResponsePool(child);
      } else if (child.type === 'inline_js') {
        code += child.line + ';\n';
      }
    }
    return code;
  }

  compileStatement(line) {
    const firstWord = line.split(/\s/)[0];
    const rest = line.slice(firstWord.length).trim();

    switch (firstWord) {
      case 'SET': return this.compileSet(rest);
      case 'REPLY': return this.compileReply(rest);
      case 'REPLY_EMBED': return this.compileReplyEmbed();
      case 'RESPONSE': return this.compileResponse(rest);
      case 'DB_SET': return this.compileDBSet(rest);
      case 'DB_GET': return this.compileDBGet(rest);
      case 'DB_ADD': return this.compileDBAdd(rest, 1);
      case 'DB_SUB': return this.compileDBAdd(rest, -1);
      case 'DB_DELETE': return `runtime.db.delete(resolveDBKey(${this.quoteStr(rest)}));`;
      case 'DB_HAS': return this.compileDBHas(rest);
      case 'DB_LIST': return this.compileDBList(rest);
      case 'SEND': return this.compileSend(rest);
      case 'SEND_EMBED': return this.compileSendEmbed(rest);
      case 'PLUGIN_API': return this.compilePluginApi(rest);
      case 'RUNTIME': return this.compileRuntimeLine(rest);
      case 'GET_CONFIG': return this.compileGetConfig(rest);
      case 'EMIT_HOOK': return this.compileEmitHook(rest);
      case 'BUTTON': return this.compileButton(rest);
      case 'BREAK': return 'break;';
      case 'CONTINUE': return 'continue;';
      default: {
        if (rest === '' && (firstWord.startsWith('"') || firstWord.startsWith("'"))) {
          return `return resolveStr(${firstWord});\n`;
        }
        return firstWord + (rest ? ' ' + rest : '') + ';';
      }
    }
  }

  compileResponse(rest) {
    return `return resolveStr(${this.quoteStr(rest)});`;
  }

  compileSet(rest) {
    const eqIdx = rest.indexOf('=');
    if (eqIdx === -1) return `// invalid SET: ${rest}`;
    const varPart = rest.slice(0, eqIdx).trim();
    const valPart = rest.slice(eqIdx + 1).trim();
    const varName = varPart.startsWith('$') ? varPart.slice(1) : varPart;
    const rhs = compileSetAssignment(valPart);
    return `ctx.set("${varName}", ${rhs});`;
  }

  compileReply(rest) {
    const isEphemeral = rest.endsWith(' EPHEMERAL');
    let content = isEphemeral ? rest.slice(0, -' EPHEMERAL'.length).trim() : rest;
    const contentExpr = this.compileExprInString(content);
    if (isEphemeral) {
      return `await message.reply({ content: ${contentExpr}, ephemeral: true, components: buildComponents(_buttons, _selects) });`;
    }
    return `await message.reply({ content: ${contentExpr}, components: buildComponents(_buttons, _selects) });`;
  }

  compileReplyEmbed() {
    return `await message.reply({ embeds: [buildEmbed(_embed)], components: buildComponents(_buttons, _selects) });`;
  }

  compileDBSet(rest) {
    const spIdx = rest.indexOf(' ');
    if (spIdx === -1) return `// invalid DB_SET: ${rest}`;
    const key = rest.slice(0, spIdx).trim();
    const val = rest.slice(spIdx + 1).trim();
    const valExpr = compileSetAssignment(val);
    return `runtime.db.set(resolveDBKey(${this.quoteStr(key)}), ${valExpr});`;
  }

  compileDBGet(rest) {
    return `ctx.set("db_value", String(runtime.db.get(resolveDBKey(${this.quoteStr(rest)})) ?? "0"));`;
  }

  compileDBAdd(rest, multiplier) {
    const spIdx = rest.indexOf(' ');
    if (spIdx === -1) return `// invalid DB_ADD: ${rest}`;
    const key = rest.slice(0, spIdx).trim();
    const amount = rest.slice(spIdx + 1).trim();
    const amountExpr = compileSetAssignment(amount);
    const finalAmount = multiplier === -1 ? `(-(${amountExpr}))` : amountExpr;
    return `ctx.set("db_value", String(runtime.db.add(resolveDBKey(${this.quoteStr(key)}), ${finalAmount})));`;
  }

  compileDBHas(rest) {
    return `ctx.set("db_exists", runtime.db.has(resolveDBKey(${this.quoteStr(rest)})));`;
  }

  compileDBList(rest) {
    const all = `runtime.db.all()`;
    const prefix = rest.replace(':', '');
    return `ctx.set("db_value", Object.keys(${all}).filter(k => k.startsWith(${this.quoteStr(prefix)})).join(", "));`;
  }

  compileSend(rest) {
    const toMatch = rest.match(/(.+?)\s+TO\s+(.+)/);
    if (!toMatch) return `// invalid SEND: ${rest}`;
    const content = toMatch[1].trim();
    const target = toMatch[2].trim();
    const contentExpr = this.compileExprInString(content);
    const targetExpr = this.compileExprInString(target);
    return `await sendToTarget(${targetExpr}, ${contentExpr});`;
  }

  compileSendEmbed(rest) {
    const toMatch = rest.match(/TO\s+(.+)/);
    if (!toMatch) return `// invalid SEND_EMBED: ${rest}`;
    const target = toMatch[1].trim();
    const targetExpr = this.compileExprInString(target);
    return `await sendToTarget(${targetExpr}, null, _embed);`;
  }

  compilePluginApi(rest) {
    const parts = splitArgs(rest);
    const plugin = parts[0] ? this.compileExprInString(parts[0]) : '""';
    const method = parts[1] ? this.quoteStr(parts[1]) : '""';
    const apiArgs = parts.slice(2).map(a => compileSetAssignment(a)).join(', ');
    return `ctx.set("plugin_result", await callPluginApi(${plugin}, ${method}, [${apiArgs}]));`;
  }

  compileRuntimeLine(rest) {
    return `ctx.set("runtime_value", await getRuntimeValue(${this.quoteStr(rest)}));`;
  }

  compileGetConfig(rest) {
    const parts = splitArgs(rest);
    const plugin = parts[0] ? this.quoteStr(parts[0]) : '""';
    const key = parts[1] ? this.quoteStr(parts[1]) : '""';
    return `ctx.set("config_value", (runtime.getPluginConfig?.(${plugin}) || {})[${key}]);`;
  }

  compileEmitHook(rest) {
    const parts = splitArgs(rest);
    const hook = parts[0] ? this.quoteStr(parts[0]) : '""';
    const hookArgs = parts.slice(1).map(a => compileSetAssignment(a)).join(', ');
    return `await runtime.emitHook?.(${hook}, { args: [${hookArgs}], ctx });`;
  }

  compileButton(rest) {
    const bMatch = rest.match(/"([^"]+)"\s+STYLE\s+(\w+)\s+ACTION\s+(\S+)/);
    if (!bMatch) return `// invalid BUTTON: ${rest}`;
    return `_buttons.push({ label: ${this.quoteStr(bMatch[1])}, style: ${this.quoteStr(bMatch[2].toLowerCase())}, action: ${this.quoteStr(bMatch[3])} });`;
  }

  compileIf(block) {
    const condition = this.compileCondition(block.meta.condition);
    let code = `if (${condition}) {\n`;
    code += this.compileChildren(block.children);
    code += '}';

    if (block.elseChain) {
      for (const elseIf of block.elseChain) {
        const elseIfCond = this.compileCondition(elseIf.condition);
        code += ` else if (${elseIfCond}) {\n`;
        code += this.compileChildren(elseIf.children);
        code += '}';
      }
    }

    if (block.elseBody) {
      code += ' else {\n';
      for (const child of block.elseBody) {
        if (child.type === 'statement') code += this.compileStatement(child.line) + '\n';
        else if (child.type === 'IF') code += this.compileIf(child);
        else if (child.type === 'FOR') code += this.compileFor(child);
        else if (child.type === 'WHILE') code += this.compileWhile(child);
        else if (child.type === 'TRY') code += this.compileTry(child);
        else if (child.type === 'EMBED') code += this.compileEmbedBlock(child);
        else if (child.type === 'SELECT') code += this.compileSelectBlock(child);
        else if (child.type === 'response') code += `_pool.push(${JSON.stringify(child.line)});\n`;
      }
      code += '}';
    }

    code += '\n';
    return code;
  }

  compileFor(block) {
    if (block.forType === 'range') {
      const varName = block.varName;
      const from = compileSetAssignment(block.from);
      const to = compileSetAssignment(block.to);
      return `for (let _i = ${from}; _i <= ${to}; _i++) { ctx.set("${varName}", _i); ctx.set("${varName}_int", _i);\n${this.compileChildren(block.children)}}\n`;
    } else if (block.forType === 'list') {
      const varName = block.varName;
      const listExpr = compileSetAssignment(block.listExpr);
      return `for (const _item of String(${listExpr}).split(",")) { ctx.set("${varName}", _item.trim());\n${this.compileChildren(block.children)}}\n`;
    }
    return '// invalid FOR\n';
  }

  compileWhile(block) {
    const condition = this.compileCondition(block.meta.condition);
    return `{ let _w = 0; while (${condition} && _w < 1000) { _w++;\n${this.compileChildren(block.children)}}}\n`;
  }

  compileTry(block) {
    let code = 'try {\n';
    code += this.compileChildren(block.children);
    code += '} catch (_err) {\n';
    if (block.catchVar) code += `ctx.set("${block.catchVar}", _err.message || String(_err));\n`;
    if (block.catchBody) {
      for (const child of block.catchBody) {
        if (child.type === 'statement') code += this.compileStatement(child.line) + '\n';
        else if (child.type === 'IF') code += this.compileIf(child);
        else if (child.type === 'FOR') code += this.compileFor(child);
        else if (child.type === 'WHILE') code += this.compileWhile(child);
        else if (child.type === 'TRY') code += this.compileTry(child);
        else if (child.type === 'EMBED') code += this.compileEmbedBlock(child);
        else if (child.type === 'SELECT') code += this.compileSelectBlock(child);
        else if (child.type === 'response') code += `_pool.push(${JSON.stringify(child.line)});\n`;
      }
    }
    code += '}\n';
    return code;
  }

  compileEmbedBlock(block) {
    const data = JSON.stringify({
      color: block.meta.color,
      title: block.meta.title,
      description: block.meta.description,
      fields: block.meta.fields,
      thumbnail: block.meta.thumbnail,
      image: block.meta.image,
      footer: block.meta.footer,
      footerIcon: block.meta.footerIcon,
      author: block.meta.author,
      authorIcon: block.meta.authorIcon,
      authorUrl: block.meta.authorUrl,
      url: block.meta.url,
      timestamp: block.meta.timestamp
    });
    return `_embed = ${data};\n`;
  }

  compileSelectBlock(block) {
    const data = JSON.stringify({
      customId: (block.meta.placeholder || 'select').toLowerCase().replace(/\s+/g, '_') + '_select',
      placeholder: block.meta.placeholder,
      multi: block.meta.multi,
      options: block.meta.options
    });
    return `_selects.push(${data});\n`;
  }

  compileResponsePool(block) {
    let code = '{ const _pool = [];\n';
    for (const child of block.children) {
      if (child.type === 'response') {
        code += `_pool.push(${JSON.stringify(child.line)});\n`;
      }
    }
    code += `if (_pool.length > 0) { const _pick = _pool[Math.floor(Math.random() * _pool.length)]; await message.reply({ content: resolveStr(_pick) }); }\n`;
    code += '}\n';
    return code;
  }

  compileCondition(cond) {
    return compileExpression(cond);
  }

  compileExprInString(text) {
    if (/^\$[\w.]+$/.test(text)) {
      return `resolveStr("$${text.slice(1)}")`;
    }
    if (/^\$\{/.test(text)) {
      return `resolveStr("${text.replace(/"/g, '\\"')}")`;
    }
    if (/^".*"$/.test(text)) {
      return `resolveStr(${text})`;
    }
    return `resolveStr("${text.replace(/"/g, '\\"')}")`;
  }

  quoteStr(s) {
    return `"${String(s).replace(/"/g, '\\"')}"`;
  }

  optionTypeNum(type) {
    const map = { user: 6, string: 3, integer: 4, boolean: 5, channel: 7, role: 8, mentionable: 9, number: 10, attachment: 11 };
    return map[type] || 3;
  }

  buildUseRequires() {
    const dir = this.pluginDir;
    if (!dir) return '';
    let code = '';
    const resolved = new Set();
    const lines = [];
    try {
      const srcDir = path.join(dir, 'src');
      const libDir = path.join(dir, 'lib');
      const files = [];
      if (fs.existsSync(srcDir)) {
        files.push(...fs.readdirSync(srcDir).filter(f => f.endsWith('.js') || f.endsWith('.mjs')));
      }
      if (fs.existsSync(libDir)) {
        files.push(...fs.readdirSync(libDir).filter(f => f.endsWith('.js') || f.endsWith('.mjs')));
      }
      for (const f of files) {
        const name = path.basename(f, path.extname(f));
        if (!resolved.has(name)) {
          resolved.add(name);
          const srcPath = path.join(srcDir, f);
          const libPath = path.join(libDir, f);
          const p = fs.existsSync(srcPath) ? srcPath : libPath;
          lines.push(`const _mod_${name} = require("${p}");`);
          lines.push(`const ${name} = _mod_${name}.default || _mod_${name};`);
        }
      }
    } catch {}
    code = lines.join('\n');
    return code;
  }

  compileCommandHelper(useRequires) {
    return useRequires ? useRequires + '\n' : '';
  }

  buildHelpersCode() {
    return `
      const resolveVar = (name) => ctx.get(name) ?? name;
      const resolveStr = (text) => text.replace(/\\$\\{([^}]+)\\}/g, (_, k) => String(ctx.get(k) ?? '')).replace(/\\$(\\w[\\w.]*)/g, (_, k) => String(ctx.get(k) ?? ''));
      const resolveDBKey = (key) => {
        if (key.startsWith('user:')) return message.author.id + '.' + key.slice(5);
        if (key.startsWith('guild:')) return (message.guild?.id || 'dm') + '.' + key.slice(6);
        if (key.startsWith('global:')) return key.slice(7);
        return message.author.id + '.' + key;
      };
      const buildEmbed = (data) => {
        const { EmbedBuilder } = require('discord.js');
        const embed = new EmbedBuilder().setColor(data.color || '#00FF00');
        if (data.title) embed.setTitle(resolveStr(data.title));
        if (data.description) embed.setDescription(resolveStr(data.description));
        if (data.fields) for (const f of data.fields) embed.addFields({ name: resolveStr(f.name), value: resolveStr(f.value), inline: f.inline });
        if (data.thumbnail) embed.setThumbnail(resolveStr(data.thumbnail));
        if (data.image) embed.setImage(resolveStr(data.image));
        if (data.footer) embed.setFooter({ text: resolveStr(data.footer) });
        if (data.author) embed.setAuthor({ name: resolveStr(data.author) });
        if (data.url) embed.setURL(resolveStr(data.url));
        if (data.timestamp) embed.setTimestamp();
        return embed;
      };
      const buildComponents = (buttons, selects) => {
        const { ActionRowBuilder, ButtonBuilder, ButtonStyle, StringSelectMenuBuilder } = require('discord.js');
        const components = [];
        if (buttons.length > 0) {
          const styleMap = { primary: ButtonStyle.Primary, secondary: ButtonStyle.Secondary, success: ButtonStyle.Success, danger: ButtonStyle.Danger, link: ButtonStyle.Link };
          const row = new ActionRowBuilder();
          for (const b of buttons) row.addComponents(new ButtonBuilder().setCustomId(b.action).setLabel(b.label).setStyle(styleMap[b.style] || ButtonStyle.Secondary));
          components.push(row);
        }
        if (selects.length > 0) {
          const row = new ActionRowBuilder();
          const menu = new StringSelectMenuBuilder().setCustomId(selects[0].customId).setPlaceholder(selects[0].placeholder).addOptions(selects[0].options.map(o => ({ label: o.label, value: o.value })));
          row.addComponents(menu);
          components.push(row);
        }
        return components.length > 0 ? components : undefined;
      };
      const callPluginApi = async (plugin, method, apiArgs) => {
        const api = runtime.pluginManager?.getPluginAPI?.(plugin);
        if (api && api[method]) return await api[method](...apiArgs);
        return null;
      };
      const getRuntimeValue = async (prop) => {
        if (prop === 'uptime') return runtime.getUptime?.() || 0;
        if (prop === 'servers') return runtime.client?.guilds?.cache?.size || 0;
        if (prop === 'users') return runtime.client?.users?.cache?.size || 0;
        if (prop === 'latency') return runtime.client?.ws?.ping || 0;
        if (prop === 'prefix') return runtime.config?.prefix || '!';
        if (prop === 'bot_name') return runtime.config?.name || 'Bot';
        if (prop === 'plugins') return runtime.pluginManager?.getPlugins?.()?.length || 0;
        if (prop === 'commands') return runtime.pluginManager?.getAllCommands?.()?.size || 0;
        return null;
      };
      const sendToTarget = async (target, content, embed) => {
        const payload = {};
        if (content) payload.content = resolveStr(content);
        if (embed) payload.embeds = [buildEmbed(embed)];
        if (target.startsWith('channel:')) {
          const ch = await runtime.client?.channels?.fetch(target.slice(8));
          if (ch) await ch.send(payload);
        } else if (target.startsWith('user:')) {
          const u = await runtime.client?.users?.fetch(target.slice(5));
          if (u) await u.send(payload);
        }
      };
      const _buttons = [];
      const _selects = [];
      let _embed = null;
    `;
  }

  buildContextCode() {
    return `
      ctx.set('user.id', message.author.id);
      ctx.set('user.name', message.author.username);
      ctx.set('user.display_name', message.member?.displayName || message.author.username);
      ctx.set('user.avatar', message.author.displayAvatarURL?.() || '');
      ctx.set('user.mention', message.author.toString());
      ctx.set('user.bot', message.author.bot);
      ctx.set('user.created_at', Math.floor(message.author.createdTimestamp / 1000));
      ctx.set('user.joined_at', message.member ? Math.floor(message.joinedTimestamp / 1000) : 0);
      ctx.set('user.color', message.member?.displayHexColor?.toString() || '#000000');
      ctx.set('guild.id', message.guild?.id || 'dm');
      ctx.set('guild.name', message.guild?.name || 'DM');
      ctx.set('guild.icon', message.guild?.iconURL?.() || '');
      ctx.set('guild.member_count', message.guild?.memberCount || 0);
      ctx.set('guild.owner_id', message.guild?.ownerId || '');
      ctx.set('guild.created_at', message.guild ? Math.floor(message.guild.createdTimestamp / 1000) : 0);
      ctx.set('guild.boost_count', message.guild?.premiumSubscriptionCount || 0);
      ctx.set('guild.boost_tier', message.guild?.premiumTier || 0);
      ctx.set('guild.role_count', message.guild?.roles?.cache?.size || 0);
      ctx.set('guild.emoji_count', message.guild?.emojis?.cache?.size || 0);
      ctx.set('guild_id', message.guild?.id || 'dm');
      ctx.set('channel.id', message.channel.id);
      ctx.set('channel.name', message.channel.name || 'dm');
      ctx.set('channel.mention', message.channel.toString());
      ctx.set('channel.topic', message.channel.topic || '');
      ctx.set('channel.type', String(message.channel.type));
      ctx.set('channel_id', message.channel.id);
      ctx.set('user_id', message.author.id);
      ctx.set('args', (args || []).join(' '));
      ctx.set('arg_count', (args || []).length);
      for (let i = 0; i < (args || []).length; i++) ctx.set('args[' + i + ']', args[i]);
      ctx.set('bot.name', runtime.config?.name || 'Bot');
      ctx.set('bot.id', runtime.client?.user?.id || '');
      ctx.set('bot.mention', runtime.client?.user?.toString() || '');
      ctx.set('bot.servers', runtime.client?.guilds?.cache?.size || 0);
      ctx.set('bot.users', runtime.client?.users?.cache?.size || 0);
      ctx.set('bot.uptime', runtime.getUptime?.() ? Math.floor(runtime.getUptime() / 1000) + 's' : '0s');
      ctx.set('bot.uptime_ms', runtime.getUptime?.() || 0);
      ctx.set('bot.latency', runtime.client?.ws?.ping || 0);
      ctx.set('timestamp', Math.floor(Date.now() / 1000));
      ctx.set('timestamp_ms', Date.now());
      ctx.set('date', new Date().toISOString().slice(0, 10));
      ctx.set('time', new Date().toTimeString().slice(0, 8));
      ctx.set('datetime', new Date().toISOString());
      ctx.set('random', Math.random());
      const mentions = message.mentions;
      ctx.set('mention.first', mentions?.users?.first()?.id || '');
      ctx.set('mention.first.name', mentions?.users?.first()?.username || '');
      ctx.set('mention.count', mentions?.users?.size || 0);
      ctx.set('mention.users', [...(mentions?.users?.keys() || [])].join(','));
    `;
  }

  buildModule(commands, hooks, manifest, useStmts) {
    const init = async (config, runtime) => {};

    const useCode = this.buildUseRequires();

    const processedCommands = {};
    for (const [name, cmd] of Object.entries(commands)) {
      const body = [
        useCode,
        'const ctx = new Map();',
        cmd.helpersCode,
        cmd.contextCode,
        cmd.guardCode,
        cmd.bodyCode
      ].filter(Boolean).join('\n');

      const fnBody = `return async (message, args, runtime) => { ${body} }`;
      const fn = new Function('require', fnBody)(require);
      processedCommands[name] = {
        description: cmd.description,
        slash: cmd.slash,
        hidden: cmd.hidden,
        options: cmd.options,
        usage: cmd.usage || '',
        execute: fn
      };
      if (cmd.aliases) processedCommands[name].aliases = cmd.aliases;
    }

    const processedHooks = {};
    for (const [hookName, handlers] of Object.entries(hooks)) {
      if (Array.isArray(handlers)) {
        for (const handler of handlers) {
          if (!processedHooks[hookName]) processedHooks[hookName] = [];
          const hookHelpers = this.buildHelpersCode();
          const hookBody = `
            const { message, interaction, client, guild, user } = payload || {};
            const ctx = new Map();
            const resolveVar = (name) => ctx.get(name) ?? name;
            const resolveStr = (text) => text.replace(/\\$\\{([^}]+)\\}/g, (_, k) => String(ctx.get(k) ?? '')).replace(/\\$(\\w[\\w.]*)/g, (_, k) => String(ctx.get(k) ?? ''));
            const resolveDBKey = (key) => {
              if (key.startsWith('user:')) return (user?.id || message?.author?.id || '') + '.' + key.slice(5);
              if (key.startsWith('guild:')) return (guild?.id || message?.guild?.id || 'dm') + '.' + key.slice(6);
              if (key.startsWith('global:')) return key.slice(7);
              return (user?.id || message?.author?.id || '') + '.' + key;
            };
            const buildEmbed = (data) => {
              const { EmbedBuilder } = require('discord.js');
              const embed = new EmbedBuilder().setColor(data.color || '#00FF00');
              if (data.title) embed.setTitle(resolveStr(data.title));
              if (data.description) embed.setDescription(resolveStr(data.description));
              if (data.fields) for (const f of data.fields) embed.addFields({ name: resolveStr(f.name), value: resolveStr(f.value), inline: f.inline });
              if (data.thumbnail) embed.setThumbnail(resolveStr(data.thumbnail));
              if (data.image) embed.setImage(resolveStr(data.image));
              if (data.footer) embed.setFooter({ text: resolveStr(data.footer) });
              if (data.author) embed.setAuthor({ name: resolveStr(data.author) });
              if (data.url) embed.setURL(resolveStr(data.url));
              if (data.timestamp) embed.setTimestamp();
              return embed;
            };
            const _buttons = [];
            const _selects = [];
            let _embed = null;
            ${handler.code}
          `;
          const fn = new Function('require', `return async (payload, runtime) => { ${useCode}\n${hookBody} }`)(require);
          processedHooks[hookName].push(fn);
        }
      }
    }

    const hookDispatchers = {};
    for (const [hookName, fns] of Object.entries(processedHooks)) {
      hookDispatchers[hookName] = async (payload, rt) => {
        for (const fn of fns) {
          try {
            await fn(payload, rt);
          } catch (e) {
            rt.logger?.error('spi', `Hook ${hookName} error:`, e.message);
          }
        }
      };
    }

    return { init, commands: processedCommands, hooks: hookDispatchers };
  }
}

module.exports = { SpiCompiler };
