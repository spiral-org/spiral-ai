const fs = require('fs').promises;
const path = require('path');
const MockClient = require('./mock/client');
const MockGuild = require('./mock/guild');
const MockChannel = require('./mock/channel');
const MockUser = require('./mock/user');
const MockMember = require('./mock/member');
const MockMessage = require('./mock/message');
const MockInteraction = require('./mock/interaction');

class LiveTestRunner {
  constructor(pluginPath) {
    this.pluginPath = pluginPath;
    this.pluginName = path.basename(pluginPath);
    this.results = [];
    this.warnings = [];
    this.errors = [];
    this.mockEnv = this.createMockEnv();
  }

  createMockEnv() {
    const client = new MockClient();
    const guild = new MockGuild();
    const channel = new MockChannel({ guild });
    const user = new MockUser();
    const member = new MockMember({ user, guild });

    client.guilds.set(guild.id, guild);
    client.channels.set(channel.id, channel);
    client.users.set(user.id, user);
    guild.members.set(member.id, member);
    guild.channels.set(channel.id, channel);

    return { client, guild, channel, user, member };
  }

  createMockRuntime() {
    const { client, guild, channel } = this.mockEnv;
    const startTime = Date.now();
    return {
      client,
      config: { token: 'test-token', prefix: '!', name: 'TestBot', clientId: '123456789012345678', perGuildSlash: false },
      db: this.createMockDB(),
      pluginManager: {
        getPluginAPI: () => null,
        getPlugins: () => [],
        getAllCommands: () => new Map(),
        getCommand: () => null,
        emitHook: async () => {},
        emitHookSerial: async () => {},
        emitHookWithResult: async () => false
      },
      getPluginConfig: () => ({}),
      getPluginAPI: () => null,
      getUptime: () => Date.now() - startTime,
      _cooldowns: new Map()
    };
  }

  createMockDB() {
    const data = {};
    return {
      get: (key) => data[key] ?? null,
      set: (key, value) => { data[key] = value; return value; },
      add: (key, amount) => {
        const current = typeof data[key] === 'number' ? data[key] : 0;
        data[key] = current + amount;
        return data[key];
      },
      delete: (key) => { const existed = key in data; delete data[key]; return existed; },
      has: (key) => key in data,
      all: () => ({ ...data }),
      clear: () => { Object.keys(data).forEach(k => delete data[k]); }
    };
  }

  createMockMessage(content, extra = {}) {
    const { guild, channel, user, member } = this.mockEnv;
    const msg = new MockMessage({
      content,
      author: extra.author || user,
      member: extra.member || member,
      guild: extra.guild || guild,
      channel: extra.channel || channel,
      mentions: extra.mentions || []
    });
    return msg;
  }

  createMockSlashInteraction(commandName, options = []) {
    const { guild, channel, user, member } = this.mockEnv;
    return new MockInteraction({
      type: 2,
      commandName,
      commandId: String(Date.now()),
      guild,
      channel,
      user,
      member,
      options
    });
  }

  createMockButtonInteraction(customId) {
    const { guild, channel, user, member } = this.mockEnv;
    return new MockInteraction({
      type: 3,
      customId,
      guild,
      channel,
      user,
      member,
      values: []
    });
  }

  createMockSelectInteraction(customId, value) {
    const { guild, channel, user, member } = this.mockEnv;
    return new MockInteraction({
      type: 3,
      customId,
      guild,
      channel,
      user,
      member,
      values: [value]
    });
  }

  async loadTests() {
    const testsPath = path.join(this.pluginPath, 'tests.json');
    try {
      const data = await fs.readFile(testsPath, 'utf-8');
      return JSON.parse(data);
    } catch {
      return null;
    }
  }

  async runAllTests() {
    const startTime = Date.now();
    let pluginModule;

    try {
      pluginModule = await this.loadPlugin();
    } catch (e) {
      this.errors.push(`Failed to load plugin: ${e.message}`);
      return this.buildResult(Date.now() - startTime);
    }

    if (!pluginModule) {
      this.errors.push('Plugin returned null');
      return this.buildResult(Date.now() - startTime);
    }

    const manifest = await this.loadManifest();
    const tests = await this.loadTests();
    const runtime = this.createMockRuntime();

    try {
      if (pluginModule.init) {
        await pluginModule.init({}, runtime);
      }
    } catch (e) {
      this.errors.push(`init() failed: ${e.message}`);
      return this.buildResult(Date.now() - startTime);
    }

    if (tests && tests.tests) {
      for (const test of tests.tests) {
        await this.runTestCase(test, pluginModule, runtime);
      }
    } else {
      await this.autoTest(pluginModule, runtime);
    }

    return this.buildResult(Date.now() - startTime);
  }

