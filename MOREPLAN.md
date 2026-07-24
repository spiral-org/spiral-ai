Boss, anchoring **Spiral** on Node.js gives you the absolute best of both worlds: blistering event-driven performance via `discord.js`, plus a shared JavaScript/TypeScript AST model that links the **Web Visual Builder** directly to the **Text/Script Engine**.

Here is the updated master architecture and implementation guide tailored specifically for the Node.js runtime environment.

---

## 🏗️ Spiral Architecture (`spiral` + `spiralbot`)

```text
my-workspace/
├── spiral/                       # Spiral Runtime Engine (Node.js Core Package)
│   ├── src/
│   │   ├── gateway/             # Discord.js WebSocket manager
│   │   ├── parser/              # DSL (.script) & AST parser
│   │   ├── plugins/             # Plugin scanner & Hook Event Bus
│   │   ├── web/                 # Express/Fastify Web Builder server
│   │   └── cli/                 # CLI entry point (spiral run, spiral web)
│   └── package.json
│
└── spiralbot/                    # User's Bot Environment
    ├── spiral.json               # Bot configurations & token env
    ├── bot.script                # Human/AI readable DSL script
    └── plugins/                  # Self-contained plugin directories
        ├── spiral_moderation/
        │   ├── plugin.json       # Manifest & hook definitions
        │   └── index.js          # Plugin logic
        └── spiral_economy/
            ├── plugin.json
            └── index.js

```

---

## 🔌 How Inter-Plugin Hooking Works in Node.js

Because Node.js features a built-in event architecture, Spiral uses an internal **Event Bus** (`EventEmitter`). A plugin inside `plugins/spiral_economy/` can emit custom events, and `plugins/spiral_moderation/` can intercept them cleanly.

### 1. `plugins/spiral_economy/index.js`

```javascript
module.exports = {
  // Registers new keywords into Spiral's DSL parser
  keywords: {
    "ECONOMY.FINE": async (argsStr, ctxMap, runtime) => {
      const userId = ctxMap.get("user.id");
      const amount = parseInt(argsStr) || 100;

      console.log(`[Economy] Fined user ${userId} $${amount}`);
      ctxMap.set("last_fine", amount);

      // 🌀 Emit hook event for OTHER plugins to listen to!
      await runtime.emitHook("economy:fine_issued", { userId, amount });
    }
  }
};

```

### 2. `plugins/spiral_moderation/index.js`

```javascript
module.exports = {
  keywords: {
    "MOD.BAN": async (argsStr, ctxMap, runtime) => {
      // Ban logic...
    }
  },

  // Listen to hooks emitted by OTHER plugins (e.g., spiral_economy)
  hooks: {
    "economy:fine_issued": async (data, runtime) => {
      console.log(`[Moderation Hook] Logging fine of $${data.amount} for user ${data.userId}`);
    }
  }
};

```

---

## ⚡ The Core Plugin & Hook Manager (`spiral/src/plugins/manager.js`)

Here is how Spiral dynamically scans `/plugins`, loads modules, and routes inter-plugin hooks:

```javascript
const fs = require('fs');
const path = require('path');
const EventEmitter = require('events');

class SpiralPluginManager extends EventEmitter {
  constructor() {
    super();
    this.keywords = new Map();
  }

  // 1. Automatically scan plugins/pluginname/ folders
  async loadPlugins(pluginsDir = './plugins') {
    if (!fs.existsSync(pluginsDir)) return;

    const pluginFolders = fs.readdirSync(pluginsDir);

    for (const folder of pluginFolders) {
      const pluginPath = path.resolve(pluginsDir, folder);
      const manifestPath = path.join(pluginPath, 'plugin.json');
      const indexPath = path.join(pluginPath, 'index.js');

      if (fs.existsSync(manifestPath) && fs.existsSync(indexPath)) {
        const manifest = require(manifestPath);
        const pluginModule = require(indexPath);

        // Register DSL keywords provided by this plugin
        if (pluginModule.keywords) {
          for (const [kw, handler] of Object.entries(pluginModule.keywords)) {
            this.keywords.set(kw, handler);
          }
        }

        // Register hook listeners from this plugin
        if (pluginModule.hooks) {
          for (const [hookName, handler] of Object.entries(pluginModule.hooks)) {
            this.on(hookName, (payload) => handler(payload, this));
          }
        }

        console.log(`🌀 Loaded Spiral Plugin: [${manifest.name} v${manifest.version}]`);
      }
    }
  }

  // 2. Trigger inter-plugin hook
  async emitHook(eventName, payload) {
    this.emit(eventName, payload);
  }

  // 3. Execute line matching registered plugin keywords
  async processLine(line, ctxMap) {
    for (const [kw, handler] of this.keywords.entries()) {
      if (line.startsWith(kw)) {
        const argsStr = line.slice(kw.length).trim();
        await handler(argsStr, ctxMap, this);
        return true;
      }
    }
    return false;
  }
}

module.exports = SpiralPluginManager;

```

---

## 🖥️ Spiral CLI Commands in `spiralbot`

Using Node.js, users run simple CLI commands inside their `spiralbot/` directory:

```bash
# 1. Initialize workspace
spiral init

# 2. Start the Discord Bot Runtime
spiral run

# 3. Launch the Web Visual Builder (Runs web server on localhost:3000)
spiral web

# 4. Add/Install a community plugin
spiral plugin add <plugin-name>

```

---

## 🎯 Next Steps for Spiral

1. **Parser Implementation:** Build the AST parser converting `.script` DSL files into executable JSON instruction trees.
2. **Web Builder Sync:** Create the WebSocket layer between the Web UI drag-and-drop canvas and the `bot.script` file for live bi-directional sync.
3. **Gateway Wrapper:** Wrap `discord.js` with Spiral's event triggers (`ON_MENTION`, `ON_KEYWORD`, `SLASH`, `SCHEDULE`).
