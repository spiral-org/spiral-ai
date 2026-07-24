#!/usr/bin/env node

const { Command } = require('commander');
const path = require('path');
const fs = require('fs');
const { execSync } = require('child_process');

const program = new Command();

const SPIRAL_PKG_DIR = path.join(__dirname, '..', 'src', 'plugins', 'builtin');

function copyBuiltinPlugins(targetDir, force = false) {
  if (!fs.existsSync(SPIRAL_PKG_DIR)) {
    console.error('Built-in plugins directory not found in package.');
    return;
  }

  if (!fs.existsSync(targetDir)) {
    fs.mkdirSync(targetDir, { recursive: true });
  }

  const plugins = fs.readdirSync(SPIRAL_PKG_DIR);
  let copied = 0;

  for (const plugin of plugins) {
    const src = path.join(SPIRAL_PKG_DIR, plugin);
    const dest = path.join(targetDir, plugin);

    if (!fs.existsSync(path.join(src, 'plugin.json'))) continue;
    if (fs.existsSync(dest) && !force) {
      console.log(`  Skipping ${plugin} (already exists)`);
      continue;
    }

    if (fs.existsSync(dest)) {
      fs.rmSync(dest, { recursive: true });
    }

    fs.cpSync(src, dest, { recursive: true });
    copied++;
    console.log(`  Copied ${plugin}`);
  }

  return copied;
}

program
  .name('spiral')
  .description('Spiralcord - Discord Bot Runtime & Maker')
  .version('2.0.0');

program
  .command('install <repo>')
  .description('Clone a Spiralcord bot from GitHub')
  .option('--no-install', 'Skip npm install')
  .action(async (repo, options) => {
    let repoUrl = repo;

    if (!repo.includes('github.com') && !repo.startsWith('http')) {
      repoUrl = `https://github.com/${repo}`;
    }

    const repoName = repoUrl.match(/\/([^\/\.]+?)(?:\.git)?$/)?.[1] || 'spiralbot';
    const targetDir = path.join(process.cwd(), repoName);

    if (fs.existsSync(targetDir)) {
      console.error(`Directory "${repoName}" already exists.`);
      return;
    }

    console.log(`Cloning ${repoUrl}...`);
    try {
      execSync(`git clone ${repoUrl}`, { stdio: 'inherit' });
    } catch (error) {
      console.error('Failed to clone repository.');
      return;
    }

    if (options.install) {
      console.log('\nInstalling dependencies...');
      try {
        execSync('npm install', { cwd: targetDir, stdio: 'inherit' });
      } catch (error) {
        console.error('Failed to install dependencies. Run "npm install" manually.');
      }
    }

    console.log(`\nBot installed to ${repoName}/`);
    console.log('\nNext steps:');
    console.log(`  cd ${repoName}`);
    console.log('  Edit spiral.json to add your bot token');
    if (!options.install) console.log('  Run: npm install');
    console.log('  Run: spiral run');
  });

