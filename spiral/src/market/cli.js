const c = require('chalk');
const { loadRegistry, getPlugin, searchPlugins, getPluginsByCategory, getTrending, getFeatured, getRecent, getCategories, getStats } = require('./registry');
const { browse, search, info, install, remove, listInstalled, checkCompatibility } = require('./search');
const display = require('./display');

async function marketHome() {
  const [featured, trending, recent, categories, stats] = await Promise.all([
    getFeatured(), getTrending(), getRecent(), getCategories(), getStats()
  ]);
  return display.homepage({ featured, trending, recent, categories, stats });
}

async function marketBrowse(category) {
  const plugins = await browse(category);
  const title = category ? `Plugins in "${category}"` : 'All Plugins';
  return display.pluginList(plugins, title);
}

async function marketSearch(query) {
  const results = await search(query);
  return display.searchResults(results, query);
}

async function marketInfo(slug) {
  const plugin = await info(slug);
  if (!plugin) return c.red(`\nPlugin "${slug}" not found\n`);
  return display.pluginInfo(plugin);
}

async function marketInstall(slug) {
  console.log(c.dim(`\nChecking compatibility for ${slug}...`));
  const compat = await checkCompatibility(slug);
  if (!compat.compatible) {
    return c.red(`\n✗ ${compat.reason}\n`);
  }

  console.log(c.dim('Installing...'));
  const result = await install(slug);
  if (result.success) {
    return c.green(`\n✓ ${result.message}\n`);
  }
  return c.red(`\n✗ ${result.message}\n`);
}

async function marketRemove(slug) {
  const result = await remove(slug);
  if (result.success) {
    return c.green(`\n✓ ${result.message}\n`);
  }
  return c.red(`\n✗ ${result.message}\n`);
}

async function marketTrending() {
  const plugins = await getTrending();
  return display.pluginList(plugins, 'Trending Plugins');
}

async function marketRecent() {
  const plugins = await getRecent();
  return display.pluginList(plugins, 'Recently Updated');
}

async function marketCategories() {
  const cats = await getCategories();
  return display.categories(cats);
}

async function marketStats() {
  const s = await getStats();
  return display.stats(s);
}

async function marketMine() {
  const installed = await listInstalled();
  if (!installed.length) {
    return c.dim('\n  No plugins installed. Use "spiral market install <name>" to install.\n\n');
  }
  let out = '\n  Installed Plugins:\n\n';
  for (const p of installed) {
    const updateAvailable = p.inMarketplace && p.marketplaceVersion && p.marketplaceVersion !== p.version;
    const updateTag = updateAvailable ? c.yellow(` → ${p.marketplaceVersion} available`) : '';
    out += `  ${c.green(p.name)} ${c.dim(p.version)}${updateTag}\n`;
    if (p.description) out += c.dim(`    ${p.description.slice(0, 60)}\n`);
  }
  out += '\n';
  return out;
}

async function marketRefresh() {
  console.log(c.dim('\nRefreshing registry...'));
  await loadRegistry({ force: true });
  return c.green('\n✓ Registry refreshed\n');
}

async function marketAuthor(github) {
  const registry = await loadRegistry();
  const plugins = Object.values(registry.plugins).filter(p =>
    p.author && p.author.toLowerCase() === github.toLowerCase()
  );
  return display.pluginList(plugins, `Plugins by ${github}`);
}

async function marketSubmit() {
  const { text, select, multiselect } = require('@clack/prompts');

  const repo = await text({ message: 'GitHub repository URL:' });
  const name = await text({ message: 'Plugin name:' });
  const description = await text({ message: 'Short description (max 160 chars):' });
  const category = await select({
    message: 'Category:',
    options: [
      { value: 'economy', label: 'economy' },
      { value: 'moderation', label: 'moderation' },
      { value: 'fun', label: 'fun' },
      { value: 'ai', label: 'ai' },
      { value: 'music', label: 'music' },
      { value: 'utility', label: 'utility' },
      { value: 'gaming', label: 'gaming' },
      { value: 'social', label: 'social' },
      { value: 'tools', label: 'tools' },
      { value: 'other', label: 'other' }
    ]
  });
  const tagsInput = await text({ message: 'Tags (comma-separated):' });
  const license = await select({
    message: 'License:',
    options: [
      { value: 'MIT', label: 'MIT' },
      { value: 'Apache-2.0', label: 'Apache-2.0' },
      { value: 'GPL-3.0', label: 'GPL-3.0' },
      { value: 'BSD-3-Clause', label: 'BSD-3-Clause' },
      { value: 'Unlicense', label: 'Unlicense' }
    ]
  });

  const tags = tagsInput.split(',').map(t => t.trim()).filter(Boolean);

  let out = '\n  Submission Summary:\n\n';
  out += `  Name:        ${c.white(name)}\n`;
  out += `  Description: ${c.white(description)}\n`;
  out += `  Category:    ${c.cyan(category)}\n`;
  out += `  Tags:        ${c.white(tags.join(', '))}\n`;
  out += `  License:     ${c.white(license)}\n`;
  out += `  Repo:        ${c.blue(repo)}\n\n`;
  out += c.dim('  To submit, create a PR at:\n');
  out += c.dim('  https://github.com/isam-ahmed0/spiral-plugins\n\n');
  out += c.dim('  Add this to registry.json:\n');
  out += c.dim(`  ${JSON.stringify({ name, slug: name, description, author: '', repo, category, tags, license, version: '1.0.0' }, null, 2)}\n\n`);
  return out;
}

