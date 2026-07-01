# 10. 后续规划

## Phase 1：MVP 已完成

- 项目扫描。
- 功能地图。
- 结构化用例。
- Playwright 脚本生成。
- 测试执行。
- 报告和 Issue 草稿。
- Codex 提示词。
- Playwright MCP 配置。
- CI 示例。

## Phase 2：增强功能发现

- 读取 OpenAPI/Swagger。
- 读取数据库 schema。
- 读取 Figma/原型导出。
- 读取历史 Bug。
- 读取已有测试覆盖。
- 生成需求-用例-脚本覆盖矩阵。

## Phase 3：增强用例生成

- 正常流程。
- 异常流程。
- 边界值。
- 权限矩阵。
- 角色差异。
- 重复提交。
- 幂等性。
- 并发场景。
- 数据一致性。

## Phase 4：增强脚本生成器

扩展 action：

- login。
- fill。
- click。
- select。
- assertVisible。
- assertApi。
- assertDb。
- seedData。
- resetData。
- mockApi。

## Phase 5：测试数据服务

高质量无人值守测试必须有稳定数据：

- 测试账号池。
- 商品池。
- 订单池。
- 余额账户。
- 风控账户。
- Mock 第三方服务。
- 一键 reset/seed。

## Phase 6：失败归因升级

- 读取 trace。
- 分析 screenshot。
- 分析 console/network。
- 聚类 flaky。
- 区分业务 bug 和脚本 bug。
- 自动修复测试脚本。

## Phase 7：多项目平台化

- 多项目配置。
- 统一报告。
- 统一 Issue。
- 历史趋势。
- 用例资产库。
- 质量看板。
- 权限和审计。

## Phase 8：AI 全自动回归

- PR 自动影响分析。
- 自动选择相关用例。
- 自动补缺失用例。
- 自动更新脚本。
- 自动回归失败 Issue。
