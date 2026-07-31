<template>
  <div>
    <h1 class="page-title">Plugin Market</h1>

    <div class="form-group mb-16">
      <input
        v-model="search"
        class="form-input"
        placeholder="Search plugins..."
      />
    </div>

    <div v-if="loading" class="text-dim">Loading registry...</div>

    <div v-else-if="filtered.length === 0" class="empty-state">
      <div class="empty-state-title">No plugins found</div>
      <div class="text-sm text-dim">{{ search ? 'Try a different search.' : 'Registry is empty or unavailable.' }}</div>
    </div>

    <div v-else class="plugin-grid">
      <div v-for="p in filtered" :key="p.name" class="plugin-card">
        <div class="plugin-card-name">{{ p.name }}</div>
        <div class="plugin-card-desc">{{ p.description || extractDesc(p.url) }}</div>
        <div class="plugin-card-meta">
          <span v-if="p.installed" class="badge badge-green">Installed</span>
          <span v-else class="badge badge-blue">Available</span>
          <span v-if="p.version" class="badge">{{ p.version }}</span>
        </div>
        <div class="plugin-card-actions mt-8">
          <button
            v-if="!p.installed"
            class="btn btn-primary btn-sm"
            :disabled="busy === p.name"
            @click="install(p.name)"
          >
            {{ busy === p.name ? 'Installing...' : 'Install' }}
          </button>
          <button
            v-else
            class="btn btn-danger btn-sm"
            :disabled="busy === p.name"
            @click="remove(p.name)"
          >
            {{ busy === p.name ? 'Removing...' : 'Remove' }}
          </button>
        </div>
        <div v-if="msgName === p.name" class="install-msg" :class="msgOk ? 'msg-ok' : 'msg-err'">{{ msgText }}</div>
      </div>
    </div>
  </div>
</template>

<script>
import api from '../api.js'

export default {
  data() {
    return {
      plugins: [],
      loading: true,
      search: '',
      busy: null,
      msgName: '',
      msgText: '',
      msgOk: false
    }
  },
  computed: {
    filtered() {
      if (!this.search) return this.plugins
      const q = this.search.toLowerCase()
      return this.plugins.filter(p => p.name.toLowerCase().includes(q) || (p.description || '').toLowerCase().includes(q))
    }
  },
  methods: {
    extractDesc(url) {
      try {
        const parts = new URL(url).pathname.split('/').filter(Boolean)
        return parts.slice(0, 2).join(' / ')
      } catch { return '' }
    },
    async install(name) {
      this.busy = name
      this.msgName = ''
      try {
        const res = await api.post('/api/market/install', { slug: name })
        this.msgName = name
        this.msgOk = res.ok
        this.msgText = res.message || (res.ok ? 'Installed' : 'Failed')
        if (res.ok) this.plugins = (await api.get('/api/market')).plugins
      } catch (e) {
        this.msgName = name
        this.msgOk = false
        this.msgText = 'Error: ' + e.message
      }
      this.busy = null
    },
    async remove(name) {
      this.busy = name
      this.msgName = ''
      try {
        const res = await api.post('/api/market/remove', { slug: name })
        this.msgName = name
        this.msgOk = res.ok
        this.msgText = res.message || (res.ok ? 'Removed' : 'Failed')
        if (res.ok) this.plugins = (await api.get('/api/market')).plugins
      } catch (e) {
        this.msgName = name
        this.msgOk = false
        this.msgText = 'Error: ' + e.message
      }
      this.busy = null
    }
  },
  async mounted() {
    try {
      const data = await api.get('/api/market')
      this.plugins = data.plugins || []
    } catch {}
    this.loading = false
  }
}
</script>

<style scoped>
.install-msg {
  margin-top: 8px;
  font-size: 12px;
  white-space: pre-wrap;
  font-family: 'SF Mono', 'Fira Code', 'Consolas', monospace;
}
.msg-ok { color: var(--success); }
.msg-err { color: var(--danger); }
.btn-sm { padding: 4px 10px; font-size: 12px; }
.mt-8 { margin-top: 8px; }
</style>
