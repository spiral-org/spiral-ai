<template>
  <div>
    <div class="btn-group mb-16">
      <router-link to="/plugins" class="btn btn-secondary">Back to Plugins</router-link>
      <button class="btn btn-primary" @click="reload">Reload</button>
    </div>

    <div v-if="loading" class="text-dim">Loading...</div>

    <template v-else>
      <h1 class="page-title">{{ plugin.name }}</h1>
      <div class="form-group">
        <span class="badge badge-blue">{{ plugin.type }}</span>
        <span class="badge" :class="plugin.enabled ? 'badge-green' : 'badge-red'" style="margin-left: 8px;">
          {{ plugin.enabled ? 'Enabled' : 'Disabled' }}
        </span>
      </div>

      <div class="tabs">
        <div class="tab" :class="{ active: tab === 'info' }" @click="tab = 'info'">Info</div>
        <div class="tab" :class="{ active: tab === 'config' }" @click="tab = 'config'">Config</div>
        <div class="tab" :class="{ active: tab === 'files' }" @click="tab = 'files'">Files</div>
      </div>

      <div v-if="tab === 'info'">
        <div class="card">
          <div class="form-group">
            <div class="form-label">Name</div>
            <div class="text-sm">{{ plugin.name }}</div>
          </div>
          <div class="form-group">
            <div class="form-label">Description</div>
            <div class="text-sm">{{ plugin.desc || 'None' }}</div>
          </div>
          <div class="form-group">
            <div class="form-label">Type</div>
            <div class="text-sm">{{ plugin.type }}</div>
          </div>
          <div class="form-group">
            <div class="form-label">Files</div>
            <div class="text-sm">{{ plugin.files ? plugin.files.join(', ') : 'None' }}</div>
          </div>
        </div>
      </div>

      <div v-if="tab === 'config'">
        <div class="card">
          <div class="card-header">
            <h2 class="card-title">Config</h2>
            <button class="btn btn-primary" @click="saveConfig" :disabled="saving">
              {{ saving ? 'Saving...' : 'Save' }}
            </button>
          </div>
          <textarea v-model="configText" class="form-input" rows="12" spellcheck="false"></textarea>
        </div>
      </div>

      <div v-if="tab === 'files'">
        <div class="card">
          <div class="card-header">
            <h2 class="card-title">Plugin Files</h2>
          </div>
          <div class="form-group">
            <label class="form-label">Create file</label>
            <div class="btn-group">
              <input v-model="newFile" class="form-input" style="flex:1" placeholder="filename.js" />
              <button class="btn btn-primary" @click="createFile">Create</button>
            </div>
          </div>
          <ul class="file-tree" v-if="plugin.files && plugin.files.length">
            <li v-for="f in plugin.files" :key="f">
              <a class="file-link" href="#" @click.prevent="loadFile(f)">{{ f }}</a>
              <span class="badge badge-blue" style="margin-left:8px">{{ f.split('.').pop() }}</span>
            </li>
          </ul>
          <div v-else class="text-dim text-sm">No files found.</div>
        </div>

        <div v-if="editingFile" class="card">
          <div class="card-header">
            <h2 class="card-title">{{ editingFile }}</h2>
            <div class="btn-group">
              <button class="btn btn-primary" @click="saveFile">Save</button>
              <button class="btn btn-danger" @click="deleteFile">Delete</button>
            </div>
          </div>
          <textarea v-model="fileContent" class="form-input" rows="20" spellcheck="false"></textarea>
        </div>
      </div>
    </template>
  </div>
</template>

<script>
import api from '../api.js'

export default {
  data() {
    return {
      plugin: {},
      loading: true,
      tab: 'info',
      configText: '{}',
      saving: false,
      editingFile: null,
      fileContent: '',
      newFile: ''
    }
  },
  methods: {
    async reload() {
      this.loading = true
      this.plugin = await api.get(`/api/plugins/${this.$route.params.name}`)
      this.loading = false
    },
    async saveConfig() {
      this.saving = true
      await api.put(`/api/plugins/${this.$route.params.name}/config`, { text: this.configText })
      this.saving = false
    },
    async loadFile(f) {
      const data = await api.get(`/api/plugins/${this.$route.params.name}/files/${f}`)
      this.editingFile = f
      this.fileContent = data.content
    },
    async saveFile() {
      await api.put(`/api/plugins/${this.$route.params.name}/files/${this.editingFile}`, { content: this.fileContent })
    },
    async deleteFile() {
      await api.delete(`/api/plugins/${this.$route.params.name}/files/${this.editingFile}`)
      this.editingFile = null
      this.reload()
    },
    async createFile() {
      if (!this.newFile.trim()) return
      await api.put(`/api/plugins/${this.$route.params.name}/files/${this.newFile}`, { content: '' })
      this.newFile = ''
      this.reload()
    }
  },
  async mounted() {
    this.plugin = await api.get(`/api/plugins/${this.$route.params.name}`)
    try {
      const data = await api.get(`/api/plugins/${this.$route.params.name}/config`)
      this.configText = data.text
    } catch {}
    this.loading = false
  }
}
</script>
