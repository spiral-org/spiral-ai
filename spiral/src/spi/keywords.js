const KEYWORD_TYPES = {
  BLOCK_STARTER: 'block_starter',
  SINGLE_LINE: 'single_line',
  BLOCK_END: 'block_end',
  INLINE: 'inline'
};

const KEYWORDS = {
  COMMAND: { type: KEYWORD_TYPES.BLOCK_STARTER, args: 'name "description"' },
  SLASH_COMMAND: { type: KEYWORD_TYPES.BLOCK_STARTER, args: 'name "description"' },
  ON_BUTTON: { type: KEYWORD_TYPES.BLOCK_STARTER, args: 'custom_id' },
  ON_SELECT: { type: KEYWORD_TYPES.BLOCK_STARTER, args: 'custom_id' },
  ON_HOOK: { type: KEYWORD_TYPES.BLOCK_STARTER, args: 'hook_name' },
  EMBED: { type: KEYWORD_TYPES.BLOCK_STARTER, args: '"color"' },
  IF: { type: KEYWORD_TYPES.BLOCK_STARTER, args: 'condition' },
  ELSE: { type: KEYWORD_TYPES.INLINE },
  FOR: { type: KEYWORD_TYPES.BLOCK_STARTER, args: '$var FROM start TO end | $var IN $list' },
  WHILE: { type: KEYWORD_TYPES.BLOCK_STARTER, args: 'condition' },
  TRY: { type: KEYWORD_TYPES.BLOCK_STARTER },
  SELECT: { type: KEYWORD_TYPES.BLOCK_STARTER, args: '"placeholder"' },
  RESPONSE_POOL: { type: KEYWORD_TYPES.BLOCK_STARTER },

  SET: { type: KEYWORD_TYPES.SINGLE_LINE, args: '$var = expression' },
  REPLY: { type: KEYWORD_TYPES.SINGLE_LINE, args: '"text" | $var' },
  REPLY_EMBED: { type: KEYWORD_TYPES.SINGLE_LINE },
  RESPONSE: { type: KEYWORD_TYPES.SINGLE_LINE, args: '"text"' },
  ALIASES: { type: KEYWORD_TYPES.SINGLE_LINE, args: 'alias1, alias2' },
  COOLDOWN: { type: KEYWORD_TYPES.SINGLE_LINE, args: 'seconds ["message"]' },
  REQUIRES_ARGS: { type: KEYWORD_TYPES.SINGLE_LINE, args: '"error message"' },
  REQUIRES_PERMISSION: { type: KEYWORD_TYPES.SINGLE_LINE, args: 'PERM_NAME' },
  TITLE: { type: KEYWORD_TYPES.SINGLE_LINE, args: '"text"' },
  URL: { type: KEYWORD_TYPES.SINGLE_LINE, args: '"url"' },
  DESCRIPTION: { type: KEYWORD_TYPES.SINGLE_LINE, args: '"text"' },
  THUMBNAIL: { type: KEYWORD_TYPES.SINGLE_LINE, args: '"url"' },
  IMAGE: { type: KEYWORD_TYPES.SINGLE_LINE, args: '"url"' },
  FOOTER: { type: KEYWORD_TYPES.SINGLE_LINE, args: '"text" ["icon_url"]' },
  AUTHOR: { type: KEYWORD_TYPES.SINGLE_LINE, args: '"name" ["icon_url"] ["url"]' },
  TIMESTAMP: { type: KEYWORD_TYPES.SINGLE_LINE },
  FIELD: { type: KEYWORD_TYPES.SINGLE_LINE, args: '"name" "value" [INLINE]' },
  BUTTON: { type: KEYWORD_TYPES.SINGLE_LINE, args: '"label" STYLE style ACTION id' },
  OPTION: { type: KEYWORD_TYPES.SINGLE_LINE, args: 'type name "desc" [REQUIRED|OPTIONAL]' },
  DB_SET: { type: KEYWORD_TYPES.SINGLE_LINE, args: 'scope:key value' },
  DB_GET: { type: KEYWORD_TYPES.SINGLE_LINE, args: 'scope:key' },
  DB_ADD: { type: KEYWORD_TYPES.SINGLE_LINE, args: 'scope:key amount' },
  DB_SUB: { type: KEYWORD_TYPES.SINGLE_LINE, args: 'scope:key amount' },
  DB_DELETE: { type: KEYWORD_TYPES.SINGLE_LINE, args: 'scope:key' },
  DB_HAS: { type: KEYWORD_TYPES.SINGLE_LINE, args: 'scope:key' },
  DB_LIST: { type: KEYWORD_TYPES.SINGLE_LINE, args: 'scope:' },
  SEND: { type: KEYWORD_TYPES.SINGLE_LINE, args: '"text" TO target' },
  SEND_EMBED: { type: KEYWORD_TYPES.SINGLE_LINE, args: 'TO target' },
  PLUGIN_API: { type: KEYWORD_TYPES.SINGLE_LINE, args: 'plugin_name method args' },
  RUNTIME: { type: KEYWORD_TYPES.SINGLE_LINE, args: 'property' },
  GET_CONFIG: { type: KEYWORD_TYPES.SINGLE_LINE, args: 'plugin_name key' },
  EMIT_HOOK: { type: KEYWORD_TYPES.SINGLE_LINE, args: '"hook_name" args' },
  HIDDEN: { type: KEYWORD_TYPES.SINGLE_LINE },

  CATCH: { type: KEYWORD_TYPES.INLINE, args: '$error_var' },
  END: { type: KEYWORD_TYPES.BLOCK_END },
  BREAK: { type: KEYWORD_TYPES.SINGLE_LINE },
  CONTINUE: { type: KEYWORD_TYPES.SINGLE_LINE },

  RANDOM: { type: KEYWORD_TYPES.INLINE },
  PICK: { type: KEYWORD_TYPES.INLINE },
  UPPER: { type: KEYWORD_TYPES.INLINE },
  LOWER: { type: KEYWORD_TYPES.INLINE },
  LENGTH: { type: KEYWORD_TYPES.INLINE },
  SUBSTR: { type: KEYWORD_TYPES.INLINE },
  TRIM: { type: KEYWORD_TYPES.INLINE },
  REPLACE: { type: KEYWORD_TYPES.INLINE },
  SPLIT: { type: KEYWORD_TYPES.INLINE },
  SPLIT_COUNT: { type: KEYWORD_TYPES.INLINE },
  TYPEOF: { type: KEYWORD_TYPES.INLINE }
};

