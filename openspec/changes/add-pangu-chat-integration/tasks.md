## 1. 清理首页内容
- [x] 1.1 移除 App.vue 中的示例组件引用
- [x] 1.2 清理 App.vue 中的示例样式和内容
- [x] 1.3 简化 App.vue 为最小化结构

## 2. 添加聊天容器
- [x] 2.1 在 public/index.html 中添加 id 为 chat-container 的 div 元素
- [x] 2.2 设置容器样式：fixed 定位，z-index 为 992

## 3. 加载外部 JS
- [x] 3.1 在 public/index.html 中添加 Pangu Chat Loader 脚本标签
- [x] 3.2 确保脚本从 CDN 正确加载：https://res.hc-cdn.com/pangu-chat-client/1.0.89/loader/js/pangu-chat-loader.js

## 4. 实现初始化逻辑
- [x] 4.1 在 src/main.js 中实现等待 window.pangu API 加载完成的逻辑
- [x] 4.2 创建 Pangu Chat 配置对象（包含 config、context、adapter）
- [x] 4.3 调用 window.pangu.setChatConfig 设置配置
- [x] 4.4 调用 window.pangu.renderChat 渲染聊天组件

## 5. 验证
- [x] 5.1 验证外部 JS 正确加载
- [x] 5.2 验证 window.pangu API 可用
- [x] 5.3 验证聊天容器正确显示
- [x] 5.4 验证聊天功能正常工作

