#!/usr/bin/env node

const { spawn } = require("child_process");
const path = require("path");
const fs = require("fs");

const args = process.argv.slice(2);
const command = args[0] || "start";

const ROOT = path.resolve(__dirname, "..");
const PORT = process.env.PORT || 3001;
const PLUGINS_DIR = process.env.PLUGINS_DIR || path.join(process.cwd(), "plugins");

function log(msg) { console.log(`\x1b[36m[spiral-builder]\x1b[0m ${msg}`); }
function err(msg) { console.error(`\x1b[31m[spiral-builder]\x1b[0m ${msg}`); }

const outDir = path.join(ROOT, "out");
if (!fs.existsSync(outDir) || !fs.existsSync(path.join(outDir, "index.html"))) {
  err("Build output not found. Ensure spiral-builder was installed from npm (not run from source).");
  process.exit(1);
}

if (command === "start") {
  log(`Plugins dir: ${PLUGINS_DIR}`);
  log(`Port: ${PORT}`);
  log(`Open http://localhost:${PORT} in your browser`);
  console.log();

  const server = spawn("node", [path.join(ROOT, "server", "index.js")], {
    cwd: process.cwd(),
    stdio: "inherit",
    env: { ...process.env, PORT: String(PORT), PLUGINS_DIR }
  });

  process.on("SIGINT", () => { server.kill(); process.exit(); });
  process.on("SIGTERM", () => { server.kill(); process.exit(); });
  server.on("exit", (code) => { if (code !== null && code !== 0) err(`Server exited with code ${code}`); });

} else if (command === "help" || command === "--help" || command === "-h") {
  console.log(`
  spiral-builder start    Start server (API + UI) (default)
  spiral-builder help     Show this help

  Environment variables:
    PORT           Server port (default: 3001)
    PLUGINS_DIR    Plugin output directory (default: ./plugins)
  `);

} else {
  err(`Unknown command: ${command}`);
  console.log("Run `spiral-builder help` for usage.");
  process.exit(1);
}
