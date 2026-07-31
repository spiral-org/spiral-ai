#!/usr/bin/env node

const { Command } = require('commander');
const path = require('path');
const fs = require('fs');
const { execSync, execFileSync } = require('child_process');

const program = new Command();
const SPIRAL_ROOT = path.resolve(__dirname, '..');

function getPnpmBin() {
  const localBin = path.join(SPIRAL_ROOT, 'node_modules', 'pnpm', 'bin', 'pnpm.cjs');
  if (fs.existsSync(localBin)) return localBin;
  const pnpmDir = path.join(SPIRAL_ROOT, 'node_modules', '.pnpm');
  if (fs.existsSync(pnpmDir)) {
    for (const entry of fs.readdirSync(pnpmDir)) {
      if (entry.startsWith('pnpm@')) {
        const bin = path.join(pnpmDir, entry, 'node_modules', 'pnpm', 'bin', 'pnpm.cjs');
        if (fs.existsSync(bin)) return bin;
      }
    }
  }
  return 'pnpm';
}

function pnpmSync(args, opts) {
  const bin = getPnpmBin();
  if (bin === 'pnpm') {
    return execSync(`pnpm ${args.join(' ')}`, opts);
  }
  return execFileSync(bin, args, opts);
}

program
  .name('spiral')
  .description('Spiralcord - Discord Bot Runtime & Maker')
  .version(require('../package.json').version);

program
  .command('install <repo>')
  .description('Clone a Spiralcord bot to current directory')
  .option('--no-install', 'Skip pnpm install')
  .action(async (repo, options) => {
    const cwd = process.cwd();

    if (fs.existsSync(path.join(cwd, 'spiral.json'))) {
      console.error('Error: spiral.json already exists here. Use "spiral update" to update.');
      return;
    }

    if (fs.existsSync(path.join(cwd, '.git'))) {
      console.error('Error: Already a git repo. Use "spiral update" to update.');
      return;
    }

    let repoUrl = repo;
    if (!repo.includes('github.com') && !repo.startsWith('http') && !repo.startsWith('git@')) {
      repoUrl = `https://github.com/${repo}`;
    }
    if (!repoUrl.endsWith('.git')) repoUrl += '.git';

    console.log(`Installing from ${repoUrl}...`);

    try {
      execFileSync('git', ['init'], { cwd, stdio: 'inherit' });
      execFileSync('git', ['remote', 'add', 'origin', repoUrl], { cwd, stdio: 'inherit' });

      let fetched = false;
      for (const branch of ['main', 'master']) {
        try {
          execFileSync('git', ['fetch', 'origin', branch, '--depth', '1'], { cwd, stdio: 'inherit' });
          execFileSync('git', ['checkout', '-b', branch, 'FETCH_HEAD'], { cwd, stdio: 'inherit' });
          fetched = true;
          break;
        } catch {}
      }

      if (!fetched) {
        throw new Error('Could not fetch main or master branch');
      }
    } catch (error) {
      console.error('Failed to clone repository:', error.message);
      try { execFileSync('git', ['clean', '-fd'], { cwd, stdio: 'inherit' }); } catch {}
      try { fs.rmSync(path.join(cwd, '.git'), { recursive: true }); } catch {}
      return;
    }

    if (options.install !== false) {
      console.log('\nInstalling dependencies...');
      try {
        pnpmSync(['install'], { cwd, stdio: 'inherit' });
      } catch (error) {
        console.error('Failed to install dependencies. Run "pnpm install" manually.');
      }
    }

    console.log('\nBot installed!');
    console.log('\nNext steps:');
    console.log('  Edit spiral.json to add your bot token');
    console.log('  Run: spiral run');
  });

program
  .command('update')
  .description('Update spiralcord to latest version')
  .action(async () => {
    const pkgPath = path.join(SPIRAL_ROOT, 'package.json');
    let currentVer = 'unknown';
    try {
      currentVer = require(pkgPath).version;
    } catch {}
    console.log(`Current version: v${currentVer}`);
    console.log('Updating spiralcord...');

    try {
      pnpmSync(['install', '-g', 'spiralcord@latest'], { stdio: 'inherit' });
      try {
        const resolved = require.resolve(pkgPath);
        delete require.cache[resolved];
      } catch {}
      let newVer = 'unknown';
      try {
        newVer = require(pkgPath).version;
      } catch {}
      if (newVer !== currentVer && currentVer !== 'unknown') {
        console.log(`\nUpdated: v${currentVer} → v${newVer}`);
      } else if (newVer === currentVer) {
        console.log('\nAlready up to date!');
      } else {
        console.log('\nUpdate complete!');
      }
    } catch (error) {
      console.error('Failed to update:', error.message);
    }
  });

