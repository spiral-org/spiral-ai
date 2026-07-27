# Spiralcord

Lightweight Discord bot runtime with plugin-only architecture.

## Install

```bash
npm install -g spiralcord
```

## Quick Start

```bash
# Clone a bot template
spiral install isam-ahmed0/spinning

# Or create from scratch
spiral onboard

# Start the bot
spiral run
```

## Commands

| Command | Description |
|---------|-------------|
| `spiral run` | Start bot with REPL and auto-reload |
| `spiral run -N` | Start bot without REPL |
| `spiral dev` | Start with auto-reload only |
| `spiral test` | Test all plugins |
| `spiral test --live` | Run live tests with mocks |
| `spiral market browse` | Browse marketplace |
| `spiral market install <name>` | Install a plugin |
| `spiral market rate <name> <1-5>` | Rate a plugin |
| `spiral market update` | Check for updates |
| `spiral generate <desc>` | Generate a plugin |
| `spiral graph` | Show dependency graph |
| `spiral doctor` | Check bot health |
| `spiral onboard` | Setup wizard |

## Plugin Types

- **JavaScript** — `index.js` with `module.exports`
- **SpiralScript** — `.spi` files with DSL-like syntax
- **DSL** — `.plugin.dsl` files

## Creating Plugins

```bash
# Generate from description
spiral generate "economy plugin with balance and daily"

# Or create manually
spm create my-plugin js
```

## Plugin Structure

```
plugins/
  my-plugin/
    plugin.json      # Manifest
    index.js         # JavaScript plugin
    plugin.spi       # SpiralScript (alternative)
    config.json      # Plugin config
    config.schema.json  # Config schema
```

## SpiralScript Example

```
COMMAND hello "Say hello"
  REQUIRES_ARGS 1
  REPLY "Hello, ${user.name}!"
END
```

## Configuration

Edit `spiral.json`:

```json
{
  "token": "YOUR_BOT_TOKEN",
  "name": "My Bot",
  "prefix": "!",
  "intents": ["Guilds", "GuildMessages", "MessageContent"]
}
```

## License

Proprietary — see [LICENSE](LICENSE).
