# 11. FAQ

## 这是完全不靠人的吗？

目标是无人值守执行，但不是零配置。任何通用 Agent 至少需要一次性知道：

- 项目怎么启动。
- 测试环境地址。
- 测试账号。
- 哪些域名允许。
- 哪些操作禁止。
- 测试数据如何准备和清理。

配置好后，后续可以自动运行。

## 当前 MVP 能完整测转账/下单吗？

MVP 默认不会执行有真实副作用的最终动作。它会先覆盖页面可达、基础渲染、安全边界。要完整测转账/下单，需要补：

- 沙箱/Mock 通道。
- 测试账号。
- 测试余额/库存。
- reset/seed 数据。
- API/DB 校验。

## 为什么不用 Playwright Codegen？

Codegen 需要人手动操作页面，适合快速录制，但不是无人值守。这个项目使用“功能发现 → 用例 → 脚本”的方式，更适合 AI 自动化。

## AI 会不会乱点按钮？

所以项目内置安全边界：

- allowedDomains。
- forbidProduction。
- destructiveFlowsEnabled=false。
- forbiddenActions。
- 高风险流程默认不执行最终确认。

## 失败就一定是 bug 吗？

不是。失败可能是：

- 业务 bug。
- 测试脚本问题。
- locator 失效。
- 测试数据问题。
- 环境问题。
- flaky。
- 需求不清。

所以本项目有失败归因阶段。

## 可以接 Jira 或 GitHub Issue 吗？

可以。MVP 先输出 Markdown 和 JSON。后续可以写一个 `scripts/create-issues.mjs`，把 `.qa/reports/issues.json` 推送到 GitHub/Jira/飞书。

## 可以测 API 吗？

可以。当前 MVP 重点是 Web E2E。后续建议接入：

- OpenAPI/Swagger。
- Playwright request。
- Schemathesis。
- Postman/Newman。
- Pytest/JUnit。

## 可以测多个浏览器吗？

可以，修改：

```json
"browsers": ["chromium", "firefox", "webkit"]
```

然后运行：

```bash
npm run qa:test
```

## 如何让 Codex 真正参与？

运行：

```bash
npm run qa:codex
```

它会使用 `.qa/prompts/autonomous-qa.md` 执行自动化 QA 增强流程。
