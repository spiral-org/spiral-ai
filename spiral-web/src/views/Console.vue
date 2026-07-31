<template>
  <div>
    <h1 class="page-title">Console</h1>
    <div class="card">
      <div class="card-header">
        <div class="card-title">REPL</div>
        <span class="text-sm" :class="connected ? 'conn-on' : 'conn-off'">
          {{ connected ? '● connected' : '○ disconnected' }}
        </span>
      </div>
      <div ref="terminalEl" class="terminal-container"></div>
      <div class="console-hint">
        Try <code>.status</code>, <code>.plugins</code>, <code>.install user/repo</code>, or JS like <code>runtime.config.prefix</code>
      </div>
    </div>
  </div>
</template>

<script>
import { Terminal } from 'xterm'
import { FitAddon } from '@xterm/addon-fit'
import 'xterm/css/xterm.css'

export default {
  data() {
    return { connected: false, ws: null, term: null, fitAddon: null }
  },
  methods: {
    connect() {
      const proto = location.protocol === 'https:' ? 'wss:' : 'ws:'
      this.ws = new WebSocket(`${proto}//${location.host}/ws/console`)

      this.ws.onopen = () => {
        this.connected = true
        this.fitAddon.fit()
        this.ws.send(JSON.stringify({ type: 'resize', cols: this.term.cols, rows: this.term.rows }))
      }

      this.ws.onmessage = (e) => { this.term.write(e.data) }

      this.ws.onclose = () => {
        this.connected = false
        setTimeout(() => this.connect(), 2000)
      }

      this.ws.onerror = () => {}

      this.term.onData((data) => {
        if (this.ws && this.ws.readyState === 1) this.ws.send(data)
      })

      this.term.onResize(({ cols, rows }) => {
        if (this.ws && this.ws.readyState === 1) {
          this.ws.send(JSON.stringify({ type: 'resize', cols, rows }))
        }
      })
    }
  },
  mounted() {
    this.term = new Terminal({ cursorBlink: true, fontSize: 13, fontFamily: "'SF Mono', 'Fira Code', 'Consolas', monospace", theme: { background: '#1e1e1e', foreground: '#d4d4d4', cursor: '#d4d4d4' } })
    this.fitAddon = new FitAddon()
    this.term.loadAddon(this.fitAddon)
    this.term.open(this.$refs.terminalEl)
    this.fitAddon.fit()
    this.connect()

    window.addEventListener('resize', () => this.fitAddon && this.fitAddon.fit())
  },
  beforeUnmount() {
    if (this.ws) this.ws.close()
    if (this.term) this.term.dispose()
  }
}
</script>

<style scoped>
.terminal-container {
  background: #1e1e1e;
  border-radius: var(--radius);
  padding: 8px;
  min-height: 300px;
  max-height: 600px;
}
.console-hint {
  margin-top: 8px;
  font-size: 12px;
  color: var(--text-dim);
}
.console-hint code {
  background: var(--bg);
  padding: 1px 5px;
  border-radius: 3px;
  font-size: 11px;
}
.conn-on { color: var(--success); }
.conn-off { color: var(--danger); }
</style>
