import type { HeadConfig } from 'vitepress'

export const head: HeadConfig[] = [
  // 设置图标
  ['link', { rel: 'icon', type: 'image/png', href: '/logo.png', sizes: '96x96' }],
  ['link', { rel: 'icon', type: 'image/svg+xml', href: '/logo.svg' }],
  ['link', { rel: 'shortcut icon', href: './favicon.ico' }],
  ['meta', { name: 'msapplication-TileColor', content: '#da532c' }],
  ['meta', { name: 'theme-color', content: '#5f67ee' }],
  ['meta', { name: 'author', content: 'viptv-work' }],
  ['meta', { name: 'copyright', content: 'viptv-work' }],
  ['meta', { name: 'robots', content: 'index, follow' }],
  ['meta', { name: 'evisit-after', content: '1 day' }],
  ['meta', { name: 'format-detection', content: 'telephone=no' }],
  ['meta', { name: 'description', content: '中华传统五术书籍传世经典著作' }],
  ['meta', { name: 'og:type', content: 'website' }],
  ['meta', { name: 'og:locale', content: 'zh-CN' }],
  ['meta', { name: 'og:site_name', content: '玄学宝典' }],
  ['meta', { name: 'og:image', content: './logo.png' }],
  ['meta', { name: 'og:description', content: '中华传统五术书籍传世经典著作' }]
]
