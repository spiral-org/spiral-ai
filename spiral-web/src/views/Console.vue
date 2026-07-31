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

      <div ref="outputEl" class="console-viewer">
        <div v-for="(line, i) in lines" :key="i" class="console-line">{{ line }}</div>
        <div v-if="lines.length === 0" class="text-dim">Waiting for input...</div>
      </div>

      <div class="console-input-row">
        <span class="console-prompt">spiral&gt;</span>
        <input
          ref="inputEl"
          v-model="input"
          class="console-input"
          placeholder="Type JS (runtime, client, db, manager, config) or .commands"
          spellcheck="false"
          autocomplete="off"
          @keydown.enter.prevent="submit"
          @keydown.up.prevent="historyPrev"
          @keydown.down.prevent="historyNext"
        />
      </div>

      <div class="console-hint">
        Try <code>.status</code>, <code>.plugins</code>, <code>.install user/repo</code>, or JS like <code>runtime.config.prefix</code>
      </div>
    </div>
  </div>
</template>

<script>
import api from '../api.js'

export default {
  data() {
    return {
      input: '',
      buffer: '',
      history: [],
      historyIndex: -1,
      connected: false,
      es: null
    }
  },
  computed: {
    lines() {
      return this.buffer.split('\n')
    }
  },
  methods: {
    append(text) {
      this.buffer += text
      this.$nextTick(() => {
        const el = this.$refs.outputEl
        if (el) el.scrollTop = el.scrollHeight
      })
    },
    async submit() {
      const code = this.input
      if (!code.trim()) return
      this.history.push(code)
      this.historyIndex = -1
      this.input = ''
      this.append(`\nspiral> ${code}\n`)
      try {
        await api.post('/api/console/exec', { code })
      } catch (e) {
        this.append(`Error: ${e.message}\n`)
      }
      this.$nextTick(() => this.$refs.inputEl && this.$refs.inputEl.focus())
    },
    historyPrev() {
      if (this.history.length === 0) return
      if (this.historyIndex === -1) this.historyIndex = this.history.length - 1
      else if (this.historyIndex > 0) this.historyIndex--
      this.input = this.history[this.historyIndex]
    },
    historyNext() {
      if (this.historyIndex === -1) return
      this.historyIndex++
      this.input = this.historyIndex >= this.history.length ? '' : this.history[this.historyIndex]
    }
  },
  mounted() {
    this.append('Spiral Console — type JavaScript with access to runtime, client, db, manager, config.\nUse .commands for plugin/status commands.\n')
    this.es = new EventSource('/api/console/stream')
    this.es.onopen = () => { this.connected = true }
    this.es.onmessage = (e) => {
      try {
        const data = JSON.parse(e.data)
        if (data.output) this.append(data.output)
      } catch {}
    }
    this.es.onerror = () => { this.connected = false }
    this.$nextTick(() => this.$refs.inputEl && this.$refs.inputEl.focus())
  },
  beforeUnmount() {
    if (this.es) this.es.close()
  }
}
</script>

<style scoped>
.console-viewer {
  background: #1e1e1e;
  color: #d4d4d4;
  border-radius: var(--radius);
  padding: 16px;
  font-family: 'SF Mono', 'Fira Code', 'Consolas', monospace;
  font-size: 12px;
  line-height: 1.6;
  max-height: 480px;
  min-height: 200px;
  overflow-y: auto;
  white-space: pre-wrap;
  word-break: break-all;
  margin-bottom: 8px;
}

.console-line { padding: 0; }

.console-input-row {
  display: flex;
  align-items: center;
  gap: 8px;
  background: #1e1e1e;
  border-radius: var(--radius);
  padding: 0 12px;
}

.console-prompt {
  color: #6a9955;
  font-family: 'SF Mono', 'Fira Code', 'Consolas', monospace;
  font-size: 12px;
}

.console-input {
  flex: 1;
  background: transparent;
  border: none;
  outline: none;
  color: #d4d4d4;
  font-family: 'SF Mono', 'Fira Code', 'Consolas', monospace;
  font-size: 12px;
  padding: 10px 0;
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
