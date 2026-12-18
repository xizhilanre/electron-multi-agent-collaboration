# 基于 Electron 的多智能体协同通信平台

这是 [xizhilanre](https://github.com/xizhilanre) 维护的[毕业设计项目](https://github.com/xizhilanre/electron-multi-agent-collaboration)，课题为《基于 Electron 的多智能体协同通信平台设计与实现》。

平台面向日常办公，计划让多个智能体分工整理日报、撰写周报、提取会议待办和汇总数据，并在桌面端展示任务进度与消息交接过程。

## 建设目标

- 管理智能体角色、模型和工具权限。
- 支持任务拆分、分配以及串行和并行执行。
- 设计智能体间结构化消息、状态同步和结果回传机制。
- 通过 MCP 接入外部工具。
- 展示任务进度、通信过程和执行日志，支持异常处理与重试。

以上为开发目标，具体完成情况以实现与测试记录为准。

## 技术栈

- 桌面端 Electron、React、TypeScript
- 运行与构建 Bun
- 服务通信 WebSocket RPC
- 工具接入 MCP

## 本地开发

安装 Git 和 Bun 后，在项目根目录执行

```powershell
bun install
bun run electron:dev
```

构建并启动桌面端

```powershell
bun run electron:start
```

模型调用需要自行配置可用的模型服务凭据。请勿提交密钥或本地环境配置。

## 目录

- `apps/electron/` 桌面客户端
- `apps/cli/` 命令行客户端
- `packages/server/` 服务端
- `packages/server-core/` RPC 与会话管理
- `packages/shared/` 共享业务逻辑