async function marketRate(slug, rating) {
  const plugin = await getPlugin(slug);
  if (!plugin) return c.red(`\nPlugin "${slug}" not found\n`);
  const num = parseInt(rating, 10);
  if (isNaN(num) || num < 1 || num > 5) return c.red('\nRating must be 1-5\n');
  const newCount = (plugin.ratings_count || 0) + 1;
  const newRating = ((plugin.rating || 0) * (plugin.ratings_count || 0) + num) / newCount;
  return c.green(`\n✓ Rated "${slug}" ${num}/5 (avg: ${newRating.toFixed(1)} from ${newCount} ratings)\n`);
}

async function marketUpdate(slug) {
  const { listInstalled } = require('./search');
  const installed = await listInstalled();
  if (slug) {
    const p = installed.find(i => i.name === slug);
    if (!p) return c.red(`\nPlugin "${slug}" not installed\n`);
    if (!p.inMarketplace) return c.yellow(`\n"${slug}" not in marketplace — cannot update\n`);
    if (p.marketplaceVersion === p.version) return c.green(`\n"${slug}" is up to date (v${p.version})\n`);
    return c.green(`\n"${slug}" update available: v${p.version} → v${p.marketplaceVersion}\n  Run: spiral market remove ${slug} && spiral market install ${slug}\n`);
  }
  const updatable = installed.filter(p => p.inMarketplace && p.marketplaceVersion !== p.version);
  if (!updatable.length) return c.green('\nAll plugins are up to date!\n');
  let out = `\n${updatable.length} update(s) available:\n\n`;
  for (const p of updatable) {
    out += `  ${c.cyan(p.name)} ${c.dim(`v${p.version}`)} ${c.yellow(`→ v${p.marketplaceVersion}`)}\n`;
  }
  out += c.dim('\nRun "spiral market update <name>" for details\n');
  return out;
}

async function marketCompat(version) {
  const registry = await loadRegistry();
  const plugins = Object.values(registry.plugins);
  const spiralcordVersion = version || require('./registry').loadConfig().version || '2.6.0';
  let out = `\n  Compatibility with Spiralcord v${spiralcordVersion}:\n\n`;
  let compat = 0, incompatible = 0, unknown = 0;
  for (const p of plugins) {
    const range = p.compatibility?.spiralcord;
    if (!range) { unknown++; continue; }
    if (range.startsWith('>=')) {
      const min = range.replace('>= ', '');
      if (compareVersions(spiralcordVersion, min) >= 0) { compat++; }
      else { incompatible++; out += `  ${c.red('✗')} ${c.cyan(p.name)} ${c.dim(`requires >= ${min}`)}\n`; }
    } else { compat++; }
  }
  out += `\n  ${c.green(`${compat} compatible`)} | ${c.red(`${incompatible} incompatible`)} | ${c.dim(`${unknown} unknown`)}\n\n`;
  return out;
}

function compareVersions(a, b) {
  const pa = a.split('.').map(Number);
  const pb = b.split('.').map(Number);
  for (let i = 0; i < 3; i++) {
    if ((pa[i] || 0) > (pb[i] || 0)) return 1;
    if ((pa[i] || 0) < (pb[i] || 0)) return -1;
  }
  return 0;
}

module.exports = {
  marketHome, marketBrowse, marketSearch, marketInfo, marketInstall,
  marketRemove, marketTrending, marketRecent, marketCategories,
  marketStats, marketMine, marketRefresh, marketAuthor, marketSubmit,
  marketRate, marketUpdate, marketCompat
};
