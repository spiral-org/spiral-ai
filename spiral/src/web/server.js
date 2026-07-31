const http = require('http');
const express = require('express');
const session = require('express-session');
const fs = require('fs');
const path = require('path');
const { Logger } = require('../logger');

const DISCORD_API = 'https://discord.com/api/v10';

class SpiralWeb {
  constructor(runtime, config = {}) {
    this.runtime = runtime;
    this.logger = runtime?.logger?.child('web') || new Logger({ level: 'info' });
    this.app = express();
    this.server = http.createServer(this.app);
    this.port = config.port || process.env.PORT || 3000;

    this.clientId = config.clientId || process.env.DISCORD_CLIENT_ID || '';
    this.clientSecret = config.clientSecret || process.env.DISCORD_CLIENT_SECRET || '';
    this.sessionSecret = config.sessionSecret || process.env.SESSION_SECRET || 'spiral-default-secret';
    this.callbackUrl = config.callbackUrl || `http://localhost:${this.port}/auth/callback`;

    this._sanitizeCache = new Map();
    this._setupMiddleware();
    this._setupRoutes();
  }

  _sanitizeName(name) {
    if (!name || typeof name !== 'string') return null;
    if (this._sanitizeCache.has(name)) return this._sanitizeCache.get(name);
    const sanitized = name.replace(/[^a-zA-Z0-9_-]/g, '');
    const valid = sanitized !== name || sanitized.length === 0 || sanitized.length > 100 ? null : sanitized;
    this._sanitizeCache.set(name, valid);
    return valid;
  }

  _sanitizeError(error) {
    const msg = error.message || String(error);
    return msg.replace(/\/[^\s:]+/g, '[path]');
  }

  _getConfigPath() {
    return path.join(process.cwd(), 'spiral.json');
  }

  _readConfig() {
    const p = this._getConfigPath();
    if (!fs.existsSync(p)) return {};
    return JSON.parse(fs.readFileSync(p, 'utf-8'));
  }

  _writeConfig(config) {
    fs.writeFileSync(this._getConfigPath(), JSON.stringify(config, null, 2));
  }

  _setupMiddleware() {
    this.app.use(express.json({ limit: '1mb' }));

    this.app.use((req, res, next) => {
      res.setHeader('X-Content-Type-Options', 'nosniff');
      res.setHeader('X-Frame-Options', 'DENY');
      res.setHeader('X-XSS-Protection', '1; mode=block');
      next();
    });

    this.app.use(session({
      secret: this.sessionSecret,
      resave: false,
      saveUninitialized: false,
      cookie: { maxAge: 7 * 24 * 60 * 60 * 1000 }
    }));

    this.app.use((req, res, next) => {
      req.user = req.session?.user || null;
      next();
    });
  }

  _requireAuth(req, res, next) {
    if (!req.user) {
      return res.status(401).json({ error: 'Not authenticated' });
    }
    next();
  }

