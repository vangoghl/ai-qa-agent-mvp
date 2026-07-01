# 02. 快速运行

## 环境要求

- Node.js 20+
- npm
- Playwright 浏览器依赖
- 可选：Codex CLI

## 安装

```bash
npm install
npx playwright install --with-deps
```

## 运行完整 MVP 流水线

```bash
npm run qa
```

它会自动执行：

```bash
node scripts/scan-project.mjs
node scripts/discover-features.mjs
node scripts/generate-cases.mjs
node scripts/generate-playwright.mjs
npx playwright test
node scripts/report-from-playwright.mjs
```

## 只生成，不执行

```bash
npm run qa -- --skip-test
```

## 单独执行某一步

```bash
npm run qa:scan
npm run qa:discover
npm run qa:cases
npm run qa:generate
npm run qa:test
npm run qa:report
```

## 查看输出

```text
.qa/generated/project-scan.json
.qa/generated/feature-map.json
.qa/generated/test-cases.json
tests/e2e/generated/ai-generated.spec.ts
.qa/reports/summary.md
playwright-report/index.html
```

## 接入真实项目的最小步骤

1. 复制本项目到你的仓库或作为子目录引入。
2. 修改 `qa-agent.config.json`。
3. 修改 `app.baseUrl`、`app.startCommand`、`app.healthcheckUrl`。
4. 修改 `sources.docs` 和 `sources.code`。
5. 修改 `safety.allowedDomains`。
6. 运行 `npm run qa`。

## 常见问题

如果 Playwright 提示浏览器缺失：

```bash
npx playwright install --with-deps
```

如果服务已经启动，可以把：

```json
"reuseExistingServer": true
```

保持开启。
