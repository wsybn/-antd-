import type { Meta, StoryObj } from '@storybook/react-webpack5'
import { faCoffee, faCheck, faHome } from '@fortawesome/free-solid-svg-icons'
import Icon from './icon'

const meta = {
  title: 'Icon',
  component: Icon,
  args: {
    icon: faCoffee,
    size: '2x',
  },
} satisfies Meta<typeof Icon>

export default meta

type Story = StoryObj<typeof meta>

export const Default: Story = {
  name: '默认',
}

export const WithTheme: Story = {
  name: '主题色',
  render: () => (
    <div style={{ display: 'flex', gap: 24, alignItems: 'center', flexWrap: 'wrap' }}>
      <Icon icon={faCheck} theme="primary" size="lg" />
      <Icon icon={faCheck} theme="success" size="lg" />
      <Icon icon={faCheck} theme="danger" size="lg" />
      <Icon icon={faCheck} theme="warning" size="lg" />
      <Icon icon={faHome} theme="info" size="lg" />
    </div>
  ),
}
