const fs = require('fs').promises;
const fsSync = require('fs');
const path = require('path');
const EventEmitter = require('events');
const { EmbedBuilder } = require('discord.js');

class SpiralPluginManager extends EventEmitter {
  constructor(runtime) {
    super();
    this.runtime = runtime;
    this.plugins = new Map();
    this.commands = new Map();
    this.pluginAPIs = new Map();
    this.pluginConfigs = new Map();
    this.loadOrder = [];
    this.setMaxListeners(50);
    this._cache = new Map();
    this._hookCleanups = [];
  }

  async loadPlugins(pluginsDir) {
    try {
      await fs.access(pluginsDir);
    } catch {
      return;
    }

    this.removeAllListeners();
    this._hookCleanups.forEach(cleanup => cleanup());
    this._hookCleanups = [];

    const entries = await fs.readdir(pluginsDir, { withFileTypes: true });
    const pluginFolders = entries.filter(e => e.isDirectory()).map(e => e.name);
    const manifests = [];

    const manifestPromises = pluginFolders.map(async (folder) => {
      const pluginPath = path.resolve(pluginsDir, folder);
      const manifestPath = path.join(pluginPath, 'plugin.json');
      try {
        const data = await fs.readFile(manifestPath, 'utf-8');
        return { folder, pluginPath, manifest: JSON.parse(data) };
      } catch {
        return null;
      }
    });

    const results = await Promise.all(manifestPromises);
    for (const r of results) {
      if (r) manifests.push(r);
    }

    const sorted = this.resolveDependencies(manifests);

    for (const { folder, pluginPath, manifest } of sorted) {
      try {
        await this.loadPlugin(folder, pluginPath, manifest);
      } catch (error) {
        console.error(`[manager] Failed to load ${manifest.name}:`, error.message);
      }
    }
  }

  resolveDependencies(manifests) {
    const manifestMap = new Map();
    for (const m of manifests) {
      manifestMap.set(m.manifest.name, m);
    }

    const resolved = [];
    const visited = new Set();
    const visiting = new Set();

    const visit = (name) => {
      if (visited.has(name)) return;
      if (visiting.has(name)) {
        console.error(`[manager] Circular dependency detected: ${name}`);
        return;
      }
      visiting.add(name);

      const m = manifestMap.get(name);
      if (m && m.manifest.dependencies) {
        for (const dep of Object.keys(m.manifest.dependencies)) {
          if (!manifestMap.has(dep)) {
            console.warn(`[manager] Missing dependency "${dep}" for ${name}`);
          }
          visit(dep);
        }
      }

      visiting.delete(name);
      visited.add(name);
      if (m) resolved.push(m);
    };

    for (const m of manifests) {
      visit(m.manifest.name);
    }

    return resolved;
  }

  async loadPlugin(folder, pluginPath, manifest) {
    const indexPath = path.join(pluginPath, 'index.js');
    const dslPath = path.join(pluginPath, 'plugin.dsl');
    const configSchemaPath = path.join(pluginPath, 'config.schema.json');
    const configPath = path.join(pluginPath, 'config.json');

    const [config, pluginModule] = await Promise.all([
      this.loadPluginConfig(configSchemaPath, configPath),
      this._loadModule(indexPath, dslPath, manifest)
    ]);

    if (!pluginModule) return;

    this.pluginConfigs.set(manifest.name, config);
    this.plugins.set(manifest.name, { manifest, module: pluginModule, path: pluginPath });

    try {
      if (pluginModule.init) {
        await pluginModule.init(config, this.runtime);
      }
    } catch (error) {
      console.error(`[manager] Init failed for ${manifest.name}:`, error.message);
    }

    if (pluginModule.commands) {
      for (const [name, cmd] of Object.entries(pluginModule.commands)) {
        this.registerCommand(manifest.name, name, cmd);
      }
    }

    if (pluginModule.keywords) {
      for (const [kw, handler] of Object.entries(pluginModule.keywords)) {
        this.registerCommand(manifest.name, kw, { execute: handler, isKeyword: true });
      }
    }

    if (pluginModule.hooks) {
      for (const [hookName, handler] of Object.entries(pluginModule.hooks)) {
        const listener = async (payload) => {
          try {
            await handler(payload, this.runtime);
          } catch (error) {
            console.error(`[manager] Hook error ${hookName} from ${manifest.name}:`, error.message);
          }
        };
        this.on(hookName, listener);
        this._hookCleanups.push(() => this.removeListener(hookName, listener));
      }
    }

    if (pluginModule.api) {
      this.pluginAPIs.set(manifest.name, pluginModule.api);
    }

    this.loadOrder.push(manifest.name);
    console.log(`[manager] Loaded ${manifest.name} v${manifest.version}`);
  }

