const repl = require('repl');
const { Writable, PassThrough } = require('stream');

const CORE_COMMANDS = new Set(['status', 'plugins', 'install', 'create', 'enable', 'disable', 'remove', 'test', 'info', 'update']);

class SpiralRepl {
  constructor(runtime, logger) {
    this.runtime = runtime;
    this.logger = logger || console;
    this._outputListeners = new Set();
    this.input = new PassThrough();
    this.output = new Writable({
      write: (chunk, _enc, cb) => {
        const text = chunk.toString();
        for (const fn of [...this._outputListeners]) {
          try { fn(text); } catch {}
        }
        cb();
      }
    });

    this.server = repl.start({
      prompt: 'spiral> ',
      input: this.input,
      output: this.output,
      terminal: false,
      useGlobal: false,
      ignoreUndefined: true
    });

    this._spm = (() => {
      try {
        return require('../spm/lib/commands');
      } catch { return null; }
    })();

    this._defineCoreCommands();
    this.updateRuntime(runtime);
  }

  updateRuntime(runtime) {
    this.runtime = runtime;
    const ctx = this.server.context;
    ctx.runtime = runtime;
    ctx.client = runtime.client;
    ctx.db = runtime.db;
    ctx.manager = runtime.pluginManager;
    ctx.config = runtime.config;
    this._definePluginCommands();
  }

  exec(code) {
    this.input.write(String(code) + '\n');
  }

  onOutput(fn) {
    this._outputListeners.add(fn);
    return () => this._outputListeners.delete(fn);
  }

  close() {
    try { this.server.close(); } catch {}
  }

