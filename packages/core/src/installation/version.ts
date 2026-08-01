declare global {
  const SPIRAL_AI_VERSION: string
  const SPIRAL_AI_CHANNEL: string
}

export const InstallationVersion = typeof SPIRAL_AI_VERSION === "string" ? SPIRAL_AI_VERSION : "local"
export const InstallationChannel = typeof SPIRAL_AI_CHANNEL === "string" ? SPIRAL_AI_CHANNEL : "local"
export const InstallationLocal = InstallationChannel === "local"
