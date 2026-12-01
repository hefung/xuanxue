import type { Theme } from 'vitepress'
import DefaultTheme from 'vitepress/theme'
import { useRoute } from 'vitepress'
import { h } from 'vue'
import './styles/index.scss'
import imageViewer from 'vitepress-plugin-image-viewer'
import { ShareButton, Notice, Confetti, TaijiSpinner, Underline } from './components'

export default {
  extends: DefaultTheme,
  Layout() {
    return h(DefaultTheme.Layout, null, {
      'aside-outline-before': () => h(ShareButton),
      'layout-top': () => h(Notice),
      'home-hero-image': () => h(TaijiSpinner)
    })
  },
  enhanceApp: ({ app }) => {
    app.component('confetti', Confetti) // 五彩纸屑
    app.component('Underline', Underline) // 带下划线
  },
  setup() {
    const route = useRoute()
    imageViewer(route)
  }
} satisfies Theme