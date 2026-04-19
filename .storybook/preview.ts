import type { Preview } from '@storybook/react-webpack5'
import { library } from '@fortawesome/fontawesome-svg-core'
import {
  faCheckCircle,
  faFileAlt,
  faSpinner,
  faTimes,
  faTimesCircle,
} from '@fortawesome/free-solid-svg-icons'

// 与 src/index.tsx 一致，否则 Docs/Canvas 中组件无全局样式（如 .btn-lg / .btn-sm）
import '../src/styles/index.scss'
import './docs-overrides.css'

// 使用字符串图标名（icon="xxx"）时，需提前注册到 FA library
library.add(faSpinner, faFileAlt, faCheckCircle, faTimesCircle, faTimes)

const preview: Preview = {
  tags: ['autodocs'],
  parameters: {
    // 侧边栏排序：Welcome 置顶，首次进入 Storybook 时一般会打开列表中的第一个 story
    options: {
      storySort: {
        order: ['Welcome Page', '*'],
      },
    },
    controls: {
      // 与下方 docs.argTypes.sort 对齐：先必填再按名字，便于扫表
      sort: 'requiredFirst',
      expanded: true,
      matchers: {
        color: /(background|color)$/i,
        date: /Date$/i,
      },
    },
    docs: {
      toc: true,
      // Docs 页「Props」表格：排序与列展示（addon-docs ArgTypes）
      argTypes: {
        sort: 'requiredFirst',
      },
    },
  },
}

export default preview