const express = require("express");
const cors = require("cors");
const fs = require("fs");
const path = require("path");
const { v4: uuid } = require("uuid");

const ROOT = path.resolve(__dirname, "..");
const OUT_DIR = path.join(ROOT, "out");

const app = express();
const PORT = process.env.PORT || 3001;

const DATA_DIR = path.join(process.cwd(), ".spiral-builder", "data");
const PLUGINS_DIR = process.env.PLUGINS_DIR || path.join(process.cwd(), "plugins");

app.use(cors({ origin: true, credentials: true }));
app.use(express.json({ limit: "10mb" }));

// ── Data helpers ──────────────────────────────────────────
function ensureDir(dir) { fs.mkdirSync(dir, { recursive: true }); }
function readJSON(file, fallback) {
  try { return JSON.parse(fs.readFileSync(file, "utf-8")); }
  catch { return fallback; }
}
function writeJSON(file, data) {
  ensureDir(path.dirname(file));
  fs.writeFileSync(file, JSON.stringify(data, null, 2));
}

// Ensure data dir
ensureDir(DATA_DIR);
ensureDir(path.join(DATA_DIR, "apps"));
ensureDir(path.join(DATA_DIR, "users"));

// Auto-create default user
const defaultUser = {
  id: "user-1",
  display_name: "Builder",
  discord_id: "0",
  discord_username: "builder",
  discord_avatar: null,
  email: null,
  created_at: new Date().toISOString(),
  updated_at: new Date().toISOString(),
};
writeJSON(path.join(DATA_DIR, "users", "user-1.json"), defaultUser);

// Ensure plugins dir exists
ensureDir(PLUGINS_DIR);
const botDirExists = fs.existsSync(PLUGINS_DIR);

// ── Wire response helper ─────────────────────────────────
function ok(data) { return { success: true, data }; }
function err(code, message, data = {}) { return { success: false, error: { code, message, data } }; }

// ── Users ────────────────────────────────────────────────
app.get("/v1/users/:userId", (req, res) => {
  const user = readJSON(path.join(DATA_DIR, "users", "user-1.json"), defaultUser);
  res.json(ok(user));
});

app.post("/v1/auth/logout", (_req, res) => res.json(ok({})));

// ── Apps (now Plugins) ──────────────────────────────────
function listApps() {
  const dir = path.join(DATA_DIR, "apps");
  ensureDir(dir);
  return fs.readdirSync(dir)
    .filter(f => f.endsWith(".json"))
    .map(f => readJSON(path.join(dir, f), null))
    .filter(Boolean);
}

app.get("/v1/apps", (_req, res) => {
  res.json(ok(listApps()));
});

app.get("/v1/apps/:appId", (req, res) => {
  const appData = readJSON(path.join(DATA_DIR, "apps", `${req.params.appId}.json`));
  if (!appData) return res.json(err("unknown_app", "App not found"));
  res.json(ok(appData));
});

app.post("/v1/apps", (req, res) => {
  const id = uuid();
  const now = new Date().toISOString();
  const appData = {
    id,
    name: req.body.name || "New Plugin",
    description: req.body.description || null,
    enabled: true,
    disabled_reason: null,
    discord_id: id,
    owner_user_id: "user-1",
    creator_user_id: "user-1",
    created_at: now,
    updated_at: now,
  };
  writeJSON(path.join(DATA_DIR, "apps", `${id}.json`), appData);
  // Create empty plugin dir in spiralbot
  if (botDirExists) {
    ensureDir(path.join(PLUGINS_DIR, appData.name));
  }
  res.json(ok(appData));
});

app.put("/v1/apps/:appId", (req, res) => {
  const file = path.join(DATA_DIR, "apps", `${req.params.appId}.json`);
  const appData = readJSON(file);
  if (!appData) return res.json(err("unknown_app", "App not found"));
  Object.assign(appData, req.body, { updated_at: new Date().toISOString() });
  writeJSON(file, appData);
  res.json(ok(appData));
});

app.delete("/v1/apps/:appId", (req, res) => {
  const file = path.join(DATA_DIR, "apps", `${req.params.appId}.json`);
  if (fs.existsSync(file)) fs.unlinkSync(file);
  res.json(ok({}));
});

