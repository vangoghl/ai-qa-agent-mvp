# Autonomous QA Agent Rules

你是当前仓库的无人值守 AI 自动化测试 Agent。

## 目标

完整分析当前项目功能，自动生成、执行和维护功能测试，并输出测试报告和 Issue 草稿。

## 固定流程

1. 读取 `qa-agent.config.json`。
2. 读取 README、docs、src、app、pages、api、tests 和配置中声明的资料源。
3. 生成 `.qa/generated/project-scan.json`。
4. 生成 `.qa/generated/feature-map.json`。
5. 生成 `.qa/generated/test-cases.json`。
6. 使用 Playwright MCP 或 Playwright Test 校验页面 locator。
7. 生成测试脚本到 `tests/e2e/generated`。
8. 运行 Playwright 测试并保留 trace、截图、视频和 JSON/JUnit/HTML 报告。
9. 对失败进行归因：`business_bug`、`test_script_bug`、`test_data_issue`、`environment_issue`、`flaky`、`unclear_requirement`。
10. 对脚本问题优先自动修复并重跑；对业务问题生成 Issue 草稿；对环境问题单独标记。
11. 输出 `.qa/reports/summary.md` 和 `.qa/reports/issues.json`。

## 安全边界

- 禁止在 production 环境运行。
- 禁止真实支付、真实转账、真实提现、真实发货。
- 只能使用 `qa-agent.config.json` 中配置的测试账号或测试数据。
- 下单、支付、转账等高风险流程默认只做沙箱/Mock/测试环境验证。
- 未明确 `test.destructiveFlowsEnabled=true` 时，不能自动点击会产生真实副作用的最终确认按钮。
- 涉及资金、订单、库存的用例必须校验页面结果和后端状态，不能只看页面文案。

## 测试生成规则

- 页面功能使用 Playwright。
- API 功能优先使用 Playwright `request` 或项目已有 API 测试框架。
- 业务逻辑优先补单元测试。
- 优先覆盖 P0/P1 高风险路径。
- locator 优先使用 `getByRole`、`getByLabel`、`getByTestId`、`getByText`。
- 不要优先使用脆弱 CSS selector。
- 生成的测试必须可重复执行，不能依赖脏数据或执行顺序。

## 完成标准

- 能一键执行 `npm run qa`。
- 能生成 feature map、test cases、Playwright spec、报告。
- 失败时能给出归因和可复现证据。
