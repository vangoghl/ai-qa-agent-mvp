import fs from 'node:fs';
import path from 'node:path';
import { ensureDir, readConfig, readJson, resolveRoot, writeJson, writeText, nowIso } from './common.mjs';

const config = readConfig();
const reportDir = resolveRoot(config.report?.outputDir || '.qa/reports');
const issueDir = resolveRoot(config.issue?.outputDir || '.qa/reports/issues');
ensureDir(reportDir);
ensureDir(issueDir);
for (const entry of fs.readdirSync(issueDir, { withFileTypes: true })) {
  if (entry.isFile() && entry.name.endsWith('.md')) {
    fs.unlinkSync(path.join(issueDir, entry.name));
  }
}

const resultPath = resolveRoot('.qa/results/playwright-results.json');
const casesPath = resolveRoot('.qa/generated/test-cases.json');
const cases = fs.existsSync(casesPath) ? readJson(casesPath).cases || [] : [];

function flattenSpecs(suites = [], list = []) {
  for (const suite of suites) {
    for (const spec of suite.specs || []) {
      for (const test of spec.tests || []) {
        const results = test.results || [];
        const last = results[results.length - 1] || {};
        list.push({
          title: spec.title,
          file: spec.file,
          line: spec.line,
          outcome: test.outcome || (spec.ok ? 'expected' : 'unexpected'),
          status: last.status || 'unknown',
          duration: results.reduce((sum, item) => sum + (item.duration || 0), 0),
          errors: results.flatMap((item) => item.errors || []),
          annotations: test.annotations || [],
          attachments: results.flatMap((item) => item.attachments || [])
        });
      }
    }
    flattenSpecs(suite.suites || [], list);
  }
  return list;
}

function classifyFailure(item) {
  if (item.outcome === 'flaky') return 'flaky';

  const text = JSON.stringify(item.errors || []).toLowerCase();
  if (/production|allowed domain|forbid|禁止|safety/.test(text)) return 'environment_issue';
  if (/react error|hydration|application error|client-side exception|failed to load resource.*404|status of 404|not found/.test(text)) return 'business_bug';
  if (/net::|econn|healthcheck|connection refused|connection reset|server unavailable|service unavailable|status of 5\d\d/.test(text)) return 'environment_issue';
  if (/account|credential|seed|fixture|test data|测试数据|账号|密码|余额不足|库存不足/.test(text)) return 'test_data_issue';
  if (/timeout|waiting for|locator|strict mode|element|not visible|not found/.test(text)) return 'test_script_bug';
  if (/expect|assert|to contain|to be|received|expected/.test(text)) return 'business_bug';
  return 'unclear_requirement';
}

function issueMarkdown(item, classification) {
  const caseId = (item.title.match(/TC_AUTO_\d+/) || ['UNKNOWN'])[0];
  const errorText = (item.errors || []).map((error) => error.message || String(error)).join('\n\n').slice(0, 4000);
  return `# [AI QA][${classification}] ${item.title}\n\n` +
    `## 失败分类\n\n${classification}\n\n` +
    `## 关联用例\n\n${caseId}\n\n` +
    `## 文件位置\n\n${item.file || 'unknown'}:${item.line || ''}\n\n` +
    `## 实际结果\n\n测试失败。错误摘要：\n\n\`\`\`\n${errorText || 'No error text captured.'}\n\`\`\`\n\n` +
    `## 预期结果\n\n用例应按 \`.qa/generated/test-cases.json\` 中的 expectedResult 通过。\n\n` +
    `## 证据\n\n- Playwright HTML report: \`playwright-report/index.html\`\n- JSON report: \`.qa/results/playwright-results.json\`\n- Test artifacts: \`test-results/\`\n\n` +
    `## 建议处理\n\n` +
    (classification === 'test_script_bug'
      ? '- 优先检查 locator、等待条件、测试步骤是否与当前页面结构不匹配。\n'
      : classification === 'environment_issue'
        ? '- 优先检查测试环境、baseUrl、服务启动、测试账号和测试数据。\n'
        : classification === 'test_data_issue'
          ? '- 优先检查测试账号、seed/reset、Mock 数据和用例前置条件。\n'
          : classification === 'flaky'
            ? '- 优先检查异步等待、外部依赖、并发隔离和重试记录。\n'
            : classification === 'business_bug'
              ? '- 对照需求/代码确认是否为真实业务缺陷；如是，修复后重跑该用例。\n'
              : '- 需求或预期不够明确，先补充业务规则、断言依据和复现步骤。\n');
}

