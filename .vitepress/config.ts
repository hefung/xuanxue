import { defineConfig } from 'vitepress'
import { nav, sidebar, head, socialLinks } from './configs'

export default defineConfig({
  // 站点名称
  title: '玄学五术',
  titleTemplate: '玄学五术 - 山、医、命、相、卜',

  // 站点语言
  lang: 'zh-CN',

  // 网站头部
  head,
  metaChunk: true,
  // 站点介绍
  description: '玄学宝典 - 中华传统五术书籍(山医命相卜)/传世经典著作',

  //'force-dark'强制开启深色模式 false强制开启浅色模式
  // appearance: 'force-dark',

  // 站点地图
  sitemap: {
    hostname: 'https://hefung.github.io'
  },

  // markdown-it插件配置
  markdown: {
    theme: { light: 'one-light', dark: 'dracula-soft' },
    container: {
      tipLabel: '提示',
      warningLabel: '警告',
      dangerLabel: '危险',
      infoLabel: '信息',
      detailsLabel: '详细信息'
    }
  },

  // 源目录
  srcDir: 'src',

  // 上次更新时间戳
  lastUpdated: true,

  // 开启后网址后缀无'html'
  cleanUrls: true,

  vite: {
    build: {
      chunkSizeWarningLimit: 2000 ,// 单位 KB，调高阈值
      rollupOptions: {
        onwarn(warning, warn) {
          if (warning.message.includes('Some chunks are larger than')) return
          warn(warning)
        }
      }
    },
    css: {
      preprocessorOptions: {
        scss: {
          api: 'modern-compiler',
          silenceDeprecations: ['legacy-js-api']
        }
      }
    }
  },

  // 主题配置
  themeConfig: {
    // logo
    logo: { src: '/logo.svg', width: 24, height: 24 },

    // 目录设置
    outline: 'deep', // 索引级别
    outlineTitle: '本页目录', // 目录文本

    // 上次更新
    lastUpdated: {
      text: '最后更新于',
      formatOptions: { dateStyle: 'full', timeStyle: 'full', hourCycle: 'h24' }
    },

    // 文章翻页
    docFooter: { prev: '上一篇', next: '下一篇' },

    // 移动端 - 返回顶部
    returnToTopLabel: '返回顶部',

    // 移动端 - menu
    sidebarMenuLabel: '文章',

    // 主题模式切换
    lightModeSwitchTitle: '切换到浅色模式',
    darkModeSwitchTitle: '切换到深色模式',
    darkModeSwitchLabel: '主题模式',

    // 社交链接
    socialLinks,
    nav,
    sidebar,
    // 底部信息
    footer: {
      message: 'Released Under The MIT License.',
      copyright: `Copyright © 2019 - ${new Date().getFullYear()} <a href="https://github.com/hefung" target="_blank">Hefung</a> . All Rights Reserved.`
    }
  }
})
