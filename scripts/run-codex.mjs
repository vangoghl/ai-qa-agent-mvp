import fs from 'node:fs';
import { spawnSync } from 'node:child_process';
import { ensureDir, readConfig, resolveRoot } from './common.mjs';

const config = readConfig();
const promptPath = resolveRoot(config.ai?.codexPrompt || '.qa/prompts/autonomous-qa.md');
const outputPath = resolveRoot('.qa/reports/codex-run.md');
ensureDir(resolveRoot('.qa/reports'));

if (!fs.existsSync(promptPath)) {
  console.error(`Codex prompt not found: ${promptPath}`);
  process.exit(1);
}

const prompt = fs.readFileSync(promptPath, 'utf-8');
const args = [
  'exec',
  '--sandbox', 'workspace-write',
  '--ask-for-approval', 'never',
  '--output-last-message', outputPath,
  prompt
];

const result = spawnSync('codex', args, {
  cwd: resolveRoot('.'),
  stdio: 'inherit',
  env: { ...process.env, APP_ENV: process.env.APP_ENV || 'test' }
});

if (result.error && result.error.code === 'ENOENT') {
  console.error('Codex CLI 未安装或不在 PATH 中。请安装并登录 Codex CLI 后再运行 npm run qa:codex。');
  process.exit(127);
}

process.exit(result.status ?? 1);
