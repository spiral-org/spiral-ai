#!/usr/bin/env node
const { execSync } = require('child_process');
const path = require('path');

const ROOT = path.join(__dirname, 'spiral');

function run(args) {
  execSync(`esbuild ${args}`, { stdio: 'inherit' });
}

console.log('Spiralcord Builder\n');

console.log('Bundling src/index.js...');
run(`${path.join(ROOT, 'src/index.js')} --bundle --platform=node --packages=external --target=node18 --format=cjs --outfile=${path.join(ROOT, 'src/index.js')} --allow-overwrite --keep-names --tree-shaking`);
console.log('  OK: src/index.js\n');

console.log('Bundling spm/bin/spm.js...');
run(`${path.join(ROOT, 'spm/bin/spm.js')} --bundle --platform=node --packages=external --target=node18 --format=cjs --outfile=${path.join(ROOT, 'spm/bin/spm.js')} --allow-overwrite --keep-names --tree-shaking`);
console.log('  OK: spm/bin/spm.js\n');

console.log('Done!');