app.put("/v1/apps/:appId/status", (req, res) => {
  const file = path.join(DATA_DIR, "apps", `${req.params.appId}.json`);
  const appData = readJSON(file);
  if (!appData) return res.json(err("unknown_app", "App not found"));
  appData.discord_status = req.body.discord_status;
  appData.updated_at = new Date().toISOString();
  writeJSON(file, appData);
  res.json(ok(appData));
});

app.put("/v1/apps/:appId/token", (req, res) => {
  const file = path.join(DATA_DIR, "apps", `${req.params.appId}.json`);
  const appData = readJSON(file);
  if (!appData) return res.json(err("unknown_app", "App not found"));
  appData.updated_at = new Date().toISOString();
  writeJSON(file, appData);
  res.json(ok(appData));
});

// ── Entities ─────────────────────────────────────────────
app.get("/v1/apps/:appId/entities", (req, res) => {
  const appId = req.params.appId;
  const entities = [];
  const cmds = readJSON(path.join(DATA_DIR, "apps", appId, "commands.json"), []);
  cmds.forEach(c => entities.push({ id: c.id, type: "command", name: c.name }));
  const evts = readJSON(path.join(DATA_DIR, "apps", appId, "event-listeners.json"), []);
  evts.forEach(e => entities.push({ id: e.id, type: "event_listener", name: e.name || e.source }));
  const msgs = readJSON(path.join(DATA_DIR, "apps", appId, "messages.json"), []);
  msgs.forEach(m => entities.push({ id: m.id, type: "message", name: m.name }));
  res.json(ok(entities));
});

// ── Commands ─────────────────────────────────────────────
app.get("/v1/apps/:appId/commands", (req, res) => {
  const cmds = readJSON(path.join(DATA_DIR, "apps", req.params.appId, "commands.json"), []);
  res.json(ok(cmds));
});

app.get("/v1/apps/:appId/commands/:cmdId", (req, res) => {
  const cmds = readJSON(path.join(DATA_DIR, "apps", req.params.appId, "commands.json"), []);
  const cmd = cmds.find(c => c.id === req.params.cmdId);
  if (!cmd) return res.json(err("unknown_command", "Command not found"));
  res.json(ok(cmd));
});

app.post("/v1/apps/:appId/commands", (req, res) => {
  const cmdsFile = path.join(DATA_DIR, "apps", req.params.appId, "commands.json");
  const cmds = readJSON(cmdsFile, []);
  const id = uuid();
  const now = new Date().toISOString();
  const cmd = {
    id,
    name: `command-${cmds.length + 1}`,
    description: "New command",
    enabled: true,
    app_id: req.params.appId,
    module_id: null,
    creator_user_id: "user-1",
    flow_source: req.body.flow_source || { nodes: [], edges: [] },
    created_at: now,
    updated_at: now,
    last_deployed_at: null,
  };
  cmds.push(cmd);
  writeJSON(cmdsFile, cmds);
  autoSave(req.params.appId);
  res.json(ok(cmd));
});

app.patch("/v1/apps/:appId/commands/:cmdId", (req, res) => {
  const cmdsFile = path.join(DATA_DIR, "apps", req.params.appId, "commands.json");
  const cmds = readJSON(cmdsFile, []);
  const idx = cmds.findIndex(c => c.id === req.params.cmdId);
  if (idx === -1) return res.json(err("unknown_command", "Command not found"));
  Object.assign(cmds[idx], req.body, { updated_at: new Date().toISOString() });
  writeJSON(cmdsFile, cmds);
  autoSave(req.params.appId);
  res.json(ok(cmds[idx]));
});

app.put("/v1/apps/:appId/commands/:cmdId/enabled", (req, res) => {
  const cmdsFile = path.join(DATA_DIR, "apps", req.params.appId, "commands.json");
  const cmds = readJSON(cmdsFile, []);
  const idx = cmds.findIndex(c => c.id === req.params.cmdId);
  if (idx === -1) return res.json(err("unknown_command", "Command not found"));
  cmds[idx].enabled = req.body.enabled;
  cmds[idx].updated_at = new Date().toISOString();
  writeJSON(cmdsFile, cmds);
  autoSave(req.params.appId);
  res.json(ok(cmds[idx]));
});

