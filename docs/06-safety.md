# 06. 安全边界

无人值守测试最重要的是安全边界。尤其是下单、支付、转账、提现、发货等真实副作用流程。

## 默认禁止

MVP 默认禁止：

- production 环境。
- 真实支付。
- 真实转账。
- 真实提现。
- 真实发货。
- 未授权账号。
- 未在 allowedDomains 内的域名。

## 环境保护

`tests/e2e/helpers/runtime.ts` 中的 `assertSafeEnvironment()` 会检查：

- `APP_ENV` / `NODE_ENV` 不是 production。
- `QA_BASE_URL` 的 hostname 在 `QA_ALLOWED_DOMAINS` 中。

## 配置示例

```json
"safety": {
  "forbidProduction": true,
  "allowedDomains": ["localhost", "127.0.0.1", "staging.example.com"],
  "forbiddenActions": ["real_payment", "real_transfer", "real_withdraw", "real_shipping"],
  "maxTransferAmount": "1.00",
  "maxOrderAmount": "10.00"
}
```

## 资金类测试原则

对转账/支付类测试，应遵守：

1. 只使用测试账号。
2. 只使用沙箱通道。
3. 只使用 Mock 银行/支付网关。
4. 默认不点击最终确认按钮。
5. 金额必须有限制。
6. 每次测试前准备数据。
7. 每次测试后清理数据。
8. 必须校验余额、流水、状态和幂等性。

## destructuveFlowsEnabled

`test.destructiveFlowsEnabled` 默认是 `false`。

只有满足以下条件才建议改成 `true`：

- 环境是 staging/test。
- 通道是 sandbox/mock。
- 账号是测试账号。
- 金额和订单都有限制。
- 数据可回滚。
- 有测试数据 reset/seed 机制。

## Issue 归因

如果安全检查失败，应归因为：

```text
environment_issue
```

而不是业务缺陷。
