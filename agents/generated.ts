/**
 * AI-powered Playwright test generator — loop-based exploration
 * Exports `generateTest(input)` for use by other scripts in this project.
 *
 * Architecture:
 *   branchQueue: list of (path, description) — each branch replays from root URL
 *   Outer loop: pop branch → restore state → inner loop
 *   Inner loop: screenshot → LLM decides next action + discovers new branches → execute → repeat
 *   Termination: LLM declares branch complete OR max observations reached
 *   Code gen: all text observations + key screenshots → LLM → .spec.ts
 */

import { chromium, type Page } from 'playwright';
import { spawnSync } from 'child_process';
import OpenAI from 'openai';
import * as fs from 'fs';
import * as path from 'path';
import { fileURLToPath } from 'url';
import 'dotenv/config';

// ── Project config ───────────────────────────────────────────────────────────

const rootDir = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..');

function resolveRoot(...parts: string[]): string {
  return path.resolve(rootDir, ...parts);
}

function readConfig(): any {
  return JSON.parse(fs.readFileSync(resolveRoot('qa-agent.config.json'), 'utf-8'));
}

// ── LLM ──────────────────────────────────────────────────────────────────────

const client = new OpenAI({
  baseURL: process.env.MIDSCENE_MODEL_BASE_URL,
  apiKey: process.env.MIDSCENE_MODEL_API_KEY,
});
const MODEL = process.env.MIDSCENE_MODEL_NAME!;

async function callLLM(messages: OpenAI.ChatCompletionMessageParam[]): Promise<string> {
  const res = await client.chat.completions.create({ model: MODEL, messages, max_tokens: 16384 });
  return res.choices[0].message.content ?? '';
}

// ── Types ─────────────────────────────────────────────────────────────────────

interface Action {
  type: 'fill' | 'click' | 'press' | 'wait';
  selector?: string;
  value?: string;
  description: string;
  waitMs?: number;
}

interface Branch {
  id: string;
  description: string;
  path: Action[];   // replay this from root URL to reach branch start
  reason: string;
}

interface Observation {
  id: string;
  branchId: string;
  step: number;
  llmObservation: string;  // LLM's text description of what it saw
  screenshot: string;      // base64 JPEG
  url: string;
  actionTaken?: string;    // description of action that led to this state
  isKeyState: boolean;     // first or last of branch → included in code gen screenshots
}

interface StepDecision {
  observation: string;
  nextAction: Action | null;
  newBranches: Array<{ description: string; triggerAction: Action; reason: string }>;
  branchComplete: boolean;
}

// ── Playwright helpers ────────────────────────────────────────────────────────

async function takeScreenshot(page: Page): Promise<string> {
  return (await page.screenshot({ type: 'jpeg', quality: 75 })).toString('base64');
}

async function executeAction(page: Page, action: Action): Promise<void> {
  switch (action.type) {
    case 'fill':
      if (action.selector) await page.fill(action.selector, action.value ?? '', { timeout: 6000 });
      break;
    case 'click':
      if (action.selector) await page.click(action.selector, { timeout: 6000 });
      break;
    case 'press':
      if (action.selector && action.value) await page.press(action.selector, action.value, { timeout: 6000 });
      break;
    case 'wait':
      await page.waitForTimeout(action.waitMs ?? 1500);
      break;
  }
  await page.waitForTimeout(action.waitMs ?? 1000);
}

// Restore browser to the state at the end of `pathActions` starting from `url`
async function restoreState(page: Page, url: string, pathActions: Action[]): Promise<void> {
  await page.goto(url, { waitUntil: 'load', timeout: 30000 });
  await page.waitForTimeout(2000);
  for (const action of pathActions) {
    try { await executeAction(page, action); } catch { /* best effort */ }
  }
}

// ── Utilities ─────────────────────────────────────────────────────────────────

function parseInput(text: string, fallbackUrl?: string): { url: string; goal: string } {
  const match = text.match(/https?:\/\/[^\s。，、！一-龥]+/);
  const url = match ? match[0].replace(/[.,。，！!]+$/, '') : (fallbackUrl ?? '');
  return { url, goal: text };
}

