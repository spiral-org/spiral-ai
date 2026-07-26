# SPIRALCORD v1.0.0 — THE COMPLETE PLAN

> **Author:** Isam Ahmed
> **Date:** July 26, 2026
> **Status:** Master Design Document
> **This file contains EVERYTHING:** SpiralScript language spec, marketplace system, AI generator, plugin testing, bug reports, implementation roadmap, community plan, promotion strategy.

---

# TABLE OF CONTENTS

1. [Executive Summary](#executive-summary)
2. [Current State + Bugs](#current-state--bugs)
3. [SpiralScript Language Specification](#spiralscript-language-specification)
4. [Plugin Marketplace System](#plugin-marketplace-system)
5. [AI Plugin Generator](#ai-plugin-generator)
6. [Plugin Testing Framework](#plugin-testing-framework)
7. [Dependency Graph](#dependency-graph)
8. [Community & Promotion Plan](#community--promotion-plan)
9. [Implementation Roadmap](#implementation-roadmap)

---

# EXECUTIVE SUMMARY

## What Spiralcord Is

A lightweight Discord bot runtime with plugin-only architecture. Two npm packages: `spiralcord` (minimal) and `spiralcord-full` (voice, music, AI, database, canvas).

## What v1.0.0 Adds

| Feature | What It Does |
|---------|-------------|
| **SpiralScript (.spi)** | Replace DSL with powerful language: variables, IF/ELSE, loops, scoped DB, embed fields, buttons, cooldowns, slash options |
| **Plugin Marketplace** | `spiral market` CLI + web UI with install counts, ratings, search, categories |
| **AI Plugin Generator** | `spiral generate "description"` → working plugin from text |
| **Plugin Testing** | `spiral test <plugin> --live` with mock Discord environment |
| **Dependency Graph** | `spiral graph` shows plugin dependency visualization |
| **Fix DSL Bugs** | 13 bugs: variables, cooldowns, buttons, slash options, DB scoping |

## Version Naming

The npm package version will be `1.0.0` to signal this is the massive, everything-at-once release. The internal framework version in `package.json` will reflect this.

---

# CURRENT STATE + BUGS

## What Exists Today

- **Version:** 2.6.0 (current published)
- **13 builtin plugins:** core, command_dispatch, slash_commands, economy, fun, moderation, utilities, presence, ai, counter, greetings, reactions, greet
- **CLI:** `spiral` (install, update, run, dev, web, test, plugin, doctor, onboard, add)
- **SPM:** `spm` (install, list, enable, disable, create, remove, test, info, update)
- **Plugin types:** JavaScript (`index.js`) + DSL (`plugin.dsl`)
- **Built-in DB:** JSON file (`data.json`), supports get/set/add/delete/has/all/clear
- **REPL console:** `spiral run` starts bot + auto-reload + interactive REPL
- **Web manager:** Express-based plugin config UI
- **Obfuscation:** `obfuscate-custom.js` at workspace root, uses javascript-obfuscator
- **Registry:** GitHub-hosted txt file, cached at `~/.spiralcord/registry-cache.txt`

## Critical Bugs Found

### BUG #1: Variable regex fails on dot-containing keys (5/8 vars broken)

**File:** `src/plugins/manager.js:552`

```javascript
// BROKEN:
return text.replace(/\{(\w+)\}/g, (match, key) => ctxMap.has(key) ? ctxMap.get(key) : match);
// \w does NOT match dots, so {user.id}, {user.name}, {channel.id}, {guild.id}, {guild.name} all FAIL

// FIX:
return text.replace(/\{([\w.]+)\}/g, (match, key) => ctxMap.has(key) ? ctxMap.get(key) : match);
```

**Impact:** Both shipped DSL plugins (`spiral_greetings`, `spiral_reactions`) show literal `{user.name}` text to users.

### BUG #2: COOLDOWN parsed but never enforced

**File:** `src/plugins/manager.js:435` (parse), `manager.js:488-535` (handler)

The cooldown value is stored in `block.cooldown` but the handler never checks it. All cooldowns in `spiral_greetings` and `spiral_reactions` are silently ignored.

### BUG #3: SPM create generates invalid DSL syntax

**File:** `spm/lib/commands.js:180`

```javascript
// GENERATED (BROKEN):
"COMMAND: ${name}\nDESCRIPTION: ${name} command\nRESPONSE: Hello from ${name}!\nEND\n"

// EXPECTED BY PARSER:
"COMMAND ${name} \"${name} command\"\nRESPONSE Hello from ${name}!\nEND\n"
```

Three problems: colon after COMMAND, colon after DESCRIPTION, colon after RESPONSE. Parser expects space, not colon.

### BUG #4: BUTTON/SELECT parsed but never rendered

**File:** `manager.js:447-459` (parse), `manager.js:522-534` (handler)

Buttons and select menus are parsed into arrays (`block.buttons`, `block.selects`) but the handler never builds ActionRowBuilder/ButtonBuilder/StringSelectMenuBuilder. The data is silently discarded.

### BUG #5: Slash commands from DSL have no options

**File:** `manager.js:545-546`

```javascript
slashCommands.push({ name: blockRef.name, description: blockRef.description });
// Missing: options array. DSL has no OPTION keyword.
```

### BUG #6: DB always user-scoped, no guild/global keys

**File:** `manager.js:503`

```javascript
const fullKey = `${userId}.${key}`; // Always prefixes with user ID
// No way to access guild-wide or global data
```

### BUG #7: DB_ADD amount must be hardcoded integer

**File:** `manager.js:470`

```javascript
const dbMatch = line.match(/DB_ADD\s+(\S+)\s+(-?\d+)/); // Only matches integers
// DB_ADD points {args} would fail silently
```

### BUG #8: EMBED limited to color, title, description only

**File:** `manager.js:529-533`

Missing: FIELD, THUMBNAIL, IMAGE, FOOTER, TIMESTAMP, AUTHOR, URL. Discord.js EmbedBuilder supports all of these.

### BUG #9: manifest parameter unused in compileDSL

**File:** `manager.js:368` — `compileDSL(dslContent, manifest)` accepts manifest but never references it.

### BUG #10: init._slashCommands is dead code

**File:** `manager.js:415-416` — Set but never read anywhere.

### BUG #11: Unknown keywords silently ignored

**File:** `manager.js:431-484` — Misspelled keywords produce no warning at load time.

### BUG #12: Permission checks bypassed in DMs

**File:** `manager.js:490` — `message.member` is null in DMs, so permission check short-circuits.

### BUG #13: DB_SET silently coerces numeric strings

**File:** `manager.js:507-508` — `"123abc"` becomes `123` via `parseFloat`.

---

# SPIRALSCRIPT LANGUAGE SPECIFICATION

**Short name:** spi
**File extension:** `.spi`
**Tagline:** "Bot logic without the code."

## 1. Design Philosophy

SpiralScript must satisfy two competing goals simultaneously:

**For non-coders:** No curly braces, no semicolons, no parentheses, no imports. Every line is either a keyword or plain text. A 10-year-old who can write a Discord message can write a .spi file after reading the keyword table.

**For real features:** Variables with dot-property access, IF/ELSE/ELSE IF, FOR/WHILE loops, scoped database operations, fully rendered embeds with all fields, working buttons and select menus, enforced cooldowns, slash command option declarations, error handling with TRY/CATCH, access to the runtime and other plugin APIs.

**Backwards compatibility:** The plugin loader checks for files in this priority order:
1. `index.js` — JavaScript plugin (loaded first, as today)
2. `plugin.spi` — SpiralScript plugin (NEW, loaded second)
3. `plugin.dsl` — Legacy DSL plugin (loaded third, unchanged)

Existing `.dsl` files continue to work through the unchanged legacy code path in `manager.js`. No existing plugin breaks.

## 2. File Structure and Loading

### Plugin directory:

```
plugins/my_plugin/
  plugin.json          # Required — manifest
  index.js             # JavaScript plugin (OPTIONAL)
  plugin.spi           # SpiralScript plugin (OPTIONAL, NEW)
  plugin.dsl           # Legacy DSL plugin (OPTIONAL)
  config.json          # Optional — runtime config
  config.schema.json   # Optional — config schema
```

### plugin.json (with new optional field):

```json
{
  "name": "my_plugin",
  "version": "1.0.0",
  "description": "Does something cool",
  "author": "yourname",
  "dependencies": {},
  "spi_version": "1.0"
}
```

### Loading priority

```
1. Try to load index.js  — if found, return it
2. Try to load plugin.spi — if found, compile it, return it
3. Try to load plugin.dsl — if found, compile via legacy path, return it
4. Return null
```

## 3. Syntax Rules

### 3.1 Comments

```
# This is a comment. Anything after # is ignored.
# Comments can be on their own line or after code:
COMMAND hello "Say hello"  # inline comment
```

### 3.2 Keywords

All keywords are UPPERCASE. The language is case-sensitive.

**Block starters** (each must have a matching `END`):

| Keyword | Purpose |
|---------|---------|
| `COMMAND` | Define a prefix command |
| `SLASH_COMMAND` | Define a slash command |
| `ON_BUTTON` | Handle a button interaction |
| `ON_SELECT` | Handle a select menu interaction |
| `ON_HOOK` | Handle a Discord event hook |
| `EMBED` | Build a rich embed |
| `IF` | Conditional branch |
| `ELSE IF` | Alternative conditional branch |
| `ELSE` | Default branch |
| `FOR` | Loop |
| `WHILE` | Loop (with safety limit) |
| `TRY` | Error-protected block |
| `SELECT` | Select menu definition |

**Single-line statements:**

| Keyword | Purpose |
|---------|---------|
| `SET` | Assign a variable |
| `REPLY` | Send a response message |
| `REPLY_EMBED` | Send the preceding EMBED block |
| `RESPONSE` | Set a static response (DSL compat) |
| `RESPONSE_POOL` | Start a random response pool (DSL compat) |
| `ALIASES` | Command aliases |
| `COOLDOWN` | Enforced cooldown in seconds |
| `REQUIRES_ARGS` | Error message if no args given |
| `REQUIRES_PERMISSION` | Required Discord permission |
| `TITLE` | Embed title |
| `DESCRIPTION` | Embed description |
| `THUMBNAIL` | Embed thumbnail URL |
| `IMAGE` | Embed image URL |
| `FOOTER` | Embed footer text |
| `TIMESTAMP` | Embed timestamp |
| `AUTHOR` | Embed author |
| `FIELD` | Embed field |
| `URL` | Embed URL |
| `BUTTON` | Add a button component |
| `OPTION` | Select menu option / Slash command option |
| `DB_SET` | Set database value |
| `DB_GET` | Get database value |
| `DB_ADD` | Add to database value |
| `DB_SUB` | Subtract from database value |
| `DB_DELETE` | Delete database key |
| `DB_HAS` | Check if key exists |
| `DB_LIST` | List all keys in a scope |
| `SEND` | Send message to another channel |
| `PLUGIN_API` | Call another plugin's API |
| `RUNTIME` | Access runtime properties |
| `CATCH` | Error handler block |
| `END` | Close any open block |

### 3.3 Variables

Variables are prefixed with `$`. Dots are used for property access.

```
$myvar
$user.id
$guild.name
$coins
```

Assignment uses `SET`:

```
SET $name = "hello"
SET $count = 0
SET $greeting = "Hello " + $user.name
```

### 3.4 Strings

```
SET $msg = "Hello world"
SET $msg = 'Hello world'
```

Inside strings, variables are interpolated using `${}`:

```
SET $msg = "Hello ${user.name}! You have ${coins} coins."
```

On action lines, bare `$var` also works:

```
REPLY "Hello $user.name!"
REPLY "Count: $count"
```

### 3.5 Numbers

```
SET $x = 42
SET $pi = 3.14
SET $negative = -10
```

### 3.6 Booleans

```
SET $flag = true
SET $flag = false
```

### 3.7 Block Structure

Every block starter has a matching `END`:

```
COMMAND greet "Greet someone"
  COOLDOWN 3
  REPLY "Hello!"
END
```

Nested blocks:

```
COMMAND check "Check something"
  IF $user.id == "123456"
    EMBED "#00FF00"
      TITLE "Admin Panel"
      DESCRIPTION "Welcome, admin!"
    END
    REPLY_EMBED
  ELSE
    REPLY "Access denied."
  END
END
```

### 3.8 Operators

| Category | Operators |
|----------|-----------|
| Arithmetic | `+` `-` `*` `/` `%` |
| Comparison | `==` `!=` `>` `<` `>=` `<=` |
| Logical | `AND` `OR` `NOT` |
| String | `CONTAINS` `STARTS_WITH` `ENDS_WITH` |
| Assignment | `=` |

## 4. Variables

### 4.1 Built-in Context Variables (read-only)

| Variable | Type | Description |
|----------|------|-------------|
| `$user.id` | string | User's Discord ID |
| `$user.name` | string | Username |
| `$user.display_name` | string | Nickname or username |
| `$user.avatar` | string | Avatar URL |
| `$user.mention` | string | `<@id>` mention string |
| `$user.bot` | bool | Is this user a bot? |
| `$user.created_at` | timestamp | Account creation time |
| `$user.joined_at` | timestamp | Server join time |
| `$user.color` | string | User's role color hex |
| `$guild.id` | string | Server ID |
| `$guild.name` | string | Server name |
| `$guild.icon` | string | Server icon URL |
| `$guild.member_count` | int | Total member count |
| `$guild.owner_id` | string | Server owner ID |
| `$guild.created_at` | timestamp | Server creation time |
| `$guild.boost_count` | int | Number of boosts |
| `$guild.boost_tier` | int | Boost tier |
| `$guild.role_count` | int | Number of roles |
| `$guild.emoji_count` | int | Number of emojis |
| `$channel.id` | string | Channel ID |
| `$channel.name` | string | Channel name |
| `$channel.mention` | string | Channel mention string |
| `$channel.topic` | string | Channel topic |
| `$channel.type` | string | Channel type |
| `$guild_id` | string | Shorthand for `$guild.id` |
| `$channel_id` | string | Shorthand for `$channel.id` |
| `$user_id` | string | Shorthand for `$user.id` |
| `$args` | string | All arguments joined by space |
| `$arg_count` | int | Number of arguments |
| `$args[0]` `$args[1]` ... | string | Individual arguments |
| `$bot.name` | string | Bot username |
| `$bot.id` | string | Bot user ID |
| `$bot.mention` | string | Bot mention string |
| `$bot.servers` | int | Number of servers |
| `$bot.users` | int | Total cached users |
| `$bot.uptime` | string | Human-readable uptime |
| `$bot.uptime_ms` | int | Uptime in milliseconds |
| `$bot.latency` | int | WebSocket latency in ms |
| `$timestamp` | int | Current Unix timestamp (seconds) |
| `$timestamp_ms` | int | Current Unix timestamp (milliseconds) |
| `$date` | string | Current date (YYYY-MM-DD) |
| `$time` | string | Current time (HH:MM:SS) |
| `$datetime` | string | Current date and time |
| `$random` | float | Random number 0.0 to 1.0 |
| `$mention.first` | string | First mentioned user ID |
| `$mention.first.name` | string | First mentioned user's name |
| `$mention.count` | int | Number of mentioned users |
| `$mention.users` | string | Comma-separated mentioned user IDs |
| `$interaction.value` | string | Selected value (ON_SELECT handler) |
| `$interaction.custom_id` | string | Button/select custom ID |

### 4.2 User-Defined Variables

```
SET $myvar = "hello"
SET $count = 0
SET $count = $count + 1
```

### 4.3 Variable Property Access

```
SET $name = $user.display_name
SET $server = $guild.name
```

### 4.4 Variable in String Interpolation

```
REPLY "Hello ${user.name}! Server: ${guild.name}"
REPLY $greeting
REPLY "Count: $count"
```

## 5. Commands

### 5.1 Prefix Commands (COMMAND)

```
COMMAND hello "Say hello to the bot"
  ALIASES hi, hey, greetings
  COOLDOWN 3
  REQUIRES_ARGS "Usage: !hello <name>"
  REQUIRES_PERMISSION SEND_MESSAGES
  REPLY "Hello ${user.name}!"
END
```

### 5.2 Slash Commands (SLASH_COMMAND)

```
SLASH_COMMAND greet "Greet a user"
  OPTION user target "Who to greet" REQUIRED
  OPTION string message "Your greeting" OPTIONAL
  COOLDOWN 5
  REQUIRES_PERMISSION SEND_MESSAGES
  SET $target = $interaction.target
  SET $msg = $interaction.message
  IF $msg == ""
    SET $msg = "Hello!"
  END
  REPLY "${msg} <@${target}>"
END
```

### 5.3 Internal/Hidden Commands

```
COMMAND _vote_like "Internal handler for vote buttons"
  HIDDEN
  DB_ADD user:likes 1
  REPLY "You liked it! Total likes: ${db_value}"
END
```

### 5.4 RESPONSE_POOL

```
COMMAND joke "Tell a random joke"
  RESPONSE_POOL
    Why don't scientists trust atoms? Because they make up everything!
    What do you call a fake noodle? An impasta!
    Why did the scarecrow win an award? He was outstanding in his field!
  END
END
```

## 6. Expressions and Operators

### 6.1 Arithmetic

```
SET $sum = $a + $b
SET $diff = $a - $b
SET $product = $a * $b
SET $quotient = $a / $b
SET $remainder = $a % $b
SET $total = $price * $quantity + $shipping
```

### 6.2 String Concatenation

```
SET $greeting = "Hello, " + $user.name + "!"
SET $full = $first + " " + $last
```

### 6.3 Comparison

```
$coins == 100
$coins != 0
$coins > 50
$coins >= 100
$coins < 10
$coins <= 5
$name == "admin"
```

### 6.4 Logical

```
$role == "admin" AND $verified == true
$coins > 0 OR $force == true
NOT $banned
NOT ($a == $b AND $c == $d)
```

### 6.5 String Tests

```
$message CONTAINS "hello"
$name STARTS_WITH "admin"
$email ENDS_WITH "@gmail.com"
```

### 6.6 Parentheses for Grouping

```
IF ($a == 1 OR $a == 2) AND $b == 3
```

### 6.7 Type Coercion Rules

| Operation | Behavior |
|-----------|----------|
| number + string | Number converted to string, result is concatenation |
| string + number | Number converted to string |
| number + number | Arithmetic addition |
| comparison across types | String vs string, number vs number; mismatched returns `false` |
| `SET $x = $y` where `$y` undefined | `$x` set to empty string `""` |

## 7. Conditionals (IF/ELSE)

### 7.1 Simple IF

```
IF $user.id == "123456789"
  REPLY "Hello, admin!"
END
```

### 7.2 IF/ELSE

```
IF $coins >= 100
  REPLY "You are rich!"
ELSE
  REPLY "Keep working!"
END
```

### 7.3 IF/ELSE IF/ELSE

```
IF $level >= 100
  SET $rank = "Legendary"
ELSE IF $level >= 50
  SET $rank = "Expert"
ELSE IF $level >= 10
  SET $rank = "Intermediate"
ELSE
  SET $rank = "Beginner"
END
REPLY "Your rank: $rank"
```

### 7.4 Nested IFs

```
IF $user.id == "123456"
  IF $guild.id == "999999"
    REPLY "Admin in the main server!"
  ELSE
    REPLY "Admin in another server."
  END
ELSE
  REPLY "Not an admin."
END
```

### 7.5 IF with DB checks

```
DB_GET user:banned
IF $db_value == "true"
  REPLY "You are banned from this command!"
  END
END
REPLY "Welcome back!"
```

### 7.6 IF with DB key existence

```
DB_HAS user:settings
IF $db_exists == true
  DB_GET user:settings
  REPLY "Your settings: ${db_value}"
ELSE
  REPLY "No settings found. Use !settings to configure."
END
```

### 7.7 IF with string tests

```
IF $args CONTAINS "giveaway"
  REPLY "Join the giveaway with !join!"
END
```

### 7.8 Comparison with variables

```
SET $min_level = 10
IF $level >= $min_level
  REPLY "You qualify!"
END
```

## 8. Loops

### 8.1 FOR...FROM...TO (numeric range)

```
FOR $i FROM 1 TO 5
  REPLY "Number: $i"
END
# Output: 1, 2, 3, 4, 5

FOR $i FROM 5 TO 1
  REPLY "Countdown: $i"
END
# Output: 5, 4, 3, 2, 1
```

### 8.2 FOR...IN (list iteration)

```
SET $fruits = "apple,banana,cherry"
FOR $fruit IN $fruits
  REPLY "I like $fruit"
END
```

### 8.3 WHILE loop

```
SET $i = 0
WHILE $i < 5
  SET $i = $i + 1
  REPLY "Step $i"
END
```

**Safety:** Max 1000 iterations per WHILE, max 100 per FOR.

### 8.4 BREAK and CONTINUE

```
FOR $i FROM 1 TO 100
  IF $i == 5
    CONTINUE
  END
  IF $i == 10
    BREAK
  END
  REPLY "$i"
END
# Output: 1, 2, 3, 4, 6, 7, 8, 9
```

## 9. Database Operations

### 9.1 DB Scoping

| Prefix | Scope | Storage Key Pattern | Description |
|--------|-------|---------------------|-------------|
| `user:` | Per-user | `user.{userId}.{key}` | Isolated per user |
| `guild:` | Per-guild | `guild.{guildId}.{key}` | Shared in server |
| `global:` | Global | `{key}` | Shared everywhere |

```
DB_SET user:coins 100           # Stored as user.123456.coins = 100
DB_SET guild:welcome "#general" # Stored as guild.789012.welcome = #general
DB_SET global:total_commands 0  # Stored as total_commands = 0
```

### 9.2 DB_SET

```
DB_SET user:coins 100
DB_SET guild:welcome_channel $channel.id
DB_SET user:bio "I am a bot user"
DB_SET user:last_seen $timestamp
DB_SET user:coins $new_balance
DB_SET user:coins $coins + $reward
```

### 9.3 DB_GET

```
DB_GET user:coins
REPLY "You have ${db_value} coins."
```

### 9.4 DB_ADD (dynamic amounts!)

```
DB_ADD user:coins 100           # Add hardcoded 100
DB_ADD user:coins $reward       # Add variable amount
DB_ADD user:coins $base * 2     # Add expression result
DB_ADD guild:total_commands 1   # Increment counter
```

### 9.5 DB_SUB

```
DB_SUB user:coins 50
DB_SUB user:coins $cost
```

### 9.6 DB_DELETE

```
DB_DELETE user:temp_data
DB_DELETE guild:old_settings
```

### 9.7 DB_HAS

```
DB_HAS user:premium
IF $db_exists == true
  REPLY "You are a premium user!"
ELSE
  REPLY "You are a free user."
END
```

### 9.8 DB_LIST

```
DB_LIST user:
REPLY "Your data keys: ${db_value}"
```

## 10. Responses and Messages

### 10.1 REPLY

```
REPLY "Hello ${user.name}!"
REPLY $variable
REPLY "Count: $count"
```

### 10.2 REPLY_EMBED

```
EMBED "#00FF00"
  TITLE "Success!"
  DESCRIPTION "Your action was completed."
END
REPLY_EMBED
```

### 10.3 RESPONSE (DSL compat)

```
RESPONSE "Hello ${user.name}!"
```

### 10.4 RESPONSE_POOL (DSL compat)

```
RESPONSE_POOL
  Hello!
  Hey there!
  Hi, ${user.name}!
END
```

### 10.5 REPLY EPHEMERAL

```
REPLY "Only you can see this." EPHEMERAL
```

## 11. Rich Embeds

### 11.1 Full Embed Syntax

```
EMBED "#FF0000"
  TITLE "My Embed Title"
  URL "https://example.com"
  DESCRIPTION "This is the description text."
  AUTHOR "Author Name" "https://icon.url" "https://click.url"
  THUMBNAIL "https://thumbnail.url"
  IMAGE "https://image.url"
  FOOTER "Footer text" "https://footer-icon.url"
  TIMESTAMP
  FIELD "Field Name" "Field Value"
  FIELD "Inline Field" "Value" INLINE
  FIELD "Another Inline" "Value" INLINE
END
REPLY_EMBED
```

### 11.2 Embed Field Definitions

| Sub-keyword | Arguments | Description |
|-------------|-----------|-------------|
| `TITLE` | `"text"` | Embed title |
| `URL` | `"url"` | Clickable link on title |
| `DESCRIPTION` | `"text"` | Main body text |
| `AUTHOR` | `"name" "icon_url" "url"` | Author bar |
| `THUMBNAIL` | `"url"` | Small image top-right |
| `IMAGE` | `"url"` | Large image below description |
| `FOOTER` | `"text" "icon_url"` | Footer bar |
| `TIMESTAMP` | (no args) | Current timestamp |
| `FIELD` | `"name" "value" [INLINE]` | Add a field (up to 25) |

### 11.3 Embed with Variables

```
EMBED "#00FF00"
  TITLE "${user.name}'s Profile"
  DESCRIPTION "Level: $level\nXP: $xp\nCoins: $coins"
  THUMBNAIL $user.avatar
  FOOTER "Requested by ${user.name}" $user.avatar
  TIMESTAMP
END
REPLY_EMBED
```

### 11.4 Embed with Database Values

```
DB_GET user:coins
EMBED "#FFD700"
  TITLE "Your Balance"
  DESCRIPTION "You have ${db_value} coins."
END
REPLY_EMBED
```

## 12. Buttons and Select Menus

### 12.1 Button Declaration

```
COMMAND vote "Vote on something"
  EMBED "#FF6600"
    TITLE "Vote"
    DESCRIPTION "Pick an option below!"
  END
  BUTTON "Yes" STYLE Primary ACTION _vote_yes
  BUTTON "No" STYLE Danger ACTION _vote_no
  BUTTON "Maybe" STYLE Secondary ACTION _vote_maybe
  REPLY_EMBED
END
```

### 12.2 Button Styles

| Style | Visual | Use Case |
|-------|--------|----------|
| `Primary` | Blue | Positive actions |
| `Secondary` | Gray | Neutral actions |
| `Success` | Green | Approval |
| `Danger` | Red | Destructive actions |
| `Link` | Gray with arrow | Opens a URL |

### 12.3 Button with Link

```
BUTTON "Visit Website" STYLE Link LINK "https://example.com"
```

### 12.4 Button Handler (ON_BUTTON)

```
ON_BUTTON _vote_yes
  DB_ADD guild:votes_yes 1
  REPLY "You voted YES! Total: ${db_value}"
END
```

### 12.5 Select Menu Declaration

```
COMMAND colorpick "Pick a color"
  SELECT "Choose your favorite color"
    OPTION "Red" VALUE red
    OPTION "Blue" VALUE blue
    OPTION "Green" VALUE green
    OPTION "Yellow" VALUE yellow
  END
  REPLY "Pick a color from the menu below:"
END
```

### 12.6 Select Menu with Multiple Selections

```
COMMAND preferences "Set your preferences"
  SELECT "Choose topics" MULTI
    OPTION "Gaming" VALUE gaming
    OPTION "Music" VALUE music
    OPTION "Art" VALUE art
    OPTION "Code" VALUE code
  END
  REPLY "Select your interests:"
END
```

### 12.7 Select Menu Handler (ON_SELECT)

```
ON_SELECT _colorpick_handler
  SET $chosen = $interaction.value
  DB_SET user:color $chosen
  REPLY "Color set to: $chosen"
END
```

## 13. Slash Command Options

### 13.1 Option Declaration

```
SLASH_COMMAND greet "Greet a user"
  OPTION user target "Who to greet" REQUIRED
  OPTION string message "Your greeting message" OPTIONAL
  OPTION boolean silent "Send silently" OPTIONAL
END
```

### 13.2 Option Types

| Type | Description | Access |
|------|-------------|--------|
| `user` | Discord user mention | `$interaction.target` = user ID |
| `string` | Free-form text | `$interaction.<name>` |
| `integer` | Whole number | `$interaction.<name>` |
| `number` | Decimal number | `$interaction.<name>` |
| `boolean` | True/false toggle | `$interaction.<name>` |
| `channel` | Channel mention | `$interaction.<name>` = channel ID |
| `role` | Role mention | `$interaction.<name>` = role ID |
| `attachment` | File upload | `$interaction.<name>` = attachment URL |

### 13.3 Accessing Option Values

```
SLASH_COMMAND ban "Ban a user"
  OPTION user target "Who to ban" REQUIRED
  OPTION string reason "Reason for ban" OPTIONAL
  SET $target = $interaction.target
  SET $reason = $interaction.reason
  IF $reason == ""
    SET $reason = "No reason provided"
  END
  REPLY "Banning <@$target> for: $reason"
END
```

## 14. Cooldowns

### 14.1 Declaration

```
COOLDOWN 5
```

### 14.2 Enforcement

Unlike the old DSL which parsed but never enforced cooldowns, SpiralScript enforces them at runtime via a per-user timestamp Map.

### 14.3 Custom Cooldown Messages

```
COOLDOWN 10 "Slow down! Wait $cooldown_remaining seconds."
```

### 14.4 Per-User vs Per-Guild

```
COOLDOWN 5                    # Per-user (default)
COOLDOWN 5 GLOBAL             # Per-guild (all users share one timer)
COOLDOWN 5 SERVER             # Alias for GLOBAL
```

## 15. Permissions

### 15.1 Declaration

```
REQUIRES_PERMISSION BAN_MEMBERS
```

### 15.2 Multiple Permissions (any of)

```
REQUIRES_PERMISSION BAN_MEMBERS, KICK_MEMBERS
```

### 15.3 Multiple Permissions (all required)

```
REQUIRES_PERMISSION ALL BAN_MEMBERS, KICK_MEMBERS
```

### 15.4 Custom Error Message

```
REQUIRES_PERMISSION BAN_MEMBERS "You need to be a moderator to use this!"
```

## 16. Context Variables (Full Reference)

See Section 4.1 for the complete table of 50+ built-in variables across user, guild, channel, bot, timestamp, mention, and interaction categories.

## 17. Mentions and Member Info

```
IF $mention.count > 0
  SET $target = $mention.first
  REPLY "You mentioned ${mention.first.name}!"
ELSE
  REPLY "Please mention someone."
END
```

### Discord Timestamps

```
SET $now = $timestamp
REPLY "Current time: <t:${now}:T>"
REPLY "Joined: <t:${user.joined_at}:R>"
REPLY "Account created: <t:${user.created_at}:F>"
```

Format specifiers: `t` (short time), `T` (long time), `d` (short date), `D` (long date), `f` (short date/time), `F` (long date/time), `R` (relative).

## 18. Random Numbers and Selection

### RANDOM

```
SET $roll = RANDOM 1 6           # Random integer 1-6
SET $percent = RANDOM 1 100      # Random integer 1-100
```

### PICK

```
SET $fruit = PICK "apple" "banana" "cherry"
REPLY "Today's fruit: $fruit"
```

## 19. String Operations

### UPPER / LOWER

```
SET $upper = UPPER $text
SET $lower = LOWER $text
```

### LENGTH

```
SET $len = LENGTH $text
REPLY "Your name is $len characters long."
```

### SUBSTR

```
SET $sub = SUBSTR $text 0 5     # Characters 0-4
```

### TRIM

```
SET $clean = TRIM $text
```

### REPLACE

```
SET $fixed = REPLACE $text "bad" "good"
```

### SPLIT / SPLIT_COUNT

```
SET $items = "apple,banana,cherry"
SET $first = SPLIT $items "," 0     # "apple"
SET $count = SPLIT_COUNT $items "," # 3
```

### TYPEOF

```
SET $t = TYPEOF $value
REPLY "This is a $t"
```

## 20. Error Handling

### TRY / CATCH

```
TRY
  SET $response = FETCH "https://api.example.com/data"
  REPLY "Data: $response"
CATCH $error
  REPLY "Failed to fetch data: $error"
END
```

### TRY without CATCH (silent)

```
TRY
  PLUGIN_API spiral_economy getBalance $user.id
END
```

### Nested TRY

```
TRY
  TRY
    SET $data = FETCH "https://api1.example.com"
  CATCH $inner_error
    SET $data = FETCH "https://api2.example.com"
  END
  REPLY "$data"
CATCH $outer_error
  REPLY "Both APIs failed: $outer_error"
END
```

## 21. Runtime and Plugin API Access

### RUNTIME

```
SET $uptime = RUNTIME uptime
SET $server_count = RUNTIME servers
SET $user_count = RUNTIME users
SET $latency = RUNTIME latency
SET $prefix = RUNTIME prefix
SET $bot_name = RUNTIME bot_name
SET $plugin_count = RUNTIME plugins
SET $command_count = RUNTIME commands
```

### PLUGIN_API

```
SET $balance = PLUGIN_API spiral_economy getBalance $user.id
REPLY "Your balance: $balance"
PLUGIN_API spiral_economy addBalance $user.id $amount
```

### GET_CONFIG

```
SET $currency = GET_CONFIG spiral_economy currency_symbol
REPLY "Balance: $currency$balance"
```

### EMIT_HOOK

```
EMIT_HOOK "econ:paid" "$user.id" "$target_id" "$amount"
```

## 22. Sending to Other Channels

### SEND

```
SEND "Welcome to the server!" TO channel:123456789012345678
```

### SEND with variable channel

```
DB_GET guild:log_channel
SEND "User ${user.name} used a command." TO channel:$db_value
```

### SEND_EMBED

```
EMBED "#FF0000"
  TITLE "Alert"
  DESCRIPTION "Something happened!"
END
SEND_EMBED TO channel:123456789012345678
```

### DM a user

```
SEND "Hello! This is a private message." TO user:$user.id
```

## 23. Event Hooks

### ON_HOOK

```
ON_HOOK message_received
  IF $message.content CONTAINS "hello bot"
    REPLY "Hello there!"
  END
END
```

### Available Hooks

| Hook Name | Payload Variables |
|-----------|-------------------|
| `message_received` | `$message.content`, `$message.id`, `$message.author` |
| `interaction_received` | `$interaction.type`, `$interaction.custom_id` |
| `bot_ready` | `$bot.name`, `$bot.id`, `$bot.servers` |
| `guild_joined` | `$guild.id`, `$guild.name`, `$guild.member_count` |
| `guild_left` | `$guild.id`, `$guild.name` |
| `presence_update` | `$user.id`, `$user.status`, `$user.old_status` |
| `voice_state_update` | `$user.id`, `$channel.id` |
| `reaction_add` | `$user.id`, `$message.id`, `$reaction.emoji` |
| `reaction_remove` | `$user.id`, `$message.id`, `$reaction.emoji` |
| `bot_shutdown` | (no payload) |

## 24. Compilation Target

The SpiralScript compiler transforms `.spi` files into standard Spiralcord plugin module objects.

### Module Structure

```javascript
module.exports = {
  init: async (config, runtime) => {},
  commands: {
    command_name: {
      description: "...",
      usage: "...",
      slash: true/false,
      execute: async (message, args, runtime) => { /* compiled body */ }
    }
  },
  hooks: {
    interaction_received: async (payload, runtime) => { /* dispatch */ },
    message_received: async (payload, runtime) => { /* ON_HOOK handlers */ }
  },
  api: {}
};
```

### Variable Resolution

```javascript
// Uses /\$\{([^}]+)\}/g regex — correctly handles dots
// Old DSL used /\{(\w+)\}/g which BROKE on {user.id}
const ctx = new Map();
ctx.set('user.id', message.author.id);
ctx.set('user.name', message.author.username);
// ... 50+ context variables

function resolveVar(name) { return ctx.get(name) ?? name; }
function resolveStr(text) {
  return text.replace(/\$\{([^}]+)\}/g, (_, k) => resolveVar(k) ?? '');
}
```

### Cooldown Enforcement

```javascript
const _cooldowns = new Map();
const _userId = message.author.id;
const _now = Date.now();
const _last = _cooldowns.get(_userId) || 0;
if (_now - _last < _cooldownMs) {
  const _remaining = Math.ceil((_cooldownMs - (_now - _last)) / 1000);
  return message.reply(`Please wait ${_remaining} seconds.`);
}
_cooldowns.set(_userId, _now);
```

### DB Operations

```javascript
// DB_GET user:coins
const _key = `user.${message.author.id}.coins`;
const _val = runtime.db.get(_key);
ctx.set('db_value', _val !== null ? String(_val) : '0');

// DB_SET user:coins 100
runtime.db.set(_key, 100);

// DB_ADD user:coins $reward (dynamic!)
const _amount = resolveVar('reward');
runtime.db.add(_key, Number(_amount) || 0);

// DB_SUB user:coins 50
runtime.db.add(_key, -(Number(50) || 0));

// DB_HAS user:premium
ctx.set('db_exists', runtime.db.has(_key));
```

### IF/ELSE

```javascript
{
  const _cond = Number(resolveVar('coins')) >= 100;
  if (_cond) {
    await message.reply(resolveStr("Rich!"));
    return;
  } else {
    await message.reply(resolveStr("Poor!"));
    return;
  }
}
```

### FOR Loop

```javascript
{
  for (let _i = 1; _i <= 5; _i++) {
    ctx.set('i', String(_i));
    await message.reply(resolveStr("Number: $i"));
  }
}
```

### Embed

```javascript
const { EmbedBuilder } = require('discord.js');
const _embed = new EmbedBuilder();
_embed.setColor('#FF0000');
_embed.setTitle(resolveStr("Hello"));
_embed.setDescription(resolveStr("World"));
_embed.addFields({ name: resolveStr("Name"), value: resolveStr("Value"), inline: true });
await message.reply({ embeds: [_embed] });
```

### Button/Select

```javascript
const { ActionRowBuilder, ButtonBuilder, ButtonStyle } = require('discord.js');
const _row = new ActionRowBuilder();
_row.addComponents(
  new ButtonBuilder().setCustomId('_vote_yes').setLabel('Yes').setStyle(ButtonStyle.Primary)
);
await message.reply({ embeds: [_embed], components: [_row] });
```

## 25. Migration from Old DSL

### Automatic

Existing `.dsl` files continue to work unchanged. The legacy compiler path is preserved.

### Manual Migration

To upgrade a `.dsl` file to `.spi`:

1. Rename `plugin.dsl` to `plugin.spi`
2. Replace `{user.name}` with `${user.name}` in strings
3. Replace `{guild.name}` with `${guild.name}` in strings
4. Replace `{args}` with `$args` or `${args}`
5. Replace `{db_value}` with `${db_value}`
6. Replace `DB_SET key value` with `DB_SET user:key value` (add scope prefix)
7. Replace `DB_GET key` with `DB_GET user:key` (add scope prefix)
8. Replace `DB_ADD key 10` with `DB_ADD user:key 10` (add scope prefix)
9. Replace `DB_DELETE key` with `DB_DELETE user:key` (add scope prefix)

## 26. Complete Examples

### Example 1: Welcome Plugin

```spi
# spiral_welcome - Greets new members

ON_HOOK guild_joined
  EMBED "#00FF00"
    TITLE "Welcome to ${guild.name}!"
    DESCRIPTION "Hello ${user.mention}! We're glad to have you here."
    THUMBNAIL $user.avatar
    FOOTER "You are member #${guild.member_count}"
    TIMESTAMP
  END
  SEND_EMBED TO channel:welcome
END
```

### Example 2: Economy Plugin

```spi
# spiral_economy - Balance, daily, work, pay

SLASH_COMMAND balance "Check your balance"
  COOLDOWN 3
  DB_GET user:coins
  EMBED "#FFD700"
    TITLE "${user.name}'s Balance"
    DESCRIPTION "You have ${db_value} coins."
    FOOTER "Economy System"
  END
  REPLY_EMBED EPHEMERAL
END

SLASH_COMMAND daily "Claim daily reward"
  COOLDOWN 86400 "You already claimed today! Wait $cooldown_remaining."
  DB_ADD user:coins 100
  EMBED "#00FF00"
    TITLE "Daily Reward"
    DESCRIPTION "You received 100 coins!\nNew balance: ${db_value} coins."
  END
  REPLY_EMBED EPHEMERAL
END

SLASH_COMMAND pay "Pay another user"
  OPTION user target "Who to pay" REQUIRED
  OPTION integer amount "Amount to pay" REQUIRED
  DB_GET user:coins
  SET $balance = $db_value
  SET $pay_amount = $interaction.amount
  SET $target_id = $interaction.target
  IF $pay_amount <= 0
    REPLY "Amount must be positive!" EPHEMERAL
  ELSE IF $pay_amount > $balance
    REPLY "Insufficient funds! You have ${db_value} coins." EPHEMERAL
  ELSE
    DB_SUB user:coins $pay_amount
    DB_ADD guild:${target_id} $pay_amount
    REPLY "Paid $pay_amount coins to <@${target_id}>!" EPHEMERAL
  END
END
```

### Example 3: Poll with Buttons

```spi
# spiral_poll - Create polls with buttons

SLASH_COMMAND poll "Create a poll"
  OPTION string question "Poll question" REQUIRED
  EMBED "#0099FF"
    TITLE "$args"
    DESCRIPTION "Use the buttons to vote!"
    FOOTER "Poll by ${user.name}"
    TIMESTAMP
  END
  BUTTON "Yes" STYLE Success ACTION _poll_yes
  BUTTON "No" STYLE Danger ACTION _poll_no
  BUTTON "Abstain" STYLE Secondary ACTION _poll_abstain
  REPLY_EMBED
END

ON_BUTTON _poll_yes
  DB_ADD guild:poll_yes 1
  REPLY "You voted YES! Total: ${db_value}"
END

ON_BUTTON _poll_no
  DB_ADD guild:poll_no 1
  REPLY "You voted NO! Total: ${db_value}"
END

ON_BUTTON _poll_abstain
  DB_ADD guild:poll_abstain 1
  REPLY "You abstained. Total: ${db_value}"
END
```

### Example 4: Moderation

```spi
# spiral_moderation - Ban, kick, mute, warn

SLASH_COMMAND ban "Ban a user"
  OPTION user target "Who to ban" REQUIRED
  OPTION string reason "Reason" OPTIONAL
  REQUIRES_PERMISSION BAN_MEMBERS "You need BAN_MEMBERS permission."
  SET $target = $interaction.target
  SET $reason = $interaction.reason
  IF $reason == ""
    SET $reason = "No reason provided"
  END
  DB_ADD guild:bans 1
  REPLY "Banned <@${target}> for: $reason"
END

SLASH_COMMAND warn "Warn a user"
  OPTION user target "Who to warn" REQUIRED
  OPTION string reason "Reason" OPTIONAL
  REQUIRES_PERMISSION MANAGE_MESSAGES
  SET $target = $interaction.target
  SET $reason = $interaction.reason
  DB_ADD guild:warnings_${target} 1
  DB_GET guild:warnings_${target}
  REPLY "<@${target}> has been warned. Total warnings: ${db_value}"
END
```

## 27. EBNF Grammar (Simplified)

```ebnf
program       = block* ;
block         = command | slashCommand | onButton | onSelect | onHook | embedBlock
              | ifBlock | forBlock | whileBlock | tryBlock | selectBlock ;
command       = "COMMAND" IDENT STRING blockBody "END" ;
slashCommand  = "SLASH_COMMAND" IDENT STRING blockBody "END" ;
onButton      = "ON_BUTTON" IDENT blockBody "END" ;
onSelect      = "ON_SELECT" IDENT blockBody "END" ;
onHook        = "ON_HOOK" IDENT blockBody "END" ;
embedBlock    = "EMBED" STRING embedBody "END" ;
ifBlock       = "IF" expr blockBody ("ELSE" "IF" expr blockBody)* ("ELSE" blockBody)? "END" ;
forBlock      = "FOR" VAR ("FROM" expr "TO" expr | "IN" expr) blockBody "END" ;
whileBlock    = "WHILE" expr blockBody "END" ;
tryBlock      = "TRY" blockBody ("CATCH" VAR blockBody)? "END" ;
selectBlock   = "SELECT" STRING ("MULTI")? option* "END" ;

blockBody     = statement* ;
statement     = setStmt | replyStmt | replyEmbed | responseStmt | dbStmt
              | buttonStmt | optionStmt | sendStmt | pluginApiStmt | runtimeStmt
              | emitHookStmt | cooldownStmt | requiresStmt | aliasesStmt
              | hiddenStmt | ephemeralStmt ;

setStmt       = "SET" VAR "=" expr ;
replyStmt     = "REPLY" expr ("EPHEMERAL")? ;
replyEmbed    = "REPLY_EMBED" ;
responseStmt  = "RESPONSE" STRING ;
dbStmt        = "DB_" ("SET" | "GET" | "ADD" | "SUB" | "DELETE" | "HAS" | "LIST")
                (SCOPE_PREFIX)? IDENT expr? ;
buttonStmt    = "BUTTON" STRING "STYLE" STYLE "ACTION" IDENT ;
              | "BUTTON" STRING "STYLE" "Link" "LINK" STRING ;
optionStmt    = "OPTION" TYPE IDENT STRING ("REQUIRED" | "OPTIONAL") ;
              | "OPTION" STRING "VALUE" IDENT ;
sendStmt      = "SEND" expr "TO" ("channel:" | "user:") expr ;
pluginApiStmt = "PLUGIN_API" IDENT IDENT expr* ;
runtimeStmt   = "RUNTIME" IDENT ;
emitHookStmt  = "EMIT_HOOK" STRING expr* ;
cooldownStmt  = "COOLDOWN" NUMBER (STRING)? ("GLOBAL" | "SERVER")? ;
requiresStmt  = "REQUIRES_" ("ARGS" STRING | "PERMISSION" IDENT ("," IDENT)* ("ALL")? (STRING)?) ;
aliasesStmt   = "ALIASES" IDENT ("," IDENT)* ;
hiddenStmt    = "HIDDEN" ;

expr          = term (("+" | "-" | "*" | "/" | "%" | "AND" | "OR" | "==" | "!=" | ">" | "<" | ">=" | "<=" | "CONTAINS" | "STARTS_WITH" | "ENDS_WITH") term)* ;
term          = VAR | STRING | NUMBER | "true" | "false" | "(" expr ")" | "NOT" term
              | "RANDOM" expr expr | "PICK" STRING+ | "UPPER" expr | "LOWER" expr
              | "LENGTH" expr | "SUBSTR" expr expr expr | "TRIM" expr
              | "REPLACE" expr expr expr | "SPLIT" expr expr expr
              | "SPLIT_COUNT" expr expr | "TYPEOF" expr ;

VAR           = "$" IDENT ("." IDENT)* ("[" NUMBER "]")? ;
IDENT         = [a-zA-Z_][a-zA-Z0-9_]* ;
STRING        = '"' [^"]* '"' | "'" [^"]* "'" ;
NUMBER        = [0-9]+ ("." [0-9]+)? ;
STYLE         = "Primary" | "Secondary" | "Success" | "Danger" | "Link" ;
TYPE          = "user" | "string" | "integer" | "number" | "boolean" | "channel" | "role" | "attachment" ;
SCOPE_PREFIX  = "user:" | "guild:" | "global:" ;
```

---

# PLUGIN MARKETPLACE SYSTEM

## 1. Enhanced Registry Format

### Registry JSON Schema

The registry is a single JSON file (`registry.json`) hosted in the GitHub repo `isam-ahmed0/spiral-plugins`. Zero infrastructure cost, automatic CDN via `raw.githubusercontent.com`.

```json
{
  "$schema": "https://spiralcord.dev/schemas/registry/v1.json",
  "version": 1,
  "updated": "2026-07-26T12:00:00Z",
  "spiralcord_version": "100.0.0",
  "plugins": [
    {
      "name": "spiral_economy",
      "slug": "spiral-economy",
      "version": "1.2.0",
      "description": "Full economy system with balance, daily rewards, work, payments, and shop",
      "long_description": "A complete Discord economy plugin featuring balance tracking, daily claim rewards, a work system with cooldowns, user-to-user payments, and a configurable item shop.",
      "author": {
        "name": "isam-ahmed0",
        "github": "isam-ahmed0",
        "discord_id": "123456789012345678",
        "website": "https://isam.dev"
      },
      "repository": "https://github.com/isam-ahmed0/spiral-economy",
      "license": "MIT",
      "icon": "https://raw.githubusercontent.com/isam-ahmed0/spiral-plugins/main/icons/spiral_economy.png",
      "tags": ["economy", "currency", "leaderboard", "gambling"],
      "category": "economy",
      "type": "js",
      "verified": true,
      "official": false,
      "featured": true,
      "compatibility": {
        "spiralcord_min": "2.0.0",
        "spiralcord_max": "101.0.0",
        "node_min": "16.0.0"
      },
      "dependencies": [],
      "optional_dependencies": ["spiral_ai"],
      "hooks": ["bot_ready", "message_received"],
      "commands_count": 5,
      "install_count": 1520,
      "last_updated": "2026-07-20T08:30:00Z",
      "created": "2026-03-15T10:00:00Z",
      "rating": { "average": 4.7, "count": 89 },
      "screenshots": [],
      "changelog": "https://github.com/isam-ahmed0/spiral-economy/blob/main/CHANGELOG.md",
      "deprecated": false,
      "deprecation_message": null,
      "replacement": null
    }
  ]
}
```

### Plugin Entry Fields

| Field | Type | Required | Description |
|-------|------|----------|-------------|
| `name` | string | Yes | Unique identifier matching `plugin.json` name |
| `slug` | string | Yes | URL-friendly name (kebab-case) |
| `version` | string | Yes | Semver of latest version |
| `description` | string | Yes | Short description (max 160 chars) |
| `long_description` | string | No | Full description (markdown) |
| `author` | object | Yes | Author info (name, github, discord_id, website) |
| `repository` | string | Yes | GitHub repo URL |
| `license` | string | Yes | SPDX license identifier |
| `icon` | string | No | URL to 256x256 PNG icon |
| `tags` | string[] | Yes | Search tags (max 8) |
| `category` | enum | Yes | Primary category |
| `type` | enum | Yes | `"js"` or `"spi"` |
| `verified` | boolean | Yes | Reviewed by Spiralcord team |
| `official` | boolean | Yes | Made by Spiralcord maintainers |
| `featured` | boolean | Yes | Highlighted on homepage |
| `compatibility` | object | Yes | Version constraints |
| `dependencies` | string[] | Yes | Required plugin names |
| `optional_dependencies` | string[] | No | Recommended plugins |
| `hooks` | string[] | Yes | Hook events used |
| `commands_count` | number | Yes | Number of commands |
| `install_count` | number | Yes | Total installs |
| `last_updated` | ISO 8601 | Yes | Last update timestamp |
| `created` | ISO 8601 | Yes | First published date |
| `rating` | object | No | `{ average, count }` |
| `screenshots` | string[] | No | Screenshot URLs |
| `changelog` | string | No | Changelog URL |
| `deprecated` | boolean | Yes | Whether deprecated |
| `deprecation_message` | string | No | Why deprecated |
| `replacement` | string | No | Name of replacement |

### Categories

```
economy, moderation, utility, fun, social, ai, music, admin,
logging, leveling, automation, api, core, other
```

### Legacy Compatibility

Detection logic for backward compat:
```
If registry content starts with "{": parse as JSON (new format)
If registry content starts with "#" or "name:": parse as txt (old format)
```

## 2. Registry Storage Architecture

### GitHub-Based (No Server)

- Zero infrastructure cost
- Automatic CDN via `raw.githubusercontent.com`
- Git history = built-in versioning
- PR-based submission = natural code review

### Repository Structure

```
spiral-plugins/
  registry.json              # Main registry (enhanced format)
  registry.txt               # Legacy format (deprecated)
  schemas/
    registry-v1.schema.json  # JSON Schema
  icons/                     # 256x256 plugin icons
  screenshots/               # Plugin screenshots
  scripts/
    validate.js              # CI validation
    build-stats.js           # Stats aggregation
  .github/
    ISSUE_TEMPLATE/
      submit-plugin.md       # Submission template
    workflows/
      validate-registry.yml  # PR validation
      update-stats.yml       # Nightly stats
  CONTRIBUTING.md
  README.md
```

### Cache Strategy

```
~/.spiralcord/
  cache/
    registry.json          # Full registry cache
    registry.json.meta     # Cache metadata
    plugins/               # Per-plugin icon cache
    stats/
      downloads.json       # Local download counter
```

Cache invalidation:
1. TTL-based: 1 hour default (configurable via `spiral.json` `registryCacheTTL`)
2. Hash-based: Compare `Content-SHA256` header
3. Explicit: `spiral market refresh` forces re-fetch
4. On install: Always fetch fresh metadata

### Fallback Chain

```
1. Try registry.json from GitHub
2. On success: cache locally
3. On failure: use cached registry.json
4. On failure: try legacy registry.txt
5. On failure: return empty registry with warning
```

## 3. CLI: `spiral market` Command Suite

```
spiral market                          # Homepage (featured + recent)
spiral market browse [category]        # Browse by category
spiral market search <query>           # Search by name, tag, description
spiral market install <name-or-slug>   # Install from marketplace
spiral market info <name-or-slug>      # Detailed plugin info
spiral market rate <name> <1-5>        # Rate a plugin
spiral market submit                   # Submit a plugin walkthrough
spiral market update [name]            # Update marketplace plugins
spiral market remove <name>            # Remove a plugin
spiral market refresh                  # Force refresh registry
spiral market trending                 # Most-installed plugins
spiral market new                      # Newly added plugins
spiral market mine                     # Installed plugins
spiral market author <github-user>     # Plugins by author
spiral market compat [version]         # Compatibility check
spiral market stats                    # Marketplace statistics
spiral market --web                    # Open web marketplace
```

### Homepage Display

```
╔══════════════════════════════════════════════════════════╗
║           SPIRALCORD MARKETPLACE  v1.0.0               ║
╠══════════════════════════════════════════════════════════╣
║                                                          ║
║  Featured Plugins:                                       ║
║  ★ spiral_economy    v1.2.0  economy                     ║
║    Full economy system with shop & leaderboard           ║
║    by isam-ahmed0  |  1,520 installs  |  ★ 4.7           ║
║                                                          ║
║  Trending:                                               ║
║    1. spiral_leveling   v1.5.0  +320 this week           ║
║    2. spiral_tickets    v1.1.2  +280 this week           ║
║    3. spiral_welcome    v2.0.0  +210 this week           ║
║                                                          ║
║  Recently Updated:                                       ║
║    spiral_moderation  v1.3.0  (2 days ago)               ║
║    spiral_reminders   v1.0.5  (3 days ago)               ║
║                                                          ║
║  Categories: economy | moderation | fun | ai | music     ║
╚══════════════════════════════════════════════════════════╝
```

### Search Display

```
spiral market search "economy"

Search results for "economy" (3 found):

  ★ spiral_economy    v1.2.0  |  1,520 installs  |  ★ 4.7
    Full economy system with balance, daily rewards, shop
    Tags: economy, currency, leaderboard
    Category: economy  |  Author: isam-ahmed0

    spiral_shop        v1.0.0  |  420 installs  |  ★ 4.2
      Simple shop plugin for buying/selling items

    spiral_gambling    v0.9.0  |  180 installs  |  ★ 3.8
      Casino games - slots, blackjack, roulette
```

### Info Display

```
spiral market info spiral_economy

╔══════════════════════════════════════════════════════════╗
║  spiral_economy  v1.2.0                     [VERIFIED]   ║
╠══════════════════════════════════════════════════════════╣
║  Full economy system with balance, daily rewards,        ║
║  work, payments, shop, and leaderboards.                 ║
║                                                          ║
║  Author:     isam-ahmed0 (GitHub)                        ║
║  License:    MIT                                         ║
║  Category:   economy                                     ║
║  Tags:       economy, currency, leaderboard, gambling    ║
║  Type:       JavaScript                                  ║
║                                                          ║
║  Rating:     ★★★★★ 4.7 (89 ratings)                     ║
║  Installs:   1,520                                       ║
║  Updated:    2026-07-20 (6 days ago)                     ║
║                                                          ║
║  Compatibility:                                          ║
║    Spiralcord:  >= 2.0.0 and < 101.0.0                  ║
║    Node.js:     >= 16.0.0                                ║
║                                                          ║
║  Commands: /balance, /daily, /work, /pay, /leaderboard   ║
║  Dependencies: none                                      ║
║  Optional:      spiral_ai                                ║
║                                                          ║
║  Actions:                                                ║
║    spiral market install spiral_economy                  ║
║    spiral market rate spiral_economy <1-5>               ║
╚══════════════════════════════════════════════════════════╝
```

## 4. Web Marketplace

### API Endpoints

```
GET  /api/market/registry            # Full registry JSON
GET  /api/market/plugins             # Plugin list (paginated, filterable)
GET  /api/market/plugins/:slug       # Single plugin detail
POST /api/market/plugins/:slug/rate  # Rate a plugin
GET  /api/market/featured            # Featured plugins
GET  /api/market/trending            # Trending plugins
GET  /api/market/categories          # Categories with counts
GET  /api/market/author/:github      # Plugins by author
GET  /api/market/installed           # Installed plugins + registry data
GET  /api/market/compatibility       # Compatible plugins
POST /api/market/install/:slug       # Install from web
POST /api/market/remove/:slug        # Remove from web
GET  /api/market/stats               # Marketplace stats
```

### Web UI Pages

```
/                           # Marketplace homepage
/plugins                    # Browse all plugins
/plugins/:slug              # Plugin detail page
/categories                 # All categories
/categories/:category       # Plugins in category
/search?q=query             # Search results
/installed                  # Manage installed plugins
/submit                     # Plugin submission form
/about                      # About the marketplace
```

### Tech Stack

- Vanilla HTML/CSS/JS (no build step, no framework)
- CSS Grid/Flexbox for layout
- Dark theme (purple/blue gradient)
- Responsive design
- Static files from `src/web/public/market/`

## 5. Plugin Submission System

### CLI Submission Flow

```
$ spiral market submit

This will guide you through submitting your plugin to the
Spiralcord Marketplace. Your plugin must be on GitHub.

? GitHub repository URL: https://github.com/myuser/my-plugin
? Plugin name: my_awesome_plugin
? Short description (max 160 chars): An awesome plugin
? Category: economy
? Tags (comma-separated): awesome, utility, cool
? License: MIT

Validating plugin...

  ✓ Repository accessible
  ✓ plugin.json found
  ✓ name matches: my_awesome_plugin
  ✓ version found: 1.0.0
  ✓ Compatible with Spiralcord v1.0.0
  ✓ No security issues detected
  ⚠  Missing README.md (recommended)
  ⚠  Missing icon (256x256 PNG recommended)

? Submit plugin to marketplace? (Y/n): Y

Creating pull request...
✓ Pull request created: #42 - Add my_awesome_plugin
  URL: https://github.com/isam-ahmed0/spiral-plugins/pull/42

Your plugin will appear in the marketplace after review.
This usually takes 1-2 days.
```

### Validation Checks

```
REQUIRED:
  ✓ Repository is accessible (public)
  ✓ plugin.json exists and is valid JSON
  ✓ Plugin name matches registry entry
  ✓ Version is valid semver
  ✓ Description is present and <= 160 chars
  ✓ License is valid SPDX identifier
  ✓ Compatible Spiralcord version range
  ✓ No malicious code patterns detected:
    - No eval() or Function() calls
    - No process.env access (except through config)
    - No fs operations outside plugin directory
    - No network access to non-whitelisted domains

RECOMMENDED:
  ✓ README.md exists
  ✓ Icon is present (256x256 PNG)
  ✓ CHANGELOG.md exists
  ✓ config.schema.json present (if config needed)
  ✓ No hardcoded tokens or secrets
  ✓ spiral test passes without errors
```

### GitHub PR Submission Template

```markdown
---
name: Submit Plugin
about: Submit a plugin to the Spiralcord Marketplace
title: '[Plugin] '
labels: 'plugin-submission'
---

## Plugin Submission

**Plugin name:** (must match plugin.json name)
**Repository:** (GitHub URL)
**Category:** (economy, moderation, utility, fun, social, ai, music, admin, logging, leveling, automation, api, core, other)
**Description:** (max 160 characters)
**Tags:** (comma-separated)
**License:** (SPDX identifier)

## Checklist

- [ ] Plugin is on a public GitHub repository
- [ ] plugin.json has name, version, description, author
- [ ] Tested with `spiral test` — no errors
- [ ] README.md with usage instructions
- [ ] Compatible with Spiralcord v1.0.0
- [ ] No hardcoded secrets or tokens
```

## 6. Verified Badges

| Badge | Icon | Meaning | How to Earn |
|-------|------|---------|-------------|
| `verified` | Shield with checkmark | Reviewed by team | Manual review |
| `official` | Star | Made by maintainers | Set by registry owner |
| `featured` | Trophy | Homepage highlight | Nominated, selected |
| `popular` | Flame | > 500 installs | Automatic |
| `rising` | Rocket | > 50 installs in 7 days | Automatic |

Badge display order: OFFICIAL → VERIFIED → FEATURED → POPULAR → RISING

## 7. Download Tracking

### Local Counting

Each install records to `~/.spiralcord/stats/installs.json`.

### Anonymous Reporting (opt-in)

```
POST https://api.spiralcord.dev/stats/install
Body: {
  "plugin": "spiral_economy",
  "version": "1.2.0",
  "spiralcord_version": "100.0.0",
  "node_version": "20.5.0",
  "platform": "linux",
  "anonymous_id": "<random-hash>"
}
```

Privacy-first: No usernames, tokens, or server IDs ever sent. Opt-in only.

### Fallback (no server)

GitHub Issues as data store. Nightly GitHub Actions workflow aggregates into `stats.json`.

## 8. Compatibility Matrix

### Compatibility Fields

```json
"compatibility": {
  "spiralcord_min": "2.0.0",
  "spiralcord_max": "101.0.0",
  "node_min": "16.0.0",
  "node_max": null,
  "discord_js_min": "14.0.0",
  "discord_js_max": "15.0.0",
  "platforms": ["linux", "win32", "darwin"],
  "flags": ["voice", "canvas", "ai"]
}
```

### Feature Flags

| Flag | Meaning |
|------|---------|
| `voice` | Requires `@discordjs/voice` |
| `canvas` | Requires `@napi-rs/canvas` |
| `ai` | Requires `openai` package |
| `sqlite` | Requires `better-sqlite3` |
| `ffmpeg` | Requires ffmpeg binary |

### Compatibility Check

```
$ spiral market compat

Your environment:
  Spiralcord:  v1.0.0
  Node.js:     v20.5.0
  Platform:    linux
  discord.js:  v14.16.3

Installed plugins compatibility:
  ✓ spiral_core       v1.0.0  compatible
  ✓ spiral_economy    v1.2.0  compatible
  ⚠ spiral_music      v2.0.1  requires @discordjs/voice (not installed)
  ✓ spiral_moderation v1.0.0  compatible
```

---

# AI PLUGIN GENERATOR

## 1. CLI Specification

```
spiral generate <description> [options]

Arguments:
  description       Natural language description of the plugin

Options:
  --type <type>     Plugin type: "js" (default) or "spi"
  --name <name>     Plugin name (auto-derived if omitted)
  --output <dir>    Output directory (default: ./plugins/)
  --dry-run         Show generated files without writing
  --model <model>   LLM model to use (default: "gpt-4o-mini")
  --verbose         Show generation progress
```

### Examples

```bash
spiral generate "a welcome bot that greets new members with embeds"
spiral generate "a leveling system with XP and leaderboards" --type js --name leveling
spiral generate "8ball fortune teller command" --type spi
spiral generate "moderation plugin with ban, kick, mute" --output ./custom-plugins/
```

### REPL Integration

```
spiral> .generate "a welcome bot that greets new members with embeds"
```

## 2. Generated File Structure

```
plugins/spiral_welcome/
  plugin.json            # Required: manifest
  index.js               # If --type js (default)
  plugin.spi             # If --type spi
  config.schema.json     # If config needed
  config.json            # Default config values
  README.md              # Usage documentation
  .gitignore             # Standard ignores
```

## 3. Generated File Formats

### plugin.json

```json
{
  "name": "spiral_welcome",
  "version": "1.0.0",
  "description": "Greets new members with embeds when they join the server",
  "author": "SpiralBot (AI Generated)",
  "dependencies": {},
  "collision_policy": "last-wins",
  "hooks": ["guild_joined"],
  "commands": {
    "welcometest": {
      "description": "Preview the welcome message",
      "slash": false
    }
  }
}
```

### index.js (Generated)

```javascript
// spiral_welcome - AI Generated by Spiralcord
const { EmbedBuilder } = require('discord.js');

module.exports = {
  async init(config, runtime) {
    console.log('[spiral_welcome] Loaded with color:', config.embedColor);
  },

  hooks: {
    guild_joined: async (payload, runtime) => {
      const { guild } = payload;
      const config = runtime.getPluginConfig('spiral_welcome');
      if (!config.enabled) return;

      const channel = guild.channels.cache.find(
        ch => ch.name === (config.channelName || 'welcome') && ch.isTextBased()
      );
      if (!channel) return;

      const member = guild.members.cache.last();
      if (!member || member.user.bot) return;

      const embed = new EmbedBuilder()
        .setColor(config.embedColor || '#00FF00')
        .setTitle(`Welcome to ${guild.name}!`)
        .setDescription(`Hello ${member.user.username}! We're glad to have you here.`)
        .setThumbnail(config.showAvatar ? member.user.displayAvatarURL() : null)
        .setTimestamp()
        .setFooter({ text: config.footerText || 'Welcome!' });

      await channel.send({ embeds: [embed] });
    }
  },

  commands: {
    welcometest: {
      description: 'Preview the welcome message in this channel',
      usage: '',
      execute: async (message, args, runtime) => {
        const config = runtime.getPluginConfig('spiral_welcome');
        const embed = new EmbedBuilder()
          .setColor(config.embedColor || '#00FF00')
          .setTitle(`Welcome to ${message.guild.name}!`)
          .setDescription(`Hello ${message.author.username}! We're glad to have you here.`)
          .setThumbnail(message.author.displayAvatarURL())
          .setTimestamp()
          .setFooter({ text: config.footerText || 'Welcome!' });
        await message.reply({ embeds: [embed] });
      }
    }
  }
};
```

### plugin.spi (Generated)

```spi
# spiral_welcome - AI Generated by Spiralcord
COMMAND welcometest "Preview the welcome message in this channel"
  COOLDOWN 10
  EMBED "#00FF00"
    TITLE "Welcome to ${guild.name}!"
    DESCRIPTION "Hello ${user.name}! We're glad to have you here."
  END
  REPLY_EMBED
END
```

## 4. LLM System Prompt

```
You are a Spiralcord plugin generator. You generate complete, working Discord bot plugins
for the Spiralcord runtime (v1.0.0).

## Spiralcord Plugin API

A Spiralcord plugin is a Node.js module that exports:

### exports.init(config, runtime)
Called once on load. runtime provides: runtime.client, runtime.config, runtime.db,
runtime.pluginManager, runtime.getCommand(name), runtime.getPluginConfig(name),
runtime.getPluginAPI(name), runtime.registerSlashCommands(clientId, commands, opts),
runtime.emitHook(name, payload).

### exports.commands
Object of command definitions:
{
  description: string,
  usage: string,
  slash: boolean,
  priority: number,
  execute: async (message, args, runtime) => { ... }
}

### exports.hooks
Available hooks: bot_ready, message_received, interaction_received,
presence_update, voice_state_update, reaction_add, reaction_remove,
guild_joined, guild_left, bot_shutdown.

### exports.api
API exposed to other plugins via runtime.getPluginAPI('name').

## Config System
- config.schema.json defines defaults (JSON Schema draft-07)
- config.json is user overrides
- Access via: runtime.getPluginConfig('plugin_name')

## Database
runtime.db: get(key, default), set(key, value), add(key, amount),
delete(key), has(key), all(), clear()

## Rules
1. Always use module.exports = { ... } (CommonJS)
2. Always include proper error handling
3. Use runtime.getPluginConfig() for config access
4. Use runtime.db for data persistence
5. All command handlers must be async
6. Never use process.exit() or throw crash-inducing errors

## Output Format
Return ONLY valid JSON:
{
  "name": "spiral_pluginname",
  "description": "Short description",
  "type": "js" or "spi",
  "manifest": { ... },
  "code": "...",
  "configSchema": { ... } or null,
  "config": { ... } or null,
  "readme": "...",
  "commands": ["cmd1", "cmd2"],
  "hooks": ["hook1", "hook2"],
  "needsConfig": true/false
}
```

## 5. Template-Based Fallback

When no API key is available, the generator uses keyword-matching templates.

### Keyword Detection

```
welcome/goodbye → welcome template
moderation/ban/kick → moderation template
economy/balance/currency → economy template
fun/8ball/coinflip → fun template
counter/count → counter template
leveling/xp/level → leveling template
poll/vote → poll template
reminder/afk → reminder template
starboard/reaction → starboard template
logging/audit → logging template
music/play/voice → music template
ai/chat/gpt → ai_chat template
```

### Template Library

Each template is a function returning the full file set (manifest, code, config schema, readme). 12+ templates covering common use cases.

## 6. Architecture

```
src/
  generate/
    index.js           # Main generator orchestrator
    llm.js             # LLM API integration (OpenAI/Claude)
    fallback.js        # Template-based fallback
    templates/         # Template library (12+ templates)
      welcome.js
      moderation.js
      economy.js
      fun.js
      counter.js
      leveling.js
      poll.js
      reminder.js
      starboard.js
      logging.js
      music.js
      ai_chat.js
      generic.js
    validator.js       # Post-generation validation
    slugify.js         # Name derivation
```

## 7. Error Handling

| Scenario | Behavior |
|----------|----------|
| No API key + no matching template | "Could not generate. Try more specific description or set OPENAI_API_KEY." |
| API returns invalid JSON | Retry once, then fall back to templates |
| Generated JS has syntax errors | Auto-fix attempt, then warn |
| Plugin name already exists | "Plugin already exists. Use --name for different name." |
| API timeout | Fall back to template generation with warning |
| Description too vague | "Description too vague. Try: 'a moderation plugin with ban, kick, mute'" |

---

# PLUGIN TESTING FRAMEWORK

## 1. CLI Specification

```
spiral test [plugin-name] [options]

Options:
  --live            Enable live testing with mock Discord
  --timeout <ms>    Test timeout (default: 30000)
  --verbose         Detailed output
  --json            Machine-readable output
```

### Examples

```bash
spiral test                                # Static analysis (existing)
spiral test --live                         # Live test all plugins
spiral test spiral_counter --live          # Live test specific plugin
spiral test spiral_counter --live --verbose
spiral test spiral_counter --live --json
```

### REPL Integration

```
spiral> .test spiral_counter --live
```

## 2. Mock Discord Environment

### Architecture

```
src/test/
  index.js              # SpiralTester (existing, extended)
  live.js               # SpiralLiveTester (new)
  mock/
    client.js           # MockDiscordClient
    guild.js            # MockGuild
    member.js           # MockMember
    user.js             # MockUser
    channel.js          # MockChannel
    message.js          # MockMessage
    interaction.js      # MockInteraction
    reaction.js         # MockReaction
    presence.js         # MockPresence
    voiceState.js       # MockVoiceState
    role.js             # MockRole
    permissions.js      # MockPermissions
    events.js           # Event simulation engine
    db.js               # MockDatabase (in-memory)
```

### MockDiscordClient

```javascript
class MockDiscordClient {
  constructor() {
    this.user = new MockUser({ id: 'BOT_001', tag: 'TestBot#0001', bot: true });
    this.guilds = new MockGuildCache();
    this.channels = new MockChannelCache();
    this.users = new MockUserCache();
    this._events = new EventEmitter();
    this.on = this._events.on.bind(this._events);
    this.emit = this._events.emit.bind(this._events);
    this._defaultGuild = new MockGuild({ id: 'GUILD_001', name: 'Test Server' });
    this.guilds.cache.set('GUILD_001', this._defaultGuild);
  }
  async login(token) { return 'mock-token'; }
  destroy() { this._events.removeAllListeners(); }
}
```

### MockGuild

```javascript
class MockGuild {
  constructor(data = {}) {
    this.id = data.id || 'GUILD_001';
    this.name = data.name || 'Test Server';
    this.memberCount = data.memberCount || 10;
    this.members = new MockGuildMemberCache(this);
    this.channels = new MockGuildChannelCache(this);
    this.roles = new MockGuildRoleCache(this);

    // Default roles
    this.roles.cache.set('GUILD_001', new MockRole({
      id: 'GUILD_001', name: '@everyone', permissions: new MockPermissions('0')
    }));
    this.roles.cache.set('ROLE_MOD', new MockRole({
      id: 'ROLE_MOD', name: 'Moderator',
      permissions: new MockPermissions(['MANAGE_MESSAGES', 'KICK_MEMBERS', 'BAN_MEMBERS'])
    }));
    this.roles.cache.set('ROLE_ADMIN', new MockRole({
      id: 'ROLE_ADMIN', name: 'Admin',
      permissions: new MockPermissions(['ADMINISTRATOR'])
    }));

    // Default channels
    this.channels.cache.set('CH_001', new MockChannel({
      id: 'CH_001', name: 'general', type: 0, guild: this
    }));
    this.channels.cache.set('CH_WELCOME', new MockChannel({
      id: 'CH_WELCOME', name: 'welcome', type: 0, guild: this
    }));

    // Default members
    this.members.cache.set('USER_001', new MockMember({
      id: 'USER_001', username: 'TestUser', guild: this, roles: ['GUILD_001']
    }));
    this.members.cache.set('USER_MOD', new MockMember({
      id: 'USER_MOD', username: 'Moderator', guild: this, roles: ['GUILD_001', 'ROLE_MOD']
    }));
    this.members.cache.set('USER_ADMIN', new MockMember({
      id: 'USER_ADMIN', username: 'Admin', guild: this, roles: ['GUILD_001', 'ROLE_ADMIN']
    }));
  }
}
```

### MockUser

```javascript
class MockUser {
  constructor(data = {}) {
    this.id = data.id || 'USER_001';
    this.username = data.username || 'TestUser';
    this.discriminator = data.discriminator || '0001';
    this.tag = `${this.username}#${this.discriminator}`;
    this.bot = data.bot || false;
    this.avatar = data.avatar || null;
    this.createdAt = data.createdAt || new Date();
  }
  displayAvatarURL() { return `https://cdn.mock/user/${this.id}/avatar.png`; }
  async fetch() { return this; }
}
```

### MockMember

```javascript
class MockMember {
  constructor(data = {}) {
    this.id = data.id || 'USER_001';
    this.user = new MockUser({ id: data.id, username: data.username, bot: data.bot });
    this.guild = data.guild || null;
    this.nickname = data.nickname || null;
    this.joinedAt = data.joinedAt || new Date();
    this._roles = data.roles || ['GUILD_001'];
    this.roles = new MockMemberRoleCache(this._roles, this.guild);
    this._timeoutMs = null;
    this._kicked = false;
    this._banned = false;
  }
  async timeout(durationMs, reason) { this._timeoutMs = durationMs ? Date.now() + durationMs : null; return this; }
  async kick(reason) { this._kicked = true; return this; }
  async ban(options) { this._banned = true; return this; }
}
```

### MockChannel

```javascript
class MockChannel {
  constructor(data = {}) {
    this.id = data.id || 'CH_001';
    this.name = data.name || 'general';
    this.type = data.type || 0;
    this.guild = data.guild || null;
    this.topic = data.topic || '';
    this._sentMessages = [];
    this._deletedMessages = [];
    this._lastMessage = null;
  }
  isTextBased() { return this.type === 0 || this.type === 5; }
  async send(content) {
    const message = new MockMessage({
      content: typeof content === 'string' ? content : content.content || '',
      embeds: content.embeds || [],
      components: content.components || [],
      channel: this,
      author: this.guild?.members?.cache?.get('BOT_001')?.user
            || new MockUser({ id: 'BOT_001', bot: true })
    });
    this._sentMessages.push(message);
    this._lastMessage = message;
    return message;
  }
  get sentMessages() { return [...this._sentMessages]; }
  get lastMessage() { return this._lastMessage; }
  clearHistory() { this._sentMessages = []; this._lastMessage = null; }
}
```

### MockMessage

```javascript
class MockMessage {
  constructor(data = {}) {
    this.id = data.id || `MSG_${Date.now()}`;
    this.content = data.content || '';
    this.embeds = data.embeds || [];
    this.components = data.components || [];
    this.author = data.author || new MockUser({ id: 'USER_001' });
    this.member = data.member || null;
    this.guild = data.guild || null;
    this.channel = data.channel || null;
    this.mentions = new MockMessageMentions(data.mentions || []);
    this.createdTimestamp = Date.now();
    this._replied = false;
    this._repliedWith = null;
  }
  async reply(content) {
    const replyMsg = new MockMessage({
      content: typeof content === 'string' ? content : content.content || '',
      embeds: content?.embeds || [],
      components: content?.components || [],
      channel: this.channel,
      author: new MockUser({ id: 'BOT_001', bot: true })
    });
    this._replied = true;
    this._repliedWith = replyMsg;
    if (this.channel) this.channel._sentMessages.push(replyMsg);
    return replyMsg;
  }
  async edit(content) { this._edited = true; this._editedWith = content; return this; }
  async delete() { this._deleted = true; return this; }
}
```

### MockInteraction

```javascript
class MockInteraction {
  constructor(data = {}) {
    this.id = data.id || `INT_${Date.now()}`;
    this.type = data.type || 2;
    this.commandName = data.commandName || '';
    this.options = new MockCommandInteractionOptions(data.options || []);
    this.user = data.user || new MockUser({ id: 'USER_001' });
    this.member = data.member || null;
    this.guild = data.guild || null;
    this.channel = data.channel || null;
    this._replied = false;
    this._repliedWith = null;
    this._deferred = false;
    this._followUpMessages = [];
  }
  isChatInputCommand() { return this.type === 2; }
  isButton() { return this.type === 3; }
  async reply(content) { this._replied = true; this._repliedWith = content; return content; }
  async deferReply(options) { this._deferred = true; }
  async followUp(content) { this._followUpMessages.push(content); return content; }
}

class MockCommandInteractionOptions {
  constructor(options = []) {
    this.data = options.map(opt => ({ name: opt.name, type: opt.type || 3, value: opt.value }));
  }
  getString(name) { return this.data.find(o => o.name === name)?.value || ''; }
}
```

### MockPermissions

```javascript
class MockPermissions {
  static FLAGS = {
    CREATE_INSTANT_INVITE: 1n << 0n, KICK_MEMBERS: 1n << 1n,
    BAN_MEMBERS: 1n << 2n, ADMINISTRATOR: 1n << 3n,
    MANAGE_CHANNELS: 1n << 4n, MANAGE_GUILD: 1n << 5n,
    VIEW_CHANNEL: 1n << 10n, SEND_MESSAGES: 1n << 11n,
    MANAGE_MESSAGES: 1n << 13n, MODERATE_MEMBERS: 1n << 40n
  };
  constructor(bitfield) { this.bitfield = typeof bitfield === 'string' ? bitfield : this._fromArray(bitfield); }
  has(permission) {
    if (permission === 'ADMINISTRATOR') return (BigInt(this.bitfield) & MockPermissions.FLAGS.ADMINISTRATOR) !== 0n;
    const flag = MockPermissions.FLAGS[permission];
    return flag ? (BigInt(this.bitfield) & flag) !== 0n : false;
  }
  _fromArray(perms) { let bits = 0n; for (const p of perms) { if (MockPermissions.FLAGS[p]) bits |= MockPermissions.FLAGS[p]; } return bits.toString(); }
}
```

## 3. Event Simulation Engine

```javascript
class EventSimulator {
  constructor(runtime) {
    this.runtime = runtime;
    this.client = runtime.client;
    this.guild = runtime.client.guilds.cache.get('GUILD_001');
    this.results = [];
  }

  async simulateMessage(options = {}) {
    const channel = this._resolveChannel(options.channel || 'CH_001');
    const user = this._resolveUser(options.user || 'USER_001');
    const member = this.guild.members.cache.get(user.id);
    const message = new MockMessage({
      content: options.content || '!test',
      author: user, member, guild: this.guild, channel,
      mentions: options.mentions || []
    });
    const t0 = Date.now();
    try {
      await this.runtime.pluginManager.emitHook('message_received', {
        message, user, guild: this.guild, channel
      });
      const elapsed = Date.now() - t0;
      this.results.push({ type: 'message', input: options.content, output: message._repliedWith, elapsed, success: true });
      return { message, elapsed };
    } catch (error) {
      this.results.push({ type: 'message', input: options.content, error: error.message, elapsed: Date.now() - t0, success: false });
      throw error;
    }
  }

  async simulateSlashCommand(options = {}) {
    const user = this._resolveUser(options.user || 'USER_001');
    const member = this.guild.members.cache.get(user.id);
    const channel = this._resolveChannel(options.channel || 'CH_001');
    const interaction = new MockInteraction({
      commandName: options.command, options: options.args || [],
      user, member, guild: this.guild, channel, client: this.client
    });
    const t0 = Date.now();
    try {
      await this.runtime.pluginManager.emitHook('interaction_received', {
        interaction, user, guild: this.guild, channel
      });
      const elapsed = Date.now() - t0;
      this.results.push({ type: 'slash_command', input: options.command, output: interaction._repliedWith, elapsed, success: true });
      return { interaction, elapsed };
    } catch (error) {
      this.results.push({ type: 'slash_command', input: options.command, error: error.message, elapsed: Date.now() - t0, success: false });
      throw error;
    }
  }

  async simulateReaction(options = {}) {
    const user = this._resolveUser(options.user || 'USER_001');
    const message = options.message || new MockMessage({
      content: options.messageContent || 'test',
      channel: this._resolveChannel(options.channel || 'CH_001'),
      guild: this.guild
    });
    const reaction = new MockReaction({ emoji: options.emoji || '👍', message, count: 1 });
    const t0 = Date.now();
    try {
      await this.runtime.pluginManager.emitHook('reaction_add', { reaction, user, message });
      this.results.push({ type: 'reaction', emoji: options.emoji, elapsed: Date.now() - t0, success: true });
      return { reaction, elapsed: Date.now() - t0 };
    } catch (error) {
      this.results.push({ type: 'reaction', emoji: options.emoji, error: error.message, elapsed: Date.now() - t0, success: false });
      throw error;
    }
  }

  async simulateMemberJoin(options = {}) {
    const user = new MockUser({ id: options.userId || `USER_NEW_${Date.now()}`, username: options.username || 'NewMember' });
    const member = new MockMember({ id: user.id, username: user.username, guild: this.guild, roles: ['GUILD_001'] });
    this.guild.members.cache.set(user.id, member);
    const t0 = Date.now();
    try {
      await this.runtime.pluginManager.emitHook('guild_joined', { guild: this.guild });
      this.results.push({ type: 'member_join', user: user.username, elapsed: Date.now() - t0, success: true });
      return { member, elapsed: Date.now() - t0 };
    } catch (error) {
      this.results.push({ type: 'member_join', user: user.username, error: error.message, elapsed: Date.now() - t0, success: false });
      throw error;
    }
  }

  async simulateBotReady() {
    const t0 = Date.now();
    try {
      await this.runtime.pluginManager.emitHook('bot_ready', {
        client: this.client, user: this.client.user, config: this.runtime.config
      });
      this.results.push({ type: 'bot_ready', elapsed: Date.now() - t0, success: true });
      return { elapsed: Date.now() - t0 };
    } catch (error) {
      this.results.push({ type: 'bot_ready', error: error.message, elapsed: Date.now() - t0, success: false });
      throw error;
    }
  }

  _resolveChannel(idOrName) {
    let ch = this.guild.channels.cache.get(idOrName);
    if (!ch) ch = this.guild.channels.cache.find(c => c.name === idOrName);
    return ch || this.guild.channels.cache.get('CH_001');
  }

  _resolveUser(idOrName) {
    let user = this.client.users.cache.get(idOrName);
    if (!user) user = this.guild.members.cache.get(idOrName)?.user;
    if (!user) user = this.guild.members.cache.find(m => m.user.username.toLowerCase() === idOrName.toLowerCase())?.user;
    return user || new MockUser({ id: idOrName, username: idOrName });
  }
}
```

## 4. Test Definition Format (tests.json)

```json
{
  "plugin": "spiral_counter",
  "version": "1.0.0",
  "description": "Tests for the counter plugin",
  "setup": {
    "users": [
      { "id": "USER_TEST1", "username": "CounterUser" },
      { "id": "USER_TEST2", "username": "CounterUser2" }
    ]
  },
  "tests": [
    {
      "name": "count command returns initial count",
      "type": "message",
      "input": { "content": "!count", "user": "USER_TEST1" },
      "expect": { "replied": true, "replyContains": "Your count: **0**" }
    },
    {
      "name": "countup increments count",
      "type": "sequence",
      "steps": [
        { "input": { "content": "!countup", "user": "USER_TEST1" }, "expect": { "replyContains": "Count: **1**" } },
        { "input": { "content": "!countup", "user": "USER_TEST1" }, "expect": { "replyContains": "Count: **2**" } },
        { "input": { "content": "!count", "user": "USER_TEST1" }, "expect": { "replyContains": "Your count: **2**" } }
      ]
    },
    {
      "name": "countset rejects non-numeric input",
      "type": "message",
      "input": { "content": "!countset abc", "user": "USER_TEST1" },
      "expect": { "replyContains": "Please provide a valid number" }
    }
  ]
}
```

### Test Types

| Type | Description |
|------|-------------|
| `message` | Single message → single assertion |
| `sequence` | Multiple messages in order → assertions per step |
| `slash_command` | Slash command → assertion |
| `interaction` | Button/select interaction → assertion |
| `config_override` | Temporarily override config → test behavior |
| `permission_check` | Test with specific user role → expect permission error |
| `performance` | Measure response time → assert < threshold |

### Assertion Types

| Assertion | Description |
|-----------|-------------|
| `replied` | Boolean: was a reply sent |
| `replyContains` | String: reply text contains this |
| `replyEquals` | String: reply text exactly matches |
| `embedTitle` | String: embed contains this title |
| `embedDescription` | String: embed contains this description |
| `noReply` | Boolean: no reply was sent |
| `error` | Boolean: an error was thrown |
| `elapsed` | Number: response time in ms (< threshold) |
| `dbEquals` | Object: `{ key: expected_value }` — check DB state |

## 5. Auto-Discovery

If no `tests.json` exists, the live tester auto-generates basic tests:

1. For each registered command: send `!<command>` and check if a reply is sent
2. For each registered command with `slash: true`: simulate slash command and check reply
3. For each registered hook: simulate the event and check for errors
4. Report: commands tested, hooks tested, errors found, average response time

## 6. Output Format

### Default

```
Testing spiral_counter...

  ✓ count returns initial count (3ms)
  ✓ countup increments count (12ms)
  ✓ countset rejects non-numeric (2ms)
  ✓ countreset resets to zero (8ms)
  ✗ countup respects max limit - expected "Max count" but got "Count: 4" (5ms)

  4 passed, 1 failed
  Average response time: 6ms
  Total test time: 45ms
```

### JSON

```json
{
  "plugin": "spiral_counter",
  "passed": 4,
  "failed": 1,
  "total": 5,
  "avgResponseMs": 6,
  "totalMs": 45,
  "results": [
    { "name": "count returns initial count", "passed": true, "elapsed": 3 },
    { "name": "countup increments count", "passed": true, "elapsed": 12 },
    { "name": "countset rejects non-numeric", "passed": true, "elapsed": 2 },
    { "name": "countreset resets to zero", "passed": true, "elapsed": 8 },
    { "name": "countup respects max limit", "passed": false, "elapsed": 5,
      "error": "Expected reply to contain 'Max count' but got 'Count: 4'" }
  ]
}
```

---

# DEPENDENCY GRAPH

## 1. CLI Specification

```
spiral graph [options]

Options:
  --web               Open interactive web visualization
  --format <format>   Output format: "terminal" (default), "json", "dot"
  --plugin <name>     Show only this plugin's dependencies
```

### Terminal Output

```
spiral graph

Plugin Dependency Graph:

  spiral_command_dispatch ──→ spiral_core
                           ──→ spiral_slash_commands

  spiral_slash_commands ──→ (none)

  spiral_economy ──→ (none)

  spiral_counter ──→ (none)

  spiral_moderation ──→ (none)

  spiral_fun ──→ (none)

  spiral_utilities ──→ (none)

  spiral_greetings ──→ (none)

  spiral_reactions ──→ (none)

  spiral_greet ──→ (none)

  spiral_presence ──→ (none)

  spiral_ai ──→ (none)

Warnings:
  ⚠ spiral_command_dispatch depends on spiral_core (circular if core depends on dispatch)
```

### JSON Output

```json
{
  "plugins": [
    {
      "name": "spiral_command_dispatch",
      "version": "1.0.0",
      "dependencies": ["spiral_core", "spiral_slash_commands"],
      "optional_dependencies": [],
      "priority": 5,
      "load_order": 0
    }
  ],
  "warnings": [
    { "type": "potential_circular", "plugins": ["spiral_command_dispatch", "spiral_core"] }
  ],
  "stats": {
    "total_plugins": 13,
    "total_dependencies": 2,
    "max_depth": 2,
    "orphaned": 11
  }
}
```

### Web Visualization

Interactive D3.js force-directed graph:
- Nodes = plugins (colored by category)
- Edges = dependencies (arrows show direction)
- Hover = show plugin details
- Click = navigate to plugin info
- Drag = rearrange layout
- Zoom/pan supported

---

# COMMUNITY & PROMOTION PLAN

## 1. Discord Server Structure

### Server Name: **Spiralcord Community**

```
📌 INFORMATION
  #rules                    - Server rules
  #announcements             - Releases, updates
  #changelog                 - Update notes
  #faq                       - FAQ

💬 GENERAL
  #general                   - General chat
  #introductions             - New members
  #off-topic                 - Non-Spiralcord

🤖 SUPPORT
  #help-setup                - Installation help
  #help-plugins              - Plugin management help
  #help-development          - Plugin dev help
  #bug-reports               - Bug reports
  #feature-requests          - Feature requests

🛠 DEVELOPMENT
  #plugin-dev                - Plugin development
  #plugin-showcase           - Show off plugins
  #code-review               - Code feedback
  #spi-help                  - SpiralScript help
  #api-discussion            - Runtime API

🏪 MARKETPLACE
  #marketplace-announcements - New plugins, updates
  #plugin-reviews            - Plugin reviews
  #plugin-requests           - Request plugins
  #submit-plugins            - Submission help

🎨 COMMUNITY
  #memes                     - Memes
  #bot-projects              - Share projects
  #showcase                  - Cool setups

🔊 VOICE
  General Voice
  Dev Pair Programming
  Support Help

👑 ADMIN
  #mod-chat
  #staff-announcements
```

### Roles

| Role | Color | Permissions |
|------|-------|-------------|
| `@Spiral Team` | Purple | Admin, manage marketplace |
| `@Plugin Author` | Blue | Access to #plugin-dev |
| `@Verified Author` | Cyan | Plugin Author + badge |
| `@Moderator` | Green | Manage messages, kick |
| `@Member` | Gray | Default |

### Marketplace Bot Commands

```
/market search <query>       - Search marketplace
/market info <plugin>        - Plugin info
/market install <plugin>     - Get install command
/market latest               - Latest plugins
/market featured             - Featured plugins
/report <plugin> <reason>    - Report a plugin
```

## 2. GitHub

### README Badges

```markdown
[![Spiralcord](https://img.shields.io/badge/Spiralcord-100.0.0-blue)](https://npmjs.com/package/spiralcord)
[![License](https://img.shields.io/badge/License-Custom-green)](LICENSE)
[![npm](https://img.shields.io/npm/v/spiralcord)](https://npmjs.com/package/spiralcord)
```

### Files to Create

- `CONTRIBUTING.md` — How to contribute plugins
- `CODE_OF_CONDUCT.md` — Community guidelines
- `SECURITY.md` — Security policy

## 3. npm

### Package Name: `spiralcord`

### Tagline: "Lightweight Discord bot runtime with plugin-only architecture"

### Keywords

```
discord, bot, plugin, marketplace, runtime, framework, spiralscript, custom-bot,
lightweight, dsl, community, open-source
```

## 4. Top.gg Listing

### Bot Name: **Spiral Bot**

### Short Description

```
Lightweight Discord bot runtime with plugin-only architecture. Install plugins from the marketplace to add any feature.
```

### Long Description

```markdown
# Spiral Bot (Spiralcord)

## What is Spiralcord?

Spiralcord is a lightweight, plugin-only Discord bot runtime. Zero built-in commands — every feature is a plugin.

## Key Features

- **Plugin Marketplace** — Browse and install community plugins
- **SpiralScript** — Create commands without writing JavaScript
- **AI Plugin Generator** — Describe what you want, get a working plugin
- **Hot Reload** — Edit plugins while the bot runs
- **Web Dashboard** — Manage your bot from a browser
- **Interactive REPL** — Console for debugging

## Quick Start

npm install -g spiralcord
spiral install https://github.com/yourname/your-bot
spiral run

## Browse Plugins

spiral market browse
spiral market search "economy"
spiral market install spiral_economy
```

### Tags

```
spiralcord, discord, bot, plugin, marketplace, runtime, framework, spiralscript,
custom-bot, lightweight, dsl, community
```

## 5. Plugin Author Guidelines

### README Template

```markdown
# spiral_<name>

> Short one-line description.

[![Spiralcord](https://img.shields.io/badge/Spiralcord-100-blue)](https://spiralcord.dev)
[![License](https://img.shields.io/badge/License-MIT-green)](LICENSE)

## Features

- Feature 1
- Feature 2

## Requirements

- Spiralcord v1.0.0 or higher
- Node.js v16.0.0 or higher

## Installation

npm install -g spiralcord
spiral market install spiral_<name>

## Commands

| Command | Description | Permission | Slash |
|---------|-------------|------------|-------|
| `!cmd` | What it does | None | Yes |

## Configuration

| Option | Type | Default | Description |
|--------|------|---------|-------------|
| `enabled` | boolean | `true` | Enable/disable |

## Support

- [Discord Server](https://discord.gg/spiralcord)
- [Issue Tracker](https://github.com/user/repo/issues)
```

## 6. npm Naming Convention

| Package Type | npm Name Pattern | Example |
|-------------|-----------------|---------|
| Framework | `spiralcord` | `spiralcord` |
| Framework (full) | `spiralcord-full` | `spiralcord-full` |
| Plugin | `spiralcord-<name>` | `spiralcord-economy` |
| Official plugin | `spiralcord-<name>` | `spiralcord-core` |
| Community plugin | `spiralcord-<name>` | `spiralcord-music` |

## 7. Promotion Timeline

### Pre-Launch (Week 1-2)

1. Create Discord server with channel structure
2. Create `isam-ahmed0/spiral-plugins` repo with registry.json
3. Submit all 13 builtin plugins to registry
4. Create README badges and descriptions
5. Create CONTRIBUTING.md and plugin author guidelines
6. Write 3-5 example plugins using SpiralScript
7. Record demo video showing: `spiral generate` → `spiral market install` → `spiral run`

### Launch Day

1. Publish v1.0.0 to npm
2. Update top.gg listing
3. Post in relevant Discord servers (bot development communities)
4. Share on Reddit r/discordjs, r/discordbots
5. Share on Twitter/X with demo video
6. Announce in Discord server

### Post-Launch (Week 3-4)

1. Respond to all issues and feedback
2. Feature the first community-submitted plugin
3. Publish a "Getting Started with SpiralScript" guide
4. Create YouTube tutorial: "Build a Discord Bot in 5 Minutes with SpiralScript"
5. Host a plugin jam in Discord server

---

# IMPLEMENTATION ROADMAP

## Phase 1: Fix Foundation (do first, everything depends on this)

1. **Fix DSL variable regex** — `manager.js:552`, change `/\{(\w+)\}/g` to `/\{([\w.]+)\}/g`
2. **Fix COOLDOWN enforcement** — add cooldown Map check in handler
3. **Fix BUTTON/SELECT rendering** — build ActionRowBuilder/ButtonBuilder in handler
4. **Fix SPM create template** — `commands.js:180`, fix `COMMAND:` → `COMMAND ` syntax
5. **Fix DB scoping** — add `user:`/`guild:`/`global:` prefix parsing
6. **Fix DB_ADD dynamic amounts** — accept variables, not just integers
7. **Fix EMBED fields** — add FIELD, THUMBNAIL, IMAGE, FOOTER, TIMESTAMP, AUTHOR
8. **Fix slash command options** — add OPTION keyword, generate SlashCommandBuilder options

## Phase 2: SpiralScript Compiler

- New file: `src/spi/compiler.js` — compiles `.spi` → plugin module
- Keywords: SET, IF/ELSE/ELSE IF, FOR, WHILE, BREAK, CONTINUE, RANDOM, PICK, UPPER, LOWER, LENGTH, SUBSTR, TRIM, REPLACE, SPLIT, PLUGIN_API, RUNTIME, SEND, ON_HOOK, ON_BUTTON, ON_SELECT, TRY/CATCH
- Context variables: `$user.*`, `$guild.*`, `$channel.*`, `$bot.*`, `$args`, `$timestamp`, `$mention.*`, `$interaction.*`
- DB scopes: `user:`, `guild:`, `global:`
- Enforced cooldowns with custom messages
- Full embed support
- Button/select with ON_BUTTON/ON_SELECT handlers
- Slash command options with OPTION keyword
- Backwards-compatible: old `.dsl` files still work

## Phase 3: Marketplace + Community

- Enhanced registry format: `registry.json` with metadata
- `spiral market` CLI: browse, search, install, info, rate, submit, trending, new
- `spiral market --web` — web marketplace UI
- Plugin submission via PR
- Verified/Official/Featured/Popular/Rising badges
- Download tracking (local counter + opt-in anonymous reporting)
- Compatibility matrix

## Phase 4: AI Generator

- `spiral generate "description"` — uses LLM API
- Template fallback when no API key
- Generates: `plugin.json`, `index.js` or `plugin.spi`, `config.schema.json`, `README.md`
- REPL integration
- Post-generation validation

## Phase 5: Plugin Testing — COMPLETE

- `spiral test` — static analysis for all plugins (JS, SPI, DSL)
- `spiral test -p <name>` — test single plugin
- `spiral test --live` — live tests with mock Discord environment
- `spiral test --live -p <name>` — live test single plugin
- Mock objects: Client, Guild, Member, User, Channel, Message, Interaction
- Auto-discovery: tests all commands + hooks if no tests.json
- `tests.json` support for plugin-defined test cases
- Performance metrics (duration per test)

## Phase 6: Dependency Graph — COMPLETE

- `spiral graph` — terminal DAG visualization
- `spiral graph --format json` — JSON output
- `spiral graph --format dot` — Graphviz DOT output
- `spiral graph -p <name>` — single plugin view
- Circular dependency detection
- Topological sort for load order
- Statistics: total plugins, dependencies, max depth, orphans

## Files Modified

| File | Changes |
|------|---------|
| `spiral/src/plugins/manager.js` | Fix DSL bugs, add SPI compiler integration |
| `spiral/src/runtime.js` | Add cooldown tracking, event recording |
| `spiral/bin/spiral.js` | Add `market`, `generate`, `graph` commands; test --live/-p flags |
| `spiral/src/web/server.js` | Add marketplace API routes |
| `spiral/src/test.js` | Add .spi support, single-plugin test |
| `spiral/spm/lib/commands.js` | Fix DSL template, add market commands |
| `spiral/spm/lib/registry.js` | Enhanced registry JSON parsing |
| `spiral/src/types/index.d.ts` | Add SpiralScript types, marketplace types |

## New Files

| File | Purpose |
|------|---------|
| `spiral/src/spi/compiler.js` | SpiralScript compiler |
| `spiral/src/spi/keywords.js` | Keyword definitions |
| `spiral/src/spi/expressions.js` | Expression parser |
| `spiral/src/test/live.js` | Live test runner with mock environment |
| `spiral/src/test/mock/client.js` | Mock Discord Client |
| `spiral/src/test/mock/guild.js` | Mock Discord Guild |
| `spiral/src/test/mock/channel.js` | Mock Discord Channel |
| `spiral/src/test/mock/user.js` | Mock Discord User |
| `spiral/src/test/mock/member.js` | Mock Discord Member |
| `spiral/src/test/mock/message.js` | Mock Discord Message |
| `spiral/src/test/mock/interaction.js` | Mock Discord Interaction |
| `spiral/src/market/registry.js` | Enhanced registry with JSON + txt support |
| `spiral/src/market/cli.js` | Market CLI commands |
| `spiral/src/market/display.js` | Terminal rendering for marketplace |
| `spiral/src/market/search.js` | Search, install, remove, browse |
| `spiral/src/generate/index.js` | AI plugin generator (template-based) |
| `spiral/src/graph/index.js` | Dependency graph visualization |
| `spiral/src/market/registry.js` | Registry fetch/parse/cache |
| `spiral/src/market/search.js` | Search and filter |
| `spiral/src/market/display.js` | Terminal rendering |
| `spiral/src/market/submit.js` | Plugin submission flow |
| `spiral/src/market/web.js` | Web marketplace routes |
| `spiral/src/web/public/market/` | Web marketplace SPA |
| `spiral/src/generate/index.js` | Generator orchestrator |
| `spiral/src/generate/llm.js` | LLM API integration |
| `spiral/src/generate/fallback.js` | Template fallback |
| `spiral/src/generate/templates/` | Template library (12+ templates) |
| `spiral/src/generate/validator.js` | Post-generation validation |
| `spiral/src/test/live.js` | Live test runner |
| `spiral/src/test/mock/` | Mock Discord objects (8+ files) |
| `spiral/src/graph.js` | Dependency graph renderer |

---

# THE 20 NOVEL FEATURES (RANKED)

These are the features that NO other Discord bot framework has done.

| # | Feature | Wow | Feasibility | Impact |
|---|---------|-----|-------------|--------|
| 1 | **Plugin Marketplace with Verified Metrics** | 10/10 | High | Ecosystem-defining |
| 2 | **SpiralScript Language** | 9/10 | High | Accessibility revolution |
| 3 | **Plugin Sandboxing** (VM isolation) | 10/10 | Medium | Trust = adoption |
| 4 | **Dependency Graph Visualization** | 9/10 | High | Developer DX |
| 5 | **Event Replay Engine** | 10/10 | Medium-High | Debugging revolution |
| 6 | **NL Plugin Configuration** | 10/10 | Medium | Accessibility |
| 7 | **Plugin Analytics Dashboard** | 8/10 | Medium-High | Ecosystem intelligence |
| 8 | **Plugin Testing Framework** | 9/10 | High | Quality assurance |
| 9 | **Hot-Swap Without Restart** | 10/10 | Medium-Hard | Production reliability |
| 10 | **DI Across Plugins** | 8/10 | Medium | Ecosystem composability |
| 11 | **AI Plugin Scaffolding from Existing Bots** | 9/10 | Medium | Migration path |
| 12 | **Live Collaborative Editing** | 10/10 | Medium | Team development |
| 13 | **Self-Healing Error Recovery** | 8/10 | High | Reliability |
| 14 | **Cross-Server Plugin Sync** | 8/10 | Medium | Server networks |
| 15 | **Plugin Versioning + Migrations** | 7/10 | High | Data safety |
| 16 | **Distributed Plugin State** | 8/10 | Medium-High | Sharded bots |
| 17 | **Auto-Generated Documentation** | 7/10 | High | Maintainer productivity |
| 18 | **AI Compatibility Scoring** | 8/10 | Medium | Conflict prevention |
| 19 | **Deprecation Lifecycle** | 6/10 | Medium | Ecosystem hygiene |
| 20 | **Marketplace Bounty System** | 10/10 | Medium | Economic engine |

---

# SPIRALSCRIPT QUICK REFERENCE

```spi
# Variables
SET $name = "hello"
SET $count = $count + 1

# Conditionals
IF $coins >= 100
  REPLY "Rich!"
ELSE IF $coins >= 10
  REPLY "Getting there!"
ELSE
  REPLY "Keep going!"
END

# Loops
FOR $i FROM 1 TO 5
  REPLY "Number: $i"
END

# DB (scoped)
DB_SET user:coins 100
DB_GET guild:welcome_channel
DB_ADD global:total_commands 1

# Embeds
EMBED "#00FF00"
  TITLE "Welcome!"
  DESCRIPTION "Hello ${user.name}"
  FIELD "Level" "$level" INLINE
  THUMBNAIL $user.avatar
  FOOTER "By ${bot.name}"
  TIMESTAMP
END
REPLY_EMBED

# Buttons
BUTTON "Yes" STYLE Primary ACTION _vote_yes
BUTTON "No" STYLE Danger ACTION _vote_no

# Slash options
SLASH_COMMAND ban "Ban a user"
  OPTION user target "Who to ban" REQUIRED
  OPTION string reason "Reason" OPTIONAL
END

# Cooldowns (enforced!)
COOLDOWN 5 "Slow down! Wait $cooldown_remaining seconds."

# Plugin API
SET $balance = PLUGIN_API spiral_economy getBalance $user.id

# Error handling
TRY
  DB_GET user:data
CATCH $error
  REPLY "Error: $error"
END

# Send to other channels
SEND "Alert!" TO channel:123456789012345678
SEND "DM text" TO user:$user.id

# Event hooks
ON_HOOK guild_joined
  EMBED "#00FF00"
    TITLE "Welcome to ${guild.name}!"
    DESCRIPTION "Hello ${user.mention}!"
  END
  SEND_EMBED TO channel:welcome
END
```

---

**END OF SPIRAL1.md**

> This document is the complete blueprint for Spiralcord v1.0.0.
> Every feature, every bug, every design decision is here.
> Now we build.
