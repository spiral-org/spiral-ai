function compileExpression(expr) {
  expr = expr.trim();

  if (expr === 'true') return 'true';
  if (expr === 'false') return 'false';
  if (expr === 'null' || expr === 'none') return 'null';

  if (/^-?\d+(\.\d+)?$/.test(expr)) return expr;

  if (/^"(.*)"$/.test(expr) || /^'(.*)'$/.test(expr)) return expr;

  if (/^\$[\w.]+(\[.+?\])?$/.test(expr)) {
    return `resolveVar("${expr.slice(1)}")`;
  }

  if (/^\$[\w.]+/.test(expr) && /[\+\-\*\/\%]/.test(expr)) {
    return compileArithmetic(expr);
  }

  if (/\s+(==|!=|>=|<=|>|<)\s+/.test(expr)) {
    return compileComparison(expr);
  }

  if (/\s+(AND|OR)\s+/.test(expr) || /^NOT\s+/.test(expr)) {
    return compileLogical(expr);
  }

  if (/\s+(CONTAINS|STARTS_WITH|ENDS_WITH)\s+/.test(expr)) {
    return compileStringTest(expr);
  }

  if (/^\$[\w.]+(\[.+?\])?$/.test(expr)) {
    return `resolveVar("${expr.slice(1)}")`;
  }

  return compileArithmetic(expr);
}

function compileArithmetic(expr) {
  const tokens = tokenize(expr);
  if (tokens.length === 1) {
    const t = tokens[0];
    if (t.type === 'var') return `resolveVar("${t.value.slice(1)}")`;
    if (t.type === 'number' || t.type === 'string') return t.value;
    return t.value;
  }
  return buildArithExpr(tokens);
}

function buildArithExpr(tokens) {
  if (tokens.length === 0) return '""';
  if (tokens.length === 1) {
    const t = tokens[0];
    if (t.type === 'var') return `resolveVar("${t.value.slice(1)}")`;
    return t.value;
  }

  let result = '';
  for (let i = 0; i < tokens.length; i++) {
    const t = tokens[i];
    if (t.type === 'var') {
      result += `resolveVar("${t.value.slice(1)}")`;
    } else if (t.type === 'op') {
      if (t.value === '+') result += ' + ';
      else if (t.value === '-') result += ' - ';
      else if (t.value === '*') result += ' * ';
      else if (t.value === '/') result += ' / ';
      else if (t.value === '%') result += ' % ';
      else result += ` ${t.value} `;
    } else {
      result += t.value;
    }
  }
  return result;
}

function compileComparison(expr) {
  const ops = ['>=', '<=', '==', '!=', '>', '<'];
  for (const op of ops) {
    const idx = findOperator(expr, op);
    if (idx !== -1) {
      const left = compileExpression(expr.slice(0, idx));
      const right = compileExpression(expr.slice(idx + op.length));
      return `(${left} ${op} ${right})`;
    }
  }
  return compileExpression(expr);
}

function findOperator(expr, op) {
  let depth = 0;
  let inStr = false;
  let quoteChar = '';
  for (let i = 0; i < expr.length; i++) {
    const ch = expr[i];
    if (inStr) {
      if (ch === '\\') { i++; continue; }
      if (ch === quoteChar) inStr = false;
    } else {
      if (ch === '"' || ch === "'") { inStr = true; quoteChar = ch; }
      else if (ch === '(') depth++;
      else if (ch === ')') depth--;
      else if (depth === 0 && expr.slice(i, i + op.length) === op) {
        if (op === '>' || op === '<') {
          if (i + 1 < expr.length && expr[i + 1] === '=') continue;
        }
        return i;
      }
    }
  }
  return -1;
}

function compileLogical(expr) {
  if (/^NOT\s+/.test(expr)) {
    const inner = compileExpression(expr.slice(4));
    return `(!(${inner}))`;
  }

  const orParts = splitLogical(expr, 'OR');
  if (orParts.length > 1) {
    return '(' + orParts.map(p => compileExpression(p)).join(' || ') + ')';
  }

  const andParts = splitLogical(expr, 'AND');
  if (andParts.length > 1) {
    return '(' + andParts.map(p => compileExpression(p)).join(' && ') + ')';
  }

  return compileComparison(expr);
}

