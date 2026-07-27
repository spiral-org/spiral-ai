const http = require('http');
const express = require('express');
const fs = require('fs');
const path = require('path');
const { Logger } = require('../logger');

class SpiralWeb {
  constructor(runtime) {
    this.runtime = runtime;
    this.logger = runtime?.logger?.child('web') || new Logger({ level: 'info' });
    this.app = express();
    this.server = http.createServer(this.app);
    this.port = process.env.PORT || 3000;
    this.apiKey = process.env.SPIRAL_WEB_KEY || null;

    this.app.use(express.json({ limit: '1mb' }));

    this.app.use((req, res, next) => {
      res.setHeader('X-Content-Type-Options', 'nosniff');
      res.setHeader('X-Frame-Options', 'DENY');
      res.setHeader('X-XSS-Protection', '1; mode=block');
      next();
    });

    if (this.apiKey) {
      this.app.use('/api', (req, res, next) => {
        const key = req.headers['x-api-key'] || req.query.key;
        if (key !== this.apiKey) {
          return res.status(401).json({ success: false, error: 'Unauthorized' });
        }
        next();
      });
    }

    this.app.use(express.static(path.join(__dirname, 'public')));

    this.setupRoutes();
  }

  _sanitizeName(name) {
    if (!name || typeof name !== 'string') return null;
    const sanitized = name.replace(/[^a-zA-Z0-9_-]/g, '');
    if (sanitized !== name || sanitized.length === 0 || sanitized.length > 100) return null;
    if (sanitized.includes('..') || sanitized.startsWith('.')) return null;
    return sanitized;
  }

  _sanitizeError(error) {
    const msg = error.message || String(error);
    return msg.replace(/\/[^\s:]+/g, '[path]');
  }

  setupRoutes() {
    this.app.get('/api/config', (req, res) => {
      try {
        const configPath = path.join(process.cwd(), 'spiral.json');
        if (fs.existsSync(configPath)) {
          const config = JSON.parse(fs.readFileSync(configPath, 'utf-8'));
          res.json({ success: true, config });
        } else {
          res.json({ success: true, config: {} });
        }
      } catch (error) {
        res.status(500).json({ success: false, error: this._sanitizeError(error) });
      }
    });

    this.app.post('/api/config', (req, res) => {
      try {
        const { config } = req.body;
        if (!config || typeof config !== 'object' || Array.isArray(config)) {
          return res.status(400).json({ success: false, error: 'Config must be a JSON object' });
        }
        const configPath = path.join(process.cwd(), 'spiral.json');
        fs.writeFileSync(configPath, JSON.stringify(config, null, 2));
        res.json({ success: true });
      } catch (error) {
        res.status(500).json({ success: false, error: this._sanitizeError(error) });
      }
    });

    this.app.get('/api/plugins', (req, res) => {
      try {
        const pluginsDir = path.join(process.cwd(), 'plugins');
        const plugins = [];

        if (fs.existsSync(pluginsDir)) {
          const entries = fs.readdirSync(pluginsDir, { withFileTypes: true });
          const folders = entries.filter(e => e.isDirectory() && !e.name.startsWith('.'));
          for (const folder of folders) {
            try {
              const manifestPath = path.join(pluginsDir, folder.name, 'plugin.json');
              if (fs.existsSync(manifestPath)) {
                const manifest = JSON.parse(fs.readFileSync(manifestPath, 'utf-8'));
                plugins.push({ ...manifest, builtin: false, source: 'user' });
              }
            } catch {}
          }
        }

        res.json({ success: true, plugins });
      } catch (error) {
        res.status(500).json({ success: false, error: this._sanitizeError(error) });
      }
    });

    this.app.get('/api/plugins/:name', (req, res) => {
      try {
        const name = this._sanitizeName(req.params.name);
        if (!name) {
          return res.status(400).json({ success: false, error: 'Invalid plugin name' });
        }

        const pluginPath = path.join(process.cwd(), 'plugins', name);
        if (!fs.existsSync(pluginPath)) {
          return res.status(404).json({ success: false, error: 'Plugin not found' });
        }

        const manifest = JSON.parse(fs.readFileSync(path.join(pluginPath, 'plugin.json'), 'utf-8'));

        let configSchema = null;
        const schemaPath = path.join(pluginPath, 'config.schema.json');
        if (fs.existsSync(schemaPath)) {
          configSchema = JSON.parse(fs.readFileSync(schemaPath, 'utf-8'));
        }

        let config = null;
        const configPath = path.join(pluginPath, 'config.json');
        if (fs.existsSync(configPath)) {
          config = JSON.parse(fs.readFileSync(configPath, 'utf-8'));
        }

        res.json({ success: true, manifest, configSchema, config });
      } catch (error) {
        res.status(500).json({ success: false, error: this._sanitizeError(error) });
      }
    });

    this.app.put('/api/plugins/:name/config', (req, res) => {
      try {
        const name = this._sanitizeName(req.params.name);
        if (!name) {
          return res.status(400).json({ success: false, error: 'Invalid plugin name' });
        }

        const { config } = req.body;
        if (!config || typeof config !== 'object' || Array.isArray(config)) {
          return res.status(400).json({ success: false, error: 'Config must be a JSON object' });
        }

        const pluginPath = path.join(process.cwd(), 'plugins', name);
        if (!fs.existsSync(pluginPath)) {
          return res.status(404).json({ success: false, error: 'Plugin not found' });
        }

        const configPath = path.join(pluginPath, 'config.json');
        fs.writeFileSync(configPath, JSON.stringify(config, null, 2));
        res.json({ success: true });
      } catch (error) {
        res.status(500).json({ success: false, error: this._sanitizeError(error) });
      }
    });

    this.app.get('/api/status', (req, res) => {
      res.json({
        success: true,
        running: this.runtime?.client?.isReady() || false,
        uptime: this.runtime?.client?.uptime || 0
      });
    });

    this.app.get('/api/plugins/:name/api', (req, res) => {
      try {
        const name = this._sanitizeName(req.params.name);
        if (!name) {
          return res.status(400).json({ success: false, error: 'Invalid plugin name' });
        }

        const api = this.runtime?.pluginManager?.getPluginAPI(name);
        if (api) {
          res.json({ success: true, api: Object.keys(api) });
        } else {
          res.json({ success: true, api: [] });
        }
      } catch (error) {
        res.status(500).json({ success: false, error: this._sanitizeError(error) });
      }
    });

    this.app.get('/api/hooks', (req, res) => {
      try {
        const hooks = {};
        if (this.runtime?.pluginManager) {
          const eventNames = this.runtime.pluginManager.eventNames();
          for (const name of eventNames) {
            hooks[name] = this.runtime.pluginManager.listenerCount(name);
          }
        }
        res.json({ success: true, hooks });
      } catch (error) {
        res.status(500).json({ success: false, error: this._sanitizeError(error) });
      }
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
      this.logger.info('web', `Spiralcord Web Manager running at http://localhost:${this.port}`);
    });
  }

  stop(callback) {
    this.server.close(callback);
  }
}

module.exports = SpiralWeb;
