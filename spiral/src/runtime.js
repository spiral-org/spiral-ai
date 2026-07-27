const { Client, GatewayIntentBits, Events } = require('discord.js');
const fs = require('fs');
const path = require('path');
const SpiralPluginManager = require('./plugins/manager');
const { Logger } = require('./logger');

class SpiralDB {
  constructor(filePath, logger) {
    this.filePath = filePath;
    this.data = {};
    this.logger = logger;
    this._load();
  }

  _load() {
    try {
      if (fs.existsSync(this.filePath)) {
        this.data = JSON.parse(fs.readFileSync(this.filePath, 'utf-8'));
      }
    } catch {
      const backup = this.filePath + '.backup.' + Date.now();
      try {
        if (fs.existsSync(this.filePath)) {
          fs.copyFileSync(this.filePath, backup);
          this.logger.warn('db', `Corrupt data backed up to ${backup}`);
        }
      } catch {}
      this.data = {};
    }
  }

  _save() {
    try {
      const dir = path.dirname(this.filePath);
      if (!fs.existsSync(dir)) fs.mkdirSync(dir, { recursive: true });
      fs.writeFileSync(this.filePath, JSON.stringify(this.data, null, 2));
    } catch (e) {
      this.logger.error('db', 'Save error:', e.message);
    }
  }

  get(key, defaultValue = null) {
    if (key == null || typeof key !== 'string') return defaultValue;
    const keys = key.split('.');
    let val = this.data;
    for (const k of keys) {
      if (val === null || val === undefined || typeof val !== 'object') return defaultValue;
      val = val[k];
    }
    return val !== undefined ? val : defaultValue;
  }

  set(key, value) {
    if (key == null || typeof key !== 'string') return value;
    const keys = key.split('.');
    let obj = this.data;
    for (let i = 0; i < keys.length - 1; i++) {
      if (obj[keys[i]] !== undefined && typeof obj[keys[i]] !== 'object') {
        this.logger.warn('db', `Overwriting non-object at key "${keys.slice(0, i + 1).join('.')}"`);
      }
      if (!obj[keys[i]] || typeof obj[keys[i]] !== 'object') obj[keys[i]] = {};
      obj = obj[keys[i]];
    }
    obj[keys[keys.length - 1]] = value;
    this._save();
    return value;
  }

  add(key, amount) {
    if (typeof amount !== 'number' || isNaN(amount)) {
      this.logger.warn('db', `add() received non-numeric amount: ${amount}`);
      amount = 0;
    }
    const current = this.get(key, 0);
    const newVal = (typeof current === 'number' ? current : 0) + amount;
    this.set(key, newVal);
    return newVal;
  }

  delete(key) {
    if (key == null || typeof key !== 'string') return false;
    const keys = key.split('.');
    let obj = this.data;
    for (let i = 0; i < keys.length - 1; i++) {
      if (!obj[keys[i]] || typeof obj[keys[i]] !== 'object') return false;
      obj = obj[keys[i]];
    }
    const existed = keys[keys.length - 1] in obj;
    delete obj[keys[keys.length - 1]];
    this._save();
    return existed;
  }

  has(key) {
    if (key == null || typeof key !== 'string') return false;
    const keys = key.split('.');
    let val = this.data;
    for (const k of keys) {
      if (val === null || val === undefined || typeof val !== 'object') return false;
      if (!(k in val)) return false;
      val = val[k];
    }
    return true;
  }

  all() {
    return { ...this.data };
  }

  clear() {
    this.data = {};
    this._save();
  }
}

class SpiralRuntime {
  constructor(config) {
    this.config = config || {};
    this.logger = new Logger({
      level: config.logging?.level || 'info',
      file: config.logging?.file || null,
    });
    if (!this.config.token || typeof this.config.token !== 'string') {
      throw new Error('Bot token is required. Set it in spiral.json');
    }
    this.client = null;
    this.pluginManager = new SpiralPluginManager(this);
    this.startTime = Date.now();
    this._pluginsDir = path.join(process.cwd(), 'plugins');
    this._unhandledHandler = null;
    this.db = new SpiralDB(path.join(process.cwd(), 'data.json'), this.logger);
  }

