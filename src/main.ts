import { createApp } from 'vue'
import App from './App.vue'

createApp(App).mount('#app')

// 动态加载 Pangu Chat Loader JS
function loadPanguChatScript(): Promise<void> {
  return new Promise((resolve, reject) => {
    // 检查是否已经加载
    if (window.pangu) {
      resolve()
      return
    }

    // 检查是否已经在加载中
    const existingScript = document.querySelector('script[src*="pangu-chat-loader"]')
    if (existingScript) {
      // 如果脚本已存在但 API 未加载，等待 load 事件
      existingScript.addEventListener('load', () => {
        if (window.pangu) {
          resolve()
        } else {
          // 如果加载完成但 API 仍未可用，等待一段时间
          const checkInterval = setInterval(() => {
            if (window.pangu) {
              clearInterval(checkInterval)
              resolve()
            }
          }, 100)
          
          setTimeout(() => {
            clearInterval(checkInterval)
            reject(new Error('Pangu Chat API 加载超时'))
          }, 10000)
        }
      })
      existingScript.addEventListener('error', () => {
        reject(new Error('Pangu Chat 脚本加载失败'))
      })
      return
    }

    // 创建新的 script 标签
    const script = document.createElement('script')
    script.src = 'https://res.hc-cdn.com/pangu-chat-client/1.0.89/loader/js/pangu-chat-loader.js'
    script.async = true

    // 使用 load 事件监听脚本加载完成
    script.addEventListener('load', () => {
      // 脚本加载完成后，等待 API 可用
      const checkInterval = setInterval(() => {
        if (window.pangu && typeof window.pangu.setChatConfig === 'function' && typeof window.pangu.renderChat === 'function') {
          clearInterval(checkInterval)
          resolve()
        }
      }, 100)

      // 设置超时，避免无限等待
      setTimeout(() => {
        clearInterval(checkInterval)
        if (window.pangu) {
          resolve()
        } else {
          reject(new Error('Pangu Chat API 加载超时'))
        }
      }, 10000)
    })

    // 监听加载错误
    script.addEventListener('error', () => {
      reject(new Error('Pangu Chat 脚本加载失败'))
    })

    // 添加到页面
    document.head.appendChild(script)
  })
}

// 初始化 Pangu Chat
async function initPanguChat(): Promise<void> {
  try {
    // 等待脚本加载完成
    await loadPanguChatScript()

    if (!window.pangu) {
      console.error('Pangu Chat API 未加载')
      return
    }

    // 创建配置对象
    const option = {
      config: {
        mode: 'side' as const,
        draggable: true,
        resizable: true,
        adsorbable: true
      },
      context: {
        site: 'china',
        lang: 'zh-cn'
      },
      adapter: {
        getCurrentUser() {
          return {
            isLogin: true,
            isVerified: true
          }
        }
      }
    }

    // 设置配置
    window.pangu.setChatConfig({
      selector: '#chat-container',
      option: option
    })

    // 渲染聊天组件
    window.pangu.renderChat()
  } catch (error) {
    console.error('初始化 Pangu Chat 失败:', error)
  }
}

// 在 DOM 加载完成后初始化
if (document.readyState === 'loading') {
  document.addEventListener('DOMContentLoaded', initPanguChat)
} else {
  initPanguChat()
}

