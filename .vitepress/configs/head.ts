import type { HeadConfig } from 'vitepress'

export const head: HeadConfig[] = [
  // favicon 图标，顺序：现代svg → png → ico兜底
  ['link', { rel: 'icon', type: 'image/svg+xml', href: '/logo.svg' }],
  ['link', { rel: 'icon', type: 'image/png', href: '/logo.png', sizes: '96x96' }],
  ['link', { rel: 'icon', href: '/favicon.ico' }],
  ['link', { rel: 'shortcut icon', href: '/favicon.ico' }],

  ['meta', { name: 'msapplication-TileColor', content: '#da532c' }],
  ['meta', { name: 'theme-color', content: '#5f67ee' }],
  ['meta', { name: 'author', content: 'viptv-work' }],
  ['meta', { name: 'copyright', content: 'viptv-work' }],
  ['meta', { name: 'robots', content: 'index, follow' }],
  ['meta', { name: 'format-detection', content: 'telephone=no' }],

  // 基础描述
  ['meta', { name: 'description', content: '中华传统五术书籍传世经典著作' }],

  // Open Graph / 社交分享
  ['meta', { property: 'og:type', content: 'website' }],
  ['meta', { property: 'og:locale', content: 'zh-CN' }],
  ['meta', { property: 'og:site_name', content: '玄学宝典' }],
  ['meta', { property: 'og:title', content: '玄学宝典' }],
  ['meta', { property: 'og:description', content: '中华传统五术书籍传世经典著作' }],
  ['meta', { property: 'og:image', content: '/logo.png' }],

  // Twitter 卡片
  ['meta', { name: 'twitter:card', content: 'summary_large_image' }],

  // 字体预连接
  ['link', { rel: 'preconnect', href: 'https://fonts.gstatic.cn/', crossorigin: '' }],

  // FontAwesome 懒加载
  [
    'link',
    {
      rel: 'stylesheet',
      href: 'https://lib.baomitu.com/font-awesome/7.0.0/css/all.min.css',
      media: 'print',
      onload: 'media="all"',
    },
  ],

  // Google Sans Flex + JetBrains Mono
  [
    'link',
    {
      rel: 'stylesheet',
      href: 'https://fonts.googleapis.cn/css2?family=Google+Sans+Flex:wdth,wght@25..151,900&family=JetBrains+Mono:ital,wght@0,100..800;1,100..800&display=swap',
      media: 'print',
      onload: 'this.media="all"',
    },
  ],
  // Inter 西文无衬线
  [
    'link',
    {
      rel: 'stylesheet',
      href: 'https://rsms.me/inter/inter.css',
      media: 'print',
      onload: 'this.media="all"',
    },
  ],
]
