import { defineConfig, devices } from '@playwright/test';
import fs from 'node:fs';
import path from 'node:path';

function readConfig() {
  const configPath = path.resolve(process.cwd(), 'qa-agent.config.json');
  if (!fs.existsSync(configPath)) {
    return {} as any;
  }
  return JSON.parse(fs.readFileSync(configPath, 'utf-8'));
}

const qaConfig = readConfig();
const baseURL = process.env.QA_BASE_URL || qaConfig?.app?.baseUrl || 'http://127.0.0.1:4173';
const allowedDomains = qaConfig?.safety?.allowedDomains || ['127.0.0.1', 'localhost'];
process.env.QA_BASE_URL = baseURL;
process.env.QA_ALLOWED_DOMAINS = allowedDomains.join(',');

const configuredStorageState = qaConfig?.test?.storageState?.enabled && qaConfig?.test?.storageState?.path
  ? path.resolve(process.cwd(), qaConfig.test.storageState.path)
  : undefined;
const storageState = configuredStorageState && fs.existsSync(configuredStorageState)
  ? configuredStorageState
  : undefined;

const browsers = qaConfig?.test?.browsers?.length ? qaConfig.test.browsers : ['chromium'];
const workers = Number.isInteger(qaConfig?.test?.workers) && qaConfig.test.workers > 0
  ? qaConfig.test.workers
  : undefined;
const projects = browsers.map((browserName: string) => {
  if (browserName === 'firefox') return { name: 'firefox', use: { ...devices['Desktop Firefox'] } };
  if (browserName === 'webkit') return { name: 'webkit', use: { ...devices['Desktop Safari'] } };
  return { name: 'chromium', use: { ...devices['Desktop Chrome'] } };
});

export default defineConfig({
  testDir: './tests/e2e',
  timeout: qaConfig?.test?.defaultWaitMs ? qaConfig.test.defaultWaitMs * 3 : 30000,
  expect: { timeout: qaConfig?.test?.defaultWaitMs || 10000 },
  fullyParallel: true,
  forbidOnly: !!process.env.CI,
  retries: process.env.CI ? 1 : 0,
  workers: process.env.CI ? 2 : workers,
  reporter: [
    ['line'],
    ['html', { outputFolder: 'playwright-report', open: 'never' }],
    ['json', { outputFile: '.qa/results/playwright-results.json' }],
    ['junit', { outputFile: '.qa/results/junit.xml' }]
  ],
  use: {
    baseURL,
    storageState,
    trace: 'retain-on-failure',
    screenshot: 'only-on-failure',
    video: 'retain-on-failure',
    actionTimeout: qaConfig?.test?.defaultWaitMs || 10000,
    navigationTimeout: qaConfig?.test?.defaultWaitMs ? qaConfig.test.defaultWaitMs * 2 : 20000
  },
  projects,
  webServer: qaConfig?.app?.startCommand
    ? {
        command: qaConfig.app.startCommand,
        url: qaConfig?.app?.healthcheckUrl || baseURL,
        reuseExistingServer: qaConfig?.app?.reuseExistingServer ?? !process.env.CI,
        timeout: qaConfig?.app?.timeoutMs || 60000
      }
    : undefined
});
