## MODIFIED Requirements
### Requirement: Vue3 应用初始化
项目 SHALL 提供 Vue3 应用的初始化代码，使用 Composition API 语法。首页 SHALL 集成 Pangu Chat 聊天功能，替换原有的示例内容。

#### Scenario: Vue 应用启动
- **WHEN** 应用加载
- **THEN** Vue3 应用实例被创建
- **THEN** 根组件被挂载到 DOM
- **THEN** 首页显示简化的内容（无示例组件）

#### Scenario: Pangu Chat 初始化
- **WHEN** 页面加载
- **THEN** Pangu Chat Loader JS 从 CDN 加载
- **THEN** window.pangu API 可用
- **THEN** 聊天容器（id="chat-container"）存在于页面中
- **THEN** 聊天容器具有 fixed 定位和 z-index: 992
- **THEN** Pangu Chat 配置正确设置
- **THEN** 聊天组件成功渲染

## ADDED Requirements
### Requirement: Pangu Chat 外部脚本加载
项目 SHALL 从指定 CDN 加载 Pangu Chat Loader JS 文件。

#### Scenario: 脚本加载成功
- **WHEN** 页面加载
- **THEN** 脚本从 https://res.hc-cdn.com/pangu-chat-client/1.0.89/loader/js/pangu-chat-loader.js 加载
- **THEN** window.pangu 对象可用
- **THEN** window.pangu.setChatConfig 方法可用
- **THEN** window.pangu.renderChat 方法可用

### Requirement: 聊天容器元素
项目 SHALL 在页面中提供聊天容器元素，用于挂载聊天组件。

#### Scenario: 容器创建
- **WHEN** 页面加载
- **THEN** 存在 id 为 "chat-container" 的 div 元素
- **THEN** 容器使用 fixed 定位
- **THEN** 容器的 z-index 值为 992

### Requirement: Pangu Chat 配置
项目 SHALL 使用指定的配置初始化 Pangu Chat。

#### Scenario: 配置设置
- **WHEN** window.pangu API 可用
- **THEN** 调用 window.pangu.setChatConfig 设置配置
- **THEN** 配置包含 config 对象（mode: 'side', draggable: true, resizable: true, adsorbable: true）
- **THEN** 配置包含 context 对象（site: 'china', lang: 'zh-cn'）
- **THEN** 配置包含 adapter 对象，提供 getCurrentUser 方法返回 { isLogin: true, isVerified: true }

### Requirement: 聊天组件渲染
项目 SHALL 在配置完成后渲染聊天组件。

#### Scenario: 聊天渲染
- **WHEN** 配置设置完成
- **THEN** 调用 window.pangu.renderChat() 方法
- **THEN** 聊天界面在 chat-container 容器中显示
- **THEN** 用户可以正常使用聊天功能

## REMOVED Requirements
### Requirement: 基本示例组件
**Reason**: 首页需要集成聊天功能，不再需要示例组件展示 Vue3 语法特性。
**Migration**: 示例组件代码可以保留在项目中，但不在首页使用。