function splitLogical(expr, keyword) {
  const parts = [];
  let depth = 0;
  let inStr = false;
  let quoteChar = '';
  let last = 0;
  const pattern = new RegExp(`\\b${keyword}\\b`);

  for (let i = 0; i < expr.length; i++) {
    const ch = expr[i];
    if (inStr) {
      if (ch === '\\') { i++; continue; }
      if (ch === quoteChar) inStr = false;
    } else {
      if (ch === '"' || ch === "'") { inStr = true; quoteChar = ch; }
      else if (ch === '(') depth++;
      else if (ch === ')') depth--;
      else if (depth === 0 && expr.slice(i).match(pattern)) {
        const match = expr.slice(i).match(pattern);
        if (match && match.index === 0) {
          parts.push(expr.slice(last, i).trim());
          last = i + keyword.length;
          i += keyword.length - 1;
        }
      }
    }
  }
  parts.push(expr.slice(last).trim());
  return parts.filter(p => p.length > 0);
}

function compileStringTest(expr) {
  const ops = ['CONTAINS', 'STARTS_WITH', 'ENDS_WITH'];
  for (const op of ops) {
    const idx = findWordOperator(expr, op);
    if (idx !== -1) {
      const left = compileExpression(expr.slice(0, idx));
      const right = compileExpression(expr.slice(idx + op.length));
      if (op === 'CONTAINS') return `String(${left}).includes(String(${right}))`;
      if (op === 'STARTS_WITH') return `String(${left}).startsWith(String(${right}))`;
      if (op === 'ENDS_WITH') return `String(${left}).endsWith(String(${right}))`;
    }
  }
  return compileComparison(expr);
}

function findWordOperator(expr, keyword) {
  let depth = 0;
  let inStr = false;
  let quoteChar = '';
  const pattern = new RegExp(`\\b${keyword}\\b`);

  for (let i = 0; i < expr.length; i++) {
    const ch = expr[i];
    if (inStr) {
      if (ch === '\\') { i++; continue; }
      if (ch === quoteChar) inStr = false;
    } else {
      if (ch === '"' || ch === "'") { inStr = true; quoteChar = ch; }
      else if (ch === '(') depth++;
      else if (ch === ')') depth--;
      else if (depth === 0) {
        const remaining = expr.slice(i);
        const match = remaining.match(pattern);
        if (match && match.index === 0) return i;
      }
    }
  }
  return -1;
}

function tokenize(expr) {
  const tokens = [];
  let i = 0;
  while (i < expr.length) {
    if (/\s/.test(expr[i])) { i++; continue; }

    if (expr[i] === '"' || expr[i] === "'") {
      const quote = expr[i];
      let j = i + 1;
      while (j < expr.length && expr[j] !== quote) {
        if (expr[j] === '\\') j++;
        j++;
      }
      tokens.push({ type: 'string', value: expr.slice(i, j + 1) });
      i = j + 1;
      continue;
    }

    if (/\d/.test(expr[i]) || (expr[i] === '-' && i === 0 && /\d/.test(expr[i + 1]))) {
      let j = i;
      if (expr[j] === '-') j++;
      while (j < expr.length && /[\d.]/.test(expr[j])) j++;
      tokens.push({ type: 'number', value: expr.slice(i, j) });
      i = j;
      continue;
    }

    if (expr[i] === '$') {
      let j = i + 1;
      while (j < expr.length && /[\w.]/.test(expr[j])) j++;
      if (j < expr.length && expr[j] === '[') {
        j++;
        let depth = 1;
        while (j < expr.length && depth > 0) {
          if (expr[j] === '[') depth++;
          else if (expr[j] === ']') depth--;
          j++;
        }
      }
      tokens.push({ type: 'var', value: expr.slice(i, j) });
      i = j;
      continue;
    }

    if (/[+\-*\/%]/.test(expr[i])) {
      tokens.push({ type: 'op', value: expr[i] });
      i++;
      continue;
    }

    if (expr[i] === '(' || expr[i] === ')') {
      tokens.push({ type: 'paren', value: expr[i] });
      i++;
      continue;
    }

    i++;
  }
  return tokens;
}

function compileSetAssignment(rhs) {
  rhs = rhs.trim();

  if (rhs.startsWith('RANDOM ') || rhs.startsWith('PICK ') ||
      rhs.startsWith('UPPER ') || rhs.startsWith('LOWER ') ||
      rhs.startsWith('LENGTH ') || rhs.startsWith('SUBSTR ') ||
      rhs.startsWith('TRIM ') || rhs.startsWith('REPLACE ') ||
      rhs.startsWith('SPLIT ') || rhs.startsWith('SPLIT_COUNT ') ||
      rhs.startsWith('TYPEOF ')) {
    return compileBuiltin(rhs);
  }

  if (rhs.startsWith('PLUGIN_API ')) {
    return compilePluginApi(rhs, true);
  }

  if (rhs.startsWith('RUNTIME ')) {
    return compileRuntime(rhs, true);
  }

  if (rhs.startsWith('GET_CONFIG ')) {
    return compileGetConfig(rhs, true);
  }

  return compileExpression(rhs);
}

