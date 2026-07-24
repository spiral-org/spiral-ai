#!/usr/bin/env node

const { Command } = require('commander');
const path = require('path');
const fs = require('fs');
const { execSync } = require('child_process');

const program = new Command();

program
  .name('spiral')
  .description('Spiralcord - Discord Bot Runtime & Maker')
  .version('1.0.0');

program
  .command('init')
  .description('Initialize a new Spiralcord bot workspace')
  .action(() => {
    const cwd = process.cwd();

    const config = {
      name: 'My Spiral Bot',
      token: 'YOUR_DISCORD_TOKEN_HERE',
      prefix: '!',
      intents: ['Guilds', 'GuildMessages', 'MessageContent'],
      statusType: 'online',
      activityType: 'Playing',
      statusMessage: 'Spiral Bot | !help',
      registerSlashCommands: true,
      clientId: '',
      onMention: 'Hey {user}! Type !help to see my commands.',
      disabledCommands: [],
      enabledPlugins: ['spiral_core', 'spiral_moderation', 'spiral_economy', 'spiral_fun', 'spiral_utilities']
    };

    const samplePluginManifest = {
      name: 'spiral_greet',
      version: '1.0.0',
      description: 'A simple greeting plugin',
      commands: {
        hello: {
          description: 'Say hello',
          slash: true
        }
      }
    };

    const samplePluginCode = `const { EmbedBuilder } = require('discord.js');

module.exports = {
  commands: {
    hello: {
      description: 'Say hello',
      execute: async (message, args, runtime) => {
        const embed = new EmbedBuilder()
          .setColor('#00FF00')
          .setTitle('Hello!')
          .setDescription(\`Hello \${message.author.username}! Welcome!\`);

        await message.reply({ embeds: [embed] });
      }
    }
  }
};`;

    if (!fs.existsSync(path.join(cwd, 'spiral.json'))) {
      fs.writeFileSync(path.join(cwd, 'spiral.json'), JSON.stringify(config, null, 2));
      console.log('Created spiral.json');
    }

    const pluginsDir = path.join(cwd, 'plugins', 'spiral_greet');
    if (!fs.existsSync(pluginsDir)) {
      fs.mkdirSync(pluginsDir, { recursive: true });
      fs.writeFileSync(path.join(pluginsDir, 'plugin.json'), JSON.stringify(samplePluginManifest, null, 2));
      fs.writeFileSync(path.join(pluginsDir, 'index.js'), samplePluginCode);
      console.log('Created plugins/spiral_greet/');
    }

    console.log('\nSpiralcord workspace initialized!');
    console.log('Edit spiral.json to add your bot token, then run: spiral run');
  });

program
  .command('run')
  .description('Start the bot runtime')
  .action(async () => {
    const configPath = path.join(process.cwd(), 'spiral.json');

    if (!fs.existsSync(configPath)) {
      console.error('Error: spiral.json not found. Run "spiral init" first.');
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
      console.log('No plugins directory found. Run "spiral init" first.');
      return;
    }

    const plugins = fs.readdirSync(pluginsDir).filter(f => {
      const pluginPath = path.join(pluginsDir, f, 'plugin.json');
      return fs.existsSync(pluginPath);
    });

    if (plugins.length === 0) {
      console.log('No plugins installed.');
      return;
    }

    const configPath = path.join(process.cwd(), 'spiral.json');
    let config = {};
    if (fs.existsSync(configPath)) {
      config = JSON.parse(fs.readFileSync(configPath, 'utf-8'));
    }
    const enabled = config.enabledPlugins || [];

    console.log('Installed plugins:');
    plugins.forEach(p => {
      const manifest = JSON.parse(fs.readFileSync(path.join(pluginsDir, p, 'plugin.json'), 'utf-8'));
      const isEnabled = enabled.includes(manifest.name) || enabled.length === 0;
      const status = isEnabled ? '[enabled]' : '[disabled]';
      console.log(`  ${status} ${manifest.name} v${manifest.version}: ${manifest.description}`);
    });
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

      const configPath = path.join(cwd, 'spiral.json');
      if (fs.existsSync(configPath)) {
        const config = JSON.parse(fs.readFileSync(configPath, 'utf-8'));
        if (!config.enabledPlugins) config.enabledPlugins = [];
        if (!config.enabledPlugins.includes(manifest.name)) {
          config.enabledPlugins.push(manifest.name);
          fs.writeFileSync(configPath, JSON.stringify(config, null, 2));
          console.log(`Enabled plugin "${manifest.name}"`);
        }
      }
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
    const configPath = path.join(process.cwd(), 'spiral.json');
    if (!fs.existsSync(configPath)) {
      console.error('Error: spiral.json not found.');
      return;
    }

    const config = JSON.parse(fs.readFileSync(configPath, 'utf-8'));
    if (!config.enabledPlugins) config.enabledPlugins = [];

    if (!config.enabledPlugins.includes(name)) {
      config.enabledPlugins.push(name);
      fs.writeFileSync(configPath, JSON.stringify(config, null, 2));
      console.log(`Plugin "${name}" enabled.`);
    } else {
      console.log(`Plugin "${name}" is already enabled.`);
    }
  });

pluginCmd
  .command('disable <name>')
  .description('Disable a plugin')
  .action((name) => {
    const configPath = path.join(process.cwd(), 'spiral.json');
    if (!fs.existsSync(configPath)) {
      console.error('Error: spiral.json not found.');
      return;
    }

    const config = JSON.parse(fs.readFileSync(configPath, 'utf-8'));
    if (!config.enabledPlugins) return;

    config.enabledPlugins = config.enabledPlugins.filter(p => p !== name);
    fs.writeFileSync(configPath, JSON.stringify(config, null, 2));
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
      commands: {
        [name]: {
          description: `${name} command`,
          slash: true
        }
      }
    };

    const code = `const { EmbedBuilder } = require('discord.js');

module.exports = {
  commands: {
    ${name}: {
      description: '${name} command',
      execute: async (message, args, runtime) => {
        await message.reply('Hello from ${name}!');
      }
    }
  }
};`;

    fs.writeFileSync(path.join(pluginDir, 'plugin.json'), JSON.stringify(manifest, null, 2));
    fs.writeFileSync(path.join(pluginDir, 'index.js'), code);

    console.log(`Plugin "${name}" created at plugins/${name}/`);
    console.log('Edit plugin.json to configure, index.js to add logic.');
  });

pluginCmd
  .command('remove <name>')
  .description('Remove a plugin')
  .action((name) => {
    const pluginsDir = path.join(process.cwd(), 'plugins', name);

    if (fs.existsSync(pluginsDir)) {
      fs.rmSync(pluginsDir, { recursive: true });
      console.log(`Plugin "${name}" removed.`);
    } else {
      console.log(`Plugin "${name}" not found.`);
    }
  });

program.parse();