const fs = require('fs');
const path = require('path');

function loadPlugins(pluginsDir) {
  if (!fs.existsSync(pluginsDir)) return [];

  const dirs = fs.readdirSync(pluginsDir).filter(d => {
    const p = path.join(pluginsDir, d);
    return fs.statSync(p).isDirectory();
  });

  const plugins = [];
  for (const dir of dirs) {
    const pluginPath = path.join(pluginsDir, dir);
    const manifest = readManifest(pluginPath);
    if (manifest) {
      plugins.push({
        name: manifest.name || dir,
        version: manifest.version || '1.0.0',
        description: manifest.description || '',
        dependencies: Object.keys(manifest.dependencies || {}),
        optional: Object.keys(manifest.optional || {}),
        hooks: Object.keys(manifest.hooks || {}),
        commands: Object.keys(manifest.commands || {}),
        priority: manifest.priority || 0
      });
    }
  }
  return plugins;
}

function readManifest(pluginPath) {
  try {
    const data = fs.readFileSync(path.join(pluginPath, 'plugin.json'), 'utf-8');
    return JSON.parse(data);
  } catch {
    return null;
  }
}

function buildGraph(plugins) {
  const map = {};
  for (const p of plugins) map[p.name] = p;

  const edges = [];
  const warnings = [];

  for (const p of plugins) {
    for (const dep of p.dependencies) {
      if (map[dep]) {
        edges.push({ from: p.name, to: dep, type: 'required' });
      } else if (!dep.startsWith('node:')) {
        warnings.push({ type: 'missing_dependency', plugin: p.name, dependency: dep });
      }
    }
    for (const dep of p.optional) {
      if (map[dep]) {
        edges.push({ from: p.name, to: dep, type: 'optional' });
      }
    }
  }

  for (const p of plugins) {
    for (const dep of p.dependencies) {
      const depPlugin = map[dep];
      if (depPlugin && depPlugin.dependencies.includes(p.name)) {
        const exists = warnings.find(w =>
          w.type === 'circular' &&
          w.plugins.includes(p.name) && w.plugins.includes(dep)
        );
        if (!exists) {
          warnings.push({ type: 'circular', plugins: [p.name, dep] });
        }
      }
    }
  }

  for (const p of plugins) {
    const visited = new Set();
    const stack = [p.name];
    while (stack.length) {
      const current = stack.pop();
      if (visited.has(current)) {
        if (current !== p.name) {
          const exists = warnings.find(w =>
            w.type === 'circular' &&
            w.plugins.includes(p.name) && w.plugins.includes(current)
          );
          if (!exists) {
            warnings.push({ type: 'circular', plugins: [p.name, current] });
          }
        }
        continue;
      }
      visited.add(current);
      const cp = map[current];
      if (cp) {
        for (const dep of cp.dependencies) {
          if (map[dep] && !visited.has(dep)) stack.push(dep);
        }
      }
    }
  }

  const sorted = topologicalSort(plugins, map);
  sorted.forEach((name, idx) => {
    if (map[name]) map[name].loadOrder = idx;
  });

  return { plugins: sorted.map(n => map[n]).filter(Boolean), edges, warnings, map };
}

function topologicalSort(plugins, map) {
  const visited = new Set();
  const visiting = new Set();
  const result = [];

  function visit(name) {
    if (visited.has(name)) return;
    if (visiting.has(name)) return;
    visiting.add(name);
    const p = map[name];
    if (p) {
      for (const dep of p.dependencies) {
        if (map[dep]) visit(dep);
      }
    }
    visiting.delete(name);
    visited.add(name);
    result.push(name);
  }

  for (const p of plugins) {
    for (const dep of p.dependencies) {
      if (map[dep]) visit(dep);
    }
  }
  for (const p of plugins) {
    visit(p.name);
  }

  return result;
}

function calculateDepth(plugins, map) {
  const depths = {};
  function depth(name, visited = new Set()) {
    if (depths[name] !== undefined) return depths[name];
    if (visited.has(name)) return 0;
    visited.add(name);
    const p = map[name];
    if (!p || !p.dependencies.length) { depths[name] = 0; return 0; }
    let max = 0;
    for (const dep of p.dependencies) {
      if (map[dep]) max = Math.max(max, depth(dep, visited) + 1);
    }
    depths[name] = max;
    return max;
  }
  for (const p of plugins) depth(p.name);
  return depths;
}