const TINY_MAP = {
  say: 'REPLY',
  reply: 'REPLY',
  db: 'DB_GET',
  cd: 'COOLDOWN',
  save: 'DB_SET',
  load: 'DB_GET',
  add: 'DB_ADD',
  remove: 'DB_SUB',
  delete: 'DB_DELETE',
  got: 'DB_HAS',
  list: 'DB_LIST',
  wait: 'COOLDOWN',
  needs: 'REQUIRES_ARGS',
  can: 'REQUIRES_PERMISSION',
  set: 'SET',
  if: 'IF',
  else: 'ELSE',
  or: 'ELSE_IF',
  end: 'END',
  on: 'ON_HOOK',
  send: 'SEND',
  btn: 'BUTTON',
  title: 'TITLE',
  desc: 'DESCRIPTION',
  descr: 'DESCRIPTION',
  thumb: 'THUMBNAIL',
  img: 'IMAGE',
  footer: 'FOOTER',
  author: 'AUTHOR',
  url: 'URL',
  ts: 'TIMESTAMP',
  field: 'FIELD',
  hidden: 'HIDDEN',
  break: 'BREAK',
  continue: 'CONTINUE',
  option: 'OPTION',
  config: 'GET_CONFIG',
  api: 'PLUGIN_API',
  emit: 'EMIT_HOOK',
  runtime: 'RUNTIME',
  reply_embed: 'REPLY_EMBED',
  embed: 'EMBED',
  for: 'FOR',
  while: 'WHILE',
  try: 'TRY',
  catch: 'CATCH',
  select: 'SELECT',
  command: 'COMMAND',
  alias: 'ALIASES',
  aliases: 'ALIASES',
};

const BLOCK_STARTERS = new Set(
  Object.entries(KEYWORDS)
    .filter(([_, v]) => v.type === KEYWORD_TYPES.BLOCK_STARTER)
    .map(([k]) => k)
);