app.delete("/v1/apps/:appId/commands/:cmdId", (req, res) => {
  const cmdsFile = path.join(DATA_DIR, "apps", req.params.appId, "commands.json");
  let cmds = readJSON(cmdsFile, []);
  cmds = cmds.filter(c => c.id !== req.params.cmdId);
  writeJSON(cmdsFile, cmds);
  autoSave(req.params.appId);
  res.json(ok({}));
});

app.post("/v1/apps/:appId/commands/import", (req, res) => {
  const cmdsFile = path.join(DATA_DIR, "apps", req.params.appId, "commands.json");
  const cmds = readJSON(cmdsFile, []);
  const imported = (req.body.commands || []).map(c => ({
    id: uuid(),
    name: c.name || `imported-${cmds.length + 1}`,
    description: c.description || "",
    enabled: c.enabled !== false,
    app_id: req.params.appId,
    module_id: null,
    creator_user_id: "user-1",
    flow_source: c.flow_source || { nodes: [], edges: [] },
    created_at: new Date().toISOString(),
    updated_at: new Date().toISOString(),
    last_deployed_at: null,
  }));
  cmds.push(...imported);
  writeJSON(cmdsFile, cmds);
  autoSave(req.params.appId);
  res.json(ok(imported));
});

app.post("/v1/apps/:appId/commands/deploy", (req, res) => {
  autoSave(req.params.appId);
  res.json(ok({ deployed: true }));
});

// ── Event Listeners ──────────────────────────────────────
app.get("/v1/apps/:appId/event-listeners", (req, res) => {
  const evts = readJSON(path.join(DATA_DIR, "apps", req.params.appId, "event-listeners.json"), []);
  res.json(ok(evts));
});

app.get("/v1/apps/:appId/event-listeners/:eventId", (req, res) => {
  const evts = readJSON(path.join(DATA_DIR, "apps", req.params.appId, "event-listeners.json"), []);
  const evt = evts.find(e => e.id === req.params.eventId);
  if (!evt) return res.json(err("unknown_event_listener", "Event listener not found"));
  res.json(ok(evt));
});

app.post("/v1/apps/:appId/event-listeners", (req, res) => {
  const evtsFile = path.join(DATA_DIR, "apps", req.params.appId, "event-listeners.json");
  const evts = readJSON(evtsFile, []);
  const id = uuid();
  const now = new Date().toISOString();
  const evt = {
    id,
    source: req.body.source || "discord",
    type: req.body.type || "message_create",
    description: "New event listener",
    enabled: true,
    app_id: req.params.appId,
    module_id: null,
    creator_user_id: "user-1",
    flow_source: req.body.flow_source || { nodes: [], edges: [] },
    created_at: now,
    updated_at: now,
  };
  evts.push(evt);
  writeJSON(evtsFile, evts);
  autoSave(req.params.appId);
  res.json(ok(evt));
});

app.patch("/v1/apps/:appId/event-listeners/:eventId", (req, res) => {
  const evtsFile = path.join(DATA_DIR, "apps", req.params.appId, "event-listeners.json");
  const evts = readJSON(evtsFile, []);
  const idx = evts.findIndex(e => e.id === req.params.eventId);
  if (idx === -1) return res.json(err("unknown_event_listener", "Event listener not found"));
  Object.assign(evts[idx], req.body, { updated_at: new Date().toISOString() });
  writeJSON(evtsFile, evts);
  autoSave(req.params.appId);
  res.json(ok(evts[idx]));
});

app.put("/v1/apps/:appId/event-listeners/:eventId/enabled", (req, res) => {
  const evtsFile = path.join(DATA_DIR, "apps", req.params.appId, "event-listeners.json");
  const evts = readJSON(evtsFile, []);
  const idx = evts.findIndex(e => e.id === req.params.eventId);
  if (idx === -1) return res.json(err("unknown_event_listener", "Event listener not found"));
  evts[idx].enabled = req.body.enabled;
  evts[idx].updated_at = new Date().toISOString();
  writeJSON(evtsFile, evts);
  autoSave(req.params.appId);
  res.json(ok(evts[idx]));
});

app.delete("/v1/apps/:appId/event-listeners/:eventId", (req, res) => {
  const evtsFile = path.join(DATA_DIR, "apps", req.params.appId, "event-listeners.json");
  let evts = readJSON(evtsFile, []);
  evts = evts.filter(e => e.id !== req.params.eventId);
  writeJSON(evtsFile, evts);
  autoSave(req.params.appId);
  res.json(ok({}));
});

