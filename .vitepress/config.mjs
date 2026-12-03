import { defineConfig } from 'vitepress'

export default defineConfig({
  lang: 'zh-CN',
  title: 'zidurile',
  description: 'zidurile 的博客 —— 网络安全 / 电子数据取证 / CTF 笔记',
  titleTemplate: false,
  cleanUrls: false,
  lastUpdated: false,
  srcExclude: ['README.md'],
  ignoreDeadLinks: true,

  head: [
    ['meta', { name: 'viewport', content: 'width=device-width,initial-scale=1' }],
    ['meta', { name: 'author', content: 'zidurile' }],
    ['meta', { name: 'theme-color', content: '#ffffff' }],
    ['link', { rel: 'icon', href: "data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 32 32'%3E%3Crect width='32' height='32' rx='8' fill='%231f6feb'/%3E%3Ctext x='16' y='23' font-size='19' font-family='sans-serif' font-weight='bold' fill='%23fff' text-anchor='middle'%3Ez%3C/text%3E%3C/svg%3E" }]
  ],

  markdown: {
    lineNumbers: false,
    theme: { light: 'github-dark', dark: 'github-dark' },
    container: { tipLabel: '提示', warningLabel: '注意', dangerLabel: '警告', infoLabel: '说明', detailsLabel: '展开' }
  },

  themeConfig: {
    // ====== 这里改成你自己的信息 ======
    author: 'zidurile',
    bio: '网络安全 · 电子数据取证 · CTF',
    motto: '记录思考，分享技术。',
    avatarText: 'Z',
    github: 'https://github.com/zidurile',
    nav: [
      { text: '首页', link: '/' },
      { text: '归档', link: '/posts/' },
      { text: '关于', link: '/about.html' }
    ],
    // 友链（模仿参考博客的「友链」栏目）
    friends: [
      { text: '博客园', link: 'https://www.cnblogs.com/' }
    ],
    footer: {
      since: 2026,
      icp: ''
    }
  }
})
