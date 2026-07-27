const fs = require('fs');
const path = require('path');
const https = require('https');

const DEFAULT_REGISTRY_URL = 'https://raw.githubusercontent.com/isam-ahmed0/spiral-plugins/refs/heads/main/registry.json';
const FALLBACK_REGISTRY_URL = 'https://raw.githubusercontent.com/isam-ahmed0/spiral-plugins/refs/heads/main/registry.txt';
const CACHE_DIR = path.join(process.env.HOME || process.env.USERPROFILE || '', '.spiralcord', 'cache');
const REGISTRY_CACHE = path.join(CACHE_DIR, 'registry.json');
const REGISTRY_META = path.join(CACHE_DIR, 'registry.json.meta');
const CACHE_TTL = 3600000;

function loadConfig() {
  const configPath = path.join(process.cwd(), 'spiral.json');
  try {
    return JSON.parse(fs.readFileSync(configPath, 'utf-8'));
  } catch {
    return {};
  }
}

function fetchURL(url) {
  return new Promise((resolve, reject) => {
    const req = https.get(url, { headers: { 'User-Agent': 'SpiralCord-Marketplace/1.0' } }, (res) => {
      if (res.statusCode === 301 || res.statusCode === 302) {
        return fetchURL(res.headers.location).then(resolve).catch(reject);
      }
      if (res.statusCode !== 200) return reject(new Error(`HTTP ${res.statusCode}`));
      let data = '';
      res.on('data', chunk => data += chunk);
      res.on('end', () => resolve(data));
    });
    req.on('error', reject);
    req.setTimeout(10000, () => { req.destroy(); reject(new Error('Timeout')); });
  });
}

function parseRegistryJSON(text) {
  try {
    const data = JSON.parse(text);
    if (data.plugins && Array.isArray(data.plugins)) {
      const map = {};
      for (const p of data.plugins) {
        map[p.slug || p.name] = {
          name: p.name,
          slug: p.slug || p.name,
          description: p.description || '',
          author: p.author || '',
          repo: p.repo || p.url || '',
          category: p.category || 'utility',
          tags: p.tags || [],
          license: p.license || 'MIT',
          version: p.version || '1.0.0',
          downloads: p.downloads || 0,
          rating: p.rating || 0,
          ratings_count: p.ratings_count || 0,
          verified: p.verified || false,
          updated: p.updated || null,
          compatibility: p.compatibility || {},
          dependencies: p.dependencies || [],
          optional: p.optional || [],
          type: p.type || 'javascript',
          commands: p.commands || [],
          icon: p.icon || null
        };
      }
      return { version: data.version || '1.0.0', plugins: map };
    }
    return parseRegistryTXT(text);
  } catch {
    return parseRegistryTXT(text);
  }
}

function parseRegistryTXT(text) {
  const map = {};
  for (const line of text.split('\n')) {
    const trimmed = line.trim();
    if (!trimmed || trimmed.startsWith('#')) continue;
    const colonIdx = trimmed.indexOf(':');
    if (colonIdx === -1) continue;
    const name = trimmed.slice(0, colonIdx).trim();
    const url = trimmed.slice(colonIdx + 1).trim();
    if (name && url) {
      map[name] = {
        name,
        slug: name,
        repo: url,
        description: '',
        author: '',
        category: 'utility',
        tags: [],
        license: 'MIT',
        version: '1.0.0',
        downloads: 0,
        rating: 0,
        ratings_count: 0,
        verified: false,
        updated: null,
        compatibility: {},
        dependencies: [],
        optional: [],
        type: 'javascript',
        commands: [],
        icon: null
      };
    }
  }
  return { version: '1.0.0', plugins: map };
}

function readCache() {
  try {
    const meta = JSON.parse(fs.readFileSync(REGISTRY_META, 'utf-8'));
    if (Date.now() - meta.timestamp < (meta.ttl || CACHE_TTL)) {
      const data = JSON.parse(fs.readFileSync(REGISTRY_CACHE, 'utf-8'));
      return data;
    }
  } catch {}
  return null;
}

