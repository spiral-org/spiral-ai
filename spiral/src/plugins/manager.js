const fs = require('fs');
const path = require('path');
const EventEmitter = require('events');

class SpiralPluginManager extends EventEmitter {
  constructor(runtime) {
    super();
    this.runtime = runtime;
    this.plugins = new Map();
    this.commands = new Map();
    this.pluginAPIs = new Map();
    this.pluginConfigs = new Map();
    this.hooks = new Map();
    this.loadOrder = [];
  }

  async loadPlugins(pluginsDir) {
    if (!fs.existsSync(pluginsDir)) return;

    const pluginFolders = fs.readdirSync(pluginsDir);
    const manifests = [];

    for (const folder of pluginFolders) {
      const pluginPath = path.resolve(pluginsDir, folder);
      const manifestPath = path.join(pluginPath, 'plugin.json');

      if (fs.existsSync(manifestPath)) {
        try {
          const manifest = JSON.parse(fs.readFileSync(manifestPath, 'utf-8'));
          manifests.push({ folder, pluginPath, manifest });
        } catch (error) {
          console.error(`Failed to load manifest ${folder}:`, error.message);
        }
      }
    }

    const sorted = this.resolveDependencies(manifests);

    for (const { folder, pluginPath, manifest } of sorted) {
      await this.loadPlugin(folder, pluginPath, manifest);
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
        console.error(`Circular dependency detected: ${name}`);
        return;
      }
      visiting.add(name);

      const m = manifestMap.get(name);
      if (m && m.manifest.dependencies) {
        for (const dep of Object.keys(m.manifest.dependencies)) {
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

    const config = this.loadPluginConfig(configSchemaPath, configPath);
    this.pluginConfigs.set(manifest.name, config);

    let pluginModule = null;

    if (fs.existsSync(indexPath)) {
      try {
        pluginModule = require(indexPath);
      } catch (error) {
        console.error(`Failed to load plugin ${folder}:`, error.message);
        return;
      }
    } else if (fs.existsSync(dslPath)) {
      try {
        pluginModule = this.compileDSL(fs.readFileSync(dslPath, 'utf-8'), manifest);
      } catch (error) {
        console.error(`Failed to compile DSL for ${folder}:`, error.message);
        return;
      }
    } else {
      console.error(`Plugin ${folder} has no index.js or plugin.dsl`);
      return;
    }

    this.plugins.set(manifest.name, { manifest, module: pluginModule, path: pluginPath });

    if (pluginModule.init) {
      await pluginModule.init(config, this.runtime);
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
        this.on(hookName, (payload) => handler(payload, this.runtime));
      }
    }

    if (pluginModule.api) {
      this.pluginAPIs.set(manifest.name, pluginModule.api);
    }

    this.loadOrder.push(manifest.name);
    console.log(`Loaded plugin: [${manifest.name} v${manifest.version}]`);
  }

  registerCommand(pluginName, name, cmd) {
    if (!this.commands.has(name)) {
      this.commands.set(name, []);
    }

    const registrations = this.commands.get(name);
    const existing = registrations.find(r => r.plugin === pluginName);

    if (existing) {
      console.warn(`Plugin ${pluginName} re-registered command ${name}`);
      existing.handler = cmd.execute || cmd;
      existing.description = cmd.description || existing.description;
      return;
    }

    const manifest = this.plugins.get(pluginName)?.manifest;
    const collisionPolicy = manifest?.collision_policy || 'last-wins';

    if (registrations.length > 0) {
      const conflict = registrations[0];
      console.warn(`Command "${name}" collision: ${conflict.plugin} vs ${pluginName}`);

      if (collisionPolicy === 'error') {
        console.error(`Refusing to load ${pluginName}: command "${name}" already registered`);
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
        result.push({ name, description: cmd.description });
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
      await cmd.handler(message, args, this.runtime);
      return true;
    } catch (error) {
      console.error(`Error executing command ${name}:`, error);
      await message.reply('An error occurred while executing this command.');
      return true;
    }
  }

  loadPluginConfig(schemaPath, configPath) {
    let config = {};

    if (fs.existsSync(schemaPath)) {
      try {
        const schema = JSON.parse(fs.readFileSync(schemaPath, 'utf-8'));
        config = this.extractDefaults(schema);
      } catch (error) {
        console.error('Failed to load config schema:', error.message);
      }
    }

    if (fs.existsSync(configPath)) {
      try {
        const overrides = JSON.parse(fs.readFileSync(configPath, 'utf-8'));
        config = { ...config, ...overrides };
      } catch (error) {
        console.error('Failed to load config:', error.message);
      }
    }

    return config;
  }

  extractDefaults(schema) {
    const defaults = {};
    if (!schema.properties) return defaults;

    for (const [key, prop] of Object.entries(schema.properties)) {
      if (prop.default !== undefined) {
        defaults[key] = prop.default;
      }
    }
    return defaults;
  }

  getPluginConfig(pluginName) {
    return this.pluginConfigs.get(pluginName) || {};
  }

  setPluginConfig(pluginName, config) {
    this.pluginConfigs.set(pluginName, config);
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

  enablePlugin(pluginName) {
    const config = this.runtime.config;
    if (!config.enabledPlugins) config.enabledPlugins = [];
    if (!config.enabledPlugins.includes(pluginName)) {
      config.enabledPlugins.push(pluginName);
    }
  }

  disablePlugin(pluginName) {
    const config = this.runtime.config;
    if (!config.enabledPlugins) return;
    config.enabledPlugins = config.enabledPlugins.filter(p => p !== pluginName);
  }

  isPluginEnabled(pluginName) {
    const config = this.runtime.config;
    if (!config.enabledPlugins) return true;
    return config.enabledPlugins.includes(pluginName);
  }

  compileDSL(dslContent, manifest) {
    const lines = dslContent.split('\n');
    const commands = {};
    let currentBlock = null;
    let blockLines = [];

    for (const line of lines) {
      const trimmed = line.trim();
      if (trimmed === '' || trimmed.startsWith('#')) continue;

      if (trimmed.startsWith('COMMAND ')) {
        if (currentBlock) {
          this.processDSLBlock(currentBlock, blockLines, commands);
          blockLines = [];
        }
        const match = trimmed.match(/COMMAND\s+(\S+)\s+"([^"]+)"/);
        if (match) {
          currentBlock = { type: 'command', name: match[1], description: match[2], aliases: [], cooldown: 0, requiresArgs: null, requiresPermission: null, args: [], response: null, responsePool: null, embed: null };
        }
        continue;
      }

      if (trimmed.startsWith('HOOK ')) {
        if (currentBlock) {
          this.processDSLBlock(currentBlock, blockLines, commands);
          blockLines = [];
        }
        const match = trimmed.match(/HOOK\s+(\S+)/);
        if (match) {
          currentBlock = { type: 'hook', name: match[1], actions: [] };
        }
        continue;
      }

      if (trimmed === 'END') {
        if (currentBlock) {
          this.processDSLBlock(currentBlock, blockLines, commands);
          currentBlock = null;
          blockLines = [];
        }
        continue;
      }

      if (currentBlock) {
        blockLines.push(trimmed);
      }
    }

    return {
      commands,
      init: async (config, runtime) => {}
    };
  }

  processDSLBlock(block, lines, commands) {
    if (block.type === 'command') {
      for (const line of lines) {
        if (line.startsWith('ALIASES ')) {
          block.aliases = line.slice(8).split(',').map(a => a.trim());
        } else if (line.startsWith('COOLDOWN ')) {
          block.cooldown = this.parseDuration(line.slice(9));
        } else if (line.startsWith('REQUIRES_ARGS ')) {
          block.requiresArgs = line.slice(14).replace(/^["']|["']$/g, '');
        } else if (line.startsWith('REQUIRES_PERMISSION ')) {
          block.requiresPermission = line.slice(20);
        } else if (line.startsWith('ARG ')) {
          const match = line.match(/ARG\s+(\w+):(.+)/);
          if (match) block.args.push({ name: match[1], default: match[2] });
        } else if (line.startsWith('RESPONSE ')) {
          block.response = line.slice(9).replace(/^["']|["']$/g, '');
        } else if (line.startsWith('RESPONSE_POOL')) {
          block.responsePool = [];
        } else if (line.startsWith('EMBED ')) {
          const match = line.match(/EMBED\s+"([^"]+)"/);
          block.embed = { color: match?.[1] || '#00FF00' };
        } else if (line.startsWith('TITLE ')) {
          if (block.embed) block.embed.title = line.slice(6).replace(/^["']|["']$/g, '');
        } else if (line.startsWith('DESCRIPTION ')) {
          if (block.embed) block.embed.description = line.slice(12).replace(/^["']|["']$/g, '');
        } else if (block.responsePool !== null && !line.startsWith('TITLE') && !line.startsWith('DESCRIPTION')) {
          block.responsePool.push(line.replace(/^["']|["']$/g, ''));
        }
      }

      const blockRef = block;
      const handler = async (message, args, runtime) => {
        if (blockRef.requiresArgs && (!args || args.length === 0)) {
          return message.reply(blockRef.requiresArgs);
        }

        if (blockRef.requiresPermission && !message.member?.permissions.has(blockRef.requiresPermission)) {
          return message.reply(`You need \`${blockRef.requiresPermission}\` permission.`);
        }

        const ctxMap = new Map([
          ['user.id', message.author.id],
          ['user.name', message.author.username],
          ['channel.id', message.channel.id],
          ['guild.id', message.guild?.id || 'dm'],
          ['guild.name', message.guild?.name || 'DM'],
          ['args', args.join(' ')]
        ]);

        if (blockRef.response) {
          return message.reply(this.resolveDSLVars(blockRef.response, ctxMap));
        }

        if (blockRef.responsePool && blockRef.responsePool.length > 0) {
          const response = blockRef.responsePool[Math.floor(Math.random() * blockRef.responsePool.length)];
          return message.reply(this.resolveDSLVars(response, ctxMap));
        }

        if (blockRef.embed) {
          const embed = new (require('discord.js').EmbedBuilder)()
            .setColor(this.resolveDSLVars(blockRef.embed.color, ctxMap))
            .setTitle(this.resolveDSLVars(blockRef.embed.title || '', ctxMap))
            .setDescription(this.resolveDSLVars(blockRef.embed.description || '', ctxMap));
          return message.reply({ embeds: [embed] });
        }
      };

      commands[blockRef.name] = {
        description: blockRef.description,
        execute: handler,
        slash: false
      };

      for (const alias of blockRef.aliases) {
        commands[alias] = {
          description: blockRef.description,
          execute: handler,
          slash: false
        };
      }
    }
  }

  resolveDSLVars(text, ctxMap) {
    if (!text) return '';
    return text.replace(/\{(\w+)\}/g, (match, key) => {
      if (ctxMap.has(key)) return ctxMap.get(key);
      return match;
    });
  }

  parseDuration(str) {
    const match = str.match(/^(\d+)(s|m|h)$/);
    if (!match) return 0;
    const multipliers = { s: 1000, m: 60000, h: 3600000 };
    return parseInt(match[1]) * multipliers[match[2]];
  }

  async emitHook(eventName, payload) {
    this.emit(eventName, payload);
  }
}

module.exports = SpiralPluginManager;