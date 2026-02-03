export interface HighlightedToken {
  text: string;
  type: 'keyword' | 'function' | 'string' | 'number' | 'comment' | 'operator' | 'error' | 'normal';
}

const KEYWORDS = ['const', 'let', 'var', 'function', 'return', 'if', 'else', 'for', 'while', 'class', 'import', 'export', 'default', 'async', 'await', 'try', 'catch', 'throw', 'new'];

const FUNCTIONS = ['console', 'log', 'map', 'filter', 'reduce', 'forEach', 'push', 'pop', 'slice', 'splice', 'find', 'findIndex', 'includes', 'indexOf'];

export const highlightCode = (code: string, errors: Set<number> = new Set()): HighlightedToken[] => {
  const tokens: HighlightedToken[] = [];
  let currentToken = '';
  let currentType: HighlightedToken['type'] = 'normal';
  let inString = false;
  let stringChar = '';
  let inComment = false;

  for (let i = 0; i < code.length; i++) {
    const char = code[i];
    const nextChar = code[i + 1];

    if (inComment) {
      if (char === '\n') {
        tokens.push({ text: currentToken, type: 'comment' });
        currentToken = char;
        currentType = 'normal';
        inComment = false;
      } else {
        currentToken += char;
      }
      continue;
    }

    if (char === '/' && nextChar === '/') {
      if (currentToken) {
        tokens.push({ text: currentToken, type: currentType });
      }
      currentToken = '//';
      inComment = true;
      i++;
      continue;
    }

    if (inString) {
      currentToken += char;
      if (char === stringChar && code[i - 1] !== '\\') {
        tokens.push({ text: currentToken, type: errors.has(tokens.length) ? 'error' : 'string' });
        currentToken = '';
        currentType = 'normal';
        inString = false;
      }
      continue;
    }

    if (char === '"' || char === "'" || char === '`') {
      if (currentToken) {
        tokens.push({ text: currentToken, type: currentType });
      }
      currentToken = char;
      inString = true;
      stringChar = char;
      continue;
    }

    if (/[a-zA-Z_$]/.test(char)) {
      currentToken += char;
      continue;
    }

    if (currentToken && /[a-zA-Z_$]/.test(currentToken[0])) {
      let tokenType: HighlightedToken['type'] = 'normal';
      if (KEYWORDS.includes(currentToken)) {
        tokenType = 'keyword';
      } else if (FUNCTIONS.includes(currentToken)) {
        tokenType = 'function';
      }
      tokens.push({ text: currentToken, type: errors.has(tokens.length) ? 'error' : tokenType });
      currentToken = '';
    }

    if (/\d/.test(char)) {
      if (currentToken && /\d/.test(currentToken[0])) {
        currentToken += char;
      } else {
        if (currentToken) {
          tokens.push({ text: currentToken, type: currentType });
        }
        currentToken = char;
        currentType = 'number';
      }
      continue;
    }

    if (currentToken && currentType === 'number') {
      tokens.push({ text: currentToken, type: errors.has(tokens.length) ? 'error' : 'number' });
      currentToken = '';
      currentType = 'normal';
    }

    if (/[+\-*/%=<>!&|^~?:]/.test(char)) {
      if (currentToken) {
        tokens.push({ text: currentToken, type: currentType });
        currentToken = '';
      }
      tokens.push({ text: char, type: errors.has(tokens.length) ? 'error' : 'operator' });
      currentType = 'normal';
      continue;
    }

    if (currentToken) {
      tokens.push({ text: currentToken, type: currentType });
      currentToken = '';
    }

    tokens.push({ text: char, type: errors.has(tokens.length) ? 'error' : 'normal' });
    currentType = 'normal';
  }

  if (currentToken) {
    let tokenType = currentType;
    if (inComment) tokenType = 'comment';
    if (inString) tokenType = 'string';
    if (!inString && !inComment && KEYWORDS.includes(currentToken)) tokenType = 'keyword';
    if (!inString && !inComment && FUNCTIONS.includes(currentToken)) tokenType = 'function';
    tokens.push({ text: currentToken, type: errors.has(tokens.length) ? 'error' : tokenType });
  }

  return tokens;
};
