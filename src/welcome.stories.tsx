import React from 'react'
import type { Meta, StoryObj } from '@storybook/react-webpack5'
import WelcomePage from './Welcome/WelcomePage'

const meta = {
  title: 'Welcome Page',
  tags: ['!autodocs'],
  parameters: {
    layout: 'fullscreen',
  },
} satisfies Meta

export default meta

type Story = StoryObj<typeof meta>

export const Welcome: Story = {
  name: 'welcome',
  render: () => <WelcomePage />,
}
