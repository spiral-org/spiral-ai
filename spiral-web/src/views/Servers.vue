<template>
  <div>
    <h1 class="page-title">Servers</h1>

    <div v-if="loading" class="text-dim">Loading...</div>

    <div v-else-if="guilds.length === 0" class="empty-state">
      <div class="empty-state-title">No servers found</div>
      <div class="text-sm text-dim">Add the bot to a server to see it here.</div>
    </div>

    <div v-else>
      <div v-for="g in guilds" :key="g.id" class="server-item">
        <div class="server-icon">{{ g.nameInitial }}</div>
        <div class="server-info">
          <div class="server-name">{{ g.name }}</div>
          <div class="server-meta">{{ g.memberCount }} members</div>
        </div>
        <span class="badge badge-green">{{ g.owner ? 'Owner' : 'Member' }}</span>
      </div>
    </div>
  </div>
</template>

<script>
import api from '../api.js'

export default {
  data() {
    return { guilds: [], loading: true }
  },
  async mounted() {
    const data = await api.get('/api/guilds')
    this.guilds = (data.guilds || []).map(g => ({
      ...g,
      nameInitial: g.name?.charAt(0)?.toUpperCase() || '?'
    }))
    this.loading = false
  }
}
</script>
