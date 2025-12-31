// Pangu Chat API 类型声明
declare global {
  interface PanguChatConfig {
    mode?: 'side' | 'center' | 'fullscreen'
    draggable?: boolean
    resizable?: boolean
    adsorbable?: boolean
  }

  interface PanguChatContext {
    site?: string
    lang?: string
  }

  interface PanguChatAdapter {
    getCurrentUser: () => {
      isLogin: boolean
      isVerified: boolean
    }
  }

  interface PanguChatOption {
    config?: PanguChatConfig
    context?: PanguChatContext
    adapter?: PanguChatAdapter
  }

  interface PanguChatAPI {
    setChatConfig: (options: { selector: string; option: PanguChatOption }) => void
    renderChat: () => void
  }

  interface Window {
    pangu?: PanguChatAPI
  }
}

export {}

