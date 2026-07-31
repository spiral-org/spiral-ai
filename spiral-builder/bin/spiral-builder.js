#!/usr/bin/env node

const { spawn, spawnSync } = require("child_process");
const path = require("path");
const fs = require("fs");

const args = process.argv.slice(2);
const command = args[0] || "start";

const ROOT = path.resolve(__dirname, "..");
const PORT = process.env.PORT || 3001;
const PLUGINS_DIR = process.env.PLUGINS_DIR || path.join(process.cwd(), "plugins");
const nextBin = path.join(ROOT, "node_modules", ".bin", "next");

function log(msg) { console.log(`\x1b[36m[spiral-builder]\x1b[0m ${msg}`); }
function err(msg) { console.error(`\x1b[31m[spiral-builder]\x1b[0m ${msg}`); }

const nodeModulesExists = fs.existsSync(path.join(ROOT, "node_modules"));
if (!nodeModulesExists) {
  err("node_modules not found. Run `pnpm install` in the spiral-builder directory first.");
  process.exit(1);
}

function ensureBuild() {
  if (fs.existsSync(path.join(ROOT, ".next"))) return true;
  log("Building Next.js (first time only)...");
  const result = spawnSync(nextBin, ["build"], { cwd: ROOT, stdio: "inherit" });
  if (result.status !== 0) { err("Build failed."); process.exit(1); }
  return true;
}

if (command === "start" || command === "dev") {
  ensureBuild();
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

} else if (command === "server") {
  log(`Starting server on port ${PORT}`);
  const server = spawn("node", [path.join(ROOT, "server", "index.js")], {
    cwd: process.cwd(),
    stdio: "inherit",
    env: { ...process.env, PORT: String(PORT), PLUGINS_DIR }
  });
  server.on("exit", (code) => { if (code !== null && code !== 0) err(`Server exited with code ${code}`); });

} else if (command === "build") {
  log("Building Next.js for production...");
  const build = spawn(nextBin, ["build"], { cwd: ROOT, stdio: "inherit" });
  build.on("exit", (code) => {
    if (code === 0) log("Build complete! Run `spiral-builder start` to launch.");
    else err(`Build failed with code ${code}`);
  });

} else if (command === "help" || command === "--help" || command === "-h") {
  console.log(`
  spiral-builder start    Start server (API + UI) (default)
  spiral-builder build    Build Next.js for production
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