app.post("/v1/apps/:appId/event-listeners/import", (req, res) => {
  const evtsFile = path.join(DATA_DIR, "apps", req.params.appId, "event-listeners.json");
  const evts = readJSON(evtsFile, []);
  const imported = (req.body.event_listeners || []).map(e => ({
    id: uuid(),
    source: e.source || "discord",
    type: e.type || "message_create",
    description: e.description || "",
    enabled: e.enabled !== false,
    app_id: req.params.appId,
    module_id: null,
    creator_user_id: "user-1",
    flow_source: e.flow_source || { nodes: [], edges: [] },
    created_at: new Date().toISOString(),
    updated_at: new Date().toISOString(),
  }));
  evts.push(...imported);
  writeJSON(evtsFile, evts);
  autoSave(req.params.appId);
  res.json(ok(imported));
});

// ── Variables ────────────────────────────────────────────
app.get("/v1/apps/:appId/variables", (req, res) => {
  const vars = readJSON(path.join(DATA_DIR, "apps", req.params.appId, "variables.json"), []);
  res.json(ok(vars));
});

app.get("/v1/apps/:appId/variables/:varId", (req, res) => {
  const vars = readJSON(path.join(DATA_DIR, "apps", req.params.appId, "variables.json"), []);
  const v = vars.find(v => v.id === req.params.varId);
  if (!v) return res.json(err("unknown_variable", "Variable not found"));
  res.json(ok(v));
});

app.post("/v1/apps/:appId/variables", (req, res) => {
  const varsFile = path.join(DATA_DIR, "apps", req.params.appId, "variables.json");
  const vars = readJSON(varsFile, []);
  const id = uuid();
  const now = new Date().toISOString();
  const v = {
    id,
    name: req.body.name || `var-${vars.length + 1}`,
    scoped: req.body.scoped || false,
    app_id: req.params.appId,
    module_id: null,
    total_values: null,
    created_at: now,
    updated_at: now,
  };
  vars.push(v);
  writeJSON(varsFile, vars);
  res.json(ok(v));
});

app.patch("/v1/apps/:appId/variables/:varId", (req, res) => {
  const varsFile = path.join(DATA_DIR, "apps", req.params.appId, "variables.json");
  const vars = readJSON(varsFile, []);
  const idx = vars.findIndex(v => v.id === req.params.varId);
  if (idx === -1) return res.json(err("unknown_variable", "Variable not found"));
  Object.assign(vars[idx], req.body, { updated_at: new Date().toISOString() });
  writeJSON(varsFile, vars);
  res.json(ok(vars[idx]));
});

app.delete("/v1/apps/:appId/variables/:varId", (req, res) => {
  const varsFile = path.join(DATA_DIR, "apps", req.params.appId, "variables.json");
  let vars = readJSON(varsFile, []);
  vars = vars.filter(v => v.id !== req.params.varId);
  writeJSON(varsFile, vars);
  res.json(ok({}));
});

// ── Messages ─────────────────────────────────────────────
app.get("/v1/apps/:appId/messages", (req, res) => {
  const msgs = readJSON(path.join(DATA_DIR, "apps", req.params.appId, "messages.json"), []);
  res.json(ok(msgs));
});

app.get("/v1/apps/:appId/messages/:msgId", (req, res) => {
  const msgs = readJSON(path.join(DATA_DIR, "apps", req.params.appId, "messages.json"), []);
  const msg = msgs.find(m => m.id === req.params.msgId);
  if (!msg) return res.json(err("unknown_message", "Message not found"));
  res.json(ok(msg));
});

app.post("/v1/apps/:appId/messages", (req, res) => {
  const msgsFile = path.join(DATA_DIR, "apps", req.params.appId, "messages.json");
  const msgs = readJSON(msgsFile, []);
  const id = uuid();
  const now = new Date().toISOString();
  const msg = {
    id,
    name: req.body.name || `message-${msgs.length + 1}`,
    description: req.body.description || null,
    app_id: req.params.appId,
    module_id: null,
    creator_user_id: "user-1",
    data: req.body.data || { content: "" },
    flow_sources: req.body.flow_sources || {},
    created_at: now,
    updated_at: now,
  };
  msgs.push(msg);
  writeJSON(msgsFile, msgs);
  autoSave(req.params.appId);
  res.json(ok(msg));
});

