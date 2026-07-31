import express from 'express'
import { createOpencode } from '@opencode-ai/sdk'
import fs from 'fs'
import path from 'path'

const app = express()
const PORT = process.env.PORT || 3002
const PLUGINS_DIR = path.resolve(process.cwd(), '..', 'spiralbot', 'plugins')

app.use(express.json({ limit: '2mb' }))

// Serve built frontend
app.use(express.static(path.resolve(process.cwd(), 'public')))

// CORS for dev
app.use((req, res, next) => {
  res.setHeader('Access-Control-Allow-Origin', '*')
  res.setHeader('Access-Control-Allow-Methods', 'GET, POST, PUT, DELETE, OPTIONS')
  res.setHeader('Access-Control-Allow-Headers', 'Content-Type')
  if (req.method === 'OPTIONS') return res.sendStatus(204)
  next()
})

// ─── Plugin API Routes ───

app.get('/api/plugins', (req, res) => {
  try {
    if (!fs.existsSync(PLUGINS_DIR)) return res.json([])
    const entries = fs.readdirSync(PLUGINS_DIR, { withFileTypes: true })
    const plugins = entries
      .filter(e => e.isDirectory())
      .map(e => {
        const pluginPath = path.join(PLUGINS_DIR, e.name)
        const manifestPath = path.join(pluginPath, 'plugin.json')
        let manifest = {}
        try { manifest = JSON.parse(fs.readFileSync(manifestPath, 'utf-8')) } catch {}
        return {
          name: manifest.name || e.name,
          desc: manifest.description || '',
          enabled: manifest.enabled !== false,
          version: manifest.version || '1.0.0',
          author: manifest.author || ''
        }
      })
    res.json(plugins)
  } catch (err) {
    res.status(500).json({ error: err.message })
  }
})

app.post('/api/plugins', (req, res) => {
  try {
    const { name, description, author, version, code, config } = req.body
    if (!name || !/^[a-zA-Z0-9_-]+$/.test(name)) {
      return res.status(400).json({ error: 'Invalid plugin name' })
    }
    const pluginPath = path.join(PLUGINS_DIR, name)
    if (fs.existsSync(pluginPath)) {
      return res.status(409).json({ error: 'Plugin already exists' })
    }
    fs.mkdirSync(pluginPath, { recursive: true })

    const manifest = {
      name,
      version: version || '1.0.0',
      description: description || '',
      author: author || '',
      enabled: true,
      dependencies: {},
      collision_policy: 'last-wins',
      hooks: [],
      commands: {}
    }
    fs.writeFileSync(path.join(pluginPath, 'plugin.json'), JSON.stringify(manifest, null, 2))

    if (code) {
      fs.writeFileSync(path.join(pluginPath, 'index.js'), code)
    }
    if (config) {
      fs.writeFileSync(path.join(pluginPath, 'config.json'), JSON.stringify(config, null, 2))
    }

    res.json({ ok: true, name })
  } catch (err) {
    res.status(500).json({ error: err.message })
  }
})

app.put('/api/plugins/:name/files/:file', (req, res) => {
  try {
    const name = req.params.name.replace(/[^a-zA-Z0-9_-]/g, '')
    const file = req.params.file.replace(/[^a-zA-Z0-9_.-]/g, '')
    if (!name || !file) return res.status(400).json({ error: 'Invalid name' })

    const pluginPath = path.join(PLUGINS_DIR, name)
    if (!fs.existsSync(pluginPath)) {
      return res.status(404).json({ error: 'Plugin not found' })
    }

    const { content } = req.body
    if (typeof content !== 'string') {
      return res.status(400).json({ error: 'content must be a string' })
    }

    fs.writeFileSync(path.join(pluginPath, file), content)
    res.json({ ok: true })
  } catch (err) {
    res.status(500).json({ error: err.message })
  }
})

app.get('/api/plugins/:name', (req, res) => {
  try {
    const name = req.params.name.replace(/[^a-zA-Z0-9_-]/g, '')
    const pluginPath = path.join(PLUGINS_DIR, name)
    if (!fs.existsSync(pluginPath)) {
      return res.status(404).json({ error: 'Plugin not found' })
    }

    let manifest = {}
    try { manifest = JSON.parse(fs.readFileSync(path.join(pluginPath, 'plugin.json'), 'utf-8')) } catch {}

    let code = ''
    try { code = fs.readFileSync(path.join(pluginPath, 'index.js'), 'utf-8') } catch {}

    let config = {}
    try { config = JSON.parse(fs.readFileSync(path.join(pluginPath, 'config.json'), 'utf-8')) } catch {}

    res.json({ manifest, code, config })
  } catch (err) {
    res.status(500).json({ error: err.message })
  }
})

