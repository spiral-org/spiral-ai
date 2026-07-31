<template>
  <div>
    <h1 class="page-title">Servers</h1>

    <div v-if="loading" class="text-dim">Loading...</div>

    <template v-else>
      <div class="section-title">Connected</div>
      <div v-if="connected.length === 0" class="empty-state">
        <div class="empty-state-title">No servers connected</div>
        <div class="text-sm text-dim">Add the bot to a server to get started.</div>
      </div>
      <div v-for="g in connected" :key="g.id" class="server-item">
        <div class="server-icon">{{ g.nameInitial }}</div>
        <div class="server-info">
          <div class="server-name">{{ g.name }}</div>
          <div class="server-meta">{{ g.memberCount }} members</div>
        </div>
        <span class="badge badge-green">Connected</span>
      </div>

      <div v-if="notConnected.length > 0" class="divider"></div>

      <template v-if="notConnected.length > 0">
        <div class="section-title">Not Connected</div>
        <div v-for="g in notConnected" :key="g.id" class="server-item">
          <div class="server-icon">{{ g.nameInitial }}</div>
          <div class="server-info">
            <div class="server-name">{{ g.name }}</div>
            <div class="server-meta">{{ g.memberCount }} members</div>
          </div>
          <span class="badge badge-yellow">No bot</span>
          <button v-if="inviteUrl" class="btn btn-primary" @click="invite(g)">Add Bot</button>
        </div>
      </template>

      <div v-if="!inviteUrl" class="text-sm text-dim mt-16">
        Set <code>clientId</code> in spiral.json to generate bot invite links.
      </div>
    </template>
  </div>
</template>

<script>
import api from '../api.js'

export default {
  data() {
    return { guilds: [], inviteUrl: '', loading: true }
  },
  computed: {
    connected() {
      return this.guilds.filter(g => g.botPresent)
    },
    notConnected() {
      return this.guilds.filter(g => !g.botPresent)
    }
  },
  methods: {
    invite(g) {
      const url = new URL(this.inviteUrl)
      url.searchParams.set('guild_id', g.id)
      window.open(url.toString(), '_blank')
    }
  },
  async mounted() {
    const data = await api.get('/api/guilds')
    this.inviteUrl = data.inviteUrl || ''
    this.guilds = (data.guilds || []).map(g => ({
      ...g,
      nameInitial: g.name?.charAt(0)?.toUpperCase() || '?'
    }))
    this.loading = false
  }
}
</script>
