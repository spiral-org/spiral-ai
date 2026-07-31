const fs = require('fs');
const path = require('path');
const { execFileSync } = require('child_process');

const SPIRAL_ROOT = path.resolve(__dirname, '..', '..');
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

const HOME = process.env.HOME || process.env.USERPROFILE;
const SPIRAL_DIR = path.join(HOME, '.spiralcord');
const PLUGINS_DIR = path.join(process.cwd(), 'plugins');

function loadConfigIfExists() {
  const configPath = path.join(process.cwd(), 'spiral.json');
  try {
    return JSON.parse(fs.readFileSync(configPath, 'utf-8'));
  } catch {
    return null;
  }
}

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
      (fs.existsSync(path.join(p, 'index.js')) || fs.existsSync(path.join(p, 'plugin.spi')) || fs.existsSync(path.join(p, 'plugin.dsl')));
  });
}

function readJson(filePath) {
  if (!fs.existsSync(filePath)) return null;
  try {
    return JSON.parse(fs.readFileSync(filePath, 'utf8'));
  } catch {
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

  const pluginJson = readJson(path.join(pluginDir, 'plugin.json'));
  const config = readJson(path.join(pluginDir, 'config.json'));
  const manifest = pluginJson || config;
  if (manifest) {
    if (manifest.version && !info.version) info.version = manifest.version;
    if (manifest.description && !info.description) info.description = manifest.description;
    if (manifest.author && !info.author) info.author = manifest.author;
    info.enabled = manifest.enabled !== false;
    info.commands = manifest.commands || [];
    info.hooks = manifest.hooks || [];
    info.permissions = manifest.permissions || [];
  } else {
    info.enabled = true;
  }

  return info;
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

function result(success, message) {
  return { success, message };
}

async function listPlugins() {
  const plugins = getInstalledPlugins();
  if (plugins.length === 0) {
    return result(true, c.yellow('\nNo plugins installed.\n') + c.dim('Install: spm install <user/repo>\n'));
  }

  let output = c.bold('\nPlugins:\n');
  plugins.forEach(plugin => {
    const info = getPluginInfo(path.join(PLUGINS_DIR, plugin));
    const status = info.enabled ? c.green('●') : c.dim('○');
    const version = info.version ? c.dim(`v${info.version}`) : '';
    output += `${status} ${c.cyan(plugin)} ${version}\n`;
    if (info.description) output += `  ${c.dim(info.description)}\n`;
  });
  output += '\n';
  return result(true, output);
}

const { resolvePlugin, isPlainName } = require('./registry');

async function installPlugin(source) {
  ensureDirs();

  let resolved = source;
  if (isPlainName(source)) {
    const config = loadConfigIfExists();
    const url = await resolvePlugin(source, config?.registryUrl);
    if (url) {
      resolved = url;
    }
  }

  const parsed = parseGitHubSource(resolved);
  if (!parsed) {
    return result(false, c.red('\nPlugin not found. Use: spm install <user/repo>, <github-url>, or <registry-name>\n'));
  }

  const { url, name } = parsed;

  if (fs.existsSync(path.join(PLUGINS_DIR, name))) {
    return result(false, c.yellow(`\nPlugin "${name}" already installed. Use "spm remove ${name}" first.\n`));
  }

  let output = c.bold(`\nInstalling "${name}"...\n`) + c.dim(`Cloning ${url}...\n`);

  try {
    execFileSync('git', ['clone', url, path.join(PLUGINS_DIR, name), '--depth', '1'], { stdio: 'pipe' });

    const pkgPath = path.join(PLUGINS_DIR, name, 'package.json');
    if (fs.existsSync(pkgPath)) {
      output += c.dim('Installing dependencies...\n');
      execFileSync(getPnpmBin(), ['install', '--production', '--silent'], {
        cwd: path.join(PLUGINS_DIR, name),
        stdio: 'pipe'
      });
    }

    output += c.green(`\nPlugin "${name}" installed!\n`);
    return result(true, output);
  } catch (err) {
    const dir = path.join(PLUGINS_DIR, name);
    if (fs.existsSync(dir)) fs.rmSync(dir, { recursive: true, force: true });
    return result(false, c.red(`\nFailed to install: ${err.message}\n`));
  }
}

async function createPlugin(name, template = 'js') {
  ensureDirs();
  const pluginDir = path.join(PLUGINS_DIR, name);

  if (fs.existsSync(pluginDir)) {
    return result(false, c.red(`\nPlugin "${name}" already exists\n`));
  }

  let output = c.bold(`\nCreating "${name}" (${template})...\n`);
  fs.mkdirSync(pluginDir, { recursive: true });

  if (template === 'dsl') {
    fs.writeFileSync(path.join(pluginDir, 'plugin.dsl'), `# ${name}\n\nCOMMAND ${name} "${name} command"\nRESPONSE Hello from ${name}!\nEND\n`);
    output += c.dim('Created plugin.dsl\n');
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
    fs.writeFileSync(path.join(pluginDir, 'index.js'), templates[template] || templates.js);
    output += c.dim('Created index.js\n');
  }

  fs.writeFileSync(path.join(pluginDir, 'plugin.json'), JSON.stringify({
    name: name,
    version: '1.0.0',
    description: `${name} plugin`,
    enabled: true,
    priority: 50,
    commands: [`/${name}`],
    hooks: [],
    permissions: []
  }, null, 2));
  output += c.dim('Created plugin.json\n');
  output += c.green(`\nPlugin "${name}" created in ${pluginDir}\n`);
  return result(true, output);
}

async function enablePlugin(name) {
  const pluginPath = path.join(PLUGINS_DIR, name);
  if (!fs.existsSync(pluginPath)) {
    return result(false, c.red(`\nPlugin "${name}" not found\n`));
  }

  const manifestPath = path.join(pluginPath, 'plugin.json');
  const configPath = path.join(pluginPath, 'config.json');
  const manifest = readJson(manifestPath) || readJson(configPath) || {};
  manifest.enabled = true;
  const targetPath = fs.existsSync(manifestPath) ? manifestPath : configPath;
  fs.writeFileSync(targetPath, JSON.stringify(manifest, null, 2));
  return result(true, c.green(`\nPlugin "${name}" enabled\n`));
}

async function disablePlugin(name) {
  const pluginPath = path.join(PLUGINS_DIR, name);
  if (!fs.existsSync(pluginPath)) {
    return result(false, c.red(`\nPlugin "${name}" not found\n`));
  }

  const manifestPath = path.join(pluginPath, 'plugin.json');
  const configPath = path.join(pluginPath, 'config.json');
  const manifest = readJson(manifestPath) || readJson(configPath) || {};
  manifest.enabled = false;
  const targetPath = fs.existsSync(manifestPath) ? manifestPath : configPath;
  fs.writeFileSync(targetPath, JSON.stringify(manifest, null, 2));
  return result(true, c.green(`\nPlugin "${name}" disabled\n`));
}

async function removePlugin(name) {
  const pluginPath = path.join(PLUGINS_DIR, name);
  if (!fs.existsSync(pluginPath)) {
    return result(false, c.red(`\nPlugin "${name}" not found\n`));
  }

  fs.rmSync(pluginPath, { recursive: true, force: true });
  return result(true, c.green(`\nPlugin "${name}" removed\n`));
}

async function testPlugin(name) {
  const pluginPath = path.join(PLUGINS_DIR, name);
  if (!fs.existsSync(pluginPath)) {
    return result(false, c.red(`\nPlugin "${name}" not found\n`));
  }

  let output = c.bold(`\nTesting "${name}"...\n`);
  let errors = 0;

  const hasIndex = fs.existsSync(path.join(pluginPath, 'index.js'));
  const hasDSL = fs.existsSync(path.join(pluginPath, 'plugin.dsl'));
  const hasSPI = fs.existsSync(path.join(pluginPath, 'plugin.spi'));
  const hasConfig = fs.existsSync(path.join(pluginPath, 'config.json')) || fs.existsSync(path.join(pluginPath, 'plugin.json'));

  if (!hasIndex && !hasDSL && !hasSPI) {
    output += c.red('❌ Missing index.js, plugin.spi, or plugin.dsl\n');
    errors++;
  } else {
    const found = hasIndex ? 'index.js' : hasSPI ? 'plugin.spi' : 'plugin.dsl';
    output += c.green(`✅ Found ${found}\n`);
  }

  if (!hasConfig) {
    output += c.red('❌ Missing plugin.json\n');
    errors++;
  } else {
    output += c.green('✅ Found plugin.json\n');
  }

  if (fs.existsSync(path.join(pluginPath, 'package.json'))) {
    const pkg = readJson(path.join(pluginPath, 'package.json'));
    if (pkg) {
      if (pkg.name) output += c.green(`✅ Package: ${pkg.name}\n`);
      if (pkg.version) output += c.green(`✅ Version: ${pkg.version}\n`);
    }
  }

  if (hasIndex) {
    try {
      const mod = require(path.join(pluginPath, 'index.js'));
      output += c.green('✅ Plugin loads OK\n');
      if (mod.commands) output += c.green(`✅ ${Object.keys(mod.commands).length} command(s)\n`);
      if (mod.repl) output += c.green(`✅ ${Object.keys(mod.repl).length} REPL command(s)\n`);
      delete require.cache[require.resolve(path.join(pluginPath, 'index.js'))];
    } catch (err) {
      output += c.red(`❌ Load error: ${err.message}\n`);
      errors++;
    }
  }

  if (hasConfig) {
    const config = readJson(path.join(pluginPath, 'config.json'));
    if (config) {
      if (typeof config.enabled !== 'boolean') {
        output += c.yellow('⚠  config.enabled should be boolean\n');
      }
    } else {
      errors++;
    }
  }

  output += c.bold(`\n${errors === 0 ? '✅ All passed!' : `❌ ${errors} error(s)`}\n\n`);
  return result(errors === 0, output);
}

async function infoPlugin(name) {
  const pluginPath = path.join(PLUGINS_DIR, name);
  if (!fs.existsSync(pluginPath)) {
    return result(false, c.red(`\nPlugin "${name}" not found\n`));
  }

  const info = getPluginInfo(pluginPath);
  let output = c.bold(`\n📦 ${info.name}\n`);
  if (info.version) output += `  Version: ${c.cyan(info.version)}\n`;
  if (info.description) output += `  Description: ${info.description}\n`;
  if (info.author) output += `  Author: ${info.author}\n`;
  output += `  Status: ${info.enabled ? c.green('Enabled') : c.dim('Disabled')}\n`;
  if (info.commands?.length) output += `  Commands: ${c.cyan(info.commands.join(', '))}\n`;
  if (info.hooks?.length) output += `  Hooks: ${c.cyan(info.hooks.join(', '))}\n`;
  output += `  Path: ${c.dim(pluginPath)}\n\n`;
  return result(true, output);
}

async function updatePlugins() {
  const plugins = getInstalledPlugins();
  if (plugins.length === 0) {
    return result(true, c.yellow('\nNo plugins to update\n'));
  }

  let output = c.bold('\nUpdating plugins...\n');
  plugins.forEach(plugin => {
    const pluginPath = path.join(PLUGINS_DIR, plugin);
    const gitDir = path.join(pluginPath, '.git');

    if (fs.existsSync(gitDir)) {
      try {
        execFileSync('git', ['pull', '--ff-only'], { cwd: pluginPath, stdio: 'pipe' });
        output += c.green(`✅ ${plugin} updated\n`);
      } catch {
        output += c.yellow(`⚠  ${plugin} update failed\n`);
      }
    } else {
      output += c.dim(`⏭  ${plugin} (not a git repo, skipped)\n`);
    }
  });
  output += '\n';
  return result(true, output);
}

module.exports = {
  c,
  HOME,
  SPIRAL_DIR,
  PLUGINS_DIR,
  ensureDirs,
  getInstalledPlugins,
  readJson,
  getPluginInfo,
  parseGitHubSource,
  listPlugins,
  installPlugin,
  createPlugin,
  enablePlugin,
  disablePlugin,
  removePlugin,
  testPlugin,
  infoPlugin,
  updatePlugins
};
