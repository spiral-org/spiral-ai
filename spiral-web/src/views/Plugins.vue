<template>
  <div>
    <h1 class="page-title">Plugins</h1>

    <div class="btn-group mb-16">
      <button class="btn btn-primary" @click="showCreate = true">New Plugin</button>
      <button class="btn btn-secondary" @click="showInstall = !showInstall">Install Plugin</button>
    </div>

    <div v-if="showInstall" class="card">
      <h3 class="card-title mb-8">Install Plugin (spm install)</h3>
      <div class="form-group">
        <label class="form-label">Source</label>
        <input
          v-model="installSource"
          class="form-input"
          placeholder="user/repo or https://github.com/user/repo"
          @keydown.enter.prevent="installPlugin"
        />
      </div>
      <div class="btn-group">
        <button class="btn btn-primary" :disabled="installing" @click="installPlugin">
          {{ installing ? 'Installing...' : 'Install' }}
        </button>
        <button class="btn btn-secondary" @click="showInstall = false">Cancel</button>
      </div>
      <div v-if="installMsg" class="install-msg" :class="installOk ? 'msg-ok' : 'msg-err'">{{ installMsg }}</div>
    </div>

    <div v-if="showCreate" class="card">
      <h3 class="card-title mb-8">Create Plugin</h3>
      <div class="form-group">
        <label class="form-label">Name</label>
        <input v-model="newName" class="form-input" placeholder="my-plugin" />
      </div>
      <div class="form-group">
        <label class="form-label">Type</label>
        <select v-model="newType" class="form-input">
          <option value="js">JavaScript</option>
          <option value="spi">SpiralScript</option>
          <option value="dsl">DSL</option>
        </select>
      </div>
      <div class="btn-group">
        <button class="btn btn-primary" @click="createPlugin">Create</button>
        <button class="btn btn-secondary" @click="showCreate = false">Cancel</button>
      </div>
    </div>

    <div v-if="loading" class="text-dim">Loading...</div>

    <div v-else-if="plugins.length === 0" class="empty-state">
      <div class="empty-state-title">No plugins</div>
      <div class="text-sm text-dim">Create one to get started.</div>
    </div>

    <div v-else class="plugin-grid">
      <router-link
        v-for="p in plugins"
        :key="p.name"
        :to="`/plugins/${p.name}`"
        class="plugin-card"
      >
        <div class="plugin-card-name">{{ p.name }}</div>
        <div class="plugin-card-desc">{{ p.desc || 'No description' }}</div>
        <div class="plugin-card-meta">
          <span class="badge badge-blue">{{ p.type }}</span>
          <span class="badge" :class="p.enabled ? 'badge-green' : 'badge-red'">
            {{ p.enabled ? 'Enabled' : 'Disabled' }}
          </span>
        </div>
      </router-link>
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
      showCreate: false,
      showInstall: false,
      newName: '',
      newType: 'js',
      installSource: '',
      installing: false,
      installMsg: '',
      installOk: false
    }
  },
  methods: {
    async createPlugin() {
      if (!this.newName.trim()) return
      await api.post('/api/plugins', { name: this.newName, type: this.newType })
      this.showCreate = false
      this.newName = ''
      this.plugins = await api.get('/api/plugins')
    },
    async installPlugin() {
      if (!this.installSource.trim()) return
      this.installing = true
      this.installMsg = ''
      try {
        const res = await api.post('/api/plugins/install', { source: this.installSource.trim() })
        this.installOk = res.ok === true
        this.installMsg = res.message || (res.ok ? 'Plugin installed' : 'Failed to install plugin')
        this.installSource = ''
        this.plugins = await api.get('/api/plugins')
      } catch (e) {
        this.installOk = false
        this.installMsg = 'Error: ' + e.message
      }
      this.installing = false
    }
  },
  async mounted() {
    this.plugins = await api.get('/api/plugins')
    this.loading = false
  }
}
</script>

<style scoped>
.install-msg {
  margin-top: 12px;
  font-size: 13px;
  white-space: pre-wrap;
  font-family: 'SF Mono', 'Fira Code', 'Consolas', monospace;
}
.msg-ok { color: var(--success); }
.msg-err { color: var(--danger); }
</style>
