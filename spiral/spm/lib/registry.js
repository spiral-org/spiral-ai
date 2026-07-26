const fs = require('fs');
const path = require('path');
const https = require('https');

const DEFAULT_REGISTRY_URL = 'https://raw.githubusercontent.com/isam-ahmed0/spiral-plugins/refs/heads/main/registry.txt';
const CACHE_DIR = path.join(process.env.HOME || process.env.USERPROFILE || '', '.spiralcord');
const CACHE_FILE = path.join(CACHE_DIR, 'registry-cache.txt');
const CACHE_TTL = 3600000;

function parseRegistry(text) {
  const map = {};
  for (const line of text.split('\n')) {
    const trimmed = line.trim();
    if (!trimmed || trimmed.startsWith('#')) continue;
    const colonIdx = trimmed.indexOf(':');
    if (colonIdx === -1) continue;
    const name = trimmed.slice(0, colonIdx).trim();
    const url = trimmed.slice(colonIdx + 1).trim();
    if (name && url) map[name] = url;
  }
  return map;
}

function fetchRegistry(url) {
  return new Promise((resolve, reject) => {
    https.get(url, (res) => {
      if (res.statusCode === 301 || res.statusCode === 302) {
        return fetchRegistry(res.headers.location).then(resolve).catch(reject);
      }
      if (res.statusCode !== 200) return reject(new Error(`HTTP ${res.statusCode}`));
      let data = '';
      res.on('data', chunk => data += chunk);
      res.on('end', () => resolve(data));
    }).on('error', reject);
  });
}

function loadConfigIfExists() {
  const configPath = path.join(process.cwd(), 'spiral.json');
  try {
    return JSON.parse(fs.readFileSync(configPath, 'utf-8'));
  } catch {
    return null;
  }
}

async function loadRegistry(registryUrl) {
  const url = registryUrl || DEFAULT_REGISTRY_URL;

  try {
    const stat = fs.statSync(CACHE_FILE);
    if (Date.now() - stat.mtimeMs < CACHE_TTL) {
      const cached = fs.readFileSync(CACHE_FILE, 'utf-8');
      return parseRegistry(cached);
    }
  } catch {}

  try {
    const text = await fetchRegistry(url);
    fs.mkdirSync(CACHE_DIR, { recursive: true });
    fs.writeFileSync(CACHE_FILE, text, 'utf-8');
    return parseRegistry(text);
  } catch {
    try {
      const cached = fs.readFileSync(CACHE_FILE, 'utf-8');
      return parseRegistry(cached);
    } catch {
      return {};
    }
  }
}

async function resolvePlugin(name, registryUrl) {
  const registry = await loadRegistry(registryUrl);
  return registry[name] || null;
}

function isPlainName(source) {
  return !source.includes('/') && !source.startsWith('http') && !source.startsWith('git@');
}

module.exports = { loadRegistry, resolvePlugin, parseRegistry, isPlainName, DEFAULT_REGISTRY_URL };
