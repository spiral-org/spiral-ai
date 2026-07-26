const { EventEmitter } = require('events');

class MockChannel extends EventEmitter {
  constructor(data = {}) {
    super();
    this.id = data.id || '111111111111111111';
    this.name = data.name || 'test-channel';
    this.type = data.type || 0;
    this.topic = data.topic || '';
    this.guild = data.guild || null;
    this.parent = data.parent || null;
    this.position = data.position || 0;
    this.nsfw = data.nsfw || false;
    this.rateLimitPerUser = data.rateLimitPerUser || 0;
    this.lastMessageId = data.lastMessageId || null;
    this.messages = [];
    this.sentMessages = [];
  }

  toString() {
    return `<#${this.id}>`;
  }

  async send(content, options = {}) {
    const msg = {
      id: String(Date.now()),
      content: typeof content === 'string' ? content : content.content || '',
      embeds: options.embeds || content.embeds || [],
      components: options.components || content.components || [],
      author: { id: 'bot', username: 'Bot', bot: true },
      channel: this,
      guild: this.guild,
      createdTimestamp: Date.now(),
      edit: async (newContent) => {
        msg.content = typeof newContent === 'string' ? newContent : newContent.content || '';
        return msg;
      },
      delete: async () => msg,
      react: async () => {},
      reply: async (replyContent) => {
        const reply = {
          id: String(Date.now()),
          content: typeof replyContent === 'string' ? replyContent : replyContent.content || '',
          embeds: replyContent.embeds || [],
          components: replyContent.components || [],
          author: { id: 'bot', username: 'Bot', bot: true },
          reference: { messageId: msg.id },
          channel: this
        };
        return reply;
      }
    };
    this.sentMessages.push(msg);
    return msg;
  }

  async fetch(messageId) {
    if (messageId) {
      return this.messages.find(m => m.id === messageId) || null;
    }
    return this.messages;
  }

  async bulkDelete(messages) {
    return messages;
  }

  async setTopic(topic) {
    this.topic = topic;
  }

  async setName(name) {
    this.name = name;
  }

  isTextBased() {
    return this.type === 0 || this.type === 5;
  }

  isVoiceBased() {
    return this.type === 2 || this.type === 13;
  }
}

module.exports = MockChannel;