  async start() {
    const t0 = Date.now();
    this.logger.info('runtime', 'Starting Spiralcord v' + require('../package.json').version);

    this.client = new Client({ intents: this._resolveIntents() });
    this._bindEvents();

    this._sigintHandler = () => {
      this.logger.info('runtime', 'SIGINT received, shutting down...');
      this.stop().then(() => process.exit(0)).catch(() => process.exit(1));
    };
    process.on('SIGINT', this._sigintHandler);

    this.logger.info('runtime', 'Loading plugins...');
    await this.pluginManager.loadPlugins(this._pluginsDir);

    const pluginCount = this.pluginManager.getPlugins().length;
    const commandCount = this.pluginManager.getAllCommands().size;
    this.logger.info('runtime', `${pluginCount} plugins, ${commandCount} commands loaded in ${Date.now() - t0}ms`);

    await this.client.login(this.config.token);
  }

  _resolveIntents() {
    const intents = this.config.intents || ['Guilds', 'GuildMessages', 'MessageContent'];
    const map = {
      'Guilds': GatewayIntentBits.Guilds,
      'GuildMembers': GatewayIntentBits.GuildMembers,
      'GuildModeration': GatewayIntentBits.GuildModeration,
      'GuildEmojisAndStickers': GatewayIntentBits.GuildEmojisAndStickers,
      'GuildIntegrations': GatewayIntentBits.GuildIntegrations,
      'GuildWebhooks': GatewayIntentBits.GuildWebhooks,
      'GuildInvites': GatewayIntentBits.GuildInvites,
      'GuildVoiceStates': GatewayIntentBits.GuildVoiceStates,
      'GuildPresences': GatewayIntentBits.GuildPresences,
      'GuildMessages': GatewayIntentBits.GuildMessages,
      'GuildMessageReactions': GatewayIntentBits.GuildMessageReactions,
      'GuildMessageTyping': GatewayIntentBits.GuildMessageTyping,
      'DirectMessages': GatewayIntentBits.DirectMessages,
      'DirectMessageReactions': GatewayIntentBits.DirectMessageReactions,
      'DirectMessageTyping': GatewayIntentBits.DirectMessageTyping,
      'MessageContent': GatewayIntentBits.MessageContent,
      'GuildScheduledEvents': GatewayIntentBits.GuildScheduledEvents,
      'AutoModerationConfiguration': GatewayIntentBits.AutoModerationConfiguration,
      'AutoModerationExecution': GatewayIntentBits.AutoModerationExecution,
      'GuildMessagePolls': GatewayIntentBits.GuildMessagePolls,
      'UserThreads': GatewayIntentBits.UserThreads
    };
    return intents.map(i => {
      if (map[i] !== undefined) return map[i];
      this.logger.warn('runtime', `Unknown intent "${i}", skipping. Valid intents: ${Object.keys(map).join(', ')}`);
      return GatewayIntentBits.Guilds;
    });
  }

