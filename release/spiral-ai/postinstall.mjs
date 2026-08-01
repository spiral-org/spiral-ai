#!/usr/bin/env node

import { mkdirSync, cpSync, existsSync, chmodSync } from "node:fs"
import { join } from "node:path"
import { homedir } from "node:os"

const configDir = join(homedir(), ".config", "spiral-ai")
const skillsDir = join(configDir, "skills")
const contextsDir = join(configDir, "contexts")

try {
  mkdirSync(skillsDir, { recursive: true })
  mkdirSync(contextsDir, { recursive: true })

  const pkgDir = import.meta.dirname || new URL(".", import.meta.url).pathname

  const srcSkills = join(pkgDir, "skills")
  const srcContexts = join(pkgDir, "contexts")

  if (existsSync(srcSkills)) {
    cpSync(srcSkills, skillsDir, { recursive: true })
    console.log(`[spiral-ai] Skills installed to ${skillsDir}`)
  }

  if (existsSync(srcContexts)) {
    cpSync(srcContexts, contextsDir, { recursive: true })
    console.log(`[spiral-ai] Contexts installed to ${contextsDir}`)
  }

  const binPath = join(pkgDir, "bin", "spiral-ai")
  if (existsSync(binPath)) {
    chmodSync(binPath, 0o755)
  }
} catch (err) {
  console.error(`[spiral-ai] Postinstall warning:`, err.message)
}
