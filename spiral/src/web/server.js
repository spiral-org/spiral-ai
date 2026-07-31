const http = require('http');
const express = require('express');
const session = require('express-session');
const fs = require('fs');
const path = require('path');
const { Logger } = require('../logger');
const { WebSocketServer } = require('ws');

const DISCORD_API = 'https://discord.com/api/v10';

class FileSessionStore extends session.Store {
  constructor(file) {
    super();
    this.file = file;
    this.sessions = {};
    this._load();
  }

  _load() {
    try {
      if (fs.existsSync(this.file)) {
        this.sessions = JSON.parse(fs.readFileSync(this.file, 'utf-8'));
      }
    } catch {
      this.sessions = {};
    }
  }

  _save() {
    try {
      const dir = path.dirname(this.file);
      if (!fs.existsSync(dir)) fs.mkdirSync(dir, { recursive: true });
      fs.writeFileSync(this.file, JSON.stringify(this.sessions, null, 2));
    } catch {}
  }

  get(sid, cb) {
    cb(null, this.sessions[sid] || null);
  }

  set(sid, sess, cb) {
    this.sessions[sid] = sess;
    this._save();
    if (cb) cb(null);
  }

  destroy(sid, cb) {
    delete this.sessions[sid];
    this._save();
    if (cb) cb(null);
  }

  touch(sid, sess, cb) {
    if (cb) cb(null);
  }
}

class SpiralWeb {
  constructor(runtime, config = {}) {
    this.runtime = runtime;
    this.config = config || {};
    this.logger = runtime?.logger?.child('web') || new Logger({ level: 'info' });
    this.app = express();
    this.server = http.createServer(this.app);
    this.port = this.config.web?.port || process.env.PORT || 3000;

    this.clientId = this.config.clientId || process.env.DISCORD_CLIENT_ID || '';
    this.clientSecret = this.config.web?.clientSecret || process.env.DISCORD_CLIENT_SECRET || '';
    this.sessionSecret = this.config.web?.sessionSecret || process.env.SESSION_SECRET || 'spiral-default-secret';
    this.callbackUrl = this.config.web?.callbackUrl || `http://localhost:${this.port}/auth/callback`;

    this._sanitizeCache = new Map();
    this._reloading = false;
    this.repl = null;
    this._reloadListeners = [];

    this.repl = this._createRepl();
    this._setupMiddleware();
    this._setupRoutes();
    this._setupWebSocket();
  }

  onReload(fn) {
    if (typeof fn === 'function') this._reloadListeners.push(fn);
  }

  _createRepl() {
    if (!this.runtime) return null;
    try {
      const { SpiralRepl } = require('../repl');
      return new SpiralRepl(this.runtime, this.logger);
    } catch (error) {
      this.logger.warn('web', 'Console not available:', error.message);
      return null;
    }
  }

