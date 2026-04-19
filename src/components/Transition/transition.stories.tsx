import React, { useState } from 'react'
import type { Meta, StoryObj } from '@storybook/react-webpack5'
import Transition from '.'

const meta = {
  title: 'Transition',
  component: Transition,
} satisfies Meta<typeof Transition>

export default meta

type Story = StoryObj<typeof meta>

function ZoomDemo(props: { animation: 'zoom-in-top' | 'zoom-in-left' | 'zoom-in-bottom' | 'zoom-in-right' }) {
  const { animation } = props
  const [visible, setVisible] = useState(true)
  return (
    <div>
      <button type="button" onClick={() => setVisible((v) => !v)}>
        {visible ? '隐藏' : '显示'}
      </button>
      <Transition
        in={visible}
        timeout={400}
        animation={animation}
        appear={false}
        unmountOnExit
      >
        <div style={{ marginTop: 16, padding: 16, background: '#f5f5f5', borderRadius: 4 }}>
          {animation} 动画容器
        </div>
      </Transition>
    </div>
  )
}

export const ZoomInTop: Story = {
  name: '从上缩放',
  args: {} as Story['args'],
  render: () => <ZoomDemo animation="zoom-in-top" />,
}

export const ZoomInLeft: Story = {
  name: '从左缩放',
  args: {} as Story['args'],
  render: () => <ZoomDemo animation="zoom-in-left" />,
}

export const ZoomInBottom: Story = {
  name: '从下缩放',
  args: {} as Story['args'],
  render: () => <ZoomDemo animation="zoom-in-bottom" />,
}

export const ZoomInRight: Story = {
  name: '从右缩放',
  args: {} as Story['args'],
  render: () => <ZoomDemo animation="zoom-in-right" />,
}
