# Contributing to Spiralcord

Thanks for your interest in contributing!

## Plugin Development

1. Create a plugin directory under `plugins/`
2. Add a `plugin.json` manifest with name, version, description
3. Create `index.js`, `plugin.spi`, or `plugin.dsl`
4. Run `spiral test` to validate
5. Run `spiral run` to test locally

## Plugin Submission

1. Fork the [spiral-plugins](https://github.com/isam-ahmed0/spiral-plugins) repo
2. Add your plugin to `registry.json`
3. Submit a PR with a description of your plugin

## Code Style

- No comments in source code
- Use `plugin.json` for manifests (not `config.json`)
- Follow existing patterns in `src/` for new features

## Reporting Issues

Open an issue at https://github.com/isam-ahmed0/spiralcord/issues with:
- Steps to reproduce
- Expected vs actual behavior
- Node.js version and OS
