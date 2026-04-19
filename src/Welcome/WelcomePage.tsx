import React from 'react'
import { storyHref } from './storyPath'
import './welcome.scss'

type Row = {
  title: string
  exportName: string
  zh: string
  en?: string
}

const COMPONENTS: Row[] = [
  { title: 'Alert', exportName: 'Default', zh: '全局提示', en: 'Alert' },
  { title: 'AutoComplete', exportName: 'ASimpleComplete', zh: '自动完成', en: 'AutoComplete' },
  { title: 'Button', exportName: 'ADefault', zh: '按钮', en: 'Button' },
  { title: 'Form', exportName: 'ABasicForm', zh: '表单', en: 'Form' },
  { title: 'Icon', exportName: 'Default', zh: '图标', en: 'Icon' },
  { title: 'Input', exportName: 'Default', zh: '输入框', en: 'Input' },
  { title: 'Menu', exportName: 'Horizontal', zh: '导航菜单', en: 'Menu' },
  { title: 'Progress', exportName: 'Default', zh: '进度条', en: 'Progress' },
  { title: 'Select', exportName: 'ASingle', zh: '选择器', en: 'Select' },
  { title: 'Tabs', exportName: 'Line', zh: '标签页', en: 'Tabs' },
  { title: 'Transition', exportName: 'ZoomInTop', zh: '过渡动画', en: 'Transition' },
  { title: 'Upload', exportName: 'UploadComponent', zh: '上传', en: 'Upload' },
]

function StoryLink(props: { title: string; exportName: string; label: string }) {
  const { title, exportName, label } = props
  return (
    <a className="cs-welcome__link" href={storyHref(title, exportName)} target="_parent" rel="noreferrer">
      {label}
    </a>
  )
}

export default function WelcomePage() {
  return (
    <div className="cs-welcome">
      <header className="cs-welcome__hero">
        <h1 className="cs-welcome__title">
          <span className="cs-welcome__title-accent">Comstorage</span> 组件库
        </h1>
        <p className="cs-welcome__subtitle">
          基于 React 的组件开发与文档站点。下方表格汇总当前 Storybook 中的示例入口；各组件详情页的{' '}
          <strong>Docs</strong> 标签内可查看 Props 说明.
        </p>
      </header>

      <section className="cs-welcome__section" aria-labelledby="guide-heading">
        <h2 id="guide-heading" className="cs-welcome__section-title">
          使用说明
        </h2>
        <p className="cs-welcome__hint">
          左侧选择组件 → 在 <strong>Canvas</strong> 中调试交互，在 <strong>Docs</strong> 中阅读 API 与类型说明。Props
          表格支持「必填优先」排序，与 Controls 面板一致。
        </p>
      </section>

      <section className="cs-welcome__section" aria-labelledby="components-heading">
        <h2 id="components-heading" className="cs-welcome__section-title">
          组件一览
        </h2>
        <div className="cs-welcome__table-wrap">
          <table className="cs-welcome__table">
            <thead className="cs-welcome__thead">
              <tr>
                <th scope="col">组件</th>
                <th scope="col">说明</th>
                <th scope="col">示例 Story</th>
              </tr>
            </thead>
            <tbody className="cs-welcome__tbody">
              {COMPONENTS.map((row) => (
                <tr key={`${row.title}-${row.exportName}`}>
                  <td className="cs-welcome__name">
                    {row.zh}
                    {row.en ? (
                      <span className="cs-welcome__desc">
                        {' '}
                        / {row.en}
                      </span>
                    ) : null}
                  </td>
                  <td className="cs-welcome__desc">title: {row.title}</td>
                  <td>
                    <StoryLink title={row.title} exportName={row.exportName} label="打开示例 →" />
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </section>

      <footer className="cs-welcome__footer">Comstorage · Storybook · 样式参考 Ant Design 文档</footer>
    </div>
  )
}