app.delete('/api/plugins/:name', (req, res) => {
  try {
    const name = req.params.name.replace(/[^a-zA-Z0-9_-]/g, '')
    const pluginPath = path.join(PLUGINS_DIR, name)
    if (!fs.existsSync(pluginPath)) {
      return res.status(404).json({ error: 'Plugin not found' })
    }
    fs.rmSync(pluginPath, { recursive: true, force: true })
    res.json({ ok: true })
  } catch (err) {
    res.status(500).json({ error: err.message })
  }
})

// ─── AI Generation Routes (OpenCode SDK) ───

let opencodeClient = null
let opencodeServer = null

async function initOpenCode(apiKey, model) {
  if (opencodeServer) {
    opencodeServer.close()
    opencodeClient = null
    opencodeServer = null
  }

  const modelParts = model ? model.split('/') : ['opencode', 'mimo-v2.5-free']
  const providerID = modelParts[0] || 'opencode'
  const modelID = modelParts[1] || modelParts[0]

  const config = {
    model: model || 'opencode/mimo-v2.5-free'
  }

  if (apiKey) {
    config.provider = {
      [providerID]: {
        options: { apiKey }
      }
    }
  }

  const { client, server } = await createOpencode({
    hostname: '127.0.0.1',
    port: 4096,
    timeout: 15000,
    config
  })

  opencodeClient = client
  opencodeServer = server
  return { client, server }
}

const PLUGIN_GENERATION_SYSTEM = `You are a SpiralCord Discord bot plugin generator. Given a text description, generate a complete, functional Discord bot plugin as a JSON array of visual programming blocks.

Each block has: { "type": string, "fields": object, "children"?: block[] }

Available block types and their fields:

COMMANDS:
- spiral_slash_command: { "name": "string", "description": "string" } — slash command, contains child response blocks
- spiral_command: { "name": "string", "description": "string", "aliases": "comma,separated" } — prefix command

RESPONSES:
- spiral_reply: { "text": "string" } — reply to the user (supports {variables})
- spiral_embed: { "color": "#hex", "title": "string", "description": "string" } — rich embed
- spiral_field: { "name": "string", "value": "string", "inline": boolean } — field inside embed
- spiral_button: { "label": "string", "style": "primary|secondary|danger|success", "actionId": "string" }
- spiral_select: { "placeholder": "string" } — select menu, contains spiral_option children
- spiral_option: { "label": "string", "value": "string" }
- spiral_response_pool: { "responses": ["option1", "option2", ...] } — random response picker

LOGIC:
- spiral_if: { "condition": "string" } — if statement, contains child blocks
- spiral_if_else: { "condition": "string" } — if/else, has two child arrays: "then" and "else"
- spiral_for_range: { "variable": "string", "from": "number|string", "to": "number|string" }
- spiral_for_list: { "variable": "string", "list": "string" }
- spiral_while: { "condition": "string" }

DATABASE:
- spiral_db_get: { "scope": "user|guild|global", "key": "string" }
- spiral_db_set: { "scope": "user|guild|global", "key": "string", "value": "string" }
- spiral_db_add: { "scope": "user|guild|global", "key": "string", "amount": "number" }
- spiral_db_sub: { "scope": "user|guild|global", "key": "string", "amount": "number" }

EVENTS:
- spiral_on_hook: { "hook": "guild_member_add|guild_member_remove|bot_ready|message_received|reaction_add|reaction_remove" }

SETTINGS:
- spiral_cooldown: { "seconds": "number", "message": "string (optional)" }
- spiral_requires_permission: { "permission": "string" }
- spiral_hidden: {} — hide command from help

VARIABLES (use in text fields):
- {user.name} — username
- {user.id} — user ID
- {guild.name} — server name
- {guild.id} — server ID
- {db_value} — result of last DB_GET
- {config_value} — result of GET_CONFIG
- $variableName — reference a variable set by SET blocks

Rules:
1. Generate COMPLETE, FUNCTIONAL plugins that work out of the box
2. Include ALL necessary blocks for the requested features
3. Use spiral_reply for text responses, spiral_embed for rich messages
4. Commands should have descriptions
5. Use spiral_db_get/set for any persistent data
6. Return ONLY a valid JSON array, no explanation text, no markdown code fences`

