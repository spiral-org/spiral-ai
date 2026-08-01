---
name: spiral-plugin
description: Build, debug, and manage spiral (spiralcord) Discord bot plugins — JS, SpiralScript, hooks, commands, config schemas, and cross-plugin APIs
---
# Spiral Plugin Development

Use this skill when the user is building, debugging, or asking about spiral (spiralcord) Discord bot plugins.

## Plugin Structure

Every plugin lives in `plugins/<name>/` and contains:

| File | Required | Purpose |
|------|----------|---------|
| `plugin.json` | Yes | Manifest: name, version, description, collision_policy |
| `index.js` | Yes (JS) | Full plugin logic: commands, hooks, init, repl, api |
| `plugin.spi` | Yes (DSL) | SpiralScript commands (alternative to index.js) |
| `config.json` | No | Runtime config overrides |
| `config.schema.json` | No | Config defaults + schema |

## plugin.json Manifest

```json
{
  "name": "my-plugin",
  "version": "1.0.0",
  "description": "What it does",
  "collision_policy": "last-wins"
}
```

`collision_policy`: `"error"` (default), `"first-wins"`, or `"last-wins"` — controls what happens when multiple plugins register the same command name.

## JavaScript Plugin API (index.js)

```js
module.exports = {
  // One-time setup when plugin loads
  init: (config, runtime) => {
    // config = merged config.schema.json + config.json
    // runtime = SpiralRuntime instance
  },

  // Command definitions
  commands: {
    greet: {
      description: "Say hello",
      usage: "!greet [name]",
      slash: true,           // register as slash command
      priority: 10,          // lower = higher priority
      execute: async (message, args, runtime) => {
        const name = args[0] || "world";
        await message.reply(`Hello ${name}!`);
      }
    }
  },

  // Event hooks
  hooks: {
    bot_ready: async (payload, runtime) => {
      console.log("Bot is ready!");
    },
    message_received: async (payload, runtime) => {
      // payload.message = Discord Message object
    }
  },

  // Custom REPL commands
  repl: {
    greet: {
      description: "Say hello from REPL",
      execute: (args, context) => {
        // context = { runtime, client, db, manager, config, user }
        return `Hello from REPL!`;
      }
    }
  },

  // Cross-plugin API
  api: {
    getBalance: (userId) => { /* ... */ }
  }
};
```

## Available Hooks

| Hook | Payload | When |
|------|---------|------|
| `bot_ready` | `{ client }` | Bot connected and ready |
| `message_received` | `{ message }` | Any message received |
| `interaction_received` | `{ interaction }` | Slash command or component |
| `presence_update` | `{ oldPresence, newPresence }` | User status change |
| `guild_joined` | `{ guild }` | Bot joined a server |
| `guild_left` | `{ guild }` | Bot left a server |
| `voice_state_update` | `{ oldState, newState }` | Voice channel change |
| `reaction_add` | `{ reaction, user }` | Reaction added |
| `reaction_remove` | `{ reaction, user }` | Reaction removed |
| `bot_shutdown` | `{}`` | Bot is shutting down |

## Runtime API

```js
// Database (JSON key-value store)
runtime.db.get("key", defaultValue);
runtime.db.set("key", value);
runtime.db.add("key", amount);
runtime.db.delete("key");
runtime.db.has("key");

// Config
const config = runtime.getPluginConfig("plugin-name");

// Cross-plugin API
const api = runtime.getPluginAPI("other-plugin");
api.someMethod();

// Slash command registration
runtime.registerSlashCommands(clientId, commands, { perGuild: false });

// Commands
const cmd = runtime.getCommand("name");
const all = runtime.getAllCommands();
```

## SpiralScript Alternative (plugin.spi)

For simple commands without full JS:

```
name: hello
@hi, @hey
wait: 5
needs: target
can: administrator

on command:
  #ff0000
  **Hello** {args}!
  Today is {date}
```

## Config Schema (config.schema.json)

```json
{
  "welcome_channel": { "type": "string", "default": "#general" },
  "max_warnings": { "type": "number", "default": 3 }
}
```

Access via `runtime.getPluginConfig("plugin-name")`.
