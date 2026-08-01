#!/usr/bin/env node

import childProcess from "child_process"
import fs from "fs"
import os from "os"
import path from "path"
import { createRequire } from "module"
import { fileURLToPath } from "url"

const __dirname = path.dirname(fileURLToPath(import.meta.url))
const require = createRequire(import.meta.url)
const packageJson = JSON.parse(fs.readFileSync(path.join(__dirname, "package.json"), "utf8"))

const platformMap = {
  darwin: "darwin",
  linux: "linux",
  win32: "windows",
}
const archMap = {
  x64: "x64",
  arm64: "arm64",
  arm: "arm",
}

const platform = platformMap[os.platform()] ?? os.platform()
const arch = archMap[os.arch()] ?? os.arch()
const base = `spiral-ai-${platform}-${arch}`
const sourceBinary = platform === "windows" ? "spiral-ai.exe" : "spiral-ai"
const targetBinary = path.join(__dirname, "bin", platform === "windows" ? "spiral-ai.exe" : "spiral-ai")

function packageNames() {
  // Simple: just try the exact match, then fall back to other arch variants
  return [base]
}

function resolveBinary(name) {
  const packageJsonPath = require.resolve(`${name}/package.json`)
  const binaryPath = path.join(path.dirname(packageJsonPath), "bin", sourceBinary)
  if (!fs.existsSync(binaryPath)) throw new Error(`Binary not found at ${binaryPath}`)
  return binaryPath
}

function installPackage(name) {
  const version = packageJson.optionalDependencies?.[name]
  if (!version) return

  const temp = fs.mkdtempSync(path.join(os.tmpdir(), "spiral-ai-install-"))
  try {
    const result = childProcess.spawnSync(
      "npm",
      ["install", "--ignore-scripts", "--no-save", "--loglevel=error", "--prefix", temp, `${name}@${version}`],
      { stdio: "inherit", windowsHide: true },
    )
    if (result.status !== 0) return
    const packageDir = path.join(temp, "node_modules", name)
    copyBinary(path.join(packageDir, "bin", sourceBinary), targetBinary)
    return true
  } finally {
    fs.rmSync(temp, { recursive: true, force: true })
  }
}

function copyBinary(source, target) {
  if (!fs.existsSync(source)) throw new Error(`Binary not found at ${source}`)
  fs.mkdirSync(path.dirname(target), { recursive: true })
  if (fs.existsSync(target)) fs.unlinkSync(target)
  try {
    fs.linkSync(source, target)
  } catch {
    fs.copyFileSync(source, target)
  }
  fs.chmodSync(target, 0o755)
}

function verifyBinary() {
  const result = childProcess.spawnSync(targetBinary, ["--version"], {
    encoding: "utf8",
    stdio: "ignore",
    windowsHide: true,
  })
  return result.status === 0
}

function installSkillsAndContexts() {
  const configDir = path.join(os.homedir(), ".config", "spiral-ai")
  const skillsDir = path.join(configDir, "skills")
  const contextsDir = path.join(configDir, "contexts")

  try {
    const srcSkills = path.join(__dirname, "skills")
    if (fs.existsSync(srcSkills)) {
      fs.mkdirSync(skillsDir, { recursive: true })
      fs.cpSync(srcSkills, skillsDir, { recursive: true })
      console.log(`[spiral-ai] Skills installed to ${skillsDir}`)
    }
  } catch (err) {
    console.error(`[spiral-ai] Failed to install skills:`, err.message)
  }

  try {
    const srcContexts = path.join(__dirname, "contexts")
    if (fs.existsSync(srcContexts)) {
      fs.mkdirSync(contextsDir, { recursive: true })
      fs.cpSync(srcContexts, contextsDir, { recursive: true })
      console.log(`[spiral-ai] Contexts installed to ${contextsDir}`)
    }
  } catch (err) {
    console.error(`[spiral-ai] Failed to install contexts:`, err.message)
  }
}

function main() {
  for (const name of packageNames()) {
    try {
      copyBinary(resolveBinary(name), targetBinary)
      if (verifyBinary()) {
        installSkillsAndContexts()
        return
      }
    } catch {
      if (installPackage(name) && verifyBinary()) {
        installSkillsAndContexts()
        return
      }
    }
  }

  throw new Error(
    `Could not find spiral-ai binary for ${platform}-${arch}. Try manually installing ${JSON.stringify(base)}.`,
  )
}

try {
  main()
} catch (error) {
  console.error(error.message)
  process.exit(1)
}