  async _loadModule(indexPath, dslPath, manifest) {
    try {
      await fs.access(indexPath);
      const resolved = require.resolve(indexPath);
      delete require.cache[resolved];
      return require(indexPath);
    } catch (error) {
      if (error.code !== 'ENOENT') {
        console.error(`[manager] Failed to load ${indexPath}:`, error.message);
      }
    }

    try {
      await fs.access(dslPath);
      const dslContent = await fs.readFile(dslPath, 'utf-8');
      return this.compileDSL(dslContent, manifest);
    } catch (error) {
      if (error.code !== 'ENOENT') {
        console.error(`[manager] Failed to load ${dslPath}:`, error.message);
      }
    }

    return null;
  }

  registerCommand(pluginName, name, cmd) {
    if (!this.commands.has(name)) {
      this.commands.set(name, []);
    }

    const registrations = this.commands.get(name);
    const existing = registrations.find(r => r.plugin === pluginName);

    if (existing) {
      existing.handler = cmd.execute || cmd;
      existing.description = cmd.description || existing.description;
      registrations.sort((a, b) => b.priority - a.priority);
      return;
    }

    if (registrations.length > 0) {
      const conflict = registrations[0];
      const conflictManifest = this.plugins.get(conflict.plugin)?.manifest;
      const policy = conflictManifest?.collision_policy || 'last-wins';

      console.warn(`[manager] Command "${name}" collision: ${conflict.plugin} vs ${pluginName}`);

      if (policy === 'error') {
        console.error(`[manager] Refusing ${pluginName}: "${name}" already registered`);
        return;
      }

      if (policy === 'first-wins') {
        console.log(`[manager] Keeping ${conflict.plugin}'s "${name}" (first-wins)`);
        return;
      }
    }

    registrations.push({
      plugin: pluginName,
      handler: cmd.execute || cmd,
      description: cmd.description || '',
      usage: cmd.usage || '',
      slash: cmd.slash || false,
      priority: cmd.priority || 0
    });

    registrations.sort((a, b) => b.priority - a.priority);
  }

  getCommand(name) {
    const registrations = this.commands.get(name);
    if (!registrations || registrations.length === 0) return null;
    return registrations[0];
  }

  getAllCommands() {
    const result = new Map();
    for (const [name, registrations] of this.commands) {
      if (registrations.length > 0) {
        result.set(name, registrations[0]);
      }
    }
    return result;
  }

  getSlashCommands() {
    const result = [];
    for (const [name, registrations] of this.commands) {
      const cmd = registrations[0];
      if (cmd && cmd.slash) {
        result.push({ name, description: cmd.description, plugin: cmd.plugin });
      }
    }
    return result;
  }

  getReplCommands() {
    const result = {};
    for (const [pluginName, { module: mod }] of this.plugins) {
      if (mod.repl) {
        for (const [cmdName, cmd] of Object.entries(mod.repl)) {
          result[cmdName] = {
            ...cmd,
            plugin: pluginName
          };
        }
      }
    }
    return result;
  }

  async executeCommand(name, message, args) {
    const cmd = this.getCommand(name);
    if (!cmd) return false;

    const config = this.runtime.config;
    const disabledCommands = config.disabledCommands || [];
    if (disabledCommands.includes(name)) {
      await message.reply(`Command \`${name}\` has been disabled.`);
      return true;
    }

    try {
      await cmd.handler(message, args || [], this.runtime);
      return true;
    } catch (error) {
      console.error(`[manager] Error executing ${name}:`, error);
      await message.reply('An error occurred while executing this command.');
      return true;
    }
  }

  async emitHook(eventName, payload) {
    const listeners = this.listeners(eventName);
    for (const listener of listeners) {
      try {
        await listener(payload);
      } catch (error) {
        console.error(`[manager] Hook error ${eventName}:`, error.message);
      }
    }
  }

  async emitHookSerial(eventName, payload) {
    const listeners = this.listeners(eventName);
    for (const listener of listeners) {
      await listener(payload);
    }
  }

  async emitHookWithResult(eventName, payload) {
    const listeners = this.listeners(eventName);
    for (const listener of listeners) {
      const result = await listener(payload);
      if (result === true) return true;
    }
    return false;
  }

  async loadPluginConfig(schemaPath, configPath) {
    let config = {};

    try {
      const schemaData = await fs.readFile(schemaPath, 'utf-8');
      config = this.extractDefaults(JSON.parse(schemaData));
    } catch {}

    try {
      const configData = await fs.readFile(configPath, 'utf-8');
      config = { ...config, ...JSON.parse(configData) };
    } catch {}

    return config;
  }

  extractDefaults(schema) {
    const defaults = {};
    if (!schema.properties) return defaults;
    for (const [key, prop] of Object.entries(schema.properties)) {
      if (prop.default !== undefined) defaults[key] = prop.default;
    }
    return defaults;
  }

