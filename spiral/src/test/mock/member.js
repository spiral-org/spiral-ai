const MockUser = require('./user');

class MockMember {
  constructor(data = {}) {
    this.id = data.id || data.user?.id || '123456789012345678';
    this.guild = data.guild || null;
    this.user = data.user || new MockUser();
    this.nickname = data.nickname || null;
    this.joinedTimestamp = data.joinedTimestamp || Date.now() - 86400000 * 30;
    this.premiumSinceTimestamp = data.premiumSinceTimestamp || null;
    this.premium = data.premium || false;
    this.roles = data.roles || new Map();
    this.voice = data.voice || null;
    this.presence = data.presence || null;
    this.permissions = data.permissions || null;

    if (this.roles.cache) {
      this.roles.cache = this.roles;
    }
  }

  get displayName() {
    return this.nickname || this.user.username;
  }

  get displayHexColor() {
    return '#000000';
  }

  get highestRole() {
    return { position: 0, color: 0, name: '@everyone' };
  }

  permissionsIn(channel) {
    return {
      has: (perm) => true,
      toArray: () => ['SEND_MESSAGES', 'VIEW_CHANNEL']
    };
  }

  hasPermission(perm) {
    return true;
  }

  toString() {
    return `<@${this.id}>`;
  }

  async ban(options) {
    return { user: this.user, guild: this.guild, reason: options?.reason };
  }

  async kick(reason) {
    return { user: this.user, guild: this.guild, reason };
  }

  async timeout(duration, reason) {
    return { member: this, duration, reason };
  }

  async send(content) {
    return { author: this.user, content, channel: null };
  }
}

module.exports = MockMember;
