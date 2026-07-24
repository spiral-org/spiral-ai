const express = require('express');
const fs = require('fs');
const path = require('path');
const http = require('http');

class SpiralWeb {
  constructor(runtime) {
    this.runtime = runtime;
    this.app = express();
    this.server = http.createServer(this.app);
    this.port = process.env.PORT || 3000;

    this.app.use(express.json());
    this.app.use(express.static(path.join(__dirname, 'public')));

    this.setupRoutes();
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
        res.status(500).json({ success: false, error: error.message });
      }
    });

    this.app.post('/api/config', (req, res) => {
      try {
        const { config } = req.body;
        const configPath = path.join(process.cwd(), 'spiral.json');
        fs.writeFileSync(configPath, JSON.stringify(config, null, 2));
        res.json({ success: true });
      } catch (error) {
        res.status(500).json({ success: false, error: error.message });
      }
    });

    this.app.get('/api/plugins', (req, res) => {
      try {
        const pluginsDir = path.join(process.cwd(), 'plugins');
        const builtinDir = path.join(__dirname, '..', 'plugins', 'builtin');

        const plugins = [];

        if (fs.existsSync(builtinDir)) {
          const folders = fs.readdirSync(builtinDir);
          for (const folder of folders) {
            const manifestPath = path.join(builtinDir, folder, 'plugin.json');
            if (fs.existsSync(manifestPath)) {
              const manifest = JSON.parse(fs.readFileSync(manifestPath, 'utf-8'));
              plugins.push({ ...manifest, builtin: true, source: 'builtin' });
            }
          }
        }

        if (fs.existsSync(pluginsDir)) {
          const folders = fs.readdirSync(pluginsDir);
          for (const folder of folders) {
            const manifestPath = path.join(pluginsDir, folder, 'plugin.json');
            if (fs.existsSync(manifestPath)) {
              const manifest = JSON.parse(fs.readFileSync(manifestPath, 'utf-8'));
              plugins.push({ ...manifest, builtin: false, source: 'user' });
            }
          }
        }

        res.json({ success: true, plugins });
      } catch (error) {
        res.status(500).json({ success: false, error: error.message });
      }
    });

    this.app.get('/api/plugins/:name', (req, res) => {
      try {
        const name = req.params.name;
        let pluginPath = path.join(__dirname, '..', 'plugins', 'builtin', name);

        if (!fs.existsSync(pluginPath)) {
          pluginPath = path.join(process.cwd(), 'plugins', name);
        }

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
        res.status(500).json({ success: false, error: error.message });
      }
    });

    this.app.put('/api/plugins/:name/config', (req, res) => {
      try {
        const name = req.params.name;
        const { config } = req.body;

        let pluginPath = path.join(__dirname, '..', 'plugins', 'builtin', name);
        if (!fs.existsSync(pluginPath)) {
          pluginPath = path.join(process.cwd(), 'plugins', name);
        }

        if (!fs.existsSync(pluginPath)) {
          return res.status(404).json({ success: false, error: 'Plugin not found' });
        }

        const configPath = path.join(pluginPath, 'config.json');
        fs.writeFileSync(configPath, JSON.stringify(config, null, 2));
        res.json({ success: true });
      } catch (error) {
        res.status(500).json({ success: false, error: error.message });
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
        const name = req.params.name;
        const api = this.runtime?.pluginManager?.getPluginAPI(name);
        if (api) {
          res.json({ success: true, api: Object.keys(api) });
        } else {
          res.json({ success: true, api: [] });
        }
      } catch (error) {
        res.status(500).json({ success: false, error: error.message });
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
        res.status(500).json({ success: false, error: error.message });
      }
    });
  }

  start() {
    this.server.listen(this.port, () => {
      console.log(`Spiralcord Web Manager running at http://localhost:${this.port}`);
    });
  }

  stop() {
    this.server.close();
  }
}

module.exports = SpiralWeb;