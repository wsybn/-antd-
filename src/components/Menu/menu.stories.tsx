import type { Meta, StoryObj } from '@storybook/react-webpack5'
import Menu from '.'

const meta = {
  title: 'Menu',
  component: Menu,
} satisfies Meta<typeof Menu>

export default meta

type Story = StoryObj<typeof meta>

export const Horizontal: Story = {
  name: '横向菜单',
  render: () => (
    <Menu defaultIndex="0" mode="horizontal">
      <Menu.Item>首页</Menu.Item>
      <Menu.Item>产品中心</Menu.Item>
      <Menu.Item>关于我们</Menu.Item>
    </Menu>
  ),
}

export const WithSubMenu: Story = {
  name: '带子菜单（横向）',
  render: () => (
    <Menu defaultIndex="0" mode="horizontal">
      <Menu.Item>首页</Menu.Item>
      <Menu.SubMenu title="下拉菜单">
        <Menu.Item>子选项 1</Menu.Item>
        <Menu.Item>子选项 2</Menu.Item>
      </Menu.SubMenu>
      <Menu.Item>联系</Menu.Item>
    </Menu>
  ),
}

export const Vertical: Story = {
  name: '纵向菜单',
  render: () => (
    <Menu
      defaultIndex="0"
      mode="vertical"
      style={{ width: 220 }}
      defaultOpenSubMenus={['2']}
    >
      <Menu.Item>导航一</Menu.Item>
      <Menu.Item>导航二</Menu.Item>
      <Menu.SubMenu title="展开分组">
        <Menu.Item>子项 A</Menu.Item>
        <Menu.Item>子项 B</Menu.Item>
      </Menu.SubMenu>
    </Menu>
  ),
}