function writeCache(data) {
  try {
    fs.mkdirSync(CACHE_DIR, { recursive: true });
    fs.writeFileSync(REGISTRY_CACHE, JSON.stringify(data, null, 2), 'utf-8');
    fs.writeFileSync(REGISTRY_META, JSON.stringify({ timestamp: Date.now(), ttl: CACHE_TTL }), 'utf-8');
  } catch {}
}

async function loadRegistry(options = {}) {
  const config = loadConfig();
  const url = options.url || config.registryUrl || DEFAULT_REGISTRY_URL;
  const force = options.force || false;

  if (!force) {
    const cached = readCache();
    if (cached) return cached;
  }

  try {
    const text = await fetchURL(url);
    const data = parseRegistryJSON(text);
    writeCache(data);
    return data;
  } catch {
    try {
      const text = await fetchURL(FALLBACK_REGISTRY_URL);
      const data = parseRegistryJSON(text);
      writeCache(data);
      return data;
    } catch {
      const cached = readCache();
      if (cached) return cached;
      return { version: '1.0.0', plugins: {} };
    }
  }
}

async function getPlugin(slug) {
  const registry = await loadRegistry();
  return registry.plugins[slug] || null;
}

async function searchPlugins(query) {
  const registry = await loadRegistry();
  const q = query.toLowerCase();
  return Object.values(registry.plugins).filter(p =>
    p.name.toLowerCase().includes(q) ||
    p.description.toLowerCase().includes(q) ||
    p.tags.some(t => t.toLowerCase().includes(q)) ||
    p.category.toLowerCase().includes(q) ||
    p.author.toLowerCase().includes(q)
  );
}

async function getPluginsByCategory(category) {
  const registry = await loadRegistry();
  return Object.values(registry.plugins).filter(p =>
    p.category.toLowerCase() === category.toLowerCase()
  );
}

async function getTrending() {
  const registry = await loadRegistry();
  return Object.values(registry.plugins)
    .sort((a, b) => b.downloads - a.downloads)
    .slice(0, 20);
}

async function getFeatured() {
  const registry = await loadRegistry();
  return Object.values(registry.plugins)
    .filter(p => p.verified)
    .sort((a, b) => b.rating - a.rating)
    .slice(0, 5);
}

async function getRecent() {
  const registry = await loadRegistry();
  return Object.values(registry.plugins)
    .filter(p => p.updated)
    .sort((a, b) => new Date(b.updated) - new Date(a.updated))
    .slice(0, 10);
}

async function getCategories() {
  const registry = await loadRegistry();
  const cats = {};
  for (const p of Object.values(registry.plugins)) {
    cats[p.category] = (cats[p.category] || 0) + 1;
  }
  return cats;
}

async function getStats() {
  const registry = await loadRegistry();
  const plugins = Object.values(registry.plugins);
  return {
    total: plugins.length,
    totalDownloads: plugins.reduce((s, p) => s + p.downloads, 0),
    avgRating: plugins.length ? (plugins.reduce((s, p) => s + p.rating, 0) / plugins.length).toFixed(1) : '0.0',
    categories: Object.keys(await getCategories()).length,
    verified: plugins.filter(p => p.verified).length
  };
}

async function ratePlugin(slug, rating) {
  const registry = await loadRegistry();
  const plugin = registry.plugins[slug];
  if (!plugin) return false;
  const num = parseInt(rating, 10);
  if (isNaN(num) || num < 1 || num > 5) return false;
  const newCount = (plugin.ratings_count || 0) + 1;
  plugin.rating = ((plugin.rating || 0) * (plugin.ratings_count || 0) + num) / newCount;
  plugin.ratings_count = newCount;
  writeCache(registry);
  return true;
}

async function updateDownloadCount(slug) {
  const registry = await loadRegistry();
  const plugin = registry.plugins[slug];
  if (!plugin) return false;
  plugin.downloads = (plugin.downloads || 0) + 1;
  writeCache(registry);
  return true;
}

module.exports = {
  loadRegistry, getPlugin, searchPlugins, getPluginsByCategory,
  getTrending, getFeatured, getRecent, getCategories, getStats,
  ratePlugin, updateDownloadCount,
  DEFAULT_REGISTRY_URL
};
