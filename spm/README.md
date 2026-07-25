# spm - Spiral Plugin Manager

A CLI tool for managing Spiral plugins. Included with spiralcord.

## Installation

```bash
# Included with spiralcord
npm install -g spiralcord
spm --help

# Or standalone
npm install -g spm
```

## Usage

### Install a plugin

```bash
# From GitHub (user/repo)
spm install user/spiral-plugin-name

# From GitHub (full URL)
spm install https://github.com/user/spiral-plugin-name
```

### List installed plugins

```bash
spm list
```

### Enable/disable plugins

```bash
spm enable <plugin>
spm disable <plugin>
```

### Create new plugin

```bash
spm create <name>              # JavaScript plugin (default)
spm create <name> -t dsl       # DSL plugin
spm create <name> -t voice     # Voice plugin
spm create <name> -t ai        # AI plugin
```

### Test a plugin

```bash
spm test <plugin>
```

### Remove a plugin

```bash
spm remove <plugin>
```

### Show plugin info

```bash
spm info <plugin>
```

### Update plugins

```bash
spm update
```

## Templates

- `js` - JavaScript plugin (default)
- `dsl` - DSL plugin
- `voice` - Voice plugin
- `ai` - AI plugin

## Plugin Storage

Plugins are stored in `~/.spiralcord/plugins/`
