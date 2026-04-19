import type { Meta, StoryObj } from '@storybook/react-webpack5'
import { faSearch } from '@fortawesome/free-solid-svg-icons'
import { Input } from '.'

const meta = {
  title: 'Input',
  component: Input,
  decorators: [
    (Story) => (
      <div style={{ width: 350 }}>
        <Story />
      </div>
    ),
  ],
} satisfies Meta<typeof Input>

export default meta

type Story = StoryObj<typeof meta>

export const Default: Story = {
  name: '默认的 Input',
  args: {
    placeholder: '漂亮的 Input',
  },
}

export const Disabled: Story = {
  name: '被禁用的 Input',
  args: {
    placeholder: 'disabled input',
    disabled: true,
  },
}

export const WithIcon: Story = {
  name: '带图标的 Input',
  args: {
    placeholder: 'input with icon',
    icon: faSearch,
  },
}

export const Sizes: Story = {
  name: '大小不同的 Input',
  render: () => (
    <>
      <Input defaultValue="large size" size="lg" />
      <Input placeholder="small size" size="sm" />
    </>
  ),
}

export const PrependAppend: Story = {
  name: '带前后缀的 Input',
  render: () => (
    <>
      <Input defaultValue="prepend text" prepend="https://" />
      <Input defaultValue="google" append=".com" />
    </>
  ),
}
