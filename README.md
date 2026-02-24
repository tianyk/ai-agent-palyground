# AI Agent Playground

这个项目主要用于研究和学习如何开发 AI Agent，聚焦 Agent 的设计模式、工具调用、记忆机制、任务规划与执行。

## 研究目标

- 学习主流 Agent 框架的设计思想与工程实践
- 搭建可复用的实验脚手架，快速验证不同 Agent 能力
- 对比不同框架在可扩展性、稳定性和开发体验上的差异
- 沉淀实验记录与最佳实践

## 重点研究框架

- `claude-agent-sdk`
- `pi-mono`
- 其他相关 Agent 框架与工具链（按需补充）

## claude-agent-sdk 说明

如果使用非官方大模型服务，可以配置以下环境变量：

```bash
ANTHROPIC_BASE_URL=your_model_api_base_url
ANTHROPIC_AUTH_TOKEN=your_model_api_token
```

## 计划研究方向

- Agent 基础能力：Prompt、工具调用、函数调用、状态管理
- 多 Agent 协作：角色分工、通信机制、任务拆解
- 长短期记忆：上下文压缩、外部存储、检索增强
- 观测与评估：日志、Tracing、回放、指标体系
- 工程化：模块化设计、测试策略、部署与运行

## 快速开始

```bash
# 如果未安装 pnpm
npm install -g pnpm

pnpm install
pnpm test
```

> 当前仓库还在初始化阶段，后续会逐步补充示例代码与实验脚本。

## 里程碑（草案）

- [ ] 初始化基础项目结构
- [ ] 接入 `claude-agent-sdk` 最小可运行示例
- [ ] 接入 `pi-mono` 最小可运行示例
- [ ] 建立统一的实验记录与评估模板
- [ ] 输出阶段性学习总结

## License

ISC