function assertAllowedDomain(url: string, config: any): void {
  const allowedDomains: string[] = config?.safety?.allowedDomains ?? [];
  if (config?.safety?.forbidProduction === false) return;
  if (allowedDomains.length === 0) return;
  const hostname = new URL(url).hostname;
  if (!allowedDomains.includes(hostname)) {
    throw new Error(
      `Safety guard: ${hostname} 不在 qa-agent.config.json 的 safety.allowedDomains 中 (${allowedDomains.join(', ')})`,
    );
  }
}

function extractJSON(text: string): any {
  const block = text.match(/```(?:json)?\n?([\s\S]*?)\n?```/);
  const jsonStr = block ? block[1] : text.match(/\{[\s\S]*\}/)?.[0] ?? text;
  return JSON.parse(jsonStr.trim());
}

// ── Step decision ─────────────────────────────────────────────────────────────

async function decideNextStep(
  screenshot: string,
  currentUrl: string,
  goal: string,
  currentPath: Action[],
  observationsSummary: string,
  pendingBranchesSummary: string,
): Promise<StepDecision> {
  const pathDesc = currentPath.length > 0
    ? currentPath.map((a, i) => `${i + 1}. ${a.description}`).join(' → ')
    : '(initial state, no actions taken yet)';

  const messages: OpenAI.ChatCompletionMessageParam[] = [
    {
      role: 'system',
      content: `You are a QA engineer exploring a web feature to discover ALL UI states for comprehensive test generation. You must NOT stop until you've seen every meaningful UI state this feature can be in.

Each turn, given a screenshot of the current page:
1. Describe exactly what you see (UI elements, dynamic content, state)
2. Choose ONE next action to explore further, OR declare this path complete
3. List any branch points visible on screen that deserve separate exploration

Return ONLY valid JSON — no markdown, no prose:
{
  "observation": "precise description of UI state: what elements are visible, their state, any dynamic content shown",
  "nextAction": {
    "type": "fill | click | press | wait",
    "selector": "CSS selector — prefer [placeholder='...'], [name='...'], #id, input[type='search']",
    "value": "text to fill or key like 'Enter' (omit for click/wait)",
    "description": "one-line description of what this action does",
    "waitMs": 1500
  },
  "newBranches": [
    {
      "description": "what distinct UI state/flow this branch tests",
      "triggerAction": { "type": "...", "selector": "...", "value": "...", "description": "...", "waitMs": 1000 },
      "reason": "why testing this separately adds value"
    }
  ],
  "branchComplete": false
}

Rules:
- Set nextAction=null AND branchComplete=true only when you've fully explored this path with no more meaningful states to visit
- newBranches are alternative actions FROM THE CURRENT STATE that you'll save for later
- Do NOT repeat an action already listed in the current path
- Prefer specific selectors over generic ones`,
    },
    {
      role: 'user',
      content: [
        { type: 'image_url', image_url: { url: `data:image/jpeg;base64,${screenshot}` } },
        {
          type: 'text',
          text: `Testing goal: ${goal}
Current URL: ${currentUrl}

Actions taken so far on this branch:
${pathDesc}

All UI states explored so far (${observationsSummary.split('\n').length} total):
${observationsSummary || '(none yet)'}

Branches queued for later:
${pendingBranchesSummary || '(none)'}

What next?`,
        },
      ],
    },
  ];

  try {
    const raw = await callLLM(messages);
    return extractJSON(raw);
  } catch {
    return { observation: 'JSON parse failed', nextAction: null, newBranches: [], branchComplete: true };
  }
}

// ── Code generation ───────────────────────────────────────────────────────────