  _defineCoreCommands() {
    const server = this.server;
    const spm = this._spm;

    server.defineCommand('status', {
      help: 'Show uptime, servers, users',
      action: function () {
        this.clearBufferedCommand();
        try {
          const runtime = this.context.runtime;
          const uptime = process.uptime();
          const h = Math.floor(uptime / 3600);
          const m = Math.floor((uptime % 3600) / 60);
          const s = Math.floor(uptime % 60);
          const servers = runtime.client?.guilds?.cache?.size || 0;
          const guilds = Array.from(runtime.client?.guilds?.cache?.values?.() || []);
          const users = guilds.reduce((acc, g) => acc + (g.memberCount || 0), 0);
          this.output.write(`Uptime: ${h}h ${m}m ${s}s | Servers: ${servers} | Users: ${users}\n`);
        } catch (err) {
          this.output.write(`Error: ${err.message}\n`);
        }
      }
    });

    server.defineCommand('commands', {
      help: 'List all registered commands',
      action: function () {
        this.clearBufferedCommand();
        try {
          const runtime = this.context.runtime;
          const cmds = runtime.pluginManager.getAllCommands();
          if (cmds.size === 0) {
            this.output.write('No commands registered.\n');
          } else {
            for (const [name, cmd] of cmds) {
              this.output.write(`  ${cmd.slash ? '/' : '.'}${name} — ${cmd.description || ''}\n`);
            }
          }
        } catch (err) {
          this.output.write(`Error: ${err.message}\n`);
        }
      }
    });

    const spmOut = (write, text) => {
      if (!text) return;
      if (Buffer.isBuffer(text)) text = text.toString();
      write(String(text).replace(/\x1b\[[0-9;]*m/g, ''));
    };

    server.defineCommand('plugins', {
      help: 'List installed plugins',
      action: async function () {
        this.clearBufferedCommand();
                if (!spm) { this.output.write('spm not available\n'); return; }
        const result = await spm.listPlugins();
        spmOut(this.output.write.bind(this.output), result.message);
      }
    });

    server.defineCommand('install', {
      help: 'Install a plugin from GitHub: .install <user/repo>',
      action: async function (source) {
        this.clearBufferedCommand();
                if (!spm) { this.output.write('spm not available\n'); return; }
        if (!source || !source.trim()) {
          this.output.write('Usage: .install <user/repo>\n');
          return;
        }
        const result = await spm.installPlugin(source.trim());
        spmOut(this.output.write.bind(this.output), result.message);
      }
    });

    server.defineCommand('create', {
      help: 'Create a new plugin: .create <name> [js|dsl|voice|ai]',
      action: async function (input) {
        this.clearBufferedCommand();
                if (!spm) { this.output.write('spm not available\n'); return; }
        const parts = (input || '').trim().split(/\s+/);
        const name = parts[0];
        const template = parts[1] || 'js';
        if (!name) {
          this.output.write('Usage: .create <name> [js|dsl|voice|ai]\n');
          return;
        }
        const result = await spm.createPlugin(name, template);
        spmOut(this.output.write.bind(this.output), result.message);
      }
    });

    server.defineCommand('enable', {
      help: 'Enable a plugin: .enable <name>',
      action: async function (name) {
        this.clearBufferedCommand();
                if (!spm) { this.output.write('spm not available\n'); return; }
        if (!name || !name.trim()) { this.output.write('Usage: .enable <name>\n'); return; }
        const result = await spm.enablePlugin(name.trim());
        spmOut(this.output.write.bind(this.output), result.message);
      }
    });

    server.defineCommand('disable', {
      help: 'Disable a plugin: .disable <name>',
      action: async function (name) {
        this.clearBufferedCommand();
                if (!spm) { this.output.write('spm not available\n'); return; }
        if (!name || !name.trim()) { this.output.write('Usage: .disable <name>\n'); return; }
        const result = await spm.disablePlugin(name.trim());
        spmOut(this.output.write.bind(this.output), result.message);
      }
    });

    server.defineCommand('remove', {
      help: 'Remove a plugin: .remove <name>',
      action: async function (name) {
        this.clearBufferedCommand();
                if (!spm) { this.output.write('spm not available\n'); return; }
        if (!name || !name.trim()) { this.output.write('Usage: .remove <name>\n'); return; }
        const result = await spm.removePlugin(name.trim());
        spmOut(this.output.write.bind(this.output), result.message);
      }
    });

    server.defineCommand('test', {
      help: 'Test a plugin: .test <name>',
      action: async function (name) {
        this.clearBufferedCommand();
                if (!spm) { this.output.write('spm not available\n'); return; }
        if (!name || !name.trim()) { this.output.write('Usage: .test <name>\n'); return; }
        const result = await spm.testPlugin(name.trim());
        spmOut(this.output.write.bind(this.output), result.message);
      }
    });

    server.defineCommand('info', {
      help: 'Show plugin info: .info <name>',
      action: async function (name) {
        this.clearBufferedCommand();
                if (!spm) { this.output.write('spm not available\n'); return; }
        if (!name || !name.trim()) { this.output.write('Usage: .info <name>\n'); return; }
        const result = await spm.infoPlugin(name.trim());
        spmOut(this.output.write.bind(this.output), result.message);
      }
    });

    server.defineCommand('update', {
      help: 'Update all plugins',
      action: async function () {
        this.clearBufferedCommand();
                if (!spm) { this.output.write('spm not available\n'); return; }
        const result = await spm.updatePlugins();
        spmOut(this.output.write.bind(this.output), result.message);
      }
    });

    server.on('exit', () => {});
  }

  _definePluginCommands() {
    const server = this.server;

    for (const name of Object.keys(server.commands)) {
      if (!CORE_COMMANDS.has(name) && !name.startsWith('_')) {
        delete server.commands[name];
      }
    }

    const pluginCmds = this.runtime.pluginManager.getReplCommands();
    for (const [cmdName, cmd] of Object.entries(pluginCmds)) {
      server.defineCommand(cmdName, {
        help: cmd.description || `Plugin command (${cmd.plugin})`,
        action: async function (args) {
          this.clearBufferedCommand();
          try {
            const runtime = this.context.runtime;
            const ctx = {
              runtime,
              client: runtime.client,
              db: runtime.db,
              manager: runtime.pluginManager,
              config: runtime.config,
              user: runtime.client.user
            };
            const result = await cmd.execute((args || '').split(/\s+/), ctx);
            if (result !== undefined) this.output.write(String(result) + '\n');
          } catch (err) {
            this.output.write(`[${cmdName}] Error: ${err.message}\n`);
          }
        }
      });
    }
  }
}

module.exports = { SpiralRepl };
