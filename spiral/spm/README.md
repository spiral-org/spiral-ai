# spm - Spiral Plugin Manager

A CLI tool for managing Spiral plugins.

## Installation

```bash
npm install -g spm
```

## Usage

### Install a plugin

```bash
# From GitHub
spm install https://github.com/user/spiral-plugin-name
spm install user/spiral-plugin-name

# From npm
spm install spiral-plugin-name
spm install name  # shorthand
```

### List installed plugins

```bash
spm list
```

### Search for plugins

```bash
spm search <query>
```

### Enable/disable plugins

```bash
spm enable <plugin>
spm disable <plugin>
```

### Create new plugin

```bash
spm create <name>
spm create <name> -t dsl
spm create <name> -t voice
spm create <name> -t ai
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

## Plugin Structure

Plugins are stored in `~/.spiralcord/plugins/`

Each plugin contains:
- `index.js` or `plugin.dsl` - Plugin code
- `config.json` - Plugin configuration
- `package.json` - Optional npm package info