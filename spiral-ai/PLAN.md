# Plan: Create `spiral-ai` — Rebranded opencode for the spiral ecosystem

## Overview

Create `/home/runner/workspace/spiral-ai/` as a fully rebranded fork of opencode with:
- Binary name: `spiral-ai`
- Config dir: `~/.config/spiral-ai`
- Project dir: `.spiral-ai/`
- Env prefix: `SPIRAL_AI_*`
- Preinstalled spiral skills and contexts
- Single linux-x64 npm package (v0.1.0)

## Phase 1: Core Rebranding (12 files)

| File | Change |
|------|--------|
| `packages/core/src/global.ts:12` | `const app = "opencode"` → `"spiral-ai"` |
| `packages/opencode/package.json:4` | `"name": "opencode"` → `"name": "spiral-ai"` |
| `packages/opencode/package.json:18-19` | `"bin": { "opencode": "./bin/opencode" }` → `"spiral-ai": "./bin/spiral-ai"` |
| `packages/opencode/bin/opencode` | Rename to `bin/spiral-ai` (Node shim + platform package prefix → `spiral-ai-linux-x64`) |
| `packages/opencode/src/index.ts:37` | `text.startsWith("opencode ")` → `"spiral-ai "` |
| `packages/opencode/src/index.ts:47` | `.scriptName("opencode")` → `"spiral-ai"` |
| `packages/opencode/src/temporary.ts:7` | `.scriptName("opencode")` → `"spiral-ai"` |
| `packages/opencode/src/config/paths.ts:29` | `targets: [".opencode"]` → `[".spiral-ai"]` |
| `packages/opencode/src/config/paths.ts:35` | Same for global config dir |
| `packages/opencode/src/config/config.ts:407` | `ConfigPaths.files("opencode", ...)` → `"spiral-ai"` (project config file name) |
| `packages/opencode/src/config/tui.ts:203` | `.opencode` filter → `.spiral-ai` |
| `packages/opencode/src/config/config.ts:425` | `.opencode` check → `.spiral-ai` |

## Phase 2: Project Dir Rename (30+ files)

All `.opencode` → `.spiral-ai` across the codebase:

| Area | Files | What changes |
|------|-------|-------------|
| Config discovery | `core/src/config.ts`, `opencode/src/config/paths.ts`, `opencode/src/config/tui.ts`, `opencode/src/config/config.ts` | `.opencode` dir references |
| Skill system | `opencode/src/skill/index.ts:34`, `core/src/plugin/skill.ts`, `core/src/plugin/skill/customize-opencode.md` | `.opencode/skill(s)`, `.opencode/agents`, `.opencode/commands` |
| Plugin system | `opencode/src/plugin/tui/runtime.ts`, `opencode/src/plugin/install.ts`, `opencode/src/plugin/shared.ts` | `.opencode/themes`, `.opencode/plugins`, `engines.opencode` |
| Agent/Command system | `opencode/src/cli/cmd/agent.ts:111`, `opencode/src/cli/cmd/mcp.ts:399` | `.opencode/agents`, `.opencode/opencode.json` |
| Session/Plans | `opencode/src/session/session.ts:333`, `opencode/src/agent/agent.ts:173`, `core/src/plugin/agent.ts:146` | `.opencode/plans` |
| TUI tips | `tui/src/feature-plugins/home/tips-view.tsx:220-251` | `.opencode/commands`, `.opencode/agents`, `.opencode/tools`, `.opencode/plugins`, `.opencode/themes` |
| TUI theme | `tui/src/context/theme.tsx:41` | `.opencode/themes` |
| Installation | `opencode/src/installation/index.ts:175` | `.opencode/bin` → `.spiral-ai/bin` |
| Uninstall | `opencode/src/cli/cmd/uninstall.ts:218,269,294,300,301` | `.opencode/bin` path checks |

**KEEP unchanged** (provider/service identifiers):
- `ProviderV2.ID.opencode` and `startsWith("opencode")` — model provider ID
- `engines.opencode` — plugin engine version key
- `@opencode-ai/*` workspace package names — internal imports
- `console.opencode.ai`, `models.opencode.ai`, `app.opencode.ai` — hosted service URLs
- `opencode-gitlab-auth`, `opencode-poe-auth` — npm package dependencies

## Phase 3: Env Prefix Rename (`OPENCODE_` → `SPIRAL_AI_`)

**Mechanical rename** across packages/opencode/src, packages/core/src, packages/tui/src, packages/script/src, packages/opencode/script/build.ts.

Key areas:
- `packages/core/src/flag/flag.ts` — all flag definitions (~25 env vars)
- `packages/core/src/global.ts` — `OPENCODE_TEST_HOME` → `SPIRAL_AI_TEST_HOME`
- `packages/core/src/installation/version.ts` — `OPENCODE_VERSION`, `OPENCODE_CHANNEL` globals
- `packages/opencode/src/index.ts` — `OPENCODE_PRINT_LOGS`, `OPENCODE_LOG_LEVEL`, `OPENCODE_PURE`, `OPENCODE_PID`
- `packages/opencode/src/config/config.ts` — `OPENCODE_CONFIG`, `OPENCODE_CONFIG_CONTENT`
- `packages/opencode/src/config/tui.ts` — `OPENCODE_CONFIG_DIR`, `OPENCODE_TUI_CONFIG`
- `packages/opencode/script/build.ts` — `define` keys
- `packages/script/src/index.ts` — `OPENCODE_CHANNEL`, `OPENCODE_BUMP`, `OPENCODE_VERSION`, `OPENCODE_RELEASE`

