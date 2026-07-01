# 07. Codex 接入

## 项目内置文件

本项目包含：

```text
AGENTS.md
.qa/prompts/autonomous-qa.md
.qa/prompts/triage-failures.md
.codex/config.toml
```

## AGENTS.md

`AGENTS.md` 是给 Codex 的项目级规则。它会告诉 Codex：

- 如何扫描项目。
- 如何生成用例。
- 如何生成脚本。
- 如何执行测试。
- 如何归因失败。
- 哪些操作禁止执行。

## 自动运行 Codex

```bash
npm run qa:codex
```

实际由 `scripts/run-codex.mjs` 执行，等价于读取 `.qa/prompts/autonomous-qa.md` 后调用：

```bash
codex exec --sandbox workspace-write --ask-for-approval never \
  --output-last-message .qa/reports/codex-run.md \
  "<autonomous-qa prompt>"
```

## 推荐工作方式

### 初次接入

```bash
npm run qa -- --skip-test
npm run qa:codex
npm run qa:test
npm run qa:report
```

### PR 自动化

CI 里先跑确定性 MVP，再可选让 Codex 增强：

```bash
npm run qa
npm run qa:codex
npm run qa:test
npm run qa:report
```

## Codex 负责什么

Codex 更适合做：

- 读文档和源码。
- 理解业务规则。
- 补充测试用例。
- 修复不稳定 locator。
- 分析失败原因。
- 创建 Issue 草稿。
- 补充项目文档。

## 确定性脚本负责什么

本项目脚本更适合做：

- 固定格式扫描。
- 固定格式生成。
- 固定格式报告。
- 安全边界检查。
- CI 可重复运行。

## 重要原则

不要让 AI 直接无约束点击高风险按钮。必须通过配置、用例模型和安全规则约束行为。