  _bindEvents() {
    this.client.removeAllListeners();
    if (this._unhandledHandler) {
      process.removeListener('unhandledRejection', this._unhandledHandler);
    }

    this.client.on(Events.ClientReady, async () => {
      this.logger.info('runtime', `Ready as ${this.client.user.tag} | ${this.client.guilds.cache.size} servers | ${this.client.users.cache.size} users`);

      await this.pluginManager.emitHook('bot_ready', {
        client: this.client,
        user: this.client.user,
        config: this.config
      });
    });

    this.client.on(Events.MessageCreate, async (message) => {
      if (message.author.bot) return;
      await this.pluginManager.emitHook('message_received', {
        message,
        user: message.author,
        guild: message.guild,
        channel: message.channel
      });
    });

    this.client.on(Events.InteractionCreate, async (interaction) => {
      await this.pluginManager.emitHook('interaction_received', {
        interaction,
        user: interaction.user,
        guild: interaction.guild,
        channel: interaction.channel
      });
    });

    this.client.on(Events.PresenceUpdate, async (oldPresence, newPresence) => {
      await this.pluginManager.emitHook('presence_update', {
        oldPresence,
        newPresence,
        user: newPresence.user,
        guild: newPresence.guild
      });
    });

    this.client.on(Events.GuildCreate, async (guild) => {
      this.logger.info('runtime', `Joined: ${guild.name}`);
      await this.pluginManager.emitHook('guild_joined', { guild });
    });

    this.client.on(Events.GuildDelete, async (guild) => {
      this.logger.info('runtime', `Left: ${guild.name}`);
      await this.pluginManager.emitHook('guild_left', { guild });
    });

    this.client.on(Events.VoiceStateUpdate, async (oldState, newState) => {
      await this.pluginManager.emitHook('voice_state_update', {
        oldState,
        newState,
        user: newState.member?.user,
        guild: newState.guild
      });
    });

    this.client.on(Events.MessageReactionAdd, async (reaction, user) => {
      if (reaction.partial) {
        try { await reaction.fetch(); } catch { return; }
      }
      if (user.partial) {
        try { await user.fetch(); } catch { return; }
      }
      await this.pluginManager.emitHook('reaction_add', {
        reaction,
        user,
        message: reaction.message
      });
    });

    this.client.on(Events.MessageReactionRemove, async (reaction, user) => {
      if (reaction.partial) {
        try { await reaction.fetch(); } catch { return; }
      }
      if (user.partial) {
        try { await user.fetch(); } catch { return; }
      }
      await this.pluginManager.emitHook('reaction_remove', {
        reaction,
        user,
        message: reaction.message
      });
    });

    this.client.on(Events.Error, (error) => {
      this.logger.error('runtime', 'Error:', error.message);
    });

    this._unhandledHandler = (error) => {
      this.logger.error('runtime', 'Unhandled:', error);
    };
    process.on('unhandledRejection', this._unhandledHandler);
  }

  async restart() {
    const t0 = Date.now();
    this.logger.info('runtime', 'Restarting...');

    try {
      await this.pluginManager.emitHook('bot_shutdown', { client: this.client });
    } catch {}

    try {
      if (this.client) this.client.destroy();
    } catch {}
    if (this.client) this.client.removeAllListeners();

    this.client = new Client({ intents: this._resolveIntents() });
    this._bindEvents();

    try {
      await this.pluginManager.loadPlugins(this._pluginsDir);
      await this.client.login(this.config.token);
      this.logger.info('runtime', `Restarted in ${Date.now() - t0}ms`);
    } catch (error) {
      this.logger.error('runtime', 'Restart failed:', error.message);
      throw error;
    }
  }

  async stop() {
    this.logger.info('runtime', 'Shutting down...');
    try {
      await this.pluginManager.emitHook('bot_shutdown', { client: this.client });
    } catch {}
    if (this.client) {
      try { this.client.destroy(); } catch {}
    }
    if (this._sigintHandler) {
      process.removeListener('SIGINT', this._sigintHandler);
      this._sigintHandler = null;
    }
    if (this._unhandledHandler) {
      process.removeListener('unhandledRejection', this._unhandledHandler);
    }
  }

  getUptime() {
    return Date.now() - this.startTime;
  }

  getCommand(name) {
    return this.pluginManager.getCommand(name);
  }

  getAllCommands() {
    return this.pluginManager.getAllCommands();
  }

  getPluginConfig(pluginName) {
    return this.pluginManager.getPluginConfig(pluginName);
  }

  getPluginAPI(pluginName) {
    return this.pluginManager.getPluginAPI(pluginName);
  }