~313 occurrences — all mechanical `s/OPENCODE_/SPIRAL_AI_/g`.

**KEEP** `OPENCODE_TERMINAL` in server pty env (internal, not user-facing).

## Phase 4: User-Facing Strings

| File | Change |
|------|--------|
| `packages/tui/src/logo.ts` | Replace ASCII art with new "spiral-ai" wordmark |
| `packages/opencode/src/cli/ui.ts:5-12` | Replace wordmark with spiral-ai block letters |
| `packages/opencode/src/cli/cmd/upgrade.ts` | All "opencode" → "spiral-ai" in messages |
| `packages/opencode/src/cli/cmd/web.ts` | "start opencode server" → "start spiral-ai server" |
| `packages/opencode/src/cli/cmd/uninstall.ts:132-135` | `npm uninstall -g opencode-ai` → `spiral-ai` |
| `packages/opencode/src/cli/cmd/pr.ts:104` | `spawn(["opencode"` → `"spiral-ai"` |
| `packages/opencode/src/installation/index.ts:127-130` | Homebrew formula `opencode` → `spiral-ai` |
| `packages/opencode/src/tool/webfetch.ts:88` | `User-Agent: "opencode"` → `"spiral-ai"` |
| `packages/core/src/plugin/skill/customize-opencode.md` | All `.opencode/` → `.spiral-ai/` |

**KEEP** `defaultConsoleUrl = "https://console.opencode.ai"` (service URL).

## Phase 5: Builtin Skill Rename

| File | Change |
|------|--------|
| `packages/core/src/plugin/skill.ts:21` | `"customize-opencode"` → `"customize-spiral-ai"` |
| `packages/opencode/src/skill/index.ts:32` | `CUSTOMIZE_OPENCODE_SKILL_NAME` → `"customize-spiral-ai"` |
| `packages/opencode/src/skill/index.ts:33-34` | Description: `.opencode/` → `.spiral-ai/` |
| `packages/core/test/plugin/skill.test.ts:12,19` | Update test assertions |

## Phase 6: Build System

| File | Change |
|------|--------|
| `packages/opencode/script/build.ts:178` | `bin/opencode` → `bin/spiral-ai` (outfile) |
| `packages/opencode/script/build.ts:179` | `--user-agent=opencode/` → `--user-agent=spiral-ai/` |
| `packages/opencode/script/build.ts:206` | `bin/opencode` → `bin/spiral-ai` (smoke test) |

## Phase 7: Skills & Contexts

### Skills (preinstalled)

Create `release/spiral-ai/skills/`:
1. `spiral-plugin/SKILL.md` — Building spiral plugins
2. `spiralscript/SKILL.md` — SpiralScript language reference
3. `spiral-cli/SKILL.md` — Using spiral/spm CLI
4. `spiral-architecture/SKILL.md` — Spiral ecosystem overview

### Contexts (preinstalled)

Create `release/spiral-ai/contexts/AGENTS.md` — Always-loaded spiral project context

### Postinstall

`release/spiral-ai/postinstall.mjs`:
- Verify binary runs
- Copy skills → `~/.config/spiral-ai/skills/<name>/SKILL.md` (no-clobber)
- Copy contexts/AGENTS.md → `~/.config/spiral-ai/AGENTS.md` (no-clobber)

## Phase 8: Build & Package

### Prerequisites
1. Install bun 1.3.14: `curl -fsSL https://bun.sh/install | bash -s "bun-v1.3.14"`
2. Add `~/.bun/bin` to PATH

### Steps
1. `cd spiral-ai && ~/.bun/bin/bun install`
2. Apply all rebrand edits (Phases 1-6)
3. Build: `cd packages/opencode && SPIRAL_AI_VERSION=0.1.0 SPIRAL_AI_CHANNEL=latest ~/.bun/bin/bun run script/build.ts --single --skip-embed-web-ui`
4. Assemble package at `release/spiral-ai/`
5. `cd release/spiral-ai && npm pack` → `spiral-ai-0.1.0.tgz`

### Test
```
npm install -g ./release/spiral-ai-0.1.0.tgz
spiral-ai --version    # → 0.1.0
spiral-ai --help       # → shows spiral-ai logo + help
ls ~/.config/spiral-ai/skills/  # → skills present
ls ~/.config/spiral-ai/AGENTS.md  # → exists
```

## Risks

| Risk | Mitigation |
|------|-----------|
| `bun install` size/time (~15min) | Run with 30min timeout |
| `bun install` fails (husky/postinstall) | Use `--ignore-scripts` + manual postinstall |
| Build memory (3.5GB available) | `--skip-embed-web-ui` skips app build |
| `OPENCODE_` rename breaks provider IDs | Verified: provider uses lowercase `"opencode"`, env uses `OPENCODE_` prefix |
| `.opencode` rename in wrong context | Audit each occurrence; provider IDs, URLs, npm deps kept |

## Files Changed Summary

- **12** core rebrand files
- **30+** `.opencode` → `.spiral-ai` files
- **313** env prefix renames (mechanical)
- **20+** user-facing string updates
- **4** new skill files (SKILL.md)
- **1** new context file (AGENTS.md)
- **1** new postinstall script
- **1** new package.json (release wrapper)

**Total: ~60 files modified, 6 new files created**
