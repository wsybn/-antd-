import React from 'react'
import { render, screen, fireEvent, waitFor } from '@testing-library/react'
import Menu, { MenuProps } from './menu'
import MenuItem from './menuItem'
import SubMenu from './subMenu'

const testProps: MenuProps = {
  defaultIndex: '0',
  onSelect: jest.fn(),
  className: 'test',
}
const testVerProps: MenuProps = {
  defaultIndex: '0',
  mode: 'vertical',
  defaultOpenSubMenus: ['4'],
}
const generateMenu = (props: MenuProps) => {
  return (
    <Menu {...props}>
      <MenuItem>active</MenuItem>
      <MenuItem disabled>disabled</MenuItem>
      <MenuItem>xyz</MenuItem>
      <SubMenu title="dropdown">
        <MenuItem>drop1</MenuItem>
      </SubMenu>
      <SubMenu title="opened">
        <MenuItem>opened1</MenuItem>
      </SubMenu>
    </Menu>
  )
}
function setupMenu(props: MenuProps) {
  return render(generateMenu(props))
}

describe('test Menu and MenuItem component in default(horizontal) mode', () => {
  beforeEach(() => {
    jest.clearAllMocks()
  })

  it('should render correct Menu and MenuItem based on default props', () => {
    setupMenu(testProps)
    const menuElement = screen.getByTestId('test-menu')
    const activeElement = screen.getByText('active')
    const disabledElement = screen.getByText('disabled')
    expect(menuElement).toBeInTheDocument()
    expect(menuElement).toHaveClass('comstorage-menu test')
    // 只统计根 ul 的直接子 li（含 SubMenu 外壳）；嵌套会多出 li，不宜用 getAllByRole
    // eslint-disable-next-line testing-library/no-node-access -- 需 :scope 限定仅顶层 li
    expect(menuElement.querySelectorAll(':scope > li')).toHaveLength(5)
    expect(activeElement).toHaveClass('menu-item is-active')
    expect(disabledElement).toHaveClass('menu-item is-disabled')
  })

  it('click items should change active and call the right callback', () => {
    setupMenu(testProps)
    const activeElement = screen.getByText('active')
    const disabledElement = screen.getByText('disabled')
    const thirdItem = screen.getByText('xyz')
    fireEvent.click(thirdItem)
    expect(thirdItem).toHaveClass('is-active')
    expect(activeElement).not.toHaveClass('is-active')
    expect(testProps.onSelect).toHaveBeenCalledWith('2')
    fireEvent.click(disabledElement)
    expect(disabledElement).not.toHaveClass('is-active')
    expect(testProps.onSelect).not.toHaveBeenCalledWith('1')
  })

  it('should show dropdown items when hover on subMenu', async () => {
    setupMenu(testProps)
    expect(screen.queryByText('drop1')).not.toBeInTheDocument()
    // 文档结构：前 3 项为普通 Item，第 4 个 li 为第一层 SubMenu 容器
    const submenuLi = screen.getAllByRole('listitem')[3]
    fireEvent.mouseEnter(submenuLi)
    await waitFor(() => {
      expect(screen.queryByText('drop1')).toBeVisible()
    })
    fireEvent.click(screen.getByText('drop1'))
    expect(testProps.onSelect).toHaveBeenCalledWith('3-0')
    fireEvent.mouseLeave(submenuLi)
    await waitFor(() => {
      expect(screen.queryByText('drop1')).not.toBeInTheDocument()
    })
  })
})

describe('test Menu and MenuItem component in vertical mode', () => {
  it('should render vertical mode when mode is set to vertical', () => {
    setupMenu(testVerProps)
    const menuElement = screen.getByTestId('test-menu')
    expect(menuElement).toHaveClass('menu-vertical')
  })

  it('should show dropdown items when click on subMenu for vertical mode', () => {
    setupMenu(testVerProps)
    expect(screen.queryByText('drop1')).not.toBeInTheDocument()
    fireEvent.click(screen.getByText('dropdown'))
    expect(screen.getByText('drop1')).toBeVisible()
  })

  it('should show subMenu dropdown when defaultOpenSubMenus contains SubMenu index', () => {
    setupMenu(testVerProps)
    expect(screen.queryByText('opened1')).toBeVisible()
  })
})
