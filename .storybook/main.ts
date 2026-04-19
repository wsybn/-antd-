import type { StorybookConfig } from '@storybook/react-webpack5';

const config: StorybookConfig = {
  stories: [
    '../src/**/*.mdx',
    '../src/**/*.stories.@(js|jsx|mjs|ts|tsx)',
  ],
  addons: [
    '@storybook/preset-create-react-app',
    '@storybook/addon-a11y',
    {
      name: '@storybook/addon-docs',
      options: {
        configureJSX: true,
      },
    },
    '@storybook/addon-onboarding',
  ],
  framework: '@storybook/react-webpack5',
  staticDirs: ['../public'],
  // 默认是 react-docgen，对 TS 接口/联合类型往往抽不出 props，Docs 里表格会空；改用 react-docgen-typescript
  typescript: {
    reactDocgen: 'react-docgen-typescript',
    reactDocgenTypescriptOptions: {
      shouldExtractLiteralValuesFromEnum: true,
      shouldRemoveUndefinedFromOptional: true,
      tsconfigPath: './tsconfig.json',
      // 只保留在业务源码里声明过的 props，不展示来自 @types/react 等的原生 DOM / 全局属性
      propFilter: (prop) => {
        if (prop.name === 'ref' || prop.name === 'key') {
          return false
        }
        // 链接型按钮仍要在文档里展示（类型来自 AnchorHTMLAttributes，声明在 node_modules）
        if (['href', 'target', 'rel', 'download'].includes(prop.name)) {
          return true
        }
        if (prop.declarations != null && prop.declarations.length > 0) {
          return prop.declarations.some(
            (d) => !d.fileName.includes('node_modules'),
          )
        }
        return true
      },
    },
  },
};
export default config;