  async loadPlugin() {
    const indexPath = path.join(this.pluginPath, 'index.js');
    const spiPath = path.join(this.pluginPath, 'plugin.spi');
    const dslPath = path.join(this.pluginPath, 'plugin.dsl');

    try {
      await fs.access(indexPath);
      const resolved = require.resolve(indexPath);
      delete require.cache[resolved];
      return require(indexPath);
    } catch (e) {
      if (e.code !== 'ENOENT') throw e;
    }

    try {
      await fs.access(spiPath);
      const source = await fs.readFile(spiPath, 'utf-8');
      const { SpiCompiler } = require('../spi/compiler');
      const manifest = await this.loadManifest();
      return new SpiCompiler().compile(source, manifest || {});
    } catch (e) {
      if (e.code !== 'ENOENT') throw e;
    }

    try {
      await fs.access(dslPath);
      const source = await fs.readFile(dslPath, 'utf-8');
      const manifest = await this.loadManifest();
      return this.compileDSL(source, manifest);
    } catch (e) {
      if (e.code !== 'ENOENT') throw e;
    }

    return null;
  }

  compileDSL(source, manifest) {
    const SpiralPluginManager = require('../plugins/manager');
    const tempManager = new SpiralPluginManager({});
    return tempManager.compileDSL(source, manifest || {});
  }

  async loadManifest() {
    try {
      const data = await fs.readFile(path.join(this.pluginPath, 'plugin.json'), 'utf-8');
      return JSON.parse(data);
    } catch {
      return {};
    }
  }

  async runTestCase(test, pluginModule, runtime) {
    const testStart = Date.now();
    const result = { name: test.name || 'unnamed test', status: 'ok', duration: 0, details: '' };

    try {
      if (test.type === 'command' && pluginModule.commands) {
        const cmd = pluginModule.commands[test.command];
        if (!cmd) {
          result.status = 'error';
          result.details = `Command "${test.command}" not found`;
          this.errors.push(result.details);
          return;
        }
        const msg = this.createMockMessage(test.args ? `!${test.command} ${test.args}` : `!${test.command}`);
        await cmd.execute(msg, test.args ? test.args.split(' ') : [], runtime);
        result.details = 'Command executed successfully';
      }
      else if (test.type === 'slash' && pluginModule.commands) {
        const cmd = pluginModule.commands[test.command];
        if (!cmd) {
          result.status = 'error';
          result.details = `Slash command "${test.command}" not found`;
          this.errors.push(result.details);
          return;
        }
        const interaction = this.createMockSlashInteraction(test.command, test.options || []);
        await cmd.execute(interaction, (test.options || []).map(o => o.value), runtime);
        result.details = 'Slash command executed successfully';
      }
      else if (test.type === 'button' && pluginModule.hooks?.interaction_received) {
        const interaction = this.createMockButtonInteraction(test.customId);
        await pluginModule.hooks.interaction_received({ interaction }, runtime);
        result.details = 'Button handler executed';
      }
      else if (test.type === 'select' && pluginModule.hooks?.interaction_received) {
        const interaction = this.createMockSelectInteraction(test.customId, test.value);
        await pluginModule.hooks.interaction_received({ interaction }, runtime);
        result.details = 'Select handler executed';
      }
      else if (test.type === 'hook' && pluginModule.hooks?.[test.hook]) {
        const payload = test.payload || {};
        await pluginModule.hooks[test.hook](payload, runtime);
        result.details = `Hook "${test.hook}" executed`;
      }
      else if (test.type === 'db') {
        await this.runDBTest(test, runtime);
        result.details = 'DB test passed';
      }
      else if (test.type === 'assert') {
        await this.runAssertTest(test, pluginModule, runtime);
        result.details = 'Assertion passed';
      }
      else {
        result.status = 'warning';
        result.details = `Unknown test type: ${test.type}`;
        this.warnings.push(result.details);
      }

      if (test.expect) {
        const checkResult = this.checkExpect(test.expect, runtime);
        if (!checkResult.passed) {
          result.status = 'error';
          result.details = checkResult.message;
          this.errors.push(result.details);
        }
      }
    } catch (e) {
      result.status = 'error';
      result.details = `Test failed: ${e.message}`;
      this.errors.push(result.details);
    }

    result.duration = Date.now() - testStart;
    this.results.push(result);
  }

  async runDBTest(test, runtime) {
    const db = runtime.db;
    if (test.action === 'set') db.set(test.key, test.value);
    else if (test.action === 'get') {
      const val = db.get(test.key);
      if (test.expect !== undefined && val !== test.expect) {
        throw new Error(`DB get "${test.key}": expected ${test.expect}, got ${val}`);
      }
    }
    else if (test.action === 'add') db.add(test.key, test.amount);
    else if (test.action === 'delete') db.delete(test.key);
    else if (test.action === 'has') {
      const exists = db.has(test.key);
      if (test.expect !== undefined && exists !== test.expect) {
        throw new Error(`DB has "${test.key}": expected ${test.expect}, got ${exists}`);
      }
    }
  }

