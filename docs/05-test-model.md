# 05. 测试用例模型

MVP 使用结构化 JSON 表示测试用例。

## 示例

```json
{
  "id": "TC_AUTO_001",
  "name": "转账余额 - /transfer 页面可访问",
  "module": "转账余额",
  "priority": "P0",
  "type": "e2e",
  "route": "/transfer",
  "risk": "critical",
  "destructive": false,
  "preconditions": [
    "测试环境已启动",
    "当前 URL 属于 allowedDomains",
    "当前环境不是 production"
  ],
  "steps": [
    { "action": "goto", "path": "/transfer" },
    { "action": "assertPageReady" },
    { "action": "assertNoFatalConsoleErrors" }
  ],
  "assertions": [
    { "type": "urlReachable", "path": "/transfer" }
  ],
  "expectedResult": "页面可访问，主体内容渲染成功，没有严重前端错误。"
}
```

## 字段说明

- `id`：用例编号。
- `name`：用例名称。
- `module`：所属模块。
- `priority`：P0/P1/P2/P3。
- `type`：e2e/api/unit/exploratory。
- `route`：页面路径。
- `risk`：风险等级。
- `destructive`：是否有副作用。
- `preconditions`：前置条件。
- `testData`：测试数据。
- `steps`：可转译为脚本的步骤。
- `assertions`：断言。
- `expectedResult`：预期结果。

## 为什么要结构化

结构化用例的好处：

- 能被 AI 修改。
- 能被脚本生成器转换为 Playwright。
- 能被人审计。
- 能和报告、Issue 关联。
- 后续能扩展为 API、单元测试、性能测试。

## 后续可扩展 Action

当前 MVP 支持：

- `goto`
- `assertPageReady`
- `assertNoFatalConsoleErrors`
- `assertAnyVisible`

建议后续扩展：

- `login`
- `fill`
- `click`
- `select`
- `upload`
- `assertVisible`
- `assertApi`
- `assertDb`
- `mockApi`
- `resetData`
- `seedData`
- `waitForRequest`
- `waitForResponse`

## 高风险流程建议

下单、支付、转账不要只做页面断言，应扩展为：

```text
页面操作 + API 校验 + 数据库/测试接口校验 + 幂等性校验 + 回滚/清理
```
