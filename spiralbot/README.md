# Spiral Bot

A customizable Discord bot with plugin system.

## Quick Start

1. Fork or clone this repo
2. Edit `spiral.json` - add your bot token
3. Run `npm install`
4. Run `spiral run`

## Commands

| Command | Description | Permission |
|---------|-------------|------------|
| `!help` | Show all commands | None |
| `!ping` | Check bot latency | None |
| `!info` | Bot information | None |
| `!server` | Server info | None |
| `!user [user]` | User info | None |
| `!restart` | Restart bot | Administrator |
| `!shutdown` | Stop bot | Administrator |
| `!purge <amount>` | Delete messages | Manage Messages |
| `!kick <user> [reason]` | Kick user | Kick Members |
| `!ban <user> [reason]` | Ban user | Ban Members |
| `!balance` | Check balance | None |
| `!daily` | Daily reward | None |
| `!work` | Work for coins | None |
| `!pay <user> <amount>` | Pay user | None |
| `!leaderboard` | Top users | None |
| `!mute <user>` | Mute user | Manage Roles |
| `!unmute <user>` | Unmute user | Manage Roles |
| `!warn <user> [reason]` | Warn user | Manage Messages |
| `!warnings [user]` | Check warnings | None |
| `!remind <time> <message>` | Set reminder | None |
| `!afk [message]` | Set AFK | None |
| `!8ball <question>` | Ask magic 8-ball | None |
| `!coinflip` | Flip a coin | None |
| `!dice` | Roll dice | None |
| `!reverse <text>` | Reverse text | None |
| `!rate <thing>` | Rate something | None |

## Plugins

All features are plugins. Edit, remove, or create new ones in `plugins/` folder.

### Plugin Structure

```
plugins/
  my_plugin/
    plugin.json      # Plugin manifest
    index.js         # Plugin code
    config.json      # Plugin config
    config.schema.json  # Config schema (optional)
```

### Create a Plugin

```bash
spiral plugin create my_plugin
```

### Manage Plugins

```bash
spiral plugin list           # List all plugins
spiral plugin enable <name>  # Enable plugin
spiral plugin disable <name> # Disable plugin
spiral plugin remove <name>  # Remove plugin
spiral plugin reset          # Reset to defaults
```

## Configuration

Edit `spiral.json`:

```json
{
  "name": "My Bot",
  "token": "YOUR_TOKEN_HERE",
  "prefix": "!",
  "intents": ["Guilds", "GuildMessages", "MessageContent"]
}
```

## Plugin Config

Each plugin has its own `config.json` in its folder. Edit directly or use the web manager:

```bash
spiral web
```

Open http://localhost:3000 to manage plugins visually.

## Status

The bot's status is controlled by `plugins/spiral_presence/config.json`:

```json
{
  "enabled": true,
  "statusType": "online",
  "activityType": "Playing",
  "statusMessage": "Spiral Bot | !help"
}
```

Status types: `online`, `idle`, `dnd`, `offline`, `invisible`
Activity types: `Playing`, `Listening`, `Watching`, `Streaming`, `Competing`

## License

MIT