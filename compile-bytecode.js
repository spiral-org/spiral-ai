#!/usr/bin/env node
const fs = require('fs');
const path = require('path');
const vm = require('vm');
const v8 = require('v8');
const Module = require('module');

const ROOT = path.join(__dirname, 'spiral');

const FILES_TO_COMPILE = [
  'bin/spiral.js',
  'src/index.js',
  'src/runtime.js',
  'src/test.js',
  'src/plugins/manager.js',
  'src/web/server.js',
  'src/onboard/config-scanner.js',
  'src/onboard/index.js',
  'src/onboard/prompts.js',
  'src/spi/compiler.js',
  'src/spi/expressions.js',
  'src/spi/keywords.js',
  'src/test/live.js',
  'src/test/mock/channel.js',
  'src/test/mock/client.js',
  'src/test/mock/guild.js',
  'src/test/mock/interaction.js',
  'src/test/mock/member.js',
  'src/test/mock/message.js',
  'src/test/mock/user.js',
  'src/market/cli.js',
  'src/market/display.js',
  'src/market/registry.js',
  'src/market/search.js',
  'src/generate/index.js',
  'src/graph/index.js',
  'spm/bin/spm.js',
  'spm/lib/commands.js',
  'spm/lib/registry.js',
];

v8.setFlagsFromString('--no-lazy');
v8.setFlagsFromString('--no-flush-bytecode');

function fixBytecodeHeader(buf) {
  const dummy = new vm.Script('"ಠ_ಠ"', { produceCachedData: true });
  const raw = (dummy.createCachedData && dummy.createCachedData.call)
    ? dummy.createCachedData()
    : dummy.cachedData;

  const version = parseFloat(process.version.slice(1, 5));
  if (version >= 12) {
    raw.subarray(12, 16).copy(buf, 12);
  } else {
    raw.subarray(12, 16).copy(buf, 12);
    raw.subarray(16, 20).copy(buf, 16);
  }
}

function compileToBytecode(source) {
  const wrapped = Module.wrap(source);
  const script = new vm.Script(wrapped, { produceCachedData: true });
  const bytecode = (script.createCachedData && script.createCachedData.call)
    ? script.createCachedData()
    : script.cachedData;

  fixBytecodeHeader(bytecode);
  return bytecode;
}

function generateLoader(bytecodeHex, shebang) {
  const lines = [];
  if (shebang) {
    lines.push(shebang);
  }
  lines.push(`const _v=require('v8'),_m=require('vm');`);
  lines.push(`_v.setFlagsFromString('--no-lazy');`);
  lines.push(`_v.setFlagsFromString('--no-flush-bytecode');`);
  lines.push(`const _b=Buffer.from('${bytecodeHex}','hex');`);
  lines.push(`function _r(b){`);
  lines.push(`if(!Buffer.isBuffer(b)||!b.subarray(2,4).equals(Buffer.from([0xde,0xc0])))throw new Error('invalid bytecode');`);
  lines.push(`const d=new vm.Script('"\\u0ca0_\\u0ca0"',{produceCachedData:true}).createCachedData();`);
  lines.push(`d.subarray(12,16).copy(b,12);`);
  lines.push(`const l=b.subarray(8,12).reduce((s,v,i)=>s+v*Math.pow(256,i),0);`);
  lines.push(`const sc=new vm.Script(l>1?'\\u0022'+'\\u200b'.repeat(l-2)+'\\u0022':'',{cachedData:b});`);
  lines.push(`if(sc.cachedDataRejected)throw new Error('rejected');`);
  lines.push(`return sc.runInThisContext();`);
  lines.push(`}`);
  lines.push(`module.exports=_r(_b);`);
  return lines.join('\n');
}

function compileFile(filePath) {
  const inputPath = path.join(ROOT, filePath);
  if (!fs.existsSync(inputPath)) {
    console.log(`  SKIP: ${filePath} (not found)`);
    return;
  }

  const source = fs.readFileSync(inputPath, 'utf-8');
  const shebangMatch = source.match(/^#!.*/);
  const shebang = shebangMatch ? shebangMatch[0] : null;
  const code = source.replace(/^#!.*/, '');

  try {
    const bytecode = compileToBytecode(code);
    const hex = bytecode.toString('hex');
    const loader = generateLoader(hex, shebang);
    fs.writeFileSync(inputPath, loader);
    console.log(`  OK: ${filePath} (${source.length} -> ${loader.length} bytes, bytecode: ${hex.length / 2} bytes)`);
  } catch (err) {
    console.log(`  FAIL: ${filePath} - ${err.message}`);
  }
}

console.log('Spiralcord Bytecode Compiler\n');
console.log(`Files: ${FILES_TO_COMPILE.length}\n`);

for (const file of FILES_TO_COMPILE) {
  compileFile(file);
}

console.log('\nDone!');
