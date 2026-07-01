# 00. 项目总览

## 项目目标

本项目是一个最小可行版本的通用 AI 自动化功能测试 Agent。目标是把功能测试从“人工写用例、人工写脚本、人工执行、人工整理报告”推进到“AI 自动读取项目、自动生成用例、自动执行和自动反馈”。

## MVP 能力

当前 MVP 提供以下能力：

1. 读取项目配置 `qa-agent.config.json`。
2. 扫描代码、文档、页面和示例文件。
3. 自动发现路由、关键词和潜在模块。
4. 生成 `.qa/generated/feature-map.json`。
5. 生成 `.qa/generated/test-cases.json`。
6. 生成 `tests/e2e/generated/ai-generated.spec.ts`。
7. 运行 Playwright。
8. 输出 Markdown 报告、JSON Issue 数据、HTML/JUnit/JSON 测试结果。
9. 提供 Codex 自动增强提示词和 Playwright MCP 配置。

## 长期目标

最终形态：

```text
一次性配置项目
  ↓
AI 自动读取代码/文档/API/页面
  ↓
AI 自动发现功能和风险
  ↓
AI 自动生成/维护用例
  ↓
AI 自动生成/维护测试脚本
  ↓
AI 自动运行测试
  ↓
AI 自动归因失败
  ↓
AI 自动创建 Issue 和报告
  ↓
AI 自动回归
```

## 为什么不是纯脚本生成器

单纯让 AI 直接写 Playwright 脚本容易出现三个问题：

- 脚本不稳定：locator 脆弱，页面一变就失败。
- 预期不可靠：只看代码可能会把 bug 当成正确行为。
- 不可审计：测试意图、测试步骤、测试脚本混在一起，后续难维护。

因此本项目把链路拆成：

```text
功能地图 → 结构化用例 → 可执行脚本 → 执行报告 → 失败归因
```

AI 负责理解和补全，确定性脚本负责稳定执行。
