---
name: spiral-architecture
description: Understand the spiral (spiralcord) ecosystem — runtime, plugin manager, database, hooks, slash commands, config, and project structure
---
# Spiral Architecture Overview

Use this skill when the user needs to understand the spiral project structure, architecture, or how components fit together.

## What is Spiral (Spiralcord)

A lightweight Discord bot runtime with plugin-only architecture. All features come from plugins — the runtime is a thin shell.

## Project Structure

```
my-bot/
  spiral.json              # Bot config (token, prefix, intents)
  plugins/
    hello/
      plugin.json          # Manifest
      index.js             # Plugin logic
      config.json          # Optional overrides
      config.schema.json   # Optional schema
    welcome/
      plugin.spi           # SpiralScript alternative
  data.json                # Runtime database (auto-managed)
```

## Core Components

### SpiralRuntime (src/runtime.js)
- Creates Discord.js Client with resolved intents
- Loads plugins via SpiralPluginManager
- Manages database (SpiralDB)
- Binds Discord events to plugin hooks
- Handles restart/shutdown lifecycle

### SpiralPluginManager (src/plugins/manager.js)
- Loads plugins sequentially in dependency order (topological sort)
- Registers commands, hooks, REPL commands, APIs
- Handles collision policies

### SpiralDB
- JSON file-based key-value store (`data.json`)
- Dot-notation traversal: `runtime.db.get("users.123.balance")`
- Auto-saves on every write
- Auto-backs up corrupt files

### CLI (bin/spiral.js)
- Command dispatcher using Commander.js
- Integrates SPM (spiral plugin manager)
- Web manager server

## Event Flow

```
User sends !cmd
  → spiral_command_dispatch intercepts
  → Extracts command name + args
  → runtime.getCommand(name)
  → execute(message, args, runtime)
  → Response sent
```

## Slash Commands

```js
runtime.registerSlashCommands(clientId, [
  {
    name: "greet",
    description: "Say hello",
    options: [{ name: "target", type: 3, description: "Who to greet" }]
  }
], { perGuild: false });
```

Auto-batches (100/request), supports per-guild mode via `config.perGuildSlash`.

## Hook System

Three emission modes:
1. **Parallel** (`emitHook`): All handlers run concurrently
2. **Serial** (`emitHookSerial`): Handlers run one after another
3. **First-match** (`emitHookWithResult`): Stops at first non-null result

## Key Files

| File | Purpose |
|------|---------|
| `spiral.json` | Bot configuration |
| `plugins/*/plugin.json` | Plugin manifest |
| `plugins/*/index.js` | Plugin logic |
| `plugins/*/config.schema.json` | Config defaults |
| `plugins/*/config.json` | Config overrides |
| `data.json` | Runtime database |

## Design Principles

1. **Plugin-only**: Runtime is minimal; all features are plugins
2. **Convention over configuration**: Standard file structure
3. **Progressive complexity**: Start with SpiralScript, graduate to JS
4. **Hot-reload**: `spiral dev` watches for changes