program
  .command('run')
  .description('Start the bot runtime')
  .action(async () => {
    const configPath = path.join(process.cwd(), 'spiral.json');

    if (!fs.existsSync(configPath)) {
      console.error('Error: spiral.json not found. Use "spiral install" to clone a bot.');
      process.exit(1);
    }

    const config = JSON.parse(fs.readFileSync(configPath, 'utf-8'));

    if (!config.token || config.token === 'YOUR_DISCORD_TOKEN_HERE') {
      console.error('Error: Please set your bot token in spiral.json');
      process.exit(1);
    }

    const SpiralRuntime = require('../src/runtime');
    const runtime = new SpiralRuntime(config);

    try {
      await runtime.start();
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
  .command('web')
  .description('Start the web plugin manager')
  .option('-p, --port <port>', 'Port number', '3000')
  .action(async (options) => {
    const SpiralWeb = require('../src/web/server');
    const web = new SpiralWeb(null);

    process.env.PORT = options.port;
    web.port = parseInt(options.port);

    web.start();
    console.log(`\nSpiralcord Web Manager started!`);
    console.log(`Open http://localhost:${options.port} in your browser`);
    console.log(`Press Ctrl+C to stop`);
  });

const pluginCmd = program
  .command('plugin')
  .description('Manage plugins');

pluginCmd
  .command('list')
  .description('List installed plugins')
  .action(() => {
    const pluginsDir = path.join(process.cwd(), 'plugins');

    if (!fs.existsSync(pluginsDir)) {
      console.log('No plugins directory found. Use "spiral install" to clone a bot.');
      return;
    }

    const enabled = [];
    const disabled = [];

    const folders = fs.readdirSync(pluginsDir);
    for (const f of folders) {
      const isDisabled = f.startsWith('.') && (f.endsWith('.disabled') || !fs.existsSync(path.join(pluginsDir, f, 'plugin.json')));
      const pluginDirName = f.endsWith('.disabled') ? f.slice(1, -9) : f;
      const pluginPath = path.join(pluginsDir, pluginDirName, 'plugin.json');
      const manifestPath = path.join(pluginsDir, f, 'plugin.json');

      const actualManifestPath = fs.existsSync(manifestPath) ? manifestPath : pluginPath;
      if (fs.existsSync(actualManifestPath)) {
        const manifest = JSON.parse(fs.readFileSync(actualManifestPath, 'utf-8'));
        if (isDisabled) {
          disabled.push(manifest);
        } else {
          enabled.push(manifest);
        }
      }
    }

    if (enabled.length === 0 && disabled.length === 0) {
      console.log('No plugins installed.');
      return;
    }

    console.log('Installed plugins:');
    for (const m of enabled) {
      console.log(`  [enabled]  ${m.name} v${m.version}: ${m.description}`);
    }
    for (const m of disabled) {
      console.log(`  [disabled] ${m.name} v${m.version}: ${m.description}`);
    }
  });

pluginCmd
  .command('install <source>')
  .description('Install a plugin from GitHub or npm')
  .action(async (source) => {
    const cwd = process.cwd();
    const pluginsDir = path.join(cwd, 'plugins');

    if (!fs.existsSync(pluginsDir)) {
      fs.mkdirSync(pluginsDir, { recursive: true });
    }

    let repoUrl = source;
    let pluginName = '';

    if (source.includes('github.com')) {
      repoUrl = source;
      const match = source.match(/github\.com\/[^\/]+\/([^\/\.]+)/);
      pluginName = match ? match[1] : '';
    } else if (source.startsWith('http')) {
      repoUrl = source;
      const match = source.match(/\/([^\/\.]+?)(?:\.git)?$/);
      pluginName = match ? match[1] : '';
    } else {
      pluginName = source;
      repoUrl = `https://github.com/${source}`;
    }

    if (!pluginName) {
      console.error('Could not determine plugin name from source.');
      return;
    }

    const pluginDir = path.join(pluginsDir, pluginName);

    if (fs.existsSync(pluginDir)) {
      console.error(`Plugin "${pluginName}" already exists. Remove it first.`);
      return;
    }

    console.log(`Installing plugin "${pluginName}"...`);

    try {
      execSync(`git clone --depth 1 ${repoUrl} "${pluginDir}"`, { stdio: 'inherit' });

      const gitDir = path.join(pluginDir, '.git');
      if (fs.existsSync(gitDir)) {
        fs.rmSync(gitDir, { recursive: true });
      }

      const manifestPath = path.join(pluginDir, 'plugin.json');
      if (!fs.existsSync(manifestPath)) {
        console.error('Error: plugin.json not found in the cloned repository.');
        fs.rmSync(pluginDir, { recursive: true });
        return;
      }

      const manifest = JSON.parse(fs.readFileSync(manifestPath, 'utf-8'));
      console.log(`Installed ${manifest.name} v${manifest.version}`);
    } catch (error) {
      console.error('Failed to install plugin:', error.message);
      if (fs.existsSync(pluginDir)) {
        fs.rmSync(pluginDir, { recursive: true });
      }
    }
  });

pluginCmd
  .command('enable <name>')
  .description('Enable a plugin')
  .action((name) => {
    const pluginsDir = path.join(process.cwd(), 'plugins');
    const pluginDir = path.join(pluginsDir, name);
    const disabledDir = path.join(pluginsDir, `.${name}.disabled`);

    if (fs.existsSync(pluginDir)) {
      console.log(`Plugin "${name}" is already enabled.`);
      return;
    }

    if (fs.existsSync(disabledDir)) {
      fs.renameSync(disabledDir, pluginDir);
      console.log(`Plugin "${name}" enabled.`);
      return;
    }

    console.error(`Plugin "${name}" not found.`);
  });

pluginCmd
  .command('disable <name>')
  .description('Disable a plugin by renaming its folder')
  .action((name) => {
    const pluginsDir = path.join(process.cwd(), 'plugins');
    const pluginDir = path.join(pluginsDir, name);
    const disabledDir = path.join(pluginsDir, `.${name}.disabled`);

    if (!fs.existsSync(pluginDir)) {
      console.error(`Plugin "${name}" not found.`);
      return;
    }

    fs.renameSync(pluginDir, disabledDir);
    console.log(`Plugin "${name}" disabled.`);
  });

pluginCmd
  .command('create <name>')
  .description('Create a new plugin')
  .action((name) => {
    const cwd = process.cwd();
    const pluginDir = path.join(cwd, 'plugins', name);

    if (fs.existsSync(pluginDir)) {
      console.error(`Plugin "${name}" already exists.`);
      return;
    }

    fs.mkdirSync(pluginDir, { recursive: true });

    const manifest = {
      name: name,
      version: '1.0.0',
      description: `${name} plugin`,
      hooks: ['message_received']
    };

    const config = {
      enabled: true,
      message: `Hello from ${name}!`
    };

    const schema = {
      $schema: 'http://json-schema.org/draft-07/schema#',
      title: `${name} Plugin Config`,
      type: 'object',
      properties: {
        enabled: { type: 'boolean', default: true },
        message: { type: 'string', default: `Hello from ${name}!` }
      }
    };

    const code = `module.exports = {
  hooks: {
    message_received: async (payload, runtime) => {
      const { message } = payload;
      if (message.content.startsWith('!${name}')) {
        const config = runtime.getPluginConfig('${name}');
        await message.reply(config.message);
      }
    }
  }
};`;

    fs.writeFileSync(path.join(pluginDir, 'plugin.json'), JSON.stringify(manifest, null, 2));
    fs.writeFileSync(path.join(pluginDir, 'config.json'), JSON.stringify(config, null, 2));
    fs.writeFileSync(path.join(pluginDir, 'config.schema.json'), JSON.stringify(schema, null, 2));
    fs.writeFileSync(path.join(pluginDir, 'index.js'), code);

    console.log(`Plugin "${name}" created at plugins/${name}/`);
  });

pluginCmd
  .command('remove <name>')
  .description('Remove a plugin')
  .action((name) => {
    const pluginsDir = path.join(process.cwd(), 'plugins', name);
    const disabledDir = path.join(process.cwd(), 'plugins', `.${name}.disabled`);

    if (fs.existsSync(pluginsDir)) {
      fs.rmSync(pluginsDir, { recursive: true });
      console.log(`Plugin "${name}" removed.`);
    } else if (fs.existsSync(disabledDir)) {
      fs.rmSync(disabledDir, { recursive: true });
      console.log(`Plugin "${name}" removed.`);
    } else {
      console.log(`Plugin "${name}" not found.`);
    }
  });

pluginCmd
  .command('reset')
  .description('Restore all built-in plugins from package')
  .action(() => {
    const cwd = process.cwd();
    const pluginsDir = path.join(cwd, 'plugins');

    console.log('Restoring built-in plugins from package...');
    const copied = copyBuiltinPlugins(pluginsDir, true);
    console.log(`Restored ${copied || 0} plugins`);
  });

pluginCmd
  .command('edit <name>')
  .description('Show plugin file location for editing')
  .action((name) => {
    const pluginsDir = path.join(process.cwd(), 'plugins', name);

    if (!fs.existsSync(pluginsDir)) {
      console.error(`Plugin "${name}" not found.`);
      return;
    }

    console.log(`Plugin "${name}" files:`);
    const files = fs.readdirSync(pluginsDir);
    files.forEach(f => {
      const fullPath = path.join(pluginsDir, f);
      const stat = fs.statSync(fullPath);
      if (stat.isFile()) {
        console.log(`  ${f}`);
      }
    });
    console.log(`\nDirectory: ${pluginsDir}`);
  });

program.parse();