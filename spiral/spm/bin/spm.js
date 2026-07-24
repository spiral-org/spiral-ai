#!/usr/bin/env node
const { Command } = require('commander');
const fs = require('fs');
const path = require('path');
const { execSync, execFileSync } = require('child_process');
const readline = require('readline');

const program = new Command();
const HOME = process.env.HOME || process.env.USERPROFILE;
const SPIRAL_DIR = path.join(HOME, '.spiralcord');
const PLUGINS_DIR = path.join(SPIRAL_DIR, 'plugins');

const c = {
  red: (s) => `\x1b[31m${s}\x1b[0m`,
  green: (s) => `\x1b[32m${s}\x1b[0m`,
  yellow: (s) => `\x1b[33m${s}\x1b[0m`,
  cyan: (s) => `\x1b[36m${s}\x1b[0m`,
  bold: (s) => `\x1b[1m${s}\x1b[0m`,
  dim: (s) => `\x1b[2m${s}\x1b[0m`,
};

function ensureDirs() {
  if (!fs.existsSync(PLUGINS_DIR)) fs.mkdirSync(PLUGINS_DIR, { recursive: true });
}

function getInstalledPlugins() {
  ensureDirs();
  return fs.readdirSync(PLUGINS_DIR).filter(f => {
    const p = path.join(PLUGINS_DIR, f);
    return fs.statSync(p).isDirectory() &&
      (fs.existsSync(path.join(p, 'index.js')) || fs.existsSync(path.join(p, 'plugin.dsl')));
  });
}

function readJson(filePath) {
  if (!fs.existsSync(filePath)) return null;
  try {
    return JSON.parse(fs.readFileSync(filePath, 'utf8'));
  } catch (err) {
    console.log(c.yellow(`⚠  Failed to parse ${path.basename(filePath)}: ${err.message}`));
    return null;
  }
}

function getPluginInfo(pluginDir) {
  const info = { name: path.basename(pluginDir) };

  const pkg = readJson(path.join(pluginDir, 'package.json'));
  if (pkg) {
    info.version = pkg.version || '1.0.0';
    info.description = pkg.description || '';
    info.author = pkg.author || 'Unknown';
  }

  const config = readJson(path.join(pluginDir, 'config.json'));
  if (config) {
    info.enabled = config.enabled !== false;
    info.commands = config.commands || [];
    info.hooks = config.hooks || [];
    info.permissions = config.permissions || [];
  } else {
    info.enabled = true;
  }

  return info;
}

function ask(question) {
  return new Promise((resolve) => {
    const rl = readline.createInterface({ input: process.stdin, output: process.stdout });
    rl.question(question, (answer) => { rl.close(); resolve(answer.trim()); });
  });
}

function parseGitHubSource(source) {
  let url = source;
  let name = '';

  if (source.startsWith('http://') || source.startsWith('https://') || source.startsWith('git@')) {
    const match = source.match(/github\.com[/:]([^/]+)\/([^/.]+)/);
    if (match) {
      name = match[2];
      url = `https://github.com/${match[1]}/${match[2]}.git`;
    } else {
      name = source.split('/').pop().replace('.git', '');
    }
  } else if (source.includes('/')) {
    const parts = source.split('/');
    name = parts[1] || parts[0];
    url = `https://github.com/${parts[0]}/${parts[1]}.git`;
  } else {
    return null;
  }

  return { url, name };
}

program
  .name('spm')
  .description('Spiral Plugin Manager')
  .version('2.2.7');

program
  .command('install <source>')
  .description('Install a plugin from GitHub')
  .action(async (source) => {
    ensureDirs();
    const parsed = parseGitHubSource(source);
    if (!parsed) {
      console.log(c.red('\n❌ Invalid source. Use: spm install <user/repo> or <github-url>\n'));
      return;
    }

    const { url, name } = parsed;

    if (fs.existsSync(path.join(PLUGINS_DIR, name))) {
      console.log(c.yellow(`\n⚠  Plugin "${name}" already installed. Use "spm remove ${name}" first.\n`));
      return;
    }

    console.log(c.bold(`\n📦 Installing "${name}"...\n`));
    console.log(c.dim(`Cloning ${url}...`));

    try {
      execSync(`git clone "${url}" "${path.join(PLUGINS_DIR, name)}" --depth 1`, { stdio: 'inherit' });

      const gitDir = path.join(PLUGINS_DIR, name, '.git');
      if (fs.existsSync(gitDir)) fs.rmSync(gitDir, { recursive: true, force: true });

      const pkgPath = path.join(PLUGINS_DIR, name, 'package.json');
      if (fs.existsSync(pkgPath)) {
        console.log(c.dim('Installing dependencies...'));
        execSync('npm install --production --silent', {
          cwd: path.join(PLUGINS_DIR, name),
          stdio: 'inherit'
        });
      }

      console.log(c.green(`\n✅ Plugin "${name}" installed!\n`));
    } catch (err) {
      console.log(c.red(`\n❌ Failed to install: ${err.message}\n`));
      const dir = path.join(PLUGINS_DIR, name);
      if (fs.existsSync(dir)) fs.rmSync(dir, { recursive: true, force: true });
    }
  });

