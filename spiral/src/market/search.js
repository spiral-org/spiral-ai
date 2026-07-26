const { loadRegistry, searchPlugins, getPluginsByCategory, getTrending, getFeatured, getRecent, getCategories, getStats } = require('./registry');

async function browse(category) {
  if (category) {
    return getPluginsByCategory(category);
  }
  const registry = await loadRegistry();
  return Object.values(registry.plugins);
}

async function search(query) {
  return searchPlugins(query);
}

async function info(slug) {
  const { getPlugin } = require('./registry');
  return getPlugin(slug);
}

async function install(name) {
  const { getPlugin } = require('./registry');
  const plugin = await getPlugin(name);
  if (!plugin) return { success: false, message: `Plugin "${name}" not found in marketplace` };

  const { execSync } = require('child_process');
  const path = require('path');
  const fs = require('fs');

  const pluginsDir = path.join(process.cwd(), 'plugins');
  const pluginDir = path.join(pluginsDir, name);

  if (fs.existsSync(pluginDir)) {
    return { success: false, message: `Plugin "${name}" already installed` };
  }

  if (!plugin.repo) {
    return { success: false, message: `No repository URL for "${name}"` };
  }

  try {
    fs.mkdirSync(pluginsDir, { recursive: true });
    execSync(`git clone --depth 1 "${plugin.repo}" "${pluginDir}"`, { stdio: 'pipe' });
    const pkgPath = path.join(pluginDir, 'package.json');
    if (fs.existsSync(pkgPath)) {
      execSync('npm install --production', { cwd: pluginDir, stdio: 'pipe' });
    }
    return { success: true, message: `Installed "${name}" successfully` };
  } catch (e) {
    return { success: false, message: `Install failed: ${e.message}` };
  }
}

async function remove(name) {
  const fs = require('fs');
  const path = require('path');
  const pluginDir = path.join(process.cwd(), 'plugins', name);

  if (!fs.existsSync(pluginDir)) {
    return { success: false, message: `Plugin "${name}" not installed` };
  }

  try {
    fs.rmSync(pluginDir, { recursive: true, force: true });
    return { success: true, message: `Removed "${name}"` };
  } catch (e) {
    return { success: false, message: `Remove failed: ${e.message}` };
  }
}

async function listInstalled() {
  const fs = require('fs');
  const path = require('path');
  const pluginsDir = path.join(process.cwd(), 'plugins');

  if (!fs.existsSync(pluginsDir)) return [];

  const dirs = fs.readdirSync(pluginsDir).filter(d => {
    const p = path.join(pluginsDir, d);
    return fs.statSync(p).isDirectory();
  });

  const registry = await loadRegistry();
  const installed = [];

  for (const dir of dirs) {
    const pluginPath = path.join(pluginsDir, dir);
    const manifest = readManifest(pluginPath);
    const regData = registry.plugins[dir];
    installed.push({
      name: dir,
      version: manifest?.version || 'unknown',
      description: manifest?.description || regData?.description || '',
      installed: true,
      inMarketplace: !!regData,
      marketplaceVersion: regData?.version || null
    });
  }

  return installed;
}

function readManifest(pluginPath) {
  const fs = require('fs');
  const path = require('path');
  try {
    const data = fs.readFileSync(path.join(pluginPath, 'plugin.json'), 'utf-8');
    return JSON.parse(data);
  } catch {
    return null;
  }
}

async function checkCompatibility(name) {
  const { getPlugin } = require('./registry');
  const plugin = await getPlugin(name);
  if (!plugin) return { compatible: false, reason: 'Plugin not found' };

  const config = require('./registry').loadConfig();
  const spiralcordVersion = config.version || '2.6.0';

  if (plugin.compatibility?.spiralcord) {
    const range = plugin.compatibility.spiralcord;
    if (range.startsWith('>=')) {
      const min = range.replace('>= ', '');
      if (compareVersions(spiralcordVersion, min) < 0) {
        return { compatible: false, reason: `Requires spiralcord >= ${min}` };
      }
    }
  }

  return { compatible: true };
}

function compareVersions(a, b) {
  const pa = a.split('.').map(Number);
  const pb = b.split('.').map(Number);
  for (let i = 0; i < 3; i++) {
    if ((pa[i] || 0) > (pb[i] || 0)) return 1;
    if ((pa[i] || 0) < (pb[i] || 0)) return -1;
  }
  return 0;
}

module.exports = { browse, search, info, install, remove, listInstalled, checkCompatibility };
