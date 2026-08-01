# Spiral AI Context

Spiral AI (spiral-ai) is an AI-powered coding assistant rebranded from opencode, pre-configured for the spiral (spiralcord) Discord bot ecosystem.

## What is Spiral (Spiralcord)

Spiralcord is a lightweight Discord bot runtime with plugin-only architecture. The key packages:

- `spiral-core` (npm): The runtime — `SpiralRuntime`, `SpiralPluginManager`, `SpiralDB`
- `spiral` CLI: `spiral run`, `spiral dev`, `spiral onboard`, `spiral generate`, `spiral test`
- `spm`: Spiral Plugin Manager — `spiral plugin install/list/enable/disable`

## Key Concepts

- **Plugins**: JS (`index.js`) or SpiralScript (`plugin.spi`) files in `plugins/<name>/`
- **Manifests**: `plugin.json` with name, version, description, collision_policy
- **Commands**: Registered in `module.exports.commands` with `execute(message, args, runtime)`
- **Hooks**: Event handlers — `bot_ready`, `message_received`, `interaction_received`, etc.
- **Database**: `runtime.db.get/set/add/delete` — JSON key-value store
- **Config**: `spiral.json` for bot config, `config.schema.json` + `config.json` per plugin
- **SpiralScript**: No-code command DSL with variables, embeds, DB ops, hooks

## When Writing Spiral Code

- Use `runtime.db` for persistence (dot-notation keys)
- Register slash commands with `runtime.registerSlashCommands()`
- Plugin collision_policy: `"error"` (default), `"first-wins"`, `"last-wins"`
- SpiralScript variables: `{user.name}`, `{args}`, `{guild.name}`, `{date}`
- Hooks receive `(payload, runtime)` — payload varies by hook type
