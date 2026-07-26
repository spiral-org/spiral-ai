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
  return name in KEYWORDS || HIDDEN_KEYWORDS.has(name);
}

function isBlockStarter(name) {
  return BLOCK_STARTERS.has(name);
}

function isStatement(name) {
  return STATEMENTS.has(name);
}

function getKeywordInfo(name) {
  return KEYWORDS[name] || null;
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
  KEYWORD_TYPES, KEYWORDS, BLOCK_STARTERS, STATEMENTS, HIDDEN_KEYWORDS,
  isKeyword, isBlockStarter, isStatement, getKeywordInfo, stripInlineComment
};
