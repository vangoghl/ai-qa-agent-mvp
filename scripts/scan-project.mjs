import fs from 'node:fs';
import path from 'node:path';
import { ensureDir, matchesAny, normalizeRelPath, readConfig, resolveRoot, safeReadSnippet, uniq, walkFiles, writeJson, nowIso } from './common.mjs';

const config = readConfig();
const sourceRoot = resolveRoot(config.sources?.rootDir || '.');
const includePatterns = [...(config.sources?.docs || []), ...(config.sources?.code || [])];
const excludePatterns = config.sources?.exclude || [];
const allFiles = walkFiles(sourceRoot, { exclude: excludePatterns, maxFiles: 8000 });

const routeCandidates = [];
const fileSummaries = [];
const keywordHits = new Map();

const routeRegexes = [
  /href=["'](\/[a-zA-Z0-9_\-/]*)["']/g,
  /to=["'](\/[a-zA-Z0-9_\-/]*)["']/g,
  /path\s*[:=]\s*["'](\/[a-zA-Z0-9_\-/]*)["']/g,
  /route\s*\(\s*["'](\/[a-zA-Z0-9_\-/]*)["']/g,
  /app\.(?:get|post|put|delete|patch)\s*\(\s*["'](\/[a-zA-Z0-9_\-/]*)["']/g
];

const moduleKeywords = ['登录', '注册', '权限', '订单', '下单', '支付', '转账', '提现', '商品', '购物车', '优惠券', '审批', '后台', '用户', '搜索', '筛选', '分页', '退款', '库存', '余额', 'login', 'register', 'auth', 'order', 'checkout', 'payment', 'transfer', 'withdraw', 'product', 'cart', 'coupon', 'approval', 'admin', 'search', 'filter', 'refund', 'inventory', 'balance'];

for (const abs of allFiles) {
  const rel = normalizeRelPath(path.relative(sourceRoot, abs));
  if (includePatterns.length && !matchesAny(rel, includePatterns)) continue;
  const stat = fs.statSync(abs);
  const text = safeReadSnippet(abs);
  const signals = [];

  if (text) {
    for (const regex of routeRegexes) {
      for (const match of text.matchAll(regex)) {
        const route = match[1];
        if (route && !route.includes('//') && !route.includes('.')) routeCandidates.push(route);
      }
    }
    for (const keyword of moduleKeywords) {
      if (text.toLowerCase().includes(keyword.toLowerCase())) {
        signals.push(keyword);
        keywordHits.set(keyword, (keywordHits.get(keyword) || 0) + 1);
      }
    }
  }

  fileSummaries.push({
    path: rel,
    size: stat.size,
    extension: path.extname(rel),
    signals,
    excerpt: text ? text.replace(/\s+/g, ' ').slice(0, 500) : ''
  });
}

const routeFromFiles = [];
for (const file of fileSummaries) {
  const rel = file.path;

  const appPageMatch = rel.match(/^(?:src\/)?app\/(.*\/)?page\.(?:tsx|ts|jsx|js)$/);
  if (appPageMatch) {
    const routePart = (appPageMatch[1] || '')
      .replace(/\/$/, '')
      .replace(/\([^)]*\)\//g, '')
      .replace(/\([^)]*\)$/g, '')
      .replace(/\[[^\]]+\]/g, ':param');
    let route = routePart ? `/${routePart}` : '/';
    route = route.replace(/\/+/g, '/');
    if (!route.includes(':param')) routeFromFiles.push(route);
    continue;
  }

  const pagesPageMatch = rel.match(/^(?:src\/)?pages\/(?!api\/)(.*?)\.(?:tsx|ts|jsx|js)$/);
  if (pagesPageMatch) {
    const page = pagesPageMatch[1];
    if (page.startsWith('_')) continue;
    let route = '/' + page
      .replace(/\/index$/, '')
      .replace(/^index$/, '')
      .replace(/\[[^\]]+\]/g, ':param');
    route = route.replace(/\/+/g, '/');
    if (route === '') route = '/';
    if (!route.includes(':param')) routeFromFiles.push(route);
  }
}

const routes = uniq([...routeCandidates, ...routeFromFiles, '/'])
  .filter((route) => route === '/' || route.startsWith('/'))
  .sort((a, b) => a.localeCompare(b));

const scan = {
  generatedAt: nowIso(),
  project: config.project,
  app: config.app,
  stats: {
    scannedFiles: fileSummaries.length,
    discoveredRoutes: routes.length,
    keywordHitCount: [...keywordHits.entries()].sort((a, b) => b[1] - a[1])
  },
  routes,
  files: fileSummaries
};

ensureDir(resolveRoot('.qa/generated'));
writeJson(resolveRoot('.qa/generated/project-scan.json'), scan);
console.log(`Scan complete: ${fileSummaries.length} files, ${routes.length} route candidates.`);
