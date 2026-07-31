#!/usr/bin/env node

const { spawn } = require("child_process");
const path = require("path");
const fs = require("fs");

const args = process.argv.slice(2);
const command = args[0] || "start";

const ROOT = path.resolve(__dirname, "..");
const API_PORT = process.env.PORT || 3001;
const UI_PORT = process.env.UI_PORT || 3002;
const PLUGINS_DIR = process.env.PLUGINS_DIR || path.join(process.cwd(), "plugins");

function log(msg) { console.log(`\x1b[36m[spiral-builder]\x1b[0m ${msg}`); }
function err(msg) { console.error(`\x1b[31m[spiral-builder]\x1b[0m ${msg}`); }

// Use direct paths to avoid npx resolution issues
const nextBin = path.join(ROOT, "node_modules", ".bin", "next");
const nodeModulesExists = fs.existsSync(path.join(ROOT, "node_modules"));

if (!nodeModulesExists) {
  err("node_modules not found. Run `pnpm install` in the spiral-builder directory first.");
  process.exit(1);
}

if (command === "start" || command === "dev") {
  log(`Plugins dir: ${PLUGINS_DIR}`);
  log(`API port: ${API_PORT}`);
  log(`UI port: ${UI_PORT}`);
  console.log();

  // Start API server
  const api = spawn("node", [path.join(ROOT, "server", "index.js")], {
    cwd: process.cwd(),
    stdio: "inherit",
    env: { ...process.env, PORT: String(API_PORT), PLUGINS_DIR }
  });

  // Start Next.js dev server using direct binary path
  const ui = spawn(nextBin, ["dev", "-p", String(UI_PORT)], {
    cwd: ROOT,
    stdio: "inherit",
    env: { ...process.env, NODE_PATH: path.join(ROOT, "node_modules"), NEXT_PUBLIC_API_PUBLIC_BASE_URL: `http://localhost:${API_PORT}`, PORT: String(UI_PORT) }
  });

  function cleanup() {
    api.kill();
    ui.kill();
    process.exit();
  }
  process.on("SIGINT", cleanup);
  process.on("SIGTERM", cleanup);

  api.on("exit", (code) => { if (code !== null && code !== 0) { err(`API server exited with code ${code}`); cleanup(); } });
  ui.on("exit", (code) => { if (code !== null && code !== 0) { err(`UI server exited with code ${code}`); cleanup(); } });

  setTimeout(() => {
    console.log();
    log(`Open http://localhost:${UI_PORT} in your browser`);
    log(`Build plugins → auto-save to ${PLUGINS_DIR}`);
    console.log();
  }, 3000);

} else if (command === "build") {
  log("Building Next.js for production...");
  const build = spawn(nextBin, ["build"], { cwd: ROOT, stdio: "inherit" });
  build.on("exit", (code) => {
    if (code === 0) log("Build complete! Run `spiral-builder start` to launch.");
    else err(`Build failed with code ${code}`);
  });

} else if (command === "server") {
  log(`Starting API server only on port ${API_PORT}`);
  const api = spawn("node", [path.join(ROOT, "server", "index.js")], {
    cwd: process.cwd(),
    stdio: "inherit",
    env: { ...process.env, PORT: String(API_PORT), PLUGINS_DIR }
  });
  api.on("exit", (code) => { if (code !== null && code !== 0) err(`API server exited with code ${code}`); });

} else if (command === "help" || command === "--help" || command === "-h") {
  console.log(`
  spiral-builder start    Start API + UI (default)
  spiral-builder server   Start API only
  spiral-builder build    Build for production
  spiral-builder help     Show this help

  Environment variables:
    PORT           API port (default: 3001)
    UI_PORT        UI port (default: 3002)
    PLUGINS_DIR    Plugin output directory (default: ./plugins)
  `);

} else {
  err(`Unknown command: ${command}`);
  console.log("Run `spiral-builder help` for usage.");
  process.exit(1);
}