async function loadConfig() {
  const configPath = path.join(process.cwd(), 'spiral.json');

  if (!fs.existsSync(configPath)) {
    console.log('spiral.json not found. Creating default config...');
    const defaultConfig = {
      name: 'My Spiral Bot',
      token: '',
      prefix: '!',
      intents: ['Guilds', 'GuildMessages', 'MessageContent'],
      clientId: '',
      ownerId: '',
      disabledCommands: [],
      logging: {
        level: 'info',
        file: 'logs/spiral.log'
      },
      web: {
        enabled: true,
        port: 3000,
        clientSecret: '',
        sessionSecret: 'change-me-in-production'
      }
    };
    fs.writeFileSync(configPath, JSON.stringify(defaultConfig, null, 2));
    console.log('Created spiral.json — edit it with your bot token, then run "spiral run".');
    return null;
  }

  let config;
  try {
    config = JSON.parse(fs.readFileSync(configPath, 'utf-8'));
  } catch (e) {
    console.error(`Error: spiral.json is invalid JSON: ${e.message}`);
    return null;
  }

  if (!config || typeof config !== 'object') {
    console.error('Error: spiral.json must be a JSON object');
    return null;
  }

  if (!config.token || config.token === '' || config.token === 'YOUR_DISCORD_TOKEN_HERE' || (typeof config.token === 'string' && config.token.length < 50)) {
    console.error('[runtime] Bot token is missing or invalid.');

    const { password, isCancel, intro, outro, log } = require('@clack/prompts');
    const { saveSpiralConfig } = require('../src/onboard/config-scanner');

    intro('Token Setup');

    const token = await password({
      message: 'Enter your bot token:',
      mask: '▪',
      validate(value) {
        if (!value || value.length < 50) return 'Token seems too short. Discord tokens are 70+ characters.';
      }
    });

    if (isCancel(token)) {
      console.error('Operation cancelled.');
      return null;
    }

    config.token = token;
    await saveSpiralConfig(configPath, config);
    log.success('Token saved to spiral.json');

    outro('Token configured. Restarting...');
    return config;
  }

  if (!Array.isArray(config.intents)) {
    console.warn('Warning: Missing intents in spiral.json, using defaults');
    config.intents = ['Guilds', 'GuildMessages', 'MessageContent'];
  }

  return config;
}

function loadConfigRaw() {
  const configPath = path.join(process.cwd(), 'spiral.json');
  if (!fs.existsSync(configPath)) return null;
  try {
    const config = JSON.parse(fs.readFileSync(configPath, 'utf-8'));
    if (config && typeof config === 'object') return config;
  } catch {}
  return null;
}

async function startBot(config) {
  const SpiralRuntime = require('../src/runtime');
  const runtime = new SpiralRuntime(config);
  await runtime.start();
  return runtime;
}

function startWebServer(runtime, config) {
  if (config.web && config.web.enabled === false) return null;
  const SpiralWeb = require('../src/web/server');
  const webConfig = config.web || {};
  const port = parseInt(webConfig.port, 10) || 3000;
  const web = new SpiralWeb(runtime, {
    ...config,
    web: {
      ...webConfig,
      port,
      callbackUrl: webConfig.callbackUrl || `http://localhost:${port}/auth/callback`
    }
  });
  web.start();
  return web;
}

function stopWebServer(web) {
  if (web) {
    try { web.stop(() => {}); } catch {}
  }
}