function formatTerminal(graph) {
  const { plugins, edges, warnings } = graph;
  const map = graph.map;
  let out = '\n  Plugin Dependency Graph:\n\n';

  const adjList = {};
  for (const p of plugins) adjList[p.name] = [];
  for (const e of edges) {
    if (adjList[e.from]) {
      adjList[e.from].push({ to: e.to, type: e.type });
    }
  }

  const maxNameLen = Math.max(...plugins.map(p => p.name.length), 20);

  for (const p of plugins) {
    const deps = adjList[p.name] || [];
    if (deps.length === 0) {
      out += `  ${p.name.padEnd(maxNameLen)} ──→ (none)\n`;
    } else {
      for (let i = 0; i < deps.length; i++) {
        const d = deps[i];
        const prefix = i === 0 ? p.name.padEnd(maxNameLen) : ' '.repeat(maxNameLen);
        const arrow = d.type === 'optional' ? '╌╌╌→' : '───→';
        out += `  ${prefix} ${arrow} ${d.to}\n`;
      }
    }
    out += '\n';
  }

  if (warnings.length > 0) {
    out += '  Warnings:\n';
    for (const w of warnings) {
      if (w.type === 'circular') {
        out += `  ⚠ ${w.plugins[0]} ↔ ${w.plugins[1]} (circular dependency)\n`;
      } else if (w.type === 'missing_dependency') {
        out += `  ⚠ ${w.plugin} depends on "${w.dependency}" (not installed)\n`;
      }
    }
    out += '\n';
  }

  const depths = calculateDepth(plugins, map);
  const maxDepth = Math.max(...Object.values(depths), 0);
  const orphans = plugins.filter(p => !edges.some(e => e.to === p.name) && !p.dependencies.length);

  out += `  Stats: ${plugins.length} plugins, ${edges.length} dependencies, max depth: ${maxDepth}, orphans: ${orphans.length}\n\n`;

  return out;
}

function formatJSON(graph) {
  const { plugins, edges, warnings, map } = graph;
  const depths = calculateDepth(plugins, map);
  const maxDepth = Math.max(...Object.values(depths), 0);
  const orphans = plugins.filter(p => !edges.some(e => e.to === p.name) && !p.dependencies.length);

  return JSON.stringify({
    plugins: plugins.map(p => ({
      name: p.name, version: p.version, dependencies: p.dependencies,
      optional_dependencies: p.optional, hooks: p.hooks, commands: p.commands,
      priority: p.priority || 0, load_order: p.loadOrder || 0
    })),
    edges: edges.map(e => ({ from: e.from, to: e.to, type: e.type })),
    warnings: warnings.map(w => ({
      type: w.type,
      plugins: w.plugins || [w.plugin, w.dependency].filter(Boolean)
    })),
    stats: {
      total_plugins: plugins.length,
      total_dependencies: edges.length,
      max_depth: maxDepth,
      orphans: orphans.length
    }
  }, null, 2);
}

function formatDOT(graph) {
  let out = 'digraph plugins {\n';
  out += '  rankdir=LR;\n';
  out += '  node [shape=box];\n\n';

  for (const p of graph.plugins) {
    out += `  "${p.name}" [label="${p.name}\\nv${p.version}"];\n`;
  }

  out += '\n';
  for (const e of graph.edges) {
    const style = e.type === 'optional' ? ' [style=dashed]' : '';
    out += `  "${e.from}" -> "${e.to}"${style};\n`;
  }

  out += '}\n';
  return out;
}

function showPlugin(graph, pluginName) {
  const map = graph.map;
  const p = map[pluginName];
  if (!p) return `\n  Plugin "${pluginName}" not found\n`;

  let out = `\n  ${p.name} v${p.version}\n\n`;
  out += `  ${p.description || 'No description'}\n\n`;

  const deps = graph.edges.filter(e => e.from === pluginName);
  if (deps.length) {
    out += '  Dependencies:\n';
    for (const d of deps) {
      const arrow = d.type === 'optional' ? '╌╌╌→' : '───→';
      out += `    ${arrow} ${d.to} (${d.type})\n`;
    }
  } else {
    out += '  Dependencies: none\n';
  }

  const revDeps = graph.edges.filter(e => e.to === pluginName);
  if (revDeps.length) {
    out += '\n  Used by:\n';
    for (const d of revDeps) {
      out += `    ← ${d.from}\n`;
    }
  }

  if (p.hooks.length) out += `\n  Hooks: ${p.hooks.join(', ')}\n`;
  if (p.commands.length) out += `  Commands: ${p.commands.join(', ')}\n`;

  out += '\n';
  return out;
}

function graph(pluginsDir, options = {}) {
  const plugins = loadPlugins(pluginsDir);
  if (!plugins.length) return '\n  No plugins found\n';

  const g = buildGraph(plugins);

  if (options.plugin) return showPlugin(g, options.plugin);

  switch (options.format) {
    case 'json': return formatJSON(g);
    case 'dot': return formatDOT(g);
    default: return formatTerminal(g);
  }
}

module.exports = { graph, loadPlugins, buildGraph, formatTerminal, formatJSON, formatDOT };
