# AI QA Agent MVP

这是一个最小可行版本的 **通用 AI 自动化功能测试 Agent** 项目模板。

目标不是让人手动写测试，也不是只录制页面操作，而是提供一套可以持续完善的无人值守流水线：

```text
读取项目资料/代码/文档
  ↓
自动扫描功能和路由
  ↓
自动生成功能地图
  ↓
自动生成结构化测试用例
  ↓
自动生成 Playwright 可执行测试脚本
  ↓
自动运行测试
  ↓
自动归因失败
  ↓
自动输出 Issue 草稿和测试报告
```

当前 MVP 同时包含一个 demo app，方便你立即验证整条链路。后续接入真实项目时，只需要改 `qa-agent.config.json`。

## 快速开始

```bash
npm install
npx playwright install --with-deps
npm run qa
```

执行完成后查看：

```text
.qa/generated/project-scan.json     # 项目扫描结果
.qa/generated/feature-map.json      # 功能地图
.qa/generated/test-cases.json       # 结构化测试用例
tests/e2e/generated/ai-generated.spec.ts  # 可执行 Playwright 测试
.qa/reports/summary.md              # Markdown 测试报告
.qa/reports/issues.json             # Issue 结构化数据
playwright-report/index.html        # Playwright HTML 报告
```

## 接入真实项目

修改 `qa-agent.config.json`：

```json
{
  "app": {
    "baseUrl": "http://localhost:3000",
    "startCommand": "pnpm dev",
    "healthcheckUrl": "http://localhost:3000/health"
  },
  "sources": {
    "docs": ["README.md", "docs/**/*.md"],
    "code": ["src/**/*", "app/**/*", "pages/**/*"]
  },
  "safety": {
    "allowedDomains": ["localhost", "127.0.0.1", "staging.your-company.com"]
  }
}
```

然后运行：

```bash
npm run qa
```

## Codex 自动增强模式

MVP 内置了 Codex 项目规则和提示词：

```text
AGENTS.md
.qa/prompts/autonomous-qa.md
.codex/config.toml
```

在已安装并登录 Codex CLI 的环境中，可以运行：

```bash
npm run qa:codex
```

Codex 会读取项目、用例、失败报告，并继续补全复杂业务用例、修复测试脚本、归因失败。

## 文档目录

完整项目文档在 `docs/`：

- `docs/00-overview.md`：项目总览
- `docs/01-architecture.md`：架构设计
- `docs/02-quickstart.md`：快速运行
- `docs/03-config.md`：配置说明
- `docs/04-workflow.md`：自动化流程
- `docs/05-test-model.md`：测试用例模型
- `docs/06-safety.md`：安全边界
- `docs/07-codex-integration.md`：Codex 接入
- `docs/08-playwright-mcp.md`：Playwright MCP 接入
- `docs/09-ci.md`：CI 集成
- `docs/10-roadmap.md`：后续规划
- `docs/11-faq.md`：常见问题

## 当前 MVP 边界

当前版本默认生成“可稳定无人值守执行”的冒烟/基础功能测试。复杂业务路径，例如真实支付、真实转账、真实发货，默认不会执行最终确认动作。后续可以通过 Codex + Playwright MCP + 测试数据服务逐步增强为完整业务回归。
