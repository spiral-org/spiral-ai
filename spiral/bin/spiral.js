#!/usr/bin/env node

const { Command } = require('commander');
const path = require('path');
const fs = require('fs');
const { execSync, execFileSync } = require('child_process');

const program = new Command();
const SPIRAL_ROOT = path.resolve(__dirname, '..');

program
  .name('spiral')
  .description('Spiralcord - Discord Bot Runtime & Maker')
  .version(require('../package.json').version);

program
  .command('install <repo>')
  .description('Clone a Spiralcord bot to current directory')
  .option('--no-install', 'Skip npm install')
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
        execSync('npm install', { cwd, stdio: 'inherit' });
      } catch (error) {
        console.error('Failed to install dependencies. Run "npm install" manually.');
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
    const currentVer = require(pkgPath).version;
    console.log(`Current version: v${currentVer}`);
    console.log('Updating spiralcord...');

    try {
      execSync('npm install -g spiralcord@latest', { stdio: 'inherit' });
      delete require.cache[require.resolve(pkgPath)];
      const newVer = require(pkgPath).version;
      if (newVer !== currentVer) {
        console.log(`\nUpdated: v${currentVer} → v${newVer}`);
      } else {
        console.log('\nAlready up to date!');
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
      disabledCommands: []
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

  if (!config.token || config.token === '') {
    console.error('Error: Set your bot token in spiral.json');
    return null;
  }

  if (!Array.isArray(config.intents)) {
    console.warn('Warning: Missing intents in spiral.json, using defaults');
    config.intents = ['Guilds', 'GuildMessages', 'MessageContent'];
  }

  return config;
}

async function startBot(config) {
  const SpiralRuntime = require('../src/runtime');
  const runtime = new SpiralRuntime(config);
  await runtime.start();
  return runtime;
}

program
  .command('run')
  .description('Start the bot runtime')
  .action(async () => {
    try {
      const config = await loadConfig();
      if (!config) return;
      const runtime = await startBot(config);
      console.log('Bot is running! Press Ctrl+C to stop.');

      process.on('SIGINT', async () => {
        console.log('\nShutting down...');
        await runtime.stop();
        process.exit(0);
      });
    } catch (error) {
      console.error('Failed to start bot:', error.message);
      process.exit(1);
    }
  });

program
  .command('dev')
  .description('Start bot with auto-reload on file changes')
  .action(async () => {
    const chokidar = (() => { try { return require('chokidar'); } catch { return null; } })();
    if (!chokidar) {
      console.error('Error: "spiral dev" requires chokidar. Run: npm install chokidar');
      process.exit(1);
    }

    let runtime = null;
    let restarting = false;
    let pendingRestart = false;

    async function start() {
      const config = await loadConfig();
      if (!config) return;
      runtime = await startBot(config);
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
      if (filePath.endsWith('.js') || filePath.endsWith('.dsl') || filePath.endsWith('.json')) {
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
      if (runtime) await runtime.stop();
      process.exit(0);
    });
  });

program
  .command('web')
  .description('Start the web plugin manager')
  .option('-p, --port <port>', 'Port number', '3000')
  .action(async (options) => {
    const port = parseInt(options.port, 10);
    if (isNaN(port) || port < 1 || port > 65535) {
      console.error('Error: Invalid port number');
      return;
    }

    try {
      const SpiralWeb = require('../src/web/server');
      const web = new SpiralWeb(null);
      process.env.PORT = String(port);
      web.port = port;
      web.start();
      console.log(`\nSpiralcord Web Manager started!`);
      console.log(`Open http://localhost:${port} in your browser`);
      console.log(`Press Ctrl+C to stop`);
    } catch (error) {
      console.error('Failed to start web manager:', error.message);
    }
  });

program
  .command('test')
  .description('Test all plugins for errors and conflicts')
  .action(async () => {
    const pluginsDir = path.join(process.cwd(), 'plugins');

    if (!fs.existsSync(pluginsDir)) {
      console.error('Error: No plugins directory found. Run "spiral install" first.');
      process.exit(1);
    }

    console.log('Testing plugins...\n');

    try {
      const SpiralTester = require('../src/test');
      const tester = new SpiralTester(pluginsDir);
      const result = await tester.test();

      for (const r of result.results) {
        const icon = r.status === 'ok' ? '\x1b[32m✓\x1b[0m' :
                     r.status === 'warning' ? '\x1b[33m⚠\x1b[0m' :
                     '\x1b[31m✗\x1b[0m';

        const extra = r.commands > 0 ? ` (${r.commands} commands)` : '';
        console.log(`${icon} ${r.name}${extra}`);

        for (const issue of r.issues) {
          console.log(`  → ${issue}`);
        }
      }

      console.log('\n' + '─'.repeat(40));

      const passedColor = result.errors === 0 ? '\x1b[32m' : '\x1b[31m';
      console.log(`${passedColor}Results: ${result.passed} passed, ${result.warnings} warnings, ${result.errors} errors\x1b[0m`);

      if (result.details.errors.length > 0) {
        console.log('\n\x1b[31mErrors:\x1b[0m');
        for (const err of result.details.errors) {
          console.log(`  ✗ ${err}`);
        }
      }

      if (result.details.warnings.length > 0) {
        console.log('\n\x1b[33mWarnings:\x1b[0m');
        for (const warn of result.details.warnings) {
          console.log(`  ⚠ ${warn}`);
        }
      }

      if (result.errors > 0) {
        console.log('\n\x1b[31mFix errors before running the bot.\x1b[0m');
        process.exit(1);
      } else {
        console.log('\n\x1b[32mAll tests passed! Run "spiral run" to start.\x1b[0m');
      }
    } catch (error) {
      console.error('Test failed:', error.message);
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
  .command('doctor')
  .description('Check bot health and configuration')
  .action(async () => {
    console.log('Spiralcord Doctor\n');
    let issues = 0;

    const nodeMajor = parseInt(process.versions.node.split('.')[0], 10);
    if (nodeMajor >= 16) {
      console.log(`\x1b[32m✓\x1b[0m Node.js ${process.version}`);
    } else {
      console.log(`\x1b[31m✗\x1b[0m Node.js ${process.version} (need >=16)`);
      issues++;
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
    } else {
      console.log(`\x1b[33m⚠\x1b[0m No plugins directory`);
    }

    const spiralVer = require(path.join(__dirname, '..', 'package.json')).version;
    console.log(`\x1b[32m✓\x1b[0m Spiralcord v${spiralVer}`);

    console.log('\n' + '─'.repeat(40));
    if (issues === 0) {
      console.log('\x1b[32mAll checks passed!\x1b[0m');
    } else {
      console.log(`\x1b[31m${issues} issue(s) found. Fix them before running the bot.\x1b[0m`);
    }
  });

program.parse();
