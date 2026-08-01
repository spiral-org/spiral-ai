import { Config } from "effect"

export function truthy(key: string) {
  const value = process.env[key]?.toLowerCase()
  return value === "true" || value === "1"
}

const copy = process.env["SPIRAL_AI_EXPERIMENTAL_DISABLE_COPY_ON_SELECT"]
const fff = process.env["SPIRAL_AI_DISABLE_FFF"]

function enabledByExperimental(key: string) {
  return process.env[key] === undefined ? truthy("SPIRAL_AI_EXPERIMENTAL") : truthy(key)
}

export const Flag = {
  OTEL_EXPORTER_OTLP_ENDPOINT: process.env["OTEL_EXPORTER_OTLP_ENDPOINT"],
  OTEL_EXPORTER_OTLP_HEADERS: process.env["OTEL_EXPORTER_OTLP_HEADERS"],

  SPIRAL_AI_AUTO_HEAP_SNAPSHOT: truthy("SPIRAL_AI_AUTO_HEAP_SNAPSHOT"),
  SPIRAL_AI_GIT_BASH_PATH: process.env["SPIRAL_AI_GIT_BASH_PATH"],
  SPIRAL_AI_CONFIG: process.env["SPIRAL_AI_CONFIG"],
  SPIRAL_AI_CONFIG_CONTENT: process.env["SPIRAL_AI_CONFIG_CONTENT"],
  SPIRAL_AI_DISABLE_AUTOUPDATE: truthy("SPIRAL_AI_DISABLE_AUTOUPDATE"),
  SPIRAL_AI_ALWAYS_NOTIFY_UPDATE: truthy("SPIRAL_AI_ALWAYS_NOTIFY_UPDATE"),
  SPIRAL_AI_DISABLE_PRUNE: truthy("SPIRAL_AI_DISABLE_PRUNE"),
  SPIRAL_AI_DISABLE_TERMINAL_TITLE: truthy("SPIRAL_AI_DISABLE_TERMINAL_TITLE"),
  SPIRAL_AI_SHOW_TTFD: truthy("SPIRAL_AI_SHOW_TTFD"),
  SPIRAL_AI_DISABLE_AUTOCOMPACT: truthy("SPIRAL_AI_DISABLE_AUTOCOMPACT"),
  SPIRAL_AI_DISABLE_MODELS_FETCH: truthy("SPIRAL_AI_DISABLE_MODELS_FETCH"),
  SPIRAL_AI_DISABLE_MOUSE: truthy("SPIRAL_AI_DISABLE_MOUSE"),
  SPIRAL_AI_FAKE_VCS: process.env["SPIRAL_AI_FAKE_VCS"],
  SPIRAL_AI_SERVER_PASSWORD: process.env["SPIRAL_AI_SERVER_PASSWORD"],
  SPIRAL_AI_SERVER_USERNAME: process.env["SPIRAL_AI_SERVER_USERNAME"],
  SPIRAL_AI_DISABLE_FFF: fff === undefined ? process.platform === "win32" : truthy("SPIRAL_AI_DISABLE_FFF"),

  // Experimental
  SPIRAL_AI_EXPERIMENTAL_FILEWATCHER: Config.boolean("SPIRAL_AI_EXPERIMENTAL_FILEWATCHER").pipe(
    Config.withDefault(false),
  ),
  SPIRAL_AI_EXPERIMENTAL_DISABLE_FILEWATCHER: Config.boolean("SPIRAL_AI_EXPERIMENTAL_DISABLE_FILEWATCHER").pipe(
    Config.withDefault(false),
  ),
  SPIRAL_AI_EXPERIMENTAL_DISABLE_COPY_ON_SELECT:
    copy === undefined ? process.platform === "win32" : truthy("SPIRAL_AI_EXPERIMENTAL_DISABLE_COPY_ON_SELECT"),
  SPIRAL_AI_MODELS_URL: process.env["SPIRAL_AI_MODELS_URL"],
  SPIRAL_AI_MODELS_PATH: process.env["SPIRAL_AI_MODELS_PATH"],
  SPIRAL_AI_DB: process.env["SPIRAL_AI_DB"],

  SPIRAL_AI_WORKSPACE_ID: process.env["SPIRAL_AI_WORKSPACE_ID"],
  SPIRAL_AI_EXPERIMENTAL_WORKSPACES: enabledByExperimental("SPIRAL_AI_EXPERIMENTAL_WORKSPACES"),

  // Evaluated at access time (not module load) because tests, the CLI, and
  // external tooling set these env vars at runtime.
  get SPIRAL_AI_DISABLE_PROJECT_CONFIG() {
    return truthy("SPIRAL_AI_DISABLE_PROJECT_CONFIG")
  },
  get SPIRAL_AI_EXPERIMENTAL_REFERENCES() {
    return enabledByExperimental("SPIRAL_AI_EXPERIMENTAL_REFERENCES")
  },
  get SPIRAL_AI_TUI_CONFIG() {
    return process.env["SPIRAL_AI_TUI_CONFIG"]
  },
  get SPIRAL_AI_CONFIG_DIR() {
    return process.env["SPIRAL_AI_CONFIG_DIR"]
  },
  get SPIRAL_AI_PURE() {
    return truthy("SPIRAL_AI_PURE")
  },
  get SPIRAL_AI_PERMISSION() {
    return process.env["SPIRAL_AI_PERMISSION"]
  },
  get SPIRAL_AI_PLUGIN_META_FILE() {
    return process.env["SPIRAL_AI_PLUGIN_META_FILE"]
  },
  get SPIRAL_AI_CLIENT() {
    return process.env["SPIRAL_AI_CLIENT"] ?? "cli"
  },
}
