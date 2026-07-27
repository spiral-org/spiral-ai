class MockRole {
  constructor(data = {}) {
    this.id = data.id || String(Date.now());
    this.name = data.name || 'Test Role';
    this.guild = data.guild || null;
    this.color = data.color || 0;
    this.position = data.position || 0;
    this.permissions = data.permissions || [];
    this.mentionable = data.mentionable || false;
    this.hoist = data.hoist || false;
    this.managed = data.managed || false;
    this.hexColor = '#' + (this.color || 0).toString(16).padStart(6, '0');
  }

  edit(options) {
    if (options.name) this.name = options.name;
    if (options.color !== undefined) this.color = options.color;
    if (options.permissions) this.permissions = options.permissions;
    return Promise.resolve(this);
  }

  delete() {
    return Promise.resolve();
  }

  equals(role) {
    return this.id === role?.id;
  }

  toString() {
    return `<@&${this.id}>`;
  }
}

module.exports = MockRole;