  async runAssertTest(test, pluginModule, runtime) {
    if (test.assert === 'command_exists') {
      if (!pluginModule.commands?.[test.command]) {
        throw new Error(`Expected command "${test.command}" to exist`);
      }
    }
    else if (test.assert === 'command_count') {
      const count = Object.keys(pluginModule.commands || {}).length;
      if (count !== test.expected) {
        throw new Error(`Expected ${test.expected} commands, got ${count}`);
      }
    }
    else if (test.assert === 'hook_exists') {
      if (!pluginModule.hooks?.[test.hook]) {
        throw new Error(`Expected hook "${test.hook}" to exist`);
      }
    }
    else if (test.assert === 'slash_command') {
      const cmd = pluginModule.commands?.[test.command];
      if (!cmd || !cmd.slash) {
        throw new Error(`Expected "${test.command}" to be a slash command`);
      }
    }
    else if (test.assert === 'db_equals') {
      const val = runtime.db.get(test.key);
      if (val !== test.expected) {
        throw new Error(`Expected db "${test.key}" to be ${test.expected}, got ${val}`);
      }
    }
    else if (test.assert === 'no_error') {
      // If we reached here, no error was thrown — pass
    }
    else if (test.assert === 'embed_matches') {
      // Check last reply for embed content
      const cmd = pluginModule.commands?.[test.command];
      if (cmd) {
        const msg = this.createMockMessage(`!${test.command}`);
        await cmd.execute(msg, test.args ? test.args.split(' ') : [], runtime);
        if (test.title && !msg._lastReply?.embeds?.some(e => e.data?.title?.includes(test.title))) {
          throw new Error(`Expected embed title to contain "${test.title}"`);
        }
      }
    }
    else if (test.assert === 'hook_count') {
      const count = Object.keys(pluginModule.hooks || {}).length;
      if (count !== test.expected) {
        throw new Error(`Expected ${test.expected} hooks, got ${count}`);
      }
    }
    else if (test.assert === 'config_valid') {
      if (!pluginModule.init) {
        throw new Error('Plugin has no init function');
      }
    }
    else if (test.assert === 'db_key_exists') {
      const exists = runtime.db.has(test.key);
      if (exists !== (test.expected !== false)) {
        throw new Error(`Expected db key "${test.key}" existence = ${test.expected !== false}, got ${exists}`);
      }
    }
  }

  checkExpect(expect, runtime) {
    if (expect.db_key) {
      const val = runtime.db.get(expect.db_key);
      if (expect.equals !== undefined && val !== expect.equals) {
        return { passed: false, message: `Expected db "${expect.db_key}" = ${expect.equals}, got ${val}` };
      }
      if (expect.not_null && val === null) {
        return { passed: false, message: `Expected db "${expect.db_key}" to be non-null` };
      }
    }
    return { passed: true };
  }

  async autoTest(pluginModule, runtime) {
    if (pluginModule.commands) {
      for (const [name, cmd] of Object.entries(pluginModule.commands)) {
        const testStart = Date.now();
        const result = { name: `auto: ${name}`, status: 'ok', duration: 0, details: '' };
        try {
          if (cmd.slash) {
            const interaction = this.createMockSlashInteraction(name);
            await cmd.execute(interaction, [], runtime);
          } else {
            const msg = this.createMockMessage(`!${name}`);
            await cmd.execute(msg, [], runtime);
          }
          result.details = 'Auto-tested OK';
        } catch (e) {
          result.status = 'error';
          result.details = `Auto-test failed: ${e.message}`;
          this.errors.push(result.details);
        }
        result.duration = Date.now() - testStart;
        this.results.push(result);
      }
    }

    if (pluginModule.hooks) {
      for (const [hookName, handler] of Object.entries(pluginModule.hooks)) {
        const result = { name: `auto: hook ${hookName}`, status: 'ok', duration: 0, details: '' };
        const testStart = Date.now();
        try {
          if (typeof handler === 'function') {
            const payload = { client: this.mockEnv.client, guild: this.mockEnv.guild, user: this.mockEnv.user, message: this.createMockMessage(''), interaction: this.createMockSlashInteraction('test') };
            await handler(payload, runtime);
          }
          result.details = 'Auto-tested hook OK';
        } catch (e) {
          result.status = 'warning';
          result.details = `Hook auto-test issue: ${e.message}`;
          this.warnings.push(result.details);
        }
        result.duration = Date.now() - testStart;
        this.results.push(result);
      }
    }
  }

  buildResult(duration) {
    return {
      plugin: this.pluginName,
      passed: this.results.filter(r => r.status === 'ok').length,
      warnings: this.warnings.length,
      errors: this.errors.length,
      total: this.results.length,
      duration,
      results: this.results,
      details: { warnings: this.warnings, errors: this.errors }
    };
  }
}

module.exports = LiveTestRunner;
