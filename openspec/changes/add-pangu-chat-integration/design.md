## Context
需要在现有的 Vue3 + Webpack demo 项目中集成 Pangu Chat 聊天功能。当前首页包含示例组件，需要清理并替换为聊天功能。

## Goals / Non-Goals
- Goals:
  - 清理首页现有示例内容
  - 集成 Pangu Chat 外部 JS 库
  - 正确配置和初始化聊天功能
  - 提供可用的聊天交互界面
- Non-Goals:
  - 不修改 Webpack 构建配置
  - 不添加额外的状态管理
  - 不实现自定义聊天功能（使用 Pangu Chat 提供的功能）

## Decisions
- Decision: 使用外部 CDN 加载 Pangu Chat Loader
  - 原因: 用户指定了具体的 CDN 地址
  - 替代方案: 本地安装 npm 包（不符合要求）
- Decision: 在 public/index.html 中添加脚本和容器
  - 原因: 外部 JS 需要在 Vue 应用初始化前加载
  - 替代方案: 在 Vue 组件中动态加载（可能影响加载顺序）
- Decision: 在 main.js 中实现初始化逻辑
  - 原因: 确保在 Vue 应用挂载后正确初始化聊天功能
  - 替代方案: 在 App.vue 中初始化（可能时机不对）

## Risks / Trade-offs
- 外部依赖风险: 依赖外部 CDN，可能受网络影响
  - 缓解: 使用可靠的 CDN 服务
- 加载时序问题: 需要确保 window.pangu API 在调用前已加载
  - 缓解: 实现轮询或事件监听机制等待 API 就绪
- 样式冲突: fixed 定位的容器可能与其他元素冲突
  - 缓解: 使用合适的 z-index 值（992）

## Migration Plan
不适用 - 这是功能添加，不影响现有数据。

## Open Questions
无

