const c = require('chalk');

function homepage(data) {
  const { featured, trending, recent, categories, stats } = data;
  let out = '\n';
  out += c.bold.magenta('  ╔══════════════════════════════════════════════════════════╗\n');
  out += c.bold.magenta('  ║           ') + c.bold.white('SPIRALCORD MARKETPLACE') + c.bold.magenta('                      ║\n');
  out += c.bold.magenta('  ╠══════════════════════════════════════════════════════════╣\n');

  if (featured && featured.length) {
    out += c.bold.magenta('  ║  ') + c.bold.yellow('Featured Plugins:') + c.bold.magenta('                                     ║\n');
    for (const p of featured.slice(0, 3)) {
      const stars = '★'.repeat(Math.round(p.rating));
      out += c.bold.magenta('  ║  ') + c.green(`★ ${p.slug}`) + c.dim(` ${p.version}`) + c.cyan(` ${p.category}`) + c.bold.magenta('            ║\n');
      out += c.bold.magenta('  ║  ') + c.dim(`    ${p.description.slice(0, 48)}`) + c.bold.magenta('            ║\n');
      out += c.bold.magenta('  ║  ') + c.dim(`    by ${p.author}`) + c.yellow(`  |  ${p.downloads.toLocaleString()} installs  |  ★ ${p.rating}`) + c.bold.magenta('  ║\n');
    }
    out += c.bold.magenta('  ║                                                          ║\n');
  }

  if (trending && trending.length) {
    out += c.bold.magenta('  ║  ') + c.bold.cyan('Trending:') + c.bold.magenta('                                             ║\n');
    for (const [i, p] of trending.slice(0, 5).entries()) {
      out += c.bold.magenta('  ║  ') + c.dim(`    ${i + 1}. ${p.slug}`) + c.dim(` ${p.version}`) + c.green(` +${p.downloads} installs`) + c.bold.magenta('            ║\n');
    }
    out += c.bold.magenta('  ║                                                          ║\n');
  }

  if (recent && recent.length) {
    out += c.bold.magenta('  ║  ') + c.bold.green('Recently Updated:') + c.bold.magenta('                                       ║\n');
    for (const p of recent.slice(0, 3)) {
      const ago = p.updated ? timeAgo(p.updated) : 'unknown';
      out += c.bold.magenta('  ║  ') + c.dim(`    ${p.slug}  ${p.version}  (${ago})`) + c.bold.magenta('            ║\n');
    }
    out += c.bold.magenta('  ║                                                          ║\n');
  }

  if (categories && Object.keys(categories).length) {
    const cats = Object.entries(categories).map(([k, v]) => `${k}(${v})`).join(' | ');
    out += c.bold.magenta('  ║  ') + c.dim(`Categories: ${cats}`) + c.bold.magenta('    ║\n');
  }

  out += c.bold.magenta('  ╚══════════════════════════════════════════════════════════╝\n');
  out += c.dim(`  ${stats.total} plugins | ${stats.totalDownloads.toLocaleString()} downloads | ★ ${stats.avgRating} avg\n\n`);
  return out;
}

function pluginList(plugins, title) {
  let out = '\n';
  if (title) out += c.bold.white(`  ${title}\n\n`);
  if (!plugins.length) {
    out += c.dim('  No plugins found.\n\n');
    return out;
  }
  for (const p of plugins) {
    const verified = p.verified ? c.green(' [VERIFIED]') : '';
    const stars = p.rating > 0 ? c.yellow(` ★ ${p.rating}`) : '';
    const installs = p.downloads > 0 ? c.dim(` ${p.downloads.toLocaleString()} installs`) : '';
    out += `  ${c.green(p.slug)} ${c.dim(p.version)}${c.cyan(` ${p.category}`)}${verified}${stars}${installs}\n`;
    if (p.description) out += c.dim(`    ${p.description.slice(0, 70)}\n`);
    if (p.tags && p.tags.length) out += c.dim(`    Tags: ${p.tags.join(', ')}\n`);
    out += '\n';
  }
  return out;
}

