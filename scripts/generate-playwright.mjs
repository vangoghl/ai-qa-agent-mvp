import { readConfig, readJson, resolveRoot, writeText, ensureDir, slugify, nowIso } from './common.mjs';

const config = readConfig();
const testCases = readJson(resolveRoot('.qa/generated/test-cases.json'));
const outputDir = resolveRoot(config.test?.outputDir || 'tests/e2e/generated');
ensureDir(outputDir);

function indentJson(data) {
  return JSON.stringify(data, null, 2);
}

const generatedAt = nowIso();
const file = `
import { test, expect } from '@playwright/test';
import { assertSafeEnvironment, createRuntimeCollector, runGeneratedStep, runGeneratedAssertion } from '../helpers/runtime';

const generatedAt = ${JSON.stringify(generatedAt)};
const testCases = ${indentJson(testCases.cases || [])} as const;

test.describe('AI generated autonomous QA cases', () => {
  test.beforeEach(async ({ page }) => {
    assertSafeEnvironment();
    await page.addInitScript(() => {
      window.localStorage.setItem('AI_QA_RUN', 'true');
    });
  });

  for (const testCase of testCases) {
    test(testCase.id + ' ' + testCase.name, async ({ page }, testInfo) => {
      test.skip(Boolean((testCase as any).skip), (testCase as any).skipReason || 'Skipped by generated test policy');
      test.skip(
        Boolean((testCase as any).requiresRealMoneyArming) && process.env.REAL_MONEY_TESTING !== 'I_UNDERSTAND',
        '真实资金交易用例需要显式设置 REAL_MONEY_TESTING=I_UNDERSTAND'
      );
      testInfo.annotations.push({ type: 'generatedAt', description: generatedAt });
      testInfo.annotations.push({ type: 'module', description: testCase.module });
      testInfo.annotations.push({ type: 'priority', description: testCase.priority });
      testInfo.annotations.push({ type: 'risk', description: testCase.risk || 'unknown' });

      const collector = createRuntimeCollector(page);
      for (const step of testCase.steps || []) {
        await test.step(String(step.action), async () => {
          await runGeneratedStep(page, step, testCase);
        });
      }
      for (const assertion of testCase.assertions || []) {
        await test.step('assert:' + String(assertion.type), async () => {
          await runGeneratedAssertion(page, assertion, testCase);
        });
      }
      const qualityWarnings = collector.qualityWarnings();
      if (qualityWarnings.length > 0) {
        testInfo.annotations.push({
          type: 'console_quality_warning',
          description: qualityWarnings.slice(0, 5).join('\\n---\\n').slice(0, 2000)
        });
        await testInfo.attach('console-quality-warnings.json', {
          body: JSON.stringify(qualityWarnings, null, 2),
          contentType: 'application/json'
        });
      }
      collector.assertNoFatalErrors();
    });
  }
});
`;

writeText(`${outputDir}/ai-generated.spec.ts`, file.trimStart());
console.log(`Playwright spec generated: ${outputDir}/ai-generated.spec.ts`);