async function generateTestCode(observations: Observation[], goal: string, url: string): Promise<string> {
  const textLog = observations
    .map((o, i) =>
      `[${i + 1}] Branch=${o.branchId} Step=${o.step} URL=${o.url}\n` +
      `     Via: ${o.actionTaken ?? 'initial navigation'}\n` +
      `     Observed: ${o.llmObservation}`,
    )
    .join('\n');

  // Key screenshots: first + last observation per branch
  const byBranch = new Map<string, Observation[]>();
  for (const o of observations) {
    if (!byBranch.has(o.branchId)) byBranch.set(o.branchId, []);
    byBranch.get(o.branchId)!.push(o);
  }
  const keyScreenshots: Observation[] = [];
  for (const [, obs] of byBranch) {
    keyScreenshots.push(obs[0]);
    if (obs.length > 1) keyScreenshots.push(obs[obs.length - 1]);
  }

  const content: OpenAI.ChatCompletionContentPart[] = [
    {
      type: 'text',
      text: `Testing goal: ${goal}
URL: ${url}

=== Complete exploration log (${observations.length} states across ${byBranch.size} branches) ===
${textLog}

=== Key screenshots (${keyScreenshots.length} representative states) ===`,
    },
  ];

  for (const obs of keyScreenshots) {
    content.push({
      type: 'text',
      text: `\n[${obs.id}] Branch=${obs.branchId} Step=${obs.step} | ${obs.actionTaken ?? 'initial'}\n${obs.llmObservation.slice(0, 120)}`,
    });
    content.push({ type: 'image_url', image_url: { url: `data:image/jpeg;base64,${obs.screenshot}` } });
  }

  content.push({
    type: 'text',
    text: `
Generate a COMPREHENSIVE Playwright TypeScript test file that covers EVERY distinct flow and UI state observed above.

Requirements:
- import { test, expect } from '@playwright/test'
- page.goto('${url}') as the starting point
- Each branch / distinct user flow = one test() case with a descriptive name
- Prefer getByRole(), getByPlaceholder(), getByLabel(), getByText() over raw CSS selectors
- Assertions must reflect what was ACTUALLY observed (specific text, URLs, element counts)
- Realistic test data (no empty strings, no "test")
- test.beforeEach() with goto + waitForLoadState('load')
- No test should be a copy of another — each should cover a distinct scenario

Return ONLY TypeScript code. No markdown fences. Start with the import line.`,
  });

  const messages: OpenAI.ChatCompletionMessageParam[] = [
    {
      role: 'system',
      content: 'You are an expert Playwright test engineer. Return ONLY TypeScript code starting with import.',
    },
    { role: 'user', content },
  ];

  const raw = await callLLM(messages);
  return raw.replace(/^```(?:typescript|ts)?\n?/m, '').replace(/\n?```\s*$/m, '').trim();
}

// ── Validation & fix loop ─────────────────────────────────────────────────────

interface TestFailure { testName: string; error: string }

function runTests(file: string): { passed: boolean; total: number; passCount: number; failures: TestFailure[] } {
  const result = spawnSync(
    process.execPath,
    [resolveRoot('node_modules/.bin/playwright'), 'test', file, '--reporter=json', '--workers=1'],
    { encoding: 'utf-8', cwd: resolveRoot('.'), timeout: 300000 },
  );

  let json: any;
  try {
    json = JSON.parse(result.stdout);
  } catch {
    const msg = (result.stderr || result.stdout || 'playwright failed to start').slice(0, 400);
    return { passed: false, total: 0, passCount: 0, failures: [{ testName: 'runner', error: msg }] };
  }

  const failures: TestFailure[] = [];
  function walk(suite: any) {
    for (const spec of (suite.specs ?? [])) {
      for (const test of (spec.tests ?? [])) {
        const bad = (test.results ?? []).find((r: any) => r.status !== 'passed' && r.status !== 'skipped');
        if (bad) failures.push({ testName: spec.title, error: bad.error?.message?.slice(0, 300) ?? bad.status });
      }
    }
    for (const sub of (suite.suites ?? [])) walk(sub);
  }
  for (const suite of (json.suites ?? [])) walk(suite);

  const total = json.stats?.total ?? 0;
  return { passed: result.status === 0 && failures.length === 0, total, passCount: total - failures.length, failures };
}

async function fixTestCode(code: string, failures: TestFailure[], url: string): Promise<string> {
  const failureSummary = failures.map(f => `• "${f.testName}"\n  Error: ${f.error}`).join('\n\n');

  const messages: OpenAI.ChatCompletionMessageParam[] = [
    {
      role: 'system',
      content: 'You are a Playwright test engineer fixing failing tests. Return ONLY the complete fixed TypeScript code. No markdown.',
    },
    {
      role: 'user',
      content: `Fix the failing tests in this Playwright test file. Target URL: ${url}

CURRENT CODE:
${code}

FAILURES (${failures.length}):
${failureSummary}

Fix rules:
- Keep passing tests EXACTLY as-is — do NOT touch them
- Replace locator-not-found selectors with more robust ones: getByText() with partial match, getByRole(), or simpler CSS
- Loosen assertions that fail due to dynamic content: use regex or .toContain() instead of exact match
- Replace waitForLoadState('networkidle') with waitForLoadState('load') everywhere
- Add await page.waitForTimeout(1000) before an assertion if timing is likely the issue
- Remove a test only if it tests a feature that genuinely does not exist on the page
- Do NOT change the import statement or test.describe structure

Return the complete fixed TypeScript file starting with import.`,
    },
  ];

  const raw = await callLLM(messages);
  return raw.replace(/^```(?:typescript|ts)?\n?/m, '').replace(/\n?```\s*$/m, '').trim();
}

