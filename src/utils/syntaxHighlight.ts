import type { SkillLanguage, SyntaxTheme } from '../data/portfolio';

export type TokenType =
  | 'keywords'
  | 'decorators'
  | 'classes'
  | 'functions'
  | 'types'
  | 'strings'
  | 'literals'
  | 'variables'
  | 'operators'
  | 'punctuation'
  | 'comments'
  | 'plain';

export interface CodeToken {
  type: TokenType;
  text: string;
}

export const DEFAULT_SYNTAX_THEME: SyntaxTheme = {
  keywords: '#c792ea',
  decorators: '#82aaff',
  classes: '#ffcb6b',
  functions: '#82aaff',
  types: '#ffcb6b',
  strings: '#c3e88d',
  literals: '#f78c6c',
  variables: '#e2e4db',
  operators: '#89ddff',
  punctuation: '#cdd6f4',
};

const PY_KEYWORDS = new Set([
  'from',
  'import',
  'class',
  'def',
  'for',
  'in',
  'if',
  'elif',
  'else',
  'return',
  'and',
  'or',
  'not',
  'is',
  'as',
  'with',
  'try',
  'except',
  'finally',
  'while',
  'break',
  'continue',
  'pass',
  'lambda',
  'async',
  'await',
  'yield',
]);

const PY_LITERALS = new Set(['True', 'False', 'None']);
const PY_TYPES = new Set(['list', 'dict', 'set', 'tuple', 'str', 'int', 'float', 'bool', 'None']);
const PY_BUILTINS = new Set(['print', 'len', 'range', 'enumerate', 'zip', 'sum', 'min', 'max']);

const JS_KEYWORDS = new Set([
  'const',
  'let',
  'var',
  'function',
  'return',
  'for',
  'of',
  'in',
  'if',
  'else',
  'switch',
  'case',
  'default',
  'break',
  'continue',
  'new',
  'typeof',
  'instanceof',
  'async',
  'await',
  'export',
  'import',
  'from',
  'class',
  'extends',
  'try',
  'catch',
  'finally',
]);

const JS_LITERALS = new Set(['true', 'false', 'null', 'undefined', 'NaN']);
const JS_CLASSES = new Set(['String', 'Number', 'Boolean', 'Array', 'Object', 'Map', 'Set', 'Promise', 'Date', 'Math', 'console']);

const CPP_KEYWORDS = new Set([
  'struct',
  'class',
  'const',
  'constexpr',
  'for',
  'while',
  'if',
  'else',
  'return',
  'auto',
  'using',
  'namespace',
  'public',
  'private',
  'protected',
  'template',
  'typename',
  'virtual',
  'override',
  'static',
  'switch',
  'case',
  'break',
  'continue',
]);

const CPP_TYPES = new Set([
  'int',
  'long',
  'short',
  'float',
  'double',
  'char',
  'bool',
  'void',
  'size_t',
  'string',
  'vector',
  'map',
  'array',
  'Module',
]);

const CPP_LITERALS = new Set(['true', 'false', 'nullptr', 'NULL']);

function pushToken(tokens: CodeToken[], type: TokenType, text: string) {
  if (!text) return;
  const prev = tokens[tokens.length - 1];
  if (prev && prev.type === type) {
    prev.text += text;
  } else {
    tokens.push({ type, text });
  }
}

function isIdentStart(ch: string): boolean {
  return /[A-Za-z_]/.test(ch);
}

function isIdentChar(ch: string): boolean {
  return /[A-Za-z0-9_]/.test(ch);
}

function isDigit(ch: string): boolean {
  return /[0-9]/.test(ch);
}

