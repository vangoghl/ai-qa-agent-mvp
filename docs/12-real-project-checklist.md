# 12. 真实项目接入检查清单

## 必填配置

- [ ] `app.baseUrl` 指向本地或 staging。
- [ ] `app.startCommand` 能启动项目。
- [ ] `app.healthcheckUrl` 能返回 200。
- [ ] `sources.docs` 覆盖需求/功能文档。
- [ ] `sources.code` 覆盖页面、路由、服务、API。
- [ ] `safety.allowedDomains` 不包含生产域名。
- [ ] `APP_ENV` / `NODE_ENV` 不为 production。

## 测试账号

- [ ] 普通用户。
- [ ] 管理员。
- [ ] 权限不足用户。
- [ ] 余额充足用户。
- [ ] 余额不足用户。
- [ ] 冻结/禁用用户。

## 测试数据

- [ ] 有库存商品。
- [ ] 无库存商品。
- [ ] 可用优惠券。
- [ ] 不可用优惠券。
- [ ] 可支付订单。
- [ ] 可退款订单。
- [ ] 测试收款账户。
- [ ] 风控拦截账户。

## 沙箱/Mock

- [ ] 支付沙箱。
- [ ] 转账 Mock。
- [ ] 短信验证码 Mock。
- [ ] 邮件 Mock。
- [ ] 物流 Mock。

## 数据 reset/seed

- [ ] 每次测试前能 seed。
- [ ] 每次测试后能清理。
- [ ] 测试可重复执行。
- [ ] 测试之间互不影响。

## CI

- [ ] PR 自动跑 P0/P1。
- [ ] 夜间跑完整回归。
- [ ] 上传 HTML report。
- [ ] 上传 trace/screenshot/video。
- [ ] 失败生成 Issue 或 PR 评论。
