#!/usr/bin/env node
const { Command } = require('commander');
const readline = require('readline');
const {
  c,
  listPlugins,
  installPlugin,
  createPlugin,
  enablePlugin,
  disablePlugin,
  removePlugin,
  testPlugin,
  infoPlugin,
  updatePlugins
} = require('../lib/commands');

const program = new Command();

function ask(question) {
  return new Promise((resolve) => {
    const rl = readline.createInterface({ input: process.stdin, output: process.stdout });
    rl.question(question, (answer) => { rl.close(); resolve(answer.trim()); });
  });
}

program
  .name('spm')
  .description('Spiral Plugin Manager')
  .version('2.2.7');

program
  .command('install <source>')
  .description('Install a plugin from GitHub')
  .action(async (source) => {
    const r = await installPlugin(source);
    if (r.message) process.stdout.write(r.message);
  });

program
  .command('list')
  .description('List installed plugins')
  .action(async () => {
    const r = await listPlugins();
    if (r.message) process.stdout.write(r.message);
  });

program
  .command('enable <plugin>')
  .description('Enable a plugin')
  .action(async (plugin) => {
    const r = await enablePlugin(plugin);
    if (r.message) process.stdout.write(r.message);
  });

program
  .command('disable <plugin>')
  .description('Disable a plugin')
  .action(async (plugin) => {
    const r = await disablePlugin(plugin);
    if (r.message) process.stdout.write(r.message);
  });

program
  .command('create <name>')
  .description('Create a new plugin')
  .option('-t, --template <template>', 'Template: js, dsl, voice, ai', 'js')
  .action(async (name, options) => {
    const r = await createPlugin(name, options.template);
    if (r.message) process.stdout.write(r.message);
  });

program
  .command('remove <plugin>')
  .description('Remove a plugin')
  .action(async (plugin) => {
    const answer = await ask(c.yellow(`\n⚠  Remove "${plugin}"? (y/n): `));
    if (answer.toLowerCase() !== 'y') {
      console.log(c.dim('Cancelled'));
      return;
    }
    const r = await removePlugin(plugin);
    if (r.message) process.stdout.write(r.message);
  });

program
  .command('test <plugin>')
  .description('Test a plugin for errors')
  .action(async (plugin) => {
    const r = await testPlugin(plugin);
    if (r.message) process.stdout.write(r.message);
  });

program
  .command('info <plugin>')
  .description('Show plugin information')
  .action(async (plugin) => {
    const r = await infoPlugin(plugin);
    if (r.message) process.stdout.write(r.message);
  });

program
  .command('update')
  .description('Update all plugins')
  .action(async () => {
    const r = await updatePlugins();
    if (r.message) process.stdout.write(r.message);
  });

program.parse();
