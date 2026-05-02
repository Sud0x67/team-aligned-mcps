# MCP Registry 仓库设计

## 目标

这个仓库是 `TeamAligned` 的 MCP registry。

它的职责是：

1. 提供稳定可解析的 MCP 元数据
2. 为扩展中心展示提供统一字段
3. 让本地应用按 `catalog -> connection -> runtime adapter` 的顺序集成 MCP

## 设计原则

- 元数据远端维护，运行状态本地维护
- 用户机密和真实连接配置绝不放到 registry
- 尽量优先收录官方或事实标准的 MCP 服务
- 字段尽量面向产品和运行时双重使用

## 字段说明

### 基础信息

- `id`: 稳定主键，建议带前缀，例如 `mcp-context7`
- `slug`: 短标识，适合命令和路径
- `name`: 用户可见名称
- `description`: 简短说明
- `version`: 元数据版本，不等于服务 npm 包版本
- `author`: 发布方或维护方

### 连接信息

- `transport`: `stdio` | `http`
- `launcher.command`: 本地启动命令
- `launcher.args`: 本地启动参数模板
- `remote.url`: 远端 MCP 地址

### 鉴权信息

- `auth.type`: `none` | `env` | `header` | `connectionString` | `oauth`
- `auth.fields`: 前端要向用户收集的字段定义
- `auth.oauth`: OAuth 服务的补充元数据，例如版本、PKCE、DCR、授权端点和 token 端点

### 产品信息

- `capabilities`: 能力标签
- `declaredTools`: 预声明工具列表
- `recommendedFor`: 推荐角色
- `riskLevel`: `low` | `medium` | `high`
- `tags`: 分类标签

### 来源信息

- `homepage`
- `docsUrl`
- `sources`

## TeamAligned 中的使用方式

`TeamAligned` 本地应用不会直接把 registry 当成运行态配置，而是：

1. 拉取或读取 `catalog/servers.json`
2. 展示 MCP 卡片
3. 用户选择连接某个 MCP
4. 本地写入真实连接配置
5. 运行时再根据本地配置决定是否注入给 Agent

## 首批收录标准

第一批优先：

- 文档检索
- 浏览器自动化
- 文件系统
- 协作平台
- 知识库

这样能覆盖 `TeamAligned` 当前最常见的单聊和群聊任务。
