# Per-Guild Slash Commands

Register slash commands per-server for instant availability (no 1-hour wait).

## Config

Add to `spiral.json`:

```json
{
  "perGuildSlash": true
}
```

Default: `false` (global registration).

## Behavior

| `perGuildSlash` | Propagation | API Calls |
|-----------------|-------------|-----------|
| `false` | ~1 hour | 1 (global) |
| `true` | Instant | 1 per guild |

## Implementation

### spinning_core/index.js

Replace the `registerSlashCommands` function and update hooks:

```js
async function registerSlashCommands(client, runtime) {
  const clientId = runtime.config.clientId;
  if (!clientId) {
    console.error('[spinning_core] No clientId in spiral.json — skipping slash registration');
    return;
  }

  const rest = new REST({ version: '10' }).setToken(runtime.config.token);

  const body = allSlashCommands.map(cmd => {
    const builder = new SlashCommandBuilder()
      .setName(cmd.name)
      .setDescription(cmd.description);

    if (cmd.options) {
      for (const opt of cmd.options) {
        if (opt.type === 'user') builder.addUserOption(o => o.setName(opt.name).setDescription(opt.description).setRequired(opt.required || false));
        else if (opt.type === 'channel') builder.addChannelOption(o => o.setName(opt.name).setDescription(opt.description).setRequired(opt.required || false));
        else if (opt.type === 'string') builder.addStringOption(o => o.setName(opt.name).setDescription(opt.description).setRequired(opt.required || false));
        else if (opt.type === 'integer') builder.addIntegerOption(o => o.setName(opt.name).setDescription(opt.description).setRequired(opt.required || false));
        else if (opt.type === 'boolean') builder.addBooleanOption(o => o.setName(opt.name).setDescription(opt.description).setRequired(opt.required || false));
      }
    }

    return builder.toJSON();
  });

  try {
    if (runtime.config.perGuildSlash) {
      // Per-guild: register instantly in each server
      const guilds = [...client.guilds.cache.values()];
      console.log(`[spinning_core] Registering ${body.length} slash commands in ${guilds.length} guild(s)...`);

      for (const guild of guilds) {
        await rest.put(Routes.applicationGuildCommands(clientId, guild.id), { body });
        console.log(`[spinning_core] Registered in ${guild.name}`);
      }
    } else {
      // Global: single call, ~1 hour propagation
      console.log(`[spinning_core] Registering ${body.length} slash commands globally...`);
      await rest.put(Routes.applicationCommands(clientId), { body });
    }
    console.log(`[spinning_core] Slash commands registered.`);
  } catch (e) {
    console.error('[spinning_core] Slash registration error:', e.message);
  }
}
```

### Add guild_joined hook

In `spinning_core/index.js`, add a `guild_joined` hook to register commands when bot joins a new server:

```js
hooks: {
  bot_ready: async (payload, runtime) => {
    const { client, config } = payload;
    await registerSlashCommands(client, runtime);
    // ... existing code
  },

  guild_joined: async (payload, runtime) => {
    const { guild } = payload;
    const clientId = runtime.config.clientId;
    if (!clientId || !runtime.config.perGuildSlash) return;

    const rest = new REST({ version: '10' }).setToken(runtime.config.token);
    const body = allSlashCommands.map(cmd => {
      const builder = new SlashCommandBuilder()
        .setName(cmd.name)
        .setDescription(cmd.description);

      if (cmd.options) {
        for (const opt of cmd.options) {
          if (opt.type === 'user') builder.addUserOption(o => o.setName(opt.name).setDescription(opt.description).setRequired(opt.required || false));
          else if (opt.type === 'channel') builder.addChannelOption(o => o.setName(opt.name).setDescription(opt.description).setRequired(opt.required || false));
          else if (opt.type === 'string') builder.addStringOption(o => o.setName(opt.name).setDescription(opt.description).setRequired(opt.required || false));
          else if (opt.type === 'integer') builder.addIntegerOption(o => o.setName(opt.name).setDescription(opt.description).setRequired(opt.required || false));
          else if (opt.type === 'boolean') builder.addBooleanOption(o => o.setName(opt.name).setDescription(opt.description).setRequired(opt.required || false));
        }
      }

      return builder.toJSON();
    });

    try {
      await rest.put(Routes.applicationGuildCommands(clientId, guild.id), { body });
      console.log(`[spinning_core] Registered slash commands in ${guild.name}`);
    } catch (e) {
      console.error(`[spinning_core] Failed to register in ${guild.name}:`, e.message);
    }
  },

  interaction_received: async (payload, runtime) => {
    // ... existing code
  }
}
```

## Notes

- Per-guild registration uses `Routes.applicationGuildCommands(clientId, guildId)`
- Global registration uses `Routes.applicationCommands(clientId)`
- Both endpoints accept the same command body format
- Rate limit: ~5000 requests/minute, so even 1000 guilds takes ~12 seconds
- Commands registered per-guild appear instantly in that guild