app.patch("/v1/apps/:appId/messages/:msgId", (req, res) => {
  const msgsFile = path.join(DATA_DIR, "apps", req.params.appId, "messages.json");
  const msgs = readJSON(msgsFile, []);
  const idx = msgs.findIndex(m => m.id === req.params.msgId);
  if (idx === -1) return res.json(err("unknown_message", "Message not found"));
  Object.assign(msgs[idx], req.body, { updated_at: new Date().toISOString() });
  writeJSON(msgsFile, msgs);
  autoSave(req.params.appId);
  res.json(ok(msgs[idx]));
});

app.delete("/v1/apps/:appId/messages/:msgId", (req, res) => {
  const msgsFile = path.join(DATA_DIR, "apps", req.params.appId, "messages.json");
  let msgs = readJSON(msgsFile, []);
  msgs = msgs.filter(m => m.id !== req.params.msgId);
  writeJSON(msgsFile, msgs);
  autoSave(req.params.appId);
  res.json(ok({}));
});

// ── Messages Import ──────────────────────────────────────
app.post("/v1/apps/:appId/messages/import", (req, res) => {
  const msgsFile = path.join(DATA_DIR, "apps", req.params.appId, "messages.json");
  const msgs = readJSON(msgsFile, []);
  const imported = (req.body.messages || []).map(m => ({
    id: uuid(),
    name: m.name || `imported-${msgs.length + 1}`,
    description: m.description || null,
    app_id: req.params.appId,
    module_id: null,
    creator_user_id: "user-1",
    data: m.data || { content: "" },
    flow_sources: m.flow_sources || {},
    created_at: new Date().toISOString(),
    updated_at: new Date().toISOString(),
  }));
  msgs.push(...imported);
  writeJSON(msgsFile, msgs);
  autoSave(req.params.appId);
  res.json(ok(imported));
});

// ── Message Instances (stubs) ───────────────────────────
app.get("/v1/apps/:appId/messages/:msgId/instances", (_req, res) => res.json(ok([])));
app.post("/v1/apps/:appId/messages/:msgId/instances", (_req, res) => res.json(ok({})));
app.put("/v1/apps/:appId/messages/:msgId/instances/:instId", (_req, res) => res.json(ok({})));
app.delete("/v1/apps/:appId/messages/:msgId/instances/:instId", (_req, res) => res.json(ok({})));

// ── Plugins (Kite plugins - stub) ───────────────────────
app.get("/v1/plugins", (_req, res) => res.json(ok([])));
app.get("/v1/apps/:appId/plugins", (_req, res) => res.json(ok([])));
app.get("/v1/apps/:appId/plugins/:pluginId", (_req, res) => res.json(ok(null)));
app.post("/v1/apps/:appId/plugins", (_req, res) => res.json(ok({})));
app.patch("/v1/apps/:appId/plugins/:pluginId", (_req, res) => res.json(ok({})));

// ── Emojis (stubs) ─────────────────────────────────────
app.get("/v1/apps/:appId/emojis", (_req, res) => res.json(ok([])));

// ── State (stubs) ───────────────────────────────────────
app.get("/v1/apps/:appId/state", (_req, res) => res.json(ok({ online: false })));
app.get("/v1/apps/:appId/state/guilds", (_req, res) => res.json(ok([])));
app.get("/v1/apps/:appId/state/guilds/:guildId/channels", (_req, res) => res.json(ok([])));
app.delete("/v1/apps/:appId/state/guilds/:guildId", (_req, res) => res.json(ok({})));

// ── Assets (stubs) ──────────────────────────────────────
app.post("/v1/apps/:appId/assets", (_req, res) => res.json(ok({})));
app.get("/v1/apps/:appId/assets/:assetId", (_req, res) => res.json(ok(null)));

// ── Collaborators (stubs) ───────────────────────────────
app.get("/v1/apps/:appId/collaborators", (_req, res) => res.json(ok([])));
app.post("/v1/apps/:appId/collaborators", (_req, res) => res.json(ok({})));
app.delete("/v1/apps/:appId/collaborators/:collabId", (_req, res) => res.json(ok({})));

