// Loads the shared CodeXa .env — one file in the folder that holds every CodeXa site — so all
// sites can run from the same values locally.
// It only fills variables that are still unset: values from the hosting provider or from a
// site's own .env always win. Called at the top of next.config.js, before anything reads
// process.env. On a host without that folder (e.g. Vercel) it does nothing.
const fs = require("fs");
const path = require("path");

// dotenv-style line: KEY=value, 'single', "double" (\n escapes) or `back` quoted, # comments
const LINE = /(?:^|^)\s*(?:export\s+)?([\w.-]+)(?:\s*=\s*?|:\s+?)(\s*'(?:\\'|[^'])*'|\s*"(?:\\"|[^"])*"|\s*`(?:\\`|[^`])*`|[^#\r\n]+)?\s*(?:#.*)?(?:$|$)/gm;

function parse(src) {
  const out = {};
  const lines = src.replace(/\r\n?/g, "\n");
  let m;
  while ((m = LINE.exec(lines)) !== null) {
    const key = m[1];
    let value = (m[2] || "").trim();
    const q = value[0];
    value = value.replace(/^(['"`])([\s\S]*)\1$/, "$2");
    if (q === '"') value = value.replace(/\\n/g, "\n").replace(/\\r/g, "\r");
    out[key] = value;
  }
  return out;
}

module.exports = function loadSharedEnv(dir) {
  const file = path.join(dir, ".env");
  let src;
  try {
    src = fs.readFileSync(file, "utf8");
  } catch {
    return;
  }
  const vars = parse(src);
  for (const [k, v] of Object.entries(vars)) {
    if (process.env[k] === undefined) process.env[k] = v;
  }
};
