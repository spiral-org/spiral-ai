<template>
  <div>
    <h1 class="page-title">Bot Configuration</h1>

    <div class="card">
      <div class="card-header">
        <h2 class="card-title">spiral.json</h2>
        <button class="btn btn-primary" @click="saveConfig" :disabled="saving">
          {{ saving ? 'Saving...' : 'Save' }}
        </button>
      </div>
      <div v-if="error" class="badge badge-red mb-16">{{ error }}</div>
      <div v-if="saved" class="badge badge-green mb-16">Saved</div>
      <textarea
        v-model="configText"
        class="form-input"
        rows="20"
        spellcheck="false"
      ></textarea>
    </div>
  </div>
</template>

<script>
import api from '../api.js'

export default {
  data() {
    return { configText: '{}', saving: false, error: '', saved: false }
  },
  methods: {
    async saveConfig() {
      this.saving = true
      this.error = ''
      this.saved = false
      try {
        await api.put('/api/config', { text: this.configText })
        this.saved = true
        setTimeout(() => this.saved = false, 2000)
      } catch (e) {
        this.error = e.message || 'Failed to save'
      }
      this.saving = false
    }
  },
  async mounted() {
    try {
      const data = await api.get('/api/config')
      this.configText = data.text
    } catch (e) {
      this.configText = JSON.stringify({
        token: "",
        prefix: "!",
        clientId: "",
        plugins: [],
        web: { port: 3000 }
      }, null, 2)
    }
  }
}
</script>