program
  .command('run')
  .description('Start the bot runtime (with REPL console by default)')
  .option('-N, --normal', 'Start without auto-reload or REPL console')
  .action(async (options) => {
    try {
      const config = await loadConfig();
      if (!config) return;

      if (options.normal) {
        const runtime = await startBot(config);
        const web = startWebServer(runtime, config);
        console.log('Bot is running! Press Ctrl+C to stop.');

        process.on('SIGINT', async () => {
          console.log('\nShutting down...');
          stopWebServer(web);
          await runtime.stop();
          process.exit(0);
        });
      } else {
        const chokidar = (() => {
          try {
            const resolved = require.resolve('chokidar', { paths: [process.cwd()] });
            return require(resolved);
          } catch { return null; }
        })();
        if (!chokidar) {
          console.error('Error: "spiral run" requires chokidar. Run: pnpm install chokidar');
          process.exit(1);
        }

        let runtime = null;
        let web = null;
        let restarting = false;
        let pendingRestart = false;
        let r = null;
        let replId = 0;

        async function start() {
          const cfg = await loadConfig();
          if (!cfg) return;
          try {
            stopWebServer(web);
            runtime = await startBot(cfg);
            web = startWebServer(runtime, cfg);
            if (web && web.onReload) {
              web.onReload((newRuntime) => {
                runtime = newRuntime;
                if (r) { try { r.close(); } catch {} }
                startRepl();
              });
            }
          } catch (err) {
            console.error('Failed to start bot:', err.message);
            return;
          }
          console.log('[runtime] Ready. Press Ctrl+C to stop.');
          startRepl();
        }

        function startRepl() {
          const oldR = r;
          const myReplId = ++replId;

          const repl = require('repl');
          r = repl.start({
            prompt: 'spiral> ',
            useGlobal: false,
            terminal: true
          });

          r.context.runtime = runtime;
          r.context.client = runtime.client;
          r.context.db = runtime.db;
          r.context.manager = runtime.pluginManager;
          r.context.config = runtime.config;

          r.on('exit', () => {
            if (myReplId === replId) {
              console.log('Bot continues running. Press Ctrl+C to stop.');
            }
          });

          const spmCmds = (() => {
            try {
              return require('../spm/lib/commands');
            } catch { return null; }
          })();

          const pluginCmds = runtime.pluginManager.getReplCommands();
          const cmdCount = Object.keys(pluginCmds).length;
          if (cmdCount > 0) {
            console.log(`[repl] ${cmdCount} plugin command(s) registered: ${Object.keys(pluginCmds).map(c => `.${c}`).join(', ')}`);
          }

          r.defineCommand('status', {
            help: 'Show uptime, servers, users',
            action: function () {
              this.clearBufferedCommand();
              const uptime = process.uptime();
              const h = Math.floor(uptime / 3600);
              const m = Math.floor((uptime % 3600) / 60);
              const s = Math.floor(uptime % 60);
              const servers = runtime.client.guilds.cache.size;
              const users = runtime.client.guilds.cache.reduce((acc, g) => acc + g.memberCount, 0);
              console.log(`Uptime: ${h}h ${m}m ${s}s | Servers: ${servers} | Users: ${users}`);
              this.displayPrompt();
            }
          });

          r.defineCommand('reload', {
            help: 'Hot-reload all plugins',
            action: function () {
              this.clearBufferedCommand();
              const oldR = r;
              (async () => {
                try {
                  await runtime.stop();
                  clearSpiralCache();
                  await start();
                  console.log('Plugins reloaded.');
                } catch (err) {
                  console.error('Reload failed:', err.message);
                }
                r.displayPrompt();
                if (oldR && oldR !== r) {
                  try { oldR.close(); } catch {}
                }
              })();
            }
          });

          r.defineCommand('stop', {
            help: 'Stop the bot',
            action: function () {
              this.clearBufferedCommand();
              const toClose = r;
              (async () => {
                console.log('Shutting down...');
                stopWebServer(web);
                if (runtime) await runtime.stop();
                if (toClose) try { toClose.close(); } catch {}
                process.exit(0);
              })();
            }
          });

          r.defineCommand('commands', {
            help: 'List all registered commands',
            action: function () {
              this.clearBufferedCommand();
              const cmds = runtime.pluginManager.getAllCommands();
              if (cmds.size === 0) {
                console.log('No commands registered.');
              } else {
                for (const [name, cmd] of cmds) {
                  console.log(`  ${cmd.slash ? '/' : '.'}${name} — ${cmd.description || ''}`);
                }
              }
              r.displayPrompt();
            }
          });

          r.defineCommand('plugins', {
            help: 'List installed plugins',
            action: function () {
              this.clearBufferedCommand();
              (async () => {
                if (!spmCmds) { console.log('spm not available'); r.displayPrompt(); return; }
                const result = await spmCmds.listPlugins();
                if (result.message) process.stdout.write(result.message);
                r.displayPrompt();
              })();
            }
          });

          r.defineCommand('install', {
            help: 'Install a plugin from GitHub: spm.install <user/repo>',
            action: function (source) {
              this.clearBufferedCommand();
              (async () => {
                if (!spmCmds) { console.log('spm not available'); r.displayPrompt(); return; }
                if (!source.trim()) {
                  console.log('Usage: spm.install <user/repo>');
                } else {
                  const result = await spmCmds.installPlugin(source.trim());
                  if (result.message) process.stdout.write(result.message);
                }
                r.displayPrompt();
              })();
            }
          });

          r.defineCommand('create', {
            help: 'Create a new plugin: spm.create <name> [js|dsl|voice|ai]',
            action: function (input) {
              this.clearBufferedCommand();
              (async () => {
                if (!spmCmds) { console.log('spm not available'); r.displayPrompt(); return; }
                const parts = input.trim().split(/\s+/);
                const name = parts[0];
                const template = parts[1] || 'js';
                if (!name) {
                  console.log('Usage: spm.create <name> [js|dsl|voice|ai]');
                } else {
                  const result = await spmCmds.createPlugin(name, template);
                  if (result.message) process.stdout.write(result.message);
                }
                r.displayPrompt();
              })();
            }
          });

          r.defineCommand('enable', {
            help: 'Enable a plugin: spm.enable <name>',
            action: function (name) {
              this.clearBufferedCommand();
              (async () => {
                if (!spmCmds) { console.log('spm not available'); r.displayPrompt(); return; }
                if (!name.trim()) {
                  console.log('Usage: spm.enable <name>');
                } else {
                  const result = await spmCmds.enablePlugin(name.trim());
                  if (result.message) process.stdout.write(result.message);
                }
                r.displayPrompt();
              })();
            }
          });

          r.defineCommand('disable', {
            help: 'Disable a plugin: spm.disable <name>',
            action: function (name) {
              this.clearBufferedCommand();
              (async () => {
                if (!spmCmds) { console.log('spm not available'); r.displayPrompt(); return; }
                if (!name.trim()) {
                  console.log('Usage: spm.disable <name>');
                } else {
                  const result = await spmCmds.disablePlugin(name.trim());
                  if (result.message) process.stdout.write(result.message);
                }
                r.displayPrompt();
              })();
            }
          });

          r.defineCommand('remove', {
            help: 'Remove a plugin: spm.remove <name>',
            action: function (name) {
              this.clearBufferedCommand();
              (async () => {
                if (!spmCmds) { console.log('spm not available'); r.displayPrompt(); return; }
                if (!name.trim()) {
                  console.log('Usage: spm.remove <name>');
                } else {
                  const result = await spmCmds.removePlugin(name.trim());
                  if (result.message) process.stdout.write(result.message);
                }
                r.displayPrompt();
              })();
            }
          });

          r.defineCommand('test', {
            help: 'Test a plugin: spm.test <name>',
            action: function (name) {
              this.clearBufferedCommand();
              (async () => {
                if (!spmCmds) { console.log('spm not available'); r.displayPrompt(); return; }
                if (!name.trim()) {
                  console.log('Usage: spm.test <name>');
                } else {
                  const result = await spmCmds.testPlugin(name.trim());
                  if (result.message) process.stdout.write(result.message);
                }
                r.displayPrompt();
              })();
            }
          });

          r.defineCommand('info', {
            help: 'Show plugin info: spm.info <name>',
            action: function (name) {
              this.clearBufferedCommand();
              (async () => {
                if (!spmCmds) { console.log('spm not available'); r.displayPrompt(); return; }
                if (!name.trim()) {
                  console.log('Usage: spm.info <name>');
                } else {
                  const result = await spmCmds.infoPlugin(name.trim());
                  if (result.message) process.stdout.write(result.message);
                }
                r.displayPrompt();
              })();
            }
          });

          r.defineCommand('update', {
            help: 'Update all plugins',
            action: function () {
              this.clearBufferedCommand();
              (async () => {
                if (!spmCmds) { console.log('spm not available'); r.displayPrompt(); return; }
                const result = await spmCmds.updatePlugins();
                if (result.message) process.stdout.write(result.message);
                r.displayPrompt();
              })();
            }
          });

          for (const [cmdName, cmd] of Object.entries(pluginCmds)) {
            r.defineCommand(cmdName, {
              help: cmd.description || `Plugin command (${cmd.plugin})`,
              action: function (args) {
                this.clearBufferedCommand();
                (async () => {
                  try {
                    const ctx = {
                      runtime,
                      client: runtime.client,
                      db: runtime.db,
                      manager: runtime.pluginManager,
                      config: runtime.config,
                      user: runtime.client.user
                    };
                    const result = await cmd.execute(args.split(/\s+/), ctx);
                    if (result) console.log(result);
                  } catch (err) {
                    console.error(`[${cmdName}] Error:`, err.message);
                  }
                  r.displayPrompt();
                })();
              }
            });
          }
        }

        function clearSpiralCache() {
          const spiralRoot = path.resolve(__dirname, '..');
          Object.keys(require.cache).forEach(key => {
            if (key.startsWith(spiralRoot + path.sep) && !key.includes('node_modules')) {
              delete require.cache[key];
            }
          });
        }

        async function restart() {
          if (restarting) {
            pendingRestart = true;
            return;
          }
          restarting = true;
          console.log('\n[dev] File changed, restarting...');
          try {
            if (runtime) await runtime.stop();
          } catch {}
          clearSpiralCache();
          try {
            await start();
          } catch (error) {
            console.error('[dev] Restart failed:', error.message);
          }
          restarting = false;
          if (pendingRestart) {
            pendingRestart = false;
            restart();
          }
        }

        const watchDirs = [
          path.join(process.cwd(), 'plugins'),
          path.join(process.cwd(), 'src')
        ].filter(d => fs.existsSync(d));

        const watcher = chokidar.watch(watchDirs, {
          ignored: /node_modules|\.git|data\.json|spiral\.json/,
          persistent: true,
          ignoreInitial: true,
          awaitWriteFinish: { stabilityThreshold: 500, pollInterval: 100 }
        });

        watcher.on('change', (filePath) => {
          if (filePath.endsWith('.js') || filePath.endsWith('.dsl') || filePath.endsWith('.json') || filePath.endsWith('.spi')) {
            console.log(`[dev] Changed: ${path.relative(process.cwd(), filePath)}`);
            restart().catch(() => {});
          }
        });

        await start();

        process.on('SIGINT', async () => {
          console.log('\nShutting down...');
          watcher.close();
          stopWebServer(web);
          if (runtime) await runtime.stop();
          process.exit(0);
        });
      }
    } catch (error) {
      console.error('Failed to start bot:', error.message);
      process.exit(1);
    }
  });

