const MockUser = require('./user');
const MockMember = require('./member');
const MockGuild = require('./guild');
const MockChannel = require('./channel');

class MockMessage {
  constructor(data = {}) {
    this.id = data.id || String(Date.now());
    this.content = data.content || '';
    this.author = data.author || new MockUser();
    this.member = data.member || new MockMember({ user: this.author, guild: data.guild });
    this.guild = data.guild || new MockGuild();
    this.channel = data.channel || new MockChannel({ guild: this.guild });
    this.createdAt = data.createdAt || new Date();
    this.createdTimestamp = data.createdTimestamp || Date.now();
    this.editedAt = null;
    this.editedTimestamp = null;
    this.tts = data.tts || false;
    this.pinned = data.pinned || false;
    this.type = data.type || 0;
    this.system = data.system || false;
    this.attachments = data.attachments || [];
    this.embeds = data.embeds || [];
    this.reactions = new Map();
    this._mentionUsers = new Map();
    if (data.mentions) {
      for (const user of data.mentions) {
        const u = user instanceof MockUser ? user : new MockUser(user);
        this._mentionUsers.set(u.id, u);
      }
    }
    const mentionUsers = this._mentionUsers;
    this.mentions = {
      members: new Map(),
      roles: new Map(),
      channels: new Map(),
      everyone: false,
      here: false,
      crosspostedChannels: new Map(),
      repliedUser: null,
      has: (user) => mentionUsers.has(user.id || user),
      users: {
        cache: mentionUsers,
        first: () => mentionUsers.values().next().value || null,
        get size() { return mentionUsers.size; },
        keys: () => mentionUsers.keys()
      }
    };
  }

  async reply(content, options = {}) {
    const replyContent = typeof content === 'string' ? content : content.content || '';
    const replyOptions = typeof content === 'string' ? options : content;

    const reply = new MockMessage({
      content: replyContent,
      embeds: replyOptions.embeds || [],
      components: replyOptions.components || [],
      guild: this.guild,
      channel: this.channel,
      author: this.author
    });

    reply.reference = { messageId: this.id, messageGuild: this.guild };
    return reply;
  }

  async edit(content) {
    if (typeof content === 'string') {
      this.content = content;
    } else {
      this.content = content.content || this.content;
      this.embeds = content.embeds || this.embeds;
      this.components = content.components || this.components;
    }
    this.editedAt = new Date();
    this.editedTimestamp = Date.now();
    return this;
  }

  async delete() {
    return this;
  }

  async react(emoji) {
    const existing = this.reactions.get(emoji);
    if (existing) {
      existing.count++;
    } else {
      this.reactions.set(emoji, { emoji, count: 1, users: new Map() });
    }
    return this;
  }

  async pin() {
    this.pinned = true;
    return this;
  }

  async unpin() {
    this.pinned = false;
    return this;
  }

  async crosspost() {
    return this;
  }

  createReactionCollector(filter, options) {
    return {
      on: () => {},
      once: () => {},
      stop: () => {},
      [Symbol.asyncIterator]: async function* () {}
    };
  }

  awaitReactions(filter, options) {
    return Promise.resolve([]);
  }

  toString() {
    return this.content;
  }
}

module.exports = MockMessage;