  getPluginConfig(pluginName) {
    return this.pluginConfigs.get(pluginName) || {};
  }

  getPluginAPI(pluginName) {
    return this.pluginAPIs.get(pluginName) || null;
  }

  getPlugins() {
    return Array.from(this.plugins.keys());
  }

  getPluginInfo(pluginName) {
    const plugin = this.plugins.get(pluginName);
    if (!plugin) return null;
    return {
      manifest: plugin.manifest,
      path: plugin.path,
      config: this.pluginConfigs.get(pluginName)
    };
  }

  compileDSL(dslContent, manifest) {
    const lines = dslContent.split('\n');
    const commands = {};
    const slashCommands = [];

    let currentBlock = null;
    let blockLines = [];

    for (const line of lines) {
      const trimmed = line.trim();
      if (trimmed === '' || trimmed.startsWith('#')) continue;

      if (trimmed.startsWith('COMMAND ') || trimmed.startsWith('SLASH_COMMAND ')) {
        if (currentBlock) {
          this._processDSLBlock(currentBlock, blockLines, commands, slashCommands);
          blockLines = [];
        }
        const isSlash = trimmed.startsWith('SLASH_COMMAND ');
        const pattern = isSlash ? /SLASH_COMMAND\s+(\S+)\s+"([^"]+)"/ : /COMMAND\s+(\S+)\s+"([^"]+)"/;
        const match = trimmed.match(pattern);
        if (match) {
          currentBlock = {
            type: 'command', name: match[1], description: match[2],
            aliases: [], cooldown: 0, requiresArgs: null, requiresPermission: null,
            response: null, responsePool: null, embed: null, slash: isSlash,
            buttons: [], selects: [], dbOps: [], selectPlaceholder: null
          };
        } else {
          currentBlock = null;
        }
        continue;
      }

      if (trimmed === 'END') {
        if (currentBlock) {
          this._processDSLBlock(currentBlock, blockLines, commands, slashCommands);
          currentBlock = null;
          blockLines = [];
        }
        continue;
      }

      if (currentBlock) blockLines.push(trimmed);
    }

    const init = async (config, runtime) => {};

    if (slashCommands.length > 0) {
      init._slashCommands = slashCommands;
    }

    return { commands, init };
  }

