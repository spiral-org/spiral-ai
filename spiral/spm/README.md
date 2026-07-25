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

# From git URL
spm install git@github.com:user/spiral-plugin-name.git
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

## Access via spiral CLI

```bash
spiral plugin list
spiral plugin install <source>
spiral plugin enable <name>
spiral plugin disable <name>
spiral plugin create <name>
spiral plugin test <name>
spiral plugin remove <name>
spiral plugin info <name>
spiral plugin update
```

## Templates

- `js` - JavaScript plugin (default)
- `dsl` - DSL plugin
- `voice` - Voice plugin
- `ai` - AI plugin

## Plugin Storage

Plugins are stored in `~/.spiralcord/plugins/`

Each plugin contains:
- `index.js` or `plugin.dsl` - Plugin code
- `config.json` - Plugin configuration
- `package.json` - Optional npm package info
