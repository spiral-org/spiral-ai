<template>
  <div>
    <h1 class="page-title">Dashboard</h1>

    <div v-if="loading" class="empty-state">
      <div class="text-dim">Loading...</div>
    </div>

    <template v-else>
      <div class="stats-grid">
        <div class="stat-card">
          <div class="stat-label">Status</div>
          <div class="stat-value small">
            <span class="badge" :class="stats.running ? 'badge-green' : 'badge-red'">
              {{ stats.running ? 'Online' : 'Offline' }}
            </span>
          </div>
        </div>
        <div class="stat-card">
          <div class="stat-label">Uptime</div>
          <div class="stat-value small">{{ stats.uptime || '--' }}</div>
        </div>
        <div class="stat-card">
          <div class="stat-label">Servers</div>
          <div class="stat-value small">{{ stats.guildCount || 0 }}</div>
        </div>
        <div class="stat-card">
          <div class="stat-label">Plugins</div>
          <div class="stat-value small">{{ stats.pluginCount || 0 }}</div>
        </div>
      </div>

      <div class="card">
        <div class="card-header">
          <h2 class="card-title">Bot Info</h2>
        </div>
        <div class="form-group">
          <div class="form-label">Bot Name</div>
          <div class="text-sm">{{ stats.botName || '--' }}</div>
        </div>
        <div class="form-group">
          <div class="form-label">Bot ID</div>
          <div class="text-sm" style="font-family: monospace;">{{ stats.botId || '--' }}</div>
        </div>
      </div>

      <div class="card">
        <div class="card-header">
          <h2 class="card-title">Quick Actions</h2>
        </div>
        <div class="btn-group">
          <button class="btn btn-primary" @click="restartBot">Restart Bot</button>
          <router-link to="/plugins" class="btn btn-secondary">Manage Plugins</router-link>
          <router-link to="/logs" class="btn btn-secondary">View Logs</router-link>
        </div>
      </div>
    </template>
  </div>
</template>

<script>
import api from '../api.js'

export default {
  data() {
    return { stats: {}, loading: true }
  },
  methods: {
    async restartBot() {
      await api.post('/api/restart')
      alert('Restarting...')
    }
  },
  async mounted() {
    try {
      this.stats = await api.get('/api/stats')
    } catch (e) {
      this.stats = { running: false }
    }
    this.loading = false
  }
}
</script>
