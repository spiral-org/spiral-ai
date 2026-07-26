#!/usr/bin/env node
const fs = require('fs');
const path = require('path');
const JavaScriptObfuscator = require(path.join(__dirname, 'spiral', 'node_modules', 'javascript-obfuscator'));

const ROOT = path.join(__dirname, 'spiral');

const FILES_TO_OBFUSCATE = [
  'bin/spiral.js',
  'src/runtime.js',
  'src/plugins/manager.js',
  'src/test.js',
  'src/web/server.js',
  'src/index.js',
  'src/onboard/index.js',
  'src/onboard/prompts.js',
  'src/onboard/config-scanner.js',
  'spm/bin/spm.js',
  'spm/lib/commands.js',
  'spm/lib/registry.js',
];

const OBFUSCATION_OPTIONS = {
  target: 'node',
  compact: true,
  stringArray: true,
  stringArrayEncoding: ['rc4'],
  stringArrayWrappersCount: 5,
  stringArrayWrappersType: 'function',
  stringArrayWrappersParametersMaxCount: 5,
  stringArrayWrappersChainedCalls: true,
  stringArrayIndexShift: true,
  stringArrayRotate: true,
  stringArrayShuffle: true,
  stringArrayThreshold: 1,
  stringArrayCallsTransform: true,
  stringArrayCallsTransformThreshold: 1,
  controlFlowFlattening: true,
  controlFlowFlatteningThreshold: 0.75,
  deadCodeInjection: true,
  deadCodeInjectionThreshold: 0.4,
  numbersToExpressions: true,
  selfDefending: true,
  unicodeEscapeSequence: true,
  splitStrings: true,
  splitStringsChunkLength: 5,
  transformObjectKeys: true,
  renameGlobals: false,
  debugProtection: false,
  disableConsoleOutput: false,
};

function obfuscateFile(filePath) {
  const inputPath = path.join(ROOT, filePath);
  if (!fs.existsSync(inputPath)) {
    console.log(`  SKIP: ${filePath} (not found)`);
    return;
  }

  const source = fs.readFileSync(inputPath, 'utf-8');
  const result = JavaScriptObfuscator.obfuscate(source, OBFUSCATION_OPTIONS);
  fs.writeFileSync(inputPath, result.getObfuscatedCode());
  console.log(`  OK: ${filePath} (${source.length} -> ${result.getObfuscatedCode().length} bytes)`);
}

console.log('Spiralcord Obfuscator\n');
console.log(`Files: ${FILES_TO_OBFUSCATE.length}\n`);

for (const file of FILES_TO_OBFUSCATE) {
  obfuscateFile(file);
}

console.log('\nDone!');