program
  .command('dev')
  .description('Start bot with auto-reload on file changes')
  .action(async () => {
    const chokidar = (() => {
      try {
        const resolved = require.resolve('chokidar', { paths: [process.cwd()] });
        return require(resolved);
      } catch { return null; }
    })();
    if (!chokidar) {
      console.error('Error: "spiral dev" requires chokidar. Run: pnpm install chokidar');
      process.exit(1);
    }

    let runtime = null;
    let web = null;
    let restarting = false;
    let pendingRestart = false;

    async function start() {
      const config = await loadConfig();
      if (!config) return;
      stopWebServer(web);
      runtime = await startBot(config);
      web = startWebServer(runtime, config);
      if (web && web.onReload) {
        web.onReload((newRuntime) => {
          runtime = newRuntime;
        });
      }
      console.log('Dev mode active — watching for changes. Press Ctrl+C to stop.');
    }

    async function restart() {
      if (restarting) {
        pendingRestart = true;
        return;
      }
      restarting = true;
      console.log('\n[dev] File changed, restarting...');
      try {
        if (runtime) await runtime.stop();
      } catch {}
      const spiralRoot = path.resolve(__dirname, '..');
      Object.keys(require.cache).forEach(key => {
        if (key.startsWith(spiralRoot + path.sep) && !key.includes('node_modules')) {
          delete require.cache[key];
        }
      });
      try {
        await start();
      } catch (error) {
        console.error('[dev] Restart failed:', error.message);
      }
      restarting = false;
      if (pendingRestart) {
        pendingRestart = false;
        restart();
      }
    }

    const watchDirs = [
      path.join(process.cwd(), 'plugins'),
      path.join(process.cwd(), 'src')
    ].filter(d => fs.existsSync(d));

    const watcher = chokidar.watch(watchDirs, {
      ignored: /node_modules|\.git|data\.json|spiral\.json/,
      persistent: true,
      ignoreInitial: true,
      awaitWriteFinish: { stabilityThreshold: 500, pollInterval: 100 }
    });

    watcher.on('change', (filePath) => {
      if (filePath.endsWith('.js') || filePath.endsWith('.dsl') || filePath.endsWith('.json') || filePath.endsWith('.spi')) {
        console.log(`[dev] Changed: ${path.relative(process.cwd(), filePath)}`);
        restart().catch(() => {});
      }
    });

    try {
      await start();
    } catch (error) {
      console.error('Failed to start bot:', error.message);
      process.exit(1);
    }

    process.on('SIGINT', async () => {
      console.log('\nShutting down...');
      watcher.close();
      stopWebServer(web);
      if (runtime) await runtime.stop();
      process.exit(0);
    });
  });

