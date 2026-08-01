---
name: spiralscript
description: Write SpiralScript (.spi) no-code commands for spiral Discord bots — keywords, variables, embeds, hooks, cooldowns, permissions, DB ops, and inline JS
---
# SpiralScript Language Reference

Use this skill when the user is writing `.spi` files for spiral Discord bot plugins.

## Basic Structure

```
name: command-name
alias1, alias2
wait: cooldown_seconds
needs: required_args
can: permission_name

on command:
  Response text here
```

## Keywords

| Keyword | Purpose | Example |
|---------|---------|---------|
| `name:` | Command name | `name: ping` |
| `@alias` | Command aliases | `@hi, @hey` |
| `wait:` | Cooldown in seconds | `wait: 10` |
| `needs:` | Required argument name | `needs: target` |
| `can:` | Required Discord permission | `can: administrator` |
| `on command:` | Main response block | |
| `on join:` | Guild join hook | |
| `on leave:` | Guild leave hook | |

## Variables

| Variable | Expands to |
|----------|-----------|
| `{user.id}` | User's Discord ID |
| `{user.name}` | Username |
| `{user.mention}` | @mention |
| `{channel.id}` | Channel ID |
| `{channel.name}` | Channel name |
| `{guild.id}` | Server ID |
| `{guild.name}` | Server name |
| `{args}` | All arguments as string |
| `{args.0}`, `{args.1}` | Specific argument by index |
| `{date}` | Current date |
| `{time}` | Current time |

## Database Operations

```
save: key = value
load: key
add: key amount
remove: key amount
db: key
```

Examples:
```
save: balance = 100
load: balance
add: balance 50
remove: balance 25
```

## Embeds

```
#ff0000
**Bold text**
*Italic text*
{user.mention} joined!
```

Color codes: `#ff0000` (red), `#00ff00` (green), `#0000ff` (blue), etc.

## Hooks

```
on join:
  Welcome {user.mention} to {guild.name}!

on leave:
  {user.name} left the server.
```

## Multiple Responses (Response Pool)

```
response_pool:
  Hello!
  Hey there!
  Hi {user.name}!
```

Randomly picks one response.

## Inline JavaScript

For logic beyond SpiralScript capabilities:

```js
{{ return Math.floor(Math.random() * 100); }}
```

## Complete Example

```
name: balance
@bal
wait: 5
needs: user

on command:
  #00ff00
  **Balance for {args.0}**
  Coins: {balance}
  Level: {level}
```
