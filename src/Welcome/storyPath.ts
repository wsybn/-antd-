import kebabCase from 'lodash/kebabCase'

/**
 * 与 Storybook 生成的 story id 一致（见构建产物 `storybook-static/index.json`），用于 ?path=/story/...。
 * - 组件路径段：与 CSF 的 kind 相同，对 title 做 sanitize（小写、空白与符号转连字符）。
 * - 故事段：对 **export 名** 使用 kebab-case（如 `ADefault` → `a-default`），不是整段小写 `adefault`。
 */

function sanitizeKind(title: string): string {
  return title
    .toLowerCase()
    .replace(
      /[ '\u2013\u2014\u2015\u2032\u00bf'`~!@#$%^&*()_|+\-=?;:'",.<>{}[\]\\/]/gi,
      '-',
    )
    .replace(/-+/g, '-')
    .replace(/^-+/, '')
    .replace(/-+$/, '')
}

export function storyId(title: string, storyExportName: string): string {
  return `${sanitizeKind(title)}--${kebabCase(storyExportName)}`
}

export function storyHref(title: string, storyExportName: string): string {
  return `?path=/story/${storyId(title, storyExportName)}`
}
