const MockUser = require('./user');
const MockMember = require('./member');
const MockGuild = require('./guild');
const MockChannel = require('./channel');

class MockInteraction {
  constructor(data = {}) {
    this.id = data.id || String(Date.now());
    this.type = data.type || 2;
    this.token = data.token || 'test-token';
    this.applicationId = data.applicationId || '123456789012345678';
    this.guild = data.guild || new MockGuild();
    this.channel = data.channel || new MockChannel({ guild: this.guild });
    this.user = data.user || new MockUser();
    this.member = data.member || new MockMember({ user: this.user, guild: this.guild });
    this.replied = false;
    this.deferred = false;
    this.ephemeral = false;
    this.customId = data.customId || null;
    this.commandName = data.commandName || null;
    this.commandId = data.commandId || null;

    this.options = {
      data: data.options || [],
      get: (name) => (data.options || []).find(o => o.name === name)?.value,
      getString: (name) => (data.options || []).find(o => o.name === name)?.value || '',
      getInteger: (name) => parseInt((data.options || []).find(o => o.name === name)?.value) || 0,
      getBoolean: (name) => (data.options || []).find(o => o.name === name)?.value || false,
      getUser: (name) => (data.options || []).find(o => o.name === name)?.user || null,
      getChannel: (name) => (data.options || []).find(o => o.name === name)?.channel || null,
      getRole: (name) => (data.options || []).find(o => o.name === name)?.role || null,
      getMentionable: (name) => (data.options || []).find(o => o.name === name)?.mentionable || null,
      getAttachment: (name) => (data.options || []).find(o => o.name === name)?.attachment || null,
      getNumber: (name) => parseFloat((data.options || []).find(o => o.name === name)?.value) || 0,
      _hoistedOptions: data.options || []
    };

    this.values = data.values || [];
  }

  isChatInputCommand() { return this.type === 2; }
  isButton() { return this.type === 3; }
  isStringSelectMenu() { return this.type === 3 && this.customId?.endsWith('_select'); }
  isAnySelectMenu() { return this.type === 3 && this.customId?.includes('select'); }
  isModalSubmit() { return this.type === 5; }
  isAutocomplete() { return this.type === 4; }

  async reply(content, options = {}) {
    if (this.replied || this.deferred) {
      throw new Error('Already replied to this interaction');
    }
    this.replied = true;
    this.ephemeral = options.ephemeral || false;
    this.response = { content: typeof content === 'string' ? content : content.content || '', ...options };
    return this.response;
  }

  async deferReply(options = {}) {
    this.deferred = true;
    this.ephemeral = options.ephemeral || false;
    return { deferred: true };
  }

  async followUp(content, options = {}) {
    this.followUpResponse = { content: typeof content === 'string' ? content : content.content || '', ...options };
    return this.followUpResponse;
  }

  async editReply(content) {
    this.editResponse = { content: typeof content === 'string' ? content : content.content || '' };
    return this.editResponse;
  }

  async deleteReply() {
    return { deleted: true };
  }

  async showModal(modal) {
    this.modal = modal;
    return { modal };
  }

  async deferUpdate() {
    this.deferred = true;
    return { deferred: true };
  }

  async update(content) {
    this.updateResponse = { content: typeof content === 'string' ? content : content.content || '' };
    return this.updateResponse;
  }

  toString() {
    return `Interaction(${this.id})`;
  }
}

module.exports = MockInteraction;
