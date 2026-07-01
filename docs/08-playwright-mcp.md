# 08. Playwright MCP 接入

## 作用

Playwright MCP 让 Codex 这类 AI Agent 可以通过浏览器工具直接探索页面：

- 打开页面。
- 点击按钮。
- 填写表单。
- 查看页面结构。
- 截图。
- 辅助定位 locator。
- 调试失败用例。

## 配置

项目内置 `.codex/config.toml`：

```toml
[mcp_servers.playwright]
command = "npx"
args = ["-y", "@playwright/mcp@latest", "--headless"]
```

也可以配置到用户级：

```toml
# ~/.codex/config.toml
[mcp_servers.playwright]
command = "npx"
args = ["-y", "@playwright/mcp@latest", "--headless"]
```

## 使用场景

### 1. 自动探索页面

让 Codex 打开 `baseUrl`，自动发现导航、表单、按钮、弹窗。

### 2. 生成稳定 locator

优先使用：

- `getByRole`
- `getByLabel`
- `getByText`
- `getByTestId`

### 3. 调试失败

失败后让 Codex 查看：

- trace。
- screenshot。
- console error。
- network request。
- DOM 结构变化。

## 安全提醒

MCP 能操作真实浏览器，因此必须配合：

- allowedDomains。
- 禁止 production。
- 测试账号。
- 沙箱/Mock。
- 高风险按钮保护。

## 推荐流程

```text
MVP 脚本生成基础用例
  ↓
Codex + Playwright MCP 探索页面
  ↓
Codex 修正/增强 locator 和步骤
  ↓
Playwright Test 稳定执行
```