async function validateAndFix(code: string, outFile: string, url: string, maxRetries = 3): Promise<string> {
  let current = code;

  for (let attempt = 1; attempt <= maxRetries + 1; attempt++) {
    fs.writeFileSync(outFile, current, 'utf-8');
    const label = attempt === 1 ? 'initial run' : `fix attempt ${attempt - 1}/${maxRetries}`;
    console.log(`\n🧪  Running tests (${label})...`);

    const { passed, total, passCount, failures } = runTests(outFile);

    if (total === 0) {
      console.log('    ⚠️  No tests collected — possible syntax error');
    } else {
      console.log(`    ${passCount}/${total} passed`);
      failures.forEach(f => console.log(`    ✗ "${f.testName}"\n      ${f.error.slice(0, 120)}`));
    }

    if (passed) {
      console.log(`    ✅ All ${total} tests pass!`);
      return current;
    }

    if (attempt > maxRetries) break;
    console.log(`\n    🔧 Fixing ${failures.length} failure(s)...`);
    current = await fixTestCode(current, failures.length > 0 ? failures : [{ testName: 'runner', error: 'no tests collected' }], url);
  }

  console.log(`\n    ⚠️  Some tests still failing after ${maxRetries} fix attempt(s) — review manually`);
  return current;
}

// ── Main ──────────────────────────────────────────────────────────────────────

export interface GenerateTestResult {
  file: string;
  code: string;
  observationCount: number;
  branchCount: number;
}