function tokenizeInline(line: string, lang: SkillLanguage['id']): CodeToken[] {
  const tokens: CodeToken[] = [];
  let i = 0;

  while (i < line.length) {
    const ch = line[i];

    // Whitespace
    if (/\s/.test(ch)) {
      pushToken(tokens, 'plain', ch);
      i++;
      continue;
    }

    // Comments
    if (lang === 'python' && ch === '#') {
      pushToken(tokens, 'comments', line.slice(i));
      break;
    }
    if ((lang === 'javascript' || lang === 'cpp') && line.slice(i, i + 2) === '//') {
      pushToken(tokens, 'comments', line.slice(i));
      break;
    }

    // C++ preprocessor directive (#include <...>)
    if (lang === 'cpp' && ch === '#') {
      let j = i + 1;
      while (j < line.length && isIdentChar(line[j])) j++;
      pushToken(tokens, 'decorators', line.slice(i, j));
      i = j;
      while (i < line.length && /\s/.test(line[i])) {
        pushToken(tokens, 'plain', line[i]);
        i++;
      }
      if (line[i] === '<') {
        const end = line.indexOf('>', i);
        if (end !== -1) {
          pushToken(tokens, 'strings', line.slice(i, end + 1));
          i = end + 1;
        }
      }
      continue;
    }

    // Python decorator (@dataclass)
    if (lang === 'python' && ch === '@') {
      let j = i + 1;
      while (j < line.length && isIdentChar(line[j])) j++;
      pushToken(tokens, 'decorators', line.slice(i, j));
      i = j;
      continue;
    }

    // Python f-string (f"..." or f'...')
    if (
      lang === 'python' &&
      (ch === 'f' || ch === 'F') &&
      (line[i + 1] === '"' || line[i + 1] === "'")
    ) {
      const quote = line[i + 1];
      pushToken(tokens, 'strings', line.slice(i, i + 2));
      i += 2;
      while (i < line.length) {
        if (line[i] === '\\' && i + 1 < line.length) {
          pushToken(tokens, 'literals', line.slice(i, i + 2));
          i += 2;
        } else if (line[i] === '{') {
          pushToken(tokens, 'punctuation', '{');
          i++;
          let depth = 1;
          let expr = '';
          while (i < line.length && depth > 0) {
            if (line[i] === '{') depth++;
            else if (line[i] === '}') depth--;
            if (depth > 0) expr += line[i];
            i++;
          }
          tokens.push(...tokenizeInline(expr, lang));
          if (line[i - 1] === '}') {
            pushToken(tokens, 'punctuation', '}');
          }
        } else if (line[i] === quote) {
          pushToken(tokens, 'strings', quote);
          i++;
          break;
        } else {
          pushToken(tokens, 'strings', line[i]);
          i++;
        }
      }
      continue;
    }

    // JavaScript template literal (`...${...}...`)
    if (lang === 'javascript' && ch === '`') {
      pushToken(tokens, 'strings', '`');
      i++;
      while (i < line.length) {
        if (line[i] === '\\' && i + 1 < line.length) {
          pushToken(tokens, 'literals', line.slice(i, i + 2));
          i += 2;
        } else if (line[i] === '$' && line[i + 1] === '{') {
          pushToken(tokens, 'punctuation', '${');
          i += 2;
          let depth = 1;
          let expr = '';
          while (i < line.length && depth > 0) {
            if (line[i] === '{') depth++;
            else if (line[i] === '}') depth--;
            if (depth > 0) expr += line[i];
            i++;
          }
          tokens.push(...tokenizeInline(expr, lang));
          if (line[i - 1] === '}') {
            pushToken(tokens, 'punctuation', '}');
          }
        } else if (line[i] === '`') {
          pushToken(tokens, 'strings', '`');
          i++;
          break;
        } else {
          pushToken(tokens, 'strings', line[i]);
          i++;
        }
      }
      continue;
    }

    // Standard strings ("..." or '...')
    if (ch === '"' || ch === "'") {
      const quote = ch;
      pushToken(tokens, 'strings', ch);
      i++;
      while (i < line.length) {
        if (line[i] === '\\' && i + 1 < line.length) {
          pushToken(tokens, 'literals', line.slice(i, i + 2));
          i += 2;
        } else if (line[i] === quote) {
          pushToken(tokens, 'strings', quote);
          i++;
          break;
        } else {
          pushToken(tokens, 'strings', line[i]);
          i++;
        }
      }
      continue;
    }

    // Numbers
    if (isDigit(ch)) {
      let j = i + 1;
      while (j < line.length && /[0-9._]/.test(line[j])) j++;
      pushToken(tokens, 'literals', line.slice(i, j));
      i = j;
      continue;
    }

    // Identifiers / Keywords / Types / Functions / Classes
    if (isIdentStart(ch)) {
      let j = i + 1;
      while (j < line.length && isIdentChar(line[j])) j++;
      const word = line.slice(i, j);
      const nextChar = line[j];
      const nextNonSpace = line.slice(j).trimStart()[0];
      const prevToken = [...tokens].reverse().find((t) => t.type !== 'plain');

      let type: TokenType = 'variables';

      if (lang === 'python') {
        if (PY_KEYWORDS.has(word)) {
          type = 'keywords';
        } else if (PY_LITERALS.has(word)) {
          type = 'literals';
        } else if (PY_BUILTINS.has(word) && nextChar === '(') {
          type = 'functions';
        } else if (PY_TYPES.has(word)) {
          type = 'types';
        } else if (prevToken?.text === 'class' || prevToken?.text === 'import') {
          type = word[0] === word[0].toUpperCase() ? 'classes' : 'functions';
        } else if (prevToken?.text === 'def' || nextChar === '(') {
          type = word[0] === word[0].toUpperCase() ? 'classes' : 'functions';
        } else if (/^[A-Z][A-Za-z0-9_]*$/.test(word)) {
          type = 'classes';
        } else if (word === '__name__') {
          type = 'literals';
        }
      } else if (lang === 'javascript') {
        if (JS_KEYWORDS.has(word)) {
          type = 'keywords';
        } else if (JS_LITERALS.has(word)) {
          type = 'literals';
        } else if (JS_CLASSES.has(word)) {
          type = 'classes';
        } else if (nextChar === '(' || nextNonSpace === '=') {
          // Check arrow function assignment e.g. const buildWorkflow = (
          const rest = line.slice(j);
          if (nextChar === '(' || /^=\s*\(/.test(rest.trimStart())) {
            type = 'functions';
          } else {
            type = 'variables';
          }
        }
      } else if (lang === 'cpp') {
        if (CPP_KEYWORDS.has(word)) {
          type = 'keywords';
        } else if (CPP_LITERALS.has(word)) {
          type = 'literals';
        } else if (word === 'std') {
          type = 'classes';
        } else if (CPP_TYPES.has(word)) {
          type = 'types';
        } else if (nextChar === '(' || prevToken?.text === 'struct' || prevToken?.text === 'class') {
          type = prevToken?.text === 'struct' || prevToken?.text === 'class' ? 'classes' : 'functions';
        }
      }

      pushToken(tokens, type, word);
      i = j;
      continue;
    }

    // Multi-char operators
    const twoChar = line.slice(i, i + 2);
    if (
      twoChar === '->' ||
      twoChar === '=>' ||
      twoChar === '==' ||
      twoChar === '!=' ||
      twoChar === '<=' ||
      twoChar === '>=' ||
      twoChar === '::' ||
      twoChar === '<<' ||
      twoChar === '>>'
    ) {
      pushToken(tokens, 'operators', twoChar);
      i += 2;
      continue;
    }

    // Single-char operators
    if ('=+-*/%&|!<>'.includes(ch)) {
      pushToken(tokens, 'operators', ch);
      i++;
      continue;
    }

    // Punctuation
    if ('()[]{}:;.,'.includes(ch)) {
      pushToken(tokens, 'punctuation', ch);
      i++;
      continue;
    }

    pushToken(tokens, 'plain', ch);
    i++;
  }

  return tokens;
}

export function tokenizeCodeLine(line: string, lang: SkillLanguage['id']): CodeToken[] {
  return tokenizeInline(line, lang);
}

export function getTokenColor(tokenType: TokenType, theme: SyntaxTheme): string {
  switch (tokenType) {
    case 'keywords':
      return theme.keywords;
    case 'decorators':
      return theme.decorators;
    case 'classes':
      return theme.classes;
    case 'functions':
      return theme.functions;
    case 'types':
      return theme.types;
    case 'strings':
      return theme.strings;
    case 'literals':
      return theme.literals;
    case 'variables':
      return theme.variables;
    case 'operators':
      return theme.operators;
    case 'punctuation':
      return theme.punctuation;
    case 'comments':
      return '#6d756b';
    case 'plain':
    default:
      return '#e2e4db';
  }
}
