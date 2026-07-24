const {
  Client,
  GatewayIntentBits,
  Events,
  SlashCommandBuilder,
  REST,
  Routes,
  ActivityType,
  PresenceUpdateStatus
} = require('discord.js');
const fs = require('fs');
const path = require('path');
const SpiralPluginManager = require('./plugins/manager');

class SpiralRuntime {
  constructor(config) {
    this.config = config || {};
    this.client = null;
    this.pluginManager = new SpiralPluginManager(this);
  }

  async start() {
    const intents = (this.config.intents || ['Guilds', 'GuildMessages', 'MessageContent']).map(i => {
      const intentMap = {
        'Guilds': GatewayIntentBits.Guilds,
        'GuildMessages': GatewayIntentBits.GuildMessages,
        'MessageContent': GatewayIntentBits.MessageContent,
        'GuildMembers': GatewayIntentBits.GuildMembers,
        'GuildVoiceStates': GatewayIntentBits.GuildVoiceStates,
        'DirectMessages': GatewayIntentBits.DirectMessages,
        'GuildPresences': GatewayIntentBits.GuildPresences
      };
      return intentMap[i] || GatewayIntentBits.Guilds;
    });

    this.client = new Client({ intents });

    const builtinDir = path.join(__dirname, 'plugins', 'builtin');
    await this.pluginManager.loadPlugins(builtinDir);

    const userPluginsDir = path.join(process.cwd(), 'plugins');
    await this.pluginManager.loadPlugins(userPluginsDir);

    this.client.on(Events.ClientReady, async () => {
      console.log(`Logged in as ${this.client.user.tag}`);

      this.setPresence();

      if (!this.config.clientId) {
        this.config.clientId = this.client.user.id;
        this.saveClientId();
        console.log(`Auto-detected Client ID: ${this.client.user.id}`);
      }

      if (this.config.registerSlashCommands !== false) {
        await this.registerSlashCommands();
      }
    });

    this.client.on(Events.MessageCreate, async (message) => {
      if (message.author.bot) return;

      const prefix = this.config.prefix || '!';

      if (message.mentions.has(this.client.user)) {
        await this.pluginManager.emitHook('mention', {
          message,
          user: message.author,
          guild: message.guild,
          channel: message.channel
        });

        const mentionResponse = this.config.onMention || `Hey ${message.author.username}! Type ${prefix}help to see my commands.`;
        await message.reply(mentionResponse);
        return;
      }

      if (message.content.startsWith(prefix)) {
        const args = message.content.slice(prefix.length).split(' ');
        const command = args.shift().toLowerCase();

        await this.pluginManager.executeCommand(command, message, args);
      }
    });

    this.client.on(Events.InteractionCreate, async (interaction) => {
      if (!interaction.isChatInputCommand()) return;

      const { commandName } = interaction;
      const cmd = this.pluginManager.getCommand(commandName);

      if (cmd) {
        try {
          const fakeMessage = {
            author: interaction.user,
            member: interaction.member,
            guild: interaction.guild,
            channel: interaction.channel,
            reply: (content) => interaction.reply(content),
            edit: (content) => interaction.editReply(content),
            delete: () => interaction.deleteReply()
          };

          const args = interaction.options.data.map(opt => opt.value);
          await cmd.handler(fakeMessage, args, this);
        } catch (error) {
          console.error(`Error executing slash command ${commandName}:`, error);
          interaction.reply({ content: 'An error occurred.', ephemeral: true });
        }
      }
    });

    await this.client.login(this.config.token);
  }

  saveClientId() {
    try {
      const configPath = path.join(process.cwd(), 'spiral.json');
      if (fs.existsSync(configPath)) {
        const config = JSON.parse(fs.readFileSync(configPath, 'utf-8'));
        config.clientId = this.config.clientId;
        fs.writeFileSync(configPath, JSON.stringify(config, null, 2));
      }
    } catch (error) {
      console.error('Failed to save Client ID:', error.message);
    }
  }

  setPresence() {
    const statusType = this.config.statusType || 'online';
    const activityType = this.config.activityType || 'Playing';
    const statusMessage = this.config.statusMessage || 'Spiral Bot';

    const presenceMap = {
      'online': PresenceUpdateStatus.Online,
      'idle': PresenceUpdateStatus.Idle,
      'dnd': PresenceUpdateStatus.DoNotDisturb,
      'invisible': PresenceUpdateStatus.Invisible
    };

    const activityTypeMap = {
      'Playing': ActivityType.Playing,
      'Streaming': ActivityType.Streaming,
      'Listening': ActivityType.Listening,
      'Watching': ActivityType.Watching,
      'Competing': ActivityType.Competing
    };

    this.client.user.setPresence({
      status: presenceMap[statusType] || PresenceUpdateStatus.Online,
      activities: [{
        name: statusMessage,
        type: activityTypeMap[activityType] || ActivityType.Playing
      }]
    });

    console.log(`Status: ${statusType} | Activity: ${activityType} ${statusMessage}`);
  }

  async registerSlashCommands() {
    const slashCmds = this.pluginManager.getSlashCommands();

    if (slashCmds.length === 0) {
      console.log('No slash commands to register.');
      return;
    }

    const clientId = this.config.clientId || this.client.user.id;
    const rest = new REST({ version: '10' }).setToken(this.config.token);

    try {
      console.log(`Registering ${slashCmds.length} slash commands...`);
      await rest.put(
        Routes.applicationCommands(clientId),
        { body: slashCmds.map(cmd => new SlashCommandBuilder().setName(cmd.name).setDescription(cmd.description).toJSON()) }
      );
      console.log('Slash commands registered successfully.');
    } catch (error) {
      console.error('Failed to register slash commands:', error.message);
      if (error.status === 403) {
        console.error('Make sure your bot has the "applications.commands" scope.');
      }
    }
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

  formatUptime(ms) {
    const seconds = Math.floor(ms / 1000);
    const minutes = Math.floor(seconds / 60);
    const hours = Math.floor(minutes / 60);
    const days = Math.floor(hours / 24);
    return `${days}d ${hours % 24}h ${minutes % 60}m ${seconds % 60}s`;
  }

  async stop() {
    if (this.client) {
      this.client.destroy();
    }
  }
}

module.exports = SpiralRuntime;