program
  .command('web')
  .description('Start the web dashboard')
  .option('-p, --port <port>', 'Port number')
  .action(async (options) => {
    const config = loadConfigRaw();
    if (!config) {
      console.error('No spiral.json found. Run "spiral init" first.');
      return;
    }

    const webConfig = config.web || {};
    const port = parseInt(options.port || webConfig.port || '3000', 10);
    if (isNaN(port) || port < 1 || port > 65535) {
      console.error('Error: Invalid port number');
      return;
    }

    try {
      const web = startWebServer(null, {
        ...config,
        web: { ...(config.web || {}), port }
      });
      console.log(`\nSpiral Dashboard started!`);
      console.log(`Open http://localhost:${port} in your browser`);
      console.log(`Press Ctrl+C to stop`);
    } catch (error) {
      console.error('Failed to start dashboard:', error.message);
    }
  });

program
  .command('test')
  .description('Test all plugins for errors and conflicts')
  .option('-l, --live', 'Run live tests with mock environment')
  .option('-p, --plugin <name>', 'Test a specific plugin')
  .action(async (options) => {
    const pluginsDir = path.join(process.cwd(), 'plugins');

    if (!fs.existsSync(pluginsDir)) {
      console.error('Error: No plugins directory found. Run "spiral install" first.');
      process.exit(1);
    }

    try {
      if (options.live) {
        const LiveTestRunner = require('../src/test/live');
        const pluginName = options.plugin;

        if (pluginName) {
          const pluginPath = path.join(pluginsDir, pluginName);
          if (!fs.existsSync(pluginPath)) {
            console.error(`Plugin "${pluginName}" not found`);
            process.exit(1);
          }
          console.log(`Running live tests for ${pluginName}...\n`);
          const runner = new LiveTestRunner(pluginPath);
          const result = await runner.runAllTests();
          printLiveResult(result);
        } else {
          const dirs = fs.readdirSync(pluginsDir).filter(d => {
            const p = path.join(pluginsDir, d);
            return fs.statSync(p).isDirectory();
          });
          let allPassed = true;
          for (const dir of dirs) {
            console.log(`\n${'─'.repeat(40)}`);
            console.log(`\x1b[1mTesting: ${dir}\x1b[0m\n`);
            const runner = new LiveTestRunner(path.join(pluginsDir, dir));
            const result = await runner.runAllTests();
            printLiveResult(result);
            if (result.errors > 0) allPassed = false;
          }
          console.log('\n' + '─'.repeat(40));
          if (allPassed) {
            console.log('\x1b[32mAll live tests passed!\x1b[0m');
          } else {
            console.log('\x1b[31mSome live tests failed.\x1b[0m');
            process.exit(1);
          }
        }
      } else {
        const pluginName = options.plugin;
        if (pluginName) {
          const pluginPath = path.join(pluginsDir, pluginName);
          if (!fs.existsSync(pluginPath)) {
            console.error(`Plugin "${pluginName}" not found`);
            process.exit(1);
          }
          console.log(`Testing ${pluginName}...\n`);
          const SpiralTester = require('../src/test');
          const tester = new SpiralTester(pluginsDir);
          const result = await tester.testPlugin(pluginName, pluginPath);
          printTestResult(result);
        } else {
          console.log('Testing plugins...\n');
          const SpiralTester = require('../src/test');
          const tester = new SpiralTester(pluginsDir);
          const result = await tester.test();
          for (const r of result.results) {
            printTestResult(r);
          }
          console.log('\n' + '─'.repeat(40));
          if (result.errors > 0) {
            console.log(`\x1b[31mResults: ${result.passed} passed, ${result.warnings} warnings, ${result.errors} errors\x1b[0m`);
            console.log('\x1b[31mFix errors before running the bot.\x1b[0m');
            process.exit(1);
          } else {
            console.log(`\x1b[32mResults: ${result.passed} passed, ${result.warnings} warnings, ${result.errors} errors\x1b[0m`);
            console.log('\x1b[32mAll tests passed! Run "spiral run" to start.\x1b[0m');
          }
        }
      }
    } catch (error) {
      console.error('Test failed:', error.message);
      process.exit(1);
    }
  });

