const fs = require('fs');
const path = require('path');

const LEVELS = { debug: 0, info: 1, warn: 2, error: 3 };

const COLORS = {
  debug: '\x1b[90m',
  info: '\x1b[36m',
  warn: '\x1b[33m',
  error: '\x1b[31m',
  reset: '\x1b[0m',
  dim: '\x1b[2m',
};

function timestamp() {
  const d = new Date();
  return d.toISOString().replace('T', ' ').slice(0, 19);
}

class Logger {
  constructor(opts = {}) {
    this.level = LEVELS[opts.level] ?? LEVELS.info;
    this.logFile = opts.file || null;
    this._stream = null;
    if (this.logFile) {
      const dir = path.dirname(this.logFile);
      if (!fs.existsSync(dir)) fs.mkdirSync(dir, { recursive: true });
      this._stream = fs.createWriteStream(this.logFile, { flags: 'a' });
      this._bytesWritten = 0;
      this._maxSize = opts.maxSize || 10 * 1024 * 1024;
    }
  }

  _write(level, tag, ...args) {
    if (LEVELS[level] < this.level) return;
    const ts = timestamp();
    const msg = args.map(a => (typeof a === 'object' ? (a.stack || a.message || JSON.stringify(a)) : String(a))).join(' ');
    const line = `[${ts}] [${level.toUpperCase()}] [${tag}] ${msg}`;
    const color = COLORS[level] || '';
    console.log(`${color}${line}${COLORS.reset}`);
    if (this._stream) {
      this._bytesWritten += Buffer.byteLength(line) + 1;
      if (this._bytesWritten >= this._maxSize) this._rotate();
      this._stream.write(line + '\n');
    }
  }

  _rotate() {
    if (!this._stream) return;
    this._stream.end();
    const base = this.logFile;
    const bak = base + '.1';
    if (fs.existsSync(bak)) {
      const old = base + '.' + 2;
      if (fs.existsSync(old)) fs.unlinkSync(old);
      fs.renameSync(bak, old);
    }
    fs.renameSync(base, bak);
    this._stream = fs.createWriteStream(base, { flags: 'a' });
    this._bytesWritten = 0;
  }

  debug(tag, ...args) { this._write('debug', tag, ...args); }
  info(tag, ...args) { this._write('info', tag, ...args); }
  warn(tag, ...args) { this._write('warn', tag, ...args); }
  error(tag, ...args) { this._write('error', tag, ...args); }

  child(tag) {
    const self = this;
    return {
      debug(...args) { self._write('debug', tag, ...args); },
      info(...args) { self._write('info', tag, ...args); },
      warn(...args) { self._write('warn', tag, ...args); },
      error(...args) { self._write('error', tag, ...args); },
    };
  }

  close() {
    if (this._stream) this._stream.end();
  }
}

module.exports = { Logger, LEVELS };
