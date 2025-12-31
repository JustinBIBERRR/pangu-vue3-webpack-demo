# Change: 集成 Pangu Chat 到首页

## Why
需要在项目首页集成 Pangu Chat 聊天功能，替换现有的示例内容，提供聊天交互能力。

## What Changes
- 清理首页现有的示例组件和内容
- 加载外部 Pangu Chat Loader JS 文件
- 添加聊天容器元素（chat-container）
- 配置 Pangu Chat 初始参数
- 初始化并渲染聊天组件

## Impact
- 受影响规范: `frontend-demo` (修改现有能力)
- 受影响代码: 
  - `src/App.vue` - 清理示例内容
  - `src/main.js` - 添加 Pangu Chat 初始化逻辑
  - `public/index.html` - 添加外部 JS 脚本和容器元素
- 新增依赖: 无（使用外部 CDN 资源）

