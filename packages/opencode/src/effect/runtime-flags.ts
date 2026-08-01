import { Config, ConfigProvider, Context, Effect, Layer, Option } from "effect"
import { ConfigService } from "@/effect/config-service"

const bool = (name: string) => Config.boolean(name).pipe(Config.withDefault(false))
const positiveInteger = (name: string) =>
  Config.number(name).pipe(
    Config.map((value) => (Number.isInteger(value) && value > 0 ? value : undefined)),
    Config.orElse(() => Config.succeed(undefined)),
  )
const experimental = bool("SPIRAL_AI_EXPERIMENTAL")
const enabledByExperimental = (name: string) =>
  Config.all({ experimental, enabled: Config.boolean(name).pipe(Config.option) }).pipe(
    Config.map((flags) => Option.getOrElse(flags.enabled, () => flags.experimental)),
  )

export class Service extends ConfigService.Service<Service>()("@opencode/RuntimeFlags", {
  autoShare: bool("SPIRAL_AI_AUTO_SHARE"),
  pure: bool("SPIRAL_AI_PURE"),
  disableDefaultPlugins: bool("SPIRAL_AI_DISABLE_DEFAULT_PLUGINS"),
  disableEmbeddedWebUi: bool("SPIRAL_AI_DISABLE_EMBEDDED_WEB_UI"),
  disableExternalSkills: bool("SPIRAL_AI_DISABLE_EXTERNAL_SKILLS"),
  disableLspDownload: bool("SPIRAL_AI_DISABLE_LSP_DOWNLOAD"),
  disableClaudeCodePrompt: Config.all({
    broad: bool("SPIRAL_AI_DISABLE_CLAUDE_CODE"),
    direct: bool("SPIRAL_AI_DISABLE_CLAUDE_CODE_PROMPT"),
  }).pipe(Config.map((flags) => flags.broad || flags.direct)),
  disableClaudeCodeSkills: Config.all({
    broad: bool("SPIRAL_AI_DISABLE_CLAUDE_CODE"),
    direct: bool("SPIRAL_AI_DISABLE_CLAUDE_CODE_SKILLS"),
  }).pipe(Config.map((flags) => flags.broad || flags.direct)),
  enableExa: Config.all({
    experimental,
    enabled: bool("SPIRAL_AI_ENABLE_EXA"),
    legacy: bool("SPIRAL_AI_EXPERIMENTAL_EXA"),
  }).pipe(Config.map((flags) => flags.experimental || flags.enabled || flags.legacy)),
  enableParallel: Config.all({
    enabled: bool("SPIRAL_AI_ENABLE_PARALLEL"),
    legacy: bool("SPIRAL_AI_EXPERIMENTAL_PARALLEL"),
  }).pipe(Config.map((flags) => flags.enabled || flags.legacy)),
  enableExperimentalModels: bool("SPIRAL_AI_ENABLE_EXPERIMENTAL_MODELS"),
  enableQuestionTool: bool("SPIRAL_AI_ENABLE_QUESTION_TOOL"),
  experimentalReferences: enabledByExperimental("SPIRAL_AI_EXPERIMENTAL_REFERENCES"),
  experimentalBackgroundSubagents: enabledByExperimental("SPIRAL_AI_EXPERIMENTAL_BACKGROUND_SUBAGENTS"),
  experimentalLspTy: bool("SPIRAL_AI_EXPERIMENTAL_LSP_TY"),
  experimentalLspTool: enabledByExperimental("SPIRAL_AI_EXPERIMENTAL_LSP_TOOL"),
  experimentalOxfmt: enabledByExperimental("SPIRAL_AI_EXPERIMENTAL_OXFMT"),
  experimentalPlanMode: enabledByExperimental("SPIRAL_AI_EXPERIMENTAL_PLAN_MODE"),
  experimentalCodeMode: enabledByExperimental("SPIRAL_AI_EXPERIMENTAL_CODE_MODE"),
  experimentalEventSystem: enabledByExperimental("SPIRAL_AI_EXPERIMENTAL_EVENT_SYSTEM"),
  experimentalWorkspaces: enabledByExperimental("SPIRAL_AI_EXPERIMENTAL_WORKSPACES"),
  experimentalIconDiscovery: enabledByExperimental("SPIRAL_AI_EXPERIMENTAL_ICON_DISCOVERY"),
  outputTokenMax: positiveInteger("SPIRAL_AI_EXPERIMENTAL_OUTPUT_TOKEN_MAX"),
  bashDefaultTimeoutMs: positiveInteger("SPIRAL_AI_EXPERIMENTAL_BASH_DEFAULT_TIMEOUT_MS"),
  experimentalNativeLlm: bool("SPIRAL_AI_EXPERIMENTAL_NATIVE_LLM"),
  experimentalWebSockets: bool("SPIRAL_AI_EXPERIMENTAL_WEBSOCKETS"),
  client: Config.string("SPIRAL_AI_CLIENT").pipe(Config.withDefault("cli")),
}) {}

export type Info = Context.Service.Shape<typeof Service>

const emptyConfigLayer = Service.layer.pipe(
  Layer.provide(ConfigProvider.layer(ConfigProvider.fromUnknown({}))),
  Layer.orDie,
)

export const layer = (overrides: Partial<Info> = {}) =>
  Layer.effect(
    Service,
    Effect.gen(function* () {
      const flags = yield* Service
      return Service.of({ ...flags, ...overrides })
    }),
  ).pipe(Layer.provide(emptyConfigLayer))

export const node = LayerNode.make({ service: Service, layer: Service.layer.pipe(Layer.orDie), deps: [] })

export * as RuntimeFlags from "./runtime-flags"
import { LayerNode } from "@opencode-ai/core/effect/layer-node"