app.post('/api/ai/generate', async (req, res) => {
  try {
    const { prompt, model, apiKey } = req.body
    if (!prompt) return res.status(400).json({ error: 'prompt is required' })

    const { client } = await initOpenCode(apiKey, model)

    const session = await client.session.create({
      body: { title: 'Plugin Generation' }
    })

    const sessionId = session.data.id

    const result = await client.session.prompt({
      path: { id: sessionId },
      body: {
        parts: [{
          type: 'text',
          text: PLUGIN_GENERATION_SYSTEM + '\n\nUser request: ' + prompt
        }],
        format: {
          type: 'json_schema',
          schema: {
            type: 'array',
            items: {
              type: 'object',
              properties: {
                type: { type: 'string' },
                fields: { type: 'object' },
                children: { type: 'array' }
              },
              required: ['type', 'fields']
            }
          }
        }
      }
    })

    const text = result.data?.parts?.map(p => p.type === 'text' ? p.text : '').join('') || ''
    let blocks = []
    try {
      const parsed = JSON.parse(text)
      blocks = Array.isArray(parsed) ? parsed : [parsed]
    } catch {
      const match = text.match(/\[[\s\S]*\]/)
      if (match) blocks = JSON.parse(match[0])
    }

    res.json({ ok: true, blocks, sessionId })
  } catch (err) {
    console.error('AI generation error:', err)
    res.status(500).json({ error: err.message })
  }
})

app.post('/api/ai/stream', async (req, res) => {
  try {
    const { prompt, model, apiKey } = req.body
    if (!prompt) return res.status(400).json({ error: 'prompt is required' })

    const { client } = await initOpenCode(apiKey, model)

    const session = await client.session.create({
      body: { title: 'Plugin Generation' }
    })

    const sessionId = session.data.id

    res.setHeader('Content-Type', 'text/event-stream')
    res.setHeader('Cache-Control', 'no-cache')
    res.setHeader('Connection', 'keep-alive')

    const events = await client.event.subscribe()

    const promptPromise = client.session.prompt({
      path: { id: sessionId },
      body: {
        parts: [{
          type: 'text',
          text: PLUGIN_GENERATION_SYSTEM + '\n\nUser request: ' + prompt
        }]
      }
    })

    for await (const event of events.stream) {
      if (!('sessionID' in event.properties) || event.properties.sessionID !== sessionId) continue

      switch (event.type) {
        case 'message.part.updated': {
          const { part, delta } = event.properties
          if (part.type === 'text' && delta) {
            res.write(`data: ${JSON.stringify({ type: 'delta', content: delta })}\n\n`)
          }
          break
        }
        case 'session.error': {
          res.write(`data: ${JSON.stringify({ type: 'error', error: String(event.properties.error) })}\n\n`)
          break
        }
        case 'session.idle': {
          res.write(`data: ${JSON.stringify({ type: 'done' })}\n\n`)
          res.end()
          return
        }
      }
    }

    res.write(`data: ${JSON.stringify({ type: 'done' })}\n\n`)
    res.end()
  } catch (err) {
    console.error('AI stream error:', err)
    res.write(`data: ${JSON.stringify({ type: 'error', error: err.message })}\n\n`)
    res.end()
  }
})

app.get('/api/ai/models', async (req, res) => {
  try {
    const models = [
      { id: 'opencode/mimo-v2.5-free', name: 'MiMo V2.5 Free', provider: 'opencode', free: true },
      { id: 'opencode/deepseek-v4-flash-free', name: 'DeepSeek V4 Flash Free', provider: 'opencode', free: true },
      { id: 'opencode/big-pickle', name: 'Big Pickle', provider: 'opencode', free: true },
      { id: 'opencode/gpt-5.5', name: 'GPT 5.5', provider: 'opencode', free: false },
      { id: 'opencode/claude-sonnet-4-5', name: 'Claude Sonnet 4.5', provider: 'opencode', free: false }
    ]
    res.json({ models })
  } catch (err) {
    res.status(500).json({ error: err.message })
  }
})

app.listen(PORT, () => {
  console.log(`[spiral-builder] Backend running on http://localhost:${PORT}`)
})
