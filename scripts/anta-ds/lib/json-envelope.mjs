export const API_VERSION = "1.0";
export const PACKAGE_NAME = "anta-ds";
export const TOOL_VERSION = "1.0.0";

export function okEnvelope(type, data, extraMeta = {}) {
  return {
    apiVersion: API_VERSION,
    type,
    package: PACKAGE_NAME,
    data,
    meta: {
      version: TOOL_VERSION,
      ...extraMeta
    }
  };
}

export function errorEnvelope(code, error, suggestions = []) {
  const payload = {
    apiVersion: API_VERSION,
    type: "error",
    package: PACKAGE_NAME,
    error,
    code,
    meta: {
      version: TOOL_VERSION
    }
  };
  if (suggestions.length > 0) {
    payload.suggestions = suggestions;
  }
  return payload;
}

export function printJson(payload) {
  process.stdout.write(`${JSON.stringify(payload, null, 2)}\n`);
}

export function parseArgs(argv) {
  const positional = [];
  const flags = {};

  for (let i = 0; i < argv.length; i += 1) {
    const token = argv[i];
    if (token === "--") {
      positional.push(...argv.slice(i + 1));
      break;
    }
    if (token.startsWith("--")) {
      const eqIdx = token.indexOf("=");
      if (eqIdx !== -1) {
        const key = token.slice(2, eqIdx);
        flags[key] = token.slice(eqIdx + 1);
      } else {
        const key = token.slice(2);
        const next = argv[i + 1];
        if (next !== undefined && !next.startsWith("--")) {
          flags[key] = next;
          i += 1;
        } else {
          flags[key] = true;
        }
      }
      continue;
    }
    positional.push(token);
  }

  return {
    command: positional[0] ?? "",
    args: positional.slice(1),
    flags
  };
}