program
  .command('list')
  .description('List installed plugins')
  .action(() => {
    const plugins = getInstalledPlugins();
    if (plugins.length === 0) {
      console.log(c.yellow('\nNo plugins installed.\n'));
      console.log(c.dim('Install: spm install <user/repo>\n'));
      return;
    }

    console.log(c.bold('\n📦 Plugins:\n'));
    plugins.forEach(plugin => {
      const info = getPluginInfo(path.join(PLUGINS_DIR, plugin));
      const status = info.enabled ? c.green('●') : c.dim('○');
      const version = info.version ? c.dim(`v${info.version}`) : '';
      console.log(`${status} ${c.cyan(plugin)} ${version}`);
      if (info.description) console.log(`  ${c.dim(info.description)}`);
    });
    console.log('');
  });

program
  .command('enable <plugin>')
  .description('Enable a plugin')
  .action((plugin) => {
    const pluginPath = path.join(PLUGINS_DIR, plugin);
    if (!fs.existsSync(pluginPath)) {
      console.log(c.red(`\n❌ Plugin "${plugin}" not found\n`));
      return;
    }

    const configPath = path.join(pluginPath, 'config.json');
    const config = readJson(configPath) || {};
    config.enabled = true;
    fs.writeFileSync(configPath, JSON.stringify(config, null, 2));
    console.log(c.green(`\n✅ Plugin "${plugin}" enabled\n`));
  });

program
  .command('disable <plugin>')
  .description('Disable a plugin')
  .action((plugin) => {
    const pluginPath = path.join(PLUGINS_DIR, plugin);
    if (!fs.existsSync(pluginPath)) {
      console.log(c.red(`\n❌ Plugin "${plugin}" not found\n`));
      return;
    }

    const configPath = path.join(pluginPath, 'config.json');
    const config = readJson(configPath) || {};
    config.enabled = false;
    fs.writeFileSync(configPath, JSON.stringify(config, null, 2));
    console.log(c.green(`\n✅ Plugin "${plugin}" disabled\n`));
  });

program
  .command('create <name>')
  .description('Create a new plugin')
  .option('-t, --template <template>', 'Template: js, dsl, voice, ai', 'js')
  .action(async (name, options) => {
    ensureDirs();
    const pluginDir = path.join(PLUGINS_DIR, name);

    if (fs.existsSync(pluginDir)) {
      console.log(c.red(`\n❌ Plugin "${name}" already exists\n`));
      return;
    }

    console.log(c.bold(`\n📝 Creating "${name}" (${options.template})...\n`));
    fs.mkdirSync(pluginDir, { recursive: true });

    if (options.template === 'dsl') {
      fs.writeFileSync(path.join(pluginDir, 'plugin.dsl'), `# ${name}\n\nCOMMAND: ${name}\nDESCRIPTION: ${name} command\nRESPONSE: Hello from ${name}!\nEND\n`);
      console.log(c.dim('Created plugin.dsl'));
    } else {
      const templates = {
        voice: `const { joinVoiceChannel, getVoiceConnection } = require('@discordjs/voice');

module.exports = {
  name: '${name}',
  description: 'Voice plugin',
  commands: {
    '${name}': {
      description: 'Voice command',
      execute: async (message, args, context) => {
        const channel = message.member.voice.channel;
        if (!channel) return message.reply('Join a voice channel first!');
        joinVoiceChannel({
          channelId: channel.id,
          guildId: message.guild.id,
          adapterCreator: message.guild.voiceAdapterCreator
        });
        await message.reply(\`Joined \${channel.name}\`);
      }
    }
  }
};`,
        ai: `module.exports = {
  name: '${name}',
  description: 'AI plugin',
  commands: {
    '${name}': {
      description: 'AI command',
      execute: async (message, args, context) => {
        const prompt = args.join(' ') || 'Hello';
        const response = await context.AI.generate(prompt);
        message.reply(response);
      }
    }
  }
};`,
        js: `module.exports = {
  name: '${name}',
  description: '${name} plugin',
  commands: {
    '${name}': {
      description: '${name} command',
      execute: async (message, args, context) => {
        message.reply('Hello from ${name}!');
      }
    }
  }
};`
      };
      fs.writeFileSync(path.join(pluginDir, 'index.js'), templates[options.template] || templates.js);
      console.log(c.dim('Created index.js'));
    }

    fs.writeFileSync(path.join(pluginDir, 'config.json'), JSON.stringify({
      enabled: true,
      priority: 50,
      commands: [`/${name}`],
      hooks: [],
      permissions: []
    }, null, 2));
    console.log(c.dim('Created config.json'));
    console.log(c.green(`\n✅ Plugin "${name}" created in ${pluginDir}\n`));
  });