  _processDSLBlock(block, lines, commands, slashCommands) {
    if (block.type !== 'command') return;

    const dslKeywords = [
      'ALIASES', 'COOLDOWN', 'REQUIRES_ARGS', 'REQUIRES_PERMISSION',
      'RESPONSE', 'RESPONSE_POOL', 'EMBED', 'TITLE', 'DESCRIPTION',
      'BUTTON', 'SELECT', 'DB_SET', 'DB_GET', 'DB_ADD', 'DB_DELETE', 'DB_RESPONSE'
    ];

    for (const line of lines) {
      if (line.startsWith('ALIASES ')) block.aliases = line.slice(8).split(',').map(a => a.trim());
      else if (line.startsWith('COOLDOWN ')) {
        const val = parseInt(line.slice(9), 10);
        block.cooldown = isNaN(val) ? 0 : val * 1000;
      }
      else if (line.startsWith('REQUIRES_ARGS ')) block.requiresArgs = line.slice(14).replace(/^["']|["']$/g, '');
      else if (line.startsWith('REQUIRES_PERMISSION ')) block.requiresPermission = line.slice(20);
      else if (line.startsWith('RESPONSE ')) block.response = line.slice(9).replace(/^["']|["']$/g, '');
      else if (line.startsWith('RESPONSE_POOL')) block.responsePool = [];
      else if (line.startsWith('EMBED ')) {
        const match = line.match(/EMBED\s+"([^"]+)"/);
        block.embed = { color: match?.[1] || '#00FF00' };
      }
      else if (line.startsWith('TITLE ')) { if (block.embed) block.embed.title = line.slice(6).replace(/^["']|["']$/g, ''); }
      else if (line.startsWith('DESCRIPTION ')) { if (block.embed) block.embed.description = line.slice(12).replace(/^["']|["']$/g, ''); }
      else if (line.startsWith('BUTTON ')) {
        const bMatch = line.match(/BUTTON\s+"([^"]+)"\s+STYLE\s+(\w+)\s+ACTION\s+(\S+)/);
        if (bMatch) block.buttons.push({ label: bMatch[1], style: bMatch[2], action: bMatch[3] });
      }
      else if (line.startsWith('SELECT ')) {
        const sMatch = line.match(/SELECT\s+"([^"]+)"\s+OPTION\s+"([^"]+)"\s+VALUE\s+"([^"]+)"/);
        if (sMatch) {
          if (!block.selectPlaceholder) block.selectPlaceholder = sMatch[1];
          block.selects.push({ label: sMatch[2], value: sMatch[3] });
        } else {
          const sPlaceholder = line.match(/SELECT\s+"([^"]+)"/);
          if (sPlaceholder) block.selectPlaceholder = sPlaceholder[1];
        }
      }
      else if (line.startsWith('DB_SET ')) {
        const dbMatch = line.match(/DB_SET\s+(\S+)\s+(.+)/);
        if (dbMatch) block.dbOps.push({ op: 'set', key: dbMatch[1], value: dbMatch[2].replace(/^["']|["']$/g, '') });
      }
      else if (line.startsWith('DB_GET ')) {
        const dbMatch = line.match(/DB_GET\s+(\S+)/);
        if (dbMatch) block.dbOps.push({ op: 'get', key: dbMatch[1] });
      }
      else if (line.startsWith('DB_ADD ')) {
        const dbMatch = line.match(/DB_ADD\s+(\S+)\s+(-?\d+)/);
        if (dbMatch) block.dbOps.push({ op: 'add', key: dbMatch[1], amount: parseInt(dbMatch[2], 10) });
      }
      else if (line.startsWith('DB_DELETE ')) {
        const dbMatch = line.match(/DB_DELETE\s+(\S+)/);
        if (dbMatch) block.dbOps.push({ op: 'delete', key: dbMatch[1] });
      }
      else if (line.startsWith('DB_RESPONSE ')) {
        const dbMatch = line.match(/DB_RESPONSE\s+"([^"]+)"/);
        if (dbMatch) block.dbOps.push({ op: 'response', key: dbMatch[1] });
      }
      else if (block.responsePool !== null && !dslKeywords.some(kw => line.startsWith(kw))) {
        block.responsePool.push(line.replace(/^["']|["']$/g, ''));
      }
    }

    const blockRef = block;
    const manager = this;
    const handler = async (message, args, runtime) => {
      if (blockRef.requiresArgs && (!args || args.length === 0)) return message.reply(blockRef.requiresArgs);
      if (blockRef.requiresPermission && message.member && !message.member.permissions.has(blockRef.requiresPermission)) {
        return message.reply(`You need \`${blockRef.requiresPermission}\` permission.`);
      }

      const ctxMap = new Map([
        ['user.id', message.author.id], ['user.name', message.author.username],
        ['channel.id', message.channel.id], ['guild.id', message.guild?.id || 'dm'],
        ['guild.name', message.guild?.name || 'DM'], ['args', (args || []).join(' ')]
      ]);

      for (const dbOp of blockRef.dbOps) {
        const key = manager._resolveDSLVars(dbOp.key, ctxMap);
        const userId = message.author.id;
        const fullKey = `${userId}.${key}`;

        if (dbOp.op === 'set') {
          const val = manager._resolveDSLVars(dbOp.value, ctxMap);
          const num = parseFloat(val);
          runtime.db.set(fullKey, isNaN(num) ? val : num);
        } else if (dbOp.op === 'get') {
          const val = runtime.db.get(fullKey);
          ctxMap.set('db_value', val !== null ? String(val) : '0');
        } else if (dbOp.op === 'add') {
          const newVal = runtime.db.add(fullKey, dbOp.amount);
          ctxMap.set('db_value', String(newVal));
        } else if (dbOp.op === 'delete') {
          runtime.db.delete(fullKey);
        } else if (dbOp.op === 'response') {
          const val = runtime.db.get(fullKey);
          ctxMap.set('db_response', val !== null ? String(val) : '0');
        }
      }

      if (blockRef.response) return message.reply(manager._resolveDSLVars(blockRef.response, ctxMap));
      if (blockRef.responsePool && blockRef.responsePool.length > 0) {
        const response = blockRef.responsePool[Math.floor(Math.random() * blockRef.responsePool.length)];
        return message.reply(manager._resolveDSLVars(response, ctxMap));
      }
      if (blockRef.embed) {
        const embed = new EmbedBuilder()
          .setColor(manager._resolveDSLVars(blockRef.embed.color, ctxMap))
          .setTitle(manager._resolveDSLVars(blockRef.embed.title || '', ctxMap))
          .setDescription(manager._resolveDSLVars(blockRef.embed.description || '', ctxMap));
        return message.reply({ embeds: [embed] });
      }
    };

    commands[blockRef.name] = {
      description: blockRef.description, execute: handler,
      slash: blockRef.slash || false
    };
    for (const alias of blockRef.aliases) {
      commands[alias] = { description: blockRef.description, execute: handler, slash: false };
    }

    if (blockRef.slash) {
      slashCommands.push({ name: blockRef.name, description: blockRef.description });
    }
  }

  _resolveDSLVars(text, ctxMap) {
    if (!text) return '';
    return text.replace(/\{(\w+)\}/g, (match, key) => ctxMap.has(key) ? ctxMap.get(key) : match);
  }
}

module.exports = SpiralPluginManager;
