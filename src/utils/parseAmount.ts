export const currencyFormatter = new Intl.NumberFormat("zh-CN", {
  minimumFractionDigits: 2,
  maximumFractionDigits: 2
});

export const dateFormatter = new Intl.DateTimeFormat("zh-CN", {
  year: "numeric",
  month: "long",
  day: "numeric",
  weekday: "long"
});

export const timeFormatter = new Intl.DateTimeFormat("zh-CN", {
  hour: "2-digit",
  minute: "2-digit",
  hour12: false
});

export function parseAmountExpression(expression: string): number | null {
  const input = expression.replace(/\s+/g, "");
  if (!input || input.length > 128 || /[^0-9+\-*/.]/.test(input)) {
    return null;
  }

  const tokens: Array<number | string> = [];
  let position = 0;
  while (position < input.length) {
    const character = input[position];
    if ("+-*/".includes(character)) {
      tokens.push(character);
      position += 1;
      continue;
    }

    const number = input.slice(position).match(/^(?:\d+(?:\.\d*)?|\.\d+)/);
    if (!number) {
      return null;
    }
    tokens.push(Number(number[0]));
    position += number[0].length;
  }

  let tokenIndex = 0;

  function parsePrimary(): number {
    const token = tokens[tokenIndex];
    if (typeof token === "number") {
      tokenIndex += 1;
      return token;
    }
    return NaN;
  }

  function parseUnary(): number {
    const token = tokens[tokenIndex];
    if (token === "+" || token === "-") {
      tokenIndex += 1;
      const value = parseUnary();
      return token === "-" ? -value : value;
    }
    return parsePrimary();
  }

  function parseTerm(): number {
    let value = parseUnary();
    while (tokens[tokenIndex] === "*" || tokens[tokenIndex] === "/") {
      const operator = tokens[tokenIndex];
      tokenIndex += 1;
      const nextValue = parseUnary();
      value = operator === "*" ? value * nextValue : value / nextValue;
    }
    return value;
  }

  function parseExpression(): number {
    let value = parseTerm();
    while (tokens[tokenIndex] === "+" || tokens[tokenIndex] === "-") {
      const operator = tokens[tokenIndex];
      tokenIndex += 1;
      const nextValue = parseTerm();
      value = operator === "+" ? value + nextValue : value - nextValue;
    }
    return value;
  }

  const result = parseExpression();
  return tokenIndex === tokens.length && Number.isFinite(result) ? result : null;
}

export function sanitizeAmountInput(
  raw: string,
  cursor: number | null
): { value: string; cursor: number | null } {
  const sanitizedValue = raw.replace(/[^0-9+\-*/.\s]/g, "");
  if (sanitizedValue === raw || cursor === null) {
    return { value: sanitizedValue, cursor };
  }
  const sanitizedCursor = raw
    .slice(0, cursor)
    .replace(/[^0-9+\-*/.\s]/g, "").length;
  return { value: sanitizedValue, cursor: sanitizedCursor };
}
