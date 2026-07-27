export interface SpiralConfig {
  name: string;
  token: string;
  prefix: string;
  intents: string[];
  clientId: string;
  disabledCommands: string[];
  enabledPlugins?: string[];
  perGuildSlash?: boolean;
  registryUrl?: string;
  webPort?: number;
}

export interface SpiralPluginManifest {
  name: string;
  version: string;
  description: string;
  author?: string;
  dependencies?: Record<string, string>;
  collision_policy?: 'error' | 'first-wins' | 'last-wins';
  builtin?: boolean;
  perGuildSlash?: boolean;
}

export interface SpiralPluginConfig {
  [key: string]: any;
}

export interface SpiralCommand {
  description: string;
  usage?: string;
  aliases?: string[];
  slash?: boolean;
  priority?: number;
  execute: (message: any, args: string[], runtime: SpiralRuntime) => Promise<void>;
}

export interface SpiralHooks {
  bot_ready?: (payload: { client: any; user: any; config: SpiralConfig }, runtime: SpiralRuntime) => Promise<void>;
  message_received?: (payload: { message: any; user: any; guild: any; channel: any }, runtime: SpiralRuntime) => Promise<void>;
  interaction_received?: (payload: { interaction: any; user: any; guild: any; channel: any }, runtime: SpiralRuntime) => Promise<void>;
  presence_update?: (payload: { oldPresence: any; newPresence: any; user: any; guild: any }, runtime: SpiralRuntime) => Promise<void>;
  voice_state_update?: (payload: { oldState: any; newState: any; user: any; guild: any }, runtime: SpiralRuntime) => Promise<void>;
  reaction_add?: (payload: { reaction: any; user: any; message: any }, runtime: SpiralRuntime) => Promise<void>;
  reaction_remove?: (payload: { reaction: any; user: any; message: any }, runtime: SpiralRuntime) => Promise<void>;
  guild_joined?: (payload: { guild: any }, runtime: SpiralRuntime) => Promise<void>;
  guild_left?: (payload: { guild: any }, runtime: SpiralRuntime) => Promise<void>;
  bot_shutdown?: (payload: { client: any }, runtime: SpiralRuntime) => Promise<void>;
  [key: string]: ((payload: any, runtime: SpiralRuntime) => Promise<void>) | undefined;
}

export interface ReplContext {
  runtime: SpiralRuntime;
  client: any;
  db: SpiralDB;
  manager: SpiralPluginManager;
  config: SpiralConfig;
  user: any;
}

export interface PluginReplCommand {
  description: string;
  execute: (args: string[], context: ReplContext) => Promise<string | void> | string | void;
}

export interface SpiralPlugin {
  init?: (config: SpiralPluginConfig, runtime: SpiralRuntime) => Promise<void>;
  commands?: Record<string, SpiralCommand>;
  keywords?: Record<string, (message: any, args: string[], runtime: SpiralRuntime) => Promise<void>>;
  hooks?: SpiralHooks;
  repl?: Record<string, PluginReplCommand>;
  api?: Record<string, (...args: any[]) => any>;
}

export interface SpiralDB {
  get(key: string, defaultValue?: any): any;
  set(key: string, value: any): any;
  add(key: string, amount: number): number;
  delete(key: string): boolean;
  has(key: string): boolean;
  all(): Record<string, any>;
  clear(): void;
}

export interface SpiralRuntime {
  config: SpiralConfig;
  client: any;
  db: SpiralDB;
  pluginManager: SpiralPluginManager;
  startTime: number;
  start(): Promise<void>;
  restart(): Promise<void>;
  stop(): Promise<void>;
  getUptime(): number;
  getCommand(name: string): any;
  getAllCommands(): Map<string, any>;
  getPluginConfig(pluginName: string): SpiralPluginConfig;
  getPluginAPI(pluginName: string): Record<string, (...args: any[]) => any> | null;
  registerSlashCommands(clientId: string, commands: any[], options?: { guilds?: any[] }): Promise<void>;
  emitHook(eventName: string, payload: any): Promise<void>;
  emitHookSerial(eventName: string, payload: any): Promise<void>;
  emitHookWithResult(eventName: string, payload: any): Promise<boolean>;
}

export interface SpiralPluginManager {
  loadPlugins(pluginsDir: string): Promise<void>;
  reloadPlugins(): Promise<void>;
  getCommand(name: string): any;
  getAllCommands(): Map<string, any>;
  getReplCommands(): Record<string, PluginReplCommand & { plugin: string }>;
  getSlashCommands(): Array<{ name: string; description: string; plugin: string; options: Array<{ type: number; name: string; description: string; required: boolean }> }>;
  executeCommand(name: string, message: any, args: string[]): Promise<void>;
}

export interface SpiralTester {
  test(): Promise<{
    passed: number;
    warnings: number;
    errors: number;
    results: Array<{
      name: string;
      status: 'ok' | 'warning' | 'error';
      commands: number;
      hooks: number;
      issues: string[];
    }>;
    details: {
      warnings: string[];
      errors: string[];
    };
  }>;
}

export interface SpmPackage {
  name: string;
  version: string;
  description?: string;
  author?: string;
  repo?: string;
  installs?: number;
  rating?: number;
  tags?: string[];
}

export interface SpiralMarketEntry {
  name: string;
  version: string;
  description: string;
  author: string;
  repo: string;
  url: string;
  downloads: number;
  rating: number;
  stars: number;
  tags: string[];
  lastUpdated: string;
  compatibility: string;
  commandCount: number;
  hookCount: number;
}

export interface GraphNode {
  name: string;
  dependencies: string[];
}

export interface GraphResult {
  sorted: string[];
  cycles: string[][];
}