const STATEMENTS = new Set(
  Object.entries(KEYWORDS)
    .filter(([_, v]) => v.type === KEYWORD_TYPES.SINGLE_LINE)
    .map(([k]) => k)
);

const HIDDEN_KEYWORDS = new Set(['HIDDEN', 'COOLDOWN_MESSAGE', 'MULTI']);

function isKeyword(name) {
  return name in KEYWORDS || HIDDEN_KEYWORDS.has(name) || name in TINY_MAP;
}

function isBlockStarter(name) {
  return BLOCK_STARTERS.has(name) || name === 'RESPONSE_POOL';
}

function isStatement(name) {
  return STATEMENTS.has(name);
}

function getKeywordInfo(name) {
  return KEYWORDS[name] || null;
}

function normalizeTiny(line) {
  const trimmed = line.trim();
  if (!trimmed) return line;

  const firstWord = trimmed.split(/\s/)[0];
  const rest = trimmed.slice(firstWord.length).trim();

  if (firstWord === 'slash:' || firstWord === 'slash:') {
    const m = rest.match(/^(\S[\w-]*)\s+"([^"]+)"\s*:?$/);
    if (m) return `SLASH_COMMAND ${m[1]} "${m[2]}"`;
    const name = rest.replace(/:$/, '').trim();
    return `SLASH_COMMAND ${name} ""`;
  }

  if (firstWord.startsWith('@')) {
    const parts = trimmed.slice(1);
    return `ALIASES ${parts.replace(/@/g, '')}`;
  }

  if (firstWord.startsWith('#')) {
    const color = firstWord.slice(1);
    const rest = trimmed.slice(firstWord.length).trim();
    if (rest) {
      const parts = rest.match(/"([^"]+)"(?:\s+"([^"]+)")?/);
      if (parts) {
        const result = [`EMBED "#${color}"`];
        if (parts[1]) result.push(`TITLE "${parts[1]}"`);
        if (parts[2]) result.push(`DESCRIPTION "${parts[2]}"`);
        return result;
      }
    }
    return `EMBED "#${color}"`;
  }

  if (trimmed.startsWith('"') && trimmed.includes('|')) {
    const parts = trimmed.split('|').map(s => s.trim().replace(/^"|"$/g, ''));
    const result = ['RESPONSE_POOL'];
    for (const p of parts) {
      result.push(p);
    }
    result.push('END');
    return result;
  }

  if (trimmed.startsWith('"') && trimmed.endsWith('"')) {
    return `RESPONSE ${trimmed.slice(1, -1)}`;
  }

  const upper = TINY_MAP[firstWord];
  if (upper) {
    let rest = trimmed.slice(firstWord.length).trim();
    rest = rest.replace(/:$/, '');
    if (upper === 'ELSE_IF') return `ELSE IF ${rest}`;
    return `${upper} ${rest}`;
  }

  if (trimmed.endsWith(':')) {
    const clean = trimmed.slice(0, -1).trimEnd();
    if (clean.includes('"')) {
      const m = clean.match(/^(\S[\w-]*)\s+"([^"]+)"$/);
      if (m) return `COMMAND ${m[1]} "${m[2]}"`;
    }
    return `COMMAND ${clean} ""`;
  }

  if (firstWord === 'use') {
    return `use ${trimmed.slice(4).trim()}`;
  }

  return line;
}

function stripInlineComment(line) {
  let inString = false;
  let quoteChar = '';
  for (let i = 0; i < line.length; i++) {
    const ch = line[i];
    if (inString) {
      if (ch === '\\') { i++; continue; }
      if (ch === quoteChar) inString = false;
    } else {
      if (ch === '"' || ch === "'") { inString = true; quoteChar = ch; }
      else if (ch === '#') return line.slice(0, i).trimEnd();
    }
  }
  return line.trimEnd();
}

module.exports = {
  KEYWORD_TYPES, KEYWORDS, BLOCK_STARTERS, STATEMENTS, HIDDEN_KEYWORDS, TINY_MAP,
  isKeyword, isBlockStarter, isStatement, getKeywordInfo, stripInlineComment, normalizeTiny
};
