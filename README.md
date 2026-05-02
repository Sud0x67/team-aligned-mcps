# TeamAligned MCP Registry

`team-aligned-mcps` 是 `TeamAligned` 的 MCP 元数据仓库。

这个仓库只负责：

- 维护可发现的 MCP 服务目录
- 提供扩展页展示所需的元数据
- 为本地应用生成可缓存的 `catalog/servers.json`

这个仓库不负责：

- 保存用户本地真实凭据
- 保存用户启用状态
- 保存 Agent / Team 白名单
- 代替本地运行时执行 MCP

## 目录结构

```text
team-aligned-mcps/
├─ catalog/
│  └─ servers.json
├─ docs/
│  └─ repository-design.md
├─ scripts/
│  └─ build-catalog.mjs
└─ servers/
   └─ <slug>/
      └─ server.json
```

## server.json 约定

每个 MCP 服务目录必须包含一个 `server.json`，至少提供：

- `id`
- `slug`
- `name`
- `description`
- `transport`
- `version`
- `capabilities`
- `declaredTools`
- `sources`

其中：

- `transport` 目前支持 `stdio` 和 `http`
- `launcher` 用于描述本地启动方式
- `remote` 用于描述远端地址
- `auth.fields` 用于描述前端需要收集哪些配置项

## 维护方式

新增或修改 `servers/*/server.json` 后，运行：

```bash
node scripts/build-catalog.mjs
```

生成后的 `catalog/servers.json` 会被 `TeamAligned` 用作默认索引。

## 当前收录策略

当前 TeamAligned MCP 功能优先支持可直接配置的本地或 token 类 MCP；对于常用远端 OAuth MCP，也可以先收录元数据，供前端展示和后续连接流程使用。

- `auth.type = "none"` 的本地 stdio MCP
- `auth.type = "env"` 的 API Key / token MCP
- `auth.type = "header"` 的 Bearer token 或 API Key MCP
- `auth.type = "connectionString"` 的数据库连接字符串 MCP
- `auth.type = "oauth"` 的远端 OAuth MCP

每个 `server.json` 的 `sources` 字段记录 GitHub 仓库、官方文档或 Kimi/Vercel/Anthropic/Codex 生态来源，方便后续审计和升级。
