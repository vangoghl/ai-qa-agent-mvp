# 03. 配置说明

核心配置文件：`qa-agent.config.json`。

## project

```json
"project": {
  "name": "your-project",
  "type": "web",
  "packageManager": "pnpm"
}
```

- `name`：项目名称。
- `type`：`web`、`api` 或 `fullstack`。
- `packageManager`：`npm`、`pnpm`、`yarn`、`bun`。

## app

```json
"app": {
  "baseUrl": "http://localhost:3000",
  "startCommand": "pnpm dev",
  "healthcheckUrl": "http://localhost:3000/health",
  "reuseExistingServer": true,
  "timeoutMs": 30000
}
```

- `baseUrl`：测试入口地址。
- `startCommand`：Playwright webServer 启动命令。
- `healthcheckUrl`：服务健康检查地址。
- `reuseExistingServer`：本地已有服务时复用。
- `timeoutMs`：等待服务启动的超时时间。

## sources

```json
"sources": {
  "rootDir": ".",
  "docs": ["README.md", "docs/**/*.md"],
  "code": ["src/**/*", "app/**/*", "pages/**/*"],
  "exclude": ["node_modules/**", ".git/**"]
}
```

AI 和扫描脚本会根据这些范围读取资料。

## test

```json
"test": {
  "outputDir": "tests/e2e/generated",
  "maxCasesPerRun": 80,
  "browsers": ["chromium"],
  "priorities": ["P0", "P1"],
  "destructiveFlowsEnabled": false
}
```

- `outputDir`：生成测试脚本目录。
- `maxCasesPerRun`：MVP 单次最大用例数。
- `browsers`：Playwright 浏览器项目。
- `destructiveFlowsEnabled`：是否允许执行有副作用流程。默认必须是 `false`。

## accounts

```json
"accounts": {
  "normalUser": { "username": "test_user", "password": "password" }
}
```

真实项目建议使用环境变量，不要提交真实密码：

```json
"normalUser": {
  "username": "${TEST_USER}",
  "password": "${TEST_PASSWORD}"
}
```

## safety

```json
"safety": {
  "forbidProduction": true,
  "allowedDomains": ["localhost", "127.0.0.1", "staging.example.com"],
  "forbiddenActions": ["real_payment", "real_transfer", "real_withdraw", "real_shipping"]
}
```

这是无人值守测试最重要的配置。所有高风险测试必须先过安全边界。

## issue/report

```json
"report": {
  "formats": ["html", "json", "junit", "markdown"],
  "outputDir": ".qa/reports"
},
"issue": {
  "provider": "markdown",
  "createIssue": false,
  "outputDir": ".qa/reports/issues"
}
```

MVP 默认输出 Markdown Issue 草稿。后续可以接 GitHub/Jira/飞书/企业微信。