  _getOwnerId() {
    if (this.config.ownerId) return this.config.ownerId;
    try {
      return this.runtime?.client?.application?.owner?.id || null;
    } catch {
      return null;
    }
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

  _getAuthFile() {
    return path.join(process.cwd(), 'web-auth.json');
  }

  _setupMiddleware() {
    this.app.use(express.json({ limit: '1mb' }));

    this.app.use((req, res, next) => {
      res.setHeader('X-Content-Type-Options', 'nosniff');
      res.setHeader('X-Frame-Options', 'DENY');
      res.setHeader('X-XSS-Protection', '1; mode=block');
      next();
    });

    this.sessionStore = new FileSessionStore(this._getAuthFile());
    this.app.use(session({
      secret: this.sessionSecret,
      resave: false,
      saveUninitialized: false,
      store: this.sessionStore,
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
        if (!user.id) throw new Error('Failed to fetch user');

        const ownerId = this._getOwnerId();
        if (ownerId && user.id !== ownerId) {
          this.logger.warn('web', `Login blocked for non-owner ${user.username} (${user.id})`);
          return res.redirect('/?error=not_owner');
        }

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

    // All other /api routes require authentication
    this.app.use('/api', (req, res, next) => this._requireAuth(req, res, next));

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

    this.app.post('/api/reload', async (req, res) => {
      try {
        if (!this.runtime) {
          return res.status(400).json({ error: 'No bot runtime running in this process. Use "spiral run" and reload from the terminal.' });
        }
        await this._reload();
        res.json({ ok: true });
      } catch (error) {
        res.status(500).json({ error: this._sanitizeError(error) });
      }
    });

    // Console (uses the same REPL as the terminal)
    this.app.get('/api/console/stream', (req, res) => {
      if (!this.repl) {
        return res.status(400).json({ error: 'Console not available (bot not running).' });
      }
      res.setHeader('Content-Type', 'text/event-stream');
      res.setHeader('Cache-Control', 'no-cache');
      res.setHeader('Connection', 'keep-alive');
      res.flushHeaders();

      const send = (data) => {
        if (res.writableEnded) return;
        res.write(`data: ${JSON.stringify({ output: data })}\n\n`);
      };

      const off = this.repl.onOutput(send);
      req.on('close', () => off());
    });

    this.app.post('/api/console/exec', (req, res) => {
      if (!this.repl) {
        return res.status(400).json({ error: 'Console not available (bot not running).' });
      }
      const { code } = req.body;
      if (typeof code !== 'string' || !code.trim()) {
        return res.status(400).json({ error: 'code is required' });
      }
      this.repl.exec(code);
      res.json({ ok: true });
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

    this.app.post('/api/plugins/install', async (req, res) => {
      try {
        const { source } = req.body;
        if (typeof source !== 'string' || !source.trim()) {
          return res.status(400).json({ error: 'source is required (user/repo or GitHub URL)' });
        }
        const spm = require('../../spm/lib/commands');
        const result = await spm.installPlugin(source.trim());
        const message = String(result.message || '')
          .replace(/\x1b\[[0-9;]*m/g, '')
          .replace(/\n{3,}/g, '\n\n')
          .trim();
        res.json({ ok: result.success, message });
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

    // Plugin Market — available plugins from registry
    this.app.get('/api/market', async (req, res) => {
      try {
        const registry = require('../../spm/lib/registry');
        const commands = require('../../spm/lib/commands');

        const reg = await registry.loadRegistry();
        const installed = commands.getInstalledPlugins();

        const plugins = Object.entries(reg).map(([name, url]) => {
          const isInstalled = installed.includes(name);
          const info = isInstalled ? commands.getPluginInfo(path.join(commands.PLUGINS_DIR, name)) : null;
          return { name, url, installed: isInstalled, ...(info || {}) };
        });

        res.json({ plugins });
      } catch (error) {
        res.status(500).json({ error: this._sanitizeError(error) });
      }
    });

    this.app.post('/api/market/install', async (req, res) => {
      try {
        const { slug } = req.body;
        if (typeof slug !== 'string' || !slug.trim()) {
          return res.status(400).json({ error: 'slug is required' });
        }
        const commands = require('../../spm/lib/commands');
        const result = await commands.installPlugin(slug.trim());
        const message = String(result.message || '')
          .replace(/\x1b\[[0-9;]*m/g, '')
          .replace(/\n{3,}/g, '\n\n')
          .trim();
        res.json({ ok: result.success, message });
      } catch (error) {
        res.status(500).json({ error: this._sanitizeError(error) });
      }
    });

    this.app.post('/api/market/remove', async (req, res) => {
      try {
        const { slug } = req.body;
        if (typeof slug !== 'string' || !slug.trim()) {
          return res.status(400).json({ error: 'slug is required' });
        }
        const commands = require('../../spm/lib/commands');
        const result = await commands.removePlugin(slug.trim());
        const message = String(result.message || '')
          .replace(/\x1b\[[0-9;]*m/g, '')
          .replace(/\n{3,}/g, '\n\n')
          .trim();
        res.json({ ok: result.success, message });
      } catch (error) {
        res.status(500).json({ error: this._sanitizeError(error) });
      }
    });

    // Guilds
    this.app.get('/api/guilds', (req, res) => {
      const botGuilds = new Set();
      if (this.runtime?.client?.guilds) {
        for (const [, g] of this.runtime.client.guilds.cache) {
          botGuilds.add(g.id);
        }
      }

      const guilds = (req.session?.guilds || []).map(g => ({
        id: g.id,
        name: g.name,
        icon: g.icon,
        owner: g.owner,
        permissions: g.permissions,
        memberCount: g.approximate_member_count || 0,
        botPresent: botGuilds.has(g.id)
      }));

      const inviteUrl = this.clientId
        ? `https://discord.com/oauth2/authorize?client_id=${this.clientId}&scope=bot&permissions=8`
        : null;

      res.json({ guilds, inviteUrl });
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

  async _reload() {
    if (this._reloading) throw new Error('A reload is already in progress');
    this._reloading = true;
    try {
      this.logger.info('web', 'Bot reload requested via dashboard');
      const oldRuntime = this.runtime;
      if (oldRuntime) {
        try { await oldRuntime.stop(); } catch {}
      }

      this._clearSpiralCache();

      const freshConfig = this._readConfig();
      if (freshConfig && typeof freshConfig === 'object') this.config = freshConfig;

      const SpiralRuntime = require('../runtime');
      const runtime = new SpiralRuntime(this.config);
      await runtime.start();
      this.runtime = runtime;

      if (this.repl) {
        this.repl.updateRuntime(runtime);
      }
      for (const fn of this._reloadListeners) {
        try { fn(runtime); } catch {}
      }
      this.logger.info('web', 'Bot reloaded successfully');
    } finally {
      this._reloading = false;
    }
  }

  _clearSpiralCache() {
    const spiralRoot = path.resolve(__dirname, '..', '..');
    for (const key of Object.keys(require.cache)) {
      if (key.startsWith(spiralRoot + path.sep) && !key.includes('node_modules')) {
        delete require.cache[key];
      }
    }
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

  _setupWebSocket() {
    this.wss = new WebSocketServer({ noServer: true });

    this.server.on('upgrade', (request, socket, head) => {
      const url = new URL(request.url, `http://${request.headers.host}`);
      if (url.pathname !== '/ws/console') { socket.destroy(); return; }

      const cookie = request.headers.cookie || '';
      const match = cookie.match(/connect\.sid=([^;]+)/);
      if (!match) { socket.write('HTTP/1.1 401 Unauthorized\r\n\r\n'); socket.destroy(); return; }

      let sid = match[1];
      if (sid.startsWith('s:')) { sid = sid.slice(2); const i = sid.indexOf('.'); if (i !== -1) sid = sid.slice(0, i); }

      const sess = this.sessionStore.sessions[sid];
      if (!sess || !sess.user) { socket.write('HTTP/1.1 401 Unauthorized\r\n\r\n'); socket.destroy(); return; }

      this.wss.handleUpgrade(request, socket, head, (ws) => {
        this.wss.emit('connection', ws, request);
      });
    });

    this.wss.on('connection', (ws) => {
      if (!this.runtime) { ws.close(1011, 'Bot not running'); return; }

      const { SpiralRepl } = require('../repl');
      const repl = new SpiralRepl(this.runtime, this.logger);

      repl.onOutput((data) => { if (ws.readyState === 1) ws.send(data); });

      ws.on('message', (data) => { repl.exec(data.toString()); });
      ws.on('close', () => { repl.close(); });
    });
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
    if (this.repl) {
      try { this.repl.close(); } catch {}
    }
    this.server.close(callback);
  }
}

module.exports = SpiralWeb;