program
  .command('remove <plugin>')
  .description('Remove a plugin')
  .action(async (plugin) => {
    const pluginPath = path.join(PLUGINS_DIR, plugin);
    if (!fs.existsSync(pluginPath)) {
      console.log(c.red(`\n❌ Plugin "${plugin}" not found\n`));
      return;
    }

    const answer = await ask(c.yellow(`\n⚠  Remove "${plugin}"? (y/n): `));
    if (answer.toLowerCase() !== 'y') {
      console.log(c.dim('Cancelled'));
      return;
    }

    fs.rmSync(pluginPath, { recursive: true, force: true });
    console.log(c.green(`\n✅ Plugin "${plugin}" removed\n`));
  });

program
  .command('test <plugin>')
  .description('Test a plugin for errors')
  .action((plugin) => {
    const pluginPath = path.join(PLUGINS_DIR, plugin);
    if (!fs.existsSync(pluginPath)) {
      console.log(c.red(`\n❌ Plugin "${plugin}" not found\n`));
      return;
    }

    console.log(c.bold(`\n🧪 Testing "${plugin}"...\n`));
    let errors = 0;

    const hasIndex = fs.existsSync(path.join(pluginPath, 'index.js'));
    const hasDSL = fs.existsSync(path.join(pluginPath, 'plugin.dsl'));
    const hasConfig = fs.existsSync(path.join(pluginPath, 'config.json'));

    if (!hasIndex && !hasDSL) {
      console.log(c.red('❌ Missing index.js or plugin.dsl'));
      errors++;
    } else {
      console.log(c.green(`✅ Found ${hasDSL ? 'plugin.dsl' : 'index.js'}`));
    }

    if (!hasConfig) {
      console.log(c.red('❌ Missing config.json'));
      errors++;
    } else {
      console.log(c.green('✅ Found config.json'));
    }

    if (fs.existsSync(path.join(pluginPath, 'package.json'))) {
      const pkg = readJson(path.join(pluginPath, 'package.json'));
      if (pkg) {
        if (pkg.name) console.log(c.green(`✅ Package: ${pkg.name}`));
        if (pkg.version) console.log(c.green(`✅ Version: ${pkg.version}`));
      }
    }

    if (hasIndex) {
      try {
        const mod = require(path.join(pluginPath, 'index.js'));
        console.log(c.green('✅ Plugin loads OK'));
        if (mod.commands) console.log(c.green(`✅ ${Object.keys(mod.commands).length} command(s)`));
        delete require.cache[require.resolve(path.join(pluginPath, 'index.js'))];
      } catch (err) {
        console.log(c.red(`❌ Load error: ${err.message}`));
        errors++;
      }
    }

    if (hasConfig) {
      const config = readJson(path.join(pluginPath, 'config.json'));
      if (config) {
        if (typeof config.enabled !== 'boolean') {
          console.log(c.yellow('⚠  config.enabled should be boolean'));
        }
      } else {
        errors++;
      }
    }

    console.log(c.bold(`\n${errors === 0 ? '✅ All passed!' : `❌ ${errors} error(s)`}\n`));
  });

program
  .command('info <plugin>')
  .description('Show plugin information')
  .action((plugin) => {
    const pluginPath = path.join(PLUGINS_DIR, plugin);
    if (!fs.existsSync(pluginPath)) {
      console.log(c.red(`\n❌ Plugin "${plugin}" not found\n`));
      return;
    }

    const info = getPluginInfo(pluginPath);
    console.log(c.bold(`\n📦 ${info.name}\n`));
    if (info.version) console.log(`  Version: ${c.cyan(info.version)}`);
    if (info.description) console.log(`  Description: ${info.description}`);
    if (info.author) console.log(`  Author: ${info.author}`);
    console.log(`  Status: ${info.enabled ? c.green('Enabled') : c.dim('Disabled')}`);
    if (info.commands?.length) console.log(`  Commands: ${c.cyan(info.commands.join(', '))}`);
    if (info.hooks?.length) console.log(`  Hooks: ${c.cyan(info.hooks.join(', '))}`);
    console.log(`  Path: ${c.dim(pluginPath)}\n`);
  });

program
  .command('update')
  .description('Update all plugins')
  .action(() => {
    const plugins = getInstalledPlugins();
    if (plugins.length === 0) {
      console.log(c.yellow('\nNo plugins to update\n'));
      return;
    }

    console.log(c.bold('\n📦 Updating plugins...\n'));
    plugins.forEach(plugin => {
      const pluginPath = path.join(PLUGINS_DIR, plugin);
      const gitDir = path.join(pluginPath, '.git');

      if (fs.existsSync(gitDir)) {
        try {
          execSync('git pull --ff-only', { cwd: pluginPath, stdio: 'inherit' });
          console.log(c.green(`✅ ${plugin} updated`));
        } catch {
          console.log(c.yellow(`⚠  ${plugin} update failed`));
        }
      } else {
        console.log(c.dim(`⏭  ${plugin} (not a git repo, skipped)`));
      }
    });
    console.log('');
  });

program.parse();