  _setupRoutes() {
    // Auth routes
    this.app.get('/auth/login', (req, res) => {
      if (!this.clientId || !this.clientSecret) {
        return res.status(500).json({ error: 'Discord OAuth2 not configured. Set clientSecret in spiral.json.' });
      }
      const url = new URL('https://discord.com/api/oauth2/authorize');
      url.searchParams.set('client_id', this.clientId);
      url.searchParams.set('redirect_uri', this.callbackUrl);
      url.searchParams.set('response_type', 'code');
      url.searchParams.set('scope', 'identify guilds');
      res.redirect(url.toString());
    });

    this.app.get('/auth/callback', async (req, res) => {
      const { code } = req.query;
      if (!code) return res.redirect('/');

      try {
        const tokenRes = await fetch(`${DISCORD_API}/oauth2/token`, {
          method: 'POST',
          headers: { 'Content-Type': 'application/x-www-form-urlencoded' },
          body: new URLSearchParams({
            client_id: this.clientId,
            client_secret: this.clientSecret,
            grant_type: 'authorization_code',
            code,
            redirect_uri: this.callbackUrl
          })
        });
        const tokenData = await tokenRes.json();
        if (tokenData.error) throw new Error(tokenData.error_description || tokenData.error);

        const userRes = await fetch(`${DISCORD_API}/users/@me`, {
          headers: { Authorization: `Bearer ${tokenData.access_token}` }
        });
        const user = await userRes.json();

        const guildsRes = await fetch(`${DISCORD_API}/users/@me/guilds`, {
          headers: { Authorization: `Bearer ${tokenData.access_token}` }
        });
        const guilds = await guildsRes.json();

        req.session.user = user;
        req.session.guilds = Array.isArray(guilds) ? guilds : [];
        req.session.accessToken = tokenData.access_token;
        res.redirect('/');
      } catch (err) {
        this.logger.error('web', 'OAuth callback error:', err.message);
        res.redirect('/?error=auth_failed');
      }
    });

    this.app.get('/auth/logout', (req, res) => {
      req.session.destroy(() => res.redirect('/'));
    });

    this.app.get('/api/me', (req, res) => {
      if (!req.user) return res.json({ user: null });
      res.json({ user: req.user });
    });

    // Bot status
    this.app.get('/api/stats', (req, res) => {
      const running = this.runtime?.client?.isReady() || false;
      const uptimeMs = this.runtime?.client?.uptime || 0;
      const hours = Math.floor(uptimeMs / 3600000);
      const mins = Math.floor((uptimeMs % 3600000) / 60000);
      const uptime = running ? `${hours}h ${mins}m` : '--';

      let guildCount = 0;
      let pluginCount = 0;
      let botName = '--';
      let botId = '--';

      if (running) {
        guildCount = this.runtime.client.guilds.cache.size;
        botName = this.runtime.client.user?.tag || '--';
        botId = this.runtime.client.user?.id || '--';
      }
      if (this.runtime?.pluginManager) {
        pluginCount = this.runtime.pluginManager.plugins?.size || 0;
      }

      res.json({ running, uptime, guildCount, pluginCount, botName, botId });
    });

    this.app.post('/api/restart', (req, res) => {
      this.logger.info('web', 'Bot restart requested via dashboard');
      res.json({ ok: true });
      setTimeout(() => process.exit(0), 500);
    });

    // Config
    this.app.get('/api/config', (req, res) => {
      try {
        const configPath = this._getConfigPath();
        const text = fs.existsSync(configPath) ? fs.readFileSync(configPath, 'utf-8') : '{}';
        res.json({ text });
      } catch (error) {
        res.status(500).json({ error: this._sanitizeError(error) });
      }
    });

    this.app.put('/api/config', (req, res) => {
      try {
        const { text } = req.body;
        if (typeof text !== 'string') {
          return res.status(400).json({ error: 'text must be a string' });
        }
        JSON.parse(text);
        this._writeConfig(JSON.parse(text));
        res.json({ ok: true });
      } catch (error) {
        res.status(400).json({ error: this._sanitizeError(error) });
      }
    });

    // Plugins
    this.app.get('/api/plugins', (req, res) => {
      try {
        const pluginsDir = path.join(process.cwd(), 'plugins');
        const plugins = [];

        if (fs.existsSync(pluginsDir)) {
          const entries = fs.readdirSync(pluginsDir, { withFileTypes: true });
          for (const entry of entries) {
            if (!entry.isDirectory() || entry.name.startsWith('.')) continue;
            const pluginPath = path.join(pluginsDir, entry.name);
            const manifestPath = path.join(pluginPath, 'plugin.json');

            let manifest = {};
            if (fs.existsSync(manifestPath)) {
              manifest = JSON.parse(fs.readFileSync(manifestPath, 'utf-8'));
            }

            const files = fs.readdirSync(pluginPath).filter(f => !f.startsWith('.'));

            plugins.push({
              name: manifest.name || entry.name,
              desc: manifest.desc || manifest.description || '',
              type: manifest.type || 'js',
              enabled: manifest.enabled !== false,
              files
            });
          }
        }

        res.json(plugins);
      } catch (error) {
        res.status(500).json({ error: this._sanitizeError(error) });
      }
    });

    this.app.get('/api/plugins/:name', (req, res) => {
      try {
        const name = this._sanitizeName(req.params.name);
        if (!name) return res.status(400).json({ error: 'Invalid plugin name' });

        const pluginPath = path.join(process.cwd(), 'plugins', name);
        if (!fs.existsSync(pluginPath)) {
          return res.status(404).json({ error: 'Plugin not found' });
        }

        let manifest = {};
        const manifestPath = path.join(pluginPath, 'plugin.json');
        if (fs.existsSync(manifestPath)) {
          manifest = JSON.parse(fs.readFileSync(manifestPath, 'utf-8'));
        }

        const files = fs.readdirSync(pluginPath).filter(f => !f.startsWith('.'));

        res.json({
          name: manifest.name || name,
          desc: manifest.desc || manifest.description || '',
          type: manifest.type || 'js',
          enabled: manifest.enabled !== false,
          files
        });
      } catch (error) {
        res.status(500).json({ error: this._sanitizeError(error) });
      }
    });

    this.app.post('/api/plugins', (req, res) => {
      try {
        const { name, type } = req.body;
        const sanitizedName = this._sanitizeName(name);
        if (!sanitizedName) return res.status(400).json({ error: 'Invalid plugin name' });

        const pluginPath = path.join(process.cwd(), 'plugins', sanitizedName);
        if (fs.existsSync(pluginPath)) {
          return res.status(409).json({ error: 'Plugin already exists' });
        }

        fs.mkdirSync(pluginPath, { recursive: true });

        const manifest = {
          name: sanitizedName,
          desc: '',
          type: type || 'js',
          enabled: true,
          version: '1.0.0',
          author: ''
        };
        fs.writeFileSync(path.join(pluginPath, 'plugin.json'), JSON.stringify(manifest, null, 2));

        const ext = type === 'spi' ? '.spi' : type === 'dsl' ? '.dsl' : '.js';
        fs.writeFileSync(path.join(pluginPath, `index${ext}`), '');

        res.json({ ok: true });
      } catch (error) {
        res.status(500).json({ error: this._sanitizeError(error) });
      }
    });

    this.app.get('/api/plugins/:name/config', (req, res) => {
      try {
        const name = this._sanitizeName(req.params.name);
        if (!name) return res.status(400).json({ error: 'Invalid plugin name' });

        const configPath = path.join(process.cwd(), 'plugins', name, 'config.json');
        const text = fs.existsSync(configPath) ? fs.readFileSync(configPath, 'utf-8') : '{}';
        res.json({ text });
      } catch (error) {
        res.status(500).json({ error: this._sanitizeError(error) });
      }
    });

    this.app.put('/api/plugins/:name/config', (req, res) => {
      try {
        const name = this._sanitizeName(req.params.name);
        if (!name) return res.status(400).json({ error: 'Invalid plugin name' });

        const { text } = req.body;
        if (typeof text !== 'string') {
          return res.status(400).json({ error: 'text must be a string' });
        }

        const pluginPath = path.join(process.cwd(), 'plugins', name);
        if (!fs.existsSync(pluginPath)) {
          return res.status(404).json({ error: 'Plugin not found' });
        }

        JSON.parse(text);
        fs.writeFileSync(path.join(pluginPath, 'config.json'), text);
        res.json({ ok: true });
      } catch (error) {
        res.status(400).json({ error: this._sanitizeError(error) });
      }
    });

    // Plugin file operations
    this.app.get('/api/plugins/:name/files/:file', (req, res) => {
      try {
        const name = this._sanitizeName(req.params.name);
        const file = this._sanitizeName(req.params.file);
        if (!name || !file) return res.status(400).json({ error: 'Invalid name' });

        const filePath = path.join(process.cwd(), 'plugins', name, file);
        if (!fs.existsSync(filePath)) {
          return res.status(404).json({ error: 'File not found' });
        }

        const content = fs.readFileSync(filePath, 'utf-8');
        res.json({ content });
      } catch (error) {
        res.status(500).json({ error: this._sanitizeError(error) });
      }
    });

    this.app.put('/api/plugins/:name/files/:file', (req, res) => {
      try {
        const name = this._sanitizeName(req.params.name);
        const file = this._sanitizeName(req.params.file);
        if (!name || !file) return res.status(400).json({ error: 'Invalid name' });

        const pluginPath = path.join(process.cwd(), 'plugins', name);
        if (!fs.existsSync(pluginPath)) {
          return res.status(404).json({ error: 'Plugin not found' });
        }

        const { content } = req.body;
        if (typeof content !== 'string') {
          return res.status(400).json({ error: 'content must be a string' });
        }

        fs.writeFileSync(path.join(pluginPath, file), content);
        res.json({ ok: true });
      } catch (error) {
        res.status(500).json({ error: this._sanitizeError(error) });
      }
    });

    this.app.delete('/api/plugins/:name/files/:file', (req, res) => {
      try {
        const name = this._sanitizeName(req.params.name);
        const file = this._sanitizeName(req.params.file);
        if (!name || !file) return res.status(400).json({ error: 'Invalid name' });

        const filePath = path.join(process.cwd(), 'plugins', name, file);
        if (!fs.existsSync(filePath)) {
          return res.status(404).json({ error: 'File not found' });
        }

        fs.unlinkSync(filePath);
        res.json({ ok: true });
      } catch (error) {
        res.status(500).json({ error: this._sanitizeError(error) });
      }
    });

    // Guilds
    this.app.get('/api/guilds', (req, res) => {
      if (!req.session?.guilds) {
        return res.json({ guilds: [] });
      }

      const botGuilds = new Set();
      if (this.runtime?.client?.guilds) {
        for (const [, g] of this.runtime.client.guilds.cache) {
          botGuilds.add(g.id);
        }
      }

      const guilds = req.session.guilds
        .filter(g => botGuilds.has(g.id))
        .map(g => ({
          id: g.id,
          name: g.name,
          icon: g.icon,
          owner: g.owner,
          permissions: g.permissions,
          memberCount: g.approximate_member_count || 0
        }));

      res.json({ guilds });
    });

    // Logs
    this.app.get('/api/logs', (req, res) => {
      const logPath = path.join(process.cwd(), 'logs', 'spiral.log');
      if (!fs.existsSync(logPath)) {
        return res.json({ lines: [] });
      }

      try {
        let content = fs.readFileSync(logPath, 'utf-8');
        const lines = content.split('\n').filter(Boolean).slice(-200);
        const parsed = lines.map(line => {
          const match = line.match(/^\d{4}-\d{2}-\d{2}T\d{2}:\d{2}:\d{2}\.\d+Z \[(\w+)\] (.+)$/);
          if (match) {
            return { time: line.substring(0, 24), level: match[1].toUpperCase(), message: match[2] };
          }
          return { time: '', level: 'INFO', message: line };
        });
        res.json({ lines: parsed });
      } catch {
        res.json({ lines: [] });
      }
    });

    // Static assets from Vue build (bundled with spiral-web package)
    this.app.use(express.static(this._resolvePublicDir()));

    // SPA fallback
    this.app.get('*', (req, res) => {
      const indexPath = path.join(this._resolvePublicDir(), 'index.html');
      if (fs.existsSync(indexPath)) {
        res.sendFile(indexPath);
      } else {
        res.status(404).json({ error: 'Frontend not built. Run: cd spiral-web && npm run build' });
      }
    });
  }

  _resolvePublicDir() {
    try {
      const spiralWebPkg = require.resolve('spiral-web/package.json');
      const pkgDir = path.dirname(spiralWebPkg);
      const dir = path.join(pkgDir, 'public');
      if (fs.existsSync(path.join(dir, 'index.html'))) return dir;
    } catch {}
    const workspaceDir = path.join(__dirname, '..', '..', '..', 'spiral-web', 'public');
    if (fs.existsSync(path.join(workspaceDir, 'index.html'))) return workspaceDir;
    const localDir = path.join(__dirname, '..', '..', 'public');
    if (fs.existsSync(path.join(localDir, 'index.html'))) return localDir;
    return path.join(process.cwd(), 'public');
  }

  start() {
    this.server.on('error', (error) => {
      if (error.code === 'EADDRINUSE') {
        this.logger.error('web', `Port ${this.port} is already in use`);
      } else {
        this.logger.error('web', 'Server error:', error.message);
      }
    });

    this.server.listen(this.port, () => {
      this.logger.info('web', `Spiral Dashboard running at http://localhost:${this.port}`);
    });
  }

  stop(callback) {
    this.server.close(callback);
  }
}

module.exports = SpiralWeb;
