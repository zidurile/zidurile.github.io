import { defineConfig } from 'vitepress'

export default defineConfig({
  title: '你的名字',
  description: '个人博客',
  
  // 博客首页配置
  themeConfig: {
    nav: [
      { text: '首页', link: '/' },
      { text: '文章', link: '/posts/' },
      { text: '关于', link: '/about' }
    ],
    
    // 侧边栏（文章列表）
    sidebar: {
      '/posts/': [
        {
          text: '文章列表',
          items: [
            { text: '第一篇文章', link: '/posts/first-post' }
          ]
        }
      ]
    },
    
    socialLinks: [
      { icon: 'github', link: 'https://github.com/你的用户名' }
    ],
    
    footer: {
      message: '基于 VitePress 构建',
      copyright: 'Copyright © 2026'
    }
  }
})