if (!fs.existsSync(resultPath)) {
  const summary = `# AI QA Report\n\n生成时间：${nowIso()}\n\n未找到 Playwright JSON 报告。请先运行：\n\n\`\`\`bash\nnpm run qa:test\n\`\`\`\n\n当前已生成用例数：${cases.length}\n`;
  writeText(path.join(reportDir, 'summary.md'), summary);
  writeJson(path.join(reportDir, 'issues.json'), []);
  console.log(`Report written without test results: ${path.join(reportDir, 'summary.md')}`);
  process.exit(0);
}

const rawReport = readJson(resultPath);
const specs = flattenSpecs(rawReport.suites || []);
const failed = specs.filter((item) => !['passed', 'skipped'].includes(item.status));
const passed = specs.filter((item) => item.status === 'passed');
const skipped = specs.filter((item) => item.status === 'skipped');
const warningItems = specs
  .map((item) => ({
    ...item,
    warnings: (item.annotations || []).filter((annotation) => annotation.type === 'console_quality_warning')
  }))
  .filter((item) => item.warnings.length > 0);
const issues = [];

for (const item of failed) {
  const classification = classifyFailure(item);
  const id = (item.title.match(/TC_AUTO_\d+/) || [`ISSUE_${String(issues.length + 1).padStart(3, '0')}`])[0];
  const fileName = `${id}-${classification}.md`;
  const md = issueMarkdown(item, classification);
  writeText(path.join(issueDir, fileName), md);
  issues.push({
    id,
    title: item.title,
    classification,
    status: item.status,
    file: item.file,
    issueFile: path.relative(resolveRoot('.'), path.join(issueDir, fileName)).split(path.sep).join('/'),
    errors: (item.errors || []).map((error) => error.message || String(error)).slice(0, 3)
  });
}

writeJson(path.join(reportDir, 'issues.json'), issues);

const byClass = issues.reduce((acc, issue) => {
  acc[issue.classification] = (acc[issue.classification] || 0) + 1;
  return acc;
}, {});

const lines = [];
lines.push('# AI QA Report');
lines.push('');
lines.push(`生成时间：${nowIso()}`);
lines.push('');
lines.push('## 总览');
lines.push('');
lines.push(`- 生成用例数：${cases.length}`);
lines.push(`- Playwright 测试数：${specs.length}`);
lines.push(`- 通过：${passed.length}`);
lines.push(`- 失败：${failed.length}`);
lines.push(`- 跳过：${skipped.length}`);
lines.push(`- 质量告警用例：${warningItems.length}`);
lines.push(`- HTML 报告：\`playwright-report/index.html\``);
lines.push(`- JSON 报告：\`.qa/results/playwright-results.json\``);
lines.push(`- JUnit 报告：\`.qa/results/junit.xml\``);
lines.push('');
lines.push('## 失败归因');
lines.push('');
if (issues.length === 0) {
  lines.push('本次没有失败用例。');
} else {
  for (const [classification, count] of Object.entries(byClass)) {
    lines.push(`- ${classification}: ${count}`);
  }
  lines.push('');
  lines.push('| 用例 | 分类 | Issue 草稿 |');
  lines.push('|---|---|---|');
  for (const issue of issues) {
    lines.push(`| ${issue.title.replace(/\|/g, '\\|')} | ${issue.classification} | ${issue.issueFile} |`);
  }
}
lines.push('');
lines.push('## 质量告警');
lines.push('');
if (warningItems.length === 0) {
  lines.push('本次没有记录到非阻塞质量告警。');
} else {
  lines.push('| 用例 | 告警摘要 |');
  lines.push('|---|---|');
  for (const item of warningItems) {
    const warningText = item.warnings
      .map((warning) => warning.description || '')
      .join(' / ')
      .replace(/\s+/g, ' ')
      .replace(/\|/g, '\\|')
      .slice(0, 240);
    lines.push(`| ${item.title.replace(/\|/g, '\\|')} | ${warningText} |`);
  }
}
lines.push('');
lines.push('## 下一步建议');
lines.push('');
lines.push('- 如果失败被归因为 `test_script_bug`，优先让 Codex 修复 locator、等待和脚本。');
lines.push('- 如果失败被归因为 `business_bug`，对照需求和业务规则确认是否创建正式缺陷。');
lines.push('- 如果失败被归因为 `test_data_issue`，先修复测试账号、测试数据 seed/reset 或 Mock。');
lines.push('- 如果失败被归因为 `environment_issue`，先修复环境、测试账号、数据 seed 或服务健康检查。');
lines.push('- 如果失败被归因为 `flaky`，优先检查等待、并发隔离和外部依赖稳定性。');
lines.push('- 如果失败被归因为 `unclear_requirement`，先补全需求、业务规则或断言依据。');
lines.push('- 将 P0/P1 通过用例沉淀为回归用例，并接入 CI 定时运行。');

writeText(path.join(reportDir, 'summary.md'), lines.join('\n') + '\n');
console.log(`Report generated: ${path.join(reportDir, 'summary.md')}`);