export async function generateTest(input: string): Promise<GenerateTestResult> {
  const config = readConfig();
  const { url, goal } = parseInput(input, config?.app?.baseUrl);
  if (!url) throw new Error('No URL found in input, and qa-agent.config.json has no app.baseUrl configured.');
  assertAllowedDomain(url, config);

  const MAX_OBSERVATIONS = 25;
  const MAX_QUEUE = 8;

  console.log('\n🤖  AI Test Generator — Loop Exploration');
  console.log(`📋  Goal : ${goal}`);
  console.log(`🌐  URL  : ${url}\n`);

  const browser = await chromium.launch({ headless: Boolean(process.env.CI) });

  const storageStateConfig = config?.test?.storageState;
  const authFile = storageStateConfig?.enabled && storageStateConfig?.path
    ? resolveRoot(storageStateConfig.path)
    : undefined;
  const storageState = authFile && fs.existsSync(authFile) ? authFile : undefined;
  if (storageState) console.log(`🔑  Using auth: ${authFile}`);

  try {
    const context = await browser.newContext({ storageState, viewport: { width: 1280, height: 768 } });
    const page = await context.newPage();

    const observations: Observation[] = [];
    const branchQueue: Branch[] = [
      { id: 'main', description: 'Main exploration path', path: [], reason: 'starting point' },
    ];
    let obsCounter = 0;
    let branchCounter = 0;

    // ── Outer loop: consume branch queue ────────────────────────────────────
    while (branchQueue.length > 0 && observations.length < MAX_OBSERVATIONS) {
      const branch = branchQueue.shift()!;
      console.log(`\n🔍  Branch [${branch.id}]: "${branch.description}"`);
      if (branch.path.length > 0) {
        console.log(`    Replay: ${branch.path.map(a => a.description).join(' → ')}`);
      }

      try {
        await restoreState(page, url, branch.path);
      } catch (err: any) {
        console.log(`    ⚠️  Could not restore: ${err.message} — skipping`);
        continue;
      }

      // currentPath tracks the full action history within this branch
      const currentPath: Action[] = [...branch.path];
      let stepInBranch = 0;
      const branchStartIndex = observations.length;

      // ── Inner loop: explore this branch step by step ─────────────────────
      while (observations.length < MAX_OBSERVATIONS) {
        stepInBranch++;
        obsCounter++;

        const screenshot = await takeScreenshot(page);
        const currentUrl = page.url();

        const observationsSummary = observations
          .map(o => `  [${o.id}] ${o.branchId}/s${o.step}: ${o.llmObservation.slice(0, 70)} (${o.url})`)
          .join('\n');

        const pendingBranchesSummary = branchQueue
          .map((b, i) => `  [${i + 1}] "${b.description}" — ${b.reason}`)
          .join('\n');

        const decision = await decideNextStep(
          screenshot,
          currentUrl,
          goal,
          currentPath,
          observationsSummary,
          pendingBranchesSummary,
        );

        // Record observation
        observations.push({
          id: `obs${obsCounter}`,
          branchId: branch.id,
          step: stepInBranch,
          llmObservation: decision.observation,
          screenshot,
          url: currentUrl,
          actionTaken: currentPath.length > branch.path.length
            ? currentPath[currentPath.length - 1].description
            : undefined,
          isKeyState: false,
        });

        console.log(`    [s${stepInBranch}] ${decision.observation.slice(0, 100)}`);

        // Register new branches (from the CURRENT state, before taking next action)
        for (const nb of decision.newBranches ?? []) {
          if (branchQueue.length < MAX_QUEUE) {
            branchCounter++;
            const newBranch: Branch = {
              id: `b${branchCounter}`,
              description: nb.description,
              path: [...currentPath, nb.triggerAction],
              reason: nb.reason,
            };
            branchQueue.push(newBranch);
            console.log(`    + Queued branch [b${branchCounter}]: "${nb.description}"`);
          }
        }

        if (decision.branchComplete || !decision.nextAction) {
          console.log(`    ✅ Branch [${branch.id}] complete (${stepInBranch} steps)`);
          break;
        }

        // Execute next action
        console.log(`    ▶  ${decision.nextAction.description}`);
        try {
          await executeAction(page, decision.nextAction);
          currentPath.push(decision.nextAction);
        } catch (err: any) {
          console.log(`    ⚠️  Action failed: ${err.message}`);
          break;
        }
      }

      // Mark first and last observation of this branch as key states
      const branchObs = observations.slice(branchStartIndex);
      if (branchObs.length > 0) {
        branchObs[0].isKeyState = true;
        branchObs[branchObs.length - 1].isKeyState = true;
      }
    }

    const branchCount = new Set(observations.map(o => o.branchId)).size;
    console.log(`\n📊  Exploration complete`);
    console.log(`    ${observations.length} states observed across ${branchCount} branches`);
    if (branchQueue.length > 0) {
      console.log(`    ${branchQueue.length} branches not explored (hit max ${MAX_OBSERVATIONS} observations)`);
    }

    // ── Generate test code ───────────────────────────────────────────────────
    console.log('\n✍️   Generating test code...');
    const rawCode = await generateTestCode(observations, goal, url);

    // ── Save path ─────────────────────────────────────────────────────────────
    const outDir = resolveRoot(config?.test?.outputDir || 'tests/e2e/generated');
    fs.mkdirSync(outDir, { recursive: true });

    const domain = new URL(url).hostname.replace(/\./g, '-');
    const desc = goal
      .replace(/https?:\/\/\S+/g, '')
      .trim()
      .replace(/[^a-zA-Z0-9一-龥]+/g, '_')
      .replace(/^_+|_+$/g, '')
      .slice(0, 30) || 'test';
    const slug = `${domain}_${desc}`;
    const outFile = path.join(outDir, `${slug}.spec.ts`);

    // ── Validate and iteratively fix ─────────────────────────────────────────
    const code = await validateAndFix(rawCode, outFile, url);

    const lineCount = code.split('\n').length;
    console.log(`\n✅  Done!`);
    console.log(`📄  ${outFile}  (${lineCount} lines)`);
    console.log('\n─── Preview ───────────────────────────────────────────────');
    console.log(code.split('\n').slice(0, 40).join('\n'));
    if (lineCount > 40) console.log(`    ... (${lineCount - 40} more lines)`);
    console.log('──────────────────────────────────────────────────────────\n');

    return { file: outFile, code, observationCount: observations.length, branchCount };
  } finally {
    await browser.close();
  }
}