  async registerSlashCommands(clientId, commands, options = {}) {
    const { REST } = require('@discordjs/rest');
    const { Routes } = require('discord-api-types/v10');

    if (!clientId) throw new Error('[runtime] registerSlashCommands: clientId is required');

    const token = this.config.token;
    if (!token) throw new Error('[runtime] registerSlashCommands: no token in config');

    const rest = new REST({ version: '10' }).setToken(token);

    const body = commands.map(cmd => {
      if (cmd.toJSON) return cmd.toJSON();
      return cmd;
    });

    const seen = new Set();
    const deduped = [];
    for (const cmd of body) {
      const name = cmd.name || cmd.description?.split(' ')[0];
      if (seen.has(name)) {
        this.logger.warn('runtime', `Skipping duplicate slash command: "${name}"`);
        continue;
      }
      seen.add(name);
      deduped.push(cmd);
    }

    if (deduped.length !== body.length) {
      this.logger.info('runtime', `Deduplicated: ${body.length} → ${deduped.length} unique`);
    }

    const desired = new Map();
    for (const cmd of deduped) {
      desired.set(cmd.name, cmd);
    }

    const log = this.logger;

    async function syncCommands(existing) {
      const existingMap = new Map(existing.map(c => [c.name, c]));

      let deleted = 0, created = 0, updated = 0;

      for (const [name, existingCmd] of existingMap) {
        if (!desired.has(name)) {
          try {
            await rest.delete(Routes.applicationCommand(clientId, existingCmd.id));
            deleted++;
          } catch (err) {
            log.error('runtime', `Failed to delete stale "${name}":`, err.message);
          }
        }
      }

      for (const [name, cmd] of desired) {
        const existingId = existingMap.get(name)?.id;
        try {
          if (existingId) {
            await rest.patch(Routes.applicationCommand(clientId, existingId), { body: cmd });
            updated++;
          } else {
            await rest.post(Routes.applicationCommands(clientId), { body: cmd });
            created++;
          }
        } catch (err) {
          log.error('runtime', `Failed to ${existingId ? 'update' : 'create'} "${name}":`, err.message);
        }
      }

      return { created, updated, deleted };
    }

    async function syncGuildCommands(guildId, existing) {
      const existingMap = new Map(existing.map(c => [c.name, c]));

      let deleted = 0, created = 0, updated = 0;

      for (const [name, existingCmd] of existingMap) {
        if (!desired.has(name)) {
          try {
            await rest.delete(Routes.applicationGuildCommand(clientId, guildId, existingCmd.id));
            deleted++;
          } catch (err) {
            log.error('runtime', `Failed to delete stale "${name}" in guild ${guildId}:`, err.message);
          }
        }
      }

      for (const [name, cmd] of desired) {
        const existingId = existingMap.get(name)?.id;
        try {
          if (existingId) {
            await rest.patch(Routes.applicationGuildCommand(clientId, guildId, existingId), { body: cmd });
            updated++;
          } else {
            await rest.post(Routes.applicationGuildCommands(clientId, guildId), { body: cmd });
            created++;
          }
        } catch (err) {
          log.error('runtime', `Failed to ${existingId ? 'update' : 'create'} "${name}" in guild ${guildId}:`, err.message);
        }
      }

      return { created, updated, deleted };
    }

    if (this.config.perGuildSlash) {
      const guilds = options.guilds || [...this.client.guilds.cache.values()];
      this.logger.info('runtime', `Syncing ${desired.size} slash commands in ${guilds.length} guild(s)...`);

      for (const guild of guilds) {
        const guildId = guild.id || guild;
        try {
          const existing = await rest.get(Routes.applicationGuildCommands(clientId, guildId));
          const result = await syncGuildCommands(guildId, existing);
          const name = guild.name || guildId;
          this.logger.info('runtime', `${name}: ${result.created} created, ${result.updated} updated, ${result.deleted} removed`);
        } catch (err) {
          this.logger.error('runtime', `Failed to sync guild ${guildId}:`, err.message);
        }
      }
    } else {
      this.logger.info('runtime', `Syncing ${desired.size} slash commands globally...`);
      try {
        const existing = await rest.get(Routes.applicationCommands(clientId));
        const result = await syncCommands(existing);
        this.logger.info('runtime', `Global: ${result.created} created, ${result.updated} updated, ${result.deleted} removed`);
      } catch (err) {
        this.logger.error('runtime', 'Failed to sync global commands:', err.message);
      }
    }
  }
}

module.exports = SpiralRuntime;
