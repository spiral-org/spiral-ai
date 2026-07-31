<template>
  <div v-if="$route.name === 'login'" class="login-layout">
    <router-view />
  </div>
  <div v-else class="app-layout">
    <nav class="sidebar">
      <div class="sidebar-brand">
        <PhSpinner class="brand-icon" :size="20" />
        <span class="brand-text">Spiral</span>
      </div>
      <div class="nav-links">
        <router-link to="/" class="nav-item" exact-active-class="active">
          <PhHouse :size="18" /> Dashboard
        </router-link>
        <router-link to="/config" class="nav-item" active-class="active">
          <PhGearSix :size="18" /> Bot Config
        </router-link>
        <router-link to="/plugins" class="nav-item" active-class="active">
          <PhPuzzlePiece :size="18" /> Plugins
        </router-link>
        <router-link to="/plugins/market" class="nav-item" active-class="active">
          <PhStorefront :size="18" /> Market
        </router-link>
        <router-link to="/servers" class="nav-item" active-class="active">
          <PhHouseLine :size="18" /> Servers
        </router-link>
        <router-link to="/logs" class="nav-item" active-class="active">
          <PhList :size="18" /> Logs
        </router-link>
        <router-link to="/console" class="nav-item" active-class="active">
          <PhTerminal :size="18" /> Console
        </router-link>
      </div>
      <div class="sidebar-footer">
        <div class="user-info" v-if="user">
          <img v-if="user.avatar" :src="avatarUrl" class="user-avatar" />
          <span class="user-name">{{ user.username }}</span>
        </div>
        <a v-if="user" href="/auth/logout" class="nav-item logout-link">
          <PhSignOut :size="18" /> Logout
        </a>
      </div>
    </nav>
    <main class="main-content">
      <router-view />
    </main>
  </div>
</template>

<script>
import api from './api.js'
import { PhSpinner, PhHouse, PhGearSix, PhPuzzlePiece, PhStorefront, PhHouseLine, PhList, PhTerminal, PhSignOut } from '@phosphor-icons/vue'

export default {
  components: { PhSpinner, PhHouse, PhGearSix, PhPuzzlePiece, PhStorefront, PhHouseLine, PhList, PhTerminal, PhSignOut },
  data() {
    return { user: null }
  },
  computed: {
    avatarUrl() {
      if (!this.user?.avatar) return ''
      return `https://cdn.discordapp.com/avatars/${this.user.id}/${this.user.avatar}.png`
    }
  },
  async mounted() {
    if (this.$route.name === 'login') return
    try {
      const data = await api.get('/api/me')
      this.user = data.user
    } catch {}
  }
}
</script>
