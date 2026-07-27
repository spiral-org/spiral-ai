#!/usr/bin/env node
const esbuild = require('esbuild');
const path = require('path');

const ROOT = path.join(__dirname, 'spiral');

async function build() {
  console.log('Spiralcord Builder\n');

  // Bundle src/index.js (includes all internal modules)
  console.log('Bundling src/index.js...');
  await esbuild.build({
    entryPoints: [path.join(ROOT, 'src/index.js')],
    bundle: true,
    platform: 'node',
    packages: 'external',
    target: 'node18',
    format: 'cjs',
    outfile: path.join(ROOT, 'src/index.js'),
    allowOverwrite: true,
    keepNames: true,
    treeShaking: true,
    minify: false,
  });
  console.log('  OK: src/index.js bundled');

  // Bundle spm/bin/spm.js (includes spm/lib/)
  console.log('Bundling spm/bin/spm.js...');
  await esbuild.build({
    entryPoints: [path.join(ROOT, 'spm/bin/spm.js')],
    bundle: true,
    platform: 'node',
    packages: 'external',
    target: 'node18',
    format: 'cjs',
    outfile: path.join(ROOT, 'spm/bin/spm.js'),
    allowOverwrite: true,
    keepNames: true,
    treeShaking: true,
    minify: false,
  });
  console.log('  OK: spm/bin/spm.js bundled');

  console.log('\nDone!');
}

build().catch(err => {
  console.error('Build failed:', err.message);
  process.exit(1);
});
