import { readConfig, runCommand } from './common.mjs';

const config = readConfig();
const args = new Set(process.argv.slice(2));
const skipTest = args.has('--skip-test');
const onlyGenerate = args.has('--only-generate');

const env = {
  QA_BASE_URL: config.app?.baseUrl || '',
  QA_ALLOWED_DOMAINS: (config.safety?.allowedDomains || []).join(','),
  APP_ENV: process.env.APP_ENV || 'test'
};

const steps = [
  ['scan project', 'node scripts/scan-project.mjs'],
  ['discover features', 'node scripts/discover-features.mjs'],
  ['generate test cases', 'node scripts/generate-cases.mjs'],
  ['generate Playwright specs', 'node scripts/generate-playwright.mjs']
];

for (const [name, command] of steps) {
  console.log(`\n[ai-qa] ${name}`);
  runCommand(command, { env });
}

if (!skipTest && !onlyGenerate) {
  console.log('\n[ai-qa] run Playwright tests');
  try {
    runCommand('npx playwright test', { env });
  } catch (error) {
    console.error('[ai-qa] Playwright tests failed. Continuing to report generation.');
  }

  console.log('\n[ai-qa] generate report');
  runCommand('node scripts/report-from-playwright.mjs', { env });
} else {
  console.log('\n[ai-qa] skipped test execution');
}
