const { EventEmitter } = require('events');
const MockGuild = require('./guild');
const MockChannel = require('./channel');
const MockUser = require('./user');

class MockClient extends EventEmitter {
  constructor(data = {}) {
    super();
    this.user = data.user || new MockUser({ id: '123456789012345678', username: 'TestBot', bot: true });
    this.token = data.token || 'test-token';
    this.readyAt = new Date();
    this.readyTimestamp = Date.now();
    this.shard = data.shard || { ids: [0], count: 1 };
    this.options = data.options || { intents: [] };
    this.uptime = 0;

    this.guilds = new Map();
    this.channels = new Map();
    this.users = new Map();
    this.application = {
      id: this.user.id,
      flags: 0,
      commands: { fetch: async () => [], create: async () => ({}), set: async () => [] }
    };

    this.guilds.cache = this.guilds;
    this.channels.cache = this.channels;
    this.users.cache = this.users;

    this.ws = {
      ping: 50,
      shardId: 0,
      close: () => {}
    };
  }

  async login(token) {
    this.token = token || this.token;
    this.emit('ready', this);
    return this.token;
  }

  async destroy() {
    this.emit('destroy');
    this.removeAllListeners();
  }

  async fetchGuild(guildId) {
    return this.guilds.get(guildId) || null;
  }

  async fetchUser(userId) {
    return this.users.get(userId) || new MockUser({ id: userId });
  }

  async fetchChannel(channelId) {
    return this.channels.get(channelId) || null;
  }

  async fetchApplication() {
    return this.application;
  }

  generateInvite(options) {
    return `https://discord.com/oauth2/authorize?client_id=${this.user.id}`;
  }

  isReady() {
    return true;
  }

  toString() {
    return `MockClient(${this.user.username})`;
  }
}

module.exports = MockClient;
