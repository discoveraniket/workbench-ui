import { readdirSync, readFileSync } from 'node:fs';
import { join, relative, resolve } from 'node:path';

const ROOT = resolve(import.meta.dirname, '..');
const errors = [];

function read(relPath) {
  return readFileSync(join(ROOT, relPath), 'utf8');
}

function stripCssComments(css) {
  return css.replace(/\/\*[\s\S]*?\*\//g, '');
}

function walkFiles(dir, predicate) {
  const results = [];
  for (const entry of readdirSync(dir, { withFileTypes: true })) {
    const fullPath = join(dir, entry.name);
    if (entry.isDirectory()) {
      results.push(...walkFiles(fullPath, predicate));
    } else if (predicate(fullPath)) {
      results.push(fullPath);
    }
  }
  return results;
}

// 1. Parse theme.css tokens and @public-token annotations
const themeCss = read('src/styles/theme.css');
const definedThemeTokens = new Set();
const publicThemeTokens = new Set();
const themeLines = themeCss.split(/\r?\n/);

for (let i = 0; i < themeLines.length; i++) {
  const match = themeLines[i].match(/^\s*(--vs-[a-z0-9-]+)\s*:/);
  if (!match) continue;
  const token = match[1];
  definedThemeTokens.add(token);

  const prevLine = i > 0 ? themeLines[i - 1] : '';
  if (
    themeLines[i].includes('@public-token') ||
    prevLine.includes('@public-token')
  ) {
    publicThemeTokens.add(token);
  }
}

// 2 & 3. Check CSS Modules and global.css
const componentCssFiles = walkFiles(join(ROOT, 'src/components'), (p) =>
  p.endsWith('.module.css')
);
const styleFiles = [...componentCssFiles, join(ROOT, 'src/styles/global.css')];
const usedGlobalTokens = new Set();
const rawColorPattern =
  /#[0-9a-fA-F]{3,8}\b|\b(?:rgba?|hsla?|oklch|oklab)\s*\(/g;

for (const absPath of styleFiles) {
  const relPath = relative(ROOT, absPath);
  const raw = readFileSync(absPath, 'utf8');
  const css = stripCssComments(raw);

  const localTokens = new Set();
  if (relPath !== 'src/styles/global.css') {
    for (const m of css.matchAll(/^\s*(--vs-[a-z0-9-]+)\s*:/gm)) {
      localTokens.add(m[1]);
    }
  }

  for (const m of css.matchAll(/var\(\s*(--vs-[a-z0-9-]+)/g)) {
    const token = m[1];
    if (localTokens.has(token)) continue;
    usedGlobalTokens.add(token);
    if (!definedThemeTokens.has(token)) {
      errors.push(`${relPath}: references undefined token ${token}`);
    }
  }

  if (absPath.endsWith('.module.css')) {
    const matches = css.match(rawColorPattern);
    if (matches) {
      errors.push(
        `${relPath}: raw color literal(s) found (${[...new Set(matches)].join(', ')}); use a --vs-* token instead`
      );
    }
  }
}

for (const token of definedThemeTokens) {
  if (!usedGlobalTokens.has(token) && !publicThemeTokens.has(token)) {
    errors.push(
      `src/styles/theme.css: token ${token} is unused in src/ and not annotated with /* @public-token */`
    );
  }
}

// 4. Verify docs/AGENT_USAGE.md covers all value exports and theme tokens
const indexTs = read('src/index.ts');
const agentUsage = read('docs/AGENT_USAGE.md');

for (const block of indexTs.matchAll(/export\s*\{([^}]+)\}\s*from/g)) {
  const entries = block[1]
    .split(',')
    .map((s) => s.trim())
    .filter(Boolean);
  for (const entry of entries) {
    const parts = entry.split(/\s+as\s+/);
    const exportedName = parts[parts.length - 1].trim();
    const wordPattern = new RegExp(`\\b${exportedName}\\b`);
    if (!wordPattern.test(agentUsage)) {
      errors.push(
        `docs/AGENT_USAGE.md: missing public export "${exportedName}" from src/index.ts`
      );
    }
  }
}

for (const token of definedThemeTokens) {
  const tokenPattern = new RegExp(`${token}(?![a-z0-9-])`);
  if (!tokenPattern.test(agentUsage)) {
    errors.push(
      `docs/AGENT_USAGE.md: missing theme token "${token}" from src/styles/theme.css`
    );
  }
}

// 5. Verify no stale pinned GitHub tag in README.md or docs/RELEASING.md
const pkg = JSON.parse(read('package.json'));
const tagPattern = /github:discoveraniket\/workbench-ui#v(\d+\.\d+\.\d+)/g;

for (const docPath of ['README.md', 'docs/RELEASING.md']) {
  const content = read(docPath);
  for (const m of content.matchAll(tagPattern)) {
    if (m[1] !== pkg.version) {
      errors.push(
        `${docPath}: stale version tag #v${m[1]} (package.json is ${pkg.version}); use #v<version> or #v${pkg.version}`
      );
    }
  }
}

if (errors.length > 0) {
  console.error('Repository contract checks failed:\n');
  for (const error of errors) {
    console.error(`  - ${error}`);
  }
  process.exit(1);
}

console.log(
  `Repository contracts OK (${definedThemeTokens.size} tokens, ${componentCssFiles.length} CSS modules checked).`
);