function pluginInfo(p) {
  let out = '\n';
  out += c.bold.magenta('  ╔══════════════════════════════════════════════════════════╗\n');
  const verified = p.verified ? c.green(' [VERIFIED]') : '';
  out += c.bold.magenta('  ║  ') + c.bold.white(`${p.slug}  ${p.version}`) + verified + c.bold.magenta('                    ║\n');
  out += c.bold.magenta('  ╠══════════════════════════════════════════════════════════╣\n');
  out += c.bold.magenta('  ║  ') + c.white(p.description || 'No description') + c.bold.magenta('    ║\n');
  out += c.bold.magenta('  ║                                                          ║\n');
  out += c.bold.magenta('  ║  ') + c.dim('Author:     ') + c.white(p.author || 'Unknown') + c.bold.magenta('                            ║\n');
  out += c.bold.magenta('  ║  ') + c.dim('License:    ') + c.white(p.license || 'MIT') + c.bold.magenta('                            ║\n');
  out += c.bold.magenta('  ║  ') + c.dim('Category:   ') + c.cyan(p.category || 'utility') + c.bold.magenta('                            ║\n');
  out += c.bold.magenta('  ║  ') + c.dim('Tags:       ') + c.white((p.tags || []).join(', ') || 'none') + c.bold.magenta('                    ║\n');
  out += c.bold.magenta('  ║  ') + c.dim('Type:       ') + c.white(p.type || 'javascript') + c.bold.magenta('                            ║\n');
  out += c.bold.magenta('  ║                                                          ║\n');
  out += c.bold.magenta('  ║  ') + c.dim('Rating:     ') + c.yellow(`★ ${p.rating}`) + c.dim(` (${p.ratings_count} ratings)`) + c.bold.magenta('                ║\n');
  out += c.bold.magenta('  ║  ') + c.dim('Installs:   ') + c.white(p.downloads.toLocaleString()) + c.bold.magenta('                            ║\n');
  if (p.updated) {
    out += c.bold.magenta('  ║  ') + c.dim('Updated:    ') + c.white(`${p.updated} (${timeAgo(p.updated)})`) + c.bold.magenta('        ║\n');
  }
  out += c.bold.magenta('  ║                                                          ║\n');
  if (p.commands && p.commands.length) {
    out += c.bold.magenta('  ║  ') + c.dim('Commands:   ') + c.white(p.commands.join(', ')) + c.bold.magenta('        ║\n');
  }
  if (p.dependencies && p.dependencies.length) {
    out += c.bold.magenta('  ║  ') + c.dim('Dependencies: ') + c.white(p.dependencies.join(', ')) + c.bold.magenta('            ║\n');
  }
  if (p.repo) {
    out += c.bold.magenta('  ║  ') + c.dim('Repo:       ') + c.blue(p.repo) + c.bold.magenta('        ║\n');
  }
  out += c.bold.magenta('  ╚══════════════════════════════════════════════════════════╝\n\n');
  return out;
}

function searchResults(results, query) {
  let out = `\n  Search results for "${query}" (${results.length} found):\n\n`;
  if (!results.length) {
    out += c.dim('  No plugins found matching your search.\n\n');
    return out;
  }
  for (const p of results) {
    const verified = p.verified ? c.green(' [VERIFIED]') : '';
    out += `  ${c.green(p.slug)} ${c.dim(p.version)} ${c.cyan(p.category)}${verified}\n`;
    if (p.description) out += c.dim(`    ${p.description.slice(0, 60)}\n`);
    out += '\n';
  }
  return out;
}

function categories(cats) {
  let out = '\n  Categories:\n\n';
  for (const [cat, count] of Object.entries(cats).sort((a, b) => b[1] - a[1])) {
    out += `  ${c.cyan(cat)} ${c.dim(`(${count} plugins)`)}\n`;
  }
  out += '\n';
  return out;
}

function stats(s) {
  let out = '\n';
  out += c.bold.white('  Marketplace Statistics\n\n');
  out += `  Total plugins:     ${c.green(s.total)}\n`;
  out += `  Total downloads:   ${c.green(s.totalDownloads.toLocaleString())}\n`;
  out += `  Average rating:    ${c.yellow(`★ ${s.avgRating}`)}\n`;
  out += `  Categories:        ${c.cyan(s.categories)}\n`;
  out += `  Verified plugins:  ${c.green(s.verified)}\n\n`;
  return out;
}

function timeAgo(dateStr) {
  const now = new Date();
  const date = new Date(dateStr);
  const diff = now - date;
  const days = Math.floor(diff / 86400000);
  if (days === 0) return 'today';
  if (days === 1) return 'yesterday';
  if (days < 7) return `${days} days ago`;
  if (days < 30) return `${Math.floor(days / 7)} weeks ago`;
  if (days < 365) return `${Math.floor(days / 30)} months ago`;
  return `${Math.floor(days / 365)} years ago`;
}

module.exports = { homepage, pluginList, pluginInfo, searchResults, categories, stats };
