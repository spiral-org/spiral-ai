import { createRouter, createWebHistory } from 'vue-router'
import Login from './views/Login.vue'
import Dashboard from './views/Dashboard.vue'
import BotConfig from './views/BotConfig.vue'
import Plugins from './views/Plugins.vue'
import PluginMarket from './views/PluginMarket.vue'
import PluginDetail from './views/PluginDetail.vue'
import Servers from './views/Servers.vue'
import Logs from './views/Logs.vue'
import Console from './views/Console.vue'

const routes = [
  { path: '/login', name: 'login', component: Login, meta: { guest: true } },
  { path: '/', name: 'dashboard', component: Dashboard },
  { path: '/config', name: 'config', component: BotConfig },
  { path: '/plugins', name: 'plugins', component: Plugins },
  { path: '/plugins/market', name: 'plugin-market', component: PluginMarket },
  { path: '/plugins/:name', name: 'plugin-detail', component: PluginDetail },
  { path: '/servers', name: 'servers', component: Servers },
  { path: '/logs', name: 'logs', component: Logs },
  { path: '/console', name: 'console', component: Console }
]

const router = createRouter({ history: createWebHistory(), routes })

router.beforeEach(async (to) => {
  if (to.meta.guest) return true
  try {
    const res = await fetch('/api/me', { credentials: 'same-origin' })
    if (!res.ok) return { name: 'login' }
  } catch {
    return { name: 'login' }
  }
})

export default router
