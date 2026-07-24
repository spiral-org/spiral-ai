const { Client, GatewayIntentBits, Events } = require('discord.js');
const fs = require('fs');
const path = require('path');
const SpiralPluginManager = require('./plugins/manager');

class SpiralDB {
  constructor(filePath) {
    this.filePath = filePath;
    this.data = {};
    this._load();
  }

  _load() {
    try {
      if (fs.existsSync(this.filePath)) {
        this.data = JSON.parse(fs.readFileSync(this.filePath, 'utf-8'));
      }
    } catch { this.data = {}; }
  }

  _save() {
    try {
      const dir = path.dirname(this.filePath);
      if (!fs.existsSync(dir)) fs.mkdirSync(dir, { recursive: true });
      fs.writeFileSync(this.filePath, JSON.stringify(this.data, null, 2));
    } catch (e) {
      console.error('[db] Save error:', e.message);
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
        console.warn(`[db] Overwriting non-object at key "${keys.slice(0, i + 1).join('.')}"`);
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
      console.warn(`[db] add() received non-numeric amount: ${amount}`);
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
    if (!this.config.token || typeof this.config.token !== 'string') {
      throw new Error('Bot token is required. Set it in spiral.json');
    }
    this.client = null;
    this.pluginManager = new SpiralPluginManager(this);
    this.startTime = Date.now();
    this._pluginsDir = path.join(process.cwd(), 'plugins');
    this._unhandledHandler = null;
    this.db = new SpiralDB(path.join(process.cwd(), 'data.json'));
  }

  async start() {
    const t0 = Date.now();
    console.log('[runtime] Starting Spiralcord v' + require('../package.json').version);

    this.client = new Client({ intents: this._resolveIntents() });
    this._bindEvents();

    console.log('[runtime] Loading plugins...');
    await this.pluginManager.loadPlugins(this._pluginsDir);

    const pluginCount = this.pluginManager.getPlugins().length;
    const commandCount = this.pluginManager.getAllCommands().size;
    console.log(`[runtime] ${pluginCount} plugins, ${commandCount} commands loaded in ${Date.now() - t0}ms`);

    await this.client.login(this.config.token);
  }

  _resolveIntents() {
    const intents = this.config.intents || ['Guilds', 'GuildMessages', 'MessageContent'];
    const map = {
      'Guilds': GatewayIntentBits.Guilds,
      'GuildMessages': GatewayIntentBits.GuildMessages,
      'MessageContent': GatewayIntentBits.MessageContent,
      'GuildMembers': GatewayIntentBits.GuildMembers,
      'GuildVoiceStates': GatewayIntentBits.GuildVoiceStates,
      'DirectMessages': GatewayIntentBits.DirectMessages,
      'GuildPresences': GatewayIntentBits.GuildPresences
    };
    return intents.map(i => {
      if (map[i] !== undefined) return map[i];
      console.warn(`[runtime] Unknown intent "${i}", defaulting to Guilds`);
      return GatewayIntentBits.Guilds;
    });
  }

  _bindEvents() {
    this.client.removeAllListeners();
    if (this._unhandledHandler) {
      process.removeListener('unhandledRejection', this._unhandledHandler);
    }

    this.client.on(Events.ClientReady, async () => {
      console.log(`[runtime] Ready as ${this.client.user.tag} | ${this.client.guilds.cache.size} servers | ${this.client.users.cache.size} users`);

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
      console.log(`[runtime] Joined: ${guild.name}`);
      await this.pluginManager.emitHook('guild_joined', { guild });
    });

    this.client.on(Events.GuildDelete, async (guild) => {
      console.log(`[runtime] Left: ${guild.name}`);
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
      console.error('[runtime] Error:', error.message);
    });

    this._unhandledHandler = (error) => {
      console.error('[runtime] Unhandled:', error);
    };
    process.on('unhandledRejection', this._unhandledHandler);
  }

  async restart() {
    const t0 = Date.now();
    console.log('[runtime] Restarting...');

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
      console.log(`[runtime] Restarted in ${Date.now() - t0}ms`);
    } catch (error) {
      console.error('[runtime] Restart failed:', error.message);
      throw error;
    }
  }

  async stop() {
    console.log('[runtime] Shutting down...');
    try {
      await this.pluginManager.emitHook('bot_shutdown', { client: this.client });
    } catch {}
    if (this.client) {
      try { this.client.destroy(); } catch {}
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
}

module.exports = SpiralRuntime;
