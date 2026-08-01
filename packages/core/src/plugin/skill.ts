/// <reference path="../markdown.d.ts" />

export * as SkillPlugin from "./skill"

import { define } from "./internal"
import { Effect } from "effect"
import { AbsolutePath } from "../schema"
import { SkillV2 } from "../skill"
import customizeSpiralAiContent from "./skill/customize-opencode.md" with { type: "text" }

export const CustomizeSpiralAiContent = customizeSpiralAiContent

export const Plugin = define({
  id: "skill",
  effect: Effect.fn(function* (ctx) {
    yield* ctx.skill.transform((draft) => {
      draft.source(
        SkillV2.EmbeddedSource.make({
          type: "embedded",
          skill: SkillV2.Info.make({
            name: "customize-spiral-ai",
            description:
              "Use ONLY when the user is editing or creating spiral-ai's own configuration: spiral-ai.json, spiral-ai.jsonc, files under .spiral-ai/, or files under ~/.config/spiral-ai/. Also use when creating or fixing spiral-ai agents, subagents, commands, skills, plugins, MCP servers, or permission rules. Do not use for the user's own application code, or for any project that is not configuring spiral-ai itself.",
            location: AbsolutePath.make("/builtin/customize-spiral-ai.md"),
            content: CustomizeSpiralAiContent,
          }),
        }),
      )
    })
  }),
})