function printTestResult(r) {
  const icon = r.status === 'ok' ? '\x1b[32m✓\x1b[0m' :
               r.status === 'warning' ? '\x1b[33m⚠\x1b[0m' :
               '\x1b[31m✗\x1b[0m';
  const extra = r.commands > 0 ? ` (${r.commands} commands)` : '';
  console.log(`${icon} ${r.name}${extra}`);
  for (const issue of r.issues) {
    console.log(`  → ${issue}`);
  }
}

function printLiveResult(result) {
  const icon = result.errors === 0 ? '\x1b[32m✓\x1b[0m' : '\x1b[31m✗\x1b[0m';
  console.log(`${icon} ${result.plugin}: ${result.passed} passed, ${result.warnings} warnings, ${result.errors} errors (${result.duration}ms)`);
  for (const r of result.results) {
    const statusIcon = r.status === 'ok' ? '  \x1b[32m✓\x1b[0m' :
                       r.status === 'warning' ? '  \x1b[33m⚠\x1b[0m' :
                       '  \x1b[31m✗\x1b[0m';
    console.log(`${statusIcon} ${r.name} (${r.duration}ms)`);
    if (r.details) console.log(`    ${r.details}`);
  }
  for (const err of result.details.errors) {
    console.log(`  \x1b[31m✗ ${err}\x1b[0m`);
  }
}

