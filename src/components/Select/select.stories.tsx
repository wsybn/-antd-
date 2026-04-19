import React from 'react'
import type { Meta, StoryObj } from '@storybook/react-webpack5'
import { Select, SelectOption } from '.'

const options: SelectOption[] = [
  { label: 'nihao', value: 'nihao' },
  { label: 'nihao2', value: 'nihao2' },
  { label: 'nihao3', value: 'nihao3' },
  { label: 'disabled', value: 'disabled', disabled: true },
  { label: '10086', value: 10086 }
]

export default {
  title: 'Select',
  component: Select,
  id: 'Select',
  parameters: {
    docs: {
      source: {
        type: 'code'
      }
    }
  }
} as Meta<typeof Select>
type Story = StoryObj<typeof Select>

export const ASingle: Story = {
  name: '1 单选模式',
  args: {
    options,
    mode: 'single',
    placeholder: '请选择'
  },
  render: (args) => (
    <div style={{ width: 360 }}>
      <Select
        {...args}
        onVisibleChange={(v) => console.log('single visible:', v)}
        onChange={(v) => console.log('single change:', v)}
      />
    </div>
  )
}

export const BMultiple: Story = {
  name: '2 多选模式',
  args: {
    options,
    mode: 'multiple',
    placeholder: '请选择多个',
    defaultValue: ['nihao2', 10086]
  },
  render: (args) => (
    <div style={{ width: 360 }}>
      <Select
        {...args}
        onVisibleChange={(v) => console.log('multiple visible:', v)}
        onChange={(v) => console.log('multiple change:', v)}
      />
    </div>
  )
}

export const CDisabled: Story = {
  name: '3 禁用状态',
  args: {
    options,
    mode: 'single',
    disabled: true,
    placeholder: '禁用'
  }
}