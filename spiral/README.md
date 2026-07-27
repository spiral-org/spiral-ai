# Spiralcord

Lightweight Discord bot runtime with plugin-only architecture.

## Install

```bash
npm install spiral-core
```

## Quick Start

```bash
# Setup your bot (creates spiral.json)
spiral onboard

# Start the bot
spiral run
```

Type `!ping` in your Discord server. See [Getting Started](docs/GETTING_STARTED.md) for the full tutorial.

## Documentation

- [Getting Started](docs/GETTING_STARTED.md) — Step-by-step tutorial from zero to running bot
- [CLI Reference](docs/CLI.md) — All commands and usage
- [Plugin Development](docs/PLUGINS.md) — Creating JS, SpiralScript, and DSL plugins with examples
- [API Reference](docs/API.md) — Runtime, database, hooks, config

## Creating Plugins

```bash
# Generate from description
spiral generate "economy plugin with balance and daily"

# Or create manually
spm create my-plugin js
```

## Configuration

Edit `spiral.json`:

```json
{
  "token": "YOUR_BOT_TOKEN",
  "name": "My Bot",
  "prefix": "!",
  "intents": ["Guilds", "GuildMessages", "MessageContent"],
  "clientId": "YOUR_CLIENT_ID"
}
```

## License

Proprietary — see [LICENSE](LICENSE).