program
  .command('market [action] [args...]')
  .description('Plugin marketplace')
  .action(async (action, args) => {
    const market = require('../src/market/cli');
    try {
      let output = '';
      switch (action) {
        case 'browse':
          output = await market.marketBrowse(args[0]);
          break;
        case 'search':
          output = await market.marketSearch(args.join(' '));
          break;
        case 'install':
          output = await market.marketInstall(args[0]);
          break;
        case 'info':
          output = await market.marketInfo(args[0]);
          break;
        case 'remove':
          output = await market.marketRemove(args[0]);
          break;
        case 'trending':
          output = await market.marketTrending();
          break;
        case 'new':
          output = await market.marketRecent();
          break;
        case 'categories':
          output = await market.marketCategories();
          break;
        case 'stats':
          output = await market.marketStats();
          break;
        case 'mine':
          output = await market.marketMine();
          break;
        case 'refresh':
          output = await market.marketRefresh();
          break;
        case 'author':
          output = await market.marketAuthor(args[0]);
          break;
        case 'rate':
          output = await market.marketRate(args[0], args[1]);
          break;
        case 'update':
          output = await market.marketUpdate(args[0]);
          break;
        case 'compat':
          output = await market.marketCompat(args[0]);
          break;
        case 'submit':
          output = await market.marketSubmit();
          break;
        default:
          output = await market.marketHome();
      }
      console.log(output);
    } catch (error) {
      console.error('Market error:', error.message);
      process.exit(1);
    }
  });

program
  .command('plugin')
  .description('Manage plugins (delegates to spm)')
  .argument('[args...]', 'spm arguments')
  .action((args) => {
    const spmPath = path.join(__dirname, '..', 'spm', 'bin', 'spm.js');
    try {
      execFileSync('node', [spmPath, ...args], { stdio: 'inherit' });
    } catch (error) {
      if (error.status !== 0) {
        console.error('spm exited with error');
      }
    }
  });

program
  .command('generate <description...>')
  .description('Generate a plugin from a description')
  .option('-t, --type <type>', 'Plugin type: js or spi', 'js')
  .option('-n, --name <name>', 'Plugin name')
  .option('-o, --output <dir>', 'Output directory')
  .option('-d, --dry-run', 'Show generated files without writing')
  .action(async (descParts, options) => {
    const description = descParts.join(' ');
    if (!description) {
      console.error('Error: Please provide a description');
      process.exit(1);
    }

    try {
      const generator = require('../src/generate');
      const result = generator.generatePlugin({
        description,
        type: options.type,
        name: options.name,
        output: options.output
      });

      if (options.dryRun) {
        console.log(generator.dryRun(result));
      } else {
        const dir = generator.writePlugin(result);
        console.log('\n\x1b[32m✓ Plugin generated!\x1b[0m');
        console.log('  Name: ' + result.pluginName);
        console.log('  Category: ' + result.category);
        console.log('  Directory: ' + dir);
        console.log('\n  Next steps:');
        console.log('    1. Edit the generated files as needed');
        console.log('    2. Run "spiral test" to validate');
        console.log('    3. Run "spiral run" to start the bot\n');
      }
    } catch (error) {
      console.error('Generation failed:', error.message);
      process.exit(1);
    }
  });

program
  .command('graph')
  .description('Show plugin dependency graph')
  .option('-f, --format <format>', 'Output format: terminal, json, dot', 'terminal')
  .option('-p, --plugin <name>', 'Show only this plugin')
  .option('--web', 'Open web visualization')
  .action(async (options) => {
    const pluginsDir = path.join(process.cwd(), 'plugins');

    if (!fs.existsSync(pluginsDir)) {
      console.error('Error: No plugins directory found.');
      process.exit(1);
    }

    try {
      const graphMod = require('../src/graph');
      const output = graphMod.graph(pluginsDir, {
        format: options.format,
        plugin: options.plugin
      });
      console.log(output);
    } catch (error) {
      console.error('Graph error:', error.message);
      process.exit(1);
    }
  });

