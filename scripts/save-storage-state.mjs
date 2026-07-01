import fs from 'node:fs';
import path from 'node:path';
import readline from 'node:readline/promises';
import { chromium } from '@playwright/test';
import { ensureDir, readConfig, resolveRoot } from './common.mjs';

const config = readConfig();
const storageStateConfig = config.test?.storageState || {};
const storageStatePath = resolveRoot(storageStateConfig.path || '.qa/auth/storage-state.json');
const captureUrl = storageStateConfig.captureUrl || config.app?.baseUrl;

if (!captureUrl) {
  throw new Error('Missing app.baseUrl or test.storageState.captureUrl in qa-agent.config.json');
}

ensureDir(path.dirname(storageStatePath));

const rl = readline.createInterface({
  input: process.stdin,
  output: process.stdout
});

console.log('[ai-qa-auth] Opening browser for manual login.');
console.log(`[ai-qa-auth] URL: ${captureUrl}`);
console.log('[ai-qa-auth] Log in with the real test account and test wallet only.');
console.log('[ai-qa-auth] Do not use a production account, do not deposit/withdraw/trade.');

const browser = await chromium.launch({
  headless: false,
  slowMo: 50
});

const context = await browser.newContext({
  baseURL: config.app?.baseUrl,
  viewport: { width: 1365, height: 900 },
  ignoreHTTPSErrors: true
});

const page = await context.newPage();
await page.goto(captureUrl, { waitUntil: 'domcontentloaded' });

await rl.question('\n完成登录并确认页面显示测试账号后，回到这里按 Enter 保存 storageState...');

try {
  await context.storageState({ path: storageStatePath, indexedDB: true });
} catch (error) {
  console.warn('[ai-qa-auth] indexedDB storageState is not supported by this Playwright version, falling back to cookies/localStorage only.');
  await context.storageState({ path: storageStatePath });
}

const saved = JSON.parse(fs.readFileSync(storageStatePath, 'utf-8'));
const cookieCount = Array.isArray(saved.cookies) ? saved.cookies.length : 0;
const originCount = Array.isArray(saved.origins) ? saved.origins.length : 0;

await browser.close();
rl.close();

console.log(`[ai-qa-auth] Saved storageState: ${storageStatePath}`);
console.log(`[ai-qa-auth] Cookies: ${cookieCount}, origins: ${originCount}`);
console.log('[ai-qa-auth] Next: run npm run qa');
