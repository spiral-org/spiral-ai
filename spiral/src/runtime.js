const { Client, GatewayIntentBits, Events } = require('discord.js');
const fs = require('fs');
const path = require('path');
const SpiralPluginManager = require('./plugins/manager');

class SpiralRuntime {
  constructor(config) {
    this.config = config || {};
    this.client = null;
    this.pluginManager = new SpiralPluginManager(this);
    this.startTime = Date.now();
    this._pluginsDir = path.join(process.cwd(), 'plugins');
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
    return intents.map(i => {
      const map = {
        'Guilds': GatewayIntentBits.Guilds,
        'GuildMessages': GatewayIntentBits.GuildMessages,
        'MessageContent': GatewayIntentBits.MessageContent,
        'GuildMembers': GatewayIntentBits.GuildMembers,
        'GuildVoiceStates': GatewayIntentBits.GuildVoiceStates,
        'DirectMessages': GatewayIntentBits.DirectMessages,
        'GuildPresences': GatewayIntentBits.GuildPresences
      };
      return map[i] || GatewayIntentBits.Guilds;
    });
  }

  _bindEvents() {
    this.client.removeAllListeners();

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
      await this.pluginManager.emitHook('reaction_add', {
        reaction,
        user,
        message: reaction.message
      });
    });

    this.client.on(Events.MessageReactionRemove, async (reaction, user) => {
      await this.pluginManager.emitHook('reaction_remove', {
        reaction,
        user,
        message: reaction.message
      });
    });

    this.client.on(Events.Error, (error) => {
      console.error('[runtime] Error:', error.message);
    });

    process.on('unhandledRejection', (error) => {
      console.error('[runtime] Unhandled:', error);
    });
  }

  async restart() {
    const t0 = Date.now();
    console.log('[runtime] Restarting...');

    await this.pluginManager.emitHook('bot_shutdown', { client: this.client });

    this.client.destroy();
    this.client.removeAllListeners();

    this.client = new Client({ intents: this._resolveIntents() });
    this._bindEvents();

    await this.client.login(this.config.token);

    console.log(`[runtime] Restarted in ${Date.now() - t0}ms`);
  }

  async stop() {
    console.log('[runtime] Shutting down...');
    await this.pluginManager.emitHook('bot_shutdown', { client: this.client });
    if (this.client) {
      this.client.destroy();
    }
    process.exit(0);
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