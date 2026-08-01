---
name: spiral-cli
description: Use the spiral and spm CLI commands — run, dev, onboard, generate, test, market, plugin management, doctor, and web manager
---
# Spiral CLI Reference

Use this skill when the user is running spiral/spm commands or needs help with the CLI.

## Installation

```bash
npm install spiral-core
```

## Core Commands

| Command | Description |
|---------|-------------|
| `spiral run` | Start bot in full mode (REPL + auto-reload) |
| `spiral run -N` | Start without REPL |
| `spiral dev` | Auto-reload only (no REPL) |
| `spiral test` | Run plugin tests |
| `spiral test --live` | Live test with Discord connection |
| `spiral test --plugin <name>` | Test specific plugin |
| `spiral doctor` | Health check (Node, npm, config, plugins, database) |
| `spiral update` | Update spiralcord |
| `spiral web` | Web manager at localhost:3000 |
| `spiral onboard` | Interactive setup wizard |
| `spiral generate <desc>` | AI-powered plugin generation |
| `spiral graph` | Plugin dependency visualization |
| `spiral install <repo>` | Clone a bot from GitHub |

## Plugin Management (SPM)

| Command | Description |
|---------|-------------|
| `spiral plugin list` | List installed plugins |
| `spiral plugin install <name>` | Install a plugin |
| `spiral plugin enable <name>` | Enable a plugin |
| `spiral plugin disable <name>` | Disable a plugin |
| `spiral plugin remove <name>` | Remove a plugin |
| `spiral plugin create <name>` | Create new plugin |
| `spiral plugin info <name>` | Plugin details |
| `spiral plugin update <name>` | Update a plugin |

## Marketplace

| Command | Description |
|---------|-------------|
| `spiral market browse` | Browse marketplace |
| `spiral market search <query>` | Search plugins |
| `spiral market install <name>` | Install from marketplace |
| `spiral market rate <name> <1-5>` | Rate a plugin |
| `spiral market submit` | Submit your plugin |
| `spiral market info <name>` | Plugin details |

## Plugin Generation

```bash
spiral generate "economy plugin with balance and daily"
spiral generate "moderation plugin with ban and mute"
spiral generate "welcome plugin with auto-role"
```

Categories detected: economy, moderation, fun, welcome, counter, leveling, poll, reminder, starboard, logging, music, ai_chat, generic.

## Configuration (spiral.json)

Created by `spiral onboard`:

```json
{
  "token": "YOUR_BOT_TOKEN",
  "name": "My Bot",
  "prefix": "!",
  "intents": ["Guilds", "GuildMessages", "MessageContent"],
  "clientId": "YOUR_CLIENT_ID"
}
```

## REPL Commands (in `spiral run`)

| Command | Description |
|---------|-------------|
| `.status` | Bot status |
| `.reload` | Reload plugins |
| `.stop` | Stop bot |
| `.commands` | List commands |
| `.help` | Help |
| `spm.plugins` | List plugins |
| `spm.install <name>` | Install plugin |
