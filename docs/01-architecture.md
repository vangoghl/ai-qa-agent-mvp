# 01. 架构设计

## 总体架构

```text
qa-agent.config.json
  ↓
scripts/scan-project.mjs
  ↓
.qa/generated/project-scan.json
  ↓
scripts/discover-features.mjs
  ↓
.qa/generated/feature-map.json
  ↓
scripts/generate-cases.mjs
  ↓
.qa/generated/test-cases.json
  ↓
scripts/generate-playwright.mjs
  ↓
tests/e2e/generated/ai-generated.spec.ts
  ↓
Playwright Test
  ↓
.qa/results + playwright-report
  ↓
scripts/report-from-playwright.mjs
  ↓
.qa/reports/summary.md + issues.json
```

## 模块说明

### 1. 配置层

`qa-agent.config.json` 定义：

- 项目名称和类型。
- 应用启动命令。
- baseUrl 和 healthcheckUrl。
- 文档/代码扫描范围。
- 测试输出目录。
- 测试账号。
- 安全边界。
- 报告和 Issue 输出方式。

### 2. 扫描层

`scan-project.mjs` 会扫描配置中的文件，抽取：

- route 候选。
- 业务关键词。
- 文件摘要。
- 代码/文档信号。

输出 `.qa/generated/project-scan.json`。

### 3. 功能发现层

`discover-features.mjs` 根据扫描结果生成模块、业务规则、风险等级和测试点。

输出 `.qa/generated/feature-map.json`。

### 4. 用例生成层

`generate-cases.mjs` 将功能地图转换成结构化测试用例。

输出 `.qa/generated/test-cases.json`。

### 5. 脚本生成层

`generate-playwright.mjs` 把结构化用例转换成 Playwright spec。

输出 `tests/e2e/generated/ai-generated.spec.ts`。

### 6. 执行层

Playwright 负责执行真实浏览器测试，并输出：

- HTML report。
- JSON report。
- JUnit report。
- trace。
- screenshot。
- video。

### 7. 报告层

`report-from-playwright.mjs` 读取 Playwright JSON report，生成：

- `.qa/reports/summary.md`
- `.qa/reports/issues.json`
- `.qa/reports/issues/*.md`

### 8. AI 增强层

Codex 可以在上述任何阶段介入：

- 修改功能地图。
- 补充业务规则。
- 增加复杂测试用例。
- 修复失败脚本。
- 分析失败原因。
- 生成 Issue 内容。

## MVP 与正式版的区别

MVP 使用确定性脚本完成基础流水线，保证项目可跑。正式版应让 Codex/AI 对 feature-map、test-cases 和失败归因进行持续增强。
