# Spiral AI

AI-powered development assistant — rebranded from OpenCode, pre-configured for the Spiralcord Discord bot ecosystem.

This source directory powers the published npm package `spiral-ai` (v0.1.0).

## What is Spiral (Spiralcord)

Spiralcord is a lightweight Discord bot runtime with plugin-only architecture. The key packages:

- `spiral-core` (npm): The runtime — `SpiralRuntime`, `SpiralPluginManager`, `SpiralDB`
- `spiral` CLI: `spiral run`, `spiral dev`, `spiral onboard`, `spiral generate`, `spiral test`
- `spm`: Spiral Plugin Manager — `spiral plugin install/list/enable/disable`

## Key Features

- **AI-powered assistance** tailored to Spiralcord's plugin architecture
- **Pre-configured skills** for SpiralScript, plugin management, and bot building
- **Optimized for Discord bots** — understands plugin manifests, commands, hooks, database, and config

## Published Package

Built into the `release/spiral-ai/` package:

- npm `spiral-ai` (MIT, bin: `spiral-ai`)
- Skills: `spiral-architecture`, `spiral-cli`, `spiral-plugin`, `spiralscript`
- Context: `AGENTS.md` for Spiral ecosystem integration

## Installation

```bash
# First install the core Spiralcord runtime
npm install -g spiral-core

# Then install Spiral AI globally
npm install -g spiral-ai
```

**Binary:** `spiral-ai` (provides AI assistance for Spiralcord projects)

## License

MIT

## See Also

- [spiralcord/spiralcord](https://github.com/spiralcord/spiralcord) — Full Spiralcord documentation
- [spiralbot/README.md](./spiralbot/README.md) — Example bot showcasing the ecosystem
