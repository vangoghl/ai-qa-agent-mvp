# 04. 自动化流程

## 一键流程

```bash
npm run qa
```

等价于：

```text
扫描项目 → 发现功能 → 生成用例 → 生成脚本 → 执行测试 → 生成报告
```

## 步骤 1：扫描项目

```bash
npm run qa:scan
```

输出：

```text
.qa/generated/project-scan.json
```

内容包括：

- 文件列表。
- 关键字命中。
- 路由候选。
- 文件摘要。

## 步骤 2：发现功能

```bash
npm run qa:discover
```

输出：

```text
.qa/generated/feature-map.json
```

内容包括：

- 模块。
- 路由。
- 风险等级。
- 业务规则。
- 测试点。

## 步骤 3：生成用例

```bash
npm run qa:cases
```

输出：

```text
.qa/generated/test-cases.json
```

用例是结构化数据，后续可审计、可生成、可维护。

## 步骤 4：生成 Playwright 脚本

```bash
npm run qa:generate
```

输出：

```text
tests/e2e/generated/ai-generated.spec.ts
```

## 步骤 5：执行测试

```bash
npm run qa:test
```

输出：

```text
.qa/results/playwright-results.json
.qa/results/junit.xml
playwright-report/index.html
test-results/
```

## 步骤 6：生成报告和 Issue

```bash
npm run qa:report
```

输出：

```text
.qa/reports/summary.md
.qa/reports/issues.json
.qa/reports/issues/*.md
```

## Codex 增强流程

```bash
npm run qa:codex
```

Codex 会使用 `.qa/prompts/autonomous-qa.md` 继续增强整条链路。

推荐实践：

1. 先跑确定性 MVP：`npm run qa`。
2. 再让 Codex 增强：`npm run qa:codex`。
3. 再跑测试：`npm run qa:test && npm run qa:report`。
