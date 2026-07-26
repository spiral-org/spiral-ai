class MockUser {
  constructor(data = {}) {
    this.id = data.id || '123456789012345678';
    this.username = data.username || 'TestUser';
    this.discriminator = data.discriminator || '0001';
    this.tag = `${this.username}#${this.discriminator}`;
    this.bot = data.bot || false;
    this.system = data.system || false;
    this.createdTimestamp = data.createdTimestamp || Date.now() - 86400000 * 365;
    this.avatar = data.avatar || null;
    this.banner = data.banner || null;
    this.accentColor = data.accentColor || null;
    this.locale = data.locale || 'en-US';
    this.flags = data.flags || 0;
    this.premiumSince = data.premiumSince || null;
  }

  displayAvatarURL() {
    return this.avatar ? `https://cdn.discordapp.com/avatars/${this.id}/${this.avatar}.png` : `https://cdn.discordapp.com/embed/avatars/${parseInt(this.discriminator) % 5}.png`;
  }

  toString() {
    return `<@${this.id}>`;
  }

  async fetch() {
    return this;
  }
}

module.exports = MockUser;