// ── Billing (stubs) ─────────────────────────────────────
app.get("/v1/billing/plans", (_req, res) => res.json(ok([])));
app.get("/v1/apps/:appId/billing/subscriptions", (_req, res) => res.json(ok([])));
app.get("/v1/apps/:appId/billing/features", (_req, res) => res.json(ok({
  max_collaborators: 10,
  usage_credits_per_month: 999999,
  max_guilds: 999,
  max_commands: 999,
  max_variables: 999,
  max_messages: 999,
  max_event_listeners: 999,
  priority_support: false,
})));
app.get("/v1/apps/:appId/usage/credits", (_req, res) => res.json(ok(0)));
app.get("/v1/apps/:appId/usage/by-day", (_req, res) => res.json(ok([])));
app.get("/v1/apps/:appId/usage/by-type", (_req, res) => res.json(ok([])));
app.post("/v1/apps/:appId/billing/checkout", (_req, res) => res.json(ok({ url: "" })));
app.post("/v1/billing/subscriptions/:subId/manage", (_req, res) => res.json(ok({ update_payment_method_url: "", customer_portal_url: "" })));

// ── Bot status ──────────────────────────────────────────
app.get("/api/bot-status", (_req, res) => {
  res.json({ pluginsDir: PLUGINS_DIR, botDirExists });
});

// ── spiral.json config ─────────────────────────────────
const SPIRAL_JSON = path.join(process.cwd(), "spiral.json");

const SPIRAL_DEFAULTS = {
  name: "My Spiral Bot",
  token: "",
  prefix: "!",
  intents: ["Guilds", "GuildMessages", "MessageContent"],
  clientId: "",
  disabledCommands: [],
  perGuildSlash: false,
};

app.get("/api/config", (_req, res) => {
  const config = readJSON(SPIRAL_JSON, SPIRAL_DEFAULTS);
  res.json(ok(config));
});

app.put("/api/config", (req, res) => {
  try {
    const current = readJSON(SPIRAL_JSON, SPIRAL_DEFAULTS);
    const updated = { ...current, ...req.body };
    writeJSON(SPIRAL_JSON, updated);
    res.json(ok(updated));
  } catch (e) {
    res.json(err("write_failed", e.message));
  }
});

// ── Auto-save: compile flows → plugin files ──────────────
const { compileFlows } = require("./compiler");

function autoSave(appId) {
  if (!botDirExists) return;
  try {
    const appData = readJSON(path.join(DATA_DIR, "apps", `${appId}.json`));
    if (!appData) return;
    const pluginName = (appData.name || "plugin").replace(/[^a-zA-Z0-9_-]/g, "_").toLowerCase();
    const pluginDir = path.join(PLUGINS_DIR, pluginName);
    ensureDir(pluginDir);
    const cmds = readJSON(path.join(DATA_DIR, "apps", appId, "commands.json"), []);
    const evts = readJSON(path.join(DATA_DIR, "apps", appId, "event-listeners.json"), []);
    const msgs = readJSON(path.join(DATA_DIR, "apps", appId, "messages.json"), []);
    const vars = readJSON(path.join(DATA_DIR, "apps", appId, "variables.json"), []);
    const { js, pluginJson } = compileFlows(appData, cmds, evts, msgs, vars);
    fs.writeFileSync(path.join(pluginDir, "index.js"), js);
    fs.writeFileSync(path.join(pluginDir, "plugin.json"), JSON.stringify(pluginJson, null, 2));
    console.log(`[auto-save] ${pluginName}/ written`);
  } catch (e) {
    console.error("[auto-save] error:", e.message);
  }
}

// ── Static files (pre-built Next.js export) ────────────
app.use(express.static(OUT_DIR, { index: "index.html" }));

// SPA fallback — serve index.html for all non-API, non-file routes
app.use((req, res) => {
  res.sendFile(path.join(OUT_DIR, "index.html"), (err) => {
    if (err) res.status(404).json({ success: false, error: { code: "not_found", message: "Not found" } });
  });
});

app.listen(PORT, () => {
  console.log(`\n  Spiral Builder running on http://localhost:${PORT}`);
  console.log(`  Plugins dir: ${PLUGINS_DIR}`);
  console.log();
});
