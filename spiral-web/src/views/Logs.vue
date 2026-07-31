<template>
  <div>
    <h1 class="page-title">Logs</h1>

    <div class="card">
      <div class="card-header">
        <div class="btn-group">
          <button class="btn btn-secondary" :class="{ 'btn-primary': level === '' }" @click="level = ''">All</button>
          <button class="btn btn-secondary" :class="{ 'btn-primary': level === 'info' }" @click="level = 'info'">Info</button>
          <button class="btn btn-secondary" :class="{ 'btn-primary': level === 'warn' }" @click="level = 'warn'">Warn</button>
          <button class="btn btn-secondary" :class="{ 'btn-primary': level === 'error' }" @click="level = 'error'">Error</button>
        </div>
        <div class="btn-group">
          <button class="btn btn-secondary" @click="refresh">Refresh</button>
          <button class="btn btn-secondary" @click="clear">Clear</button>
        </div>
      </div>
      <div class="log-viewer" ref="viewer">
        <div v-if="lines.length === 0" class="text-dim">No logs yet.</div>
        <div v-for="(line, i) in filtered" :key="i" class="log-line" :class="`log-${line.level}`">
          {{ line.time }} [{{ line.level }}] {{ line.message }}
        </div>
      </div>
    </div>
  </div>
</template>

<script>
import api from '../api.js'

export default {
  data() {
    return { lines: [], level: '' }
  },
  computed: {
    filtered() {
      if (!this.level) return this.lines
      return this.lines.filter(l => l.level === this.level)
    }
  },
  methods: {
    async refresh() {
      const data = await api.get('/api/logs')
      this.lines = data.lines || []
      this.$nextTick(() => {
        const el = this.$refs.viewer
        if (el) el.scrollTop = el.scrollHeight
      })
    },
    clear() {
      this.lines = []
    }
  },
  mounted() {
    this.refresh()
  }
}
</script>
