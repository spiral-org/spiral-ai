const fs = require('fs').promises;
const path = require('path');

const SPIRAL_FIELDS = [
  { key: 'name', type: 'string', description: 'Bot display name', default: 'My Spiral Bot' },
  { key: 'token', type: 'password', description: 'Discord bot token', default: '' },
  { key: 'prefix', type: 'string', description: 'Command prefix', default: '!' },
  { key: 'clientId', type: 'string', description: 'Discord application client ID', default: '' },
  { key: 'intents', type: 'multiselect', description: 'Gateway intents', default: ['Guilds', 'GuildMessages', 'MessageContent'] },
  { key: 'perGuildSlash', type: 'confirm', description: 'Register slash commands per-guild (instant vs ~1h)', default: false },
  { key: 'disabledCommands', type: 'text', description: 'Commands to disable (comma-separated)', default: [] }
];

const ALL_INTENTS = [
  'Guilds', 'GuildMembers', 'GuildModeration', 'GuildEmojisAndStickers',
  'GuildIntegrations', 'GuildWebhooks', 'GuildInvites', 'GuildVoiceStates',
  'GuildPresences', 'GuildMessages', 'GuildMessageReactions', 'GuildMessageTyping',
  'DirectMessages', 'DirectMessageReactions', 'DirectMessageTyping', 'MessageContent',
  'GuildScheduledEvents', 'AutoModerationConfiguration', 'AutoModerationExecution',
  'GuildMessagePolls', 'UserThreads'
];

async function loadSpiralConfig(configPath) {
  try {
    const data = await fs.readFile(configPath, 'utf-8');
    return JSON.parse(data);
  } catch {
    return null;
  }
}

async function saveSpiralConfig(configPath, config) {
  await fs.writeFile(configPath, JSON.stringify(config, null, 2) + '\n', 'utf-8');
}

function hasTokenIssue(config) {
  if (!config) return true;
  if (!config.token || config.token === '') return true;
  if (config.token === 'YOUR_DISCORD_TOKEN_HERE') return true;
  if (typeof config.token === 'string' && config.token.length < 50) return true;
  return false;
}

module.exports = {
  SPIRAL_FIELDS,
  ALL_INTENTS,
  loadSpiralConfig,
  saveSpiralConfig,
  hasTokenIssue
};
