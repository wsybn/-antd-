import type { Meta, StoryObj } from '@storybook/react-webpack5'
import Alert from './alert'

const meta = {
  title: 'Alert',
  component: Alert,
} satisfies Meta<typeof Alert>

export default meta

type Story = StoryObj<typeof meta>

export const Default: Story = {
  name: '默认',
  args: {
    title: '提示标题',
    children: '这是一段说明文字，可关闭。',
    type: 'default',
    closable: true,
  },
}

export const Success: Story = {
  name: '成功',
  args: {
    type: 'success',
    title: '操作成功',
    children: '数据已保存。',
    closable: true,
  },
}

export const Warning: Story = {
  name: '警告',
  args: {
    type: 'warning',
    title: '请注意',
    children: '请检查输入内容。',
    closable: true,
  },
}

export const Danger: Story = {
  name: '错误',
  args: {
    type: 'danger',
    title: '出错了',
    children: '请求失败，请稍后重试。',
    closable: true,
  },
}

export const NotClosable: Story = {
  name: '不可关闭',
  args: {
    type: 'default',
    title: '固定提示',
    children: '未提供关闭按钮。',
    closable: false,
  },
}