program
  .command('doctor')
  .description('Check bot health and configuration')
  .action(async () => {
    console.log('Spiralcord Doctor\n');
    let issues = 0;

    const nodeMajor = parseInt(process.versions.node.split('.')[0], 10);
    if (nodeMajor >= 18) {
      console.log(`\x1b[32m✓\x1b[0m Node.js ${process.version}`);
    } else {
      console.log(`\x1b[31m✗\x1b[0m Node.js ${process.version} (need >=18)`);
      issues++;
    }

    try {
      const pnpmVer = execSync('pnpm --version', { encoding: 'utf-8' }).trim();
      console.log(`\x1b[32m✓\x1b[0m pnpm ${pnpmVer}`);
    } catch {
      console.log(`\x1b[33m⚠\x1b[0m pnpm not found`);
    }

    const configPath = path.join(process.cwd(), 'spiral.json');
    if (fs.existsSync(configPath)) {
      console.log(`\x1b[32m✓\x1b[0m spiral.json found`);
      try {
        const config = JSON.parse(fs.readFileSync(configPath, 'utf-8'));
        if (config.token && config.token !== '' && config.token !== 'YOUR_DISCORD_TOKEN_HERE') {
          console.log(`\x1b[32m✓\x1b[0m Bot token configured`);
        } else {
          console.log(`\x1b[31m✗\x1b[0m Bot token not set`);
          issues++;
        }
        if (config.intents && config.intents.length > 0) {
          console.log(`\x1b[32m✓\x1b[0m Intents: ${config.intents.join(', ')}`);
        } else {
          console.log(`\x1b[33m⚠\x1b[0m No intents configured`);
        }
        if (config.prefix) {
          console.log(`\x1b[32m✓\x1b[0m Prefix: ${config.prefix}`);
        }
      } catch (e) {
        console.log(`\x1b[31m✗\x1b[0m spiral.json invalid: ${e.message}`);
        issues++;
      }
    } else {
      console.log(`\x1b[31m✗\x1b[0m spiral.json not found`);
      issues++;
    }

    const pluginsDir = path.join(process.cwd(), 'plugins');
    if (fs.existsSync(pluginsDir)) {
      const folders = fs.readdirSync(pluginsDir).filter(f => !f.startsWith('.'));
      console.log(`\x1b[32m✓\x1b[0m ${folders.length} plugin(s) found`);

      for (const folder of folders) {
        const pluginDir = path.join(pluginsDir, folder);
        const manifestPath = path.join(pluginDir, 'plugin.json');
        const indexPath = path.join(pluginDir, 'index.js');
        const spiPath = path.join(pluginDir, 'plugin.spi');
        const dslPath = path.join(pluginDir, 'plugin.dsl');

        if (!fs.existsSync(manifestPath)) {
          console.log(`  \x1b[33m⚠\x1b[0m ${folder}: no plugin.json`);
        }
        if (!fs.existsSync(indexPath) && !fs.existsSync(spiPath) && !fs.existsSync(dslPath)) {
          console.log(`  \x1b[31m✗\x1b[0m ${folder}: no plugin file (index.js, plugin.spi, or plugin.dsl)`);
          issues++;
        }
      }
    } else {
      console.log(`\x1b[33m⚠\x1b[0m No plugins directory`);
    }

    const spiralVer = require(path.join(__dirname, '..', 'package.json')).version;
    console.log(`\x1b[32m✓\x1b[0m Spiralcord v${spiralVer}`);

    const dataPath = path.join(process.cwd(), 'data.json');
    if (fs.existsSync(dataPath)) {
      try {
        const data = JSON.parse(fs.readFileSync(dataPath, 'utf-8'));
        const keys = Object.keys(data).length;
        console.log(`\x1b[32m✓\x1b[0m Database (${keys} keys)`);
      } catch {
        console.log(`\x1b[31m✗\x1b[0m data.json is corrupt`);
        issues++;
      }
    }

    console.log('\n' + '─'.repeat(40));
    if (issues === 0) {
      console.log('\x1b[32mAll checks passed!\x1b[0m');
    } else {
      console.log(`\x1b[31m${issues} issue(s) found. Fix them before running the bot.\x1b[0m`);
    }
  });

program
  .command('onboard')
  .description('Interactive bot setup wizard')
  .action(async () => {
    const { onboard } = require('../src/onboard');
    const configPath = path.join(process.cwd(), 'spiral.json');
    await onboard(configPath);
  });

program
  .command('add <field>')
  .description('Add or edit a field in spiral.json')
  .option('--value <value>', 'Value to set (non-interactive)')
  .action(async (field, options) => {
    const { addField } = require('../src/onboard');
    const configPath = path.join(process.cwd(), 'spiral.json');
    await addField(configPath, field, options.value);
  });

program
  .command('logs')
  .description('Tail live log file')
  .option('-l, --level <level>', 'Filter by level (debug, info, warn, error)')
  .option('-n, --lines <count>', 'Number of recent lines', '50')
  .action(async (options) => {
    const configPath = path.join(process.cwd(), 'spiral.json');
    let config = {};
    try { config = JSON.parse(fs.readFileSync(configPath, 'utf-8')); } catch {}
    const logFile = config.logging?.file || 'logs/spiral.log';
    const absFile = path.resolve(logFile);

    if (!fs.existsSync(absFile)) {
      console.log(`Log file not found: ${absFile}`);
      console.log('Start the bot with spiral run --logging first.');
      process.exit(1);
    }

    const { spawn } = require('child_process');
    const tail = spawn('tail', ['-n', String(options.lines), '-f', absFile], { stdio: 'inherit' });
    tail.on('exit', () => process.exit(0));

    process.on('SIGINT', () => { tail.kill(); process.exit(0); });
  });

program.parse();