function compileBuiltin(expr) {
  const spaceIdx = expr.indexOf(' ');
  const func = expr.slice(0, spaceIdx);
  const args = expr.slice(spaceIdx + 1).trim();

  switch (func) {
    case 'RANDOM': {
      const parts = splitArgs(args);
      if (parts.length === 2) {
        return `Math.floor(Math.random() * (${compileExpression(parts[1])} - ${compileExpression(parts[0])} + 1)) + ${compileExpression(parts[0])}`;
      }
      return 'Math.random()';
    }
    case 'PICK': {
      const items = splitArgs(args).map(a => compileExpression(a));
      return `[${items.join(', ')}][Math.floor(Math.random() * ${items.length})]`;
    }
    case 'UPPER': return `String(${compileExpression(args)}).toUpperCase()`;
    case 'LOWER': return `String(${compileExpression(args)}).toLowerCase()`;
    case 'LENGTH': return `String(${compileExpression(args)}).length`;
    case 'SUBSTR': {
      const parts = splitArgs(args);
      return `String(${compileExpression(parts[0])}).slice(${compileExpression(parts[1])}, ${compileExpression(parts[2])})`;
    }
    case 'TRIM': return `String(${compileExpression(args)}).trim()`;
    case 'REPLACE': {
      const parts = splitArgs(args);
      return `String(${compileExpression(parts[0])}).replaceAll(String(${compileExpression(parts[1])}), String(${compileExpression(parts[2])}))`;
    }
    case 'SPLIT': {
      const parts = splitArgs(args);
      if (parts.length === 3) {
        return `String(${compileExpression(parts[0])}).split(String(${compileExpression(parts[1])}))[${compileExpression(parts[2])}]`;
      }
      return `String(${compileExpression(parts[0])}).split(String(${compileExpression(parts[1])}))`;
    }
    case 'SPLIT_COUNT': {
      const parts = splitArgs(args);
      return `String(${compileExpression(parts[0])}).split(String(${compileExpression(parts[1])})).length`;
    }
    case 'TYPEOF': return `typeof ${compileExpression(args)}`;
    default: return compileExpression(args);
  }
}

function compilePluginApi(expr, isAssignment) {
  const rest = expr.slice('PLUGIN_API '.length).trim();
  const parts = splitArgs(rest);
  const pluginName = parts[0] ? compileExpression(parts[0]) : '""';
  const method = parts[1] ? compileExpression(parts[1]) : '""';
  const apiArgs = parts.slice(2).map(a => compileExpression(a)).join(', ');
  const call = `await callPluginApi(${pluginName}, ${method}, [${apiArgs}])`;
  return call;
}

function compileRuntime(expr, isAssignment) {
  const rest = expr.slice('RUNTIME '.length).trim();
  return `await getRuntimeValue("${rest}")`;
}

function compileGetConfig(expr, isAssignment) {
  const rest = expr.slice('GET_CONFIG '.length).trim();
  const parts = splitArgs(rest);
  const plugin = parts[0] ? compileExpression(parts[0]) : '""';
  const key = parts[1] ? compileExpression(parts[1]) : '""';
  return `runtime.getPluginConfig(${plugin})[${key}]`;
}

function splitArgs(argsStr) {
  const args = [];
  let current = '';
  let depth = 0;
  let inStr = false;
  let quoteChar = '';

  for (let i = 0; i < argsStr.length; i++) {
    const ch = argsStr[i];
    if (inStr) {
      if (ch === '\\') { current += ch; i++; if (i < argsStr.length) current += argsStr[i]; continue; }
      if (ch === quoteChar) { inStr = false; current += ch; continue; }
      current += ch;
    } else {
      if (ch === '"' || ch === "'") { inStr = true; quoteChar = ch; current += ch; }
      else if (ch === '(') { depth++; current += ch; }
      else if (ch === ')') { depth--; current += ch; }
      else if (ch === ',' && depth === 0) {
        args.push(current.trim());
        current = '';
      } else {
        current += ch;
      }
    }
  }
  if (current.trim()) args.push(current.trim());
  return args;
}

module.exports = {
  compileExpression, compileArithmetic, compileComparison, compileLogical,
  compileStringTest, compileSetAssignment, compileBuiltin, compilePluginApi,
  compileRuntime, compileGetConfig, splitArgs, tokenize
};
