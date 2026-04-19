import type { Meta, StoryObj } from '@storybook/react-webpack5'
import Tabs from '.'

const meta = {
  title: 'Tabs',
  component: Tabs,
} satisfies Meta<typeof Tabs>

export default meta

type Story = StoryObj<typeof meta>

export const Line: Story = {
  name: '线条样式',
  render: () => (
    <Tabs defaultIndex={0} type="line">
      <Tabs.Item label="选项一">第一个面板的内容</Tabs.Item>
      <Tabs.Item label="选项二">第二个面板的内容</Tabs.Item>
      <Tabs.Item label="选项三">第三个面板的内容</Tabs.Item>
    </Tabs>
  ),
}

export const Card: Story = {
  name: '卡片样式',
  render: () => (
    <Tabs defaultIndex={0} type="card">
      <Tabs.Item label="文档">文档说明区域</Tabs.Item>
      <Tabs.Item label="代码">代码示例区域</Tabs.Item>
    </Tabs>
  ),
}

export const WithDisabled: Story = {
  name: '含禁用项',
  render: () => (
    <Tabs defaultIndex={0}>
      <Tabs.Item label="可用">内容 A</Tabs.Item>
      <Tabs.Item label="禁用" disabled>
        不会显示
      </Tabs.Item>
      <Tabs.Item label="最后一项">内容 C</Tabs.Item>
    </Tabs>
  ),
}
