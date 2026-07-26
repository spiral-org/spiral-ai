class MockGuild {
  constructor(data = {}) {
    this.id = data.id || '987654321098765432';
    this.name = data.name || 'Test Guild';
    this.icon = data.icon || null;
    this.ownerId = data.ownerId || '123456789012345678';
    this.memberCount = data.memberCount || 100;
    this.premiumSubscriptionCount = data.premiumSubscriptionCount || 0;
    this.premiumTier = data.premiumTier || 0;
    this.createdTimestamp = data.createdTimestamp || Date.now() - 86400000 * 30;
    this.features = data.features || [];
    this.large = data.large || false;
    this.unavailable = data.unavailable || false;
    this.voiceAdapterCreator = data.voiceAdapterCreator || (() => {});

    this.members = new Map();
    this.roles = new Map();
    this.channels = new Map();
    this.emojis = new Map();
    this.invites = new Map();

    this.roles.cache = this.roles;
    this.channels.cache = this.channels;
    this.emojis.cache = this.emojis;
    this.members.cache = this.members;
  }

  iconURL() {
    return this.icon ? `https://cdn.discordapp.com/icons/${this.id}/${this.icon}.png` : null;
  }

  toString() {
    return this.name;
  }

  async fetch() {
    return this;
  }

  async fetchMembers() {
    return this.members;
  }
}

module.exports = MockGuild;
