# 客户端中立的 MCP 配置

已接入托管入口的兼容更新沿用原来授权的 Skill 位置。用户批准更新并校验新包后，在该 Skill 目录执行 `node scripts/managed-upgrade.mjs --confirmed`。保留当前会话和已匹配的配置，无需再次注册、重启或新建对话。浏览器核实已注册的来源，等任务空闲后自动切换构建。浏览器离线时报告待验证。

首次安装或从旧直连路径迁移时，先按平台说明完成注册和回读。在用户确认后运行相同命令。命令返回待验证的 descriptor，等浏览器准备好启动程序后，用该 descriptor 配置客户端。浏览器运行经过校验的版本副本。启动程序缺失或身份不符时报告待验证，禁止猜路径。保留信任限制和固定版本。仅在旧宿主确实无法原地加载初始配置时，说明具体原因并请求一次性必要操作。

```json
{
  "schemaVersion": 1,
  "name": "dsphere-agent",
  "transport": "stdio",
  "command": "<所选 MCP Connector 的绝对路径>",
  "args": ["mcp", "serve", "--stdio"]
}
```

使用当前 AI 客户端原生的 MCP 配置 API、设置页面或 CLI。不得把 descriptor 改写成 HTTP 配置。已有配置完全一致时保留当前连接，不删除有效服务。

## Codex CLI

先检查：

```sh
codex mcp get dsphere-agent
```

不存在时添加：

```sh
codex mcp add dsphere-agent -- "<descriptor.command>" mcp serve --stdio
```

保留已匹配的入口。只迁移可唯一识别的旧 DSphere 条目，保留其他选项和用户设置。多个候选或版本锁定时停止。

## OpenCode 与其他客户端

使用该客户端原生的本地 stdio MCP 配置机制，注册：

- name：`dsphere-agent`
- command：descriptor 的绝对 `command`
- args：descriptor 原样返回的 `args`
- environment：除非客户端要求显式空对象，否则不设置

替换前必须先检查。只有一个旧名称配置明确指向 `dsphere-native-agent` 时，才迁移为稳定名称 `dsphere-agent`；存在多个候选时，删除前必须让用户选择。如果客户端不支持本地 stdio MCP，应说明限制，不得虚构其他 transport。

## 生效

保留当前任务及之前已验证的包。工具缺失时，报告受影响的客户端及入口加载状态。验证期间不重放业务操作。

## 验连

多个 `dsphere-native-agent.exe` 进程可能正常：各 MCP 客户端/会话分别启动 `mcp serve --stdio` Connector。每个浏览器 profile 启动一个 runtime 并持有该 profile 的锁（每个浏览器 profile 显示为不同实例；多于一个在线时传 `instanceId`），同一 profile 的竞争启动返回 `AGENT_ALREADY_RUNNING`。先查命令参数和父进程，不因程序同名就判定重复或终止 Connector。无参数 CLI 调试 runtime 不使用该浏览器 runtime 单实例锁。

只调用：

- `dsagent_get_runtime_status`（安装/更新后的运行版本验收）
- `dsagent_list_instances`
- 对选定实例调用 `dsagent_list_capabilities`，使用 `detail=index`。目录有效且非空才可报告成功。

连接配置验证期间不得调用 `dsagent_invoke` 或 `dsagent_read`。

## 升级完成判定

安装和升级完成还要求[完整阅读文档并重建记忆缓存](documentation-memory.md)。学习覆盖率及缓存是否持久化须与下方运行版本检查分别报告，两者不能互相替代。

安装、更新或重新绑定后，从**当前客户端实际连接的 MCP 服务**调用 `dsagent_get_runtime_status`，保存完整结构化返回。不要另启动新 Connector 自检来代替当前连接。工具缺失时报告待验证。

从 `dsagent_list_instances` 确认所选浏览器的在线 instanceId，然后运行：

```sh
node "<Skill目录>/scripts/check-runtime-version.mjs" --status "<保存的MCP返回.json>" --instance-id "<所选instanceId>"
```

脚本按已校验随包清单的 `nativeVersion/sourceCommit/builtAt` 比较 Connector 与该浏览器 runtime 的 `version/commit/buildDate`；Skill 版本不是 Native 版本。只有 `verified=true`、配置回读已通过，才报告升级完成。任一构建不符时核查所选入口和绑定。unsupported、unavailable、离线、多候选或字段缺失均不算通过。Node 不可用时按相同字段精确比对，不跳过任何一侧。保留旧包及原任务，不自动终止进程、不重放任务。普通已验连任务无需重复版本检查。
