# Failure Triage Prompt

请读取 `.qa/results/playwright-results.json`、`test-results/`、`playwright-report/` 和 `.qa/generated/test-cases.json`，对失败进行归因。

分类标准：

- `business_bug`：系统行为和需求/用例预期不一致。
- `test_script_bug`：locator、等待、测试步骤或断言写错。
- `test_data_issue`：账号、余额、库存、初始状态、Mock 数据不满足前置条件。
- `environment_issue`：服务未启动、健康检查失败、第三方依赖不可用、网络异常。
- `flaky`：重试后通过或失败模式不稳定。
- `unclear_requirement`：需求和代码冲突，或缺少明确业务规则。

输出：

1. 每个失败用例的分类。
2. 是否需要自动修复脚本。
3. 是否需要创建 Issue。
4. Issue 草稿。
5. 回归建议。
