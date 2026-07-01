import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';
import { spawnSync } from 'node:child_process';

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);
export const rootDir = path.resolve(__dirname, '..');

export function resolveRoot(...parts) {
  return path.resolve(rootDir, ...parts);
}

export function ensureDir(dir) {
  fs.mkdirSync(dir, { recursive: true });
}

export function readJson(filePath, fallback = null) {
  try {
    return JSON.parse(fs.readFileSync(filePath, 'utf-8'));
  } catch (error) {
    if (fallback !== null) return fallback;
    throw error;
  }
}

export function writeJson(filePath, data) {
  ensureDir(path.dirname(filePath));
  fs.writeFileSync(filePath, JSON.stringify(data, null, 2) + '\n', 'utf-8');
}

export function writeText(filePath, data) {
  ensureDir(path.dirname(filePath));
  fs.writeFileSync(filePath, data, 'utf-8');
}

export function readConfig() {
  return readJson(resolveRoot('qa-agent.config.json'));
}

export function runCommand(command, options = {}) {
  const result = spawnSync(command, {
    cwd: options.cwd || rootDir,
    shell: true,
    stdio: options.stdio || 'inherit',
    env: { ...process.env, ...(options.env || {}) }
  });
  if (result.status !== 0) {
    const error = new Error(`Command failed: ${command}`);
    error.status = result.status;
    throw error;
  }
  return result;
}

export function normalizeRelPath(filePath) {
  return filePath.split(path.sep).join('/');
}

function escapeRegexChar(ch) {
  return /[.+^${}()|[\]\\]/.test(ch) ? `\\${ch}` : ch;
}

export function globToRegExp(glob) {
  let out = '^';
  const normalized = normalizeRelPath(glob);
  for (let i = 0; i < normalized.length; i++) {
    const ch = normalized[i];
    if (ch === '*') {
      const next = normalized[i + 1];
      const afterNext = normalized[i + 2];
      if (next === '*') {
        if (afterNext === '/') {
          out += '(?:.*\/)?';
          i += 2;
        } else {
          out += '.*';
          i += 1;
        }
      } else {
        out += '[^/]*';
      }
    } else if (ch === '?') {
      out += '[^/]';
    } else {
      out += escapeRegexChar(ch);
    }
  }
  out += '$';
  return new RegExp(out);
}

export function matchesAny(relPath, patterns = []) {
  const normalized = normalizeRelPath(relPath);
  return patterns.some((pattern) => globToRegExp(pattern).test(normalized));
}

export function walkFiles(dir, options = {}) {
  const files = [];
  const root = dir;
  const exclude = options.exclude || [];
  const maxFiles = options.maxFiles || 5000;

  function walk(current) {
    if (files.length >= maxFiles) return;
    if (!fs.existsSync(current)) return;
    const entries = fs.readdirSync(current, { withFileTypes: true });
    for (const entry of entries) {
      const abs = path.join(current, entry.name);
      const rel = normalizeRelPath(path.relative(root, abs));
      if (!rel || matchesAny(rel, exclude)) continue;
      if (entry.isDirectory()) {
        walk(abs);
      } else if (entry.isFile()) {
        files.push(abs);
      }
    }
  }

  walk(dir);
  return files;
}

export function isProbablyText(filePath) {
  const ext = path.extname(filePath).toLowerCase();
  const textExts = new Set(['.js', '.jsx', '.ts', '.tsx', '.mjs', '.cjs', '.json', '.md', '.txt', '.html', '.css', '.scss', '.yml', '.yaml', '.toml', '.env', '.py', '.rb', '.go', '.java', '.kt', '.php', '.rs', '.sql']);
  return textExts.has(ext);
}

export function safeReadSnippet(filePath, maxBytes = 40000) {
  if (!isProbablyText(filePath)) return '';
  const stat = fs.statSync(filePath);
  if (stat.size > maxBytes * 4) return '';
  const buffer = fs.readFileSync(filePath);
  return buffer.toString('utf-8').slice(0, maxBytes);
}

export function uniq(values) {
  return [...new Set(values.filter(Boolean))];
}

export function slugify(input) {
  return String(input)
    .toLowerCase()
    .replace(/[^a-z0-9\u4e00-\u9fa5]+/gi, '-')
    .replace(/^-+|-+$/g, '')
    .slice(0, 80) || 'case';
}

export function nowIso() {
  return new Date().toISOString();
}
